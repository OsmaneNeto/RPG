/* Crônicas de Vaelmor — retratos procedurais.
   Gera em código, sem imagens externas e sem rede, a imagem de todo personagem que aparece no jogo:
   - pessoas e PNJs: retrato de busto pintado a óleo, luz dramática vinda da esquerda, fundo escuro, moldura única;
   - monstros, chefes e aliados do bestiário: prancha de bestiário em tinta e aguada sobre papel envelhecido escuro,
     criatura de corpo inteiro, mesma luz, mesmo enquadramento, mesma moldura e mesma cartela;
   - o bloco de estatísticas de qualquer monstro de BEST, no formato clássico do SRD 5.1.
   Tudo é determinístico: a mesma entrada gera sempre a mesma imagem (PRNG com semente, nunca Math.random).
   API:
     RETRATOS.monstro(id, { tam })    -> dataURL da prancha ('' se não houver canvas)
     RETRATOS.pnj(id, { tam })        -> dataURL do busto de C.pnjs[id]
     RETRATOS.pessoa(dados, { tam })  -> dataURL do busto de gente gerada
     RETRATOS.bloco(id)               -> HTML do bloco de estatísticas de BEST[id]
     RETRATOS.css()                   -> injeta (uma vez) os estilos de .retrato e .bloco-est
     RETRATOS.aquecer(lista, tam, fim) -> gera em segundo plano, em fatias, e chama fim() no final
   Tamanhos: p 64×80, m 160×200, g 320×400. */
'use strict';

const RETRATOS = (() => {
  /* ===================================================================== */
  /* Utilidades                                                             */
  /* ===================================================================== */
  const W = 320, H = 400;                       // unidades de desenho (= pixels do tamanho 'g')
  const TAM = { p: [64, 80], m: [160, 200], g: [320, 400] };
  let S = 1;                                    // pixels por unidade no retrato em curso
  let TAMA = 'g';                               // tamanho em curso
  let QUADRO = 'base';                          // quadro da animação limitada: 'base' ou 'piscar'
  const PI = Math.PI, TAU = Math.PI * 2;

  function hash(s) {
    s = String(s);
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995) >>> 0; h ^= h >>> 15;
    return h >>> 0;
  }
  /* PRNG mulberry32 com atalhos; sub(tag) cria um fluxo independente (mudar uma parte não desloca as outras) */
  function Rng(seed) {
    let a = (seed >>> 0) || 1;
    const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    r.f = (x, y) => x + (y - x) * r();
    r.i = (x, y) => Math.floor(x + (y - x + 1) * r());
    r.pick = l => l[Math.floor(r() * l.length)];
    r.sim = p => r() < p;
    r.g = () => (r() + r() + r() - 1.5) / 1.5;
    r.sub = tag => Rng(hash(seed + ':' + tag));
    return r;
  }
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const cor = c => (typeof c === 'string' ? [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)] : c);
  const rgba = (c, a = 1) => { c = cor(c); return `rgba(${clamp(c[0] | 0, 0, 255)},${clamp(c[1] | 0, 0, 255)},${clamp(c[2] | 0, 0, 255)},${clamp(a, 0, 1).toFixed(3)})`; };
  const mix = (a, b, t) => { a = cor(a); b = cor(b); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
  const mul = (c, k) => { c = cor(c); return [Math.min(255, c[0] * k), Math.min(255, c[1] * k), Math.min(255, c[2] * k)]; };
  const cinzaDe = c => { c = cor(c); const v = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; return [v, v, v]; };
  const dessat = (c, t) => mix(c, cinzaDe(c), t);

  /* paleta do jogo (variáveis do :root de index.html) */
  const PAL = { fundo: [18, 16, 16], painel: [27, 23, 21], elevado: [37, 32, 28], linha: [59, 50, 43], osso: [232, 221, 201], osso2: [181, 168, 146], osso3: [127, 116, 100], sangue: [110, 35, 27], sangueBorda: [168, 67, 42], ferida: [200, 67, 47], latao: [201, 162, 95], bom: [127, 166, 106], magia: [142, 134, 212], trevas: [154, 91, 179] };
  const TINTA = [24, 15, 10], OSSO = [234, 222, 198], PAPEL = [98, 78, 55];

  /* ---------- Texto em português: normalização e pistas ---------- */
  const sem = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'`]/g, ' ');
  const REC = new Map();
  function rx(lista, inteira) {
    const k = lista.join('|') + (inteira ? '#' : '');
    let re = REC.get(k);
    if (!re) { re = new RegExp('(?:^|[^a-z0-9])(?:' + lista.join('|') + ')' + (inteira ? '(?![a-z])' : '')); REC.set(k, re); }
    return re;
  }
  const tem = (txt, lista, inteira) => rx(lista, inteira).test(txt);
  const conta = (txt, lista, inteira) => lista.reduce((n, p) => n + (rx([p], inteira).test(txt) ? 1 : 0), 0);

  /* ---------- Canvas ---------- */
  let suporte = null;
  function canvas(w, h) {
    if (typeof document === 'undefined' || !document.createElement) return null;
    const c = document.createElement('canvas'); c.width = w; c.height = h; return c;
  }
  function temCanvas() {
    if (suporte !== null) return suporte;
    try {
      const c = canvas(4, 4);
      suporte = !!(c && c.getContext && c.getContext('2d') && typeof Path2D !== 'undefined' && typeof c.toDataURL === 'function');
    } catch (e) { suporte = false; }
    return suporte;
  }

  /* ---------- Geometria: curvas suaves (Catmull-Rom), formas com caixa ---------- */
  function caminho(pts, fechada, tens) {
    const p = new Path2D(), n = pts.length, k = (tens == null ? 1 : tens) / 6;
    if (n < 2) return p;
    const at = i => (fechada ? pts[(i + n) % n] : pts[clamp(i, 0, n - 1)]);
    p.moveTo(pts[0][0], pts[0][1]);
    const seg = fechada ? n : n - 1;
    for (let i = 0; i < seg; i++) {
      const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
      const c1 = p1[2] ? p1 : [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k];
      const c2 = p2[2] ? p2 : [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k];
      p.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], p2[0], p2[1]);
    }
    if (fechada) p.closePath();
    return p;
  }
  function caixa(pts, m = 8) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const q of pts) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; }
    return [x0 - m, y0 - m, x1 + m, y1 + m];
  }
  const forma = (pts, tens) => ({ p: caminho(pts, true, tens), bb: caixa(pts), pts });
  const aberta = (pts, tens) => caminho(pts, false, tens);
  function elip(x, y, rx_, ry, rot = 0) {
    const p = new Path2D(); p.ellipse(x, y, Math.max(0.1, rx_), Math.max(0.1, ry), rot, 0, TAU);
    const m = Math.max(rx_, ry) + 3; return { p, bb: [x - m, y - m, x + m, y + m], pts: [[x, y]] };
  }
  function poli(pts) {
    const p = new Path2D(); p.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) p.lineTo(pts[i][0], pts[i][1]);
    p.closePath(); return { p, bb: caixa(pts, 3), pts };
  }
  /* tubo afunilado por juntas [x, y, raio]: membros, caudas, pescoços, galhos */
  function tuboPts(js) {
    const L = [], R = [], n = js.length;
    for (let i = 0; i < n; i++) {
      const p = js[i], a = js[Math.max(0, i - 1)], b = js[Math.min(n - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
      L.push([p[0] - dy * p[2], p[1] + dx * p[2]]); R.push([p[0] + dy * p[2], p[1] - dx * p[2]]);
    }
    const tampa = (p, q) => { let dx = p[0] - q[0], dy = p[1] - q[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d; return [p[0] + dx * p[2] * 0.92, p[1] + dy * p[2] * 0.92]; };
    return [...L, tampa(js[n - 1], js[n - 2]), ...R.reverse(), tampa(js[0], js[1])];
  }
  const tubo = (js, tens = 0.85) => forma(tuboPts(js), tens);
  /* anel: forma com furo (o furo sai com orientação oposta, vale para nonzero e evenodd) */
  function areaPts(p) { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return s; }
  function anel(ext, int, tens) {
    if (Math.sign(areaPts(ext)) === Math.sign(areaPts(int))) int = int.slice().reverse();
    const p = caminho(ext, true, tens); p.addPath(caminho(int, true, tens));
    return { p, bb: caixa(ext), pts: ext };
  }
  /* borda irregular: subdivide e alterna o raio (pelo, trapos, chamas) */
  function serrilha(pts, amp, r, passos = 2) {
    const out = [];
    let cx = 0, cy = 0; for (const p of pts) { cx += p[0]; cy += p[1]; } cx /= pts.length; cy /= pts.length;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      for (let k = 0; k < passos; k++) {
        const t = k / passos, x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t);
        const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) || 1;
        const e = (k % 2 ? 1 : -0.4) * amp * (0.5 + r());
        out.push([x + dx / d * e, y + dy / d * e]);
      }
    }
    return out;
  }

  /* ---------- Pintura: primitivas ---------- */
  /* mancha suave elíptica (gradiente radial) */
  function suave(ctx, x, y, rx_, ry, rot, c, a, nucleo = 0) {
    if (!(a > 0.003) || !(rx_ > 0.2) || !(ry > 0.2)) return;
    ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.scale(1, ry / rx_);
    const gr = ctx.createRadialGradient(0, 0, rx_ * nucleo, 0, 0, rx_);
    gr.addColorStop(0, rgba(c, a)); gr.addColorStop(0.5, rgba(c, a * 0.5)); gr.addColorStop(1, rgba(c, 0));
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, rx_, 0, TAU); ctx.fill(); ctx.restore();
  }
  /* sombra interna de uma forma: escurece (ou clareia) a borda oposta ao deslocamento */
  function sombraInt(ctx, f, dx, dy, blur, c, a) {
    if (!(a > 0.003)) return;
    const [x0, y0, x1, y1] = f.bb, m = blur * 2 + Math.abs(dx) + Math.abs(dy) + 6;
    const p = new Path2D(); p.rect(x0 - m, y0 - m, x1 - x0 + 2 * m, y1 - y0 + 2 * m); p.addPath(f.p);
    ctx.save(); ctx.clip(f.p);
    ctx.shadowColor = rgba(c, a); ctx.shadowBlur = Math.max(0.5, blur * S); ctx.shadowOffsetX = dx * S; ctx.shadowOffsetY = dy * S;
    ctx.fillStyle = '#000'; ctx.fill(p, 'evenodd');
    ctx.restore();
  }
  function traco(ctx, pts, w, c, a, tens) {
    ctx.strokeStyle = rgba(c, a); ctx.lineWidth = Math.max(w, 0.45 / S); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.stroke(pts instanceof Path2D ? pts : aberta(pts, tens));
  }
  /* forma de borda macia: desenha só a sombra borrada da forma (truque do deslocamento) */
  function suaveForma(ctx, pts, c, a, blur, tens) {
    if (!(a > 0.003)) return;
    const f = pts.p ? pts : forma(pts, tens);
    ctx.save();
    ctx.shadowColor = rgba(c, a); ctx.shadowBlur = Math.max(0.5, blur * S); ctx.shadowOffsetX = 5000 * S; ctx.shadowOffsetY = 0;
    ctx.translate(-5000, 0); ctx.fillStyle = '#000'; ctx.fill(f.p);
    ctx.restore();
  }
  function brilho(ctx, x, y, rad, c, a) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; suave(ctx, x, y, rad, rad, 0, c, a, 0.05); ctx.restore(); }
  const sombraDe = c => mix(mul(c, 0.27), [34, 18, 30], 0.35);
  const luzDe = c => mix(c, [255, 240, 216], 0.42);
  /* pele: sombras quentes, castanho-avermelhadas; luz morna de vela */
  const sPele = c => mix(mul(c, 0.3), [66, 26, 22], 0.3);
  const lPele = c => mix(c, [255, 224, 188], 0.36);
  /* peça com volume: base, luz do alto à esquerda, sombra embaixo à direita */
  function volume(ctx, f, base, o = {}) {
    const [x0, y0, x1, y1] = f.bb, w = x1 - x0, h = y1 - y0;
    const esc = o.esc || sombraDe(base), luz = o.luz || luzDe(base), d = o.d || 8;
    ctx.fillStyle = rgba(base); ctx.fill(f.p);
    ctx.save(); ctx.clip(f.p);
    const g = ctx.createLinearGradient(x0 + w * 0.08, y0 + h * 0.04, x1 - w * 0.02, y1 - h * 0.1);
    g.addColorStop(0, rgba(luz, o.li == null ? 0.45 : o.li)); g.addColorStop(0.42, rgba(luz, 0));
    g.addColorStop(0.55, rgba(esc, 0)); g.addColorStop(1, rgba(esc, o.si == null ? 0.75 : o.si));
    ctx.fillStyle = g; ctx.fillRect(x0, y0, w, h);
    ctx.restore();
    sombraInt(ctx, f, -d, -d * 0.6, d * 1.6, esc, o.sb == null ? 0.6 : o.sb);
    if (o.borda !== 0) sombraInt(ctx, f, 2, 2, 3, luz, 0.22 * (o.borda == null ? 1 : o.borda));
  }

  /* ---------- Texturas compartilhadas (geradas uma vez, com semente fixa) ---------- */
  let TEX = null;
  function valorRuido(n, oitavas, r) {
    const out = new Float32Array(n * n); let tot = 0;
    for (const [f, amp] of oitavas) {
      const g = new Float32Array(f * f); for (let i = 0; i < g.length; i++) g[i] = r();
      for (let y = 0; y < n; y++) {
        const fy = y / n * f, y0 = Math.floor(fy), ty = fy - y0, sy = ty * ty * (3 - 2 * ty), y1 = (y0 + 1) % f;
        for (let x = 0; x < n; x++) {
          const fx = x / n * f, x0 = Math.floor(fx), tx = fx - x0, sx = tx * tx * (3 - 2 * tx), x1 = (x0 + 1) % f;
          const a = g[y0 * f + x0], b = g[y0 * f + x1], c = g[y1 * f + x0], d = g[y1 * f + x1];
          const top = a + (b - a) * sx, bot = c + (d - c) * sx;
          out[y * n + x] += amp * (top + (bot - top) * sy);
        }
      }
      tot += amp;
    }
    for (let i = 0; i < out.length; i++) out[i] /= tot;
    return out;
  }
  function imagemDe(n, fn) {
    const c = canvas(n, n), x = c.getContext('2d'), im = x.createImageData(n, n);
    for (let i = 0; i < n * n; i++) { const v = fn(i); im.data[i * 4] = v[0]; im.data[i * 4 + 1] = v[1]; im.data[i * 4 + 2] = v[2]; im.data[i * 4 + 3] = v[3]; }
    x.putImageData(im, 0, 0); return c;
  }
  function texturas() {
    if (TEX) return TEX;
    const r = Rng(91573);
    TEX = {};
    /* grão fino (pixels) */
    TEX.grao = imagemDe(128, () => { const v = 128 + (r() - 0.5) * 230; return [v, v, v, 255]; });
    /* manchas de baixa frequência (papel, sujeira, aguada) */
    const vm = valorRuido(256, [[4, 1], [8, 0.65], [16, 0.4], [32, 0.22], [64, 0.12]], r);
    TEX.manchas = imagemDe(256, i => { const v = clamp((vm[i] - 0.5) * 2.4 + 0.5, 0, 1) * 255; return [v, v, v, 255]; });
    /* máscara de sujeira: preto com alfa nas manchas altas */
    const vs = valorRuido(128, [[8, 1], [16, 0.6], [32, 0.5], [64, 0.35]], r);
    TEX.sujo = imagemDe(128, i => [20, 14, 10, clamp((vs[i] - 0.5) * 5, 0, 1) * 255]);
    /* pinceladas curtas (textura de óleo) */
    const cp = canvas(256, 256), xp = cp.getContext('2d');
    xp.fillStyle = 'rgb(128,128,128)'; xp.fillRect(0, 0, 256, 256); xp.lineCap = 'round';
    for (let i = 0; i < 1100; i++) {
      const x = r() * 256, y = r() * 256, ang = -0.7 + r.g() * 0.6, len = 5 + r() * 20, w = 1 + r() * 3.2, v = r() < 0.5 ? 255 : 0;
      xp.strokeStyle = `rgba(${v},${v},${v},${(0.04 + r() * 0.09).toFixed(3)})`; xp.lineWidth = w;
      const dx = Math.cos(ang) * len, dy = Math.sin(ang) * len, cu = r.g() * 4;
      for (const [ox, oy] of [[0, 0], [-256, 0], [0, -256], [-256, -256]]) {
        xp.beginPath(); xp.moveTo(x + ox, y + oy); xp.quadraticCurveTo(x + ox + dx / 2 + cu, y + oy + dy / 2 - cu, x + ox + dx, y + oy + dy); xp.stroke();
      }
    }
    TEX.pincel = cp;
    /* fibras do papel */
    const cf = canvas(256, 256), xf = cf.getContext('2d');
    xf.fillStyle = 'rgb(128,128,128)'; xf.fillRect(0, 0, 256, 256); xf.lineCap = 'round';
    for (let i = 0; i < 700; i++) {
      const x = r() * 256, y = r() * 256, ang = r() * TAU, len = 3 + r() * 12, v = r() < 0.55 ? 255 : 0;
      xf.strokeStyle = `rgba(${v},${v},${v},${(0.05 + r() * 0.1).toFixed(3)})`; xf.lineWidth = 0.5 + r() * 0.8;
      for (const [ox, oy] of [[0, 0], [-256, 0], [0, -256], [-256, -256]]) {
        xf.beginPath(); xf.moveTo(x + ox, y + oy); xf.quadraticCurveTo(x + ox + Math.cos(ang + 0.5) * len / 2, y + oy + Math.sin(ang + 0.5) * len / 2, x + ox + Math.cos(ang) * len, y + oy + Math.sin(ang) * len); xf.stroke();
      }
    }
    TEX.fibras = cf;
    return TEX;
  }
  /* cobre o quadro inteiro com uma textura, em espaço de pixels escalado por 'esc' */
  function cobrir(ctx, nome, comp, alfa, ox, oy, esc) {
    const c = ctx.canvas;
    ctx.save(); ctx.setTransform(esc, 0, 0, esc, 0, 0);
    ctx.globalCompositeOperation = comp; ctx.globalAlpha = alfa;
    ctx.translate(-ox, -oy);
    ctx.fillStyle = ctx.createPattern(texturas()[nome], 'repeat');
    ctx.fillRect(ox, oy, c.width / esc + 2, c.height / esc + 2);
    ctx.restore();
  }
  /* preenche uma forma com uma textura (espaço de desenho) */
  function texturaEm(ctx, f, nome, comp, alfa, ox = 0, oy = 0, esc = 1) {
    const [x0, y0, x1, y1] = f.bb;
    ctx.save(); ctx.clip(f.p); ctx.globalCompositeOperation = comp; ctx.globalAlpha = alfa;
    ctx.translate(ox, oy); ctx.scale(esc, esc);
    ctx.fillStyle = ctx.createPattern(texturas()[nome], 'repeat');
    ctx.fillRect((x0 - ox) / esc, (y0 - oy) / esc, (x1 - x0) / esc, (y1 - y0) / esc);
    ctx.restore();
  }

  /* ===================================================================== */
  /* Gente: dados de região, raça, papel                                    */
  /* ===================================================================== */
  const PELES = {
    palida: [232, 196, 168], clara: [224, 178, 140], rosada: [222, 166, 136], oliva: [192, 146, 102],
    morena: [164, 112, 74], parda: [134, 88, 58], escura: [98, 64, 42], retinta: [74, 48, 34]
  };
  const CABELOS = {
    negro: [26, 21, 19], castanho_escuro: [56, 38, 27], castanho: [92, 62, 40], castanho_claro: [128, 94, 60],
    ruivo: [140, 60, 28], acobreado: [110, 50, 28], loiro: [180, 144, 86], loiro_palido: [208, 190, 148],
    grisalho: [116, 106, 98], cinza: [152, 148, 142], branco: [216, 212, 204]
  };
  const OLHOS = { castanho: [80, 50, 30], escuro: [44, 30, 22], verde: [84, 106, 62], azul: [82, 116, 150], cinza: [112, 118, 124], ambar: [156, 106, 40], mel: [124, 86, 42] };

  /* padrões por região: pele, cabelo, olhos, roupa, fundo do retrato e clima; e quanto de sujeira, fome, frio etc. */
  const REG_DEF = {
    brumafunda: { pele: ['palida', 'clara', 'clara', 'rosada', 'oliva', 'clara'], cabelo: ['castanho_escuro', 'castanho', 'negro', 'castanho', 'ruivo', 'castanho_claro'], olhos: ['castanho', 'cinza', 'verde', 'azul', 'castanho'],
      roupa: [[72, 80, 62], [90, 76, 56], [62, 60, 56], [98, 92, 76], [70, 58, 44]], fundo: [20, 25, 22], tint: [70, 92, 74], clima: 'nevoa', sujeira: 0.55, halfling: 0.22 },
    vale_putrido: { pele: ['palida', 'clara', 'oliva', 'palida'], cabelo: ['castanho', 'castanho_escuro', 'negro', 'castanho_claro'], olhos: ['castanho', 'cinza', 'verde'],
      roupa: [[112, 104, 70], [90, 92, 60], [140, 130, 104], [70, 64, 50]], fundo: [26, 26, 17], tint: [120, 118, 54], clima: 'miasma', sujeira: 0.5, doenca: 0.55 },
    terra_magra: { pele: ['clara', 'oliva', 'morena', 'rosada', 'oliva'], cabelo: ['castanho', 'castanho_claro', 'loiro', 'castanho_escuro', 'negro'], olhos: ['castanho', 'mel', 'cinza', 'azul'],
      roupa: [[128, 104, 66], [104, 84, 56], [150, 128, 90], [86, 70, 50]], fundo: [30, 25, 17], tint: [150, 118, 62], clima: 'poeira', sujeira: 0.6, magreza: 0.6, sol: 0.5 },
    cinzal: { pele: ['clara', 'oliva', 'morena', 'parda'], cabelo: ['negro', 'castanho_escuro', 'castanho'], olhos: ['castanho', 'escuro', 'ambar'],
      roupa: [[66, 58, 54], [92, 70, 54], [52, 46, 44], [110, 84, 60]], fundo: [30, 18, 13], tint: [180, 74, 30], clima: 'cinza', sujeira: 0.75, fuligem: 0.8, queimado: 0.35 },
    sahrim: { pele: ['oliva', 'morena', 'parda', 'escura', 'morena', 'retinta'], cabelo: ['negro', 'negro', 'castanho_escuro'], olhos: ['castanho', 'escuro', 'ambar', 'cinza'],
      roupa: [[58, 66, 108], [156, 126, 84], [118, 44, 40], [196, 186, 164], [74, 60, 92]], fundo: [28, 23, 19], tint: [160, 128, 84], clima: 'areia', sujeira: 0.3, lenco: 0.55, gnomo: 0.12 },
    durnhal: { pele: ['clara', 'rosada', 'clara', 'oliva', 'palida'], cabelo: ['castanho', 'negro', 'castanho_escuro', 'loiro', 'castanho_claro'], olhos: ['castanho', 'cinza', 'azul', 'verde'],
      roupa: [[66, 66, 70], [96, 38, 30], [52, 48, 46], [84, 76, 70]], fundo: [19, 21, 26], tint: [92, 102, 124], clima: 'forja', sujeira: 0.45, marca: 0.6, anao: 0.18 },
    aelvarin: { pele: ['clara', 'palida', 'oliva', 'morena', 'clara'], cabelo: ['castanho', 'loiro', 'castanho_escuro', 'negro', 'loiro_palido'], olhos: ['verde', 'castanho', 'mel', 'cinza'],
      roupa: [[64, 84, 52], [120, 104, 56], [82, 70, 48], [150, 136, 86], [48, 64, 46]], fundo: [17, 25, 18], tint: [96, 136, 64], clima: 'folhas', sujeira: 0.35, elfo: 0.32, envelhecido: 0.35 },
    planicie_rubra: { pele: ['clara', 'oliva', 'morena', 'parda', 'rosada', 'escura'], cabelo: ['castanho', 'negro', 'castanho_escuro', 'ruivo', 'loiro'], olhos: ['castanho', 'cinza', 'verde', 'azul', 'escuro'],
      roupa: [[110, 46, 34], [92, 70, 50], [70, 56, 46], [128, 96, 64]], fundo: [30, 18, 15], tint: [156, 54, 40], clima: 'fumaca', sujeira: 0.6, sangue: 0.35, meioorc: 0.12 },
    ermo_branco: { pele: ['palida', 'rosada', 'clara', 'rosada'], cabelo: ['loiro', 'ruivo', 'loiro_palido', 'castanho_claro', 'castanho'], olhos: ['azul', 'cinza', 'verde', 'azul'],
      roupa: [[96, 84, 70], [70, 74, 80], [120, 104, 84], [60, 52, 48]], fundo: [21, 25, 32], tint: [146, 166, 196], clima: 'neve', sujeira: 0.3, frio: 0.75, pele_: 0.7 },
    mares_cinzentas: { pele: ['oliva', 'morena', 'clara', 'parda', 'rosada'], cabelo: ['negro', 'castanho_escuro', 'castanho', 'grisalho'], olhos: ['cinza', 'castanho', 'azul', 'verde'],
      roupa: [[58, 66, 74], [82, 72, 56], [40, 50, 60], [104, 96, 80]], fundo: [19, 23, 27], tint: [104, 124, 136], clima: 'mare', sujeira: 0.35, sal: 0.65, sol: 0.4 },
    limiar: { pele: ['palida', 'clara'], cabelo: ['cinza', 'negro', 'branco'], olhos: ['cinza', 'azul'],
      roupa: [[60, 56, 66], [40, 38, 46], [84, 80, 90]], fundo: [21, 17, 26], tint: [112, 92, 146], clima: 'limiar', sujeira: 0.2, palidez: 0.6 }
  };
  const REG_ALEATORIA = ['brumafunda', 'brumafunda', 'vale_putrido', 'terra_magra', 'cinzal', 'sahrim', 'durnhal', 'durnhal', 'aelvarin', 'planicie_rubra', 'ermo_branco', 'mares_cinzentas'];
  const REG_PISTAS = [
    ['durnhal', ['durnhal', 'forca alta', 'ferrumgard', 'minas de durn', 'juramento', 'palicada', 'escadaria baixa', 'desmarcad', 'de ferro']],
    ['aelvarin', ['aelvarin', 'clareira', 'coracao-de-seiva', 'seiva', 'dizimo', 'podadores', 'raizes partidas', 'elfa', 'elfic']],
    ['sahrim', ['sahrim', 'mil espelhos', 'oasis', 'arquivo de areia', 'bazar', 'polidor', 'tributo de lembr', 'lembrantes', 'vazios', 'sem rosto']],
    ['brumafunda', ['brumafunda', 'vau-das-lapides', 'tres pocos', 'charco', 'moinho dos corvos', 'abadia', 'porto dos ossos', 'brejo', 'morte una', 'encruzilhada']],
    ['vale_putrido', ['vale putrido', 'lazareto', 'ribeira verde', 'fossas', 'febre', 'ponte negra', 'na cal']],
    ['terra_magra', ['terra magra', 'graoseco', 'celeiro', 'meio-caminho', 'herdade', 'vale-raso', 'trigo']],
    ['cinzal', ['cinzal', 'qal-vitra', 'posto da brasa', 'forno frio', 'catador', 'ourives']],
    ['planicie_rubra', ['planicie', 'acampamento rubro', 'ponte partida', 'companhia d', 'circulo']],
    ['ermo_branco', ['ermo', 'ultimo fogo', 'torre de vigia do norte', 'pelo norte', 'lei da lenha', 'conselho da brasa', 'congelad']],
    ['mares_cinzentas', ['ilha', 'farol', 'recife', 'mar ', 'mares', 'das mares', 'perola', 'coral', 'afogad', 'garca torta', 'bacalhau']],
    ['limiar', ['limiar']]
  ];
  let LOCAIS_IDX = null;
  function regiaoDoTexto(t) {
    if (!LOCAIS_IDX) {
      LOCAIS_IDX = [];
      try {
        if (typeof LOCAIS !== 'undefined') for (const l of Object.values(LOCAIS)) {
          if (!l || !l.reg) continue;
          for (const nm of [l.n, l.estalagem]) if (nm) { const k = sem(nm).replace(/^(o|a|os|as) /, '').replace(/,.*$/, '').trim(); if (k.length > 4) LOCAIS_IDX.push([k, l.reg]); }
        }
      } catch (e) { /* sem mundo carregado */ }
    }
    const pontos = {};
    for (const [k, reg] of LOCAIS_IDX) if (t.includes(k)) pontos[reg] = (pontos[reg] || 0) + 2;
    for (const [reg, l] of REG_PISTAS) { const n = conta(t, l); if (n) pontos[reg] = (pontos[reg] || 0) + n; }
    let best = null, bv = 0;
    for (const [reg, v] of Object.entries(pontos)) if (v > bv && REG_DEF[reg]) { best = reg; bv = v; }
    return best;
  }
  /* CULTURAS[reg].aparencia (outro autor, js/culturas*.js): lista de detalhes de aparência do povo da região.
     Cada pessoa sorteia um ou dois desses detalhes como inspiração; só pistas visuais seguras são usadas. */
  function culturaLinhas(reg) {
    try {
      if (typeof CULTURAS === 'undefined' || !CULTURAS || !CULTURAS[reg]) return [];
      const a = CULTURAS[reg].aparencia;
      if (!a) return [];
      if (typeof a === 'string') return a.split(/[.;]\s+/).map(sem).filter(Boolean);
      if (Array.isArray(a)) return a.map(v => sem(typeof v === 'string' ? v : JSON.stringify(v)));
      if (typeof a === 'object') return Object.values(a).flatMap(v => (Array.isArray(v) ? v : [v])).map(v => sem(String(v)));
    } catch (e) { /* cultura indisponível */ }
    return [];
  }
  function pistasCultura(c) {
    const p = {};
    if (!c) return p;
    if (tem(c, ['pele escura', 'pele negra', 'retint'])) p.pele = 'escura';
    else if (tem(c, ['pele morena', 'bronzead', 'trigueir', 'queimad de sol', 'queimada de sol', 'curtid'])) p.pele = 'morena';
    else if (tem(c, ['pele clara', 'pele palida', 'alv', 'palid'])) p.pele = 'palida';
    if (tem(c, ['cabelos negros', 'cabelo negro', 'cabelos pretos'])) p.cabelo = 'negro';
    else if (tem(c, ['ruiv'])) p.cabelo = 'ruivo';
    else if (tem(c, ['loir', 'lour'])) p.cabelo = 'loiro';
    else if (tem(c, ['grisalh', 'cabelo branco', 'cabelos brancos'])) p.cabelo = 'grisalho';
    if (tem(c, ['cortado rente', 'raspad', 'rapad'])) p.estilo = 'raspado';
    else if (tem(c, ['tranca', 'trancas', 'trancad'])) p.estilo = 'trancas';
    if (tem(c, ['capuz'])) p.cob = 'capuz';
    else if (tem(c, ['lenco na cabeca', 'lenco amarrado', 'turbante', 'pano na cabeca'])) p.cob = 'lenco';
    else if (tem(c, ['veu'])) p.cob = 'veu';
    else if (tem(c, ['gorro'])) p.cob = 'gorro';
    else if (tem(c, ['chapeu de palha'])) p.cob = 'palha';
    else if (tem(c, ['chapeu'])) p.cob = 'aba';
    if (tem(c, ['avental'])) p.camada = 'avental';
    else if (tem(c, ['xale', 'mortalha'])) p.camada = 'xale';
    else if (tem(c, ['pele de', 'peles', 'pelica', 'gola de pele'])) p.camada = 'pele_gola';
    else if (tem(c, ['sineta', 'sininho', 'saquinho de pregos', 'pregos no pescoco'])) p.camada = 'sinetas';
    else if (tem(c, ['lenco no pescoco', 'cachecol'])) p.camada = 'lenco_pescoco';
    if (tem(c, ['magr', 'bochechas fundas', 'encovad', 'ossud'])) p.magro = 1;
    if (tem(c, ['lama', 'terra', 'encardid', 'sujo', 'suja'])) p.sujo = 1;
    if (tem(c, ['fuligem', 'cinza nos', 'carvao', 'fumo'])) p.fuligem = 1;
    if (tem(c, ['cicatriz no rosto', 'cicatriz na cara', 'cicatrizes no rosto'])) p.cicatriz = 1;
    if (tem(c, ['brinco', 'argola na orelha'])) p.brinco = 1;
    if (tem(c, ['barba'])) p.barba = 1;
    if (tem(c, ['sardas', 'sardent'])) p.sardas = 1;
    if (tem(c, ['rosto vermelho', 'bochechas vermelhas', 'rachad de frio', 'queimadura de frio'])) p.rubor = 1;
    return p;
  }
  const RACAS = { humano: 'humano', humana: 'humano', anao: 'anao', ana: 'anao', elfo: 'elfo', elfa: 'elfo', 'alto elfo': 'elfo', halfling: 'halfling', draconato: 'draconato', gnomo: 'gnomo', gnoma: 'gnomo', meioelfo: 'meioelfo', 'meio-elfo': 'meioelfo', 'meio elfo': 'meioelfo', meioorc: 'meioorc', 'meio-orc': 'meioorc', 'meio orc': 'meioorc', orc: 'meioorc', tiefling: 'tiefling', tiferino: 'tiefling', tiferina: 'tiefling' };
  const normRaca = x => (x ? RACAS[sem(x).trim()] || null : null);
  function racaDoTexto(orig, t) {
    if (/\banã\b|\banões\b/i.test(orig) || tem(t, ['anao', 'anoes'], 1)) return 'anao';
    if (tem(t, ['meio-elf', 'meio elf']) || (tem(t, ['elfa', 'elfo']) && tem(t, ['humano', 'humana', 'lenhador']))) return 'meioelfo';
    if (tem(t, ['elfo', 'elfa', 'elfic', 'elfos'])) return 'elfo';
    if (tem(t, ['gnomo', 'gnoma'])) return 'gnomo';
    if (tem(t, ['halfling', 'pequenino'])) return 'halfling';
    if (tem(t, ['meio-orc', 'meio orc', 'orc'], 1)) return 'meioorc';
    if (tem(t, ['tiefling', 'tiferin', 'chifres'])) return 'tiefling';
    if (tem(t, ['draconato', 'escamas'])) return 'draconato';
    if (tem(t, ['sacerdote da seiva', 'sacerdotes da seiva', 'colhedor']) || (tem(t, ['seiva']) && /(iel|ith|wen|mir|thil)\b/.test(t.split('.')[0]))) return 'elfo';
    return null;
  }
  function racaRegional(RD, r) {
    const x = r();
    let acc = 0;
    for (const k of ['elfo', 'halfling', 'anao', 'gnomo', 'meioorc']) { acc += RD[k] || 0; if (x < acc) return k; }
    if (x < acc + 0.04) return 'meioelfo';
    if (x < acc + 0.06) return 'tiefling';
    if (x < acc + 0.075) return 'draconato';
    return 'humano';
  }
  /* gênero: títulos pesam muito, depois pronomes e palavras de papel no começo da descrição, por fim a terminação do nome */
  const T_FEM = ['irma', 'mae', 'dona', 'velha', 'vo', 'avo', 'senhora', 'capita', 'inquisidora', 'ancia', 'madre', 'rainha', 'imperatriz', 'herdeira', 'patroa', 'sora', 'tia', 'a'];
  const T_MASC = ['irmao', 'pai', 'padre', 'senhor', 'sargento', 'capitao', 'tenente', 'mestre', 'velho', 'rei', 'imperador', 'sor', 'frei', 'comissario', 'patrao', 'tio', 'comandante', 'mestre-mordomo', 'capelao-engenheiro', 'irmao-colhedor', 'anciao', 'o'];
  const P_FEM = ['ela', 'filha', 'neta', 'mae', 'viuva', 'esposa', 'mulher', 'menina', 'garota', 'moca', 'freira', 'irma', 'sobrinha', 'matriarca', 'avo', 'parteira', 'lavadeira', 'curandeira', 'faroleira', 'tecela', 'tecedeira', 'polidora', 'vendedora', 'desertora', 'lavradora', 'catadora', 'pedreira', 'fiandeira', 'estalajadeira', 'taverneira', 'padeira', 'destiladora', 'cega', 'condenada', 'presa', 'trancada', 'acusada', 'ex-juramentada', 'herdeira', 'sacerdotisa', 'velha', 'dona', 'senhora', 'capita', 'ancia', 'vazia', 'inquisidora', 'imperatriz', 'rainha', 'guardia', 'porteira', 'poeta cega', 'cozinheira', 'escriva', 'mendiga', 'peregrina', 'cacadora', 'ferreira', 'lider dos podadores'];
  const P_MASC = ['ele', 'filho', 'neto', 'pai', 'viuvo', 'marido', 'homem', 'menino', 'garoto', 'rapaz', 'frei', 'irmao', 'sobrinho', 'padre', 'monge', 'ferreiro', 'moleiro', 'coveiro', 'cozinheiro', 'mordomo', 'escrivao', 'mineiro', 'pescador', 'lenhador', 'veterano', 'desertor', 'oficial', 'preso', 'condenado', 'expulso', 'jogado', 'congelado', 'estalajadeiro', 'taverneiro', 'sacerdote', 'velho', 'senhor', 'capitao', 'sargento', 'tenente', 'comissario', 'imperador', 'rei', 'arpoador', 'cego', 'gnomo', 'ourives', 'cacador', 'campeao', 'guardiao', 'dono', 'um vazio', 'sor', 'mascate', 'alquimista', 'capelao', 'recruta', 'catador', 'mendigo', 'peregrino'];
  function generoDoTexto(nome, desc, r) {
    const n = sem(nome).trim(), d = sem(desc);
    let s = 0; // >0 feminino
    const tk = n.split(/[\s,]+/).filter(Boolean);
    if (tk.length) {
      if (T_FEM.includes(tk[0])) s += 5;
      if (T_MASC.includes(tk[0])) s -= 5;
    }
    const pal = d.split(/[^a-z-]+/).filter(Boolean);
    pal.forEach((w, i) => {
      const peso = (w === 'ela' || w === 'ele') ? 3 : i < 4 ? 2.2 : 1;
      if (P_FEM.includes(w)) s += peso;
      if (P_MASC.includes(w)) s -= peso;
    });
    const proprio = tk.find(w => !T_FEM.includes(w) && !T_MASC.includes(w) && w.length > 1);
    if (proprio) {
      if (/a$/.test(proprio)) s += 1.5;
      else if (/o$/.test(proprio)) s -= 1.5;
      else if (/(in|ie|el|nn|ll|dd|sa|ra)$/.test(proprio)) s += 0;
      else s -= 0.4;
    }
    if (Math.abs(s) < 0.2) return r() < 0.5 ? 'f' : 'm';
    return s > 0 ? 'f' : 'm';
  }
  /* idade: números por extenso ("catorze anos"), idade aparente ("cara de cinquenta") e palavras ("menino", "velha") */
  const NUMS = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, treze: 13, catorze: 14, quatorze: 14, quinze: 15, dezesseis: 16, dezessete: 17, dezoito: 18, dezenove: 19, vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50, sessenta: 60, setenta: 70, oitenta: 80, noventa: 90, cem: 100 };
  const NW = Object.keys(NUMS).sort((x, y) => y.length - x.length).join('|');
  const NRE = `(\\d{1,3}|(?:${NW})(?:\\s+e\\s+(?:${NW}))?)`;
  const RE_APAR = new RegExp(`(?:cara|rosto|jeito) de ${NRE}(?![a-z])|parece ter ${NRE}(?![a-z])`);
  const RE_IDADE = new RegExp(`(?:^|[,.;:]\\s*|(?:^|[^a-z])(?:tem|de|com)\\s+)${NRE}\\s+anos(?![a-z])(?!\\s+de\\s)`);
  const numero = s => (/^\d+$/.test(s) ? +s : s.split(/\s+e\s+/).reduce((t, p) => t + (NUMS[p] || 0), 0));
  const IDADE_PAL = [
    [['bebe', 'recem-nascid'], 2], [['menino', 'menina', 'crianca', 'garotinh'], 9], [['garoto', 'garota', 'mocinh'], 14],
    [['jovem', 'moca', 'rapaz', 'recruta', 'aprendiz', 'novato', 'novata'], 19],
    [['mais velh', 'anciao', 'ancia', 'matriarca', 'patriarca', 'idos'], 76], [['velho', 'velha', 'avo', 'curvad'], 66], [['vo'], 70],
    [['veterano', 'veterana', 'grisalh'], 52], [['mae', 'pai', 'viuva', 'viuvo', 'patrao', 'chefe'], 42]
  ];
  function idadeDoTexto(t) {
    let m = t.match(RE_APAR);
    const aparente = m ? numero(m[1] || m[2]) : 0;
    m = t.match(RE_IDADE);
    const real = m ? numero(m[1]) : 0;
    let pal = 0;
    for (const [l, v] of IDADE_PAL) if (tem(t, l, l[0] === 'vo')) { pal = v; break; }
    return { aparente, real, pal };
  }
  const FAIXAS = { crianca: [6, 12], jovem: [15, 24], adulto: [27, 52], velho: [58, 82] };
  /* papel: ofício principal, na ordem de prioridade */
  const PAPEIS = [
    ['nobre', ['imperador', 'imperatriz', 'rainha', 'herdeir', 'princes', 'principe', 'rei '], 0],
    ['inquisidor', ['inquisidor'], 0],
    ['sectario', ['sineiro', 'ordem do ultimo sino', 'seita', 'cultista', 'sectari'], 0],
    ['freira', ['freira', 'abadessa', 'madre', 'porteira da abadia', 'morte una', 'irma '], 0],
    ['sacerdote', ['padre', 'sacerdot', 'capela', 'clerig', 'monge', 'frei', 'colhedor', 'beato', 'pregador', 'bispo', 'destiladora', 'bencao', 'bencaos'], 0],
    ['soldado', ['sargento', 'soldad', 'recruta', 'guarda', 'guarnic', 'tenente', 'oficial', 'veterano', 'coletor', 'juramentad', 'desertor', 'pagador', 'comandante', 'vigia', 'cordao', 'capitao dos'], 0],
    ['taverneiro', ['taverneir', 'estalajadeir', 'cozinheir', 'taberneir', 'da estalagem'], 0],
    ['coveiro', ['coveir', 'cavador', 'salga os mortos', 'enterra'], 0],
    ['ferreiro', ['ferreir', 'forja', 'ourives', 'fundidor'], 0],
    ['mineiro', ['mineir', 'minas de', 'pedreir'], 0],
    ['marujo', ['pescador', 'marujo', 'marinheir', 'arpoador', 'mergulhador', 'faroleir', 'patrao', 'barco', 'navio', 'bacalhau', 'contrabandista das mares'], 0],
    ['criminoso', ['contrabandista', 'salteador', 'capanga', 'ladra', 'ladrao', 'bandid', 'assassin', 'vende liberdade', 'chefe de salteadores'], 0],
    ['mercenario', ['companhia', 'campeao', 'mercenari', 'lutador', 'luta no circulo'], 0],
    ['cacador', ['cacador', 'cacadora', 'cacadores'], 0],
    ['catador', ['catador', 'catadora', 'catadores'], 0],
    ['erudito', ['escriv', 'escriba', 'arquivist', 'alquimist', 'boticari', 'erudit', 'estudios', 'poeta', 'recita', 'livro'], 0],
    ['curandeiro', ['curandeir', 'parteir', 'ervas', 'medic', 'cirurgi'], 0],
    ['mendigo', ['mendig', 'esmola', 'pedinte', 'vazio', 'vazia'], 0],
    ['peregrino', ['peregrin', 'viaja pelo', 'andarilh', 'romeir'], 0],
    ['mercador', ['vendedor', 'mercador', 'comerciant', 'bazar', 'mascate', 'negocia', 'dona da corrente'], 0],
    ['notavel', ['mordomo', 'senhor ', 'senhora', 'nobre', 'comissario', 'conselho', 'anciao', 'ancia', 'dono dos', 'dono da'], 0],
    ['artesao', ['polidor', 'artesa', 'oleir', 'carpinteir', 'sapateir', 'talha', 'tecela', 'tecedeir', 'fiandeir'], 0],
    ['campones', ['lavrador', 'campones', 'aldea', 'moleir', 'lenhador', 'padeir', 'lavadeir', 'pastor', 'trigo', 'semente', 'herdade'], 0]
  ];
  function papelDoTexto(t) {
    for (const [p, l] of PAPEIS) if (tem(t, l)) {
      if (p === 'soldado' && tem(t, ['capita', 'capitao']) && tem(t, ['navio', 'barco', 'mar ', 'mares', 'contrabandista'])) return 'marujo';
      return p;
    }
    if (tem(t, ['capita', 'capitao'])) return tem(t, ['navio', 'barco', 'mar', 'contrabandista']) ? 'marujo' : tem(t, ['companhia']) ? 'mercenario' : 'soldado';
    return null;
  }
  const HUMORES = [
    ['vazio', ['vazio', 'vazia', 'repete nomes', 'pagou lembrancas demais']],
    ['medo', ['medo', 'assustad', 'foge', 'fugiu', 'esconde-se', 'treme', 'apavorad']],
    ['crueldade', ['pregou', 'enforcou', 'cruel', 'tortur', 'acougueiro', 'escolhe o nome', 'testam a ponte', 'vende qualquer', 'sangrava', 'recolhe vazios', 'vende colo', 'nunca pagou', 'paga por dente', 'joga']],
    ['fe', ['reza', 'bencao', 'acredita', 'devot', 'prece', 'oracao', 'sagrad', 'morte de verdade', 'faz o certo', 'fe proibida']],
    ['tristeza', ['chora', 'luto', 'perdeu', 'enforcado por', 'saudade', 'esquecer os proprios filhos', 'pergunta se', 'filho dela']],
    ['cansaco', ['nao dorme', 'cansad', 'exaust', 'bebe para dormir', 'deixou os dedos', 'ja pagou', 'nao fia mais', 'economiza forca']],
    ['fome', ['fome', 'racao', 'esfomead', 'roubar um pao', 'roubo de pao']],
    ['desconfianca', ['desconfi', 'contrabandista', 'vende ', 'cobra ', 'delac', 'segredo', 'lucro', 'mercado', 'sabe onde', 'compra ']],
    ['raiva', ['odio', 'raiva', 'furia', 'vinganca', 'arrancou', 'matou']],
    ['gentil', ['gentil', 'sorri', 'bondos', 'sopa aos', 'caldo quente', 'cuidar', 'nao cobra', 'paciente', 'carinh', 'ama a irma']],
    ['orgulho', ['imperador', 'imperatriz', 'herdeir', 'poderoso', 'mestre-mordomo', 'nobre', 'ordem e o mesmo']],
    ['determinacao', ['cumpre', 'jura', 'nunca se rendeu', 'lidera', 'plano', 'recusou', 'defende']]
  ];
  const HUMOR_PAPEL = { soldado: ['determinacao', 'cansaco', 'desconfianca', 'neutro'], campones: ['cansaco', 'fome', 'neutro', 'desconfianca', 'tristeza'], criminoso: ['desconfianca', 'crueldade', 'neutro'], sacerdote: ['fe', 'neutro', 'gentil', 'crueldade'], freira: ['fe', 'cansaco', 'gentil'], nobre: ['orgulho', 'crueldade', 'neutro'], mendigo: ['fome', 'medo', 'cansaco', 'vazio'], marujo: ['desconfianca', 'cansaco', 'neutro'], taverneiro: ['desconfianca', 'gentil', 'cansaco'], coveiro: ['cansaco', 'neutro', 'tristeza'], crianca: ['medo', 'neutro', 'tristeza', 'neutro', 'gentil'], sectario: ['fe', 'crueldade', 'vazio'], inquisidor: ['crueldade', 'determinacao', 'orgulho'], mercenario: ['determinacao', 'crueldade', 'cansaco'] };
  const HUMOR_ALIAS = { cansado: 'cansaco', cansaco: 'cansaco', medo: 'medo', medroso: 'medo', assustado: 'medo', desconfiado: 'desconfianca', desconfianca: 'desconfianca', fome: 'fome', faminto: 'fome', cruel: 'crueldade', crueldade: 'crueldade', fe: 'fe', devoto: 'fe', triste: 'tristeza', tristeza: 'tristeza', raiva: 'raiva', irritado: 'raiva', furioso: 'raiva', gentil: 'gentil', bondoso: 'gentil', alegre: 'gentil', orgulho: 'orgulho', arrogante: 'orgulho', determinado: 'determinacao', determinacao: 'determinacao', vazio: 'vazio', neutro: 'neutro', sereno: 'neutro', calmo: 'neutro', ganancia: 'desconfianca', ganancioso: 'desconfianca' };
  const normHumor = h => (h ? HUMOR_ALIAS[sem(h).trim()] || null : null);
  function humorDoTexto(t, papel, r) {
    let best = null, bv = 0;
    for (const [h, l] of HUMORES) { const v = conta(t, l); if (v > bv) { best = h; bv = v; } }
    if (best) return best;
    return r.pick(HUMOR_PAPEL[papel] || ['neutro', 'cansaco', 'desconfianca', 'neutro', 'tristeza', 'determinacao']);
  }
  function especiaisDoTexto(t) {
    const e = {};
    if (tem(t, ['cega', 'cego'], 1)) e.cego = 1;
    if (tem(t, ['sem olhos'])) e.semOlhos = 1;
    if (tem(t, ['um olho so', 'caolh', 'tapa-olho', 'tapa olho', 'um olho de vidro'])) e.umOlho = 1;
    if (tem(t, ['sem rosto', 'prata lisa', 'no lugar do rosto'])) e.semRosto = 1;
    if (tem(t, ['fundida ao', 'cerne da', 'pele de casca'])) e.casca = 1;
    if (tem(t, ['queima ha', 'feito de brasa', 'em brasa viva', 'que queima', 'ardendo'])) e.brasa = 1;
    if (tem(t, ['rosto virou vidro', 'metade do rosto'])) e.vidro = 1;
    if (tem(t, ['coral'])) e.coral = 1;
    if (tem(t, ['agua no lugar dos olhos'])) e.olhosAgua = 1;
    if (tem(t, ['congelad', 'gelo nos', 'geada'])) e.gelo = 1;
    if (tem(t, ['na cal', 'de cal', 'caiad'])) e.cal = 1;
    if (tem(t, ['um vazio', 'uma vazia', 'pagou lembrancas demais'])) e.vazio = 1;
    if (tem(t, ['oculos', 'lentes'])) e.oculos = 1;
    if (tem(t, ['arrancou a marca', 'arrancou a propria marca', 'sem-marca'])) e.marcaArrancada = 1;
    else if (tem(t, ['juramento', 'marca a brasa', 'juramentad'])) e.marcaFerro = 1;
    if (tem(t, ['queimad', 'queimadura'])) e.queimado = 1;
    if (tem(t, ['cicatriz', 'retalhad', 'cortes no rosto'])) e.cicatriz = 1;
    if (tem(t, ['cabelo branco', 'cabelos brancos', 'cabelo de velha', 'branco como algodao'])) e.cabelo = 'branco';
    else if (tem(t, ['grisalh', 'cabelo cinza'])) e.cabelo = 'grisalho';
    else if (tem(t, ['ruiv'])) e.cabelo = 'ruivo';
    else if (tem(t, ['loir', 'louro', 'loura'])) e.cabelo = 'loiro';
    else if (tem(t, ['cabelo castanho', 'cabelos castanhos'])) e.cabelo = 'castanho';
    else if (tem(t, ['cabelo negro', 'cabelos negros', 'cabelo preto'])) e.cabelo = 'negro';
    if (tem(t, ['careca', 'calvo', 'calva'], 1)) e.careca = 1;
    if (tem(t, ['barbud', 'barba'])) e.barba = 1;
    if (tem(t, ['sem barba', 'imberbe', 'barbeado'])) e.semBarba = 1;
    if (tem(t, ['sardas', 'sardent'])) e.sardas = 1;
    if (tem(t, ['banguela', 'sem dentes', 'desdentad'])) e.banguela = 1;
    if (tem(t, ['doente', 'febre', 'tosse', 'pustul'])) e.doente = 1;
    if (tem(t, ['bebe para', 'bebem', 'bebad', 'beberr'])) e.bebe = 1;
    if (tem(t, ['gordo', 'gorda', 'barrigud', 'inchad', 'roliç', 'rolic'])) e.gordo = 1;
    if (tem(t, ['magr', 'esquelet', 'ossudo', 'ossuda'])) e.magro = 1;
    if (tem(t, ['viuva', 'viuvo', 'de luto'])) e.luto = 1;
    if (tem(t, ['brinco'])) e.brinco = 1;
    if (tem(t, ['afogad'])) e.afogado = 1;
    if (tem(t, ['tatuag'])) e.tatuagem = 1;
    if (tem(t, ['mascara'])) e.mascara = 1;
    return e;
  }
  function faccaoDoTexto(t) {
    if (tem(t, ['ordem do ultimo sino', 'sineiro', 'seita'])) return 'sino';
    if (tem(t, ['de ferro', 'juramento', 'durnhal', 'imperador de ferro'])) return 'ferro';
    if (tem(t, ['da seiva', 'dizimo', 'aelvarin', 'verdejante'])) return 'seiva';
    if (tem(t, ['tributo de', 'sem rosto', 'mil espelhos', 'do arquivo'])) return 'espelhos';
    if (tem(t, ['do veu', 'afogada', 'tributo das mares', 'coral'])) return 'veu';
    if (tem(t, ['morte una'])) return 'morte';
    return null;
  }
  /* personagens recorrentes: traços fixos para que o busto converse com a prancha */
  const FIXOS = [
    { re: /teodric/, gen: 'm', anos: 46, raca: 'humano', reg: 'durnhal', papel: 'inquisidor', humor: 'determinacao', pele: 'clara', cabelo: 'grisalho', estilo: 'curto', barba: 'por_fazer', esp: { cicatriz: 1 }, semente: 'teodric' },
    { re: /corvin/, gen: 'm', anos: 63, raca: 'humano', reg: 'brumafunda', papel: 'sectario', humor: 'gentil', pele: 'clara', cabelo: 'branco', estilo: 'calvo', barba: 'curta', semente: 'corvin' },
    { re: /ilvane/, gen: 'f', anos: 52, raca: 'humano', reg: 'brumafunda', papel: 'freira', humor: 'cansaco', pele: 'clara', semente: 'ilvane' },
    { re: /cordasal/, gen: 'f', anos: 38, raca: 'humano', reg: 'mares_cinzentas', papel: 'capita_mar', humor: 'desconfianca', pele: 'oliva', cabelo: 'negro', estilo: 'trancas', esp: { cicatriz: 1, brinco: 1 }, semente: 'mara' },
    { re: /aurelian/, gen: 'm', anos: 58, raca: 'humano', reg: 'durnhal', papel: 'imperador_ferro', humor: 'orgulho', pele: 'clara', cabelo: 'grisalho', estilo: 'curto', barba: 'curta', semente: 'aurelian' },
    { re: /sylwen/, gen: 'f', anos: 40, raca: 'elfo', reg: 'aelvarin', papel: 'imperatriz_seiva', humor: 'orgulho', pele: 'palida', cabelo: 'loiro_palido', estilo: 'longo', esp: { casca: 1 }, semente: 'sylwen' },
    { re: /oth-ammon|oth ammon/, gen: 'm', anos: 50, raca: 'humano', reg: 'sahrim', papel: 'imperador_espelhos', humor: 'neutro', esp: { semRosto: 1 }, semente: 'oth' },
    { re: /morwenna/, gen: 'f', anos: 40, raca: 'humano', reg: 'mares_cinzentas', papel: 'imperatriz_coral', humor: 'tristeza', pele: 'palida', cabelo: 'negro', estilo: 'longo', esp: { afogado: 1 }, semente: 'morwenna' }
  ];

  /* ===================================================================== */
  /* Gente: montagem dos traços                                             */
  /* ===================================================================== */
  function montarPessoa(d) {
    const nome = String(d.nome || '').trim(), desc = String(d.desc || ''), apar = String(d.aparencia || '');
    const txtO = [nome, d.papel || '', apar, desc].join(' . ');
    const txt = sem(txtO);
    const fixo = FIXOS.find(f => f.re.test(sem(nome))) || {};
    const chave = d.semente != null ? 'S' + d.semente : fixo.semente ? 'F' + fixo.semente :
      [sem(nome), sem(desc), sem(apar), sem(d.papel), d.reg || '', d.raca || '', d.genero || '', d.idade || '', d.humor || ''].join('|');
    const r = Rng(hash('pessoa|' + chave));
    const t = { r, txt, nome };
    t.reg = REG_DEF[d.reg] ? d.reg : fixo.reg || regiaoDoTexto(txt) || r.sub('reg').pick(REG_ALEATORIA);
    const RD = REG_DEF[t.reg];
    const linhasC = culturaLinhas(t.reg), rcu = r.sub('cultura');
    const cult = linhasC.length ? [rcu.pick(linhasC), !desc && !apar && rcu.sim(0.6) ? rcu.pick(linhasC) : ''].join(' . ') : '';
    const PC = t.cult = fixo.semente ? {} : pistasCultura(cult);
    t.faccao = faccaoDoTexto(txt);
    t.raca = normRaca(d.raca) || fixo.raca || racaDoTexto(txtO, txt) || racaRegional(RD, r.sub('raca'));
    t.gen = d.genero === 'm' || d.genero === 'f' ? d.genero : fixo.gen || generoDoTexto(nome, [desc, apar, d.papel || ''].join(' '), r.sub('gen'));
    /* idade aparente */
    const ri = r.sub('idade'), id = idadeDoTexto(txt);
    if (d.idade && FAIXAS[d.idade]) t.anos = ri.i(FAIXAS[d.idade][0], FAIXAS[d.idade][1]);
    else if (typeof d.idade === 'number') t.anos = clamp(d.idade, 2, 99);
    else if (fixo.anos) t.anos = fixo.anos;
    else if (id.aparente) t.anos = id.aparente;
    else if (id.real) t.anos = id.real;
    else if (id.pal) t.anos = clamp(id.pal + ri.i(-4, 6), 3, 90);
    else { const x = ri(); t.anos = x < 0.2 ? ri.i(17, 24) : x < 0.78 ? ri.i(26, 54) : ri.i(56, 80); }
    if ((t.raca === 'elfo') && !id.aparente && t.anos > 40 && !tem(txt, ['velh', 'ancia', 'anciao'])) t.anos = ri.i(26, 44);
    t.idade = t.anos < 13 ? 'crianca' : t.anos < 25 ? 'jovem' : t.anos < 55 ? 'adulto' : 'velho';
    const cri = t.idade === 'crianca', velho = t.idade === 'velho', menor = t.anos < 16;
    /* o ofício vem do papel declarado, do nome e da primeira frase (o resto da descrição costuma falar de outras pessoas) */
    const frase1 = sem(desc.split(/[.;]/)[0] || '');
    /* "conselheiro da Imperatriz" serve à imperatriz, não é ela: tira os títulos que vêm depois de preposição */
    t.sujeito = (sem(d.papel || '') + ' . ' + sem(nome) + ' . ' + frase1 + ' . ' + sem(apar)).replace(/(^|[^a-z])(d[aoe]s?|ao|aos|pel[ao]s?|para [ao]s?|contra [ao]s?|com [ao]s?) (imperador|imperatriz|rainha|rei|herdeir[ao]|princes[ao]|principe)[a-z]*/g, '$1 ');
    t.papel = fixo.papel || papelDoTexto(t.sujeito) || papelDoTexto(txt.replace(/imperador|imperatriz|rainha|herdeir/g, '')) || (cri ? 'crianca' : 'campones');
    t.humor = normHumor(d.humor) || fixo.humor || humorDoTexto(txt, t.papel, r.sub('humor'));
    t.esp = Object.assign(especiaisDoTexto(txt), fixo.esp || {});
    if (PC.cicatriz) t.esp.cicatriz = 1;
    if (PC.brinco) t.esp.brinco = 1;
    if (PC.barba) t.esp.barba = 1;
    if (PC.sardas) t.esp.sardas = 1;
    if (PC.magro) t.esp.magro = 1;
    if (t.papel === 'sectario') t.esp.sinetas = 1;
    if (menor) { delete t.esp.cicatriz; delete t.esp.queimado; delete t.esp.marcaArrancada; delete t.esp.marcaFerro; delete t.esp.brasa; }
    const masc = t.gen === 'm';

    /* ---- pele ---- */
    const rp = r.sub('pele');
    let pele = cor(PELES[fixo.pele] || PELES[rp.pick(RD.pele)]);
    if (PC.pele && !fixo.pele) pele = mix(pele, PELES[PC.pele], 0.5);
    if (t.raca === 'meioorc') pele = mix(rp.pick([[128, 142, 104], [112, 124, 98], [140, 136, 112], [102, 116, 92]]), pele, 0.18);
    if (t.raca === 'tiefling') pele = rp.sim(0.6) ? rp.pick([[176, 82, 66], [150, 70, 78], [126, 88, 124], [168, 104, 96], [140, 128, 136]]) : pele;
    if (t.raca === 'elfo') pele = mix(pele, [238, 220, 196], 0.25);
    if (t.raca === 'draconato') pele = rp.pick([[150, 58, 44], [170, 136, 64], [72, 92, 128], [64, 108, 72], [58, 56, 60], [156, 100, 62], [176, 178, 184], [124, 100, 62], [92, 120, 108]]);
    pele = mix(pele, [150, 128, 104], rp.f(0, 0.12));                        // variação individual
    if (RD.sol) pele = mix(pele, mul(pele, 0.82), RD.sol * rp.f(0.2, 1));
    if (RD.doenca || t.esp.doente) pele = mix(pele, [196, 196, 156], (RD.doenca || 0.5) * rp.f(0.2, 0.7));
    if (RD.palidez) pele = mix(pele, [200, 196, 204], RD.palidez * 0.5);
    if (t.esp.cal) pele = mix(pele, [226, 224, 214], 0.7);
    if (t.esp.afogado) pele = mix(pele, [168, 186, 190], 0.5);
    if (t.esp.gelo) pele = mix(pele, [190, 204, 220], 0.45);
    if (t.esp.vazio) pele = dessat(pele, 0.35);
    if (velho) pele = dessat(pele, 0.12);
    t.pele = pele;
    t.corOlhos = cor(OLHOS[rp.pick(RD.olhos)]);
    if (t.raca === 'elfo' && rp.sim(0.5)) t.corOlhos = rp.pick([[110, 150, 120], [150, 130, 70], [120, 120, 160]]);
    if (t.raca === 'tiefling') t.corOlhos = rp.pick([[230, 176, 60], [210, 60, 40], [200, 200, 190]]);
    if (t.raca === 'draconato') t.corOlhos = rp.pick([[220, 170, 50], [200, 90, 40], [170, 200, 120]]);

    /* ---- rosto ---- */
    const rr = r.sub('rosto');
    const R = t.rosto = {};
    R.a = (masc ? 57 : 53.5) + rr.g() * 4;
    R.b = (masc ? 77 : 74) + rr.g() * 4.5;
    if (cri) { R.a = 55 + rr.g() * 2.5; R.b = 66 + rr.g() * 3; } else if (t.anos < 17) { R.a -= 2; R.b -= 4; }
    const ajR = { anao: [6, -3], elfo: [-4, 4], halfling: [3, -7], gnomo: [2, -7], meioorc: [5, 1] }[t.raca];
    if (ajR && !cri) { R.a += ajR[0]; R.b += ajR[1]; }
    R.cranio = 0.96 + rr.g() * 0.04;
    R.maca = 0.94 + rr.g() * 0.06 + (t.raca === 'elfo' ? 0.05 : 0);
    R.mand = (masc ? 0.8 : 0.7) + rr.g() * 0.09 + (t.raca === 'meioorc' ? 0.1 : t.raca === 'anao' ? 0.07 : t.raca === 'elfo' ? -0.08 : 0) + (cri ? -0.04 : 0);
    R.mandY = 0.58 + rr.g() * 0.08;
    R.qLarg = (masc ? 0.35 : 0.27) + rr.g() * 0.07 + (t.raca === 'meioorc' ? 0.06 : 0);
    R.queixo = 1 + rr.g() * 0.045;
    R.calvicie = 0;
    R.dx = rr.g() * 4; R.dy = rr.g() * 3; R.olhoY = rr.g() * 0.02;
    R.olhos = { dist: 0.4 + rr.g() * 0.03, larg: 0.33 + rr.g() * 0.03 + (cri ? 0.02 : 0), alt: 0.105 + rr.g() * 0.015 + (masc ? 0 : 0.008) + (cri ? 0.022 : 0) + (t.raca === 'elfo' ? -0.012 : 0),
      abertura: 1, incl: rr.g() * 0.028 + (t.raca === 'elfo' ? 0.05 : 0), iris: 1 + rr.g() * 0.07, pupila: 0.42, olhar: rr.g() * 0.45, olharY: 0,
      pesada: rr.f(0, 0.35) + (velho ? 0.4 : 0), olheira: rr.f(0, 0.3) + (velho ? 0.35 : 0) };
    R.sobr = { alt: 0.2 + rr.g() * 0.025, esp: (masc ? 1.1 : 0.78) + rr.g() * 0.3 + (t.raca === 'anao' ? 0.5 : 0) + (velho && masc ? 0.25 : 0), arco: rr.f(0.15, 0.85), dentro: 0, fora: 0, assim: 0 };
    R.nariz = { comp: 1 + rr.g() * 0.1, larg: (masc ? 0.21 : 0.18) + rr.g() * 0.03, curvo: rr.sim(0.18) ? rr.f(0.3, 1) : 0, torto: rr.sim(0.12) && !cri ? rr.g() * 0.07 : 0, ponta: rr.f(0.85, 1.25), desvio: 0 };
    if (t.raca === 'anao') { R.nariz.larg += 0.06; R.nariz.ponta = 1.45; }
    if (t.raca === 'gnomo') { R.nariz.larg += 0.05; R.nariz.comp = 1.15; R.nariz.ponta = 1.65; }
    if (t.raca === 'elfo') R.nariz.larg -= 0.04;
    if (t.raca === 'meioorc') { R.nariz.larg += 0.08; R.nariz.comp = 0.86; R.nariz.ponta = 1.3; }
    if (t.raca === 'halfling') { R.nariz.ponta = 1.2; R.nariz.comp = 0.9; }
    if (cri) { R.nariz.comp = 0.82; R.nariz.larg -= 0.03; R.nariz.ponta = 1.1; R.nariz.curvo = 0; }
    R.boca = { larg: (masc ? 0.27 : 0.25) + rr.g() * 0.03, sup: 0.5 + rr.f(0, 0.5) - (velho ? 0.2 : 0), inf: 0.6 + rr.f(0, 0.5) - (velho ? 0.15 : 0), curva: 0, assim: 0, aberta: 0, dentes: 0, cor: rr.f(0, 1) + (masc ? 0 : 0.35) };
    R.orelha = 1 + rr.g() * 0.12;
    /* expressão */
    const O = R.olhos, B = R.sobr, M = R.boca;
    const H_ = { cansaco: () => { O.abertura = 0.72; O.pesada += 0.35; O.olheira += 0.5; B.dentro = 0.15; M.curva = -0.3; },
      medo: () => { O.abertura = 1.3; B.dentro = 0.7; B.alt += 0.03; M.aberta = 0.4; M.curva = -0.2; O.pupila = 0.36; },
      desconfianca: () => { O.abertura = 0.74; B.assim = 0.6; O.olhar = 0.7 * (rr() < 0.5 ? -1 : 1); M.assim = 0.4; M.curva = -0.1; },
      fome: () => { O.abertura = 1.05; M.aberta = 0.22; O.olheira += 0.45; },
      crueldade: () => { O.abertura = 0.76; B.dentro = -0.65; M.assim = 0.75; M.curva = 0.25; },
      fe: () => { O.olharY = -0.75; O.abertura = 1.05; B.dentro = 0.3; M.curva = 0.05; },
      tristeza: () => { B.dentro = 0.6; M.curva = -0.5; O.olheira += 0.3; O.abertura = 0.82; O.olharY = 0.35; },
      raiva: () => { B.dentro = -0.85; O.abertura = 0.88; M.curva = -0.4; M.dentes = 0.6; M.aberta = 0.12; },
      gentil: () => { M.curva = 0.45; O.abertura = 0.9; B.dentro = 0.1; },
      orgulho: () => { O.olharY = 0.15; O.abertura = 0.84; M.curva = -0.08; B.dentro = -0.15; },
      determinacao: () => { B.dentro = -0.35; M.curva = -0.15; O.abertura = 0.9; },
      vazio: () => { O.abertura = 0.95; O.pupila = 0.6; O.olhar = 0; O.olharY = 0.25; M.aberta = 0.1; M.curva = 0; } }[t.humor];
    if (H_) H_();

    /* ---- marcas do corpo ---- */
    const rm = r.sub('marcas');
    t.marcas = {
      rugas: clamp((t.anos - 26) / 50, 0, 1) * rm.f(0.75, 1.15) + (t.humor === 'cansaco' ? 0.1 : 0),
      magreza: clamp((RD.magreza || 0) * rm.f(0, 1) + (t.esp.magro ? 0.6 : 0) + (t.humor === 'fome' ? 0.5 : 0) - (t.esp.gordo ? 0.8 : 0), 0, 1),
      gordura: t.esp.gordo ? rm.f(0.5, 1) : rm.sim(0.12) && !cri ? rm.f(0.2, 0.6) : 0,
      fundo: clamp(rm.f(0, 0.4) + (velho ? 0.3 : 0) + (t.humor === 'fome' || t.humor === 'cansaco' ? 0.3 : 0), 0, 1),
      rubor: clamp((RD.frio || 0) * rm.f(0.4, 1) + (t.esp.bebe ? 0.8 : 0) + (cri ? 0.35 : 0) + (t.raca === 'halfling' ? 0.5 : 0) + rm.f(0, 0.2), 0, 1),
      sujeira: clamp((RD.sujeira || 0.3) * rm.f(0.2, 1.2) + ({ mendigo: 0.45, coveiro: 0.4, mineiro: 0.6, ferreiro: 0.4, catador: 0.5, campones: 0.15, criminoso: 0.2 }[t.papel] || 0) - ({ nobre: 0.6, freira: 0.3, sacerdote: 0.3, notavel: 0.4, erudito: 0.3 }[t.papel] || 0), 0, menor ? 0.35 : 1),
      fuligem: clamp((RD.fuligem || 0) * rm.f(0.3, 1) + (t.papel === 'mineiro' || t.papel === 'ferreiro' ? 0.5 : 0), 0, 1),
      sangue: !menor && rm.sim((RD.sangue || 0.04) + (t.papel === 'mercenario' || t.papel === 'criminoso' ? 0.15 : 0)) ? rm.f(0.3, 0.9) : 0,
      sardas: t.esp.sardas || (rm.sim(['ruivo', 'loiro'].includes(fixo.cabelo) ? 0.5 : 0.08) && t.raca !== 'meioorc') ? rm.f(0.3, 0.9) : 0,
      cicatrizes: [], queimado: 0, verrugas: velho && rm.sim(0.3) ? 1 : 0, sal: (RD.sal || 0) * rm.f(0.2, 1), geada: (RD.frio || 0) > 0.5 && rm.sim(0.35) ? rm.f(0.2, 0.7) : 0
    };
    if (t.esp.gelo) t.marcas.geada = 1;
    if (PC.sujo) t.marcas.sujeira = clamp(t.marcas.sujeira + 0.2, 0, menor ? 0.35 : 1);
    if (PC.fuligem) t.marcas.fuligem = clamp(t.marcas.fuligem + 0.3, 0, 1);
    if (PC.rubor) t.marcas.rubor = clamp(t.marcas.rubor + 0.5, 0, 1);
    if (!menor) {
      const nCic = t.esp.cicatriz ? rm.i(1, 2) : rm.sim(({ soldado: 0.35, mercenario: 0.55, criminoso: 0.45, inquisidor: 0.4, marujo: 0.25, cacador: 0.3, mineiro: 0.25 }[t.papel] || 0.07)) ? 1 : 0;
      for (let i = 0; i < nCic; i++) {
        const lado = rm.sim(0.5) ? -1 : 1, onde = rm.pick(['bochecha', 'bochecha', 'sobrancelha', 'queixo']);
        const pos = { bochecha: [lado * rm.f(0.32, 0.62), rm.f(0.18, 0.5), rm.f(-1.3, -0.6) * lado, rm.f(0.25, 0.55)], sobrancelha: [lado * rm.f(0.25, 0.5), rm.f(-0.42, -0.22), rm.f(1.2, 1.5), rm.f(0.18, 0.3)], queixo: [rm.f(-0.25, 0.25), rm.f(0.78, 0.9), rm.f(1.1, 1.6), rm.f(0.15, 0.25)] }[onde];
        t.marcas.cicatrizes.push({ x: pos[0], y: pos[1], ang: pos[2], len: pos[3] });
      }
      if (t.esp.queimado || rm.sim(RD.queimado || 0)) t.marcas.queimado = rm.f(0.4, 1);
    }
    t.esp.queimadoLado = rm.sim(0.5) ? -1 : 1;

    /* ---- cabelo ---- */
    const rc = r.sub('cabelo');
    let cc = fixo.cabelo || t.esp.cabelo;
    if (!cc) {
      cc = rc.pick(RD.cabelo);
      if (PC.cabelo) cc = PC.cabelo;
      if (t.raca === 'elfo') cc = rc.pick(['loiro_palido', 'negro', 'castanho_claro', 'loiro', 'branco']);
      if (t.raca === 'tiefling') cc = rc.pick(['negro', 'negro', 'acobreado', 'castanho_escuro']);
      if (t.raca === 'meioorc') cc = rc.pick(['negro', 'castanho_escuro', 'negro']);
      if (t.raca === 'gnomo') cc = rc.pick(['ruivo', 'branco', 'loiro', 'castanho_claro', 'cinza']);
      if (t.anos > 38 && t.raca !== 'elfo') { const p = clamp((t.anos - 38) / 38, 0, 1); if (rc() < p) cc = t.anos > 62 ? rc.pick(['branco', 'cinza', 'cinza']) : 'grisalho'; }
      if (RD.envelhecido && t.raca === 'humano' && rc.sim(RD.envelhecido)) cc = rc.pick(['branco', 'cinza', 'grisalho']);
    }
    const corCab = cor(CABELOS[cc] || CABELOS.castanho);
    t.corCabelo = cc === 'grisalho' ? corCab : mix(corCab, [90, 70, 50], rc.f(0, 0.15));
    t.cabeloNome = cc;
    let estilo = fixo.estilo;
    if (!estilo) {
      if (masc) {
        estilo = rc.pick(['curto', 'curto', 'curto', 'raspado', 'bagunca', 'longo', 'ombro', 'preso', 'franja', 'cacheado']);
        if (t.anos > 32 && rc.sim(0.22 + (t.anos - 32) / 70)) estilo = rc.pick(['calvo', 'calvo', 'careca']);
        if (t.papel === 'sacerdote' && rc.sim(0.25)) estilo = 'tonsura';
      } else estilo = rc.pick(['longo', 'longo', 'preso', 'preso', 'trancas', 'ombro', 'coque', 'cacheado', 'curto', 'bagunca']);
      if (cri) estilo = rc.pick(masc ? ['curto', 'bagunca', 'franja', 'cacheado', 'raspado'] : ['trancas', 'longo', 'bagunca', 'preso', 'cacheado']);
      if (t.raca === 'halfling' && rc.sim(0.6)) estilo = 'cacheado';
      if (t.raca === 'elfo') estilo = rc.pick(['longo', 'longo', 'preso', 'trancas']);
      if (PC.estilo && !cri) estilo = PC.estilo === 'trancas' && masc ? 'preso' : PC.estilo;
      if (t.esp.careca) estilo = rc.pick(['careca', 'calvo']);
    }
    t.cabelo = { estilo, vol: rc.f(0.3, 1.1) * (estilo === 'cacheado' ? 1.6 : 1), parte: rc.pick([-0.35, 0, 0.3, -0.15]), desgrenhado: rc.f(0, 1) * (t.marcas.sujeira + 0.2) };
    if (estilo === 'calvo') R.calvicie = rc.f(0.25, 0.55);
    /* barba */
    const rb = r.sub('barba');
    let barba = fixo.barba || 'nada';
    if (!fixo.barba && masc && t.anos >= 17 && t.raca !== 'elfo' && t.raca !== 'draconato' && !t.esp.semBarba) {
      const pb = t.raca === 'anao' ? 1 : t.esp.barba ? 1 : (velho ? 0.65 : 0.5) + ({ marujo: 0.2, mineiro: 0.2, campones: 0.1, nobre: -0.15, sacerdote: -0.1, erudito: 0.05 }[t.papel] || 0);
      if (rb.sim(pb)) barba = t.raca === 'anao' ? rb.pick(['longa', 'trancada', 'cheia']) : rb.pick(['por_fazer', 'por_fazer', 'curta', 'cheia', 'bigode', 'cavanhaque', 'longa', 'curta']);
      if (t.anos < 21 && barba !== 'nada') barba = 'por_fazer';
    }
    if (t.raca === 'anao' && !masc && rb.sim(0.4)) barba = 'costeletas';
    t.barba = barba;

    /* ---- corpo e roupa ---- */
    const rv = r.sub('roupa');
    t.corpo = { ombros: (masc ? 1 : 0.95) * rv.f(0.9, 1.1) * (t.raca === 'anao' || t.raca === 'meioorc' ? 1.1 : 1) * (t.marcas.magreza > 0.5 ? 0.94 : 1) + t.marcas.gordura * 0.08,
      pescoco: rv.f(0.92, 1.1) * (t.marcas.gordura ? 1.15 : 1) * (t.marcas.magreza > 0.5 ? 0.9 : 1), caimento: rv.f(0.8, 1.2) };
    t.roupa = roupaPorPapel(t, RD, rv);
    t.cab = coberturaPorPapel(t, RD, rv);
    t.prop = propPorPapel(t, rv);
    t.yaw = r.sub('pose').g() * 0.1;
    t.luz = r.sub('luz').f(0.9, 1.08);
    t.fundo = { base: RD.fundo, tint: RD.tint, clima: RD.clima };
    return t;
  }

  /* roupa de acordo com o ofício, a facção e a região */
  function roupaPorPapel(t, RD, r) {
    const p = t.papel, reg = r.pick(RD.roupa), f = t.faccao;
    const fac = { ferro: [[62, 62, 68], [100, 36, 28]], seiva: [[62, 86, 50], [150, 126, 62]], espelhos: [[54, 62, 104], [190, 186, 176]], veu: [[44, 70, 76], [176, 170, 156]], sino: [[56, 50, 52], [120, 92, 46]], morte: [[30, 28, 30], [200, 190, 170]] }[f];
    const V = { tipo: 'tunica', cor: reg, cor2: mul(reg, 0.7), decote: r.pick(['redondo', 'redondo', 'v', 'aberto']), tex: 'la', camadas: [] };
    if (r.sim(0.35)) V.camadas.push('manto');
    switch (p) {
      case 'nobre': case 'imperador_ferro': case 'imperatriz_seiva': case 'imperador_espelhos': case 'imperatriz_coral':
        V.tipo = 'fina'; V.cor = fac ? fac[0] : r.pick([[90, 28, 30], [40, 46, 80], [30, 60, 46], [60, 40, 70]]); V.cor2 = fac ? fac[1] : PAL.latao; V.decote = 'alto'; V.tex = 'veludo'; V.camadas = ['pele_gola', 'corrente'];
        if (p === 'imperador_ferro') { V.tipo = 'armadura'; V.cor = [70, 72, 78]; V.cor2 = [110, 36, 26]; V.camadas = ['gorjal', 'ombreiras', 'manto']; }
        if (p === 'imperatriz_seiva') { V.cor = [56, 84, 46]; V.cor2 = [180, 150, 70]; V.camadas = ['folhas']; V.decote = 'v'; }
        if (p === 'imperador_espelhos') { V.cor = [60, 60, 96]; V.cor2 = [200, 200, 205]; V.camadas = ['capuz_caido']; }
        if (p === 'imperatriz_coral') { V.cor = [46, 70, 78]; V.cor2 = [190, 120, 100]; V.decote = 'v'; V.camadas = ['perolas']; }
        break;
      case 'inquisidor': V.tipo = 'armadura'; V.cor = [58, 58, 62]; V.cor2 = [96, 30, 26]; V.decote = 'alto'; V.camadas = ['gorjal', 'ombreiras', 'manto']; break;
      case 'soldado': V.tipo = r.pick(['malha', 'gibao', 'malha', 'armadura']); V.cor = V.tipo === 'gibao' ? r.pick([[110, 96, 74], [92, 80, 64], [120, 106, 84]]) : [100, 102, 108]; V.cor2 = f === 'ferro' || t.reg === 'durnhal' ? [104, 34, 26] : mul(reg, 0.6); V.decote = 'alto'; V.camadas = r.sim(0.6) ? ['tabardo'] : []; if (V.tipo === 'armadura') V.camadas.push('ombreiras', 'gorjal'); break;
      case 'mercenario': V.tipo = r.pick(['gibao', 'couro', 'malha']); V.cor = r.pick([[96, 60, 40], [80, 66, 52], [110, 44, 34]]); V.decote = 'alto'; V.camadas = r.sim(0.5) ? ['ombreira1'] : []; break;
      case 'sectario': V.tipo = 'batina'; V.cor = r.pick([[54, 48, 50], [70, 34, 30], [46, 44, 52]]); V.cor2 = [124, 96, 50]; V.decote = 'alto'; V.camadas = ['capuz_caido']; break;
      case 'freira': V.tipo = 'habito'; V.cor = [30, 28, 30]; V.cor2 = [214, 204, 184]; V.decote = 'alto'; V.camadas = ['simbolo']; break;
      case 'sacerdote': V.tipo = 'batina'; V.cor = f === 'seiva' || t.reg === 'aelvarin' ? [58, 82, 48] : f === 'ferro' ? [60, 60, 66] : r.pick([[30, 28, 30], [40, 34, 32], [70, 60, 50], [86, 30, 28]]);
        V.cor2 = f === 'seiva' || t.reg === 'aelvarin' ? [176, 148, 70] : [196, 184, 160]; V.decote = 'alto'; V.camadas = r.pick([['capuz_caido'], ['simbolo'], ['gola_clerical']]); if (t.raca === 'elfo') V.camadas.push('folhas'); break;
      case 'taverneiro': V.tipo = 'camisa'; V.cor = r.pick([[190, 178, 150], [160, 150, 128], [120, 100, 80]]); V.decote = r.pick(['aberto', 'v', 'redondo']); V.camadas = ['avental']; break;
      case 'coveiro': V.tipo = 'tunica'; V.cor = mul(reg, 0.7); V.camadas = r.sim(0.5) ? ['manto'] : ['capuz_caido']; break;
      case 'ferreiro': V.tipo = 'camisa'; V.cor = [150, 136, 112]; V.decote = 'aberto'; V.camadas = ['avental_couro']; break;
      case 'mineiro': V.tipo = 'tunica'; V.cor = [86, 74, 60]; V.decote = 'aberto'; break;
      case 'marujo': case 'capita_mar': V.tipo = r.pick(['tricot', 'camisa', 'oleado']); V.cor = r.pick([[62, 70, 78], [86, 78, 62], [150, 140, 120], [50, 56, 64]]); V.decote = r.pick(['aberto', 'redondo', 'v']); V.camadas = r.sim(0.3) ? ['lenco_pescoco'] : [];
        if (p === 'capita_mar') { V.tipo = 'casaco'; V.cor = [40, 46, 56]; V.cor2 = [150, 120, 70]; V.decote = 'aberto'; V.camadas = ['lenco_pescoco']; } break;
      case 'criminoso': V.tipo = r.pick(['couro', 'gibao', 'tunica']); V.cor = r.pick([[56, 48, 42], [70, 60, 48], [44, 42, 40]]); V.camadas = r.sim(0.5) ? ['capuz_caido'] : ['lenco_pescoco']; break;
      case 'cacador': V.tipo = 'couro'; V.cor = [92, 70, 48]; V.camadas = ['pele_gola']; break;
      case 'catador': V.tipo = 'trapos'; V.cor = [74, 64, 56]; V.camadas = ['lenco_pescoco']; break;
      case 'erudito': V.tipo = 'batina'; V.cor = r.pick([[50, 48, 60], [70, 52, 40], [40, 46, 56], [96, 84, 64]]); V.cor2 = [170, 150, 110]; V.decote = 'alto'; break;
      case 'curandeiro': V.tipo = 'tunica'; V.cor = r.pick([[96, 104, 76], [120, 100, 76], [80, 70, 64]]); V.camadas = ['xale']; break;
      case 'mendigo': V.tipo = 'trapos'; V.cor = mul(reg, 0.8); V.camadas = r.sim(0.5) ? ['xale'] : []; break;
      case 'peregrino': V.tipo = 'tunica'; V.cor = [96, 84, 68]; V.camadas = ['murca']; break;
      case 'mercador': V.tipo = 'fina'; V.cor = r.pick([[100, 70, 40], [60, 70, 100], [120, 50, 40]]); V.cor2 = PAL.latao; V.camadas = ['corrente']; V.tex = 'la'; break;
      case 'notavel': V.tipo = 'fina'; V.cor = r.pick([[60, 50, 46], [50, 56, 70], [80, 40, 36]]); V.cor2 = [160, 140, 110]; V.decote = 'alto'; V.camadas = r.sim(0.5) ? ['pele_gola'] : ['corrente']; break;
      case 'artesao': V.tipo = 'camisa'; V.cor = [150, 140, 120]; V.camadas = ['avental']; break;
      case 'crianca': V.tipo = r.pick(['tunica', 'camisa', 'trapos']); V.cor = mix(reg, [160, 150, 130], 0.3); V.camadas = r.sim(0.3) ? ['xale'] : []; break;
      default: V.tipo = r.pick(['tunica', 'tunica', 'camisa', 'trapos']); V.cor = reg; if (!t.esp.luto && t.gen === 'f' && r.sim(0.4)) V.camadas.push('xale');
    }
    if (t.esp.luto && !['freira', 'sacerdote', 'nobre'].includes(p)) { V.cor = [34, 32, 34]; V.cor2 = [20, 18, 20]; }
    if (RD.pele_ && r.sim(RD.pele_) && !V.camadas.includes('pele_gola') && !['freira', 'habito'].includes(V.tipo)) V.camadas.push('pele_gola');
    if (t.esp.sinetas && !V.camadas.includes('sinetas')) V.camadas.push('sinetas');
    const pc = t.cult && t.cult.camada;
    if (pc && !V.camadas.includes(pc) && !['armadura', 'habito'].includes(V.tipo) && !(pc === 'avental' && V.camadas.includes('avental_couro'))) V.camadas.push(pc);
    if ((t.esp.marcaFerro || t.esp.marcaArrancada || (RD.marca && t.faccao === 'ferro' && r.sim(RD.marca))) && t.anos >= 16 && ['v', 'aberto'].includes(V.decote)) V.marca = t.esp.marcaArrancada ? 'arrancada' : 'ferro';
    if (t.marcas.sangue && r.sim(0.6)) V.sangue = t.marcas.sangue;
    return V;
  }
  function coberturaPorPapel(t, RD, r) {
    const p = t.papel, c = {};
    const fem = t.gen === 'f';
    switch (p) {
      case 'imperador_ferro': c.coroa = 'ferro'; break;
      case 'imperatriz_seiva': c.coroa = 'galhos'; break;
      case 'imperador_espelhos': c.capuz = 1; c.coroa = 'prata'; break;
      case 'imperatriz_coral': c.coroa = 'coral'; break;
      case 'nobre': if (tem(t.sujeito, ['imperador', 'imperatriz', 'rei', 'rainha'], 1)) c.coroa = 'ouro'; else if (tem(t.sujeito, ['herdeir', 'princes', 'principe'])) c.coroa = 'diadema'; break;
      case 'freira': c.habito = 1; break;
      case 'sectario': if (r.sim(0.6)) c.capuz = 1; break;
      case 'sacerdote': if (r.sim(0.35)) c.capuz = 1; break;
      case 'soldado': c.elmo = r.pick(['chapeu_ferro', 'nasal', 'coifa', 'nasal', 'nada']); if (c.elmo === 'nada') delete c.elmo; break;
      case 'inquisidor': if (r.sim(0.4)) c.chapeu = 'aba'; break;
      case 'mercenario': if (r.sim(0.35)) c.elmo = r.pick(['chapeu_ferro', 'nasal']); break;
      case 'coveiro': if (r.sim(0.5)) c.capuz = 1; else if (r.sim(0.4)) c.chapeu = 'aba'; break;
      case 'mineiro': c.chapeu = 'touca_couro'; break;
      case 'marujo': if (r.sim(0.55)) c.chapeu = r.pick(['gorro', 'gorro', 'lenco_cabeca']); break;
      case 'capita_mar': c.chapeu = 'tricornio'; break;
      case 'criminoso': if (r.sim(0.45)) c.capuz = 1; break;
      case 'cacador': if (r.sim(0.6)) c.capuz = 1; break;
      case 'catador': if (r.sim(0.6)) c.chapeu = 'lenco_cabeca'; c.mascaraBoca = r.sim(0.4) ? 1 : 0; break;
      case 'erudito': if (r.sim(0.35)) c.chapeu = 'barrete'; break;
      case 'peregrino': c.chapeu = 'aba'; break;
      case 'mendigo': if (r.sim(0.45)) c.capuz = 1; break;
      case 'campones': if (fem && r.sim(0.55)) c.chapeu = 'lenco_cabeca'; else if (!fem && r.sim(0.35)) c.chapeu = r.pick(['palha', 'gorro', 'barrete']); break;
      case 'curandeiro': if (fem && r.sim(0.6)) c.chapeu = 'lenco_cabeca'; break;
      case 'taverneiro': if (fem && r.sim(0.5)) c.chapeu = 'touca'; break;
      default: break;
    }
    if (!c.capuz && !c.elmo && !c.chapeu && !c.habito && !c.coroa) {
      if (RD.lenco && r.sim(RD.lenco)) c.chapeu = fem ? 'veu' : 'turbante';
      else if (RD.frio && r.sim(0.3)) c.chapeu = 'gorro_pele';
      else if (t.esp.luto && fem && r.sim(0.7)) c.chapeu = 'veu';
    }
    if (t.idade === 'crianca' && (c.elmo || c.coroa === 'ouro')) { delete c.elmo; }
    const pcob = t.cult && t.cult.cob;
    if (pcob && !c.capuz && !c.elmo && !c.chapeu && !c.habito && !c.coroa) {
      if (pcob === 'capuz') c.capuz = 1;
      else if (pcob === 'lenco') c.chapeu = fem ? 'lenco_cabeca' : 'turbante';
      else if (pcob === 'veu') c.chapeu = fem ? 'veu' : 'turbante';
      else c.chapeu = pcob;
    }
    if (t.esp.semRosto) { c.capuz = 1; delete c.chapeu; delete c.elmo; }
    if (t.esp.oculos || (t.raca === 'gnomo' && r.sim(0.4)) || (p === 'erudito' && t.anos > 40 && r.sim(0.35))) c.oculos = 1;
    if (t.esp.umOlho) c.tapaOlho = r.sim(0.7) ? 1 : 0;
    if (t.esp.brinco || (p === 'marujo' && r.sim(0.5)) || (p === 'capita_mar')) c.brinco = 1;
    return c;
  }
  function propPorPapel(t, r) {
    const p = t.papel;
    if (t.idade === 'crianca') return r.sim(0.15) ? 'galho' : null;
    const m = { coveiro: 'pa', soldado: r.sim(0.55) ? 'lanca' : null, mineiro: 'picareta', marujo: r.sim(0.35) ? 'arpao' : null, peregrino: 'cajado', sectario: r.sim(0.4) ? 'cajado_sino' : null,
      cacador: r.sim(0.6) ? 'aljava' : null, ferreiro: r.sim(0.5) ? 'martelo' : null, campones: r.sim(0.22) ? r.pick(['forcado', 'foice']) : null, sacerdote: r.sim(0.25) ? 'cajado' : null,
      mercenario: r.sim(0.4) ? 'lanca' : null, imperador_ferro: 'martelo', erudito: null, inquisidor: r.sim(0.35) ? 'espada' : null };
    return m[p] || null;
  }

  /* ===================================================================== */
  /* Busto: pintura                                                         */
  /* ===================================================================== */
  function geoBusto(t) {
    const R = t.rosto, cri = t.idade === 'crianca';
    const a = R.a, b = R.b;
    const cx = 160 + R.dx, cy = (cri ? 186 : 168) + R.dy;
    const fx = cx + t.yaw * a * 0.45;
    const olhoY = cy + (cri ? 0.13 : 0.03) * b + R.olhoY * b;
    const narizY = olhoY + R.nariz.comp * b * (cri ? 0.3 : 0.4);
    const bocaY = narizY + (cri ? 0.2 : 0.22) * b;
    const queixoY = cy + b * R.queixo;
    const sobY = olhoY - R.sobr.alt * b;
    const testaY = cy - b * (0.6 + R.calvicie * 0.34);
    const P = [[0.52, -0.94], [0.86 * R.cranio, -0.67], [0.985 * R.cranio, -0.3], [R.maca, 0.07], [(R.maca + R.mand) / 2 + 0.03, 0.35], [R.mand, R.mandY], [(R.mand + R.qLarg) / 2 + 0.03, (R.mandY + R.queixo) / 2 + 0.06], [R.qLarg, R.queixo - 0.035]];
    const k = s => (s < 0 ? 1 + t.yaw * 0.1 : 1 - t.yaw * 0.1);
    const lado = s => P.map(([x, y]) => [cx + s * a * x * k(s), cy + b * y]);
    const E = lado(-1), D = lado(1);
    const pts = [[cx + t.yaw * a * 0.25, queixoY], ...E.slice().reverse(), [cx, cy - b], ...D];
    const cab = forma(pts);
    const larg = t.raca === 'anao' || t.raca === 'meioorc' ? 1.18 : 1;
    const nw = a * (t.gen === 'm' ? 0.55 : 0.45) * (cri ? 0.82 : 1) * larg * t.corpo.pescoco;
    const ny = queixoY + b * (cri ? 0.36 : 0.42);
    const sw = (t.gen === 'm' ? 152 : 132) * t.corpo.ombros * (cri ? 0.74 : t.anos < 16 ? 0.88 : 1);
    return { a, b, cx, cy, fx, olhoY, narizY, bocaY, queixoY, sobY, testaY, cab, E, D, nw, ny, sw, oy: ny + 30 * t.corpo.caimento };
  }

  function pintarBusto(ctx, t) {
    const r = t.r.sub('pintura');
    const g = geoBusto(t);
    fundoBusto(ctx, t, g, r.sub('fundo'));
    if (t.prop) propBusto(ctx, t, g, r.sub('prop'));
    if (t.esp.casca || t.cab.coroa === 'galhos') galhos(ctx, t, g, r.sub('galhos'));
    if (t.cab.capuz || t.cab.habito) capuzTras(ctx, t, g);
    if (t.cab.chapeu === 'veu') veuTras(ctx, t, g);
    if (['longo', 'ombro', 'trancas', 'coque', 'cacheado'].includes(t.cabelo.estilo) && !t.cab.habito && t.raca !== 'draconato') cabeloTras(ctx, t, g, r.sub('ctras'));
    pescoco(ctx, t, g);
    corpoBusto(ctx, t, g, r.sub('corpo'));
    if (t.raca === 'draconato') cabecaDraconato(ctx, t, g, r.sub('drac'));
    else {
      if (!t.cab.habito && !t.cab.capuz) orelhas(ctx, t, g, -1);
      if (!t.cab.habito && !t.cab.capuz) orelhas(ctx, t, g, 1);
      if (t.esp.semRosto) rostoEspelho(ctx, t, g, r.sub('esp'));
      else rosto(ctx, t, g, r.sub('rosto'));
      if (!t.esp.semRosto) barba(ctx, t, g, r.sub('barba'));
      if (!t.cab.habito) cabeloFrente(ctx, t, g, r.sub('cab'));
      if (t.raca === 'tiefling') chifres(ctx, t, g, r.sub('chifres'));
    }
    cobertura(ctx, t, g, r.sub('cob'));
    adornos(ctx, t, g, r.sub('ad'));
    acabamentoBusto(ctx, t, g, r.sub('acab'));
  }

  /* ---------- fundo do busto: escuro, pintado, com o clima da região ---------- */
  function fundoBusto(ctx, t, g, r) {
    const F = t.fundo, base = F.base, tint = F.tint;
    ctx.fillStyle = rgba(base); ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 7; i++) suave(ctx, r.f(0, W), r.f(0, H), r.f(70, 190), r.f(60, 170), r.f(0, 3), mix(base, tint, r.f(0.15, 0.5)), r.f(0.25, 0.55));
    for (let i = 0; i < 4; i++) suave(ctx, r.f(0, W), r.f(0, H), r.f(60, 140), r.f(60, 140), 0, mul(base, 0.4), r.f(0.3, 0.6));
    /* halo atrás da cabeça, do lado da sombra do rosto: separa a silhueta */
    suave(ctx, g.cx + 48, g.cy - 30, 170, 190, 0.3, mix(base, tint, 0.75), 0.5);
    cobrir(ctx, 'pincel', 'overlay', 0.55, r.f(0, 256), r.f(0, 256), S * 1.15);
    cobrir(ctx, 'manchas', 'soft-light', 0.5, r.f(0, 256), r.f(0, 256), S * 1.4);
    const cl = F.clima;
    if (cl === 'neve') for (let i = 0; i < 70; i++) { const x = r.f(0, W), y = r.f(0, H), s = r.f(0.6, 2.6); suave(ctx, x, y, s * 1.6, s * 1.6, 0, [230, 236, 244], r.f(0.25, 0.75), 0.4); }
    else if (cl === 'cinza') {
      suave(ctx, r.f(40, 280), 420, 230, 120, 0, [210, 90, 30], 0.35);
      for (let i = 0; i < 60; i++) suave(ctx, r.f(0, W), r.f(0, H), r.f(0.8, 2.4), r.f(0.6, 1.8), r.f(0, 3), [150, 140, 130], r.f(0.2, 0.6));
      for (let i = 0; i < 12; i++) brilho(ctx, r.f(0, W), r.f(120, H), r.f(1, 2.5), [255, 150, 60], r.f(0.3, 0.8));
    } else if (cl === 'nevoa' || cl === 'miasma') {
      const c = cl === 'nevoa' ? [150, 160, 150] : [150, 150, 80];
      for (let i = 0; i < 6; i++) suave(ctx, r.f(-20, W + 20), r.f(230, H), r.f(90, 180), r.f(18, 40), r.f(-0.1, 0.1), c, r.f(0.08, 0.18));
      if (cl === 'miasma') for (let i = 0; i < 14; i++) { ctx.fillStyle = rgba([10, 10, 8], 0.55); ctx.beginPath(); ctx.arc(r.f(10, W - 10), r.f(10, 200), r.f(0.6, 1.3), 0, TAU); ctx.fill(); }
    } else if (cl === 'poeira') for (let i = 0; i < 40; i++) suave(ctx, r.f(0, W), r.f(0, H), r.f(0.6, 2), r.f(0.6, 2), 0, [220, 190, 130], r.f(0.1, 0.4));
    else if (cl === 'forja') suave(ctx, r.sim(0.5) ? 20 : 300, r.f(300, 420), 200, 150, 0, [200, 90, 40], 0.32);
    else if (cl === 'folhas') for (let i = 0; i < 18; i++) suave(ctx, r.f(0, W), r.f(0, 260), r.f(6, 22), r.f(5, 16), r.f(0, 3), [190, 200, 110], r.f(0.08, 0.22));
    else if (cl === 'fumaca') for (let i = 0; i < 6; i++) suave(ctx, r.f(0, W), r.f(0, H), r.f(70, 150), r.f(40, 90), r.f(0, 3), [60, 40, 36], r.f(0.25, 0.45));
    else if (cl === 'mare') for (let i = 0; i < 16; i++) { const y = r.f(0, H); traco(ctx, [[r.f(-40, 100), y], [r.f(120, 360), y + r.f(-6, 6)]], r.f(1, 4), [170, 186, 196], r.f(0.04, 0.12)); }
    else if (cl === 'areia') { for (let i = 0; i < 24; i++) brilho(ctx, r.f(0, W), r.f(0, H), r.f(1, 2.2), [220, 220, 230], r.f(0.15, 0.45)); suave(ctx, r.f(0, W), r.f(0, 120), 160, 80, 0, [190, 150, 100], 0.18); }
    else if (cl === 'limiar') for (let i = 0; i < 8; i++) traco(ctx, [[r.f(0, W), r.f(0, H)], [r.f(0, W), r.f(0, H)], [r.f(0, W), r.f(0, H)]], r.f(4, 12), [170, 150, 210], r.f(0.03, 0.08));
  }

  /* ---------- pescoço e corpo ---------- */
  function pescoco(ctx, t, g) {
    const { cx, nw, ny, queixoY, b, a } = g;
    const top = queixoY - b * 0.5;
    const f = forma([[cx - nw, top], [cx - nw * 0.97, ny - 14], [cx - nw * 1.3, ny + 22], [cx + nw * 1.3, ny + 22], [cx + nw * 0.97, ny - 14], [cx + nw, top]]);
    const pele = mul(t.pele, 0.9), esc = sPele(t.pele);
    volume(ctx, f, pele, { si: 0.85, li: 0.2, d: 10 });
    ctx.save(); ctx.clip(f.p);
    const gr = ctx.createLinearGradient(0, queixoY - 14, 0, queixoY + 30);
    gr.addColorStop(0, rgba(esc, 0.9)); gr.addColorStop(1, rgba(esc, 0));
    ctx.fillStyle = gr; ctx.fillRect(cx - nw * 2, top, nw * 4, 100);
    const gx = ctx.createLinearGradient(cx - nw * 0.3, 0, cx + nw, 0);
    gx.addColorStop(0, rgba(esc, 0)); gx.addColorStop(1, rgba(esc, 0.75));
    ctx.fillStyle = gx; ctx.fillRect(cx - nw * 2, top, nw * 4, 140);
    if (t.gen === 'm' && t.idade !== 'crianca') suave(ctx, cx - 3, queixoY + 18, 7, 9, 0, lPele(t.pele), 0.25);
    if (t.marcas.rugas > 0.4) for (const s of [-1, 1]) traco(ctx, [[cx + s * nw * 0.75, queixoY + 2], [cx + s * nw * 0.35, ny + 4]], 2.2, esc, 0.25 * t.marcas.rugas);
    if (t.marcas.sujeira > 0.3) texturaEm(ctx, f, 'sujo', 'source-over', t.marcas.sujeira * 0.15, 13, 29, 0.5);
    ctx.restore();
  }

  function corpoBusto(ctx, t, g, r) {
    const { cx, nw, ny, sw, oy } = g, V = t.roupa;
    const ombro = s => [[cx + s * (sw + 14), 432], [cx + s * (sw + 8), oy + 84], [cx + s * (sw + 1), oy + 30], [cx + s * (sw - 18), oy + 1], [cx + s * sw * 0.62, ny + 15], [cx + s * (nw + 24), ny + 5], [cx + s * (nw + 7), ny - 3]];
    const E = ombro(-1), D = ombro(1).reverse();
    let gola;
    const dec = V.tipo === 'habito' ? 'alto' : V.decote;
    if (dec === 'v') gola = [[cx - nw * 0.85, ny + 4], [cx, ny + 58, 1], [cx + nw * 0.85, ny + 4]];
    else if (dec === 'aberto') gola = [[cx - nw * 0.95, ny + 6], [cx - nw * 0.35, ny + 38], [cx, ny + 46, 1], [cx + nw * 0.35, ny + 38], [cx + nw * 0.95, ny + 6]];
    else if (dec === 'alto') gola = [[cx - nw * 1.02, ny - 8], [cx, ny - 3], [cx + nw * 1.02, ny - 8]];
    else gola = [[cx - nw * 0.72, ny + 12], [cx, ny + 22], [cx + nw * 0.72, ny + 12]];
    if (V.tipo === 'trapos') gola = serrilha(gola, 3, r, 2).slice(0, gola.length * 2 - 1);
    const f = forma([...E, ...gola, ...D]);
    const metal = V.tipo === 'armadura';
    let base = V.cor;
    if (V.tipo === 'malha') base = [92, 94, 100];
    if (V.tipo === 'habito') base = [28, 26, 28];
    volume(ctx, f, base, { d: 16, si: 0.88, li: metal ? 0.6 : 0.32 });
    ctx.save(); ctx.clip(f.p);
    const rt = r.sub('tex');
    if (V.tipo === 'malha') malha(ctx, f, rt);
    else texturaEm(ctx, f, 'manchas', 'multiply', V.tex === 'veludo' ? 0.25 : 0.4, rt.f(0, 200), rt.f(0, 200), 0.6);
    if (V.tipo === 'tricot') for (let y = ny; y < 410; y += 6) traco(ctx, [[cx - sw - 40, y + 3], [cx + sw + 40, y - 3]], 1.2, mul(base, 0.6), 0.25);
    if (V.tipo === 'couro' || V.tipo === 'gibao' || V.tipo === 'oleado') {
      suave(ctx, cx - sw * 0.55, oy + 30, 50, 34, 0.4, [255, 240, 220], V.tipo === 'oleado' ? 0.22 : 0.14);
      if (V.tipo === 'gibao') for (let x = cx - sw; x < cx + sw; x += 14) traco(ctx, [[x, ny + 20], [x + 4, 420]], 1, mul(base, 0.55), 0.35);
      if (V.tipo === 'couro') for (const s of [-1, 1]) { ctx.setLineDash([3, 3]); traco(ctx, [[cx + s * 36, ny + 30], [cx + s * 40, 420]], 1, [210, 190, 150], 0.3); ctx.setLineDash([]); }
    }
    /* dobras do pano */
    if (!metal && V.tipo !== 'malha') {
      for (let i = 0; i < 5; i++) {
        const s = r.sim(0.5) ? -1 : 1, x0 = cx + s * r.f(nw * 0.9, sw * 0.8), y0 = r.f(ny + 10, oy + 30);
        const pts = [[x0, y0], [x0 + s * r.f(-10, 14), y0 + r.f(30, 60)], [x0 + s * r.f(-20, 20), y0 + r.f(70, 120)]];
        traco(ctx, pts, r.f(2, 5), sombraDe(base), 0.35);
        traco(ctx, pts.map(p => [p[0] - 3, p[1]]), r.f(1, 3), luzDe(base), s < 0 ? 0.18 : 0.06);
      }
    }
    if (V.tipo === 'trapos') for (let i = 0; i < 3; i++) remendo(ctx, cx + r.f(-sw * 0.8, sw * 0.8), r.f(oy, 390), r.f(10, 22), r.f(8, 16), mix(base, r.pick([[120, 100, 70], [70, 60, 50], [140, 130, 110]]), 0.5), r);
    if (t.marcas.sujeira > 0.2) texturaEm(ctx, f, 'sujo', 'source-over', t.marcas.sujeira * 0.28, r.f(0, 128), r.f(0, 128), 1.8);
    if (t.marcas.sal > 0.3) texturaEm(ctx, f, 'fibras', 'screen', t.marcas.sal * 0.5, r.f(0, 128), r.f(0, 128), 0.7);
    if (V.sangue) for (let i = 0; i < 4; i++) suave(ctx, cx + r.f(-sw * 0.7, sw * 0.7), r.f(oy, 400), r.f(6, 18), r.f(5, 14), r.f(0, 3), [70, 10, 8], V.sangue * 0.6);
    ctx.restore();
    /* pele no decote */
    if ((dec === 'v' || dec === 'aberto') && !metal) {
      const ff = forma(dec === 'v' ? [[cx - nw * 0.85, ny + 2], [cx, ny + 58, 1], [cx + nw * 0.85, ny + 2], [cx, ny - 4]] : [[cx - nw * 0.95, ny + 4], [cx - nw * 0.35, ny + 38], [cx, ny + 46, 1], [cx + nw * 0.35, ny + 38], [cx + nw * 0.95, ny + 4], [cx, ny - 4]]);
      ctx.save(); ctx.clip(ff.p);
      const gs = ctx.createLinearGradient(0, ny - 6, 0, ny + 60); gs.addColorStop(0, rgba(sPele(t.pele), 0.8)); gs.addColorStop(1, rgba(sPele(t.pele), 0.3));
      ctx.fillStyle = rgba(mul(t.pele, 0.85)); ctx.fill(ff.p); ctx.fillStyle = gs; ctx.fill(ff.p);
      if (V.marca) marcaPeito(ctx, t, cx - 3, ny + 34, V.marca, r);
      if (t.marcas.sujeira > 0.3) texturaEm(ctx, ff, 'sujo', 'source-over', t.marcas.sujeira * 0.2, 7, 11, 0.5);
      ctx.restore();
      traco(ctx, aberta(dec === 'v' ? [[cx - nw * 0.85, ny + 4], [cx, ny + 58], [cx + nw * 0.85, ny + 4]] : gola, 0.4), 3, mul(base, 0.45), 0.7);
    }
    /* acabamento da gola */
    if (V.cor2 && dec === 'alto' && !metal) traco(ctx, aberta(gola), 6, V.cor2, 0.55);
    for (const cam of V.camadas) camada(ctx, t, g, cam, r.sub(cam));
  }
  function malha(ctx, f, r) {
    const [x0, y0, x1, y1] = f.bb, e = 4.4;
    ctx.save(); ctx.lineWidth = Math.max(0.9, 0.5 / S);
    ctx.strokeStyle = 'rgba(10,10,12,0.55)'; ctx.beginPath();
    for (let y = y0, k = 0; y < y1; y += e * 0.8, k++) for (let x = x0 + (k % 2) * e / 2; x < x1; x += e) { ctx.moveTo(x + 2, y); ctx.arc(x, y, 2, 0, PI); }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(230,230,235,0.28)'; ctx.beginPath();
    for (let y = y0, k = 0; y < y1; y += e * 0.8, k++) for (let x = x0 + (k % 2) * e / 2; x < x1; x += e) { ctx.moveTo(x - 1.6, y - 0.6); ctx.arc(x, y, 1.7, PI * 1.1, PI * 1.6); }
    ctx.stroke(); ctx.restore();
  }
  function remendo(ctx, x, y, w, h, c, r) {
    const f = forma([[x - w, y - h], [x + w, y - h * 0.8], [x + w * 0.9, y + h], [x - w * 1.1, y + h * 0.9]], 0.2);
    volume(ctx, f, c, { d: 3, si: 0.5, li: 0.2, borda: 0 });
    ctx.setLineDash([2, 2.5]); ctx.strokeStyle = 'rgba(20,14,10,0.6)'; ctx.lineWidth = 0.9; ctx.stroke(f.p); ctx.setLineDash([]);
  }
  function marcaPeito(ctx, t, x, y, tipo, r) {
    if (tipo === 'arrancada') {
      const f = forma(serrilha([[x - 14, y - 10], [x + 12, y - 12], [x + 16, y + 10], [x - 12, y + 13]], 3, r, 3));
      volume(ctx, f, [150, 70, 60], { d: 3, si: 0.6, li: 0.3 });
      texturaEm(ctx, f, 'manchas', 'multiply', 0.5, 3, 9, 0.3);
      return;
    }
    /* o Juramento de Ferro: um círculo cortado por uma barra, marcado a brasa */
    const c = mix(t.pele, [104, 46, 38], 0.42);
    ctx.save(); ctx.lineCap = 'round';
    for (const [w, cc, a, dy] of [[4, sPele(t.pele), 0.35, 0.8], [2.4, c, 0.75, 0], [0.8, lPele(t.pele), 0.4, -0.8]]) {
      ctx.strokeStyle = rgba(cc, a); ctx.lineWidth = w;
      ctx.beginPath(); ctx.arc(x, y + dy, 6.5, 0, TAU); ctx.moveTo(x, y - 11 + dy); ctx.lineTo(x, y + 11 + dy); ctx.stroke();
    }
    ctx.restore();
  }
  /* camadas sobre a roupa: manto, avental, armadura, peles, sinetas... */
  function camada(ctx, t, g, nome, r) {
    const { cx, nw, ny, sw, oy } = g, V = t.roupa;
    const metal = [118, 120, 128];
    switch (nome) {
      case 'manto': {
        const c = mul(V.cor2 && V.tipo !== 'fina' ? V.cor2 : mix(V.cor, [40, 34, 30], 0.5), 1);
        for (const s of [-1, 1]) {
          const f = forma([[cx + s * (sw + 62), 432], [cx + s * (sw + 18), oy + 44], [cx + s * (sw + 6), oy + 2], [cx + s * sw * 0.6, ny + 2], [cx + s * (nw + 20), ny - 8], [cx + s * 16, ny + 26], [cx + s * 30, 432]]);
          volume(ctx, f, c, { d: 14, si: 0.9, li: 0.28 });
          texturaEm(ctx, f, 'manchas', 'multiply', 0.35, r.f(0, 99), r.f(0, 99), 0.6);
        }
        broche(ctx, cx, ny + 28, r.pick([PAL.latao, [150, 150, 156], [120, 90, 50]]));
        break;
      }
      case 'capuz_caido': {
        const c = mul(V.cor, 0.92);
        const f = forma([[cx - nw * 2.1, ny + 8], [cx - nw * 1.6, ny - 12], [cx, ny + 6], [cx + nw * 1.6, ny - 12], [cx + nw * 2.1, ny + 8], [cx + nw * 1.4, ny + 34], [cx, ny + 48], [cx - nw * 1.4, ny + 34]]);
        volume(ctx, f, c, { d: 10, si: 0.85, li: 0.3 });
        for (let i = 0; i < 4; i++) { const x = cx + r.f(-nw * 1.5, nw * 1.5); traco(ctx, [[x, ny + 2], [x + r.f(-6, 6), ny + 30]], 2, sombraDe(c), 0.45); }
        break;
      }
      case 'avental': case 'avental_couro': {
        const c = nome === 'avental' ? r.pick([[196, 186, 160], [170, 160, 136], [140, 130, 110]]) : [96, 64, 40];
        for (const s of [-1, 1]) traco(ctx, [[cx + s * (nw + 6), ny + 2], [cx + s * 52, ny + 74]], 9, mul(c, 0.85), 1);
        const f = forma([[cx - 56, ny + 70, 1], [cx + 56, ny + 70, 1], [cx + 64, 430, 1], [cx - 64, 430, 1]], 0.2);
        volume(ctx, f, c, { d: 10, si: 0.8, li: 0.3 });
        texturaEm(ctx, f, 'sujo', 'source-over', 0.6, r.f(0, 99), r.f(0, 99), 1.2);
        if (nome === 'avental_couro') { suave(ctx, cx - 26, ny + 110, 30, 50, 0, [255, 230, 200], 0.12); texturaEm(ctx, f, 'manchas', 'multiply', 0.5, 4, 4, 0.5); }
        break;
      }
      case 'gorjal': {
        const f = forma([[cx - nw * 1.7, ny - 2], [cx - nw * 1.05, ny - 20], [cx, ny - 12], [cx + nw * 1.05, ny - 20], [cx + nw * 1.7, ny - 2], [cx + nw * 1.2, ny + 26], [cx, ny + 34], [cx - nw * 1.2, ny + 26]]);
        metalPeca(ctx, f, metal);
        traco(ctx, [[cx - nw * 1.4, ny + 10], [cx, ny + 20], [cx + nw * 1.4, ny + 10]], 1.5, [20, 20, 24], 0.6);
        break;
      }
      case 'ombreiras': case 'ombreira1': {
        for (const s of nome === 'ombreira1' ? [-1] : [-1, 1]) {
          for (let k = 2; k >= 0; k--) {
            const x = cx + s * (sw - 30 + k * 4), y = oy + 6 + k * 15;
            const f = forma([[x - 44, y + 10], [x - 36, y - 18], [x - 8, y - 30], [x + 26, y - 26], [x + 44, y + 4], [x + 30, y + 20], [x - 30, y + 22]]);
            metalPeca(ctx, f, mul([122, 124, 132], 1 - k * 0.1));
            for (const rx_ of [-26, 26]) { ctx.fillStyle = 'rgba(230,226,220,0.6)'; ctx.beginPath(); ctx.arc(x + rx_, y + 8, 1.6, 0, TAU); ctx.fill(); }
          }
        }
        break;
      }
      case 'tabardo': {
        const c = V.cor2 || [100, 34, 26];
        const f = forma([[cx - 62, ny + 30, 1], [cx + 62, ny + 30, 1], [cx + 70, 432, 1], [cx - 70, 432, 1]], 0.2);
        volume(ctx, f, c, { d: 12, si: 0.85, li: 0.3 });
        texturaEm(ctx, f, 'manchas', 'multiply', 0.45, r.f(0, 99), 3, 0.7);
        if (t.faccao === 'ferro' || t.reg === 'durnhal') { ctx.strokeStyle = rgba([40, 38, 40], 0.85); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, ny + 96, 18, 0, TAU); ctx.moveTo(cx, ny + 66); ctx.lineTo(cx, ny + 128); ctx.stroke(); }
        break;
      }
      case 'pele_gola': {
        const c = r.pick([[104, 86, 66], [82, 68, 54], [150, 140, 126], [64, 56, 50]]);
        const topo = [[cx - sw - 14, oy + 34], [cx - sw + 6, oy - 12], [cx - sw * 0.55, ny - 1], [cx - nw * 1.15, ny - 15], [cx, ny - 5], [cx + nw * 1.15, ny - 15], [cx + sw * 0.55, ny - 1], [cx + sw - 6, oy - 12], [cx + sw + 14, oy + 34]];
        const baixo = [];
        for (let i = 0; i <= 26; i++) { const u = i / 26, x = lerp(cx + sw + 12, cx - sw - 12, u), y = oy + 42 + Math.sin(u * PI) * 22 + (i % 2 ? r.f(4, 9) : -r.f(0, 3)); baixo.push([x, y, i % 2]); }
        const f = forma([...topo, ...baixo], 0.7);
        volume(ctx, f, c, { d: 10, si: 0.88, li: 0.4 });
        pelos(ctx, f, c, r, 520);
        fiosBorda(ctx, topo, c, r, 50, cx, oy + 80);
        break;
      }
      case 'xale': {
        const c = r.pick([[120, 60, 50], [90, 84, 70], [70, 80, 90], [110, 96, 60], [60, 50, 60]]);
        const f = forma([[cx - sw - 30, oy + 60], [cx - sw * 0.8, oy - 6], [cx - nw * 1.4, ny - 6], [cx, ny + 8], [cx + nw * 1.4, ny - 6], [cx + sw * 0.8, oy - 6], [cx + sw + 30, oy + 60], [cx + 30, ny + 96], [cx, ny + 110], [cx - 30, ny + 96]]);
        volume(ctx, f, c, { d: 12, si: 0.85, li: 0.3 });
        texturaEm(ctx, f, 'manchas', 'multiply', 0.4, r.f(0, 50), 0, 0.5);
        for (let i = 0; i < 5; i++) { const x = cx + r.f(-sw, sw); traco(ctx, [[x, oy], [x * 0.9 + cx * 0.1, ny + 90]], 2, sombraDe(c), 0.35); }
        break;
      }
      case 'murca': {
        const c = mul(V.cor, 0.8);
        const borda = [];
        for (let i = 0; i <= 10; i++) { const u = i / 10, x = lerp(cx + sw + 18, cx - sw - 18, u); borda.push([x, oy + 62 + Math.sin(u * PI) * 40 + (i % 2 ? 6 : 0)]); }
        const f = forma([[cx - sw - 18, oy + 62], [cx - sw - 6, oy + 18], [cx - sw + 14, oy - 6], [cx - sw * 0.6, ny + 10], [cx - nw * 1.3, ny - 8], [cx, ny + 2], [cx + nw * 1.3, ny - 8], [cx + sw * 0.6, ny + 10], [cx + sw - 14, oy - 6], [cx + sw + 6, oy + 18], ...borda.slice(0, -1)], 0.8);
        volume(ctx, f, c, { d: 12, si: 0.85, li: 0.3 });
        texturaEm(ctx, f, 'manchas', 'multiply', 0.4, 9, 9, 0.6);
        concha(ctx, cx + sw * 0.4, oy + 30, r);
        break;
      }
      case 'lenco_pescoco': {
        const c = r.pick([[140, 40, 34], [70, 80, 110], [150, 130, 90], [60, 70, 60]]);
        const f = forma([[cx - nw * 1.3, ny - 6], [cx, ny + 8], [cx + nw * 1.3, ny - 6], [cx + nw * 1.1, ny + 20], [cx + 6, ny + 30], [cx + 14, ny + 66], [cx - 6, ny + 62], [cx - 6, ny + 30], [cx - nw * 1.1, ny + 20]]);
        volume(ctx, f, c, { d: 6, si: 0.8, li: 0.3 });
        break;
      }
      case 'corrente': {
        ctx.save();
        const pts = []; for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push([lerp(cx - sw * 0.7, cx + sw * 0.7, u), ny + 6 + Math.sin(u * PI) * 64]); }
        for (const [x, y] of pts) { ctx.strokeStyle = rgba([60, 44, 20], 0.9); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(x, y, 4.5, 3, 0.3, 0, TAU); ctx.stroke(); ctx.strokeStyle = rgba(PAL.latao, 0.85); ctx.lineWidth = 1.2; ctx.stroke(); }
        broche(ctx, cx, ny + 74, PAL.latao, 9);
        ctx.restore();
        break;
      }
      case 'sinetas': sinetas(ctx, cx, ny, nw, r); break;
      case 'simbolo': {
        traco(ctx, [[cx - nw * 1.1, ny], [cx, ny + 58], [cx + nw * 1.1, ny]], 1.6, [30, 24, 20], 0.8);
        const c = V.tipo === 'habito' ? [200, 190, 170] : PAL.latao;
        ctx.save(); ctx.lineWidth = 3; ctx.strokeStyle = rgba(c, 0.9); ctx.beginPath(); ctx.arc(cx, ny + 70, 9, 0, TAU); ctx.stroke();
        ctx.lineWidth = 1.4; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 4, ny + 70 + Math.sin(a) * 4); ctx.lineTo(cx + Math.cos(a) * 8, ny + 70 + Math.sin(a) * 8); ctx.stroke(); }
        ctx.restore();
        break;
      }
      case 'gola_clerical': { const f = forma([[cx - 9, ny - 6, 1], [cx + 9, ny - 6, 1], [cx + 8, ny + 6, 1], [cx - 8, ny + 6, 1]], 0.1); volume(ctx, f, [214, 206, 190], { d: 2, si: 0.5, li: 0.3 }); break; }
      case 'folhas': for (let i = 0; i < 14; i++) { const u = i / 13, x = lerp(cx - sw * 0.8, cx + sw * 0.8, u), y = ny + 10 + Math.sin(u * PI) * 30 + r.f(-6, 6); folha(ctx, x, y, r.f(10, 16), r.f(-PI, PI), r.pick([[80, 110, 50], [110, 120, 50], [150, 130, 60]])); } break;
      case 'perolas': for (let i = 0; i <= 14; i++) { const u = i / 14, x = lerp(cx - nw * 1.6, cx + nw * 1.6, u), y = ny + 6 + Math.sin(u * PI) * 40; const f = elip(x, y, 3.6, 3.6); volume(ctx, f, [210, 206, 196], { d: 2, si: 0.6, li: 0.6 }); } break;
      default: break;
    }
  }
  function metalPeca(ctx, f, c) {
    volume(ctx, f, c, { d: 10, si: 0.9, li: 0.38, esc: [14, 14, 18], luz: [214, 214, 220] });
    const [x0, y0, x1, y1] = f.bb;
    ctx.save(); ctx.clip(f.p);
    suave(ctx, x0 + (x1 - x0) * 0.3, y0 + (y1 - y0) * 0.3, (x1 - x0) * 0.12, (y1 - y0) * 0.09, -0.4, [255, 248, 232], 0.6, 0.4);
    suave(ctx, x0 + (x1 - x0) * 0.62, y0 + (y1 - y0) * 0.55, (x1 - x0) * 0.2, (y1 - y0) * 0.3, 0, [10, 10, 14], 0.4);
    texturaEm(ctx, f, 'manchas', 'multiply', 0.3, 5, 5, 0.4);
    ctx.restore();
    ctx.strokeStyle = 'rgba(8,8,10,0.7)'; ctx.lineWidth = 1.2; ctx.stroke(f.p);
  }
  function broche(ctx, x, y, c, rad = 7) {
    const f = elip(x, y, rad, rad);
    volume(ctx, f, c, { d: 3, si: 0.8, li: 0.7, esc: mul(c, 0.25) });
    brilho(ctx, x - rad * 0.35, y - rad * 0.35, rad * 0.5, [255, 240, 200], 0.4);
  }
  function concha(ctx, x, y, r) {
    const f = forma([[x - 9, y - 4], [x, y - 11], [x + 9, y - 4], [x + 3, y + 8], [x - 3, y + 8]]);
    volume(ctx, f, [196, 180, 150], { d: 3, si: 0.6, li: 0.4 });
    for (let i = -2; i <= 2; i++) traco(ctx, [[x + i * 3.5, y - 7], [x + i * 1.2, y + 6]], 0.8, [90, 70, 50], 0.6);
  }
  function folha(ctx, x, y, s, ang, c) {
    const ca = Math.cos(ang), sa = Math.sin(ang), P = (u, v) => [x + ca * u - sa * v, y + sa * u + ca * v];
    const f = forma([P(0, 0), P(s * 0.5, -s * 0.3), P(s, 0), P(s * 0.5, s * 0.3)], 0.9);
    volume(ctx, f, c, { d: 2, si: 0.7, li: 0.4, borda: 0 });
    traco(ctx, [P(0, 0), P(s * 0.9, 0)], 0.6, mul(c, 0.5), 0.6);
  }
  function pelos(ctx, f, c, r, n) {
    const [x0, y0, x1, y1] = f.bb, nn = Math.round(n * (0.4 + S * 0.6));
    ctx.save(); ctx.clip(f.p); ctx.lineCap = 'round';
    const esc = sombraDe(c), luz = luzDe(c);
    for (let i = 0; i < nn; i++) {
      const x = r.f(x0, x1), y = r.f(y0, y1), ang = PI / 2 + r.g() * 0.9 + (x < (x0 + x1) / 2 ? 0.3 : -0.3), l = r.f(4, 10);
      const claro = x < lerp(x0, x1, 0.45) && r.sim(0.7);
      ctx.strokeStyle = rgba(claro ? luz : esc, r.f(0.25, 0.55)); ctx.lineWidth = r.f(0.7, 1.6);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(ang) * l * 0.5 + r.g() * 2, y + Math.sin(ang) * l * 0.5, x + Math.cos(ang) * l, y + Math.sin(ang) * l); ctx.stroke();
    }
    ctx.restore();
  }
  function sinetas(ctx, cx, ny, nw, r) {
    const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([lerp(cx - nw * 1.6, cx + nw * 1.6, u), ny + 2 + Math.sin(u * PI) * 52]); }
    traco(ctx, pts, 1.6, [30, 22, 16], 0.9);
    const n = r.i(5, 8);
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, x = lerp(cx - nw * 1.45, cx + nw * 1.45, u), y = ny + 6 + Math.sin(u * PI) * 50;
      sino(ctx, x, y + 3, r.f(5.5, 8), r.f(-0.25, 0.25));
    }
  }
  function sino(ctx, x, y, s, ang) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    const f = forma([[-s * 0.32, -s * 0.9], [s * 0.32, -s * 0.9], [s * 0.55, -s * 0.2], [s * 0.95, s * 0.75, 1], [-s * 0.95, s * 0.75, 1], [-s * 0.55, -s * 0.2]], 0.8);
    volume(ctx, f, [150, 116, 54], { d: s * 0.3, si: 0.85, li: 0.7, esc: [40, 26, 10], luz: [250, 220, 150] });
    ctx.fillStyle = 'rgba(16,10,6,0.9)'; ctx.beginPath(); ctx.ellipse(0, s * 0.75, s * 0.9, s * 0.18, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(0, s * 0.92, s * 0.18, 0, TAU); ctx.fill();
    ctx.restore();
  }

  /* ---------- objetos atrás do corpo (pá, lança, cajado...) ---------- */
  function propBusto(ctx, t, g, r) {
    const { cx, sw, oy } = g;
    const madeira = r.pick([[96, 70, 44], [80, 58, 38], [110, 84, 56]]), ferro = [104, 104, 110];
    const haste = (x0, y0, x1, y1, w) => { const f = tubo([[x0, y0, w], [x1, y1, w * 0.9]]); volume(ctx, f, madeira, { d: 3, si: 0.8, li: 0.4 }); };
    const x = cx + sw * 0.82;
    switch (t.prop) {
      case 'pa': {
        haste(cx - 30, 430, cx + sw * 0.86, 96, 5);
        const bx = cx + sw * 0.9, by = 70;
        const f = forma([[bx - 20, by + 28, 1], [bx - 22, by - 10], [bx, by - 30], [bx + 22, by - 10], [bx + 20, by + 28, 1]], 0.8);
        metalPeca(ctx, f, [96, 92, 88]);
        texturaEm(ctx, f, 'sujo', 'source-over', 0.7, 2, 2, 0.8);
        break;
      }
      case 'picareta': {
        haste(cx - 20, 430, cx + sw * 0.8, 110, 5);
        const f = forma([[cx + sw * 0.8 - 52, 92], [cx + sw * 0.8, 100], [cx + sw * 0.8 + 50, 118], [cx + sw * 0.8 + 2, 116], [cx + sw * 0.8 - 2, 116]], 0.6);
        metalPeca(ctx, f, ferro);
        break;
      }
      case 'martelo': {
        haste(cx - 20, 430, cx + sw * 0.82, 120, 6);
        const f = forma([[x - 22, 92, 1], [x + 26, 100, 1], [x + 22, 132, 1], [x - 26, 124, 1]], 0.2);
        metalPeca(ctx, f, [80, 80, 86]);
        break;
      }
      case 'lanca': case 'espada': {
        if (t.prop === 'espada') {
          const f = forma([[x - 4, 430], [x - 5, 60], [x, 34], [x + 5, 60], [x + 4, 430]], 0.3);
          metalPeca(ctx, f, [150, 152, 158]);
          const gd = forma([[x - 26, 300, 1], [x + 26, 300, 1], [x + 24, 308, 1], [x - 24, 308, 1]], 0.2);
          metalPeca(ctx, gd, [90, 86, 80]);
          break;
        }
        haste(x, 430, x + 6, 60, 4);
        const f = forma([[x + 6, 6], [x + 15, 44], [x + 8, 70, 1], [x + 4, 70, 1], [x - 3, 44]], 0.6);
        metalPeca(ctx, f, [140, 142, 148]);
        break;
      }
      case 'cajado': case 'cajado_sino': {
        const xs = cx - sw * 0.84;
        haste(xs, 430, xs - 6, 70, 5.5);
        if (t.prop === 'cajado_sino') { traco(ctx, [[xs - 6, 72], [xs - 26, 60], [xs - 30, 74]], 3, madeira, 1); sino(ctx, xs - 30, 86, 13, 0.1); }
        else { const f = elip(xs - 6, 66, 9, 11); volume(ctx, f, mul(madeira, 0.9), { d: 3, si: 0.8 }); }
        break;
      }
      case 'arpao': {
        haste(cx - 10, 430, x + 10, 64, 4);
        const f = forma([[x + 18, 16], [x + 22, 50], [x + 34, 62], [x + 18, 60], [x + 12, 74, 1], [x + 7, 70, 1], [x + 9, 50]], 0.5);
        metalPeca(ctx, f, [120, 120, 126]);
        break;
      }
      case 'aljava': {
        const f = tubo([[cx + sw * 0.55, 330, 14], [cx + sw * 0.85, 130, 13]]);
        volume(ctx, f, [96, 62, 40], { d: 6, si: 0.85, li: 0.3 });
        for (let i = 0; i < 5; i++) { const ax = cx + sw * 0.85 + r.f(-12, 12), ay = 128 - r.f(0, 10); traco(ctx, [[ax, ay], [ax + r.f(-3, 3), ay - 40]], 1.8, [110, 90, 60], 0.9); penas(ctx, ax + r.f(-2, 2), ay - 44, r); }
        break;
      }
      case 'forcado': case 'foice': {
        haste(cx - 10, 430, x + 12, 70, 4.5);
        if (t.prop === 'forcado') for (const dx of [-12, 0, 12]) traco(ctx, [[x + 12 + dx * 0.4, 74], [x + 12 + dx, 60], [x + 12 + dx, 18]], 3, ferro, 1);
        else { const f = forma([[x + 12, 72], [x - 30, 40], [x - 70, 54], [x - 26, 34], [x + 16, 60]], 0.8); metalPeca(ctx, f, ferro); }
        break;
      }
      case 'galho': haste(cx - sw * 0.8, 430, cx - sw * 0.9, 200, 3); break;
      default: break;
    }
  }
  function penas(ctx, x, y, r) {
    const f = forma([[x, y + 10], [x - 4, y], [x, y - 12], [x + 4, y]], 0.8);
    volume(ctx, f, r.pick([[200, 190, 170], [70, 60, 50], [140, 40, 30]]), { d: 2, si: 0.6, li: 0.4, borda: 0 });
  }

  /* ---------- orelhas ---------- */
  function orelhas(ctx, t, g, s) {
    const { a, b, cx, sobY, olhoY, narizY } = g, k = t.rosto.orelha;
    const ex = cx + s * a * 0.95 * (s < 0 ? 1 + t.yaw * 0.1 : 1 - t.yaw * 0.1);
    const topo = sobY + 0.02 * b, base = narizY + 0.05 * b;
    let pts;
    if (t.raca === 'elfo' || t.raca === 'meioelfo') {
      const L = t.raca === 'elfo' ? 1 : 0.5;
      pts = [[ex - s * 4, topo + 6], [ex + s * a * (0.2 + 0.25 * L) * k, topo - b * (0.12 + 0.3 * L)], [ex + s * a * 0.2 * k, olhoY], [ex + s * a * 0.12, base - 4], [ex + s * 2, base + 4], [ex - s * 6, base - 6]];
    } else if (t.raca === 'meioorc' || t.raca === 'gnomo') {
      pts = [[ex - s * 4, topo + 4], [ex + s * a * 0.24 * k, topo - b * 0.06], [ex + s * a * 0.2 * k, olhoY + 4], [ex + s * a * 0.12, base - 2], [ex + s * 2, base + 4], [ex - s * 6, base - 6]];
    } else {
      pts = [[ex - s * 4, topo + 6], [ex + s * a * 0.11 * k, topo + 3], [ex + s * a * 0.14 * k, olhoY + 2], [ex + s * a * 0.09 * k, base - 6], [ex + s * a * 0.02, base + 4], [ex - s * 6, base - 4]];
    }
    const f = forma(pts);
    const base_ = s > 0 ? mul(t.pele, 0.42) : mix(mul(t.pele, 0.78), [200, 100, 90], 0.14);
    volume(ctx, f, base_, { d: 5, si: s > 0 ? 0.9 : 0.75, li: 0.18, esc: sPele(t.pele) });
    traco(ctx, [[ex + s * a * 0.08, topo + 8], [ex + s * a * 0.12, olhoY], [ex + s * a * 0.05, base - 10]], 2, sPele(t.pele), s > 0 ? 0.6 : 0.45);
    if (t.cab.brinco && s < 0) { ctx.strokeStyle = rgba(PAL.latao, 0.9); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(ex + s * a * 0.05, base + 8, 4.5, 0, TAU); ctx.stroke(); brilho(ctx, ex + s * a * 0.05 - 2, base + 5, 2, [255, 230, 170], 0.6); }
  }

  /* ---------- rosto ---------- */
  function rosto(ctx, t, g, r) {
    const f = g.cab, pele = t.pele;
    ctx.fillStyle = rgba(pele); ctx.fill(f.p);
    ctx.save(); ctx.clip(f.p);
    corRosto(ctx, t, g);
    labios(ctx, t, g);
    for (const s of [-1, 1]) olhoBase(ctx, t, g, s);
    iluminarRosto(ctx, t, g);
    marcasRosto(ctx, t, g, r);
    ctx.restore();
    nariz(ctx, t, g);
    bocaLinha(ctx, t, g);
    for (const s of [-1, 1]) { olhoAcento(ctx, t, g, s); sobrancelha(ctx, t, g, s, r.sub('sob' + s)); }
    ctx.save(); ctx.clip(f.p); rugas(ctx, t, g, r.sub('rugas')); cicatrizes(ctx, t, g, r.sub('cic')); especiaisRosto(ctx, t, g, r.sub('espR')); ctx.restore();
  }
  function corRosto(ctx, t, g) {
    const { a, b, fx, olhoY, narizY, bocaY, cy } = g, rub = t.marcas.rubor;
    /* três faixas de cor do rosto pintado: testa amarelada, centro avermelhado, mandíbula fria */
    suave(ctx, fx, cy - 0.55 * b, 0.8 * a, 0.36 * b, 0, [236, 196, 140], 0.22);
    suave(ctx, fx - 0.5 * a, olhoY + 0.33 * b, 0.4 * a, 0.28 * a, 0, [200, 76, 66], 0.16 + 0.24 * rub);
    suave(ctx, fx + 0.5 * a, olhoY + 0.33 * b, 0.4 * a, 0.28 * a, 0, [200, 76, 66], 0.12 + 0.22 * rub);
    suave(ctx, fx, narizY - 0.04 * b, 0.18 * a, 0.14 * a, 0, [204, 84, 74], 0.16 + 0.32 * rub);
    suave(ctx, fx, bocaY + 0.14 * b, 0.82 * a, 0.4 * b, 0, t.gen === 'm' && t.anos > 17 && t.raca !== 'elfo' ? [80, 88, 100] : [170, 130, 120], t.gen === 'm' ? 0.2 : 0.1);
  }
  function labios(ctx, t, g) {
    const M = t.rosto.boca, { a, b, fx, bocaY } = g, mw = M.larg * a, my = bocaY;
    const lc = mix(t.pele, [150, 62, 64], 0.28 + M.cor * 0.14);
    const cvE = M.curva * a * 0.06 + M.assim * a * 0.05, cvD = M.curva * a * 0.06 - M.assim * a * 0.025;
    const up = new Path2D();
    up.moveTo(fx - mw, my - cvE);
    up.bezierCurveTo(fx - mw * 0.6, my - M.sup * a * 0.11 - 1, fx - mw * 0.25, my - M.sup * a * 0.15, fx, my - M.sup * a * 0.1);
    up.bezierCurveTo(fx + mw * 0.25, my - M.sup * a * 0.15, fx + mw * 0.6, my - M.sup * a * 0.11 - 1, fx + mw, my - cvD);
    up.bezierCurveTo(fx + mw * 0.5, my + 1 - cvD * 0.3, fx - mw * 0.5, my + 1 - cvE * 0.3, fx - mw, my - cvE);
    ctx.fillStyle = rgba(mul(lc, 0.8), 0.85); ctx.fill(up);
    const lo = new Path2D();
    lo.moveTo(fx - mw * 0.9, my - cvE * 0.85);
    lo.bezierCurveTo(fx - mw * 0.55, my + M.inf * a * 0.18, fx + mw * 0.55, my + M.inf * a * 0.18, fx + mw * 0.9, my - cvD * 0.85);
    lo.bezierCurveTo(fx + mw * 0.4, my + 1, fx - mw * 0.4, my + 1, fx - mw * 0.9, my - cvE * 0.85);
    ctx.fillStyle = rgba(lc, 0.75); ctx.fill(lo);
    suave(ctx, fx - mw * 0.25, my + M.inf * a * 0.08, mw * 0.32, M.inf * a * 0.05, 0, luzDe(lc), 0.35);
    if (M.aberta > 0.05) {
      const ab = M.aberta * a * 0.1;
      ctx.fillStyle = 'rgba(30,10,10,0.92)'; ctx.beginPath(); ctx.ellipse(fx, my + ab * 0.5, mw * 0.62, ab, 0, 0, TAU); ctx.fill();
      if (!t.esp.banguela) { ctx.fillStyle = rgba(mix([226, 214, 186], t.pele, 0.2), 0.85); ctx.beginPath(); ctx.ellipse(fx - 1, my + ab * 0.05, mw * 0.5, ab * 0.4, 0, PI, TAU); ctx.fill(); }
    }
  }
  function olhoGeo(t, g, s) {
    const O = t.rosto.olhos, a = g.a;
    const k = s > 0 ? 1 - t.yaw * 0.25 : 1 + t.yaw * 0.25;
    const ex = g.fx + s * O.dist * a * k, ey = g.olhoY;
    const ew = O.larg * a * k, eh = O.alt * a * O.abertura, incl = O.incl * a;
    const xi = ex - s * ew / 2, xo = ex + s * ew / 2, yi = ey + 0.012 * a, yo = ey - incl;
    const p = new Path2D();
    p.moveTo(xi, yi);
    p.bezierCurveTo(xi + s * ew * 0.18, ey - eh * 1.12, xo - s * ew * 0.3, ey - eh * 1.2 - incl * 0.5, xo, yo);
    p.bezierCurveTo(xo - s * ew * 0.24, ey + eh * 0.78, xi + s * ew * 0.22, ey + eh * 0.84, xi, yi);
    const sup = new Path2D();
    sup.moveTo(xi, yi); sup.bezierCurveTo(xi + s * ew * 0.18, ey - eh * 1.12, xo - s * ew * 0.3, ey - eh * 1.2 - incl * 0.5, xo, yo);
    return { O, ex, ey, ew, eh, incl, xi, xo, yi, yo, p, sup };
  }
  function olhoBase(ctx, t, g, s) {
    const e = olhoGeo(t, g, s), { O, ex, ey, ew, eh } = e;
    if (t.esp.umOlho && t.cab.tapaOlho && s > 0) return;
    ctx.save(); ctx.clip(e.p);
    if (t.esp.semOlhos || (t.esp.umOlho && !t.cab.tapaOlho && s > 0)) {
      ctx.fillStyle = 'rgba(16,8,8,1)'; ctx.fillRect(ex - ew, ey - ew, ew * 2, ew * 2); ctx.restore(); return;
    }
    if (QUADRO === 'piscar') { ctx.fillStyle = rgba(mix(t.pele, sPele(t.pele), 0.14)); ctx.fillRect(ex - ew, ey - ew, ew * 2, ew * 2); ctx.restore(); return; }
    const sclera = t.raca === 'tiefling' ? t.corOlhos : mix(mix(t.pele, [236, 228, 214], 0.58), [120, 100, 90], t.esp.vazio ? 0.1 : 0.06);
    ctx.fillStyle = rgba(sclera); ctx.fillRect(ex - ew, ey - ew, ew * 2, ew * 2);
    const ir = eh * 1.02 * O.iris, ix = ex + O.olhar * ew * 0.2, iy = ey + O.olharY * eh * 0.45 - eh * 0.06;
    e.ix = ix; e.iy = iy; e.ir = ir;
    if (t.raca !== 'tiefling') {
      let ic = t.corOlhos;
      if (t.esp.cego) ic = [170, 176, 180];
      if (t.esp.olhosAgua) ic = [120, 160, 170];
      const gr = ctx.createRadialGradient(ix - ir * 0.2, iy - ir * 0.2, ir * 0.1, ix, iy, ir);
      gr.addColorStop(0, rgba(mix(ic, [255, 250, 230], 0.25))); gr.addColorStop(0.7, rgba(ic)); gr.addColorStop(1, rgba(mul(ic, 0.4)));
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(ix, iy, ir, 0, TAU); ctx.fill();
      if (!t.esp.cego && !t.esp.olhosAgua) {
        ctx.fillStyle = 'rgba(10,6,6,0.95)'; ctx.beginPath();
        if (t.raca === 'draconato') ctx.ellipse(ix, iy, ir * 0.16, ir * 0.7, 0, 0, TAU); else ctx.arc(ix, iy, ir * O.pupila, 0, TAU);
        ctx.fill();
      }
    } else { suave(ctx, ix, iy, ir * 0.9, ir * 0.9, 0, mul(t.corOlhos, 1.2), 0.5); }
    const gl = ctx.createLinearGradient(0, ey - eh * 1.2, 0, ey + eh * 0.3);
    gl.addColorStop(0, 'rgba(24,12,12,0.8)'); gl.addColorStop(1, 'rgba(24,12,12,0)');
    ctx.fillStyle = gl; ctx.fillRect(ex - ew, ey - ew, ew * 2, ew * 2);
    suave(ctx, e.xi + s * ew * 0.06, e.yi, ew * 0.1, eh * 0.55, 0, [196, 110, 100], 0.55);
    ctx.restore();
  }
  function olhoAcento(ctx, t, g, s) {
    const e = olhoGeo(t, g, s), { O, ex, ey, ew, eh } = e, a = g.a;
    const esc = sPele(t.pele), som = s > 0 ? 0.6 : 1;
    if (t.esp.umOlho && t.cab.tapaOlho && s > 0) return;
    const fechado = t.esp.semOlhos || (t.esp.umOlho && s > 0);
    /* olheira e bolsa */
    suave(ctx, ex + s * ew * 0.08, ey + eh * 1.7, ew * 0.55, eh * 0.75, 0, esc, 0.18 + 0.3 * O.olheira);
    traco(ctx, [[ex - s * ew * 0.35, ey + eh * 1.5], [ex + s * ew * 0.1, ey + eh * 2.0], [ex + s * ew * 0.5, ey + eh * 1.4]], 1.2, esc, 0.12 + 0.28 * O.olheira);
    const cil = mix(mul(t.corCabelo, 0.45), [18, 8, 8], 0.65), pes = O.pesada;
    if (QUADRO === 'piscar' && !fechado) {
      /* quadro do piscar: pálpebra fechada, cílios numa curva baixa */
      traco(ctx, [[e.xi + s * ew * 0.08, ey - eh * 1.0], [ex + s * ew * 0.05, ey - eh * (1.55 - pes * 0.4)], [e.xo + s * ew * 0.04, e.yo - eh * 0.3]], a * 0.026, esc, 0.4 * som);
      traco(ctx, [[e.xi, e.yi], [lerp(e.xi, e.xo, 0.3), ey + eh * 0.55], [lerp(e.xi, e.xo, 0.7), ey + eh * 0.5], [e.xo, e.yo + eh * 0.1]], a * (t.gen === 'f' ? 0.05 : 0.042), cil, 0.85 * som);
      suave(ctx, ex, ey - eh * 0.2, ew * 0.4, eh * 0.7, 0, lPele(t.pele), 0.2 * som);
      return;
    }
    /* linha dos cílios e prega da pálpebra */
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = rgba(cil, 0.92 * som); ctx.lineWidth = a * (t.gen === 'f' ? 0.056 : 0.046); ctx.stroke(e.sup);
    ctx.strokeStyle = rgba(cil, 0.5 * som); ctx.lineWidth = a * 0.022;
    ctx.beginPath(); ctx.moveTo(lerp(e.xi, e.xo, 0.55), ey + eh * 0.72); ctx.quadraticCurveTo(lerp(e.xi, e.xo, 0.85), ey + eh * 0.62, e.xo, e.yo); ctx.stroke();
    ctx.restore();
    traco(ctx, [[e.xi + s * ew * 0.1, ey - eh * 1.25], [ex + s * ew * 0.05, ey - eh * (2.1 - pes * 0.6)], [e.xo + s * ew * 0.06, e.yo - eh * (0.5 - pes * 0.45)]], a * 0.03, esc, 0.5 * som);
    traco(ctx, [[e.xi + s * ew * 0.15, e.yi + eh * 0.4], [ex, ey + eh * 0.95], [e.xo - s * ew * 0.1, e.yo + eh * 0.3]], 1, lPele(t.pele), 0.25 * som);
    if (fechado) { traco(ctx, [[e.xi, e.yi], [ex, ey + eh * 0.3], [e.xo, e.yo]], 1.5, [30, 14, 14], 0.8); return; }
    if (!t.esp.cego && !t.esp.olhosAgua) {
      const ir = eh * 1.02 * O.iris, ix = ex + O.olhar * ew * 0.2, iy = ey + O.olharY * eh * 0.45 - eh * 0.06;
      if (t.raca !== 'tiefling') { ctx.save(); ctx.clip(e.p); ctx.fillStyle = 'rgba(8,4,4,0.55)'; ctx.beginPath(); ctx.arc(ix, iy, ir * O.pupila, 0, TAU); ctx.fill(); ctx.strokeStyle = rgba(mul(t.corOlhos, 0.3), 0.5); ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(ix, iy, ir * 0.95, 0, TAU); ctx.stroke(); ctx.restore(); }
      ctx.fillStyle = rgba([255, 250, 238], s > 0 ? 0.45 : 0.92);
      ctx.beginPath(); ctx.arc(ix - ir * 0.36, iy - ir * 0.36, ir * (s > 0 ? 0.15 : 0.21), 0, TAU); ctx.fill();
    }
    if (t.esp.olhosAgua) for (let k = 0; k < 2; k++) traco(ctx, [[ex + k * 3 - 2, ey + eh], [ex + k * 3 - 1, ey + eh * 3.5], [ex + k * 3, ey + eh * 6]], 1.2, [150, 180, 190], 0.5);
    if (t.humor === 'tristeza' && s < 0) brilho(ctx, ex - s * ew * 0.1, ey + eh * 0.9, 1.6, [255, 255, 255], 0.5);
  }
  function sobrancelha(ctx, t, g, s, r) {
    const e = olhoGeo(t, g, s), B = t.rosto.sobr, { a, b } = g;
    const ass = s < 0 ? B.assim : -B.assim * 0.3;
    const xi = e.ex - s * e.ew * 0.62, xo = e.ex + s * e.ew * 0.74;
    const yb = g.sobY + ass * b * 0.04;
    const yi = yb - B.dentro * b * 0.05 + 2, yo = yb - B.fora * b * 0.04 + 3 - e.incl * 0.6;
    const xm = lerp(xi, xo, 0.55), ym = yb - B.arco * b * 0.05 - B.dentro * b * 0.015;
    const c = mix(mul(t.corCabelo, 0.75), sPele(t.pele), 0.35), som = s > 0 ? 0.6 : 1;
    if (t.cabeloNome === 'branco' || t.cabeloNome === 'cinza') { /* sobrancelha clara */ }
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = rgba(c, 0.42 * som); ctx.lineWidth = B.esp * a * 0.075;
    ctx.beginPath(); ctx.moveTo(xi, yi); ctx.quadraticCurveTo(xm, ym, xo, yo); ctx.stroke();
    const n = Math.round(10 + 10 * B.esp);
    ctx.lineWidth = Math.max(0.8, a * 0.012);
    for (let k = 0; k < n; k++) {
      const u = k / (n - 1), x = (1 - u) * (1 - u) * xi + 2 * (1 - u) * u * xm + u * u * xo, y = (1 - u) * (1 - u) * yi + 2 * (1 - u) * u * ym + u * u * yo;
      const l = B.esp * a * (0.07 - u * 0.025), ang = -PI / 2 + s * (0.5 + u * 0.9);
      ctx.strokeStyle = rgba(r.sim(0.25) ? luzDe(c) : c, (0.55 + r() * 0.35) * som);
      ctx.beginPath(); ctx.moveTo(x + r.g() * 1.5, y + l * 0.4); ctx.lineTo(x + Math.cos(ang) * l, y + Math.sin(ang) * l * 0.5); ctx.stroke();
    }
    ctx.restore();
  }
  function iluminarRosto(ctx, t, g) {
    const { a, b, fx, cx, cy, olhoY, narizY, bocaY, queixoY, sobY } = g;
    const pele = t.pele, esc = sPele(pele), luz = lPele(pele), L = t.luz, N = t.rosto.nariz;
    const nx0 = fx + N.desvio * a, lg = N.larg * a;
    /* meio-tom: o rosto gira para longe da luz à direita */
    const gx = ctx.createLinearGradient(fx - 0.7 * a, 0, cx + 1.05 * a, 0);
    gx.addColorStop(0, rgba(esc, 0.1)); gx.addColorStop(0.35, rgba(esc, 0)); gx.addColorStop(0.62, rgba(esc, 0.25)); gx.addColorStop(1, rgba(esc, 0.75));
    ctx.fillStyle = gx; ctx.fillRect(cx - 2 * a, cy - 2 * b, 4 * a, 4 * b);
    /* luz quente do lado esquerdo */
    suave(ctx, fx - 0.42 * a, cy - 0.2 * b, 0.75 * a, 1.0 * a, -0.25, luz, 0.36 * L, 0.25);
    /* forma da sombra (luz de Rembrandt): a metade direita, recortada pelo nariz e pela maçã */
    const mw = t.rosto.boca.larg * a;
    const sombra = dx => [[fx + 0.42 * a + dx, cy - 1.2 * b], [fx + 0.38 * a + dx, cy - 0.62 * b], [fx + 0.24 * a + dx, sobY - 0.1 * b], [nx0 + 0.12 * a + dx * 0.6, sobY + 0.04 * b], [nx0 + 0.08 * a + dx * 0.3, olhoY + 0.04 * b], [nx0 + 0.1 * a, narizY - 0.13 * b],
      [nx0 + lg * 0.98, narizY - 0.02 * b], [nx0 + lg * 0.7, narizY + 0.07 * b], [fx + mw * 0.55, lerp(narizY, bocaY, 0.6)], [fx + mw * 0.9 + dx * 0.5, bocaY + 0.02 * b], [fx + 0.22 * a + dx, queixoY - 0.1 * b],
      [fx + 0.34 * a + dx, queixoY + 0.2 * b], [cx + 1.5 * a, queixoY + 0.3 * b], [cx + 1.5 * a, cy - 1.2 * b]];
    suaveForma(ctx, sombra(0), esc, 0.3, 0.22 * a, 0.8);
    suaveForma(ctx, sombra(0.08 * a), esc, 0.45, 0.09 * a, 0.8);
    suaveForma(ctx, [[cx + 0.62 * a, cy - 1.2 * b], [cx + 0.55 * a, olhoY], [cx + 0.5 * a, queixoY + 0.2 * b], [cx + 1.5 * a, queixoY + 0.3 * b], [cx + 1.5 * a, cy - 1.2 * b]], esc, 0.4, 0.2 * a, 0.8);
    /* triângulo de luz na bochecha da sombra */
    suaveForma(ctx, [[nx0 + 0.17 * a, olhoY + 0.13 * b], [fx + 0.64 * a, olhoY + 0.09 * b], [fx + 0.5 * a, narizY - 0.06 * b], [nx0 + lg * 1.2, narizY - 0.05 * b]], mix(pele, luz, 0.1), 0.62 * L, 0.06 * a, 0.5);
    /* reflexo frio na borda da sombra, que separa o rosto do fundo */
    sombraInt(ctx, g.cab, -0.035 * a, 0, 0.05 * a, mix(t.fundo.tint, pele, 0.5), 0.22);
    /* a borda esquerda também gira um pouco para longe da luz */
    sombraInt(ctx, g.cab, 0.07 * a, 0, 0.1 * a, esc, 0.32);
    for (const s of [-1, 1]) suave(ctx, fx + s * 0.38 * a, olhoY - 0.05 * b, 0.27 * a, 0.15 * b, 0, esc, 0.32 + 0.3 * t.marcas.fundo);
    suave(ctx, fx - 0.4 * a, sobY - 0.03 * b, 0.22 * a, 0.06 * b, 0, luz, 0.32 * L);
    suave(ctx, fx - 0.5 * a, olhoY + 0.2 * b, 0.24 * a, 0.14 * b, -0.3, luz, 0.36 * L);
    suave(ctx, fx - 0.2 * a, cy - 0.56 * b, 0.34 * a, 0.16 * b, 0, luz, 0.36 * L);
    suave(ctx, fx - 0.08 * a, queixoY - 0.1 * b, 0.15 * a, 0.065 * b, 0, luz, 0.32 * L);
    suave(ctx, fx - 0.12 * a, bocaY - 0.09 * b, 0.12 * a, 0.035 * b, 0, luz, 0.25 * L);
    const nx = nx0;
    suave(ctx, nx - 0.05 * a + N.torto * a * 0.5, (olhoY + narizY) / 2, 0.05 * a, 0.22 * b, N.torto * 2, luz, 0.42 * L);
    if (N.curvo) suave(ctx, nx - 0.04 * a, lerp(olhoY, narizY, 0.4), 0.07 * a, 0.06 * b, 0, luz, 0.35 * N.curvo);
    suave(ctx, nx - 0.03 * a, narizY - 0.05 * b, 0.075 * a * N.ponta, 0.05 * b, 0, luz, 0.48 * L);
    suave(ctx, nx + 0.09 * a, (olhoY + narizY) / 2 + 0.04 * b, 0.06 * a, 0.2 * b, 0, esc, 0.45);
    suave(ctx, nx + 0.02 * a, narizY + 0.035 * b, 0.17 * a, 0.035 * b, 0, esc, 0.42);
    suave(ctx, fx + 0.02 * a, bocaY + 0.115 * b, 0.17 * a, 0.04 * b, 0, esc, 0.35);
    for (const s of [-1, 1]) suave(ctx, fx + s * 0.6 * a, bocaY - 0.08 * b, 0.2 * a, 0.22 * b, 0, esc, 0.42 * t.marcas.magreza);
    for (const s of [-1, 1]) suave(ctx, cx + s * 0.92 * a, olhoY - 0.15 * b, 0.18 * a, 0.25 * b, 0, esc, 0.25 + 0.2 * t.marcas.magreza);
    if (t.marcas.gordura) for (const s of [-1, 1]) suave(ctx, fx + s * 0.55 * a, bocaY + 0.05 * b, 0.32 * a, 0.2 * b, 0, s < 0 ? luz : esc, 0.18 * t.marcas.gordura);
    sombraInt(ctx, g.cab, -0.17 * a, -0.06 * b, 0.22 * a, esc, 0.72);
    sombraInt(ctx, g.cab, 0.02 * a, -0.1 * b, 0.1 * a, esc, 0.42);
    sombraInt(ctx, g.cab, 0.03 * a, 0.015 * b, 0.04 * a, luz, 0.3 * L);
  }
  function nariz(ctx, t, g) {
    const N = t.rosto.nariz, { a, b, fx, olhoY, narizY } = g, nx = fx + N.desvio * a, ty = narizY, lg = N.larg * a, esc = sPele(t.pele);
    traco(ctx, [[nx + 0.08 * a, olhoY - 0.04 * b], [nx + 0.1 * a + N.torto * a, lerp(olhoY, ty, 0.55)], [nx + lg * 0.7, ty - 0.05 * b]], a * 0.03, esc, 0.3);
    traco(ctx, [[nx - lg * 0.55, ty - 0.08 * b], [nx - lg * 0.85, ty - 0.01 * b], [nx - lg * 0.45, ty + 0.03 * b]], a * 0.025, esc, 0.35);
    traco(ctx, [[nx + lg * 0.6, ty - 0.08 * b], [nx + lg * 0.88, ty - 0.01 * b], [nx + lg * 0.45, ty + 0.03 * b]], a * 0.028, esc, 0.55);
    ctx.fillStyle = rgba([30, 14, 12], 0.75);
    ctx.beginPath(); ctx.ellipse(nx - lg * 0.38, ty + 0.012 * b, lg * 0.2, lg * 0.09, 0.35, 0, TAU); ctx.fill();
    ctx.fillStyle = rgba([24, 10, 10], 0.88);
    ctx.beginPath(); ctx.ellipse(nx + lg * 0.38, ty + 0.012 * b, lg * 0.21, lg * 0.1, -0.35, 0, TAU); ctx.fill();
    if (t.raca === 'meioorc') suave(ctx, nx, ty - 0.02 * b, lg * 1.1, lg * 0.5, 0, esc, 0.25);
    if (t.esp.bebe) suave(ctx, nx, ty - 0.04 * b, lg * 0.8, lg * 0.6, 0, [180, 60, 60], 0.3);
  }
  function bocaLinha(ctx, t, g) {
    const M = t.rosto.boca, { a, b, fx, bocaY, narizY } = g, mw = M.larg * a, my = bocaY, esc = sPele(t.pele);
    const cvE = M.curva * a * 0.06 + M.assim * a * 0.05, cvD = M.curva * a * 0.06 - M.assim * a * 0.025;
    traco(ctx, [[fx - mw, my - cvE], [fx - mw * 0.4, my + 1.2 - cvE * 0.2], [fx + mw * 0.4, my + 1.2 - cvD * 0.2], [fx + mw, my - cvD]], a * 0.026, [44, 14, 14], 0.85);
    suave(ctx, fx - mw * 1.03, my - cvE, a * 0.04, a * 0.03, 0, [40, 14, 14], 0.6);
    suave(ctx, fx + mw * 1.03, my - cvD, a * 0.045, a * 0.035, 0, [30, 10, 10], 0.75);
    traco(ctx, [[fx - 0.05 * a, narizY + 0.05 * b], [fx - 0.04 * a, my - M.sup * a * 0.13]], 1.2, esc, 0.2);
    traco(ctx, [[fx + 0.05 * a, narizY + 0.05 * b], [fx + 0.04 * a, my - M.sup * a * 0.13]], 1.4, esc, 0.3);
    if (t.raca === 'meioorc') for (const s of [-1, 1]) {
      const x = fx + s * mw * 0.62, f = forma([[x - 3.5, my + 3], [x - 1, my - a * 0.16], [x + 2, my - a * 0.17], [x + 3.5, my + 3]], 0.6);
      volume(ctx, f, [226, 214, 182], { d: 2, si: 0.7, li: 0.4, borda: 0 });
    }
  }
  function rugas(ctx, t, g, r) {
    const w = t.marcas.rugas, { a, b, fx, olhoY, narizY, bocaY, queixoY, sobY } = g, esc = sPele(t.pele), luz = lPele(t.pele), M = t.rosto.boca;
    const fv = t.humor === 'raiva' || t.humor === 'crueldade' || t.humor === 'desconfianca' || t.humor === 'determinacao';
    const nl = 0.12 + 0.45 * w + (t.marcas.magreza * 0.2);
    for (const s of [-1, 1]) {
      const p = [[fx + s * 0.22 * a, narizY - 0.04 * b], [fx + s * (M.larg + 0.06) * a, lerp(narizY, bocaY, 0.6)], [fx + s * (M.larg + 0.1) * a, bocaY + 0.06 * b]];
      traco(ctx, p, a * 0.03, esc, nl * (s > 0 ? 1.1 : 0.85));
      traco(ctx, p.map(q => [q[0] + s * 2.4, q[1] - 1]), a * 0.025, luz, nl * 0.4 * (s < 0 ? 1 : 0.3));
    }
    if (w > 0.15) {
      const n = w > 0.6 ? 4 : w > 0.35 ? 3 : 2;
      for (let k = 0; k < n; k++) {
        const y = sobY - 0.14 * b - k * 0.07 * b, pts = [];
        for (let i = 0; i <= 5; i++) pts.push([fx - 0.42 * a + i * 0.168 * a, y + Math.sin(i * 1.3 + k) * 1.4 + (i === 0 || i === 5 ? 2 : 0)]);
        traco(ctx, pts, 3, esc, 0.09 * w); traco(ctx, pts, 0.9, esc, 0.16 * w); traco(ctx, pts.map(q => [q[0], q[1] + 2.2]), 1.8, luz, 0.1 * w);
      }
      for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
        const e = olhoGeo(t, g, s), x = e.xo + s * 2, y = e.yo + (k - 1) * 3.5;
        traco(ctx, [[x, y], [x + s * a * 0.09, y + (k - 1) * 3.2]], 1.6, esc, (0.14 + (t.humor === 'gentil' ? 0.12 : 0)) * w * (s > 0 ? 0.6 : 1));
      }
      if (w > 0.45) for (const s of [-1, 1]) traco(ctx, [[fx + s * (M.larg + 0.02) * a, bocaY + 0.03 * b], [fx + s * (M.larg + 0.05) * a, queixoY - 0.14 * b]], a * 0.025, esc, 0.35 * w);
      if (w > 0.55) for (let i = 0; i < 4; i++) { const x = fx + (i - 1.5) * M.larg * a * 0.4; traco(ctx, [[x, bocaY - M.sup * a * 0.08], [x + 0.5, bocaY - M.sup * a * 0.22]], 0.8, esc, 0.3 * w); }
    }
    if (fv || w > 0.5) for (const s of [-1, 1]) traco(ctx, [[fx + s * 0.06 * a, sobY - 0.02 * b], [fx + s * 0.05 * a, sobY - 0.13 * b]], 1.3, esc, 0.3 + 0.2 * w);
  }
  function marcasRosto(ctx, t, g, r) {
    const { a, b, fx, cx, cy, olhoY, narizY, bocaY, queixoY } = g, m = t.marcas, f = g.cab;
    if (m.sardas) for (let i = 0; i < 46 * m.sardas; i++) {
      const x = fx + r.g() * 0.55 * a, y = olhoY + 0.22 * b + r.g() * 0.18 * b;
      ctx.fillStyle = rgba(mix(t.pele, [120, 60, 30], 0.45), r.f(0.25, 0.6)); ctx.beginPath(); ctx.arc(x, y, r.f(0.6, 1.4), 0, TAU); ctx.fill();
    }
    if (m.sujeira > 0.15) {
      /* encardido: um véu morno e manchas soltas, mais fortes perto da mandíbula e da testa */
      suave(ctx, fx + 0.1 * a, queixoY - 0.2 * b, 0.8 * a, 0.35 * b, 0, [70, 52, 34], m.sujeira * 0.22);
      for (let i = 0; i < 2 + Math.round(m.sujeira * 4); i++) suave(ctx, cx + r.f(-0.8, 0.8) * a, cy + r.f(-0.7, 0.9) * b, r.f(5, 14), r.f(3, 9), r.f(0, 3), [56, 40, 26], m.sujeira * r.f(0.12, 0.3));
      texturaEm(ctx, f, 'sujo', 'source-over', m.sujeira * 0.14, r.f(0, 128), r.f(0, 128), 0.45);
    }
    if (m.fuligem > 0.1) {
      for (let i = 0; i < 4; i++) suave(ctx, cx + r.f(-0.9, 0.9) * a, cy + r.f(-b * 0.7, b * 0.9), r.f(8, 22), r.f(4, 12), r.f(-0.6, 0.6), [26, 22, 20], m.fuligem * r.f(0.15, 0.32));
      texturaEm(ctx, f, 'sujo', 'multiply', m.fuligem * 0.2, r.f(0, 128), r.f(0, 128), 0.5);
    }
    if (m.sangue > 0.2) { const x = fx + r.f(-0.6, 0.6) * a, y = r.f(cy - b * 0.6, queixoY - 10); suave(ctx, x, y, r.f(6, 14), r.f(4, 10), r.f(0, 3), [90, 12, 10], m.sangue * 0.6); traco(ctx, [[x, y], [x + r.f(-3, 3), y + r.f(12, 26)]], 2, [80, 10, 8], m.sangue * 0.55); }
    if (m.queimado) {
      const s = t.esp.queimadoLado, pts = [];
      for (let i = 0; i < 9; i++) { const ang = i / 9 * TAU; pts.push([fx + s * 0.5 * a + Math.cos(ang) * (0.3 * a + r.f(-6, 6)), olhoY + 0.25 * b + Math.sin(ang) * (0.35 * b + r.f(-6, 6))]); }
      const fq = forma(pts);
      ctx.save(); ctx.clip(fq.p);
      ctx.fillStyle = rgba(mix(t.pele, [170, 80, 70], 0.5), 0.5 * m.queimado); ctx.fill(fq.p);
      texturaEm(ctx, fq, 'manchas', 'multiply', 0.6 * m.queimado, 31, 17, 0.25);
      for (let i = 0; i < 12; i++) suave(ctx, fx + s * 0.5 * a + r.g() * 0.3 * a, olhoY + 0.25 * b + r.g() * 0.3 * b, r.f(2, 6), r.f(2, 5), 0, [236, 200, 186], 0.3 * m.queimado);
      ctx.restore();
    }
    if (m.verrugas) { const x = fx + r.f(-0.5, 0.5) * a, y = r.f(olhoY, queixoY - 10); suave(ctx, x, y, 3, 3, 0, mul(t.pele, 0.7), 0.7); }
    if (m.geada) for (let i = 0; i < 40 * m.geada; i++) suave(ctx, cx + r.g() * a, cy + r.g() * b * 0.8, r.f(1, 3), r.f(1, 3), 0, [230, 240, 250], r.f(0.2, 0.6) * m.geada);
    if (t.esp.doente) for (let i = 0; i < 10; i++) brilho(ctx, fx + r.g() * 0.6 * a, cy + r.g() * 0.5 * b, r.f(1, 2.4), [255, 255, 230], 0.25);
  }
  function cicatrizes(ctx, t, g, r) {
    const { a, b, fx, cy } = g;
    for (const c of t.marcas.cicatrizes) {
      const x = fx + c.x * a, y = cy + c.y * b, dx = Math.cos(c.ang) * c.len * a * 0.5, dy = Math.sin(c.ang) * c.len * a * 0.5;
      const pts = [[x - dx, y - dy], [x - dx * 0.3 + r.g() * 2, y - dy * 0.3 + r.g() * 2], [x + dx * 0.4 + r.g() * 2, y + dy * 0.4 + r.g() * 2], [x + dx, y + dy]];
      traco(ctx, pts.map(p => [p[0] + 1, p[1] + 1.2]), 3.2, sPele(t.pele), 0.5);
      traco(ctx, pts, 2.2, mix(t.pele, [236, 200, 190], 0.5), 0.85);
      traco(ctx, pts, 0.8, [150, 80, 74], 0.5);
      if (r.sim(0.2)) for (let k = 1; k < 4; k++) { const u = k / 4, px = lerp(x - dx, x + dx, u), py = lerp(y - dy, y + dy, u); traco(ctx, [[px - dy * 0.12, py + dx * 0.12], [px + dy * 0.12, py - dx * 0.12]], 1, [140, 90, 80], 0.5); }
    }
  }
  function especiaisRosto(ctx, t, g, r) {
    const { a, b, fx, cx, cy, olhoY, queixoY } = g, E = t.esp;
    if (E.vidro) {
      const s = r.sim(0.5) ? 1 : -1;
      const pts = [[fx, cy - b * 1.1], [fx + s * 0.08 * a, olhoY], [fx - s * 0.04 * a, queixoY + 10], [cx + s * a * 1.4, queixoY + 10], [cx + s * a * 1.4, cy - b * 1.1]];
      const f = poli(pts);
      ctx.save(); ctx.clip(f.p);
      ctx.fillStyle = rgba([150, 190, 196], 0.45); ctx.fill(f.p);
      for (let i = 0; i < 14; i++) { const x0 = fx + s * r.f(0, a), y0 = r.f(cy - b, queixoY); traco(ctx, [[x0, y0], [x0 + r.f(-30, 30), y0 + r.f(-30, 30)]], 1, [230, 250, 255], r.f(0.2, 0.6)); }
      suave(ctx, fx + s * 0.4 * a, olhoY - 0.2 * b, 0.2 * a, 0.35 * b, 0.4, [255, 255, 255], 0.35);
      ctx.restore();
      traco(ctx, [[fx, cy - b], [fx + s * 0.08 * a, olhoY], [fx - s * 0.04 * a, queixoY]], 1.4, [230, 240, 240], 0.6);
    }
    if (E.coral) for (let i = 0; i < 26; i++) {
      const x = fx + r.pick([-1, 1]) * r.f(0.45, 0.95) * a, y = cy + r.f(-0.7, 0.8) * b, s = r.f(2, 5);
      const f = elip(x, y, s, s * r.f(0.7, 1.2), r.f(0, 3)); volume(ctx, f, r.pick([[210, 130, 110], [226, 210, 196], [190, 100, 90]]), { d: 1.5, si: 0.6, li: 0.5, borda: 0 });
    }
    if (E.brasa) {
      ctx.fillStyle = rgba([30, 20, 18], 0.55); ctx.fill(g.cab.p);
      for (let i = 0; i < 16; i++) { const x0 = cx + r.f(-a, a), y0 = cy + r.f(-b, b); const pts = [[x0, y0]]; for (let k = 0; k < 3; k++) pts.push([pts[k][0] + r.f(-14, 14), pts[k][1] + r.f(-10, 14)]); traco(ctx, pts, 2.2, [255, 140, 40], 0.75, 0.4); }
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) suave(ctx, cx + r.f(-a, a), cy + r.f(-b, b), r.f(10, 24), r.f(8, 20), 0, [200, 80, 20], 0.25); ctx.restore();
    }
    if (E.casca) {
      const s = 1;
      for (let i = 0; i < 18; i++) { const y = cy + r.f(-0.9, 1) * b, x = cx + s * r.f(0.5, 1) * a; traco(ctx, [[x, y], [x + r.f(-4, 4), y + r.f(10, 24)], [x + r.f(-6, 6), y + r.f(26, 40)]], r.f(1, 2.4), [70, 50, 30], 0.6); }
      for (let i = 0; i < 6; i++) brilho(ctx, cx + r.f(-0.8, 0.8) * a, cy + r.f(-0.8, 0.8) * b, r.f(1, 3), [220, 230, 120], 0.4);
    }
    if (E.afogado) for (let i = 0; i < 7; i++) { const x = cx + r.f(-0.8, 0.8) * a; traco(ctx, [[x, cy - b], [x + r.f(-6, 6), cy], [x + r.f(-10, 10), queixoY]], r.f(1.5, 3), mul(t.corCabelo, 0.8), 0.6); }
  }
  /* rosto de prata lisa (o Imperador Sem Rosto) */
  function rostoEspelho(ctx, t, g, r) {
    const f = g.cab, { a, b, cx, cy } = g;
    volume(ctx, f, [150, 154, 160], { d: 16, si: 0.92, li: 0.85, esc: [16, 16, 20], luz: [250, 250, 255] });
    ctx.save(); ctx.clip(f.p);
    suave(ctx, cx - 0.4 * a, cy - 0.35 * b, 0.35 * a, 0.5 * b, -0.3, [255, 255, 255], 0.75, 0.3);
    suave(ctx, cx + 0.3 * a, cy + 0.2 * b, 0.5 * a, 0.35 * b, 0.2, [20, 20, 30], 0.55);
    traco(ctx, [[cx - a, cy + 0.1 * b], [cx, cy + 0.02 * b], [cx + a, cy + 0.16 * b]], 3, [40, 36, 30], 0.35);
    suave(ctx, cx + 0.1 * a, cy + 0.45 * b, 0.25 * a, 0.12 * b, 0, [200, 120, 60], 0.25);
    ctx.restore();
  }
  /* cabeça de draconato: focinho, escamas, chifres para trás */
  function cabecaDraconato(ctx, t, g, r) {
    const { a, b, cx, cy, olhoY, queixoY } = g;
    /* de três quartos, olhando para a luz: crânio com focinho longo, chifres para trás, crista de espinhos */
    const c = t.pele, osso = mix(c, [226, 214, 190], 0.55), x0 = cx + 0.15 * a, y0 = cy + 0.05 * b;
    const P = (u, v) => [x0 + u * a, y0 + v * b];
    const chifre = (js, k) => { const f = tubo(js.map(([u, v, w]) => [...P(u, v), w])); volume(ctx, f, mul(osso, k), { d: 4, si: 0.85, li: 0.5 }); for (let i = 1; i < js.length - 1; i++) { const q = P(js[i][0], js[i][1]); traco(ctx, [[q[0] - js[i][2], q[1] + 1], [q[0] + js[i][2], q[1] - 1]], 0.8, [20, 14, 12], 0.5); } };
    chifre([[0.55, -0.55, 7], [0.95, -0.72, 5.5], [1.3, -0.82, 3.5], [1.55, -0.8, 0.8]], 0.6);
    chifre([[0.3, -0.78, 8], [0.75, -1.05, 6], [1.15, -1.28, 3.5], [1.4, -1.35, 0.8]], 1);
    for (let i = 0; i < 6; i++) { const v = -0.35 + i * 0.16, q = P(0.74 - i * 0.02, v); const f = forma([[q[0] - 3, q[1] - 5], [q[0] + 16 - i, q[1] + 2], [q[0] - 3, q[1] + 7]], 0.4); volume(ctx, f, mul(osso, 0.7), { d: 2, si: 0.8, borda: 0 }); }
    const queixo = forma([P(-1.05, 0.33), P(-0.3, 0.4), P(0.42, 0.33), P(0.58, 0.58), P(0.1, 0.8), P(-0.5, 0.66), P(-1.0, 0.47)]);
    volume(ctx, queixo, mul(c, 0.85), { d: 10, si: 0.9, li: 0.3 });
    const cab = forma([P(0.78, -0.18), P(0.55, -0.74), P(0.02, -0.94), P(-0.38, -0.7), P(-0.56, -0.48), P(-1.0, -0.2), P(-1.3, 0.04), P(-1.33, 0.22), P(-1.16, 0.32), P(-0.3, 0.37), P(0.38, 0.3)]);
    volume(ctx, cab, c, { d: 16, si: 0.9, li: 0.5 });
    ctx.save(); ctx.clip(cab.p);
    ctx.strokeStyle = rgba(mul(c, 0.4), 0.55); ctx.lineWidth = 0.9;
    for (let y = cy - b; y < cy + b * 0.5; y += 6) for (let x = cx - 1.3 * a; x < cx + a; x += 7) { ctx.beginPath(); ctx.arc(x + ((Math.round(y / 6)) % 2) * 3.5, y, 3.4, 0.15, PI - 0.15); ctx.stroke(); }
    for (let i = 0; i < 5; i++) { const q = P(-1.1 + i * 0.22, -0.12 - i * 0.12); const f = elip(q[0], q[1], 7, 4, -0.5); volume(ctx, f, mix(c, osso, 0.3), { d: 2, si: 0.6, li: 0.5, borda: 0 }); }
    suaveForma(ctx, [P(-0.2, -1.2), P(0.1, -0.6), P(-0.1, -0.2), P(-0.45, 0.1), P(-0.2, 0.5), P(1.2, 0.6), P(1.2, -1.2)], sombraDe(c), 0.6, 10);
    const ol = P(-0.45, -0.36);
    suave(ctx, ol[0], ol[1] - 4, a * 0.22, a * 0.12, -0.3, [10, 6, 6], 0.6);
    ctx.restore();
    ctx.fillStyle = rgba(t.corOlhos); ctx.beginPath(); ctx.ellipse(ol[0], ol[1], a * 0.12, a * 0.06, -0.25, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(10,6,6,0.95)'; ctx.beginPath(); ctx.ellipse(ol[0] - 1, ol[1], a * 0.022, a * 0.055, 0, 0, TAU); ctx.fill();
    brilho(ctx, ol[0] - a * 0.05, ol[1] - a * 0.025, 1.8, [255, 250, 220], 0.8);
    traco(ctx, [P(-0.65, -0.48), P(-0.42, -0.52), P(-0.2, -0.46)], 3, mul(c, 0.35), 0.8);
    const na = P(-1.18, 0.06); ctx.fillStyle = 'rgba(14,6,6,0.9)'; ctx.beginPath(); ctx.ellipse(na[0], na[1], 3.4, 2, -0.4, 0, TAU); ctx.fill();
    traco(ctx, [P(-1.2, 0.3), P(-0.7, 0.36), P(-0.1, 0.36), P(0.3, 0.3)], 2.2, [18, 8, 6], 0.85);
    for (let i = 0; i < 6; i++) { const q = P(-1.1 + i * 0.16, 0.32 + i * 0.008); const f = forma([[q[0] - 2.2, q[1] - 1], [q[0], q[1] + 5], [q[0] + 2.2, q[1] - 1]], 0.3); volume(ctx, f, [224, 214, 190], { d: 1, si: 0.4, borda: 0 }); }
  }

  /* ---------- barba ---------- */
  function barba(ctx, t, g, r) {
    const tipo = t.barba; if (!tipo || tipo === 'nada') return;
    const { a, b, fx, cx, bocaY, narizY, queixoY, olhoY } = g, c = t.corCabelo, M = t.rosto.boca, mw = M.larg * a;
    const jaw = [...g.E.slice(3).reverse().slice(0, 0)];
    const lE = g.E.slice(3), lD = g.D.slice(3);
    const queixoBase = [cx + t.yaw * a * 0.25, queixoY];
    if (tipo === 'por_fazer' || tipo === 'costeletas') {
      const reg = forma([...lE.slice(0, 1).map(p => [p[0] + 2, p[1] - 6]), ...lE.slice(1), queixoBase, ...lD.slice(1).reverse(), [lD[0][0] - 2, lD[0][1] - 6], [fx + mw * 1.3, bocaY - 0.04 * b], [fx + mw * 0.8, narizY + 0.06 * b], [fx - mw * 0.8, narizY + 0.06 * b], [fx - mw * 1.3, bocaY - 0.04 * b]]);
      ctx.save(); ctx.clip(g.cab.p);
      if (tipo === 'costeletas') { for (const s of [-1, 1]) suave(ctx, cx + s * a * 0.88, olhoY + 0.25 * b, 0.12 * a, 0.3 * b, 0, mul(c, 0.6), 0.6); ctx.restore(); return; }
      texturaEm(ctx, reg, 'grao', 'multiply', 0.55, 3, 5, 0.5);
      ctx.globalAlpha = 1; ctx.save(); ctx.clip(reg.p); ctx.fillStyle = rgba(mix(c, [60, 70, 90], 0.3), 0.22); ctx.fill(reg.p); ctx.restore();
      ctx.restore();
      return;
    }
    const comp = { curta: 0.18, cheia: 0.32, longa: 0.75, trancada: 0.9, bigode: 0, cavanhaque: 0.2 }[tipo] * b;
    if (tipo !== 'bigode') {
      let pts;
      if (tipo === 'cavanhaque') pts = [[fx - mw * 1.05, bocaY + 0.02 * b], [fx - mw * 0.7, bocaY + 0.25 * b], [fx, queixoY + comp], [fx + mw * 0.7, bocaY + 0.25 * b], [fx + mw * 1.05, bocaY + 0.02 * b], [fx, bocaY + 0.1 * b]];
      else {
        const lado = s => { const L = s < 0 ? lE : lD; return L.map((p, i) => [p[0] + s * (2 + i * 0.6), p[1] + i * comp * 0.12]); };
        const E = lado(-1), D = lado(1);
        const fundo = [[cx + a * 0.36, queixoY + comp * 0.8], [fx, queixoY + comp], [cx - a * 0.36, queixoY + comp * 0.8]];
        const dentro = [[fx + mw * 1.25, bocaY - 0.02 * b], [fx + mw * 0.6, bocaY + 0.12 * b], [fx, bocaY + 0.14 * b], [fx - mw * 0.6, bocaY + 0.12 * b], [fx - mw * 1.25, bocaY - 0.02 * b]];
        pts = [[E[0][0] + 6, E[0][1] - 0.1 * b], ...E, ...fundo, ...D.slice().reverse(), [D[0][0] - 6, D[0][1] - 0.1 * b], ...dentro];
        if (comp > 0.3 * b) pts = serrilha(pts, 3, r, 2);
      }
      const f = forma(pts, 0.8);
      pintarPelos(ctx, f, c, r, { dir: PI / 2, n: 160, comp: 6 + comp * 0.1, ondula: tipo === 'longa' ? 3 : 1.2 });
      if (tipo === 'trancada') for (const s of [-0.35, 0.35]) trança(ctx, fx + s * a, queixoY + comp * 0.4, fx + s * a * 0.8, queixoY + comp * 1.2, 7, c);
    }
    if (tipo !== 'cavanhaque' || true) {
      const bg = forma([[fx - mw * 1.25, bocaY + 0.04 * b], [fx - mw * 0.9, narizY + 0.06 * b], [fx, narizY + 0.05 * b], [fx + mw * 0.9, narizY + 0.06 * b], [fx + mw * 1.25, bocaY + 0.04 * b], [fx + mw * 0.5, bocaY - 0.02 * b], [fx, bocaY - 0.04 * b], [fx - mw * 0.5, bocaY - 0.02 * b]], 0.8);
      pintarPelos(ctx, bg, c, r, { dir: PI / 2, n: 60, comp: 5, ondula: 0.8, abre: 1 });
    }
    traco(ctx, [[fx - mw * 0.7, bocaY + 0.03 * b], [fx, bocaY + 0.05 * b], [fx + mw * 0.7, bocaY + 0.03 * b]], 2, [30, 14, 12], 0.7);
  }
  function trança(ctx, x0, y0, x1, y1, w, c) {
    const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(4, Math.round(len / (w * 0.95)));
    const esc = mul(c, 0.35), luz = mix(c, [255, 240, 214], 0.4);
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1), x = lerp(x0, x1, u), y = lerp(y0, y1, u), s = i % 2 ? 1 : -1, ww = w * (1 - u * 0.35);
      const ang = Math.atan2(y1 - y0, x1 - x0) + s * 0.55;
      const f = elip(x + s * ww * 0.25, y, ww * 0.95, ww * 0.55, ang);
      volume(ctx, f, c, { d: 3, si: 0.85, li: 0.35, esc, luz, borda: 0.5 });
      traco(ctx, [[x - ww * 0.5, y - s * 1], [x + ww * 0.5, y + s * 1]], 0.7, esc, 0.5);
    }
    const f = elip(x1, y1 + w * 0.4, w * 0.35, w * 0.25); volume(ctx, f, [90, 60, 40], { d: 1, si: 0.6, borda: 0 });
  }
  /* fios soltos que quebram a silhueta do cabelo */
  function fiosBorda(ctx, pts, c, r, n, cx, cy) {
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const k = r.i(0, pts.length - 2), u = r(), p = [lerp(pts[k][0], pts[k + 1][0], u), lerp(pts[k][1], pts[k + 1][1], u)];
      const dx = p[0] - cx, dy = p[1] - cy, d = Math.hypot(dx, dy) || 1, l = r.f(3, 9);
      const lado = p[0] < cx;
      ctx.strokeStyle = rgba(lado && dy < 0 ? mix(c, [255, 240, 214], 0.3) : mul(c, 0.6), r.f(0.25, 0.6)); ctx.lineWidth = r.f(0.5, 1.1);
      ctx.beginPath(); ctx.moveTo(p[0] - dx / d * 3, p[1] - dy / d * 3); ctx.quadraticCurveTo(p[0] + dx / d * l * 0.5 + r.g() * 3, p[1] + dy / d * l * 0.5, p[0] + dx / d * l + r.g() * 4, p[1] + dy / d * l + 2); ctx.stroke();
    }
    ctx.restore();
  }
  /* pintura de cabelo e pelos: base, luz, sombra e fios */
  function pintarPelos(ctx, f, c, r, o) {
    volume(ctx, f, c, { d: o.d || 10, si: 0.85, li: 0.4, esc: mix(mul(c, 0.25), [10, 8, 10], 0.5), luz: mix(c, [255, 240, 210], 0.45) });
    const [x0, y0, x1, y1] = f.bb, n = Math.round((o.n || 100) * (0.45 + 0.55 * S));
    ctx.save(); ctx.clip(f.p); ctx.lineCap = 'round';
    const esc = mul(c, 0.42), luz = mix(c, [255, 240, 214], 0.5);
    for (let i = 0; i < n; i++) {
      let x, y, ang, l;
      if (o.de) { const p = o.de(r); x = p[0]; y = p[1]; ang = p[2]; l = p[3]; }
      else { x = r.f(x0, x1); y = r.f(y0, y1); ang = (o.dir || PI / 2) + r.g() * 0.35 + (o.abre ? (x - (x0 + x1) / 2) / (x1 - x0) * 1.2 : 0); l = (o.comp || 8) * r.f(0.6, 1.4); }
      const lado = (x - x0) / (x1 - x0);
      const claro = lado < 0.5 ? r.sim(0.6 - lado * 0.6) : r.sim(0.08);
      ctx.strokeStyle = rgba(claro ? luz : esc, r.f(0.22, 0.55)); ctx.lineWidth = r.f(0.6, 1.6);
      const cu = (o.ondula || 1) * r.g() * 2;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(ang) * l * 0.5 + cu, y + Math.sin(ang) * l * 0.5 - cu, x + Math.cos(ang) * l, y + Math.sin(ang) * l); ctx.stroke();
    }
    ctx.restore();
  }

  /* ---------- cabelo ---------- */
  function cabeloTras(ctx, t, g, r) {
    const { a, b, cx, cy, ny, olhoY } = g, C = t.cabelo, c = mul(t.corCabelo, 0.78);
    const L = { longo: 90, ombro: 24, trancas: 0, coque: -1, cacheado: 30 }[C.estilo];
    if (L === undefined) return;
    if (C.estilo === 'coque') {
      const f = elip(cx + a * 0.3 * (C.parte >= 0 ? 1 : -1), cy - b * 0.95, a * 0.36, a * 0.32);
      pintarPelos(ctx, f, c, r, { n: 60, comp: 7, ondula: 2, de: rr => { const ang = rr.f(0, TAU); return [f.pts[0][0] + Math.cos(ang) * a * 0.1, f.pts[0][1] + Math.sin(ang) * a * 0.1, ang + 1.4, a * 0.3]; } });
      return;
    }
    if (C.estilo === 'trancas') return;
    const v = 1 + C.vol * 0.12, rx_ = a * 1.06 * v;
    let pts = [[cx - rx_ * 0.9, cy - b * 0.62], [cx - rx_, cy - b * 0.1], [cx - rx_ * 1.06, olhoY + b * 0.5], [cx - a * 1.28, ny + L * 0.6], [cx - a * 1.22, ny + L], [cx - a * 0.55, ny + L + 8], [cx + a * 0.55, ny + L + 8], [cx + a * 1.22, ny + L], [cx + a * 1.28, ny + L * 0.6], [cx + rx_ * 1.06, olhoY + b * 0.5], [cx + rx_, cy - b * 0.1], [cx + rx_ * 0.9, cy - b * 0.62], [cx, cy - b * 1.04 * v]];
    if (C.estilo === 'cacheado' || C.desgrenhado > 0.5) pts = serrilha(pts, C.estilo === 'cacheado' ? 7 : 4, r, 2);
    const f = forma(pts);
    pintarPelos(ctx, f, c, r, { n: 170, comp: 22, ondula: C.estilo === 'cacheado' ? 4 : 1.5, de: rr => { const x = rr.f(cx - a * 1.3, cx + a * 1.3); return [x, rr.f(cy - b, ny), PI / 2 + (x - cx) / a * 0.12 + rr.g() * 0.15, rr.f(20, 50)]; } });
    ctx.save(); ctx.clip(f.p); suave(ctx, cx + a * 0.6, cy + b * 0.3, a * 0.9, b * 1.1, 0, [10, 8, 8], 0.55); ctx.restore();
  }
  function cabeloFrente(ctx, t, g, r) {
    const { a, b, cx, cy, fx, olhoY, sobY, testaY, queixoY } = g, C = t.cabelo, c = t.corCabelo;
    const est = C.estilo;
    if (t.cab.elmo === 'coifa' || t.cab.elmo === 'nasal') return;
    const v = 1 + C.vol * 0.14;
    const rx_ = a * 1.03 * v, ry = b * 0.96 * (1 + C.vol * 0.06), oyc = cy - b * 0.06;
    const arco = (de, ate, n, rr) => { const o = []; for (let i = 0; i <= n; i++) { const ang = lerp(de, ate, i / n); o.push([cx + Math.cos(ang) * rx_ * (1 + (rr ? rr.g() * 0.03 : 0)), oyc + Math.sin(ang) * ry]); } return o; };
    if (est === 'careca' || est === 'tonsura') {
      if (est === 'careca' && t.anos < 45 && t.gen === 'm' && r.sim(0.4)) return;
      for (const s of [-1, 1]) {
        const f = forma([[cx + s * a * 0.84, sobY - 0.1 * b], [cx + s * a * 1.05, sobY - 0.3 * b], [cx + s * a * 1.08, olhoY + 0.02 * b], [cx + s * a * 0.95, olhoY + 0.1 * b]], 0.9);
        pintarPelos(ctx, f, c, r, { n: 30, comp: 6, dir: PI / 2 + s * 0.3 });
      }
      if (est === 'tonsura') { const f = forma([...arco(PI * 1.05, PI * 1.95, 10), [cx + a * 0.9, cy - b * 0.6], [cx, cy - b * 0.78], [cx - a * 0.9, cy - b * 0.6]]); pintarPelos(ctx, f, c, r, { n: 50, comp: 5 }); }
      ctx.save(); ctx.clip(g.cab.p); suave(ctx, cx - 0.3 * a, cy - 0.8 * b, 0.3 * a, 0.12 * b, -0.2, [255, 250, 240], 0.3); ctx.restore();
      return;
    }
    if (est === 'raspado') {
      const f = forma([...arco(PI * 0.98, PI * 2.02, 14), [cx + a * 0.95, sobY - 0.08 * b], [cx + a * 0.6, testaY + 0.05 * b], [fx, testaY], [cx - a * 0.6, testaY + 0.05 * b], [cx - a * 0.95, sobY - 0.08 * b]]);
      ctx.save(); ctx.clip(f.p); ctx.fillStyle = rgba(mix(c, t.pele, 0.45), 0.6); ctx.fill(f.p); texturaEm(ctx, f, 'grao', 'multiply', 0.5, 0, 0, 0.5); ctx.restore();
      return;
    }
    const lado = est === 'longo' || est === 'ombro' || est === 'cacheado' || est === 'trancas' ? queixoY - 0.15 * b : est === 'franja' ? olhoY - 0.05 * b : olhoY - 0.08 * b;
    const parte = fx + C.parte * a * 0.6;
    const rec = t.rosto.calvicie;
    let linha;
    if (est === 'franja') linha = [[cx + a * 0.98, olhoY - 0.1 * b], [cx + a * 0.7, sobY - 0.03 * b], [fx + a * 0.2, sobY + 0.01 * b], [fx - a * 0.3, sobY - 0.02 * b], [cx - a * 0.75, sobY - 0.04 * b], [cx - a * 0.98, olhoY - 0.1 * b]];
    else linha = [[cx + a * (lado > olhoY ? 0.86 : 0.97), lado], [cx + a * 0.95, olhoY - 0.14 * b], [cx + a * 0.66, testaY + 0.07 * b - rec * 0.22 * b], [parte + a * 0.12, testaY + 0.01 * b], [parte, testaY + 0.03 * b + (r.sim(0.3) ? 0.05 * b : 0)], [parte - a * 0.12, testaY + 0.01 * b], [cx - a * 0.66, testaY + 0.07 * b - rec * 0.22 * b], [cx - a * 0.95, olhoY - 0.14 * b], [cx - a * (lado > olhoY ? 0.86 : 0.97), lado]];
    let topo = [[cx - rx_ * 1.0, lado], [cx - rx_ * 1.04, olhoY - 0.2 * b], ...arco(PI * 1.05, PI * 1.95, 12, est === 'bagunca' || est === 'cacheado' ? r : null), [cx + rx_ * 1.04, olhoY - 0.2 * b], [cx + rx_ * 1.0, lado]];
    if (est === 'cacheado' || est === 'bagunca') topo = serrilha(topo, est === 'cacheado' ? 6 : 4, r, 2).slice(0, -1);
    const f = forma([...topo, ...linha]);
    const yt = cy - ry;
    /* sombra que o cabelo projeta na testa */
    ctx.save(); ctx.clip(g.cab.p);
    suaveForma(ctx, [...linha.map(p => [p[0] + 3, p[1] + 6]), [cx - a * 1.3, cy - b * 1.3], [cx + a * 1.3, cy - b * 1.3]], sPele(t.pele), 0.5, 7, 0.8);
    ctx.restore();
    pintarPelos(ctx, f, c, r, { n: 230, comp: 14, ondula: est === 'cacheado' ? 4 : est === 'bagunca' ? 3 : 1.2, de: rr => {
      const u = rr(), x0 = parte + rr.g() * a * 0.12, y0 = yt + rr.f(2, 12);
      const lx = lerp(cx - a * 1.05, cx + a * 1.05, u), ly = rr.f(testaY - 0.02 * b, lado);
      const ang = Math.atan2(ly - y0, lx - x0) + rr.g() * 0.15, l = Math.hypot(lx - x0, ly - y0) * rr.f(0.35, 0.9);
      const sx = lerp(x0, lx, rr.f(0, 0.55)), sy = lerp(y0, ly, rr.f(0, 0.4));
      return est === 'preso' ? [sx, sy, Math.atan2(y0 - ly, x0 - lx) + rr.g() * 0.2, l * 0.5] : [sx, sy, ang, l];
    } });
    ctx.save(); ctx.clip(f.p); traco(ctx, arco(PI * 1.15, PI * 1.5, 6).map(p => [p[0] + 6, p[1] + 8]), 6, mix(c, [255, 240, 210], 0.5), 0.18); ctx.restore();
    fiosBorda(ctx, topo, c, r, Math.round(26 + 30 * C.desgrenhado), cx, cy);
    if (est === 'trancas') for (const s of [-1, 1]) trança(ctx, cx + s * a * 0.95, queixoY - 0.15 * b, cx + s * a * 1.12, g.ny + 70, 11, c);
  }
  function chifres(ctx, t, g, r) {
    const { a, b, cx, cy } = g, c = r.pick([[60, 46, 40], [110, 90, 70], [40, 34, 34], [150, 130, 110]]), tipo = r.pick(['carneiro', 'para_tras', 'retos']);
    for (const s of [-1, 1]) {
      const x0 = cx + s * a * 0.45, y0 = cy - b * 0.72;
      let js;
      if (tipo === 'carneiro') js = [[x0, y0, 7], [x0 + s * a * 0.4, y0 - b * 0.25, 6], [x0 + s * a * 0.75, y0 - b * 0.05, 5], [x0 + s * a * 0.7, y0 + b * 0.25, 3], [x0 + s * a * 0.5, y0 + b * 0.3, 1]];
      else if (tipo === 'para_tras') js = [[x0, y0, 6.5], [x0 + s * a * 0.2, y0 - b * 0.35, 5], [x0 + s * a * 0.55, y0 - b * 0.55, 3], [x0 + s * a * 0.9, y0 - b * 0.6, 0.8]];
      else js = [[x0, y0, 6], [x0 + s * a * 0.1, y0 - b * 0.3, 4.5], [x0 + s * a * 0.15, y0 - b * 0.62, 0.8]];
      const f = tubo(js);
      volume(ctx, f, s > 0 ? mul(c, 0.6) : c, { d: 4, si: 0.85, li: 0.5 });
      for (let i = 1; i < js.length - 1; i++) traco(ctx, [[js[i][0] - js[i][2], js[i][1]], [js[i][0] + js[i][2], js[i][1] - 1]], 0.8, [20, 14, 12], 0.5);
    }
  }
  function galhos(ctx, t, g, r) {
    const { a, b, cx, cy } = g, c = [76, 58, 38];
    const ramo = (x, y, ang, len, w, n) => {
      const x1 = x + Math.cos(ang) * len, y1 = y + Math.sin(ang) * len;
      const f = tubo([[x, y, w], [lerp(x, x1, 0.5) + r.g() * 4, lerp(y, y1, 0.5), w * 0.8], [x1, y1, Math.max(0.6, w * 0.5)]]);
      volume(ctx, f, c, { d: 3, si: 0.85, li: 0.35 });
      if (n > 0) { ramo(x1, y1, ang - r.f(0.3, 0.7), len * 0.7, w * 0.6, n - 1); ramo(x1, y1, ang + r.f(0.3, 0.7), len * 0.65, w * 0.55, n - 1); }
      else if (r.sim(0.7)) folha(ctx, x1, y1, r.f(8, 14), ang, r.pick([[96, 124, 60], [140, 140, 60], [80, 104, 50]]));
    };
    for (const s of [-1, 1]) ramo(cx + s * a * 0.4, cy - b * 0.7, -PI / 2 + s * 0.5, 42, 6, 3);
  }

  /* ---------- coberturas: capuz, hábito, elmo, chapéus, coroa ---------- */
  function capuzTras(ctx, t, g) {
    const { a, b, cx, cy, ny } = g;
    const c = t.cab.habito ? [30, 28, 30] : mul(t.roupa.cor, 0.85);
    const hb = t.cab.habito ? 1.12 : 1;
    const f = forma([[cx - a * 1.75 * hb, ny + 30 * hb + (hb > 1 ? 50 : 0)], [cx - a * 1.5 * hb, cy], [cx - a * 1.2, cy - b * 1.02], [cx, cy - b * 1.3], [cx + a * 1.2, cy - b * 1.02], [cx + a * 1.5 * hb, cy], [cx + a * 1.75 * hb, ny + 30 * hb + (hb > 1 ? 50 : 0)]]);
    volume(ctx, f, mul(c, 0.7), { d: 16, si: 0.9, li: 0.2 });
  }
  function veuTras(ctx, t, g) {
    const { a, b, cx, cy, ny } = g, c = t.esp.luto ? [24, 22, 24] : mul(t.roupa.cor2 || t.roupa.cor, 0.9);
    const f = forma([[cx - a * 1.8, ny + 90], [cx - a * 1.45, cy], [cx - a * 1.1, cy - b * 1.05], [cx, cy - b * 1.26], [cx + a * 1.1, cy - b * 1.05], [cx + a * 1.45, cy], [cx + a * 1.8, ny + 90]]);
    volume(ctx, f, mul(c, 0.75), { d: 14, si: 0.9, li: 0.2 });
  }
  function cobertura(ctx, t, g, r) {
    const C = t.cab, { a, b, cx, cy, fx, ny, olhoY, sobY, queixoY, testaY } = g;
    if (C.habito) {
      sombraRostoTopo(ctx, t, g, 0.45);
      const ext = [[cx - a * 1.08, ny + 20], [cx - a * 1.12, olhoY], [cx - a * 1.04, cy - b * 0.72], [cx, cy - b * 1.04], [cx + a * 1.04, cy - b * 0.72], [cx + a * 1.12, olhoY], [cx + a * 1.08, ny + 20], [cx, ny + 34]];
      const int = [[cx - a * 0.7, queixoY - 0.08 * b], [cx - a * 0.88, olhoY], [cx - a * 0.72, testaY + 0.06 * b], [cx, testaY - 0.03 * b], [cx + a * 0.72, testaY + 0.06 * b], [cx + a * 0.88, olhoY], [cx + a * 0.7, queixoY - 0.08 * b], [cx, queixoY + 0.12 * b]];
      const touca = anel(ext, int);
      volume(ctx, touca, [208, 200, 182], { d: 10, si: 0.85, li: 0.35 });
      const frente = forma([[cx - a * 1.4, ny + 40], [cx - a * 1.28, olhoY + 0.2 * b], [cx - a * 1.14, cy - b * 0.78], [cx, cy - b * 1.16], [cx + a * 1.14, cy - b * 0.78], [cx + a * 1.28, olhoY + 0.2 * b], [cx + a * 1.4, ny + 40], [cx + a * 1.12, ny + 24], [cx + a * 1.1, olhoY], [cx + a * 0.96, cy - b * 0.72], [cx, cy - b * 0.92], [cx - a * 0.96, cy - b * 0.72], [cx - a * 1.1, olhoY], [cx - a * 1.12, ny + 24]]);
      volume(ctx, frente, [30, 28, 30], { d: 12, si: 0.9, li: 0.3 });
      return;
    }
    if (C.capuz) {
      sombraRostoTopo(ctx, t, g, 0.7);
      const c = mul(t.roupa.cor, 0.9);
      const f = forma([[cx - a * 1.72, ny + 36], [cx - a * 1.52, cy + b * 0.1], [cx - a * 1.25, cy - b * 0.95], [cx, cy - b * 1.32], [cx + a * 1.25, cy - b * 0.95], [cx + a * 1.52, cy + b * 0.1], [cx + a * 1.72, ny + 36], [cx + a * 0.9, ny + 18],
        [cx + a * 0.98, olhoY + 0.1 * b], [cx + a * 0.82, cy - b * 0.72], [cx, cy - b * 0.9], [cx - a * 0.82, cy - b * 0.72], [cx - a * 0.98, olhoY + 0.1 * b], [cx - a * 0.9, ny + 18]]);
      volume(ctx, f, c, { d: 14, si: 0.9, li: 0.32 });
      texturaEm(ctx, f, 'manchas', 'multiply', 0.4, r.f(0, 99), r.f(0, 99), 0.6);
      for (let i = 0; i < 4; i++) { const ang = PI * (1.15 + i * 0.2); traco(ctx, [[cx + Math.cos(ang) * a * 1.05, cy - 0.1 * b + Math.sin(ang) * b * 1.0], [cx + Math.cos(ang) * a * 1.35, cy - 0.1 * b + Math.sin(ang) * b * 1.2]], 2.4, sombraDe(c), 0.45); }
      if (C.coroa === 'prata') coroa(ctx, t, g, 'prata', r);
      return;
    }
    if (C.elmo) {
      const aco = [96, 98, 106];
      if (C.elmo === 'coifa' || C.elmo === 'nasal') {
        const coifa = forma([[cx - a * 1.3, ny + 34], [cx - a * 1.18, olhoY], [cx - a * 1.08, cy - b * 0.6], [cx, cy - b * 1.06], [cx + a * 1.08, cy - b * 0.6], [cx + a * 1.18, olhoY], [cx + a * 1.3, ny + 34], [cx + a * 0.7, ny + 10],
          [cx + a * 0.72, queixoY - 0.08 * b], [cx + a * 0.86, olhoY], [cx + a * 0.7, sobY - 0.12 * b], [cx, sobY - 0.2 * b], [cx - a * 0.7, sobY - 0.12 * b], [cx - a * 0.86, olhoY], [cx - a * 0.72, queixoY - 0.08 * b], [cx - a * 0.7, ny + 10]]);
        volume(ctx, coifa, [84, 86, 92], { d: 12, si: 0.9, li: 0.45 });
        ctx.save(); ctx.clip(coifa.p); malha(ctx, coifa, r); ctx.restore();
        sombraRostoTopo(ctx, t, g, 0.4);
      }
      if (C.elmo === 'nasal') {
        const f = forma([[cx - a * 1.1, sobY - 0.08 * b], [cx - a * 1.05, cy - b * 0.6], [cx - a * 0.5, cy - b * 1.12], [cx, cy - b * 1.3, 1], [cx + a * 0.5, cy - b * 1.12], [cx + a * 1.05, cy - b * 0.6], [cx + a * 1.1, sobY - 0.08 * b], [cx, sobY - 0.14 * b]]);
        metalPeca(ctx, f, aco);
        const n = forma([[fx - 0.07 * a, sobY - 0.1 * b, 1], [fx + 0.07 * a, sobY - 0.1 * b, 1], [fx + 0.06 * a, g.narizY - 0.08 * b, 1], [fx - 0.06 * a, g.narizY - 0.08 * b, 1]], 0.2);
        metalPeca(ctx, n, aco);
        traco(ctx, [[cx - a * 1.1, sobY - 0.1 * b], [cx, sobY - 0.17 * b], [cx + a * 1.1, sobY - 0.1 * b]], 3, [30, 30, 34], 0.7);
      } else if (C.elmo === 'chapeu_ferro') {
        sombraRostoTopo(ctx, t, g, 0.75, true);
        const abaPts = []; for (let i = 0; i < 20; i++) { const ang = i / 20 * TAU, c_ = Math.cos(ang), s_ = Math.sin(ang); abaPts.push([cx + c_ * a * 1.72, cy - b * 0.5 + s_ * b * 0.2 + c_ * c_ * b * 0.14]); }
        const aba = forma(abaPts);
        metalPeca(ctx, aba, mul(aco, 0.8));
        const dom = forma([[cx - a * 1.0, cy - b * 0.5], [cx - a * 0.92, cy - b * 0.98], [cx - a * 0.4, cy - b * 1.28], [cx, cy - b * 1.36, 1], [cx + a * 0.45, cy - b * 1.27], [cx + a * 0.92, cy - b * 0.98], [cx + a * 1.0, cy - b * 0.5]], 0.9);
        metalPeca(ctx, dom, aco);
        traco(ctx, [[cx - a * 0.05, cy - b * 1.34], [cx - a * 0.06, cy - b * 0.55]], 2.2, [235, 235, 238], 0.35);
        traco(ctx, [[cx + a * 0.02, cy - b * 1.34], [cx + a * 0.03, cy - b * 0.55]], 1.6, [10, 10, 12], 0.5);
        for (let i = 0; i < 7; i++) { const u = i / 6, x = lerp(cx - a * 0.92, cx + a * 0.92, u); ctx.fillStyle = 'rgba(225,222,215,0.55)'; ctx.beginPath(); ctx.arc(x, cy - b * 0.56 + Math.sin(u * PI) * 3, 1.5, 0, TAU); ctx.fill(); }
        traco(ctx, [[cx - a * 1.58, cy - b * 0.5], [cx, cy - b * 0.37], [cx + a * 1.58, cy - b * 0.5]], 2, [16, 16, 20], 0.6);
      }
      return;
    }
    const ch = C.chapeu;
    if (ch === 'aba' || ch === 'palha' || ch === 'tricornio') {
      sombraRostoTopo(ctx, t, g, ch === 'palha' ? 0.55 : 0.75, true);
      const c = ch === 'palha' ? [170, 144, 86] : ch === 'tricornio' ? [34, 32, 34] : r.pick([[50, 42, 36], [36, 32, 30], [70, 58, 44]]);
      const yb = cy - b * 0.55;
      const copa = ch === 'aba' ? forma([[cx - a * 0.92, yb + 4], [cx - a * 0.84, cy - b * 1.3], [cx - a * 0.74, cy - b * 1.5, 1], [cx + a * 0.1, cy - b * 1.56], [cx + a * 0.78, cy - b * 1.47, 1], [cx + a * 0.86, cy - b * 1.28], [cx + a * 0.94, yb + 4]], 0.7)
        : forma([[cx - a * 0.92, yb + 4], [cx - a * 0.86, cy - b * 1.15], [cx - a * 0.3, cy - b * 1.34], [cx + a * 0.4, cy - b * 1.3], [cx + a * 0.88, cy - b * 1.12], [cx + a * 0.94, yb + 4]]);
      volume(ctx, copa, c, { d: 10, si: 0.88, li: 0.35 });
      let abaPts;
      if (ch === 'tricornio') abaPts = [[cx - a * 1.7, yb - 12], [cx - a * 1.2, yb + 10], [cx, yb + 22], [cx + a * 1.2, yb + 10], [cx + a * 1.7, yb - 12], [cx + a * 1.1, yb - 4], [cx, yb + 4], [cx - a * 1.1, yb - 4]];
      else { abaPts = []; for (let i = 0; i < 18; i++) { const ang = i / 18 * TAU; abaPts.push([cx + Math.cos(ang) * a * (ch === 'palha' ? 1.85 : 2.0), yb + Math.sin(ang) * b * 0.2 + (Math.sin(ang) > 0 ? 4 : 0) + Math.abs(Math.cos(ang)) * (ch === 'aba' ? 7 : 0)]); } if (ch === 'palha') abaPts = serrilha(abaPts, 2, r, 2); }
      const aba = forma(abaPts);
      volume(ctx, aba, mul(c, 0.9), { d: 8, si: 0.85, li: 0.35 });
      if (ch === 'palha') { ctx.save(); ctx.clip(aba.p); for (let i = 0; i < 40; i++) { const ang = r.f(0, TAU); traco(ctx, [[cx + Math.cos(ang) * a * 0.9, yb + Math.sin(ang) * b * 0.1], [cx + Math.cos(ang) * a * 1.9, yb + Math.sin(ang) * b * 0.22]], 0.8, [90, 70, 40], 0.4); } ctx.restore(); }
      else traco(ctx, [[cx - a * 0.92, yb - 2], [cx, yb + 4], [cx + a * 0.94, yb - 2]], 5, mul(c, 0.5), 0.8);
      if (ch === 'tricornio') traco(ctx, [[cx - a * 1.6, yb - 12], [cx, yb + 20], [cx + a * 1.6, yb - 12]], 2, [150, 120, 70], 0.7);
      return;
    }
    if (ch === 'gorro' || ch === 'gorro_pele' || ch === 'barrete' || ch === 'touca' || ch === 'touca_couro') {
      const c = ch === 'gorro_pele' ? [120, 100, 80] : ch === 'touca' ? [214, 206, 190] : ch === 'touca_couro' ? [80, 60, 42] : ch === 'barrete' ? r.pick([[60, 50, 70], [90, 40, 34], [40, 40, 44]]) : r.pick([[96, 40, 34], [60, 66, 70], [110, 100, 80], [50, 46, 44]]);
      const yb = ch === 'touca' ? cy - b * 0.6 : testaY + 0.1 * b;
      let pts = [[cx - a * 1.08, yb + 6], [cx - a * 1.04, cy - b * 0.8], [cx - a * 0.5, cy - b * 1.18], [cx + a * 0.1, cy - b * (ch === 'gorro' ? 1.32 : 1.16)], [cx + a * 0.7, cy - b * 1.08], [cx + a * 1.08, cy - b * 0.7], [cx + a * 1.1, yb + 6], [cx, yb + 12]];
      if (ch === 'gorro_pele') pts = serrilha(pts, 4, r, 3);
      const f = forma(pts);
      volume(ctx, f, c, { d: 10, si: 0.88, li: 0.35 });
      if (ch === 'gorro_pele') pelos(ctx, f, c, r, 160);
      else if (ch === 'gorro') { ctx.save(); ctx.clip(f.p); for (let x = cx - a * 1.1; x < cx + a * 1.1; x += 5) traco(ctx, [[x, yb + 12], [x + (x - cx) * 0.1, cy - b * 1.2]], 1, mul(c, 0.6), 0.35); ctx.restore(); traco(ctx, [[cx - a * 1.08, yb + 2], [cx, yb + 8], [cx + a * 1.1, yb + 2]], 7, mul(c, 0.85), 0.9); }
      return;
    }
    if (ch === 'lenco_cabeca' || ch === 'turbante' || ch === 'veu') {
      const c = ch === 'veu' ? (t.esp.luto ? [26, 24, 26] : mul(t.roupa.cor2 || t.roupa.cor, 0.9)) : r.pick([[150, 60, 40], [70, 80, 110], [170, 150, 110], [90, 104, 70], [120, 50, 70], [200, 190, 170]]);
      if (ch === 'turbante') {
        const f = forma([[cx - a * 1.12, sobY - 0.02 * b], [cx - a * 1.18, cy - b * 0.6], [cx - a * 0.7, cy - b * 1.2], [cx + a * 0.1, cy - b * 1.32], [cx + a * 0.8, cy - b * 1.16], [cx + a * 1.18, cy - b * 0.6], [cx + a * 1.12, sobY - 0.02 * b], [cx, sobY - 0.1 * b]]);
        volume(ctx, f, c, { d: 12, si: 0.88, li: 0.35 });
        ctx.save(); ctx.clip(f.p); for (let i = 0; i < 6; i++) { const y = sobY - i * 0.2 * b; traco(ctx, [[cx - a * 1.3, y + 10], [cx, y - 6 - i * 2], [cx + a * 1.3, y + 14]], 2.5, sombraDe(c), 0.5); } ctx.restore();
        sombraRostoTopo(ctx, t, g, 0.35);
        return;
      }
      const fecha = ch === 'veu' ? ny + 50 : queixoY + 8;
      const f = forma([[cx - a * 1.18, fecha], [cx - a * 1.22, olhoY], [cx - a * 1.1, cy - b * 0.72], [cx, cy - b * 1.12], [cx + a * 1.1, cy - b * 0.72], [cx + a * 1.22, olhoY], [cx + a * 1.18, fecha], [cx + a * 0.92, queixoY - 0.1 * b], [cx + a * 0.94, olhoY], [cx + a * 0.74, testaY + 0.12 * b], [cx, testaY - 0.02 * b], [cx - a * 0.74, testaY + 0.12 * b], [cx - a * 0.94, olhoY], [cx - a * 0.92, queixoY - 0.1 * b]]);
      volume(ctx, f, c, { d: 12, si: 0.88, li: 0.32 });
      texturaEm(ctx, f, 'manchas', 'multiply', 0.35, r.f(0, 99), r.f(0, 99), 0.5);
      if (ch === 'lenco_cabeca') { const n = forma([[cx + a * 0.6, queixoY + 6], [cx + a * 1.0, queixoY + 18], [cx + a * 0.85, queixoY + 40], [cx + a * 0.55, queixoY + 22]]); volume(ctx, n, c, { d: 5, si: 0.85 }); }
      sombraRostoTopo(ctx, t, g, 0.3);
      return;
    }
    if (C.coroa) coroa(ctx, t, g, C.coroa, r);
  }
  function sombraRostoTopo(ctx, t, g, k, aba) {
    const { a, b, cx, cy, olhoY, narizY } = g;
    ctx.save(); ctx.clip(g.cab.p);
    const gr = ctx.createLinearGradient(0, cy - b, 0, aba ? narizY : olhoY + 0.1 * b);
    gr.addColorStop(0, rgba([10, 6, 8], k)); gr.addColorStop(aba ? 0.55 : 0.6, rgba([10, 6, 8], k * 0.55)); gr.addColorStop(1, rgba([10, 6, 8], 0));
    ctx.fillStyle = gr; ctx.fillRect(cx - 2 * a, cy - 2 * b, 4 * a, 4 * b);
    ctx.restore();
  }
  function coroa(ctx, t, g, tipo, r) {
    const { a, b, cx, cy, testaY } = g;
    const y = Math.min(testaY + 0.04 * b, cy - b * 0.56), w = a * 1.02;
    const c = { ferro: [70, 70, 76], ouro: [196, 150, 70], prata: [190, 192, 198], coral: [200, 110, 96], diadema: [190, 170, 120] }[tipo] || PAL.latao;
    if (tipo === 'galhos') return;
    const n = tipo === 'diadema' ? 1 : tipo === 'coral' ? 9 : 7, pts = [[cx - w, y + 6]];
    for (let i = 0; i <= n * 2; i++) { const u = i / (n * 2), x = lerp(cx - w * 0.98, cx + w * 0.98, u); const alt = i % 2 ? (tipo === 'ferro' ? 30 : tipo === 'coral' ? r.f(14, 34) : 22) * (tipo === 'diadema' ? (i === n ? 0.8 : 0) : 1) : 0; pts.push([x, y - 8 - alt - Math.sin(u * PI) * 4, i % 2 ? 0 : 1]); }
    pts.push([cx + w, y + 6]); pts.push([cx, y + 12]);
    const f = forma(pts, tipo === 'coral' ? 0.9 : 0.3);
    if (tipo === 'coral') volume(ctx, f, c, { d: 5, si: 0.8, li: 0.45 }); else metalPeca(ctx, f, c);
    if (tipo === 'ouro' || tipo === 'diadema') for (let i = 0; i < 3; i++) brilho(ctx, cx + (i - 1) * w * 0.5, y - 2, 3, [255, 200, 120], 0.5);
  }
  function adornos(ctx, t, g, r) {
    const C = t.cab, { a, b, cx, fx, olhoY, narizY, queixoY, bocaY } = g;
    if (t.esp.semRosto || t.raca === 'draconato') return;
    if (C.oculos) for (const s of [-1, 1]) {
      const e = olhoGeo(t, g, s);
      ctx.strokeStyle = rgba([40, 30, 20], 0.9); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(e.ex, e.ey, e.ew * 0.68, 0, TAU); ctx.stroke();
      ctx.fillStyle = rgba([220, 230, 240], 0.12); ctx.fill();
      suave(ctx, e.ex - e.ew * 0.25, e.ey - e.ew * 0.3, e.ew * 0.25, e.ew * 0.14, -0.6, [255, 255, 255], 0.4);
      if (s < 0) traco(ctx, [[e.ex + e.ew * 0.68, e.ey - 2], [fx, e.ey - 5], [fx + (fx - e.ex) - e.ew * 0.68, e.ey - 2]], 1.6, [40, 30, 20], 0.9);
    }
    if (C.tapaOlho) {
      const e = olhoGeo(t, g, 1);
      traco(ctx, [[cx - a * 1.02, g.sobY - 0.25 * b], [e.ex, e.ey - 2], [cx + a * 1.04, olhoY + 0.12 * b]], 2, [20, 14, 10], 0.9);
      const f = elip(e.ex, e.ey + 1, e.ew * 0.62, e.ew * 0.48, 0.1);
      volume(ctx, f, [40, 30, 24], { d: 3, si: 0.8, li: 0.25 });
    }
    if (C.mascaraBoca) {
      const c = [120, 110, 96];
      const f = forma([[cx - a * 1.02, narizY - 0.12 * b], [fx, narizY - 0.18 * b], [cx + a * 1.02, narizY - 0.12 * b], [cx + a * 0.8, queixoY - 0.05 * b], [fx, queixoY + 0.06 * b], [cx - a * 0.8, queixoY - 0.05 * b]]);
      volume(ctx, f, c, { d: 8, si: 0.85, li: 0.3 });
      texturaEm(ctx, f, 'sujo', 'source-over', 0.6, 4, 4, 0.6);
    }
  }

  /* ---------- acabamento: veladura, pincelada, vinheta, grão e moldura única ---------- */
  function acabamentoBusto(ctx, t, g, r) {
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = rgba([250, 236, 214], 1); ctx.fillRect(0, 0, W, H); ctx.restore();
    cobrir(ctx, 'pincel', 'overlay', 0.24, r.f(0, 256), r.f(0, 256), S * 1.25);
    const v = ctx.createRadialGradient(150, 175, 70, 160, 210, 300);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(0.55, 'rgba(0,0,0,0.22)'); v.addColorStop(1, 'rgba(0,0,0,0.82)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    cobrir(ctx, 'grao', 'overlay', 0.12, r.f(0, 128), r.f(0, 128), 1);
    molduraBusto(ctx);
  }
  function molduraBusto(ctx) {
    ctx.save();
    ctx.strokeStyle = 'rgba(5,4,3,0.95)'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, W - 8, H - 8);
    ctx.strokeStyle = rgba(PAL.latao, 0.42); ctx.lineWidth = 1.2; ctx.strokeRect(9.5, 9.5, W - 19, H - 19);
    ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 1; ctx.strokeRect(11, 11, W - 22, H - 22);
    ctx.restore();
  }

  /* ===================================================================== */
  /* Prancha de bestiário: tinta e aguada sobre papel envelhecido escuro    */
  /* Todas as criaturas: corpo inteiro, luz do alto à esquerda, pés na mesma */
  /* linha de chão, moldura de filete duplo e cartela com o nome.           */
  /* ===================================================================== */
  const PAPEL_C = [116, 93, 66], PAPEL_E = [50, 38, 27];
  const CHAO = 314;
  let RP = null; // PRNG da prancha em curso (texturas e traços)
  let PERF = null; // medição por etapa (só para a página de teste)
  let FASE = 1; // fase do chefe em desenho (opc.fase); 1 = normal

  function papel(ctx, r) {
    const g = ctx.createRadialGradient(150, 165, 30, 160, 200, 290);
    g.addColorStop(0, rgba(PAPEL_C)); g.addColorStop(0.55, rgba(mix(PAPEL_C, PAPEL_E, 0.3))); g.addColorStop(1, rgba(PAPEL_E));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    cobrir(ctx, 'manchas', 'multiply', 0.42, r.f(0, 256), r.f(0, 256), S * 1.7);
    cobrir(ctx, 'manchas', 'screen', 0.1, r.f(0, 256), r.f(0, 256), S * 0.8);
    cobrir(ctx, 'fibras', 'overlay', 0.55, r.f(0, 256), r.f(0, 256), S);
    for (let i = 0; i < 3; i++) {
      const x = r.f(10, 310), y = r.f(10, 390), rr = r.f(16, 52);
      ctx.strokeStyle = rgba([44, 28, 14], r.f(0.06, 0.14)); ctx.lineWidth = r.f(1, 2.6); ctx.beginPath(); ctx.arc(x, y, rr, r.f(0, 3), r.f(4, 6.3)); ctx.stroke();
      suave(ctx, x, y, rr, rr * r.f(0.7, 1), 0, [64, 42, 22], 0.07);
    }
    for (let i = 0; i < 26; i++) suave(ctx, r.f(0, W), r.f(0, H), r.f(1, 3.5), r.f(1, 3.5), 0, [72, 44, 20], r.f(0.15, 0.4));
  }
  /* aguada colorida e motivo de fundo, só para chefes (mesma linguagem, mais poesia) */
  function atmosfera(ctx, P, r) {
    const A = P.atm || {}, c = A.cor || [120, 40, 30];
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    const g = ctx.createRadialGradient(160, 150, 20, 160, 170, 210);
    g.addColorStop(0, rgba(mix([255, 255, 255], c, 0.35))); g.addColorStop(1, rgba(mix([255, 255, 255], c, 0.85)));
    ctx.fillStyle = g; ctx.fillRect(18, 18, W - 36, 330);
    ctx.restore();
    if (A.halo) { ctx.save(); ctx.globalCompositeOperation = 'screen'; suave(ctx, A.halo[0], A.halo[1], A.halo[2], A.halo[2], 0, A.haloCor || [255, 220, 160], 0.4); ctx.restore(); }
    if (A.motivo && MOTIVOS[A.motivo]) MOTIVOS[A.motivo](ctx, P, r);
  }
  function canto(ctx, x, y, sx, sy, ouro) {
    const c = ouro || TINTA;
    ctx.save(); ctx.translate(x, y); ctx.scale(sx, sy);
    ctx.fillStyle = rgba(c, 0.9); ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(5, 0); ctx.lineTo(0, 5); ctx.lineTo(-5, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(c, 0.8); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(7, 0); ctx.bezierCurveTo(14, -1, 18, 5, 14, 9); ctx.bezierCurveTo(11, 12, 8, 8, 11, 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 7); ctx.bezierCurveTo(-1, 14, 5, 18, 9, 14); ctx.bezierCurveTo(12, 11, 8, 8, 6, 11); ctx.stroke();
    ctx.restore();
  }
  function moldura(ctx, nome, P) {
    const ouro = P.chefe ? PAL.latao : null;
    ctx.save();
    const v = ctx.createRadialGradient(160, 190, 150, 160, 200, 290);
    v.addColorStop(0, 'rgba(20,12,6,0)'); v.addColorStop(1, 'rgba(20,12,6,0.55)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(16,10,6,0.95)'; ctx.lineWidth = 7; ctx.strokeRect(3.5, 3.5, W - 7, H - 7);
    ctx.strokeStyle = rgba(TINTA, 0.85); ctx.lineWidth = 1.7; ctx.strokeRect(12, 12, W - 24, H - 24);
    ctx.lineWidth = 0.8; ctx.strokeRect(16.5, 16.5, W - 33, H - 33);
    if (ouro) { ctx.strokeStyle = rgba(ouro, 0.9); ctx.lineWidth = 1.3; ctx.strokeRect(14.2, 14.2, W - 28.4, H - 28.4); }
    for (const [x, y, sx, sy] of [[16.5, 16.5, 1, 1], [W - 16.5, 16.5, -1, 1], [16.5, H - 16.5, 1, -1], [W - 16.5, H - 16.5, -1, -1]]) canto(ctx, x, y, sx, sy, ouro);
    cartela(ctx, nome, ouro, P);
    ctx.restore();
  }
  function cartela(ctx, nome, ouro, P) {
    const cx = 160, cy = 364, w = 108, h = 17;
    const pts = [[cx - w, cy - h, 1], [cx - w + 7, cy - h - 4], [cx + w - 7, cy - h - 4], [cx + w, cy - h, 1], [cx + w + 9, cy - 4], [cx + w + 2, cy, 1], [cx + w + 9, cy + 4], [cx + w, cy + h, 1], [cx + w - 7, cy + h + 4], [cx - w + 7, cy + h + 4], [cx - w, cy + h, 1], [cx - w - 9, cy + 4], [cx - w - 2, cy, 1], [cx - w - 9, cy - 4]];
    const f = forma(pts, 0.5);
    const base = mix(PAPEL_C, OSSO, 0.32);
    const g = ctx.createLinearGradient(0, cy - h, 0, cy + h);
    g.addColorStop(0, rgba(mix(base, OSSO, 0.2))); g.addColorStop(1, rgba(mul(base, 0.8)));
    ctx.fillStyle = g; ctx.fill(f.p);
    texturaEm(ctx, f, 'manchas', 'multiply', 0.35, 30, 3, 0.6);
    ctx.strokeStyle = rgba(ouro || TINTA, 0.95); ctx.lineWidth = 1.6; ctx.stroke(f.p);
    ctx.strokeStyle = rgba(TINTA, 0.5); ctx.lineWidth = 0.6; ctx.strokeRect(cx - w + 6, cy - h + 4, 2 * w - 12, 2 * h - 8);
    if (TAMA === 'p') return;
    let txt = String(nome || ''), tam = TAMA === 'm' ? 22 : 16;
    ctx.fillStyle = rgba(P.semNome ? mix(base, TINTA, 0.25) : TINTA, 0.95); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const fonte = s => `small-caps 700 ${s}px Georgia, "Times New Roman", serif`;
    ctx.font = fonte(tam);
    const max = 2 * w - 18;
    if (ctx.measureText(txt).width > max && txt.includes(',')) txt = txt.split(',')[0];
    while (ctx.measureText(txt).width > max && tam > (TAMA === 'm' ? 15 : 10)) { tam -= 1; ctx.font = fonte(tam); }
    if (ctx.measureText(txt).width > max) { while (txt.length > 3 && ctx.measureText(txt + '…').width > max) txt = txt.slice(0, -1); txt += '…'; }
    ctx.fillText(txt, cx, cy + 1);
  }

  /* ---------- tinta e aguada: o mesmo tratamento para toda forma da prancha ---------- */
  function hachura(ctx, f, dens, al) {
    if (dens <= 0.03) return;
    const [x0, y0, x1, y1] = f.bb;
    const kmin = x0 + y0, kmax = x1 + y1, kmid = lerp(kmin, kmax, 0.62 - 0.22 * Math.min(1, dens));
    const esp = 3.1, lw = Math.max(0.6, 0.55 / S);
    const g = ctx.createLinearGradient(kmid / 2, kmid / 2, kmax / 2, kmax / 2);
    g.addColorStop(0, rgba(TINTA, 0)); g.addColorStop(0.45, rgba(TINTA, 0.32 * Math.min(1, dens) * al)); g.addColorStop(1, rgba(TINTA, 0.62 * Math.min(1, dens) * al));
    ctx.strokeStyle = g; ctx.lineWidth = lw; ctx.beginPath();
    for (let k = kmid; k <= kmax; k += esp) { const w = (RP ? RP() - 0.5 : 0) * 1.2; ctx.moveTo(k - y1 + w, y1); ctx.lineTo(k - y0 - w, y0); }
    ctx.stroke();
    if (dens > 0.45) {
      const kd = lerp(kmid, kmax, 0.42);
      const g2 = ctx.createLinearGradient(kd / 2, kd / 2, kmax / 2, kmax / 2);
      g2.addColorStop(0, rgba(TINTA, 0)); g2.addColorStop(1, rgba(TINTA, 0.5 * Math.min(1, (dens - 0.45) * 2) * al));
      ctx.strokeStyle = g2; ctx.beginPath();
      for (let k2 = x0 - y1; k2 <= x1 - y0; k2 += esp * 1.2) { ctx.moveTo(x0, x0 - k2); ctx.lineTo(x1, x1 - k2); }
      ctx.stroke();
    }
  }
  function tomDe(c, tom) {
    let base = mix(PAPEL_C, cor(c), 0.68);
    return tom >= 0.5 ? mix(base, OSSO, (tom - 0.5) * 1.15) : mul(base, 0.42 + tom * 1.16);
  }
  function tinta(ctx, f, o = {}) {
    const c = cor(o.cor || [120, 100, 80]), tom = o.tom == null ? 0.5 : o.tom;
    const sb = o.sombra == null ? 1 : o.sombra, al = o.alfa == null ? 1 : o.alfa, re = o.realce == null ? 1 : o.realce;
    const base = tomDe(c, tom);
    const [x0, y0, x1, y1] = f.bb, w = x1 - x0, h = y1 - y0;
    ctx.save();
    /* respeita uma transparência já posta por quem chamou (figuras ao fundo, fantasmas) */
    const ga = ctx.globalAlpha;
    ctx.globalAlpha = al * ga; ctx.fillStyle = rgba(base); ctx.fill(f.p); ctx.globalAlpha = ga;
    ctx.save(); ctx.clip(f.p);
    const leve = o.leve || (TAMA === 'p' && w * h < 900);
    if (!leve && w * h > (TAMA === 'p' ? 2500 : 300) && o.mancha !== 0) {
      ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.32 * al;
      const ox = RP ? RP() * 200 : 0, oy = RP ? RP() * 200 : 0;
      ctx.translate(ox, oy); ctx.scale(0.55, 0.55); ctx.fillStyle = ctx.createPattern(texturas().manchas, 'repeat'); ctx.fillRect((x0 - ox) / 0.55, (y0 - oy) / 0.55, w / 0.55, h / 0.55);
      ctx.restore();
    }
    const g = ctx.createLinearGradient(x0 + w * 0.15, y0 + h * 0.08, x1 - w * 0.05, y1);
    g.addColorStop(0, rgba(OSSO, 0.3 * re * al)); g.addColorStop(0.4, rgba(OSSO, 0)); g.addColorStop(0.58, rgba(TINTA, 0)); g.addColorStop(1, rgba(TINTA, 0.5 * sb * al));
    ctx.fillStyle = g; ctx.fillRect(x0, y0, w, h);
    if (!leve && o.tex && MATERIAL[o.tex] && (TAMA !== 'p' || w * h > 1800)) MATERIAL[o.tex](ctx, f, o, c, base, al);
    if (o.hach !== 0 && !(leve && o.leve && TAMA !== 'g')) hachura(ctx, f, (o.hach == null ? 0.6 : o.hach) * sb, al);
    ctx.restore();
    if (!leve) {
      sombraInt(ctx, f, -5, -4, 8, mul(base, 0.2), 0.58 * sb * al);
      if (re > 0) sombraInt(ctx, f, 2.3, 2.3, 2.6, OSSO, 0.5 * re * al);
    }
    if (o.cont !== 0) {
      const lw = 1.5 * (o.cont || 1);
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.strokeStyle = rgba(o.corCont || TINTA, 0.9 * al); ctx.lineWidth = Math.max(lw, 0.65 / S); ctx.stroke(f.p);
      ctx.save(); ctx.translate(0.6, 0.45); ctx.strokeStyle = rgba(TINTA, 0.28 * al); ctx.lineWidth = Math.max(0.7, 0.5 / S); ctx.stroke(f.p); ctx.restore();
    }
    ctx.restore();
    return f;
  }
  const T = (ctx, pts, o, tens) => tinta(ctx, forma(pts, tens), o);
  const TT = (ctx, js, o, tens) => tinta(ctx, tubo(js, tens), o);
  const TE = (ctx, x, y, rx_, ry, rot, o) => tinta(ctx, elip(x, y, rx_, ry, rot), o);
  /* traço de pena (contorno solto, pelos, rachaduras) */
  function pena(ctx, pts, w, a, c, tens) { traco(ctx, pts, w, c || TINTA, a == null ? 0.85 : a, tens); }
  /* realce de guache branco */
  function guache(ctx, pts, w, a) { traco(ctx, pts, w, OSSO, a == null ? 0.55 : a); }
  /* materiais: textura desenhada dentro do recorte da forma */
  const MATERIAL = {
    pelo(ctx, f, o, c, base, al) {
      const [x0, y0, x1, y1] = f.bb, n = Math.round(((x1 - x0) * (y1 - y0)) / 26 * (0.45 + 0.55 * S));
      const dir = o.dir == null ? 2.3 : o.dir, r = RP;
      ctx.lineCap = 'round';
      for (let i = 0; i < n; i++) {
        const x = lerp(x0, x1, r()), y = lerp(y0, y1, r()), u = (x - x0 + y - y0) / (x1 - x0 + y1 - y0), l = 3 + r() * 6;
        const ang = dir + (r() - 0.5) * 0.6, claro = u < 0.42 && r() < 0.6;
        ctx.strokeStyle = rgba(claro ? OSSO : TINTA, (claro ? 0.35 : 0.22 + u * 0.4) * al); ctx.lineWidth = Math.max(0.5, 0.45 / S) + r() * 0.5;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(ang) * l * 0.5 + (r() - 0.5) * 2, y + Math.sin(ang) * l * 0.5, x + Math.cos(ang) * l, y + Math.sin(ang) * l); ctx.stroke();
      }
    },
    escama(ctx, f, o, c, base, al) {
      const [x0, y0, x1, y1] = f.bb, e = Math.max(o.escala || 5, 1.8 / S); // escamas menores que ~2 px viram ruído e custam caro
      ctx.strokeStyle = rgba(TINTA, 0.35 * al); ctx.lineWidth = Math.max(0.55, 0.5 / S); ctx.beginPath();
      for (let y = y0, k = 0; y < y1; y += e * 0.8, k++) for (let x = x0 + (k % 2) * e / 2; x < x1; x += e) { ctx.moveTo(x + e * 0.48, y); ctx.arc(x, y, e * 0.48, 0, PI); }
      ctx.stroke();
    },
    osso(ctx, f, o, c, base, al) {
      const [x0, y0, x1, y1] = f.bb, r = RP;
      for (let i = 0; i < 3; i++) { const x = lerp(x0, x1, r()), y = lerp(y0, y1, r()); pena(ctx, [[x, y], [x + (r() - 0.5) * 10, y + r() * 8], [x + (r() - 0.5) * 14, y + 4 + r() * 10]], 0.6, 0.45 * al); }
    },
    podre(ctx, f, o, c, base, al) {
      const [x0, y0, x1, y1] = f.bb, r = RP, n = Math.round((x1 - x0) * (y1 - y0) / 500) + 2;
      for (let i = 0; i < n; i++) suave(ctx, lerp(x0, x1, r()), lerp(y0, y1, r()), 2 + r() * 6, 2 + r() * 5, r() * 3, r() < 0.6 ? [40, 46, 20] : [190, 186, 140], (0.25 + r() * 0.3) * al);
      for (let i = 0; i < n / 2; i++) { const x = lerp(x0, x1, r()), y = lerp(y0, y1, r()); pena(ctx, [[x, y], [x + (r() - 0.5) * 8, y + 6], [x + (r() - 0.5) * 6, y + 12]], 0.6, 0.35 * al, [60, 30, 20]); }
    },
    metal(ctx, f, o, c, base, al) {
      const [x0, y0, x1, y1] = f.bb, w = x1 - x0, h = y1 - y0;
      suave(ctx, x0 + w * 0.3, y0 + h * 0.28, w * 0.14, h * 0.18, -0.5, [255, 250, 236], 0.55 * al, 0.4);
      suave(ctx, x0 + w * 0.65, y0 + h * 0.55, w * 0.2, h * 0.3, 0, TINTA, 0.35 * al);
    },
    vidro(ctx, f, o, c, base, al) {
      const [x0, y0, x1, y1] = f.bb, r = RP;
      for (let i = 0; i < 7; i++) { const x = lerp(x0, x1, r()), y = lerp(y0, y1, r()); traco(ctx, [[x, y], [x + (r() - 0.5) * 30, y + (r() - 0.5) * 30]], 0.8, [240, 252, 255], 0.55 * al); }
      suave(ctx, lerp(x0, x1, 0.3), lerp(y0, y1, 0.25), (x1 - x0) * 0.12, (y1 - y0) * 0.2, -0.4, [255, 255, 255], 0.45 * al);
    },
    pedra(ctx, f, o, c, base, al) {
      const [x0, y0, x1, y1] = f.bb, r = RP, n = Math.round((x1 - x0) * (y1 - y0) / 60);
      for (let i = 0; i < n; i++) { ctx.fillStyle = rgba(r() < 0.5 ? TINTA : OSSO, (0.15 + r() * 0.25) * al); ctx.beginPath(); ctx.arc(lerp(x0, x1, r()), lerp(y0, y1, r()), 0.5 + r() * 1.1, 0, TAU); ctx.fill(); }
      for (let i = 0; i < 3; i++) { let x = lerp(x0, x1, r()), y = lerp(y0, y1, r()); const pts = [[x, y]]; for (let k = 0; k < 4; k++) { x += (r() - 0.5) * 14; y += r() * 9; pts.push([x, y]); } pena(ctx, pts, 0.7, 0.5 * al, TINTA, 0); }
    },
    casca(ctx, f, o, c, base, al) {
      const [x0, y0, x1, y1] = f.bb, r = RP;
      for (let x = x0; x < x1; x += 4 + r() * 3) { const pts = []; for (let y = y0; y <= y1; y += 12) pts.push([x + (r() - 0.5) * 3, y]); pena(ctx, pts, 0.6 + r() * 0.7, (0.3 + r() * 0.3) * al); }
    },
    faixas(ctx, f, o, c, base, al) {
      const [x0, y0, x1, y1] = f.bb, r = RP;
      for (let y = y0; y < y1; y += 4.5 + r() * 2) { const ang = (r() - 0.5) * 0.6; pena(ctx, [[x0, y], [x1, y + (x1 - x0) * ang]], 0.7, 0.45 * al); guache(ctx, [[x0, y + 1.5], [x1, y + 1.5 + (x1 - x0) * ang]], 0.6, 0.2 * al); }
    },
    coral(ctx, f, o, c, base, al) {
      const [x0, y0, x1, y1] = f.bb, r = RP, n = Math.round((x1 - x0) * (y1 - y0) / 45);
      for (let i = 0; i < n; i++) { const x = lerp(x0, x1, r()), y = lerp(y0, y1, r()); ctx.strokeStyle = rgba(TINTA, 0.35 * al); ctx.lineWidth = 0.6; ctx.beginPath(); ctx.arc(x, y, 0.8 + r() * 1.3, 0, TAU); ctx.stroke(); }
    },
    sal(ctx, f, o, c, base, al) {
      const [x0, y0, x1, y1] = f.bb, r = RP, n = Math.round((x1 - x0) * (y1 - y0) / 40);
      for (let i = 0; i < n; i++) { const x = lerp(x0, x1, r()), y = lerp(y0, y1, r()), s = 0.6 + r() * 1.6; ctx.fillStyle = rgba(r() < 0.7 ? [250, 248, 240] : TINTA, (0.25 + r() * 0.4) * al); ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.6, y); ctx.lineTo(x, y + s); ctx.lineTo(x - s * 0.6, y); ctx.fill(); }
    },
    brasa(ctx, f, o, c, base, al) {
      const [x0, y0, x1, y1] = f.bb, r = RP;
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 7; i++) { let x = lerp(x0, x1, r()), y = lerp(y0, y1, r()); const pts = [[x, y]]; for (let k = 0; k < 3; k++) { x += (r() - 0.5) * 16; y += (r() - 0.3) * 12; pts.push([x, y]); } traco(ctx, pts, 1.3 + r(), [255, 130, 30], (QUADRO === 'piscar' ? 0.85 : 0.6) * al, 0.3); }
      ctx.restore();
    },
    gelo(ctx, f, o, c, base, al) {
      const [x0, y0, x1, y1] = f.bb, r = RP;
      for (let i = 0; i < 6; i++) { const x = lerp(x0, x1, r()), y = lerp(y0, y1, r()); traco(ctx, [[x, y], [x + (r() - 0.5) * 20, y + r() * 16]], 0.8, [250, 252, 255], 0.5 * al); }
    },
    pena(ctx, f, o, c, base, al) {
      const [x0, y0, x1, y1] = f.bb, r = RP, n = Math.round((x1 - x0) * (y1 - y0) / 55);
      const dir = o.dir == null ? 2.6 : o.dir;
      for (let i = 0; i < n; i++) { const x = lerp(x0, x1, r()), y = lerp(y0, y1, r()), l = 5 + r() * 4; pena(ctx, [[x - Math.cos(dir - 0.5) * l * 0.5, y - Math.sin(dir - 0.5) * l * 0.5], [x, y], [x - Math.cos(dir + 0.5) * l * 0.5, y - Math.sin(dir + 0.5) * l * 0.5]], 0.6, 0.35 * al); }
    }
  };
  /* olhos da prancha: 'brilho' (mortos e espíritos), 'fera', 'humano', 'vazio' */
  function olhoP(ctx, x, y, rad, tipo, c) {
    const pis = QUADRO === 'piscar';
    if (tipo === 'brilho') {
      const cc = c || [255, 190, 90];
      suave(ctx, x, y, rad * 1.6, rad * 1.3, 0, [10, 6, 4], 0.7);
      brilho(ctx, x, y, rad * (pis ? 4.2 : 3), cc, pis ? 0.75 : 0.5);
      brilho(ctx, x, y, rad * (pis ? 1.3 : 1), mix(cc, [255, 255, 240], 0.6), pis ? 1 : 0.9);
      return;
    }
    if (tipo === 'vazio') { suave(ctx, x, y, rad * 1.7, rad * 1.4, 0, [8, 4, 2], 0.85); return; }
    if (pis) { pena(ctx, [[x - rad * 1.2, y], [x, y + rad * 0.4], [x + rad * 1.1, y - rad * 0.1]], Math.max(0.8, rad * 0.45), 0.9); return; }
    ctx.fillStyle = rgba(tipo === 'fera' ? (c || [210, 170, 70]) : [230, 220, 200], 0.95); ctx.beginPath(); ctx.ellipse(x, y, rad, rad * 0.75, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = rgba(TINTA, 0.95); ctx.beginPath(); ctx.arc(x - rad * 0.1, y, rad * (tipo === 'fera' ? 0.5 : 0.55), 0, TAU); ctx.fill();
    ctx.fillStyle = rgba([255, 255, 250], 0.9); ctx.beginPath(); ctx.arc(x - rad * 0.35, y - rad * 0.3, Math.max(0.5, rad * 0.25), 0, TAU); ctx.fill();
  }
  function sombraChao(ctx, x, w, al) {
    suave(ctx, x + w * 0.12, CHAO + 3, w * 0.62, 8 + w * 0.04, 0, [26, 16, 8], 0.55 * (al == null ? 1 : al));
    for (let i = 0; i < 7; i++) { const xx = x + (i - 3) * w * 0.17 + w * 0.15; pena(ctx, [[xx - 9, CHAO + 4 + (i % 3)], [xx + 9, CHAO + 4 + (i % 3)]], 0.7, 0.35); }
  }
  function chaoPrancha(ctx, r) {
    for (let i = 0; i < 14; i++) { const x = r.f(26, 294), y = CHAO + r.f(-2, 14), l = r.f(6, 22); pena(ctx, [[x, y], [x + l, y + r.f(-1, 1)]], 0.6, r.f(0.2, 0.45)); }
    for (let i = 0; i < 6; i++) { const x = r.f(30, 290), y = CHAO + r.f(0, 12); for (let k = 0; k < 4; k++) pena(ctx, [[x + k * 2, y], [x + k * 2 + r.f(-3, 3), y - r.f(4, 9)]], 0.6, 0.5); }
  }
  /* chamas: línguas que sobem, com núcleo claro; oscilam no quadro 'piscar' */
  function chamas(ctx, x, y, w, h, r, n = 5, al = 1) {
    const pis = QUADRO === 'piscar';
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    suave(ctx, x, y - h * 0.4, w * 1.1, h * 0.8, 0, [200, 80, 20], 0.35 * al);
    for (let i = 0; i < n; i++) {
      const u = n > 1 ? i / (n - 1) - 0.5 : 0, xx = x + u * w * 1.2, hh = h * (0.6 + r() * 0.5) * (1 - Math.abs(u) * 0.6) * (pis ? 1.12 : 1), ww = w * (0.35 + r() * 0.2);
      const curva = (r() - 0.5) * ww * 1.5 + (pis ? ww * 0.25 : 0);
      const pts = [[xx - ww, y], [xx - ww * 0.6, y - hh * 0.45], [xx + curva * 0.5, y - hh * 0.8], [xx + curva, y - hh, 1], [xx + ww * 0.3, y - hh * 0.5], [xx + ww, y]];
      const f = forma(pts, 0.8);
      const g = ctx.createLinearGradient(0, y, 0, y - hh);
      g.addColorStop(0, rgba([255, 220, 120], 0.7 * al)); g.addColorStop(0.5, rgba([240, 120, 30], 0.55 * al)); g.addColorStop(1, rgba([160, 40, 10], 0));
      ctx.fillStyle = g; ctx.fill(f.p);
    }
    ctx.restore();
  }
  function fumaca(ctx, x, y, w, h, c, al, r) { for (let i = 0; i < 6; i++) suave(ctx, x + (r() - 0.5) * w, y - r() * h, w * (0.3 + r() * 0.4), h * (0.2 + r() * 0.2), r() * 3, c, al * (0.3 + r() * 0.4)); }

  /* ---------- armas e objetos na mão ---------- */
  const METAL = [150, 150, 156], MADEIRA = [120, 86, 52];
  function arma(ctx, nome, x, y, ang, len, o = {}) {
    if (!nome) return;
    const ca = Math.cos(ang), sa = Math.sin(ang), P = (u, v) => [x + ca * u - sa * v, y + sa * u + ca * v];
    const mt = { cor: o.metal || METAL, tom: o.tomMetal == null ? 0.74 : o.tomMetal, tex: 'metal', hach: 0.4 }, md = { cor: MADEIRA, tom: 0.4, hach: 0.5 };
    const haste = (de, ate, w) => tinta(ctx, poli([P(de, -w), P(ate, -w * 0.9), P(ate, w * 0.9), P(de, w)]), md);
    switch (nome) {
      case 'espada': case 'espada_grande': case 'adaga': case 'faca': {
        const L = len * (nome === 'adaga' || nome === 'faca' ? 0.45 : nome === 'espada_grande' ? 1.35 : 1), lw = Math.max(nome === 'espada_grande' ? 3.6 : nome === 'adaga' || nome === 'faca' ? 2.2 : 2.8, L * (nome === 'espada_grande' ? 0.034 : nome === 'adaga' || nome === 'faca' ? 0.075 : 0.036));
        tinta(ctx, poli([P(-L * 0.2, -1.4), P(0, -1.6), P(0, 1.6), P(-L * 0.2, 1.4)]), { cor: [70, 46, 30], tom: 0.3, hach: 0.3 });
        T(ctx, [P(0, -lw), P(L * 0.86, -lw * 0.7), P(L, 0, 1), P(L * 0.86, lw * 0.7), P(0, lw)], Object.assign({}, mt, o.lamina || {}), 0.2);
        pena(ctx, [P(L * 0.05, 0), P(L * 0.75, 0)], 0.6, 0.6);
        tinta(ctx, poli([P(-1.5, -lw * 3), P(1.5, -lw * 3), P(1.5, lw * 3), P(-1.5, lw * 3)]), Object.assign({}, mt, { tom: 0.5 }));
        TE(ctx, ...P(-L * 0.22, 0), 2.4, 2.4, 0, Object.assign({}, mt, { tom: 0.5 }));
        if (o.lamina && o.lamina.brilho) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; traco(ctx, [P(L * 0.1, 0), P(L * 0.95, 0)], 2.2, o.lamina.brilho, QUADRO === 'piscar' ? 0.6 : 0.4); ctx.restore(); }
        break;
      }
      case 'cimitarra': case 'sabre': {
        const L = len;
        tinta(ctx, poli([P(-L * 0.2, -1.4), P(0, -1.6), P(0, 1.6), P(-L * 0.2, 1.4)]), { cor: [70, 46, 30], tom: 0.3, hach: 0.3 });
        T(ctx, [P(0, -2.6), P(L * 0.5, -3.6), P(L * 0.9, -7), P(L, -10, 1), P(L * 0.8, -3), P(L * 0.45, 2.6), P(0, 2.6)], mt, 0.8);
        tinta(ctx, poli([P(-1.5, -6), P(1.5, -6), P(1.5, 6), P(-1.5, 6)]), Object.assign({}, mt, { tom: 0.45 }));
        break;
      }
      case 'machado': case 'machadinha': {
        const L = len * (nome === 'machadinha' ? 0.6 : 0.95);
        haste(-L * 0.25, L, 1.8);
        T(ctx, [P(L * 0.78, -2), P(L * 0.68, -L * 0.28), P(L * 0.86, -L * 0.33), P(L * 1.02, -L * 0.22), P(L * 0.98, -2)], mt, 0.8);
        break;
      }
      case 'lanca': case 'tridente': case 'arpao': case 'foice': case 'forcado': case 'pa': {
        const L = len * 1.5;
        haste(-L * 0.4, L * 0.82, 1.6);
        if (nome === 'lanca' || nome === 'arpao') T(ctx, [P(L * 0.8, -3.2), P(L, 0, 1), P(L * 0.8, 3.2), P(L * 0.76, 0)], mt, 0.3);
        if (nome === 'arpao') pena(ctx, [P(L * 0.86, -2), P(L * 0.8, -6)], 1.4, 0.9);
        if (nome === 'tridente' || nome === 'forcado') for (const v of [-7, 0, 7]) T(ctx, [P(L * 0.8, v - 1.3), P(L * (v ? 0.97 : 1.02), v * 1.15, 1), P(L * 0.8, v + 1.3)], o.coral ? { cor: [200, 110, 90], tom: 0.6, tex: 'coral' } : mt, 0.3);
        if (nome === 'tridente' || nome === 'forcado') tinta(ctx, poli([P(L * 0.78, -8.5), P(L * 0.84, -8.5), P(L * 0.84, 8.5), P(L * 0.78, 8.5)]), o.coral ? { cor: [200, 110, 90], tom: 0.6 } : mt);
        if (nome === 'foice') T(ctx, [P(L * 0.8, -2), P(L * 0.86, -L * 0.25), P(L * 0.62, -L * 0.42), P(L * 0.8, -L * 0.22), P(L * 0.74, -2)], mt, 0.9);
        if (nome === 'pa') T(ctx, [P(L * 0.78, -6, 1), P(L * 1.0, -7), P(L * 1.08, 0), P(L * 1.0, 7), P(L * 0.78, 6, 1)], Object.assign({}, mt, { tom: 0.5 }), 0.6);
        break;
      }
      case 'clava': case 'porrete': case 'maca': case 'martelo': {
        const L = len * (nome === 'porrete' ? 0.7 : nome === 'clava' ? 1.05 : 0.9);
        if (nome === 'clava' || nome === 'porrete') { T(ctx, [P(-L * 0.15, -2), P(L * 0.4, -3.4), P(L * 0.85, -6.5), P(L, -4), P(L * 1.02, 2), P(L * 0.85, 6), P(L * 0.4, 3.4), P(-L * 0.15, 2)], { cor: MADEIRA, tom: 0.42, tex: 'casca', hach: 0.5 }, 0.9); if (nome === 'porrete' && o.ferrado) for (let i = 0; i < 4; i++) TE(ctx, ...P(L * (0.6 + i * 0.1), (i % 2 ? 4 : -4)), 1.3, 1.3, 0, mt); }
        else {
          haste(-L * 0.2, L, 1.7);
          if (nome === 'martelo') { const hm = Math.max(9, L * 0.11); tinta(ctx, poli([P(L * 0.8, -hm), P(L * 1.06, -hm), P(L * 1.06, hm), P(L * 0.8, hm)]), Object.assign({}, mt, { tom: 0.55 })); pena(ctx, [P(L * 0.86, -hm), P(L * 0.86, hm)], 0.8, 0.6); }
          else T(ctx, [P(L * 0.8, -3), P(L * 0.86, -7.5), P(L * 0.96, -5), P(L * 1.04, -7), P(L * 1.06, 0), P(L * 1.04, 7), P(L * 0.96, 5), P(L * 0.86, 7.5), P(L * 0.8, 3)], mt, 0.4);
          if (o.brasa) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; suave(ctx, ...P(L * 0.94, 0), 18, 16, 0, [255, 120, 30], QUADRO === 'piscar' ? 0.65 : 0.45); ctx.restore(); }
        }
        break;
      }
      case 'cajado': case 'cajado_sino': case 'cajado_junco': {
        const L = len * 1.7;
        haste(-L * 0.45, L * 0.62, 1.8);
        if (nome === 'cajado_sino') { pena(ctx, [P(L * 0.62, 0), P(L * 0.7, 6), P(L * 0.66, 12)], 1.4, 0.9); sinoP(ctx, ...P(L * 0.66, 15), 9); }
        else if (nome === 'cajado_junco') { for (let i = 0; i < 5; i++) pena(ctx, [P(L * 0.6, 0), P(L * (0.72 + i * 0.03), (i - 2) * 3)], 0.8, 0.7); }
        else TE(ctx, ...P(L * 0.64, 0), 4, 3.6, 0, md);
        break;
      }
      case 'chicote': case 'chicote_corrente': case 'chicote_vidro': {
        tinta(ctx, poli([P(-6, -1.6), P(10, -1.6), P(10, 1.6), P(-6, 1.6)]), { cor: [70, 46, 30], tom: 0.3 });
        const pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push(P(10 + u * len * 1.4, Math.sin(u * PI * 1.6) * len * 0.25 * u)); }
        if (nome === 'chicote_corrente') for (const p of pts) TE(ctx, p[0], p[1], 2.2, 1.5, ang, mt);
        else if (nome === 'chicote_vidro') { traco(ctx, pts, 2.2, [180, 220, 230], 0.8); guache(ctx, pts, 0.8, 0.8); }
        else { traco(ctx, pts, 1.6, [60, 40, 26], 0.9); }
        break;
      }
      case 'arco': {
        const L = len * 0.95;
        const pts = [P(-0.2, -L * 0.55), P(L * 0.22, -L * 0.3), P(L * 0.26, 0), P(L * 0.22, L * 0.3), P(-0.2, L * 0.55)];
        traco(ctx, pts, 3.2, TINTA, 0.9); traco(ctx, pts, 2, MADEIRA, 1); guache(ctx, pts.slice(0, 3), 0.7, 0.4);
        pena(ctx, [pts[0], pts[4]], 0.6, 0.8);
        break;
      }
      case 'besta': case 'besta_mao': {
        const L = len * (nome === 'besta_mao' ? 0.45 : 0.75);
        tinta(ctx, poli([P(-L * 0.3, -2), P(L * 0.7, -2), P(L * 0.7, 2), P(-L * 0.3, 2)]), md);
        traco(ctx, [P(L * 0.62, -L * 0.45), P(L * 0.72, 0), P(L * 0.62, L * 0.45)], 2.4, METAL, 0.95);
        pena(ctx, [P(L * 0.62, -L * 0.45), P(L * 0.2, 0), P(L * 0.62, L * 0.45)], 0.6, 0.8);
        break;
      }
      case 'rede': {
        const c0 = P(len * 0.5, 0);
        ctx.save(); ctx.strokeStyle = rgba(TINTA, 0.7); ctx.lineWidth = 0.7;
        for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(c0[0] + i * 6 - 12, c0[1] - 18); ctx.quadraticCurveTo(c0[0] + i * 6, c0[1], c0[0] + i * 7 + 8, c0[1] + 22); ctx.stroke(); ctx.beginPath(); ctx.moveTo(c0[0] - 20, c0[1] + i * 6); ctx.quadraticCurveTo(c0[0], c0[1] + i * 6 + 4, c0[0] + 20, c0[1] + i * 6 - 2); ctx.stroke(); }
        ctx.restore();
        break;
      }
      case 'gancho': case 'tenaz': {
        haste(-len * 0.1, len * 0.6, 1.4);
        traco(ctx, [P(len * 0.6, 0), P(len * 0.8, 0), P(len * 0.85, 6), P(len * 0.72, 8)], 2.6, METAL, 0.95);
        if (nome === 'tenaz') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; suave(ctx, ...P(len * 0.8, 4), 7, 7, 0, [255, 130, 40], 0.5); ctx.restore(); }
        break;
      }
      case 'tocha': {
        haste(-len * 0.3, len * 0.45, 2);
        chamas(ctx, ...P(len * 0.5, 0), 6, 22, RP || Rng(1), 3);
        break;
      }
      case 'livro': tinta(ctx, poli([P(-8, -10), P(8, -10), P(8, 10), P(-8, 10)]), { cor: [90, 40, 30], tom: 0.35 }); break;
      default: break;
    }
  }
  /* ---------- figura humanoide de corpo inteiro ---------- */
  /* t: { alt, larg, magro, curv, pose, pele:{cor,tom,tex}, cabeca, cabelo, barba, roupa, roupaCor, capa, armaD, armaE, garras,
          asas, cauda, chifres, flutua, pes, olhos, extras } */
  const BRACOS = {
    pendente: { E: [[-0.28, 1.45], [-0.36, 2.75]], D: [[0.3, 1.45], [0.38, 2.7]], aE: PI / 2 + 0.35, aD: PI / 2 + 0.25 },
    arma: { E: [[-0.62, 1.15], [-1.25, 1.75]], D: [[0.85, 0.55], [0.95, -0.55]] },
    arma_baixa: { E: [[-0.3, 1.45], [-0.4, 2.7]], D: [[0.5, 1.3], [0.2, 2.2]], aD: -PI * 0.8, aE: PI / 2 + 0.3 },
    dupla: { E: [[-0.7, 1.1], [-1.35, 1.55]], D: [[0.85, 0.55], [0.95, -0.55]], aE: -PI * 0.85 },
    garras: { E: [[-0.75, 0.95], [-1.6, 0.7]], D: [[0.15, 1.25], [-0.65, 1.45]] },
    zumbi: { E: [[-0.62, 0.95], [-1.6, 1.15]], D: [[0.32, 1.45], [0.2, 2.65]] },
    conjurar: { E: [[-0.8, 0.75], [-1.3, -0.2]], D: [[0.4, 1.35], [0.62, 2.25]], aD: -PI / 2 },
    cajado: { E: [[-0.28, 1.45], [-0.36, 2.75]], D: [[0.55, 1.25], [0.8, 1.95]], aD: -PI / 2 - 0.05 },
    cajado_magia: { E: [[-0.8, 0.75], [-1.3, -0.2]], D: [[0.55, 1.25], [0.8, 1.95]], aD: -PI / 2 - 0.05 },
    arco: { E: [[-0.95, 0.28], [-1.9, 0.32]], D: [[0.35, 0.85], [-0.55, 0.42]], aE: PI },
    abertos: { E: [[-0.95, 0.75], [-1.7, 0.45]], D: [[0.95, 0.75], [1.7, 0.45]], aE: -PI * 0.75, aD: -PI * 0.3 },
    chicote: { E: [[-0.6, 1.15], [-1.2, 1.7]], D: [[0.85, 0.35], [1.35, -0.45]], aD: -PI * 0.92 },
    erguidos: { E: [[-0.8, 0.2], [-1.0, -0.9]], D: [[0.8, 0.2], [1.0, -0.9]] },
    oferta: { E: [[-0.55, 1.15], [-1.15, 1.25]], D: [[0.35, 1.3], [-0.2, 1.55]] }
  };
  function figura(ctx, t, r) {
    const alt = t.cx ? (t.alt || 250) : Math.min((t.alt || 250) * 1.1, 292), u = alt / 8, cx = t.cx || 162, chao = t.chao || CHAO;
    const c = t.curv || 0, lg = t.larg || 1, mg = t.magro || 0, ag = t.pose === 'agachado' || t.agachado;
    const fl = t.flutua ? alt * 0.07 : 0;
    const top = chao - alt + (ag ? u * 1.1 : 0);
    const pele = Object.assign({ cor: [150, 120, 96], tom: 0.5 }, t.pele || {});
    const roupa = t.roupa || 'tunica', rc = t.roupaCor || [92, 74, 56];
    const J = {};
    /* contraposto: a perna da frente avança para a esquerda, o quadril e os ombros se inclinam ao contrário */
    const ps = t.passo == null ? 1 : t.passo, inc = 0.06 * ps;
    J.cab = [cx - 4 - c * u * 0.95 - u * 0.05, top + u * 0.5 + c * u * 0.95 - fl + (t.cabecaTorta ? u * 0.15 : 0)];
    J.pesc = [cx - 2 - c * u * 0.6, top + u * 1.12 + c * u * 0.72 - fl];
    const oy = top + u * 1.5 + c * u * 0.55 - fl, ow = u * 1.0 * lg * (1 - mg * 0.18);
    J.oE = [cx - ow - c * u * 0.35, oy + c * u * 0.12 + u * inc]; J.oD = [cx + ow * 0.88 - c * u * 0.35, oy + 3 + c * u * 0.18 - u * inc + (t.ombroCaido ? u * 0.3 : 0)];
    const qy = top + u * 4.05 - fl + (ag ? u * 0.3 : 0), qw = u * 0.6 * (0.8 + 0.2 * lg) * (1 - mg * 0.15);
    J.qE = [cx - qw, qy - u * inc]; J.qD = [cx + qw * 0.9, qy + u * inc];
    const ab = t.base || 1;
    J.jE = [cx - qw - u * (0.36 * ps + 0.1) * ab - (ag ? u * 0.7 : 0), top + u * 6 - fl - (ag ? u * 0.6 : 0) - u * 0.05];
    J.jD = [cx + qw + u * (0.1 + 0.12 * ps) * ab + (ag ? u * 0.75 : 0), top + u * 6.05 - fl - (ag ? u * 0.5 : 0)];
    J.pE = [cx - qw - u * (0.55 * ps + 0.2) * ab - (ag ? u * 0.2 : 0), chao - 5 - fl]; J.pD = [cx + qw + u * (0.35 + 0.25 * ps) * ab + (ag ? u * 0.25 : 0), chao - 3 - fl];
    const B = BRACOS[t.pose] || BRACOS[ag ? 'garras' : 'pendente'];
    const ponto = (o, d, s) => [o[0] + d[0] * u * (s > 0 ? 1 : 1) * (t.bracoLongo || 1), o[1] + d[1] * u * (t.bracoLongo || 1)];
    J.cE = ponto(J.oE, B.E[0]); J.mE = ponto(J.oE, B.E[1]); J.cD = ponto(J.oD, B.D[0]); J.mD = ponto(J.oD, B.D[1]);
    const esq = t.esqueleto;
    const rb = esq ? u * 0.11 : u * 0.235 * Math.pow(lg, 0.7) * (1 - mg * 0.4) * (t.bracoGrosso || 1), rp = esq ? u * 0.14 : u * 0.36 * (0.78 + 0.22 * lg) * (1 - mg * 0.35);
    const peleO = Object.assign({ hach: 0.6 }, pele);
    const vestido = roupa !== 'nada' && roupa !== 'faixas' && roupa !== 'trapos_minimos';
    const mangaO = { cor: rc, tom: t.roupaTom == null ? 0.42 : t.roupaTom, hach: 0.6, tex: t.roupaTex };
    const metalO = { cor: t.metalCor || [130, 132, 140], tom: 0.66, tex: 'metal', hach: 0.5 };
    const braçoO = roupa === 'armadura' ? metalO : roupa === 'robe' || roupa === 'tunica' || roupa === 'couro' || roupa === 'vestido' ? mangaO : peleO;
    sombraChao(ctx, cx, alt * 0.42 * lg, t.flutua ? 0.5 : 1);
    if (t.asas) asas(ctx, t.asas, J, u, t, r);
    if (t.capa) capa(ctx, J, u, chao, t, r);
    if (t.cauda) cauda(ctx, t.cauda, J, u, pele, chao, r);
    /* braço de trás */
    const desenhaBraco = (lado, frente) => {
      const o = lado === 'E' ? J.oE : J.oD, cc = lado === 'E' ? J.cE : J.cD, m = lado === 'E' ? J.mE : J.mD;
      const ob = Object.assign({}, braçoO, frente ? {} : { tom: (braçoO.tom || 0.5) - 0.12, sombra: 1.2 });
      const ext = t.mangaLarga && vestido ? 1.5 : 1;
      /* braço com volume de músculo: ombro, bíceps, cotovelo, antebraço, punho */
      const m1 = [lerp(o[0], cc[0], 0.45) + (lado === 'E' ? -1 : 1) * rb * 0.15, lerp(o[1], cc[1], 0.45)], m2 = [lerp(cc[0], m[0], 0.4), lerp(cc[1], m[1], 0.4)];
      TT(ctx, [[o[0], o[1] + rb * 0.4, rb * 1.1 * ext], [m1[0], m1[1], rb * (esq ? 0.9 : 1.02) * ext], [cc[0], cc[1], rb * 0.74 * ext], [m2[0], m2[1], rb * (esq ? 0.85 : 0.86) * ext], [m[0], m[1], rb * 0.56 * (t.mangaLarga ? 1.9 : 1)]], ob, 0.75);
      if (esq) for (const q of [cc, o]) TE(ctx, q[0], q[1], rb * 1.2, rb * 1.1, 0, ob);
      if (roupa === 'armadura') TE(ctx, o[0], o[1] + rb * 0.3, rb * 1.5, rb * 1.15, lado === 'E' ? -0.3 : 0.3, metalO);
      const arm = lado === 'E' ? t.armaE : t.armaD;
      const angPad = lado === 'D' ? (B.aD != null ? B.aD : -PI / 2 + 0.45) : (B.aE != null ? B.aE : -PI * 0.82);
      if (arm) arma(ctx, arm, m[0], m[1], t[lado === 'E' ? 'angE' : 'angD'] != null ? t[lado === 'E' ? 'angE' : 'angD'] : angPad, u * 2.4 * (t.armaEsc || 1), t.armaOpc || {});
      if (lado === 'E' && t.magiaMao) { const cm = t.magiaMao === 'fogo' ? [255, 140, 40] : t.magiaMao === 'gelo' ? [170, 220, 255] : t.magiaMao === 'sombra' ? [160, 110, 220] : [255, 230, 150]; brilho(ctx, m[0] - 3, m[1] - 6, u * (QUADRO === 'piscar' ? 0.9 : 0.7), cm, 0.7); brilho(ctx, m[0] - 3, m[1] - 6, u * 0.25, [255, 255, 240], 0.9); }
      mao(ctx, m, rb * (esq ? 1.1 : 0.86), t, lado, frente, pele);
    };
    if (t.escudo && t.escudoAtras) escudo(ctx, J.mE[0], J.mE[1], u * 0.95, t.escudo);
    desenhaBraco('D', false);
    /* pernas */
    if (!(roupa === 'robe' || roupa === 'vestido') || t.pernasVisiveis) {
      const perna = (q, j, p, frente) => {
        const o = Object.assign({}, roupa === 'armadura' ? metalO : t.calca ? { cor: t.calca, tom: 0.38, hach: 0.6 } : peleO, frente ? {} : { tom: (peleO.tom || 0.5) - 0.1, sombra: 1.2 });
        const coxa = [lerp(q[0], j[0], 0.45) - rp * 0.08, lerp(q[1], j[1], 0.45)], pant = [lerp(j[0], p[0], 0.35) + rp * 0.18, lerp(j[1], p[1], 0.35)];
        TT(ctx, [[q[0], q[1], rp], [coxa[0], coxa[1], rp * (esq ? 0.8 : 0.92)], [j[0], j[1], rp * 0.6], [pant[0], pant[1], rp * (esq ? 0.62 : 0.68)], [p[0], p[1] - 6, rp * 0.38]], o, 0.75);
        if (esq) TE(ctx, j[0], j[1], rp * 1.0, rp * 0.9, 0, o);
        pe(ctx, p, rp * 0.5, t, frente);
      };
      perna(J.qD, J.jD, J.pD, false); perna(J.qE, J.jE, J.pE, true);
    } else { pe(ctx, J.pD, rp * 0.48, t, false); pe(ctx, J.pE, rp * 0.48, t, true); }
    /* tronco e roupa */
    const cw = u * 0.82 * lg * (1 - mg * 0.28) + (t.barriga ? u * 0.45 * t.barriga : 0), ty = top + u * 3.0 - fl;
    const tronco = [[J.pesc[0] - u * 0.32, J.pesc[1] + u * 0.05], [J.oE[0] + u * 0.25, J.oE[1] - u * 0.2], [J.oE[0] - u * 0.14, J.oE[1] + u * 0.18], [J.oE[0] + u * 0.06, J.oE[1] + u * 1.0], [cx - cw - c * u * 0.2, ty],
      [J.qE[0] - u * 0.16, qy - u * 0.1], [J.qE[0] - u * 0.05, qy + u * 0.48], [cx, qy + u * 0.62], [J.qD[0] + u * 0.05, qy + u * 0.48], [J.qD[0] + u * 0.16, qy - u * 0.1], [cx + cw * 0.9 - c * u * 0.2, ty],
      [J.oD[0] - u * 0.05, J.oD[1] + u * 1.0], [J.oD[0] + u * 0.12, J.oD[1] + u * 0.16], [J.oD[0] - u * 0.25, J.oD[1] - u * 0.2], [J.pesc[0] + u * 0.32, J.pesc[1] + u * 0.05]];
    TT(ctx, [[J.pesc[0], J.pesc[1] - u * 0.25, esq ? u * 0.08 : u * 0.2 * lg * (1 - mg * 0.3)], [J.pesc[0], J.pesc[1] + u * 0.25, esq ? u * 0.08 : u * 0.24 * lg]], Object.assign({}, peleO, { tom: (peleO.tom || 0.5) - 0.1 }));
    if (esq) {
      /* esqueleto: coluna, costelas e bacia no lugar do tronco */
      const osso = Object.assign({}, peleO, { hach: 0.35 });
      TT(ctx, [[J.pesc[0], J.pesc[1], 2.2], [cx - u * 0.05, ty, 2.4], [cx, qy, 2.6]], osso);
      for (let i = 0; i < 6; i++) {
        const y = J.oE[1] + u * (0.15 + i * 0.3), w = u * (0.75 - Math.abs(i - 2) * 0.08) * (1 - i * 0.05);
        for (const s of [-1, 1]) TT(ctx, [[cx - u * 0.05, y, 1.6], [cx + s * w * 0.7, y + u * 0.08, 1.4], [cx + s * w, y + u * 0.32, 1.1], [cx + s * w * 0.8, y + u * 0.5, 0.8]], Object.assign({}, osso, { tom: (osso.tom || 0.7) - (s > 0 ? 0.12 : 0) }));
      }
      TT(ctx, [[J.oE[0], J.oE[1], 2], [J.pesc[0], J.pesc[1] + 3, 2], [J.oD[0], J.oD[1], 2]], osso);
      T(ctx, [[J.qE[0] - u * 0.35, qy - u * 0.45], [cx, qy - u * 0.2], [J.qD[0] + u * 0.35, qy - u * 0.45], [J.qD[0] + u * 0.1, qy + u * 0.3], [cx, qy + u * 0.15], [J.qE[0] - u * 0.1, qy + u * 0.3]], osso, 0.7);
      if (t.trapos) T(ctx, [[cx - u * 0.7, qy - u * 0.2], [cx + u * 0.65, qy - u * 0.25], [cx + u * 0.5, qy + u * 0.9], [cx + u * 0.1, qy + u * 0.5], [cx - u * 0.3, qy + u * 1.1], [cx - u * 0.6, qy + u * 0.4]], { cor: t.roupaCor || [70, 56, 44], tom: 0.32, hach: 0.6 }, 0.6);
    } else if (roupa === 'robe' || roupa === 'vestido') {
      const fl_ = t.roda || 1.25;
      const barra = []; for (let i = 0; i <= 8; i++) { const u2 = i / 8, x = lerp(cx + u * 1.25 * fl_, cx - u * 1.4 * fl_, u2), y = chao - 6 - fl * 0.5 + Math.sin(u2 * PI) * 4 + (i % 2 ? 3 : 0); barra.push([x, y]); }
      let pts = [tronco[0], tronco[1], tronco[2], tronco[3], [cx - cw * 1.02, ty], [cx - u * 1.05 * fl_, qy + u * 1.5], ...barra.slice().reverse(), [cx + u * 1.0 * fl_, qy + u * 1.5], [cx + cw * 0.95, ty], tronco[11], tronco[12], tronco[13], tronco[14]];
      if (t.rasgado) pts = pts.map((p, i) => (p[1] > chao - 20 ? [p[0], p[1] - (i % 2 ? r.f(0, 14) : 0)] : p));
      const f = forma(pts, 0.8);
      tinta(ctx, f, { cor: rc, tom: t.roupaTom == null ? 0.42 : t.roupaTom, hach: 0.7, tex: t.roupaTex });
      for (let i = 0; i < 5; i++) { const x = cx + (i - 2) * u * 0.42 + r.f(-3, 3); pena(ctx, [[x + u * 0.1, qy - u * 0.3], [x - (i - 2) * 2, qy + u * 1.4], [x - (i - 2) * 4, chao - 12]], 0.8, 0.45); }
      if (t.cinto !== 0) pena(ctx, [[cx - cw, ty + u * 0.2], [cx, ty + u * 0.35], [cx + cw * 0.9, ty + u * 0.2]], 2.4, 0.75, t.cintoCor || [50, 34, 20]);
    } else {
      const corT = roupa === 'armadura' ? metalO : roupa === 'nada' || roupa === 'faixas' || roupa === 'trapos_minimos' ? peleO : { cor: rc, tom: t.roupaTom == null ? 0.42 : t.roupaTom, hach: 0.65, tex: t.roupaTex };
      if (roupa === 'faixas') corT.tex = 'faixas';
      if (roupa === 'tunica' || roupa === 'couro' || roupa === 'trapos') {
        /* túnica inteira: dos ombros à barra no meio da coxa, cobrindo o alto das pernas */
        let barra = []; for (let i = 0; i <= 8; i++) { const u2 = i / 8; barra.push([lerp(cx - cw * 1.12, cx + cw * 1.04, u2), qy + u * (1.15 + Math.sin(u2 * PI) * 0.08) + (roupa === 'trapos' ? (i % 2 ? r.f(0.1, 0.55) * u : -r.f(0, 0.15) * u) : 0)]); }
        const pts = [...tronco.slice(0, 4), [cx - cw * 0.98, ty], [J.qE[0] - u * 0.22, qy - u * 0.05], ...barra, [J.qD[0] + u * 0.22, qy - u * 0.05], [cx + cw * 0.88, ty], ...tronco.slice(11)];
        const f = forma(pts, 0.8);
        tinta(ctx, f, corT);
        ctx.save(); ctx.clip(f.p);
        for (let i = 0; i < 4; i++) { const x = cx + (i - 1.5) * u * 0.45; pena(ctx, [[x, ty + u * 0.4], [x - (i - 1.5) * 2, qy + u * 1.1]], 0.8, 0.4); }
        if (roupa === 'trapos') for (let i = 0; i < 3; i++) { const x = cx + r.f(-cw, cw * 0.8), y = r.f(J.oE[1] + u * 0.6, qy); T(ctx, [[x - 5, y - 4], [x + 4, y - 6], [x + 7, y + 3], [x - 2, y + 7], [x - 6, y + 2]], t.cabeca === 'podre' ? { cor: [90, 30, 26], tom: 0.22, hach: 0.4 } : { cor: mul(rc, 0.5), tom: 0.2, hach: 0.4 }, 0.6); }
        ctx.restore();
        pena(ctx, [[cx - cw, ty + u * 0.25], [cx, ty + u * 0.38], [cx + cw * 0.9, ty + u * 0.25]], 2.2, 0.75, [50, 34, 20]);
      } else tinta(ctx, forma(tronco, 0.85), corT);
      if (roupa === 'nada' && mg > 0.3) for (let i = 0; i < 5; i++) { const y = J.oE[1] + u * (0.6 + i * 0.32); pena(ctx, [[cx - cw * 0.8, y], [cx - u * 0.15, y + 3], [cx + u * 0.15, y + 3], [cx + cw * 0.75, y]], 0.9, 0.5); }
      if (roupa === 'armadura') {
        pena(ctx, [[cx - u * 0.1, J.pesc[1] + u * 0.3], [cx - u * 0.12, ty + u * 0.4]], 1, 0.6); guache(ctx, [[cx - u * 0.35, J.pesc[1] + u * 0.4], [cx - u * 0.4, ty]], 1.6, 0.4);
        /* peitoral: curva do peito, cintura em lâminas e gorjal no pescoço */
        pena(ctx, [[cx - cw * 0.92, J.oE[1] + u * 1.2], [cx - u * 0.1, J.oE[1] + u * 1.55], [cx + cw * 0.82, J.oE[1] + u * 1.2]], 1.1, 0.6);
        guache(ctx, [[cx - cw * 0.8, J.oE[1] + u * 1.12], [cx - u * 0.3, J.oE[1] + u * 1.4]], 1.2, 0.35);
        for (let k = 0; k < 2; k++) pena(ctx, [[cx - cw * 0.95, ty + u * (0.55 + k * 0.28)], [cx - u * 0.1, ty + u * (0.68 + k * 0.28)], [cx + cw * 0.85, ty + u * (0.55 + k * 0.28)]], 0.8, 0.5);
        T(ctx, [[J.pesc[0] - u * 0.46, J.pesc[1] + u * 0.08], [J.pesc[0], J.pesc[1] - u * 0.04], [J.pesc[0] + u * 0.46, J.pesc[1] + u * 0.08], [J.pesc[0] + u * 0.52, J.pesc[1] + u * 0.4], [J.pesc[0], J.pesc[1] + u * 0.54], [J.pesc[0] - u * 0.52, J.pesc[1] + u * 0.4]], Object.assign({}, metalO, { tom: 0.58 }), 0.7);
        /* coxotes pendendo sobre as coxas e, por cima, duas lâminas curvas de falda no quadril */
        for (const [q, s] of [[J.qD, 1], [J.qE, -1]]) T(ctx, [[q[0] - u * 0.42, qy + u * 0.3], [q[0] + u * 0.42, qy + u * 0.3], [q[0] + u * 0.48 + s * u * 0.06, qy + u * 1.12], [q[0] + s * u * 0.03, qy + u * 1.26], [q[0] - u * 0.48 + s * u * 0.06, qy + u * 1.12]], Object.assign({}, metalO, { tom: s > 0 ? 0.54 : 0.66 }), 0.6);
        for (let k = 1; k >= 0; k--) { const y0 = qy - u * 0.28 + k * u * 0.3; T(ctx, [[cx - cw * 1.04, y0], [cx - u * 0.05, y0 + u * 0.12], [cx + cw * 0.96, y0], [cx + cw * 1.0, y0 + u * 0.34], [cx - u * 0.05, y0 + u * 0.48], [cx - cw * 1.08, y0 + u * 0.34]], Object.assign({}, metalO, { tom: 0.6 - k * 0.06 }), 0.6); }
        for (const [q, s] of [[J.qD, 1], [J.qE, -1]]) for (let k = 0; k < 2; k++) TE(ctx, q[0] + (k ? 0.3 : -0.3) * u, qy + u * 0.18, 1.3, 1.3, 0, { cor: [60, 56, 54], tom: 0.3, hach: 0, cont: 0.4 });
      }
    }
    if (t.costuras) for (let i = 0; i < 6; i++) { const x = cx + r.f(-cw, cw), y = r.f(J.oE[1], qy); pena(ctx, [[x - 8, y], [x + 8, y + r.f(-4, 4)]], 0.8, 0.8); for (let k = -6; k <= 6; k += 3) pena(ctx, [[x + k, y - 2], [x + k + 0.5, y + 2]], 0.6, 0.8); }
    if (t.marcaPeito) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; suave(ctx, cx - u * 0.1, J.oE[1] + u * 0.6, u * 0.5, u * 0.45, 0, [255, 120, 30], QUADRO === 'piscar' ? 0.75 : 0.55); ctx.restore(); ctx.strokeStyle = rgba([255, 190, 110], 0.9); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx - u * 0.1, J.oE[1] + u * 0.6, u * 0.22, 0, TAU); ctx.moveTo(cx - u * 0.1, J.oE[1] + u * 0.25); ctx.lineTo(cx - u * 0.1, J.oE[1] + u * 0.95); ctx.stroke(); }
    if (t.sinetas) for (let i = 0; i < 5; i++) { const u2 = i / 4, x = lerp(J.pesc[0] - u * 0.55, J.pesc[0] + u * 0.55, u2), y = J.pesc[1] + u * 0.2 + Math.sin(u2 * PI) * u * 0.55; sinoP(ctx, x, y + 3, u * 0.17); }
    if (t.correntes) for (let k = 0; k < 2; k++) { const pts = []; for (let i = 0; i <= 8; i++) { const u2 = i / 8; pts.push([lerp(J.oE[0], J.qD[0] + u * 0.3, u2), lerp(J.oE[1] + u * 0.3 + k * u * 0.8, qy + k * u * 0.4, u2) + Math.sin(u2 * PI) * u * 0.5]); } for (const p of pts) TE(ctx, p[0], p[1], 2.4, 1.6, 0.6, metalO); }
    /* cabeça */
    cabecaFig(ctx, t, J, u, pele, r);
    if (t._xr) extrasFig(ctx, t, J, u, t._xr, 'cabeca');
    /* braço da frente */
    if (t.escudo && !t.escudoAtras) { desenhaBraco('E', true); escudo(ctx, J.mE[0] + 2, J.mE[1] - u * 0.2, u * 0.95, t.escudo); }
    else desenhaBraco('E', true);
    if (t._xr) extrasFig(ctx, t, J, u, t._xr, 'frente');
    if (t.extraFrente) t.extraFrente(ctx, J, u, r);
    return J;
  }
  function mao(ctx, m, rad, t, lado, frente, pele) {
    const o = Object.assign({}, pele, frente ? {} : { tom: (pele.tom || 0.5) - 0.12 });
    if (t.maoCor) o.cor = t.maoCor;
    /* mão: palma achatada com dedos marcados a pena, não uma bola */
    const ang = lado === 'E' ? PI * 0.62 : PI * 0.42, ca = Math.cos(ang), sa = Math.sin(ang);
    const Q = (a, b) => [m[0] + ca * a - sa * b, m[1] + sa * a + ca * b];
    T(ctx, [Q(-rad * 0.7, -rad * 0.75), Q(rad * 0.55, -rad * 0.8), Q(rad * 1.25, -rad * 0.45), Q(rad * 1.35, rad * 0.3), Q(rad * 0.6, rad * 0.8), Q(-rad * 0.5, rad * 0.75), Q(-rad * 0.2, rad * 1.1)], Object.assign({}, o, { hach: 0.4 }), 0.7);
    for (let k = 0; k < 3; k++) pena(ctx, [Q(rad * 0.55, -rad * 0.4 + k * rad * 0.38), Q(rad * 1.2, -rad * 0.3 + k * rad * 0.3)], 0.6, 0.6);
    if (t.garras) for (let k = -1; k <= 2; k++) {
      const ang = (lado === 'E' ? PI * 0.75 : PI * 0.55) + k * 0.32, l = rad * (t.garras === 'longas' ? 3.2 : 2);
      const p0 = [m[0] + Math.cos(ang) * rad * 0.7, m[1] + Math.sin(ang) * rad * 0.7], p1 = [m[0] + Math.cos(ang) * l, m[1] + Math.sin(ang) * l];
      T(ctx, [[p0[0] - 1.2, p0[1] - 1], [p1[0], p1[1], 1], [p0[0] + 1.2, p0[1] + 1]], { cor: [200, 190, 160], tom: 0.7, hach: 0.2, cont: 0.7 }, 0.5);
    }
  }
  function pe(ctx, p, rad, t, frente) {
    const o = t.pes === 'garras_ave' ? { cor: [140, 110, 60], tom: 0.45 } : t.pes === 'casco' ? { cor: [50, 40, 34], tom: 0.3 } : t.pes === 'descalco' ? Object.assign({}, t.pele || {}, { hach: 0.4 }) : { cor: t.botaCor || [62, 44, 30], tom: 0.3, hach: 0.4 };
    if (!frente) o.tom = (o.tom || 0.4) - 0.08;
    if (t.pes === 'garras_ave') { for (let k = -1; k <= 1; k++) T(ctx, [[p[0], p[1] - 3], [p[0] - 10 + k * 6, p[1] + 4, 1], [p[0] + 1, p[1] + 1]], o, 0.5); return; }
    T(ctx, [[p[0] + rad * 0.9, p[1] - rad * 1.4], [p[0] + rad * 1.1, p[1] + rad * 0.6], [p[0] - rad * 2.6, p[1] + rad * 0.7], [p[0] - rad * 2.4, p[1] - rad * 0.1], [p[0] - rad * 0.6, p[1] - rad * 0.9]], o, 0.7);
  }
  function capa(ctx, J, u, chao, t, r) {
    const c = t.capaCor || mul(t.roupaCor || [80, 60, 50], 0.8), cx = (J.oE[0] + J.oD[0]) / 2;
    const fim = t.capaCurta ? J.qE[1] + u * 0.5 : chao - 10;
    let barra = []; for (let i = 0; i <= 8; i++) { const u2 = i / 8; barra.push([lerp(J.oD[0] + u * 1.7, J.oE[0] - u * 1.4, u2), fim + Math.sin(u2 * PI * 3) * 5 + (i % 2 ? r.f(0, t.rasgado ? 16 : 5) : 0)]); }
    T(ctx, [[J.oE[0] - u * 0.1, J.oE[1] - u * 0.25], [J.oE[0] - u * 1.0, J.oE[1] + u * 2], ...barra.slice().reverse(), [J.oD[0] + u * 1.3, J.oD[1] + u * 2.2], [J.oD[0] + u * 0.2, J.oD[1] - u * 0.2]], { cor: c, tom: t.capaTom == null ? 0.32 : t.capaTom, hach: 0.8, sombra: 1.15 }, 0.75);
  }
  function cauda(ctx, tipo, J, u, pele, chao, r) {
    const b = [J.qD[0] + u * 0.2, J.qD[1] + u * 0.3];
    if (tipo === 'peixe') { TT(ctx, [[b[0], b[1], u * 0.3], [b[0] + u * 0.9, b[1] + u * 1.3, u * 0.2], [b[0] + u * 1.4, chao - 10, u * 0.1]], Object.assign({}, pele, { tex: 'escama' })); return; }
    const pts = [[b[0], b[1], u * 0.18], [b[0] + u * 1.0, b[1] + u * 1.2, u * 0.13], [b[0] + u * 1.9, chao - u * 0.6, u * 0.08], [b[0] + u * 2.4, chao - u * 1.2, u * 0.03]];
    TT(ctx, pts, Object.assign({}, pele, { hach: 0.5 }));
    if (tipo === 'ponta') T(ctx, [[pts[3][0] - 4, pts[3][1] + 2], [pts[3][0] + 6, pts[3][1] - 8, 1], [pts[3][0] + 5, pts[3][1] + 4]], Object.assign({}, pele, { tom: 0.3 }), 0.3);
  }
  function asas(ctx, tipo, J, u, t, r) {
    const c = t.asaCor || (tipo === 'penas' ? [110, 90, 70] : tipo === 'pedra' ? [120, 116, 108] : [80, 60, 56]);
    const pis = QUADRO === 'piscar' && !t.semPiscarAsa ? -0.06 : 0;
    for (const s of [1, -1]) {
      const o = s > 0 ? J.oD : J.oE, base = [o[0] + s * u * 0.1, o[1] + u * 0.2];
      const abre = (t.asaAbre || 1) * (1 + pis);
      const ponta = [base[0] + s * u * 2.6 * abre, base[1] - u * 2.4 * abre], meio = [base[0] + s * u * 1.6 * abre, base[1] - u * 1.6 * abre];
      const o2 = { cor: c, tom: s > 0 ? 0.3 : 0.4, hach: 0.7, sombra: s > 0 ? 1.2 : 1 };
      if (tipo === 'penas') {
        const pts = [base, meio, ponta, [ponta[0] + s * u * 0.2, ponta[1] + u * 0.9], [base[0] + s * u * 2.2 * abre, base[1] + u * 0.6], [base[0] + s * u * 1.4 * abre, base[1] + u * 1.4], [base[0] + s * u * 0.5, base[1] + u * 1.4]];
        tinta(ctx, forma(serrilha(pts, 4, r, 2), 0.6), Object.assign(o2, { tex: 'pena', dir: s > 0 ? 2.2 : 0.9 }));
      } else {
        const d1 = [base[0] + s * u * 1.7 * abre, base[1] + u * 0.8], d2 = [base[0] + s * u * 1.0 * abre, base[1] + u * 1.5];
        T(ctx, [base, meio, ponta, [lerp(ponta[0], d1[0], 0.5) - s * 6, lerp(ponta[1], d1[1], 0.5) + 6], d1, [lerp(d1[0], d2[0], 0.5) - s * 4, lerp(d1[1], d2[1], 0.5) + 4], d2, [base[0] + s * u * 0.3, base[1] + u * 1.2]], Object.assign(o2, tipo === 'pedra' ? { tex: 'pedra' } : {}), 0.5);
        for (const d of [ponta, d1, d2]) pena(ctx, [meio, d], 1.4, 0.8);
        pena(ctx, [base, meio], 2.2, 0.9);
      }
    }
  }
  /* cabeças da figura: pequenas na prancha, feições em tinta forte */
  function cabecaFig(ctx, t, J, u, pele, r) {
    const [hx, hy] = J.cab, hr = u * 0.54 * (t.cabecaEsc || 1), tipo = t.cabeca || 'humana';
    const fx = hx - hr * 0.22; // as feições viram um pouco para a esquerda (para a luz)
    const olhos = t.olhos || (['cranio', 'podre', 'carnical', 'mumia', 'espectral'].includes(tipo) ? { tipo: 'brilho' } : { tipo: 'humano' });
    const pO = Object.assign({}, pele, { hach: 0.55 });
    const olhosPar = (y, dx, rad, tp, cc) => { olhoP(ctx, fx - dx, y, rad, tp || olhos.tipo, cc || olhos.cor); olhoP(ctx, fx + dx * 0.8, y, rad * 0.9, tp || olhos.tipo, cc || olhos.cor); };
    switch (tipo) {
      case 'cranio': {
        T(ctx, [[hx - hr * 0.78, hy - hr * 0.1], [hx - hr * 0.7, hy - hr * 0.8], [hx, hy - hr * 1.02], [hx + hr * 0.75, hy - hr * 0.75], [hx + hr * 0.82, hy], [hx + hr * 0.55, hy + hr * 0.45], [hx + hr * 0.35, hy + hr * 0.95], [fx - hr * 0.3, hy + hr * 0.98], [hx - hr * 0.62, hy + hr * 0.5]], { cor: [210, 196, 160], tom: 0.75, tex: 'osso', hach: 0.5 });
        for (const s of [-1, 1]) T(ctx, [[fx + s * hr * 0.32 - hr * 0.2, hy - hr * 0.12], [fx + s * hr * 0.32 + hr * 0.2, hy - hr * 0.15], [fx + s * hr * 0.32 + hr * 0.18, hy + hr * 0.15], [fx + s * hr * 0.32 - hr * 0.18, hy + hr * 0.16]], { cor: [20, 12, 8], tom: 0.05, hach: 0, realce: 0 }, 0.9);
        T(ctx, [[fx - hr * 0.06, hy + hr * 0.22], [fx + hr * 0.06, hy + hr * 0.22], [fx, hy + hr * 0.42]], { cor: [20, 12, 8], tom: 0.05, hach: 0, realce: 0 }, 0.3);
        for (let k = -3; k <= 3; k++) pena(ctx, [[fx + k * hr * 0.1, hy + hr * 0.6], [fx + k * hr * 0.1, hy + hr * 0.82]], 0.8, 0.8);
        pena(ctx, [[fx - hr * 0.4, hy + hr * 0.7], [fx + hr * 0.4, hy + hr * 0.7]], 0.8, 0.8);
        if (olhos.tipo === 'brilho') { olhoP(ctx, fx - hr * 0.32, hy, hr * 0.12, 'brilho', olhos.cor); olhoP(ctx, fx + hr * 0.32, hy, hr * 0.1, 'brilho', olhos.cor); }
        break;
      }
      case 'peixe': {
        T(ctx, [[hx + hr * 0.6, hy + hr * 0.6], [hx + hr * 0.9, hy - hr * 0.2], [hx + hr * 0.3, hy - hr * 1.0], [hx - hr * 0.6, hy - hr * 0.8], [hx - hr * 1.25, hy - hr * 0.1], [hx - hr * 1.3, hy + hr * 0.35], [hx - hr * 0.5, hy + hr * 0.9]], Object.assign({}, pO, { tex: 'escama', escala: 3.5 }));
        T(ctx, [[hx - hr * 0.5, hy - hr * 0.85], [hx - hr * 0.1, hy - hr * 1.7], [hx + hr * 0.5, hy - hr * 1.5], [hx + hr * 0.6, hy - hr * 0.9]], Object.assign({}, pO, { tom: 0.35 }), 0.5);
        for (let i = 0; i < 4; i++) pena(ctx, [[hx - hr * 0.3 + i * hr * 0.25, hy - hr * 0.95], [hx - hr * 0.1 + i * hr * 0.2, hy - hr * 1.6]], 0.7, 0.7);
        pena(ctx, [[hx - hr * 1.28, hy + hr * 0.25], [hx - hr * 0.4, hy + hr * 0.45], [hx + hr * 0.1, hy + hr * 0.35]], 1.5, 0.9);
        for (let k = 0; k < 5; k++) T(ctx, [[hx - hr * (1.15 - k * 0.2), hy + hr * 0.28], [hx - hr * (1.08 - k * 0.2), hy + hr * 0.5, 1], [hx - hr * (1.0 - k * 0.2), hy + hr * 0.3]], { cor: [230, 220, 190], tom: 0.8, hach: 0, cont: 0.5 }, 0.2);
        for (let k = 0; k < 3; k++) pena(ctx, [[hx + hr * (0.25 + k * 0.15), hy - hr * 0.1], [hx + hr * (0.2 + k * 0.15), hy + hr * 0.5]], 0.8, 0.7);
        olhoP(ctx, hx - hr * 0.55, hy - hr * 0.3, hr * 0.22, olhos.tipo === 'humano' ? 'fera' : olhos.tipo, [220, 200, 110]);
        break;
      }
      case 'semrosto': {
        T(ctx, [[hx - hr * 0.8, hy], [hx - hr * 0.7, hy - hr * 0.8], [hx, hy - hr * 1.05], [hx + hr * 0.72, hy - hr * 0.78], [hx + hr * 0.8, hy + hr * 0.1], [hx + hr * 0.45, hy + hr * 0.85], [hx, hy + hr * 1.05], [hx - hr * 0.5, hy + hr * 0.8]], { cor: [200, 204, 210], tom: 0.82, tex: 'metal', hach: 0.4 });
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; suave(ctx, hx - hr * 0.3, hy - hr * 0.3, hr * 0.35, hr * 0.5, -0.3, [255, 255, 255], QUADRO === 'piscar' ? 0.75 : 0.5); ctx.restore();
        pena(ctx, [[hx - hr * 0.7, hy + hr * 0.1], [hx + hr * 0.6, hy + hr * 0.2]], 1, 0.3);
        /* o rosto-espelho devolve um reflexo vago de quem olha */
        TE(ctx, hx - hr * 0.1, hy + hr * 0.15, hr * 0.32, hr * 0.42, 0, { cor: [120, 110, 100], tom: 0.5, alfa: 0.35, hach: 0, cont: 0, realce: 0 });
        for (let k = 0; k < 3; k++) pena(ctx, [[hx + hr * (0.1 + k * 0.2), hy - hr * 0.9], [hx + hr * (0.05 + k * 0.15) + r.f(-3, 3), hy + hr * r.f(0, 0.8)]], 0.6, 0.55);
        if (t.capuz) capuzFig(ctx, hx, hy, hr * 0.8, hr, t, r);
        if (t.coroa) coroaFig(ctx, hx, hy - hr * 0.95, hr * 0.85, t.coroa, r);
        break;
      }
      case 'chama': {
        chamas(ctx, hx, hy + hr * 0.8, hr * 0.9, hr * 2.8, r, 4);
        olhosPar(hy, hr * 0.32, hr * 0.13, 'brilho', [255, 240, 180]);
        break;
      }
      default: {
        /* cabeça humana e variantes (podre, carniçal, goblin, orc, ogro, troll, touro, lobo, lagarto, mumia, coral, sal, vidro, brasa, espantalho, capuz, elmo) */
        const esp = { carnical: [0.72, 1.12], goblin: [0.9, 0.85], ogro: [0.95, 0.95], troll: [0.85, 1.05], touro: [0.95, 1.0], lobo: [0.85, 0.95], lagarto: [0.8, 0.95], mumia: [0.78, 1.0] }[tipo] || [0.78, 1.0];
        const rx_ = hr * esp[0], ry = hr * esp[1];
        const animal = tipo === 'touro' || tipo === 'lobo' || tipo === 'lagarto';
        if (tipo === 'goblin' || tipo === 'carnical' || t.orelhasPontudas) for (const s of [-1, 1]) T(ctx, [[hx + s * rx_ * 0.8, hy - ry * 0.2], [hx + s * rx_ * (tipo === 'goblin' ? 2.1 : 1.6), hy - ry * (tipo === 'goblin' ? 0.35 : 0.6), 1], [hx + s * rx_ * 0.85, hy + ry * 0.2]], Object.assign({}, pO, { tom: (pO.tom || 0.5) - (s > 0 ? 0.12 : 0) }), 0.5);
        if (tipo === 'touro' || t.chifres) {
          const tc = t.chifres || 'touro';
          for (const s of [1, -1]) {
            const b0 = [hx + s * rx_ * 0.6, hy - ry * 0.65];
            const js = tc === 'carneiro' ? [[...b0, hr * 0.2], [b0[0] + s * hr * 0.6, b0[1] - hr * 0.35, hr * 0.17], [b0[0] + s * hr * 0.85, b0[1] + hr * 0.15, hr * 0.12], [b0[0] + s * hr * 0.55, b0[1] + hr * 0.45, hr * 0.04]]
              : tc === 'retos' ? [[...b0, hr * 0.13], [b0[0] + s * hr * 0.15, b0[1] - hr * 0.6, hr * 0.08], [b0[0] + s * hr * 0.25, b0[1] - hr * 1.1, hr * 0.02]]
              : [[...b0, hr * 0.18], [b0[0] + s * hr * 0.75, b0[1] - hr * 0.15, hr * 0.13], [b0[0] + s * hr * 1.05, b0[1] - hr * 0.75, hr * 0.03]];
            TT(ctx, js, { cor: [200, 186, 150], tom: s > 0 ? 0.5 : 0.68, hach: 0.5 });
          }
        }
        let cab;
        if (tipo === 'lobo') cab = [[hx + rx_ * 0.9, hy - ry * 0.1], [hx + rx_ * 0.5, hy - ry * 0.85], [hx - rx_ * 0.3, hy - ry * 0.8], [hx - rx_ * 0.9, hy - ry * 0.25], [hx - rx_ * 2.0, hy + ry * 0.05], [hx - rx_ * 2.05, hy + ry * 0.35], [hx - rx_ * 0.6, hy + ry * 0.8], [hx + rx_ * 0.6, hy + ry * 0.7]];
        else if (tipo === 'lagarto') cab = [[hx + rx_ * 0.9, hy - ry * 0.05], [hx + rx_ * 0.5, hy - ry * 0.75], [hx - rx_ * 0.5, hy - ry * 0.65], [hx - rx_ * 1.9, hy - ry * 0.05], [hx - rx_ * 1.95, hy + ry * 0.3], [hx - rx_ * 0.5, hy + ry * 0.7], [hx + rx_ * 0.6, hy + ry * 0.6]];
        else if (tipo === 'touro') cab = [[hx + rx_ * 0.8, hy - ry * 0.3], [hx + rx_ * 0.6, hy - ry * 0.85], [hx - rx_ * 0.5, hy - ry * 0.85], [hx - rx_ * 0.95, hy - ry * 0.1], [hx - rx_ * 1.35, hy + ry * 0.55], [hx - rx_ * 1.05, hy + ry * 1.0], [hx - rx_ * 0.1, hy + ry * 0.95], [hx + rx_ * 0.65, hy + ry * 0.4]];
        else cab = [[hx - rx_ * 0.95, hy - ry * 0.1], [hx - rx_ * 0.85, hy - ry * 0.78], [hx, hy - ry], [hx + rx_ * 0.85, hy - ry * 0.75], [hx + rx_ * 0.98, hy - ry * 0.05], [hx + rx_ * 0.7, hy + ry * 0.55], [hx + rx_ * 0.2, hy + ry * (tipo === 'ogro' || tipo === 'troll' ? 1.0 : 0.96)], [fx - rx_ * 0.2, hy + ry * (tipo === 'ogro' ? 1.05 : 0.98)], [hx - rx_ * 0.75, hy + ry * 0.55]];
        if (tipo === 'troll') cab.splice(8, 0, [fx - rx_ * 1.05, hy + ry * 0.15], [fx - rx_ * 0.9, hy + ry * 0.35]);
        const texCab = { mumia: 'faixas', coral: 'coral', sal: 'sal', vidro: 'vidro', brasa: 'brasa', podre: 'podre', espantalho: 'casca' }[tipo] || (animal && tipo !== 'touro' ? 'pelo' : tipo === 'lagarto' ? 'escama' : pO.tex);
        const corCab = tipo === 'espantalho' ? [176, 150, 100] : tipo === 'mumia' ? [190, 172, 130] : pO.cor;
        tinta(ctx, forma(cab, 0.85), Object.assign({}, pO, { cor: corCab, tex: texCab, tom: tipo === 'mumia' ? 0.6 : tipo === 'espantalho' ? 0.55 : pO.tom }));
        if (tipo === 'espantalho') {
          for (let k = 0; k < 9; k++) pena(ctx, [[hx - rx_ * 0.9 + k * rx_ * 0.22, hy + ry * 0.6], [hx - rx_ * 1.0 + k * rx_ * 0.25 + r.f(-3, 3), hy + ry * 1.25]], 0.8, 0.8, [150, 120, 60]);
          pena(ctx, [[fx - rx_ * 0.5, hy + ry * 0.4], [fx, hy + ry * 0.48], [fx + rx_ * 0.45, hy + ry * 0.38]], 1.2, 0.9); for (let k = -2; k <= 2; k++) pena(ctx, [[fx + k * rx_ * 0.2, hy + ry * 0.33], [fx + k * rx_ * 0.2, hy + ry * 0.55]], 0.8, 0.9);
          for (const s of [-1, 1]) { pena(ctx, [[fx + s * rx_ * 0.38 - 3, hy - 3], [fx + s * rx_ * 0.38 + 3, hy + 3]], 1.4, 0.95); pena(ctx, [[fx + s * rx_ * 0.38 + 3, hy - 3], [fx + s * rx_ * 0.38 - 3, hy + 3]], 1.4, 0.95); }
          if (olhos.tipo === 'brilho') olhosPar(hy, rx_ * 0.38, hr * 0.09, 'brilho', [255, 200, 90]);
          const aba = forma([[hx - rx_ * 1.8, hy - ry * 0.55], [hx, hy - ry * 0.8], [hx + rx_ * 1.7, hy - ry * 0.5], [hx + rx_ * 1.5, hy - ry * 0.35], [hx - rx_ * 1.6, hy - ry * 0.38]], 0.7);
          tinta(ctx, aba, { cor: [160, 130, 70], tom: 0.5, hach: 0.6 });
          T(ctx, [[hx - rx_ * 0.8, hy - ry * 0.6], [hx - rx_ * 0.6, hy - ry * 1.4], [hx + rx_ * 0.5, hy - ry * 1.45], [hx + rx_ * 0.8, hy - ry * 0.6]], { cor: [160, 130, 70], tom: 0.45, hach: 0.6 }, 0.7);
          break;
        }
        if (tipo === 'lobo') { for (const s of [1, -1]) T(ctx, [[hx + rx_ * (0.1 + s * 0.35), hy - ry * 0.7], [hx + rx_ * (0.25 + s * 0.4), hy - ry * 1.6, 1], [hx + rx_ * (0.55 + s * 0.35), hy - ry * 0.65]], Object.assign({}, pO, { tex: 'pelo', tom: (pO.tom || 0.5) - (s > 0 ? 0.12 : 0) }), 0.5); }
        /* cabelo */
        const cab_ = t.cabelo;
        if (cab_ && cab_.estilo !== 'careca' && !t.capuz && !t.elmo && !animal) {
          const cc = cab_.cor || [60, 44, 30];
          let pts = [[hx - rx_ * 1.02, hy - ry * 0.05], [hx - rx_ * 0.95, hy - ry * 0.85], [hx, hy - ry * 1.12], [hx + rx_ * 0.95, hy - ry * 0.82], [hx + rx_ * 1.04, hy - ry * 0.1], [hx + rx_ * 0.7, hy - ry * 0.45], [fx, hy - ry * 0.62], [hx - rx_ * 0.6, hy - ry * 0.45]];
          if (cab_.estilo === 'longo') pts = [[hx - rx_ * 1.05, hy + ry * 0.9], [hx - rx_ * 1.0, hy - ry * 0.85], [hx, hy - ry * 1.12], [hx + rx_ * 1.0, hy - ry * 0.82], [hx + rx_ * 1.15, hy + ry * 1.5], [hx + rx_ * 0.8, hy + ry * 1.6], [hx + rx_ * 0.75, hy - ry * 0.4], [fx, hy - ry * 0.6], [hx - rx_ * 0.7, hy - ry * 0.4], [hx - rx_ * 0.78, hy + ry * 0.9]];
          if (cab_.estilo === 'ralo') pts = serrilha(pts, 3, r, 2);
          tinta(ctx, forma(pts, 0.8), { cor: cc, tom: cab_.tom == null ? 0.3 : cab_.tom, tex: 'pelo', dir: 1.7, hach: 0.6 });
        }
        /* feições */
        const pr = olhos.tipo === 'brilho' ? 'brilho' : olhos.tipo;
        if (animal) {
          if (tipo === 'lobo' || tipo === 'lagarto') {
            pena(ctx, [[hx - rx_ * 2.0, hy + ry * 0.3], [hx - rx_ * 1.2, hy + ry * 0.45], [hx - rx_ * 0.4, hy + ry * 0.4]], 1.4, 0.9);
            for (let k = 0; k < 5; k++) T(ctx, [[hx - rx_ * (1.9 - k * 0.3), hy + ry * 0.32], [hx - rx_ * (1.8 - k * 0.3), hy + ry * 0.55, 1], [hx - rx_ * (1.7 - k * 0.3), hy + ry * 0.36]], { cor: [230, 220, 196], tom: 0.82, hach: 0, cont: 0.5 }, 0.2);
            TE(ctx, hx - rx_ * 2.0, hy + ry * 0.08, rx_ * 0.16, ry * 0.12, 0, { cor: [20, 14, 10], tom: 0.1, hach: 0 });
            olhoP(ctx, hx - rx_ * 0.65, hy - ry * 0.25, hr * 0.13, pr === 'humano' ? 'fera' : pr, olhos.cor || [230, 180, 60]);
          } else {
            TE(ctx, hx - rx_ * 1.1, hy + ry * 0.72, rx_ * 0.4, ry * 0.3, -0.3, Object.assign({}, pO, { tom: (pO.tom || 0.5) + 0.08 }));
            for (const s of [-1, 1]) TE(ctx, hx - rx_ * 1.1 + s * rx_ * 0.18, hy + ry * 0.74, rx_ * 0.07, ry * 0.05, 0, { cor: [20, 12, 8], tom: 0.1, hach: 0 });
            olhoP(ctx, hx - rx_ * 0.6, hy - ry * 0.15, hr * 0.12, pr === 'humano' ? 'fera' : pr, olhos.cor || [200, 60, 40]);
            olhoP(ctx, hx + rx_ * 0.25, hy - ry * 0.18, hr * 0.1, pr === 'humano' ? 'fera' : pr, olhos.cor || [200, 60, 40]);
          }
        } else {
          /* órbitas e sobrancelhas */
          for (const s of [-1, 1]) suave(ctx, fx + s * rx_ * 0.38, hy - ry * 0.05, rx_ * 0.32, ry * 0.16, 0, TINTA, tipo === 'podre' || tipo === 'carnical' || tipo === 'troll' ? 0.75 : 0.45);
          pena(ctx, [[fx - rx_ * 0.7, hy - ry * 0.22], [fx - rx_ * 0.12, hy - ry * 0.16 + (t.cenho ? 3 : 0)]], 1.5, 0.85);
          pena(ctx, [[fx + rx_ * 0.12, hy - ry * 0.16 + (t.cenho ? 3 : 0)], [fx + rx_ * 0.65, hy - ry * 0.22]], 1.4, 0.7);
          const ro = tipo === 'ogro' || tipo === 'troll' ? 0.07 : 0.1;
          if (tipo !== 'mumia' || r.sim(0.5)) olhosPar(hy - ry * 0.04, rx_ * 0.36, hr * ro, pr === 'brilho' ? 'brilho' : pr === 'vazio' ? 'vazio' : 'humano', olhos.cor);
          /* nariz */
          if (tipo === 'troll' || tipo === 'goblin') T(ctx, [[fx - rx_ * 0.05, hy - ry * 0.05], [fx - rx_ * (tipo === 'troll' ? 0.95 : 0.75), hy + ry * 0.38, 1], [fx + rx_ * 0.1, hy + ry * 0.3]], Object.assign({}, pO), 0.6);
          else if (tipo === 'carnical' || tipo === 'podre') { T(ctx, [[fx - rx_ * 0.08, hy + ry * 0.12], [fx + rx_ * 0.08, hy + ry * 0.12], [fx, hy + ry * 0.28]], { cor: [20, 12, 8], tom: 0.08, hach: 0, realce: 0 }, 0.4); }
          else pena(ctx, [[fx - rx_ * 0.06, hy - ry * 0.05], [fx - rx_ * 0.16, hy + ry * 0.28], [fx + rx_ * 0.08, hy + ry * 0.32]], 1.2, 0.8);
          /* boca */
          const by = hy + ry * 0.58;
          if (tipo === 'carnical' || t.bocaAberta || tipo === 'podre') {
            T(ctx, [[fx - rx_ * 0.45, by - 2], [fx + rx_ * 0.4, by - 2], [fx + rx_ * 0.3, by + ry * (tipo === 'carnical' ? 0.35 : 0.22)], [fx - rx_ * 0.35, by + ry * (tipo === 'carnical' ? 0.35 : 0.22)]], { cor: [30, 10, 8], tom: 0.08, hach: 0, realce: 0 }, 0.8);
            for (let k = 0; k < 6; k++) T(ctx, [[fx - rx_ * 0.38 + k * rx_ * 0.14, by - 2], [fx - rx_ * 0.33 + k * rx_ * 0.14, by + 3, 1], [fx - rx_ * 0.28 + k * rx_ * 0.14, by - 2]], { cor: [220, 210, 180], tom: 0.8, hach: 0, cont: 0.4 }, 0.2);
            if (tipo === 'carnical') TT(ctx, [[fx, by + ry * 0.2, 2.2], [fx - rx_ * 0.2, by + ry * 0.55, 1.6], [fx - rx_ * 0.1, by + ry * 0.75, 0.8]], { cor: [150, 60, 60], tom: 0.4, hach: 0.3 });
          } else pena(ctx, [[fx - rx_ * 0.32, by], [fx, by + (t.sorriso ? 2 : 0.6)], [fx + rx_ * 0.3, by - (t.sorriso ? 1 : 0)]], 1.3, 0.85);
          if (tipo === 'orc' || tipo === 'ogro' || tipo === 'troll') for (const s of [-1, 1]) T(ctx, [[fx + s * rx_ * 0.3 - 1.5, by + 1], [fx + s * rx_ * 0.32, by - ry * 0.32, 1], [fx + s * rx_ * 0.3 + 1.5, by + 1]], { cor: [230, 220, 190], tom: 0.82, hach: 0, cont: 0.5 }, 0.2);
          if (t.barba && !t.elmoFechado) { const bc = t.barba === true ? (t.cabelo && t.cabelo.cor) || [60, 44, 30] : t.barba; tinta(ctx, forma([[hx - rx_ * 0.9, hy + ry * 0.1], [hx - rx_ * 0.7, hy + ry * 0.9], [fx, hy + ry * (t.barbaLonga ? 2.1 : 1.35)], [hx + rx_ * 0.75, hy + ry * 0.85], [hx + rx_ * 0.92, hy + ry * 0.1], [hx + rx_ * 0.4, hy + ry * 0.55], [fx, hy + ry * 0.5], [hx - rx_ * 0.4, hy + ry * 0.55]], 0.8), { cor: bc, tom: 0.32, tex: 'pelo', dir: 1.65, hach: 0.6 }); }
        }
        if (t.capuz) capuzFig(ctx, hx, hy, rx_, ry, t, r);
        if (t.elmo) elmoFig(ctx, hx, hy, rx_, ry, fx, t, r);
        if (t.coroa) coroaFig(ctx, hx, hy - ry * 0.8, rx_ * 1.05, t.coroa, r);
        if (tipo === 'brasa' || t.coroaDerretida) { coroaFig(ctx, hx, hy - ry * 0.85, rx_ * 1.0, 'ouro', r); for (let k = 0; k < 4; k++) { const x = hx - rx_ * 0.6 + k * rx_ * 0.4; ctx.save(); ctx.globalCompositeOperation = 'lighter'; traco(ctx, [[x, hy - ry * 0.85], [x + r.f(-2, 2), hy - ry * 0.3 + r.f(0, ry * 0.5)]], 2.2, [255, 190, 60], 0.8); ctx.restore(); } }
      }
    }
  }
  function capuzFig(ctx, hx, hy, rx_, ry, t, r) {
    const c = t.capuzCor || t.roupaCor || [70, 56, 46];
    const ext = [[hx - rx_ * 1.5, hy + ry * 1.25], [hx - rx_ * 1.35, hy - ry * 0.4], [hx - rx_ * 0.6, hy - ry * 1.35], [hx + rx_ * 0.4, hy - ry * 1.45], [hx + rx_ * 1.4, hy - ry * 0.7], [hx + rx_ * 1.55, hy + ry * 0.5], [hx + rx_ * 1.2, hy + ry * 1.3]];
    const int = [[hx - rx_ * 0.85, hy + ry * 0.75], [hx - rx_ * 0.95, hy - ry * 0.25], [hx - rx_ * 0.35, hy - ry * 0.95], [hx + rx_ * 0.5, hy - ry * 0.85], [hx + rx_ * 0.85, hy - ry * 0.1], [hx + rx_ * 0.6, hy + ry * 0.75]];
    if (t.rostoSombra) { T(ctx, int, { cor: [16, 10, 8], tom: 0.04, hach: 0, realce: 0, cont: 0 }, 0.9); if (t.olhos && t.olhos.tipo === 'brilho') { olhoP(ctx, hx - rx_ * 0.45, hy - ry * 0.05, rx_ * 0.12, 'brilho', t.olhos.cor); olhoP(ctx, hx + rx_ * 0.1, hy - ry * 0.05, rx_ * 0.1, 'brilho', t.olhos.cor); } }
    tinta(ctx, anel(ext, int, 0.85), { cor: c, tom: t.capuzTom == null ? 0.36 : t.capuzTom, hach: 0.75 });
    pena(ctx, [[hx - rx_ * 0.9, hy - ry * 0.2], [hx - rx_ * 0.3, hy - ry * 1.0], [hx + rx_ * 0.6, hy - ry * 0.9]], 0.8, 0.5);
  }
  function elmoFig(ctx, hx, hy, rx_, ry, fx, t, r) {
    const mt = { cor: t.metalCor || [130, 132, 140], tom: 0.62, tex: 'metal', hach: 0.5 };
    const e = t.elmo;
    if (e === 'fechado') {
      T(ctx, [[hx - rx_ * 1.05, hy + ry * 0.85], [hx - rx_ * 1.1, hy - ry * 0.6], [hx - rx_ * 0.4, hy - ry * 1.15], [hx + rx_ * 0.5, hy - ry * 1.1], [hx + rx_ * 1.1, hy - ry * 0.5], [hx + rx_ * 1.05, hy + ry * 0.85], [fx, hy + ry * 1.05]], mt, 0.8);
      T(ctx, [[hx - rx_ * 1.0, hy - ry * 0.12], [hx + rx_ * 1.0, hy - ry * 0.1], [hx + rx_ * 1.0, hy + ry * 0.02], [hx - rx_ * 1.0, hy + ry * 0.0]], { cor: [14, 8, 6], tom: 0.04, hach: 0, realce: 0 }, 0.2);
      pena(ctx, [[fx, hy - ry * 1.1], [fx - 1, hy + ry * 1.0]], 1.2, 0.7);
      for (let k = 0; k < 4; k++) TE(ctx, fx - rx_ * 0.3 + k * rx_ * 0.2, hy + ry * 0.45, 1.2, 1.2, 0, { cor: [10, 6, 4], tom: 0.05, hach: 0, realce: 0, cont: 0 });
      if (t.olhos && t.olhos.tipo === 'brilho') { olhoP(ctx, fx - rx_ * 0.4, hy - ry * 0.05, rx_ * 0.1, 'brilho', t.olhos.cor); olhoP(ctx, fx + rx_ * 0.3, hy - ry * 0.05, rx_ * 0.09, 'brilho', t.olhos.cor); }
      if (t.crista) TT(ctx, [[hx, hy - ry * 1.1, rx_ * 0.18], [hx + rx_ * 0.9, hy - ry * 1.5, rx_ * 0.14], [hx + rx_ * 2.0, hy - ry * 0.8, rx_ * 0.05]], { cor: t.crista, tom: 0.32, hach: 0.6 });
      return;
    }
    if (e === 'chapeu') { T(ctx, [[hx - rx_ * 1.9, hy - ry * 0.45], [hx, hy - ry * 0.78], [hx + rx_ * 1.9, hy - ry * 0.4], [hx + rx_ * 1.5, hy - ry * 0.25], [hx - rx_ * 1.6, hy - ry * 0.28]], mt, 0.6); T(ctx, [[hx - rx_ * 0.95, hy - ry * 0.5], [hx - rx_ * 0.8, hy - ry * 1.2], [hx + rx_ * 0.8, hy - ry * 1.2], [hx + rx_ * 0.95, hy - ry * 0.5]], mt, 0.8); return; }
    T(ctx, [[hx - rx_ * 1.06, hy - ry * 0.3], [hx - rx_ * 0.85, hy - ry * 0.95], [hx, hy - ry * 1.25, 1], [hx + rx_ * 0.85, hy - ry * 0.95], [hx + rx_ * 1.06, hy - ry * 0.3]], mt, 0.8);
    T(ctx, [[fx - 1.6, hy - ry * 0.35], [fx + 1.6, hy - ry * 0.35], [fx + 1.4, hy + ry * 0.25], [fx - 1.4, hy + ry * 0.25]], mt, 0.2);
  }
  function coroaFig(ctx, x, y, w, tipo, r) {
    const c = { ferro: [80, 80, 86], ouro: [200, 156, 70], gelo: [210, 230, 240], coral: [210, 120, 100], prata: [200, 200, 208], galhos: [96, 72, 44], ossos: [220, 210, 180] }[tipo] || [200, 156, 70];
    if (tipo === 'galhos') { for (let k = 0; k < 5; k++) { const x0 = x - w * 0.8 + k * w * 0.4; TT(ctx, [[x0, y + 4, 2.2], [x0 + r.f(-6, 6), y - r.f(12, 22), 1.4], [x0 + r.f(-12, 12), y - r.f(26, 40), 0.5]], { cor: c, tom: 0.38, hach: 0.5 }); } return; }
    const pts = [[x - w, y + 5]], n = tipo === 'coral' || tipo === 'gelo' ? 7 : 5;
    for (let i = 0; i <= n * 2; i++) { const u = i / (n * 2), xx = lerp(x - w, x + w, u), hh = i % 2 ? (tipo === 'gelo' ? r.f(10, 26) : tipo === 'coral' ? r.f(8, 18) : tipo === 'ferro' ? 14 : 10) : 0; pts.push([xx, y - 3 - hh, 1]); }
    pts.push([x + w, y + 5]);
    T(ctx, pts, { cor: c, tom: tipo === 'ferro' ? 0.45 : 0.7, tex: tipo === 'coral' ? 'coral' : 'metal', hach: 0.4 }, 0.3);
    if (tipo === 'ouro' || tipo === 'gelo') brilho(ctx, x - w * 0.4, y - 4, 3, tipo === 'gelo' ? [220, 240, 255] : [255, 210, 120], 0.5);
  }

  /* ---------- montagem da prancha ---------- */
  function prancha(ctx, id, m) {
    const P = classificar(id, m);
    const r = Rng(hash('prancha|' + id));
    RP = r.sub('tex');
    const t0 = PERF ? performance.now() : 0;
    papel(ctx, r.sub('papel'));
    if (P.chefe || P.atm) atmosfera(ctx, P, r.sub('atm'));
    chaoPrancha(ctx, r.sub('chao'));
    const t1 = PERF ? performance.now() : 0;
    const plano = PLANOS[P.plano] || PLANOS.bipede;
    try { plano(ctx, P, r.sub('criatura')); } catch (e) { if (typeof console !== 'undefined') console.warn('RETRATOS prancha', id, e); }
    if (P.frente) P.frente(ctx, P, r.sub('frente'));
    const t2 = PERF ? performance.now() : 0;
    moldura(ctx, m.n, P);
    cobrir(ctx, 'grao', 'overlay', 0.08, r.f(0, 128), r.f(0, 128), 1);
    if (PERF) PERF.push({ id, fundo: t1 - t0, criatura: t2 - t1, moldura: performance.now() - t2 });
    RP = null;
  }
  const MOTIVOS = {};
  const ESC_TAM = { mi: 0.62, pe: 0.78, me: 0.9, gr: 1, en: 1.06, ga: 1.1 };
  /* adereços da figura: atrás do corpo, junto da cabeça e na frente */
  function extrasFig(ctx, t, J, u, r, fase) {
    const [hx, hy] = J.cab, hr = u * 0.5;
    if (fase === 'tras') {
      if (t.estaca) { T(ctx, [[166, CHAO + 4], [170, CHAO - t.alt - 10], [178, CHAO - t.alt - 10], [176, CHAO + 4]], { cor: [100, 76, 50], tom: 0.38, tex: 'casca' }, 0.3); T(ctx, [[60, J.oE[1] - 6], [262, J.oD[1] - 8], [262, J.oD[1] + 4], [60, J.oE[1] + 6]], { cor: [100, 76, 50], tom: 0.36, tex: 'casca' }, 0.3); }
      if (t.moldura) { const f = anel([[92, 40], [228, 40], [232, 300], [88, 300]], [[104, 52], [216, 52], [220, 288], [100, 288]], 0.15); tinta(ctx, f, { cor: [150, 120, 70], tom: 0.55, tex: 'metal' }); ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = rgba([200, 220, 230]); ctx.fillRect(104, 52, 112, 236); ctx.restore(); for (let i = 0; i < 6; i++) pena(ctx, [[r.f(104, 216), r.f(52, 288)], [r.f(104, 216), r.f(52, 288)]], 0.7, 0.5); }
      if (t.aljava) { TT(ctx, [[J.oD[0] + u * 0.2, J.oD[1] + u * 1.4, u * 0.2], [J.oD[0] + u * 0.6, J.oD[1] - u * 0.8, u * 0.2]], { cor: [100, 66, 40], tom: 0.35 }); for (let i = 0; i < 4; i++) pena(ctx, [[J.oD[0] + u * 0.55 + i * 2, J.oD[1] - u * 0.8], [J.oD[0] + u * 0.7 + i * 3, J.oD[1] - u * 1.4]], 1.2, 0.9); }
      if (t.besta) arma(ctx, 'besta', J.oD[0] + u * 0.3, J.oD[1] + u * 0.6, -PI / 2 + 0.3, u * 2);
      if (t.nevoa) for (let i = 0; i < 6; i++) suave(ctx, r.f(40, 280), r.f(CHAO - 80, CHAO + 10), r.f(40, 80), r.f(10, 22), 0, [210, 214, 206], r.f(0.12, 0.25));
      if (t.chamasDentro || t.chamasCorpo) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; suave(ctx, J.pesc[0], J.oE[1] + u * 1.5, u * 2.2, u * 3, 0, [255, 110, 30], QUADRO === 'piscar' ? 0.32 : 0.24); ctx.restore(); }
      const pO = Object.assign({ cor: [150, 120, 96], tom: 0.5, hach: 0.55 }, t.pele || {});
      /* a sombra na parede, maior que ele, com a faca já erguida */
      if (t.sombraFaca) {
        const sx = J.cab[0] + u * 1.9, sy = J.cab[1] - u * 0.2, so = { cor: [20, 14, 18], tom: 0.03, hach: 0, realce: 0, cont: 0, mancha: 0, alfa: 0.62 };
        T(ctx, [[sx - u * 0.55, sy], [sx - u * 0.5, sy - u * 0.75], [sx + u * 0.3, sy - u * 0.85], [sx + u * 0.55, sy - u * 0.1], [sx + u * 1.3, sy + u * 0.9], [sx + u * 1.6, sy + u * 3.2], [sx + u * 1.1, CHAO - 2], [sx - u * 1.1, CHAO - 2], [sx - u * 1.4, sy + u * 1.4], [sx - u * 0.9, sy + u * 0.7]], so, 0.7);
        TT(ctx, [[sx + u * 0.9, sy + u * 0.9, u * 0.3], [sx + u * 1.8, sy - u * 0.2, u * 0.24], [sx + u * 1.9, sy - u * 1.3, u * 0.2]], so);
        T(ctx, [[sx + u * 1.8, sy - u * 1.35], [sx + u * 2.25, sy - u * 2.9, 1], [sx + u * 2.05, sy - u * 1.3]], Object.assign({}, so, { alfa: 0.75 }), 0.2);
      }
      /* cacos de espelho em auréola, girando devagar */
      if (t.cacos) for (let i = 0; i < 14; i++) {
        const a = i / 14 * TAU + (QUADRO === 'piscar' ? 0.06 : 0), d = u * (1.5 + (i % 3) * 0.3), x = J.cab[0] + Math.cos(a) * d, y = J.cab[1] + Math.sin(a) * d * 0.95, s = u * (0.18 + (i % 4) * 0.05);
        caco(ctx, x, y, s * 1.3, a + PI / 2 + (i % 2 ? 0.5 : -0.4), i % 4 === (QUADRO === 'piscar' ? 1 : 0));
      }
      /* cabelo branco que desce até o chão e se espalha */
      if (t.cabeloChao) {
        const cc = (t.cabelo && t.cabelo.cor) || [230, 226, 216];
        T(ctx, [[J.cab[0] - u * 0.5, J.cab[1] - u * 0.3], [J.cab[0] + u * 0.6, J.cab[1] - u * 0.2], [J.oD[0] + u * 0.8, J.oD[1] + u * 2], [J.oD[0] + u * 1.4, CHAO - u * 0.8], [J.oD[0] + u * 3.0, CHAO + 4], [J.oE[0] - u * 2.4, CHAO + 4], [J.oE[0] - u * 0.6, CHAO - u * 1.2], [J.oE[0] - u * 0.4, J.oE[1] + u * 1.4]], { cor: cc, tom: 0.72, tex: 'pelo', dir: 1.55, hach: 0.4 }, 0.8);
        for (let i = 0; i < 18; i++) { const x0 = lerp(J.oE[0] - u * 2.2, J.oD[0] + u * 2.8, i / 17); pena(ctx, [[lerp(J.cab[0] - u * 0.3, J.cab[0] + u * 0.4, i / 17), J.cab[1]], [lerp(x0, J.cab[0], 0.5), lerp(CHAO, J.cab[1], 0.45)], [x0, CHAO + r.f(-2, 4)]], 0.6, 0.35); }
      }
      /* corpos costurados: cabeças e braços a mais saindo dos ombros e dos flancos */
      if (t.cabecasExtra) for (let i = 0; i < t.cabecasExtra; i++) {
        const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), o = s < 0 ? J.oE : J.oD, hr = u * 0.42 * (t.cabExtraEsc || 1), x = o[0] + s * u * (0.2 + k * 0.55) - (t.cabExtraEsc ? u * 0.15 : 0), y = o[1] - u * (0.45 - k * 0.2) - (t.cabExtraEsc ? u * 0.25 : 0);
        const cO = Object.assign({}, pO, { tom: (pO.tom || 0.5) - (s > 0 ? 0.12 : 0.02) });
        TE(ctx, x, y, hr * 0.78, hr, s * 0.5, cO);
        if (t.geada) suave(ctx, x, y - hr * 0.6, hr * 0.7, hr * 0.3, 0, [240, 248, 255], 0.5);
        if (t.cabExtraViva && QUADRO !== 'piscar') { olhoP(ctx, x - hr * 0.3, y - hr * 0.1, hr * 0.12, 'humano'); olhoP(ctx, x + hr * 0.25, y - hr * 0.1, hr * 0.11, 'humano'); pena(ctx, [[x - hr * 0.5, y - hr * 0.3], [x - hr * 0.1, y - hr * 0.22]], 1.2, 0.85); }
        else if (QUADRO === 'piscar' && i === 0 && !t.cabExtraViva) { olhoP(ctx, x - hr * 0.3, y - hr * 0.1, hr * 0.16, 'humano'); olhoP(ctx, x + hr * 0.25, y - hr * 0.1, hr * 0.14, 'humano'); }
        else { pena(ctx, [[x - hr * 0.45, y - hr * 0.1], [x - hr * 0.15, y - hr * 0.05]], 0.9, 0.85); pena(ctx, [[x + hr * 0.1, y - hr * 0.05], [x + hr * 0.4, y - hr * 0.1]], 0.9, 0.85); }
        TE(ctx, x - hr * 0.05, y + hr * 0.45, hr * 0.22, hr * 0.14, 0, { cor: [20, 8, 6], tom: 0.06, hach: 0, realce: 0, cont: 0 });
        pena(ctx, [[x - hr * 0.7, y + hr * 0.75], [x + hr * 0.6, y + hr * 0.8]], 0.8, 0.8);
        for (let q = -2; q <= 2; q++) pena(ctx, [[x + q * hr * 0.25, y + hr * 0.68], [x + q * hr * 0.25, y + hr * 0.9]], 0.6, 0.8);
      }
      if (t.bracosExtra) for (let i = 0; i < t.bracosExtra; i++) {
        const s = i % 2 ? 1 : -1, k = Math.floor(i / 2), o = [s < 0 ? J.oE[0] + u * 0.3 : J.oD[0] - u * 0.3, J.oE[1] + u * (0.9 + k * 0.9)];
        const c1 = [o[0] + s * u * (1.1 + k * 0.2), o[1] + u * (0.2 - k * 0.5)], m1 = [c1[0] + s * u * (0.6 + k * 0.3), c1[1] + u * (k % 2 ? -0.9 : 0.9)];
        const aO = Object.assign({}, pO, { tom: (pO.tom || 0.5) - 0.14, sombra: 1.25 });
        TT(ctx, [[o[0], o[1], u * 0.24], [c1[0], c1[1], u * 0.18], [m1[0], m1[1], u * 0.14]], aO);
        TE(ctx, m1[0], m1[1], u * 0.2, u * 0.17, 0, aO);
        for (let q = -1; q <= 2; q++) pena(ctx, [[m1[0], m1[1]], [m1[0] + s * u * 0.35 + q * 2, m1[1] + u * 0.12 + q * 3]], 1.2, 0.85);
      }
      return;
    }
    if (fase === 'cabeca') {
      if (t.lencoBoca) T(ctx, [[hx - hr * 0.95, hy + hr * 0.05], [hx + hr * 0.85, hy], [hx + hr * 0.7, hy + hr * 0.85], [hx - hr * 0.2, hy + hr * 1.05], [hx - hr * 0.8, hy + hr * 0.7]], { cor: t.lencoCor || [70, 40, 34], tom: 0.35, hach: 0.6 }, 0.6);
      if (t.chapeu) { T(ctx, [[hx - hr * 1.7, hy - hr * 0.45], [hx, hy - hr * 0.75], [hx + hr * 1.7, hy - hr * 0.4], [hx + hr * 1.3, hy - hr * 0.25], [hx - hr * 1.4, hy - hr * 0.3]], { cor: [44, 36, 30], tom: 0.3 }, 0.6); T(ctx, [[hx - hr * 0.8, hy - hr * 0.5], [hx - hr * 0.7, hy - hr * 1.3], [hx + hr * 0.7, hy - hr * 1.25], [hx + hr * 0.8, hy - hr * 0.5]], { cor: [44, 36, 30], tom: 0.3 }, 0.7); if (t.pena_chapeu !== 0) TT(ctx, [[hx + hr * 0.5, hy - hr * 1.1, 2], [hx + hr * 1.4, hy - hr * 1.9, 1.5], [hx + hr * 2.0, hy - hr * 2.0, 0.5]], { cor: [150, 40, 30], tom: 0.4, tex: 'pena' }); }
      if (t.gorro) T(ctx, [[hx - hr * 0.85, hy - hr * 0.4], [hx - hr * 0.7, hy - hr * 1.05], [hx, hy - hr * 1.2], [hx + hr * 0.8, hy - hr * 0.9], [hx + hr * 0.9, hy - hr * 0.4]], { cor: [110, 46, 36], tom: 0.4 }, 0.8);
      if (t.capacete) { T(ctx, [[hx - hr * 0.95, hy - hr * 0.35], [hx - hr * 0.8, hy - hr * 1.0], [hx, hy - hr * 1.15], [hx + hr * 0.85, hy - hr * 0.95], [hx + hr * 0.95, hy - hr * 0.35]], { cor: [120, 100, 70], tom: 0.45, tex: 'metal' }, 0.8); if (t.lanterna) { TE(ctx, hx - hr * 0.4, hy - hr * 0.9, hr * 0.22, hr * 0.2, 0, { cor: [200, 180, 120], tom: 0.7 }); brilho(ctx, hx - hr * 0.5, hy - hr * 0.9, hr * (QUADRO === 'piscar' ? 1.6 : 1.2), [255, 200, 110], 0.6); } }
      if (t.cicatriz) { traco(ctx, [[hx - hr * 0.55, hy - hr * 0.45], [hx - hr * 0.2, hy + hr * 0.35]], 1.6, [220, 180, 160], 0.75); pena(ctx, [[hx - hr * 0.52, hy - hr * 0.42], [hx - hr * 0.17, hy + hr * 0.38]], 0.6, 0.6); }
      if (t.cobrasCabelo) for (let i = 0; i < 9; i++) { const a = PI + 0.2 + i / 8 * (PI - 0.4), x0 = hx + Math.cos(a) * hr * 0.8, y0 = hy + Math.sin(a) * hr * 0.9; const x1 = x0 + Math.cos(a) * hr * 0.9 + r.f(-4, 4), y1 = y0 + Math.sin(a) * hr * 0.9 - 4; TT(ctx, [[x0, y0, 2.4], [lerp(x0, x1, 0.5) + r.f(-4, 4), lerp(y0, y1, 0.5), 2], [x1, y1, 1.6]], { cor: [90, 110, 60], tom: 0.45, tex: 'escama', escala: 2.5 }); olhoP(ctx, x1 - 1, y1, 0.8, 'fera', [230, 200, 60]); }
      if (t.cabeloFolhas) for (let i = 0; i < 14; i++) { const a = PI + i / 13 * PI, x = hx + Math.cos(a) * hr * r.f(0.8, 1.3), y = hy + Math.sin(a) * hr * r.f(0.8, 1.2) + (i % 3) * 6; TE(ctx, x, y, r.f(4, 7), r.f(2.5, 4), a, { cor: r.pick([[90, 120, 56], [120, 130, 60], [70, 96, 46]]), tom: 0.45, hach: 0.4 }); }
      if (t.geada) for (let i = 0; i < 10; i++) suave(ctx, hx + r.g() * hr, hy + r.g() * hr * 0.8, r.f(1, 3), r.f(1, 3), 0, [240, 248, 255], 0.6);
      /* touca branca de irmã por baixo do capuz, emoldurando o rosto */
      if (t.toucaBranca) {
        const fx = hx - hr * 0.2, ext = [[hx - hr * 0.95, hy + hr * 0.9], [hx - hr * 0.98, hy - hr * 0.3], [hx - hr * 0.4, hy - hr * 0.98], [hx + hr * 0.5, hy - hr * 0.9], [hx + hr * 0.92, hy - hr * 0.1], [hx + hr * 0.7, hy + hr * 0.9]];
        const int = [[fx - hr * 0.55, hy + hr * 0.6], [fx - hr * 0.62, hy - hr * 0.1], [fx - hr * 0.2, hy - hr * 0.62], [fx + hr * 0.45, hy - hr * 0.58], [fx + hr * 0.68, hy], [fx + hr * 0.45, hy + hr * 0.65], [fx, hy + hr * 0.85]];
        tinta(ctx, anel(ext, int, 0.85), { cor: [226, 220, 204], tom: 0.82, hach: 0.4 });
      }
      if (t.presas) { const hR = u * 0.54 * (t.cabecaEsc || 1), rl = hR * 0.85, yl = hR * 0.95; for (const s of [0, 1]) T(ctx, [[hx - rl * (1.45 - s * 0.35), hy + yl * 0.42], [hx - rl * (1.75 - s * 0.3), hy - yl * 0.1, 1], [hx - rl * (1.3 - s * 0.35), hy + yl * 0.38]], { cor: [232, 222, 196], tom: s ? 0.66 : 0.84, hach: 0.2, cont: 0.6 }, 0.4); }
      if (t.brinco) { TE(ctx, hx + hr * 0.7, hy + hr * 0.35, hr * 0.12, hr * 0.16, 0, { cor: [210, 170, 80], tom: 0.72, tex: 'metal', hach: 0, cont: 0.6 }); brilho(ctx, hx + hr * 0.66, hy + hr * 0.3, 1.4, [255, 220, 140], 0.6); }
      /* a máscara que sorri, um pouco torta, deixando ver a beira do rosto */
      if (t.mascara) {
        const mx = hx - hr * 0.3, my = hy + hr * 0.05;
        const f = T(ctx, [[mx - hr * 0.62, my - hr * 0.2], [mx - hr * 0.5, my - hr * 0.78], [mx + hr * 0.2, my - hr * 0.95], [mx + hr * 0.72, my - hr * 0.55], [mx + hr * 0.7, my + hr * 0.35], [mx + hr * 0.25, my + hr * 0.92], [mx - hr * 0.35, my + hr * 0.75]], { cor: [236, 228, 212], tom: 0.88, hach: 0.25, cont: 0.8 }, 0.85);
        for (const s of [-1, 1]) { T(ctx, [[mx + s * hr * 0.3 - hr * 0.17, my - hr * 0.18], [mx + s * hr * 0.3, my - hr * 0.3], [mx + s * hr * 0.3 + hr * 0.17, my - hr * 0.16], [mx + s * hr * 0.3, my - hr * 0.08]], { cor: [12, 8, 6], tom: 0.04, hach: 0, realce: 0 }, 0.6); if (QUADRO === 'piscar') olhoP(ctx, mx + s * hr * 0.3, my - hr * 0.17, hr * 0.05, 'brilho', [255, 230, 200]); }
        pena(ctx, [[mx - hr * 0.42, my + hr * 0.3], [mx - hr * 0.2, my + hr * 0.52], [mx + hr * 0.2, my + hr * 0.52], [mx + hr * 0.45, my + hr * 0.26]], 1.5, 0.95);
        for (const s of [-1, 1]) pena(ctx, [[mx + s * hr * 0.42, my + hr * 0.18], [mx + s * hr * 0.5, my + hr * 0.36]], 0.8, 0.7);
        guache(ctx, [[mx - hr * 0.4, my - hr * 0.6], [mx - hr * 0.1, my - hr * 0.8]], 1.6, 0.6);
        pena(ctx, [[mx + hr * 0.7, my - hr * 0.2], [hx + hr * 0.95, hy - hr * 0.3]], 0.9, 0.8);
      }
      return;
    }
    /* frente */
    if (t.moscas) for (let i = 0; i < 22; i++) { const x = r.f(70, 260), y = r.f(40, 260); ctx.fillStyle = rgba(TINTA, 0.85); ctx.beginPath(); ctx.ellipse(x, y, 1.6, 1.1, r.f(0, 3), 0, TAU); ctx.fill(); pena(ctx, [[x - 2, y - 1.5], [x, y - 3.2], [x + 2, y - 1.5]], 0.5, 0.45); }
    if (t.pustulas) for (let i = 0; i < 16; i++) { const x = hx + r.f(-u * 1.1, u * 1.1), y = r.f(hy, J.qE[1]); TE(ctx, x, y, r.f(1.5, 3), r.f(1.5, 3), 0, { cor: [190, 180, 90], tom: 0.7, hach: 0, cont: 0.6 }); }
    if (t.algas) for (let i = 0; i < 9; i++) { const x = lerp(J.oE[0], J.oD[0], r()), y = r.f(J.oE[1], J.qE[1]); pena(ctx, [[x, y], [x + r.f(-6, 6), y + r.f(10, 20)], [x + r.f(-10, 10), y + r.f(24, 44)]], 1.6, 0.8, [40, 70, 40]); }
    if (t.pinga) for (let i = 0; i < 12; i++) { const x = r.f(J.oE[0] - u, J.oD[0] + u), y = r.f(J.oE[1], CHAO - 20); pena(ctx, [[x, y], [x, y + r.f(4, 9)]], 0.9, 0.6, [60, 90, 100]); guache(ctx, [[x - 0.5, y], [x - 0.5, y + 2]], 0.6, 0.6); }
    if (t.coralCorpo) for (let i = 0; i < 18; i++) { const x = lerp(J.oE[0] - u * 0.3, J.oD[0] + u * 0.3, r()), y = r.f(J.oE[1] - u * 0.3, J.qE[1] + u * 0.6), s = r.f(2, 5); TE(ctx, x, y, s, s * r.f(0.7, 1.3), r.f(0, 3), { cor: r.pick([[210, 130, 110], [226, 210, 196], [190, 100, 90]]), tom: 0.66, tex: 'coral', hach: 0.3, cont: 0.7 }); }
    if (t.chamasCorpo) {
      /* chamas lambendo os ombros e a coroa, e brasas nas rachaduras: arde por dentro, não é uma fogueira */
      const rr = Rng(hash('chamas|' + t.alt));
      chamas(ctx, J.oE[0] + u * 0.15, J.oE[1] + u * 0.05, u * 0.42, u * 1.0, rr, 3, 0.55); chamas(ctx, J.oD[0] - u * 0.15, J.oD[1] + u * 0.05, u * 0.36, u * 0.8, rr, 3, 0.45);
      chamas(ctx, J.cab[0], J.cab[1] - hr * 0.7, hr * 0.55, hr * 1.7, rr, 3, 0.6);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 9; i++) { let x = lerp(J.oE[0], J.oD[0], rr()), y = lerp(J.oE[1] + u * 0.4, J.qE[1] + u * 0.8, rr()); const pts = [[x, y]]; for (let k = 0; k < 3; k++) { x += rr.f(-7, 7); y += rr.f(3, 9); pts.push([x, y]); } traco(ctx, pts, 1.3, [255, 150, 50], QUADRO === 'piscar' ? 0.85 : 0.65); }
      ctx.restore();
    }
    if (t.chamasDentro) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) suave(ctx, lerp(J.oE[0], J.oD[0], r()), r.f(J.oE[1], J.qE[1]), u * 0.6, u * 0.6, 0, [255, 120, 30], QUADRO === 'piscar' ? 0.45 : 0.32); ctx.restore(); }
    if (t.argola) { const f = anel([[J.pesc[0] - u * 0.55, J.pesc[1] - 2], [J.pesc[0], J.pesc[1] - u * 0.25], [J.pesc[0] + u * 0.55, J.pesc[1] - 2], [J.pesc[0], J.pesc[1] + u * 0.3]], [[J.pesc[0] - u * 0.35, J.pesc[1] - 1], [J.pesc[0], J.pesc[1] - u * 0.1], [J.pesc[0] + u * 0.35, J.pesc[1] - 1], [J.pesc[0], J.pesc[1] + u * 0.15]]); tinta(ctx, f, { cor: [90, 80, 70], tom: 0.4, tex: 'metal' }); }
    if (t.sinoMao) sinoP(ctx, J.mE[0] - 2, J.mE[1] + 10, u * 0.35);
    if (t.rede) arma(ctx, 'rede', J.oD[0], J.oD[1] + u * 0.5, 0.5, u * 1.6);
    if (t.frascos) for (let i = 0; i < 3; i++) { const x = J.oE[0] + i * u * 0.6, y = J.qE[1] - u * 0.2; T(ctx, [[x - 3, y], [x - 4, y - 10], [x - 1.5, y - 13], [x + 1.5, y - 13], [x + 4, y - 10], [x + 3, y]], { cor: [180, 210, 200], tom: 0.7, tex: 'vidro' }, 0.6); suave(ctx, x, y - 4, 3, 3, 0, [170, 30, 30], 0.7); }
    if (t.saco) T(ctx, [[J.oD[0] + u * 0.2, J.oD[1]], [J.oD[0] + u * 1.2, J.oD[1] + u * 0.6], [J.oD[0] + u * 1.4, J.oD[1] + u * 2.0], [J.oD[0] + u * 0.6, J.oD[1] + u * 2.4], [J.oD[0] + u * 0.1, J.oD[1] + u * 1.5]], { cor: [150, 126, 84], tom: 0.5, tex: 'casca' }, 0.8);
    if (t.areia) for (let i = 0; i < 30; i++) { ctx.fillStyle = rgba([190, 160, 110], r.f(0.3, 0.7)); ctx.beginPath(); ctx.arc(r.f(60, 260), r.f(CHAO - 30, CHAO + 8), r.f(0.5, 1.5), 0, TAU); ctx.fill(); }
    if (t.rachado) for (let i = 0; i < 6; i++) { let x = lerp(J.oE[0], J.oD[0], r()), y = r.f(J.oE[1], J.qE[1]); const pts = [[x, y]]; for (let k = 0; k < 4; k++) { x += r.f(-8, 8); y += r.f(2, 9); pts.push([x, y]); } pena(ctx, pts, 0.8, 0.8, TINTA, 0); guache(ctx, pts.map(p => [p[0] - 1, p[1]]), 0.6, 0.5); }
    if (t.joias) for (let i = 0; i < 5; i++) brilho(ctx, J.pesc[0] - u * 0.4 + i * u * 0.2, J.pesc[1] + u * 0.35, 2, [255, 220, 150], 0.6);
    if (t.flores) for (let i = 0; i < 10; i++) { const x = lerp(J.oE[0] - u * 0.3, J.oD[0] + u * 0.3, r()), y = r.f(J.cab[1] - hr, J.qE[1]); for (let k = 0; k < 5; k++) TE(ctx, x + Math.cos(k * 1.26) * 2.6, y + Math.sin(k * 1.26) * 2.6, 2, 1.4, k * 1.26, { cor: r.pick([[220, 200, 200], [230, 210, 150], [200, 150, 170]]), tom: 0.8, hach: 0, cont: 0.4 }); }
    if (t.sujo) suave(ctx, J.qE[0], J.qE[1] + u, u * 1.4, u * 1.4, 0, [50, 36, 22], 0.25);
    /* ratos aos pés, de perfil, uns por cima dos outros */
    if (t.ratosPe) for (let i = 0; i < 9; i++) {
      const x = r.f(56, 270), y = CHAO + r.f(-6, 8), s = r.f(0.8, 1.2), d = r.sim(0.5) ? 1 : -1, o = { cor: [86, 76, 66], tom: r.f(0.28, 0.4), tex: 'pelo', dir: 2.9, hach: 0.5 };
      TE(ctx, x, y - 6 * s, 11 * s, 6 * s, 0, o);
      T(ctx, [[x - d * 8 * s, y - 9 * s], [x - d * 17 * s, y - 5 * s, 1], [x - d * 8 * s, y - 2 * s]], o, 0.4);
      pena(ctx, [[x + d * 10 * s, y - 4 * s], [x + d * 18 * s, y - 2 * s], [x + d * 24 * s, y - 7 * s]], 1, 0.8, [120, 90, 80]);
      olhoP(ctx, x - d * 11 * s, y - 7 * s, 0.9, 'brilho', [255, 120, 80]);
    }
    /* os fios que saem dos dedos e vão para a roda */
    if (t.fios) for (let i = 0; i < 6; i++) traco(ctx, [[J.mE[0], J.mE[1]], [lerp(J.mE[0], 236, 0.5), lerp(J.mE[1], 196, 0.5) + 10 + i * 3], [236 + Math.cos(i) * 20, 196 + Math.sin(i) * 20]], 0.7, [240, 230, 200], 0.65);
    if (t.perolas) for (let i = 0; i < 9; i++) { const u2 = i / 8; TE(ctx, lerp(J.pesc[0] - u * 0.5, J.pesc[0] + u * 0.5, u2), J.pesc[1] + u * 0.25 + Math.sin(u2 * PI) * u * 0.4, 1.8, 1.8, 0, { cor: [232, 228, 216], tom: 0.9, hach: 0, cont: 0.5 }); }
    /* símbolo sagrado ao peito: o sino partido da Ordem */
    if (t.simbolo) { const x = J.pesc[0] - u * 0.1, y = J.pesc[1] + u * 0.9; pena(ctx, [[J.pesc[0] - u * 0.35, J.pesc[1] + u * 0.1], [x, y - u * 0.25], [J.pesc[0] + u * 0.35, J.pesc[1] + u * 0.1]], 0.8, 0.8); sinoP(ctx, x, y, u * 0.28); if (t.magiaMao) brilho(ctx, x, y, u * (QUADRO === 'piscar' ? 0.7 : 0.5), [255, 230, 170], 0.45); }
    if (t.sangue) for (let i = 0; i < 7; i++) { const x = r.f(J.oD[0], J.oD[0] + u * 2.2), y = CHAO + r.f(-3, 6); TE(ctx, x, y, r.f(2, 6), r.f(1, 2), 0, { cor: [110, 20, 16], tom: 0.25, hach: 0, cont: 0.4 }); }
    /* corpos congelados presos no corpo do comensal */
    if (t.rostosCorpo) for (let i = 0; i < 4; i++) {
      const x = lerp(J.oE[0] + u * 0.2, J.oD[0] - u * 0.1, (i % 2) * 0.7 + 0.15), y = J.oE[1] + u * (1.1 + Math.floor(i / 2) * 1.3), hr = u * 0.3;
      TE(ctx, x, y, hr * 0.8, hr, 0, Object.assign({}, t.pele || {}, { tom: 0.62, hach: 0.4 }));
      pena(ctx, [[x - hr * 0.45, y - hr * 0.1], [x - hr * 0.15, y]], 0.8, 0.85); pena(ctx, [[x + hr * 0.1, y], [x + hr * 0.4, y - hr * 0.1]], 0.8, 0.85);
      TE(ctx, x, y + hr * 0.5, hr * 0.22, hr * (QUADRO === 'piscar' && i === 1 ? 0.2 : 0.12), 0, { cor: [20, 10, 12], tom: 0.05, hach: 0, realce: 0, cont: 0 });
      suave(ctx, x, y - hr * 0.8, hr, hr * 0.3, 0, [240, 248, 255], 0.5);
    }
  }
  const PLANOS = {
    bipede(ctx, P, r) {
      const t = Object.assign({}, P);
      if (!P.alt) t.alt = 250;
      figuraCompleta(ctx, t, r);
    },
    quadrupede(ctx, P, r) { quadrupede(ctx, P, r); },
    aranha(ctx, P, r) { aranha(ctx, P, r); },
    inseto(ctx, P, r) { inseto(ctx, P, r); },
    enxame(ctx, P, r) { enxame(ctx, P, r); },
    ave(ctx, P, r) { ave(ctx, P, r); },
    serpente(ctx, P, r) { serpente(ctx, P, r); },
    larva(ctx, P, r) { larva(ctx, P, r); },
    arvore(ctx, P, r) { arvore(ctx, P, r); },
    espectro(ctx, P, r) { espectro(ctx, P, r); },
    elemental(ctx, P, r) { elemental(ctx, P, r); },
    gosma(ctx, P, r) { gosma(ctx, P, r); },
    dragao(ctx, P, r) { dragao(ctx, P, r); },
    tentaculos(ctx, P, r) { tentaculos(ctx, P, r); },
    peixe(ctx, P, r) { peixe(ctx, P, r); },
    bau(ctx, P, r) { bau(ctx, P, r); }
  };
  /* figura com adereços; o tamanho do monstro muda pouco a altura (o enquadramento é o mesmo para todos) */
  function figuraCompleta(ctx, t, r) {
    const rx2 = r.sub('extras');
    /* os adereços de trás usam posições aproximadas a partir da altura (as juntas reais saem dentro da figura) */
    const alt = t.cx ? (t.alt || 250) : Math.min((t.alt || 250) * 1.1, 292), u = alt / 8, top = CHAO - alt, x = (t.cx || 162) - 2;
    const Japrox = { cab: [x - 4, top + u * 0.5], pesc: [x - 2, top + u * 1.1], oE: [x - u, top + u * 1.5], oD: [x + u * 0.88, top + u * 1.5 + 3], qE: [x - u * 0.6, top + u * 4.05], qD: [x + u * 0.55, top + u * 4.05], mE: [x - u * 1.2, top + u * 3.2] };
    extrasFig(ctx, t, Japrox, u, rx2, 'tras');
    t._xr = rx2;
    figura(ctx, t, r);
  }
  /* ---------- quadrúpede de perfil, olhando para a esquerda ---------- */
  function quadrupede(ctx, P, r) {
    const cab = P.cabeca || 'canino', ms = P.massa || 1, e = ESC_TAM[P.tam] || 1;
    const L = 220 * (cab === 'equino' || cab === 'bovino' ? 1.0 : cab === 'rato' ? 0.95 : 0.98), Hc = (P.baixo ? 70 : cab === 'elefante' ? 158 : cab === 'equino' ? 150 : cab === 'urso' ? 128 : 124) * (cab === 'rato' ? 0.72 : 1);
    const cx = 172, ch = CHAO, x0 = cx - L / 2, x1 = cx + L / 2;
    const cor_ = P.cor || [110, 96, 80], tom = P.tom == null ? 0.45 : P.tom;
    const O = { cor: cor_, tom, tex: P.metal ? 'metal' : P.escama ? 'escama' : P.pelo ? 'pelo' : null, dir: 2.9, hach: 0.6 };
    const Ol = Object.assign({}, O, { tom: tom - 0.14, sombra: 1.25 });
    const by = ch - Hc * (0.44 - 0.07 * (ms - 1)), alto = cab === 'urso' ? 1.06 : 1;
    sombraChao(ctx, cx, L * 0.9);
    const pata = (pts, rad, o, frente) => {
      TT(ctx, pts.map((p, i) => [p[0], p[1], rad * [1, 0.62, 0.5, 0.48][i] * ms]), o);
      const pf = pts[pts.length - 1];
      if (cab === 'equino' || cab === 'bovino' || cab === 'suino') T(ctx, [[pf[0] - rad * 0.55, pf[1] - rad * 0.5], [pf[0] + rad * 0.5, pf[1] - rad * 0.5], [pf[0] + rad * 0.6, pf[1] + 3], [pf[0] - rad * 0.75, pf[1] + 3]], { cor: [40, 32, 28], tom: 0.25 }, 0.3);
      else { TE(ctx, pf[0] - rad * 0.3, pf[1] + 0.5, rad * 0.9 * ms, rad * 0.45, 0, o); for (let k = 0; k < 3; k++) pena(ctx, [[pf[0] - rad * 0.9 - k * 1.5, pf[1] - 1 + k * 1.2], [pf[0] - rad * 1.4 - k * 1.5, pf[1] + 2 + k * 0.8]], 1, 0.8); }
    };
    const rL = Hc * 0.15;
    /* cauda */
    const tb = [x1 - L * 0.03, ch - Hc * 0.9 * alto];
    if (cab === 'canino' && !P.metal) tinta(ctx, forma(serrilha(tuboPts([[...tb, Hc * 0.06], [tb[0] + L * 0.12, tb[1] + Hc * 0.25, Hc * 0.11], [tb[0] + L * 0.16, tb[1] + Hc * 0.6, Hc * 0.08], [tb[0] + L * 0.13, tb[1] + Hc * 0.75, Hc * 0.02]]), 3, r, 2), 0.6), Object.assign({}, O, { dir: 1.8 }));
    else if (cab === 'equino') for (let k = 0; k < 9; k++) pena(ctx, [tb, [tb[0] + L * 0.08 + k, tb[1] + Hc * 0.3], [tb[0] + L * 0.06 + k * 2, tb[1] + Hc * 0.7]], 1.4, 0.8);
    else if (cab !== 'urso') { TT(ctx, [[...tb, Hc * 0.05], [tb[0] + L * 0.18, tb[1] + Hc * 0.1, Hc * 0.035], [tb[0] + L * 0.3, tb[1] + Hc * (P.caudaFina ? 0.5 : 0.2), Hc * 0.02], [tb[0] + L * 0.34, tb[1] + Hc * (P.caudaFina ? 0.8 : 0.0), Hc * 0.01]], O); if (P.caudaEspinhos) for (let k = 0; k < 5; k++) pena(ctx, [[tb[0] + L * (0.3 + k * 0.01), tb[1] - k * 3], [tb[0] + L * (0.33 + k * 0.01), tb[1] - k * 3 - 8]], 1.4, 0.9); }
    /* patas de trás (longe) */
    pata([[x1 - L * 0.12, ch - Hc * 0.7], [x1 - L * 0.24, ch - Hc * 0.42], [x1 - L * 0.13, ch - Hc * 0.18], [x1 - L * 0.17, ch - 3]], rL, Ol, false);
    pata([[x0 + L * 0.26, ch - Hc * 0.7], [x0 + L * 0.25, ch - Hc * 0.38], [x0 + L * 0.24, ch - Hc * 0.1], [x0 + L * 0.2, ch - 3]], rL * 0.9, Ol, false);
    if (P.asas) asasQ(ctx, x0 + L * 0.35, ch - Hc * 0.95, Hc, P, r, true);
    /* corpo */
    let corpo = [[x0 + L * 0.08, ch - Hc * 0.72], [x0 + L * 0.12, ch - Hc * 0.9], [x0 + L * 0.24, ch - Hc * alto * (cab === 'urso' ? 1.08 : 1)], [cx + L * 0.02, ch - Hc * 0.93 * alto], [x1 - L * 0.12, ch - Hc * 0.97 * alto], [x1 - L * 0.01, ch - Hc * 0.82], [x1 + L * 0.01, ch - Hc * 0.62], [x1 - L * 0.1, ch - Hc * 0.48], [x1 - L * 0.26, by + Hc * 0.02], [cx - L * 0.02, by + Hc * 0.04 * ms], [x0 + L * 0.3, by], [x0 + L * 0.16, ch - Hc * 0.46]];
    if (P.pelo && !P.metal) corpo = serrilha(corpo, 2.6, r, 3);
    if (P.costelas) {
      const f = forma(corpo, 0.85);
      tinta(ctx, f, Object.assign({}, O, { alfa: 0.35, hach: 0.2 }));
      for (let i = 0; i < 9; i++) { const x = lerp(x0 + L * 0.22, x1 - L * 0.18, i / 8); pena(ctx, [[x, ch - Hc * 0.95], [x - 4, ch - Hc * 0.7], [x - 2, by + 4]], 2.6, 0.85); guache(ctx, [[x - 1.5, ch - Hc * 0.93], [x - 5, ch - Hc * 0.7]], 1, 0.5); }
      pena(ctx, [[x0 + L * 0.2, ch - Hc * 0.98], [x1 - L * 0.12, ch - Hc * 0.97]], 3.2, 0.9);
      if (P.frasco) { T(ctx, [[x0 + L * 0.3, by - 4], [x0 + L * 0.27, ch - Hc * 0.66], [x0 + L * 0.33, ch - Hc * 0.82], [x0 + L * 0.42, ch - Hc * 0.66], [x0 + L * 0.39, by - 4]], { cor: [190, 220, 214], tom: 0.7, tex: 'vidro', alfa: 0.8 }, 0.7); suave(ctx, x0 + L * 0.345, ch - Hc * 0.58, 9, 12, 0, [170, 20, 20], 0.85); brilho(ctx, x0 + L * 0.345, ch - Hc * 0.6, QUADRO === 'piscar' ? 22 : 15, [220, 40, 30], 0.5); }
    } else tinta(ctx, forma(corpo, 0.85), O);
    if (P.juba) tinta(ctx, forma(serrilha([[x0 + L * 0.02, ch - Hc * 1.25], [x0 + L * 0.3, ch - Hc * 1.1], [x0 + L * 0.34, ch - Hc * 0.7], [x0 + L * 0.2, ch - Hc * 0.45], [x0 - L * 0.06, ch - Hc * 0.62]], 6, r, 3), 0.7), { cor: mul(cor_, 0.7), tom: 0.32, tex: 'pelo', dir: 2.2, hach: 0.7 });
    if (P.centauro) { const t = Object.assign({ alt: 210, cx: x0 + L * 0.15, chao: ch - Hc * 0.6, pele: { cor: [170, 130, 96], tom: 0.55 }, roupa: 'nada', cabelo: { cor: [60, 40, 26], estilo: 'longo' }, barba: true, armaE: 'arco', pose: 'arco', semPernas: 1 }, typeof P.centauro === 'object' ? P.centauro : {}); figuraTorso(ctx, t, r); }
    /* patas da frente (perto) */
    pata([[x1 - L * 0.16, ch - Hc * 0.72], [x1 - L * 0.29, ch - Hc * 0.4], [x1 - L * 0.17, ch - Hc * 0.2], [x1 - L * 0.21, ch - 3]], rL * 1.05, O, true);
    pata([[x0 + L * 0.2, ch - Hc * 0.72], [x0 + L * 0.18, ch - Hc * 0.38], [x0 + L * 0.17, ch - Hc * 0.1], [x0 + L * 0.12, ch - 3]], rL * 0.95, O, true);
    if (P.asas) asasQ(ctx, x0 + L * 0.35, ch - Hc * 0.95, Hc, P, r, false);
    /* pescoço e cabeça */
    const baixa = P.bocaAberta && cab !== 'equino';
    const H = cab === 'elefante' ? [x0 + L * 0.1, ch - Hc * 1.02] : cab === 'equino' ? [x0 - L * 0.02, ch - Hc * 1.28] : baixa ? [x0 - L * 0.06, ch - Hc * 0.86] : [x0 - L * 0.04, ch - Hc * 1.06];
    if (!P.centauro) {
      const pesc = [[x0 + L * 0.24, ch - Hc * 0.78, Hc * 0.26 * ms], [lerp(x0 + L * 0.2, H[0], 0.5), lerp(ch - Hc * 0.85, H[1], 0.5), Hc * 0.2 * ms], [H[0] + Hc * 0.08, H[1] + Hc * 0.04, Hc * 0.17 * ms]];
      if (P.duasCabecas) { const H2 = [H[0] + Hc * 0.24, H[1] - Hc * 0.3], p2 = [[x0 + L * 0.28, ch - Hc * 0.82, Hc * 0.22 * ms], [lerp(x0 + L * 0.26, H2[0], 0.5), lerp(ch - Hc * 0.9, H2[1], 0.5), Hc * 0.18 * ms], [H2[0] + Hc * 0.08, H2[1] + Hc * 0.04, Hc * 0.15 * ms]]; if (P.pelo && !P.metal) tinta(ctx, forma(serrilha(tuboPts(p2), 3, r, 2), 0.7), Ol); else TT(ctx, p2, Ol); cabecaQ(ctx, cab, H2, Hc * 0.27, Ol, P, r); }
      if (P.pelo && !P.metal) tinta(ctx, forma(serrilha(tuboPts(pesc), 3, r, 2), 0.7), O); else TT(ctx, pesc, O);
      if (cab === 'equino') for (let k = 0; k < 12; k++) { const u2 = k / 11, x = lerp(x0 + L * 0.22, H[0] + Hc * 0.12, u2), y = lerp(ch - Hc * 0.98, H[1] - Hc * 0.12, u2); pena(ctx, [[x, y], [x + 6, y + 12], [x + 4, y + 22]], 1.6, 0.8); }
      cabecaQ(ctx, cab, H, Hc * 0.3 * (cab === 'urso' ? 1.15 : cab === 'rato' ? 1.1 : 1), O, P, r);
    }
    if (P.fogo) { const rr = Rng(hash('fq' + cab)); chamas(ctx, H[0] - Hc * 0.3, H[1] + Hc * 0.2, 10, 30, rr, 3); for (let i = 0; i < 4; i++) chamas(ctx, lerp(x0 + L * 0.2, x1 - L * 0.1, i / 3), ch - Hc * 0.95, 9, 26, rr, 2, 0.8); }
    if (P.geloBafo || P.gelo) for (let i = 0; i < 6; i++) suave(ctx, H[0] - Hc * (0.5 + i * 0.12), H[1] + Hc * 0.15 - i * 2, 8 + i * 3, 6 + i * 2, 0, [240, 246, 255], QUADRO === 'piscar' ? 0.5 - i * 0.05 : 0.38 - i * 0.05);
  }
  function asasQ(ctx, x, y, Hc, P, r, tras) {
    const c = P.asaCor || (P.cabeca === 'ave' || P.cabeca === 'equino' || P.cabeca === 'humana' ? [140, 120, 96] : mul(P.cor || [100, 80, 60], 0.8));
    const s = tras ? 1 : -0.3, abre = QUADRO === 'piscar' ? 0.94 : 1;
    const pts = [[x, y], [x + Hc * 0.4 * abre, y - Hc * 0.9 * abre], [x + Hc * 1.1 * abre, y - Hc * 1.35 * abre], [x + Hc * 1.3, y - Hc * 1.0 * abre], [x + Hc * 1.1, y - Hc * 0.55], [x + Hc * 0.85, y - Hc * 0.3], [x + Hc * 0.5, y + Hc * 0.05]];
    tinta(ctx, forma(serrilha(pts.map(p => [p[0] + (tras ? 10 : -6), p[1] + (tras ? -6 : 4)]), 4, r, 2), 0.6), { cor: c, tom: tras ? 0.32 : 0.48, tex: 'pena', dir: 2.4, hach: 0.7 });
  }
  function cabecaQ(ctx, cab, H, hs, O, P, r) {
    const [hx, hy] = H, Ob = Object.assign({}, O);
    const olho = P.olhos || (P.metal || P.fogo ? { tipo: 'brilho', cor: P.fogo ? [255, 150, 50] : [255, 60, 40] } : { tipo: 'fera' });
    if (cab === 'elefante') {
      /* orelha, cupula da cabeca, tromba que desce e se enrola, presas curvas */
      TE(ctx, hx + hs * 0.45, hy + hs * 0.15, hs * 0.42, hs * 0.62, 0.2, Object.assign({}, Ob, { tom: (Ob.tom || 0.45) - 0.1 }));
      const cr = [[hx + hs * 0.7, hy + hs * 0.3], [hx + hs * 0.5, hy - hs * 0.8], [hx - hs * 0.2, hy - hs * 1.05], [hx - hs * 0.75, hy - hs * 0.6], [hx - hs * 0.9, hy + hs * 0.1], [hx - hs * 0.6, hy + hs * 0.7], [hx + hs * 0.2, hy + hs * 0.8]];
      tinta(ctx, forma(P.pelo ? serrilha(cr, 2.5, r, 2) : cr, 0.85), Ob);
      const tr = QUADRO === 'piscar' ? 0.14 : 0;
      TT(ctx, [[hx + hs * 0.05, hy + hs * 0.75, hs * 0.07], [hx - hs * 0.9, hy + hs * 1.2, hs * 0.07], [hx - hs * 1.35, hy + hs * 0.75, hs * 0.05], [hx - hs * 1.3, hy + hs * 0.35, hs * 0.02]], { cor: [214, 204, 176], tom: 0.6, hach: 0.4 });
      const tromba = [[hx - hs * 0.7, hy + hs * 0.15, hs * 0.3], [hx - hs * 0.98, hy + hs * 0.9, hs * 0.22], [hx - hs * (0.95 + tr), hy + hs * 1.7, hs * 0.16], [hx - hs * (0.72 + tr), hy + hs * 2.15, hs * 0.11], [hx - hs * (0.5 + tr * 1.5), hy + hs * 2.05, hs * 0.07]];
      TT(ctx, tromba, Ob);
      for (let k = 1; k < 8; k++) { const q = [lerp(tromba[1][0], tromba[3][0], k / 8), lerp(tromba[1][1], tromba[3][1], k / 8)]; pena(ctx, [[q[0] - hs * 0.12, q[1]], [q[0] + hs * 0.12, q[1] + 1]], 0.7, 0.6); }
      TT(ctx, [[hx - hs * 0.45, hy + hs * 0.8, hs * 0.1], [hx - hs * 1.05, hy + hs * 1.35, hs * 0.08], [hx - hs * 1.45, hy + hs * 0.95, hs * 0.05], [hx - hs * 1.38, hy + hs * 0.5, hs * 0.02]], { cor: [232, 222, 196], tom: 0.82, hach: 0.3 });
      olhoP(ctx, hx - hs * 0.45, hy - hs * 0.2, hs * 0.08, olho.tipo, olho.cor);
      return;
    }
    if (cab === 'canino' || cab === 'rato' || cab === 'reptil') {
      const lb = cab === 'reptil' ? 1.9 : cab === 'rato' ? 1.6 : 1.55;
      if (cab !== 'reptil') for (const s of [1, -1]) T(ctx, [[hx + hs * (0.1 + s * 0.25), hy - hs * 0.55], [hx + hs * (cab === 'rato' ? 0.3 : 0.35) + s * hs * 0.2, hy - hs * (cab === 'rato' ? 1.1 : 1.4), cab === 'rato' ? 0 : 1], [hx + hs * (0.55 + s * 0.15), hy - hs * 0.45]], Object.assign({}, Ob, { tom: (Ob.tom || 0.45) - (s > 0 ? 0.14 : 0) }), cab === 'rato' ? 1 : 0.5);
      const aberta = P.bocaAberta ? 1 : 0;
      if (aberta) {
        T(ctx, [[hx - hs * 0.2, hy + hs * 0.35], [hx - hs * lb * 0.95, hy + hs * 0.55], [hx - hs * lb, hy + hs * 0.75], [hx - hs * 0.4, hy + hs * 0.8], [hx + hs * 0.2, hy + hs * 0.55]], Object.assign({}, Ob, { tom: (Ob.tom || 0.45) - 0.08 }), 0.7);
        T(ctx, [[hx - hs * 0.3, hy + hs * 0.32], [hx - hs * lb * 0.95, hy + hs * 0.4], [hx - hs * lb * 0.9, hy + hs * 0.58], [hx - hs * 0.3, hy + hs * 0.58]], { cor: [90, 20, 20], tom: 0.2, hach: 0, realce: 0 }, 0.6);
        for (let k = 0; k < 6; k++) { const x = hx - hs * (0.4 + k * (lb - 0.45) / 6); T(ctx, [[x - 2, hy + hs * 0.33], [x - 0.5, hy + hs * (k % 2 ? 0.48 : 0.52), 1], [x + 1.5, hy + hs * 0.33]], { cor: [232, 224, 200], tom: 0.85, hach: 0, cont: 0.5 }, 0.2); T(ctx, [[x - 1.5, hy + hs * 0.58], [x, hy + hs * 0.46, 1], [x + 1.5, hy + hs * 0.58]], { cor: [232, 224, 200], tom: 0.85, hach: 0, cont: 0.5 }, 0.2); }
      }
      let crânio = [[hx + hs * 0.75, hy + hs * 0.1], [hx + hs * 0.6, hy - hs * 0.6], [hx, hy - hs * 0.75], [hx - hs * 0.5, hy - hs * 0.45], [hx - hs * lb, hy - hs * 0.05], [hx - hs * (lb + 0.05), hy + hs * 0.25], [hx - hs * lb * 0.9, hy + hs * 0.38], [hx - hs * 0.2, hy + hs * 0.4], [hx + hs * 0.5, hy + hs * 0.6]];
      if (P.pelo && !P.metal) crânio = serrilha(crânio, 1.8, r, 2);
      tinta(ctx, forma(crânio, 0.8), Object.assign({}, Ob, { dir: 3.0 }));
      TE(ctx, hx - hs * (lb + 0.02), hy + hs * 0.02, hs * 0.16, hs * 0.13, 0, { cor: [20, 14, 10], tom: 0.08, hach: 0 });
      if (cab === 'rato') for (let k = 0; k < 3; k++) pena(ctx, [[hx - hs * lb * 0.9, hy + hs * 0.1], [hx - hs * (lb + 0.7), hy + hs * (-0.1 + k * 0.15)]], 0.5, 0.6);
      pena(ctx, [[hx - hs * 0.55, hy - hs * 0.32], [hx - hs * 0.2, hy - hs * 0.4]], 1.8, 0.9);
      olhoP(ctx, hx - hs * 0.38, hy - hs * 0.22, hs * 0.14, olho.tipo, olho.cor);
      if (P.metal) for (let k = 0; k < 3; k++) TE(ctx, hx + hs * (0.1 - k * 0.3), hy - hs * 0.3, 1.4, 1.4, 0, { cor: [200, 200, 200], tom: 0.8, hach: 0, cont: 0.4 });
      return;
    }
    if (cab === 'urso' || cab === 'coruja') {
      for (const s of [1, -1]) TE(ctx, hx + hs * (0.2 + s * 0.35), hy - hs * 0.62, hs * 0.22, hs * 0.2, 0, Object.assign({}, Ob, { tom: (Ob.tom || 0.45) - (s > 0 ? 0.12 : 0) }));
      tinta(ctx, forma(serrilha([[hx + hs * 0.8, hy + hs * 0.2], [hx + hs * 0.6, hy - hs * 0.6], [hx - hs * 0.1, hy - hs * 0.72], [hx - hs * 0.65, hy - hs * 0.35], [hx - hs * 1.15, hy + hs * 0.05], [hx - hs * 1.15, hy + hs * 0.35], [hx - hs * 0.5, hy + hs * 0.62], [hx + hs * 0.4, hy + hs * 0.7]], 2, r, 2), 0.85), Ob);
      if (cab === 'coruja') { TE(ctx, hx - hs * 0.4, hy - hs * 0.05, hs * 0.55, hs * 0.5, 0, { cor: [210, 196, 160], tom: 0.7, tex: 'pena' }); T(ctx, [[hx - hs * 0.55, hy - hs * 0.05], [hx - hs * 0.45, hy + hs * 0.4, 1], [hx - hs * 0.25, hy - hs * 0.02]], { cor: [60, 50, 40], tom: 0.25 }, 0.5); olhoP(ctx, hx - hs * 0.62, hy - hs * 0.15, hs * 0.13, 'fera', [240, 170, 40]); olhoP(ctx, hx - hs * 0.15, hy - hs * 0.15, hs * 0.12, 'fera', [240, 170, 40]); return; }
      TE(ctx, hx - hs * 1.13, hy + hs * 0.08, hs * 0.13, hs * 0.11, 0, { cor: [20, 14, 10], tom: 0.08, hach: 0 });
      pena(ctx, [[hx - hs * 1.1, hy + hs * 0.35], [hx - hs * 0.6, hy + hs * 0.45]], 1.2, 0.85);
      olhoP(ctx, hx - hs * 0.45, hy - hs * 0.2, hs * 0.1, olho.tipo, olho.cor);
      return;
    }
    if (cab === 'felino' || cab === 'humana') {
      for (const s of [1, -1]) T(ctx, [[hx + hs * (0.05 + s * 0.3), hy - hs * 0.5], [hx + hs * (0.15 + s * 0.35), hy - hs * 1.0, 1], [hx + hs * (0.45 + s * 0.2), hy - hs * 0.45]], Object.assign({}, Ob, { tom: (Ob.tom || 0.45) - (s > 0 ? 0.12 : 0) }), 0.5);
      tinta(ctx, forma([[hx + hs * 0.7, hy + hs * 0.2], [hx + hs * 0.55, hy - hs * 0.55], [hx - hs * 0.1, hy - hs * 0.7], [hx - hs * 0.65, hy - hs * 0.35], [hx - hs * 0.95, hy + hs * 0.1], [hx - hs * 0.85, hy + hs * 0.45], [hx - hs * 0.3, hy + hs * 0.65], [hx + hs * 0.4, hy + hs * 0.6]], 0.85), cab === 'humana' ? { cor: [180, 140, 100], tom: 0.55 } : Ob);
      if (cab === 'humana') { pena(ctx, [[hx - hs * 0.7, hy - hs * 0.2], [hx - hs * 0.3, hy - hs * 0.25]], 1.4, 0.8); olhoP(ctx, hx - hs * 0.55, hy - hs * 0.08, hs * 0.08, 'humano'); olhoP(ctx, hx - hs * 0.15, hy - hs * 0.1, hs * 0.07, 'humano'); pena(ctx, [[hx - hs * 0.7, hy + hs * 0.38], [hx - hs * 0.4, hy + hs * 0.42]], 1.2, 0.8); return; }
      TE(ctx, hx - hs * 0.9, hy + hs * 0.12, hs * 0.1, hs * 0.08, 0, { cor: [60, 30, 30], tom: 0.15, hach: 0 });
      for (let k = 0; k < 3; k++) pena(ctx, [[hx - hs * 0.85, hy + hs * 0.25], [hx - hs * 1.5, hy + hs * (0.1 + k * 0.12)]], 0.5, 0.55);
      pena(ctx, [[hx - hs * 0.9, hy + hs * 0.35], [hx - hs * 0.6, hy + hs * 0.45], [hx - hs * 0.4, hy + hs * 0.4]], 1.1, 0.85);
      olhoP(ctx, hx - hs * 0.5, hy - hs * 0.15, hs * 0.12, olho.tipo, olho.cor || [220, 200, 60]);
      return;
    }
    if (cab === 'ave') {
      tinta(ctx, forma([[hx + hs * 0.6, hy + hs * 0.4], [hx + hs * 0.55, hy - hs * 0.5], [hx - hs * 0.1, hy - hs * 0.7], [hx - hs * 0.6, hy - hs * 0.4], [hx - hs * 0.7, hy + hs * 0.1], [hx - hs * 0.3, hy + hs * 0.5]], 0.85), { cor: [210, 200, 180], tom: 0.72, tex: 'pena' });
      T(ctx, [[hx - hs * 0.6, hy - hs * 0.25], [hx - hs * 1.3, hy - hs * 0.05], [hx - hs * 1.35, hy + hs * 0.25, 1], [hx - hs * 1.05, hy + hs * 0.12], [hx - hs * 0.6, hy + hs * 0.2]], { cor: [200, 160, 60], tom: 0.6 }, 0.7);
      olhoP(ctx, hx - hs * 0.35, hy - hs * 0.2, hs * 0.13, 'fera', [240, 170, 40]);
      return;
    }
    if (cab === 'equino' || cab === 'bovino' || cab === 'suino') {
      const eq = cab === 'equino';
      if (cab === 'bovino') for (const s of [1, -1]) TT(ctx, [[hx + hs * 0.1, hy - hs * 0.45, hs * 0.16], [hx + hs * (0.1 + s * 0.6), hy - hs * 0.75, hs * 0.11], [hx + hs * (0.1 + s * 0.7), hy - hs * 1.25, hs * 0.02]], { cor: [214, 200, 170], tom: s > 0 ? 0.5 : 0.7, hach: 0.5 });
      for (const s of [1, -1]) T(ctx, [[hx + hs * (0.2 + s * 0.15), hy - hs * 0.5], [hx + hs * (0.3 + s * 0.2), hy - hs * 1.0, 1], [hx + hs * (0.45 + s * 0.15), hy - hs * 0.45]], Object.assign({}, Ob, { tom: (Ob.tom || 0.45) - (s > 0 ? 0.12 : 0) }), 0.6);
      const pts = eq ? [[hx + hs * 0.5, hy - hs * 0.4], [hx - hs * 0.1, hy - hs * 0.6], [hx - hs * 1.3, hy + hs * 0.45], [hx - hs * 1.45, hy + hs * 0.85], [hx - hs * 1.15, hy + hs * 1.05], [hx - hs * 0.3, hy + hs * 0.5], [hx + hs * 0.55, hy + hs * 0.5]]
        : [[hx + hs * 0.6, hy - hs * 0.4], [hx - hs * 0.2, hy - hs * 0.55], [hx - hs * 0.9, hy - hs * 0.1], [hx - hs * 1.15, hy + hs * 0.35], [hx - hs * 1.0, hy + hs * 0.7], [hx - hs * 0.2, hy + hs * 0.6], [hx + hs * 0.6, hy + hs * 0.5]];
      tinta(ctx, forma(pts, 0.85), Ob);
      if (cab === 'suino') { TE(ctx, hx - hs * 1.1, hy + hs * 0.35, hs * 0.18, hs * 0.26, 0, Object.assign({}, Ob, { tom: (Ob.tom || 0.45) + 0.1 })); for (const s of [-1, 1]) T(ctx, [[hx - hs * 0.8, hy + hs * 0.55], [hx - hs * (0.95 + s * 0.05), hy + hs * 0.05, 1], [hx - hs * 0.7, hy + hs * 0.5]], { cor: [230, 220, 190], tom: 0.82, hach: 0 }, 0.3); }
      else TE(ctx, hx - hs * (eq ? 1.3 : 1.05), hy + hs * (eq ? 0.85 : 0.5), hs * 0.08, hs * 0.06, 0, { cor: [20, 14, 10], tom: 0.08, hach: 0 });
      if (P.chifre) TT(ctx, [[hx - hs * 0.15, hy - hs * 0.5, hs * 0.1], [hx - hs * 0.6, hy - hs * 1.4, hs * 0.02]], { cor: [230, 220, 190], tom: 0.85, hach: 0.3 });
      olhoP(ctx, hx - hs * (eq ? 0.25 : 0.35), hy - hs * 0.12, hs * 0.12, olho.tipo, olho.cor);
    }
  }
  /* torso humano sobre outro corpo (centauro, naga) */
  function figuraTorso(ctx, t, r) {
    const u = t.alt / 8, cx = t.cx, base = t.chao;
    const J = { cab: [cx - 4, base - u * 3.4], pesc: [cx - 2, base - u * 2.8], oE: [cx - u, base - u * 2.45], oD: [cx + u * 0.88, base - u * 2.4] };
    const B = BRACOS[t.pose] || BRACOS.pendente;
    J.cE = [J.oE[0] + B.E[0][0] * u, J.oE[1] + B.E[0][1] * u]; J.mE = [J.oE[0] + B.E[1][0] * u, J.oE[1] + B.E[1][1] * u];
    J.cD = [J.oD[0] + B.D[0][0] * u, J.oD[1] + B.D[0][1] * u]; J.mD = [J.oD[0] + B.D[1][0] * u, J.oD[1] + B.D[1][1] * u];
    const pO = Object.assign({ hach: 0.55 }, t.pele);
    TT(ctx, [[J.oD[0], J.oD[1], u * 0.28], [J.cD[0], J.cD[1], u * 0.22], [J.mD[0], J.mD[1], u * 0.17]], Object.assign({}, pO, { tom: pO.tom - 0.12 }));
    T(ctx, [[J.pesc[0] - u * 0.3, J.pesc[1]], [J.oE[0] - u * 0.1, J.oE[1]], [J.oE[0] + u * 0.1, J.oE[1] + u * 1.0], [cx - u * 0.75, base + u * 0.2], [cx + u * 0.7, base + u * 0.2], [J.oD[0], J.oD[1] + u * 1.0], [J.oD[0] + u * 0.1, J.oD[1]], [J.pesc[0] + u * 0.3, J.pesc[1]]], pO, 0.8);
    cabecaFig(ctx, t, J, u, t.pele, r);
    TT(ctx, [[J.oE[0], J.oE[1], u * 0.28], [J.cE[0], J.cE[1], u * 0.22], [J.mE[0], J.mE[1], u * 0.17]], pO);
    if (t.armaE) arma(ctx, t.armaE, J.mE[0], J.mE[1], B.aE != null ? B.aE : -PI * 0.8, u * 2.4);
  }
  /* ---------- aranha e escorpião ---------- */
  function aranha(ctx, P, r) {
    const c = P.cor || [60, 50, 44], cx = 150, ch = CHAO, vid = c[2] > 180;
    const O = { cor: c, tom: vid ? 0.7 : 0.3, tex: vid ? 'vidro' : 'pelo', dir: 2.4, hach: 0.7 }, Ol = Object.assign({}, O, { tom: O.tom - 0.1, sombra: 1.3 });
    sombraChao(ctx, cx + 20, 260);
    const corpoX = cx - 10, corpoY = ch - 92;
    const perna = (i, frente) => {
      const s = frente ? 1 : -1, ang = PI * (0.92 - i * 0.18), comp = 120 + (i === 0 || i === 3 ? 10 : 0);
      const base = [corpoX + Math.cos(ang) * 22, corpoY + 6 + s * 6];
      const joelho = [base[0] + Math.cos(ang) * comp * 0.42, corpoY - 50 - (frente ? 0 : 14) + (i % 2) * 6];
      const pe_ = [base[0] + Math.cos(ang) * comp * 0.95 + (frente ? -6 : 8), ch - (frente ? 0 : 8)];
      TT(ctx, [[...base, 6.5], [...joelho, 5], [lerp(joelho[0], pe_[0], 0.55), lerp(joelho[1], pe_[1], 0.4), 3.5], [...pe_, 1.4]], frente ? O : Ol);
      for (let k = 0; k < 4; k++) { const q = [lerp(joelho[0], pe_[0], k / 4), lerp(joelho[1], pe_[1], k / 4)]; pena(ctx, [q, [q[0] + 4, q[1] - 4]], 0.6, 0.6); }
    };
    if (P.escorpiao) {
      for (let i = 0; i < 4; i++) perna(i, false);
      const cauda = []; for (let i = 0; i < 9; i++) { const u2 = i / 8; cauda.push([cx + 70 + Math.sin(u2 * PI * 0.9) * 60, ch - 60 - u2 * 170 + Math.pow(u2, 3) * 60, 13 - u2 * 6]); }
      for (let i = 0; i < cauda.length - 1; i++) TE(ctx, cauda[i][0], cauda[i][1], cauda[i][2], cauda[i][2] * 0.9, 0, O);
      const p = cauda[cauda.length - 1]; T(ctx, [[p[0] + 4, p[1] - 4], [p[0] - 20, p[1] + 12, 1], [p[0] + 8, p[1] + 8]], Object.assign({}, O, { tom: 0.6 }), 0.6);
      T(ctx, [[cx - 50, ch - 70], [cx - 30, ch - 110], [cx + 70, ch - 100], [cx + 90, ch - 64], [cx + 40, ch - 45], [cx - 30, ch - 46]], O);
      for (let i = 0; i < 4; i++) pena(ctx, [[cx - 20 + i * 25, ch - 104], [cx - 26 + i * 25, ch - 50]], 1, 0.7);
      for (const s of [1, -1]) { TT(ctx, [[cx - 40, ch - 80 + s * 6, 7], [cx - 80, ch - 110 + s * 14, 6], [cx - 120, ch - 96 + s * 20, 5]], s > 0 ? Ol : O); T(ctx, [[cx - 118, ch - 104 + s * 20], [cx - 160, ch - 120 + s * 20], [cx - 150, ch - 100 + s * 20, 1], [cx - 128, ch - 96 + s * 20], [cx - 158, ch - 90 + s * 20], [cx - 120, ch - 84 + s * 20]], s > 0 ? Ol : O, 0.6); }
      for (let i = 0; i < 4; i++) perna(i, true);
      olhoP(ctx, cx - 44, ch - 92, 2.5, 'fera', [230, 200, 120]);
      return;
    }
    for (let i = 0; i < 4; i++) perna(i, false);
    /* abdômen */
    const ab = TE(ctx, cx + 70, corpoY - 34, 78, 64, -0.25, O);
    if (!vid) { ctx.save(); ctx.clip(ab.p); for (let k = 0; k < 3; k++) TE(ctx, cx + 60 + k * 18, corpoY - 52 + k * 8, 10 - k * 2, 7 - k, -0.3, { cor: [170, 140, 100], tom: 0.62, hach: 0.2, cont: 0.6 }); ctx.restore(); }
    TE(ctx, corpoX, corpoY, 42, 34, 0, O);
    for (const s of [1, -1]) T(ctx, [[corpoX - 30, corpoY + 8 + s * 6], [corpoX - 48, corpoY + 26 + s * 4], [corpoX - 42, corpoY + 40 + s * 2, 1], [corpoX - 34, corpoY + 22 + s * 6]], Object.assign({}, O, { tom: 0.2, tex: null }), 0.6);
    const olhos8 = [[-34, -10, 3.6], [-24, -16, 3.2], [-38, -2, 2.6], [-28, -4, 2.4], [-16, -20, 2], [-42, 4, 1.8]];
    for (const [dx, dy, s] of olhos8) olhoP(ctx, corpoX + dx, corpoY + dy, s, P.olhos ? P.olhos.tipo : 'brilho', P.olhos ? P.olhos.cor : [230, 60, 40]);
    for (let i = 0; i < 4; i++) perna(i, true);
    if (P.teia !== 0) { ctx.save(); ctx.strokeStyle = rgba(OSSO, 0.35); ctx.lineWidth = 0.6; for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.moveTo(250, 20); ctx.lineTo(250 - k * 14, 120 + k * 4); ctx.stroke(); } for (let k = 1; k < 5; k++) { ctx.beginPath(); for (let j = 0; j < 7; j++) { const x = 250 - j * 14 * k / 5, y = 20 + (100 + j * 4) * k / 5; j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } ctx.restore(); }
  }
  /* ---------- inseto (besouro, vespa) ---------- */
  function inseto(ctx, P, r) {
    const c = P.cor || [70, 60, 44], cx = 160, ch = CHAO, vid = P.vidro;
    const O = { cor: c, tom: vid ? 0.72 : 0.36, tex: vid ? 'vidro' : null, hach: 0.6, alfa: vid ? 0.85 : 1 }, Ol = Object.assign({}, O, { tom: O.tom - 0.12, sombra: 1.3 });
    sombraChao(ctx, cx, 230);
    const pernas = frente => { for (let i = 0; i < 3; i++) { const bx = cx - 30 + i * 40, s = frente ? 1 : -1; TT(ctx, [[bx, ch - 70 + s * 4, 5], [bx - 30 + i * 18, ch - 98 - (frente ? 0 : 10), 4], [bx - 44 + i * 30, ch - (frente ? 2 : 10), 1.6]], frente ? O : Ol); } };
    pernas(false);
    if (P.voa) for (const s of [-1, 1]) TE(ctx, cx + 30, ch - 150 - s * 10, 70, 26, -0.5 + s * 0.3, { cor: [220, 230, 230], tom: 0.8, alfa: 0.45, hach: 0.2 });
    const corpo = P.voa ? TE(ctx, cx + 50, ch - 90, 62, 26, 0.15, O) : TE(ctx, cx + 20, ch - 88, 92, 56, 0.05, O);
    if (!P.voa) { pena(ctx, [[cx - 20, ch - 140], [cx + 40, ch - 88], [cx + 110, ch - 72]], 1.6, 0.8); guache(ctx, [[cx - 40, ch - 120], [cx + 20, ch - 135], [cx + 70, ch - 128]], 2.2, vid ? 0.7 : 0.45); }
    else for (let k = 0; k < 4; k++) pena(ctx, [[cx + 30 + k * 18, ch - 112], [cx + 26 + k * 18, ch - 66]], 1.2, 0.8);
    if (vid) { ctx.save(); ctx.clip(corpo.p); for (let i = 0; i < 6; i++) guache(ctx, [[cx - 40 + i * 25, ch - 140], [cx - 20 + i * 25, ch - 40]], 1, 0.4); ctx.restore(); }
    TE(ctx, cx - 64, ch - 92, 30, 26, 0, O);
    TE(ctx, cx - 98, ch - 86, 20, 17, 0, O);
    for (const s of [1, -1]) T(ctx, [[cx - 108, ch - 84 + s * 4], [cx - 136, ch - 92 + s * 12], [cx - 140, ch - 76 + s * 14, 1], [cx - 116, ch - 78 + s * 4]], Object.assign({}, O, { tom: 0.25, tex: null }), 0.6);
    for (const s of [1, -1]) pena(ctx, [[cx - 104, ch - 98], [cx - 126, ch - 130 + s * 6], [cx - 150, ch - 138 + s * 10]], 1, 0.85);
    olhoP(ctx, cx - 104, ch - 92, 3.6, P.olhos ? P.olhos.tipo : 'fera', [200, 220, 220]);
    pernas(true);
  }
  /* ---------- enxames ---------- */
  function enxame(ctx, P, r) {
    const de = P.de || 'rato', ch = CHAO;
    sombraChao(ctx, 160, 250);
    if (de === 'rato' || de === 'cobra' || de === 'aranha') {
      const n = 26, itens = [];
      for (let i = 0; i < n; i++) { const a = r(), b = r(); itens.push([60 + a * 200 + (b - 0.5) * 20, ch - 8 - Math.pow(Math.sin(a * PI), 1.2) * 150 * b - (1 - b) * 10, 0.7 + r() * 0.6, r() < 0.5 ? -1 : 1]); }
      itens.sort((p, q) => p[1] - q[1]);
      for (const [x, y, s, d] of itens) {
        if (de === 'rato') {
          const O = { cor: [100, 86, 74], tom: 0.38 + r() * 0.15, tex: 'pelo', dir: d > 0 ? 3 : 0.1, hach: 0.6, cont: 0.8 };
          TT(ctx, [[x + d * 14 * s, y + 2, 1.4 * s], [x + d * 26 * s, y - 6, 1], [x + d * 34 * s, y + 4, 0.5]], O);
          T(ctx, [[x + d * 14 * s, y + 4], [x + d * 10 * s, y - 8 * s], [x - d * 4 * s, y - 10 * s], [x - d * 16 * s, y - 2], [x - d * 20 * s, y + 2, 1], [x - d * 6 * s, y + 5]], O, 0.8);
          TE(ctx, x - d * 4 * s, y - 10 * s, 3 * s, 3 * s, 0, O);
          olhoP(ctx, x - d * 12 * s, y - 3 * s, 1.1 * s, 'brilho', [255, 80, 60]);
        } else if (de === 'cobra') TT(ctx, [[x - 18 * s, y, 3 * s], [x - 6 * s, y - 6 * s, 3.2 * s], [x + 8 * s, y + 2, 2.6 * s], [x + 20 * s, y - 4 * s, 1.5 * s]], { cor: [100, 110, 64], tom: 0.45, tex: 'escama', escala: 2.5, hach: 0.5 });
        else { TE(ctx, x, y, 8 * s, 6 * s, 0, { cor: [50, 44, 40], tom: 0.25, hach: 0.5 }); for (let k = 0; k < 4; k++) for (const sd of [-1, 1]) pena(ctx, [[x + sd * 5 * s, y], [x + sd * 12 * s, y - 6 * s], [x + sd * 15 * s, y + 4 * s]], 0.7, 0.8); }
      }
      return;
    }
    /* aves, morcegos, insetos: revoada */
    const n = de === 'inseto' ? 70 : 16, itens = [];
    for (let i = 0; i < n; i++) itens.push([r.f(40, 280), r.f(40, ch - 30), de === 'inseto' ? r.f(0.5, 1.1) : r.f(0.6, 1.4)]);
    itens.sort((p, q) => p[2] - q[2]);
    for (const [x, y, s] of itens) {
      if (de === 'inseto') { ctx.fillStyle = rgba(TINTA, 0.8); ctx.beginPath(); ctx.ellipse(x, y, 2.4 * s, 1.5 * s, r.f(0, 3), 0, TAU); ctx.fill(); pena(ctx, [[x - 3 * s, y - 2 * s], [x, y - 4 * s], [x + 3 * s, y - 2 * s]], 0.6, 0.5); continue; }
      const bat = de === 'morcego', bat2 = QUADRO === 'piscar' ? -1 : 1, up = r() < 0.5 ? 1 : -1;
      const asa = (sd) => T(ctx, [[x, y], [x + sd * 10 * s, y - 9 * s * up * bat2], [x + sd * 22 * s, y - 6 * s * up * bat2 + (bat ? 4 * s : 0)], [x + sd * 14 * s, y + 2 * s], [x + sd * 4 * s, y + 2 * s]], { cor: bat ? [50, 40, 40] : [36, 34, 38], tom: 0.22, hach: 0.4, cont: 0.7, tex: bat ? null : 'pena' }, bat ? 0.3 : 0.6);
      asa(-1); asa(1);
      TE(ctx, x, y + 1, 5 * s, 3 * s, 0.2, { cor: [36, 34, 38], tom: 0.22, hach: 0.4, cont: 0.7 });
      if (!bat) T(ctx, [[x - 5 * s, y], [x - 10 * s, y + 1.5 * s, 1], [x - 5 * s, y + 2 * s]], { cor: [60, 56, 50], tom: 0.3, hach: 0, cont: 0.6 }, 0.3);
    }
    if (P.olheiro) {
      /* o corvo da frente tem um olho de gente */
      const x = 150, y = 190;
      ave(ctx, { cor: [36, 34, 38], tam: 'me', voando: 1, cx: x, cy: y, esc: 0.7, olhoHumano: 1 }, r);
    }
  }
  /* ---------- ave (pousada ou voando) ---------- */
  function ave(ctx, P, r) {
    const c = P.cor || [40, 38, 40], ch = CHAO, k = P.esc || 1, cx = P.cx || 160;
    const O = { cor: c, tom: P.tom == null ? 0.26 : P.tom, tex: 'pena', dir: 2.6, hach: 0.6 }, Ol = Object.assign({}, O, { tom: O.tom - 0.08, sombra: 1.3 });
    if (P.voando || P.morcego) {
      const cy = P.cy || 170, bat = P.morcego, up = QUADRO === 'piscar' ? 0.8 : 1;
      if (!P.cx) sombraChao(ctx, cx, 140, 0.5);
      for (const s of [1, -1]) {
        const pts = [[cx + s * 8 * k, cy - 6 * k], [cx + s * 50 * k, cy - 60 * k * up], [cx + s * 120 * k, cy - 70 * k * up], [cx + s * 110 * k, cy - 40 * k * up], [cx + s * 90 * k, cy - 10 * k], [cx + s * 60 * k, cy + 8 * k], [cx + s * 20 * k, cy + 10 * k]];
        tinta(ctx, forma(bat ? pts : serrilha(pts, 4 * k, r, 2), 0.6), Object.assign({}, s > 0 ? Ol : O, bat ? { tex: null, cor: [60, 46, 44] } : {}));
        if (bat) for (const d of [2, 3, 4]) pena(ctx, [pts[1], pts[d]], 1.2, 0.8);
      }
      TE(ctx, cx, cy, 26 * k, 16 * k, 0.15, O);
      TE(ctx, cx - 26 * k, cy - 8 * k, 13 * k, 11 * k, 0, O);
      if (bat) { for (const s of [1, -1]) T(ctx, [[cx - 30 * k + s * 4, cy - 16 * k], [cx - 30 * k + s * 7, cy - 30 * k, 1], [cx - 24 * k + s * 4, cy - 16 * k]], O, 0.5); olhoP(ctx, cx - 32 * k, cy - 10 * k, 2 * k, 'brilho', [255, 80, 60]); return; }
      T(ctx, [[cx - 36 * k, cy - 10 * k], [cx - 56 * k, cy - 4 * k], [cx - 58 * k, cy + 1 * k, 1], [cx - 36 * k, cy - 2 * k]], { cor: [50, 46, 42], tom: 0.3, hach: 0.3 }, 0.5);
      if (P.olhoHumano) { TE(ctx, cx - 28 * k, cy - 11 * k, 4.4 * k, 3 * k, 0, { cor: [236, 228, 212], tom: 0.86, hach: 0, cont: 0.7 }); ctx.fillStyle = rgba([90, 110, 80]); ctx.beginPath(); ctx.arc(cx - 29 * k, cy - 11 * k, 2 * k, 0, TAU); ctx.fill(); ctx.fillStyle = rgba(TINTA); ctx.beginPath(); ctx.arc(cx - 29 * k, cy - 11 * k, 0.9 * k, 0, TAU); ctx.fill(); if (QUADRO === 'piscar') pena(ctx, [[cx - 33 * k, cy - 11 * k], [cx - 24 * k, cy - 11 * k]], 1.6 * k, 0.95); }
      else olhoP(ctx, cx - 28 * k, cy - 11 * k, 1.8 * k, 'fera', [200, 190, 160]);
      for (let i = 0; i < 5; i++) pena(ctx, [[cx + 22 * k, cy + 4 * k], [cx + (40 + i * 3) * k, cy + (6 + i * 4) * k]], 2, 0.85);
      return;
    }
    /* pousada: corvo grande de perfil, olhando para a esquerda */
    sombraChao(ctx, cx, 200);
    if (P.livro) { T(ctx, [[60, ch - 4], [160, ch - 22], [260, ch - 6], [250, ch + 6], [160, ch - 8], [70, ch + 8]], { cor: [200, 186, 150], tom: 0.72, hach: 0.4 }, 0.4); for (let i = 0; i < 8; i++) { pena(ctx, [[80 + i * 9, ch - 2 - i * 2], [120 + i * 4, ch - 12 - i]], 0.6, 0.5); pena(ctx, [[175 + i * 9, ch - 18 + i * 1.5], [205 + i * 6, ch - 10 + i]], 0.6, 0.5); } }
    for (const s of [1, -1]) { const x = cx + 10 + s * 18; TT(ctx, [[x, ch - 70, 5], [x - 4, ch - 30, 3], [x - 2, ch - 8, 2.4]], { cor: [60, 56, 50], tom: 0.3, hach: 0.4 }); for (let q = -1; q <= 1; q++) T(ctx, [[x - 2, ch - 8], [x - 16 + q * 8, ch + 2 + Math.abs(q) * 2, 1], [x + 2, ch - 6]], { cor: [60, 56, 50], tom: 0.3, hach: 0.3 }, 0.4); }
    const cauda = forma(serrilha([[cx + 60, ch - 120], [cx + 140, ch - 40], [cx + 150, ch - 22], [cx + 120, ch - 30], [cx + 50, ch - 80]], 5, r, 2), 0.6);
    tinta(ctx, cauda, Ol);
    const corpo = [[cx - 70, ch - 190], [cx - 30, ch - 210], [cx + 40, ch - 180], [cx + 80, ch - 120], [cx + 60, ch - 70], [cx, ch - 52], [cx - 50, ch - 80], [cx - 76, ch - 130]];
    tinta(ctx, forma(P.velho ? serrilha(corpo, 5, r, 2) : corpo, 0.85), O);
    tinta(ctx, forma(serrilha([[cx - 40, ch - 175], [cx + 40, ch - 170], [cx + 100, ch - 110], [cx + 120, ch - 70], [cx + 60, ch - 80], [cx - 10, ch - 110]], 4, r, 2), 0.7), Object.assign({}, O, { tom: O.tom + 0.04 }));
    for (let i = 0; i < 6; i++) pena(ctx, [[cx - 10 + i * 18, ch - 150 + i * 10], [cx + 30 + i * 16, ch - 100 + i * 6]], 1, 0.7);
    const hx = cx - 70, hy = ch - 200;
    TE(ctx, hx, hy, 30, 26, 0, O);
    const bico = P.bicoFerro ? { cor: [120, 120, 126], tom: 0.6, tex: 'metal', hach: 0.4 } : { cor: [50, 46, 42], tom: 0.3, hach: 0.4 };
    T(ctx, [[hx - 18, hy - 12], [hx - 80, hy + 4], [hx - 84, hy + 14, 1], [hx - 60, hy + 12], [hx - 18, hy + 10]], bico, 0.6);
    pena(ctx, [[hx - 80, hy + 8], [hx - 20, hy + 4]], 1.2, 0.85);
    olhoP(ctx, hx - 12, hy - 6, 4.5, P.velho ? 'humano' : 'fera', [210, 200, 170]);
    if (P.velho) for (let i = 0; i < 10; i++) pena(ctx, [[hx + r.f(-20, 30), hy + r.f(10, 40)], [hx + r.f(-26, 40), hy + r.f(30, 70)]], 0.8, 0.6, [200, 190, 170]);
  }
  /* ---------- serpente ---------- */
  function serpente(ctx, P, r) {
    const c = P.cor || [120, 100, 64], ch = CHAO;
    const O = { cor: c, tom: 0.45, tex: 'escama', escala: 4.5, hach: 0.6 };
    sombraChao(ctx, 176, 220);
    /* rodilha em espiral no chao, desenhada de tras para a frente, e o pescoco que se ergue em S */
    const esp = [];
    for (let i = 0; i <= 30; i++) { const u2 = i / 30, a = PI * 0.15 + u2 * TAU * 1.55, R = 92 * (1 - u2 * 0.42); esp.push([178 + Math.cos(a) * R, ch - 20 - u2 * 26 + Math.sin(a) * R * 0.2, 5 + 15 * Math.min(1, u2 * 3), Math.sin(a)]); }
    const e0 = esp[30], pesc = [[e0[0], e0[1], 20], [e0[0] - 24, e0[1] - 36, 17], [e0[0] - 6, e0[1] - 86, 14], [e0[0] - 28, e0[1] - 126, 12], [e0[0] - 50, e0[1] - 138, 11]];
    const segs = [];
    for (let i = 0; i < 30; i += 3) { const pts = esp.slice(i, Math.min(31, i + 5)); segs.push({ pts, z: pts.reduce((s, p) => s + p[3], 0) / pts.length + i * 0.004 }); }
    segs.sort((x, y) => x.z - y.z);
    for (const sg of segs) TT(ctx, sg.pts.map(p => [p[0], p[1], p[2]]), Object.assign({}, O, { tom: sg.z < 0 ? 0.36 : 0.47, sombra: sg.z < 0 ? 1.25 : 1 }), 0.7);
    TT(ctx, pesc, O, 0.7);
    for (let i = 0; i < 5; i++) { const q = [lerp(pesc[0][0], pesc[3][0], i / 5) + 6, lerp(pesc[0][1], pesc[3][1], i / 5)]; guache(ctx, [[q[0] - 4, q[1]], [q[0] + 4, q[1] + 2]], 1.4, 0.35); }
    const js = pesc;
    const cabeca = js[js.length - 1];
    if (P.fogo) { const rr = Rng(hash('serpfogo')); for (let i = 4; i < esp.length; i += 4) if (esp[i][3] > -0.2) chamas(ctx, esp[i][0], esp[i][1] - esp[i][2] * 0.6, esp[i][2] * 0.8, esp[i][2] * 2.2, rr, 2, 0.6); }
    if (P.naga) { const t = Object.assign({ alt: 200, cx: cabeca[0] + 6, chao: cabeca[1] + 20, pele: { cor: [176, 140, 104], tom: 0.55 }, roupa: 'nada', cabelo: { cor: [30, 24, 20], estilo: 'longo' }, fem: 1, pose: 'abertos' }, P.torso || {}); figuraTorso(ctx, t, r); if (P.fogo) { const rr = Rng(hash('nagafogo')); chamas(ctx, t.cx - 4, t.chao - t.alt / 8 * 3.9, 12, 34, rr, 3, 0.75); } return; }
    const [hx, hy] = [cabeca[0] - 12, cabeca[1] - 6];
    T(ctx, [[hx + 22, hy + 8], [hx + 14, hy - 14], [hx - 16, hy - 16], [hx - 40, hy - 4], [hx - 44, hy + 6], [hx - 16, hy + 14]], Object.assign({}, O, { escala: 3 }), 0.8);
    pena(ctx, [[hx - 44, hy + 6], [hx - 20, hy + 6], [hx + 10, hy + 2]], 1.2, 0.9);
    T(ctx, [[hx - 30, hy + 7], [hx - 27, hy + 16, 1], [hx - 24, hy + 7]], { cor: [230, 220, 190], tom: 0.85, hach: 0, cont: 0.5 }, 0.2);
    const ln = QUADRO === 'piscar' ? 0.6 : 1;
    pena(ctx, [[hx - 44, hy + 7], [hx - 44 - 14 * ln, hy + 9], [hx - 50 - 16 * ln, hy + 4]], 1, 0.9, [150, 30, 30]); pena(ctx, [[hx - 44 - 14 * ln, hy + 9], [hx - 50 - 16 * ln, hy + 14]], 1, 0.9, [150, 30, 30]);
    olhoP(ctx, hx - 14, hy - 6, 3, 'fera', [230, 190, 60]);
  }
  /* ---------- larva (cria da fome, vermes) ---------- */
  function larva(ctx, P, r) {
    const c = P.cor || [180, 160, 130], ch = CHAO;
    const O = { cor: c, tom: 0.62, hach: 0.6, tex: 'podre' };
    sombraChao(ctx, 170, 220);
    const n = 9, seg = [];
    for (let i = 0; i < n; i++) { const u2 = i / (n - 1); seg.push([260 - u2 * 150 - Math.sin(u2 * PI) * 10, ch - 26 - Math.pow(u2, 2.2) * 150, 20 + Math.sin(u2 * PI * 0.9) * 20 + u2 * 8]); }
    for (let i = 0; i < n; i++) { const [x, y, s] = seg[i]; TE(ctx, x, y, s * 1.05, s * 0.9, -0.5 - i * 0.08, O); if (P.patas) for (const sd of [-1, 1]) pena(ctx, [[x, y + s * 0.7], [x + sd * 6, y + s + 8]], 1.4, 0.85); }
    const [hx, hy, hs] = seg[n - 1];
    /* boca redonda de lampreia, de frente para a luz */
    const mx = hx - hs * 0.55, my = hy - hs * 0.1, ab = QUADRO === 'piscar' ? 0.85 : 1;
    TE(ctx, mx, my, hs * 0.8 * ab, hs * 0.86 * ab, -0.4, { cor: [140, 60, 56], tom: 0.35, hach: 0.4 });
    TE(ctx, mx, my, hs * 0.5 * ab, hs * 0.55 * ab, -0.4, { cor: [30, 10, 8], tom: 0.05, hach: 0, realce: 0 });
    for (let anelI = 0; anelI < 2; anelI++) for (let k = 0; k < 12; k++) {
      const a = k / 12 * TAU, rr = hs * (0.75 - anelI * 0.2) * ab, x = mx + Math.cos(a) * rr, y = my + Math.sin(a) * rr * 1.08;
      const tx = mx + Math.cos(a) * rr * 0.62, ty = my + Math.sin(a) * rr * 0.65;
      T(ctx, [[x + Math.cos(a + 1.6) * 2.2, y + Math.sin(a + 1.6) * 2.2], [tx, ty, 1], [x + Math.cos(a - 1.6) * 2.2, y + Math.sin(a - 1.6) * 2.2]], { cor: [236, 226, 200], tom: 0.86, hach: 0, cont: 0.5 }, 0.2);
    }
    for (let i = 0; i < 8; i++) pena(ctx, [[mx + r.f(-10, 10), my + hs * 0.8], [mx + r.f(-12, 12), my + hs * 0.8 + r.f(6, 18)]], 1, 0.6, [170, 160, 120]);
  }
  /* ---------- árvore viva, guardião de seiva, cogumelos ---------- */
  function arvore(ctx, P, r) {
    const ch = CHAO, cx = 165;
    if (P.fungo) {
      sombraChao(ctx, cx, 220);
      for (let i = 0; i < 5; i++) { const x = 80 + i * 40 + r.f(-8, 8), h = r.f(70, 170) * (i === 2 ? 1.25 : 1), w = h * 0.45; TT(ctx, [[x, ch, w * 0.22], [x + r.f(-6, 6), ch - h, w * 0.16]], { cor: [210, 196, 170], tom: 0.72, hach: 0.5 }); const f = T(ctx, [[x - w, ch - h + 6], [x - w * 0.8, ch - h - w * 0.4], [x, ch - h - w * 0.55], [x + w * 0.8, ch - h - w * 0.4], [x + w, ch - h + 6], [x, ch - h - 2]], { cor: P.cor || [150, 90, 80], tom: 0.4, hach: 0.6 }, 0.8); for (let k = 0; k < 4; k++) TE(ctx, x + r.f(-w * 0.6, w * 0.6), ch - h - r.f(4, w * 0.4), 3, 2.4, 0, { cor: [230, 220, 200], tom: 0.85, hach: 0, cont: 0.5 }); }
      return;
    }
    sombraChao(ctx, cx, 260);
    const cor_ = P.cor || [96, 74, 50], O = { cor: cor_, tom: 0.38, tex: 'casca', hach: 0.7 };
    /* raízes */
    for (let i = 0; i < 6; i++) { const s = i < 3 ? -1 : 1, k = i % 3; TT(ctx, [[cx + s * 18, ch - 40, 14], [cx + s * (40 + k * 26), ch - 12, 8], [cx + s * (70 + k * 34), ch - 2, 2]], Object.assign({}, O, { tom: 0.32 })); }
    /* galhos */
    const ramo = (x, y, ang, len, w, n) => {
      const x1 = x + Math.cos(ang) * len, y1 = y + Math.sin(ang) * len;
      TT(ctx, [[x, y, w], [lerp(x, x1, 0.5) + r.f(-6, 6), lerp(y, y1, 0.5), w * 0.75], [x1, y1, Math.max(1, w * 0.45)]], O);
      if (n > 0) { ramo(x1, y1, ang - r.f(0.3, 0.7), len * 0.68, w * 0.6, n - 1); ramo(x1, y1, ang + r.f(0.3, 0.6), len * 0.62, w * 0.55, n - 1); }
      else if (P.folhas) for (let k = 0; k < 3; k++) TE(ctx, x1 + r.f(-12, 12), y1 + r.f(-10, 10), r.f(14, 24), r.f(10, 16), r(), { cor: P.flores ? [110, 120, 70] : [70, 90, 50], tom: 0.36, hach: 0.6, tex: 'pena', dir: 1.5 });
    };
    const topo = ch - 210;
    ramo(cx - 6, topo + 30, -PI / 2 - 0.7, 70, 13, 2);
    ramo(cx + 6, topo + 20, -PI / 2 + 0.6, 72, 13, 2);
    ramo(cx, topo, -PI / 2 - 0.05, 60, 12, 2);
    /* tronco */
    const tronco = forma([[cx - 46, ch - 8], [cx - 30, ch - 80], [cx - 34, ch - 150], [cx - 22, topo], [cx + 22, topo], [cx + 36, ch - 150], [cx + 32, ch - 80], [cx + 50, ch - 8]], 0.8);
    tinta(ctx, tronco, O);
    /* braços (galhos que agarram) */
    for (const s of [-1, 1]) TT(ctx, [[cx + s * 28, ch - 150, 12], [cx + s * 80, ch - 130, 8], [cx + s * 104, ch - 90, 5], [cx + s * 96, ch - 66, 2]], Object.assign({}, O, { tom: s > 0 ? 0.3 : 0.4 }));
    /* rosto na casca */
    const fx = cx - 4, fy = ch - 140;
    for (const s of [-1, 1]) { TE(ctx, fx + s * 12, fy, 7, 5, s * 0.3, { cor: [12, 8, 6], tom: 0.04, hach: 0, realce: 0 }); olhoP(ctx, fx + s * 12, fy, 2, 'brilho', P.olhoCor || [220, 230, 120]); }
    T(ctx, [[fx - 16, fy + 24], [fx - 4, fy + 20], [fx + 14, fy + 26], [fx + 8, fy + 40], [fx - 10, fy + 38]], { cor: [12, 8, 6], tom: 0.04, hach: 0, realce: 0 }, 0.7);
    if (QUADRO === 'piscar') T(ctx, [[fx - 12, fy + 30], [fx + 10, fy + 32], [fx + 6, fy + 46], [fx - 8, fy + 44]], { cor: [12, 8, 6], tom: 0.04, hach: 0, realce: 0, cont: 0 }, 0.7);
    if (P.vinhas) for (let i = 0; i < 6; i++) { const x = cx + r.f(-90, 90); pena(ctx, [[x, ch - 150 + r.f(-20, 20)], [x + r.f(-10, 10), ch - 90], [x + r.f(-16, 16), ch - 40]], 1.6, 0.8, [50, 70, 40]); }
    if (P.flores) for (let i = 0; i < 14; i++) { const x = cx + r.f(-110, 110), y = r.f(40, ch - 150); for (let k = 0; k < 5; k++) TE(ctx, x + Math.cos(k * 1.26) * 3, y + Math.sin(k * 1.26) * 3, 2.4, 1.6, k * 1.26, { cor: r.pick([[220, 200, 200], [230, 214, 160]]), tom: 0.82, hach: 0, cont: 0.4 }); }
  }
  /* ---------- espectros, sombras, aparições ---------- */
  function espectro(ctx, P, r) {
    /* figura encapuzada que flutua: ombros largos, mangas rasgadas, braços de osso que avançam para a esquerda,
       e o corpo que se desfaz em tiras longas antes de tocar o chão */
    const ch = CHAO, cx = 168, esc = P.escuro, g = P.grande ? 1.1 : 1, pis = QUADRO === 'piscar' ? 1 : 0;
    const c = esc ? [22, 18, 20] : P.cor || [150, 168, 170], al = esc ? 0.94 : 0.66;
    const O = { cor: c, tom: esc ? 0.03 : 0.5, hach: esc ? 0 : 0.85, alfa: al, realce: esc ? 0 : 0.55, cont: esc ? 0.35 : 0.7, mancha: 0, sombra: 1.25 };
    const Ot = Object.assign({}, O, { tom: O.tom - 0.1 });
    suave(ctx, cx, ch + 2, 60, 6, 0, [20, 12, 8], 0.28);
    if (!esc) { ctx.save(); ctx.globalCompositeOperation = 'screen'; suave(ctx, cx - 10, 150, 115 * g, 140 * g, 0, P.olhoCor ? mix(P.olhoCor, [120, 140, 140], 0.5) : [120, 150, 150], 0.3); ctx.restore(); }
    else for (let i = 0; i < 10; i++) suave(ctx, cx + r.f(-90, 90), r.f(60, 300), r.f(20, 50), r.f(14, 30), 0, [14, 10, 12], 0.3);
    const topo = 34 - (g - 1) * 20, oy = topo + 82, base = topo + 196;
    /* tiras do fim do corpo (atrás) */
    for (let i = 0; i < 9; i++) {
      const x = cx + (i - 4) * 15 * g + r.f(-4, 4), fim = ch - r.f(30, 70) - Math.abs(i - 4) * 6, w = r.f(6, 11) * g, desv = r.f(10, 30);
      T(ctx, [[x - w, base - 30], [x + w, base - 30], [x + w * 0.6 + desv * 0.6, lerp(base, fim, 0.6)], [x + desv, fim, 1], [x + w * 0.1 + desv * 0.5, lerp(base, fim, 0.7)], [x - w * 0.8 + desv * 0.3, lerp(base, fim, 0.4)]], i % 2 ? Ot : O, 0.8);
    }
    /* braço de trás */
    const braco = (y0, alc, frente) => {
      const o = frente ? [cx - 56 * g, oy + 4] : [cx + 44 * g, oy + 8];
      const cot = [o[0] - (frente ? 42 : 20) * g - pis * 3, o[1] + (frente ? 30 : 44)], pun = [cot[0] - 46 * g - pis * 4, cot[1] + alc];
      T(ctx, serrilha([[o[0] + 16, o[1] - 10], [cot[0] + 6, cot[1] - 14], [cot[0] - 14, cot[1] + 4], [cot[0] - 8, cot[1] + 22], [o[0] + 10, o[1] + 34]], 4, r, 2), frente ? O : Ot, 0.6);
      const osso = { cor: esc ? [30, 26, 28] : [206, 200, 180], tom: esc ? 0.05 : 0.7, hach: 0.4, alfa: esc ? 0.95 : 0.9, cont: 0.7 };
      TT(ctx, [[cot[0] - 6, cot[1] + 6, 3.4], [pun[0], pun[1], 2.4]], osso);
      for (let k = -1; k <= 2; k++) TT(ctx, [[pun[0], pun[1], 2], [pun[0] - 10, pun[1] + k * 5 - 3, 1.4], [pun[0] - 22 - (P.garras ? 6 : 0), pun[1] + k * 8, 0.5]], osso);
    };
    braco(4, 10, false);
    /* manto principal */
    const barra = []; for (let i = 0; i <= 10; i++) { const u2 = i / 10; barra.push([lerp(cx + 66 * g, cx - 70 * g, u2), base + (i % 2 ? r.f(10, 40) : -r.f(0, 10))]); }
    const corpo = forma([[cx - 22 * g, topo + 56], [cx - 64 * g, oy], [cx - 78 * g, oy + 40], [cx - 72 * g, base - 20], ...barra.slice().reverse(), [cx + 70 * g, base - 30], [cx + 72 * g, oy + 36], [cx + 58 * g, oy + 2], [cx + 22 * g, topo + 56]], 0.75);
    tinta(ctx, corpo, O);
    ctx.save(); ctx.clip(corpo.p);
    for (let i = 0; i < 9; i++) { const x = cx + r.f(-60, 60) * g; pena(ctx, [[x, oy + 6], [x + r.f(-8, 8), oy + 70], [x + r.f(-14, 14), base + 30]], r.f(0.8, 1.6), esc ? 0.3 : 0.55); if (!esc) guache(ctx, [[x - 3, oy + 10], [x - 4 + r.f(-6, 6), base]], r.f(0.8, 1.8), 0.22); }
    if (!esc) suave(ctx, cx + 30, oy + 60, 60, 90, 0, [10, 12, 14], 0.4);
    ctx.restore();
    /* cabeça: capuz pontudo com escuridão e um crânio apagado lá dentro */
    const hx = cx - 10, hy = topo + 34;
    if (P.capuz || !P.fem) {
      const ext = [[hx - 44 * g, hy + 48], [hx - 46 * g, hy + 2], [hx - 26 * g, hy - 32 * g], [hx + 6, hy - 58 * g], [hx + 34 * g, hy - 28 * g], [hx + 48 * g, hy + 10], [hx + 46 * g, hy + 52]];
      const int = [[hx - 26 * g, hy + 34], [hx - 30 * g, hy + 2], [hx - 14, hy - 26 * g], [hx + 16 * g, hy - 20 * g], [hx + 26 * g, hy + 6], [hx + 20 * g, hy + 36]];
      T(ctx, int, { cor: [8, 5, 5], tom: 0.02, hach: 0, realce: 0, cont: 0, alfa: 0.97 }, 0.8);
      if (!esc) { ctx.save(); ctx.globalAlpha = 0.28; TE(ctx, hx - 4, hy + 4, 15 * g, 19 * g, 0, { cor: [200, 200, 186], tom: 0.7, hach: 0, cont: 0 }); ctx.restore(); }
      tinta(ctx, anel(ext, int, 0.8), O);
      pena(ctx, [[hx - 40 * g, hy + 4], [hx - 20 * g, hy - 30 * g], [hx + 6, hy - 54 * g]], 1, 0.6);
    } else {
      TE(ctx, hx, hy, 20 * g, 26 * g, 0, Object.assign({}, O, { tom: esc ? 0.04 : 0.68 }));
      for (let i = 0; i < 16; i++) { const x = hx + r.f(-18, 24); pena(ctx, [[x, hy - 22], [x + 20 + r.f(0, 30), hy + r.f(10, 40)], [x + 50 + r.f(0, 50), hy + r.f(40, 130)]], r.f(0.8, 2), 0.55, esc ? [20, 16, 18] : [210, 214, 212]); }
      TE(ctx, hx - 4, hy + 12, 6, 9 * (pis ? 1.35 : 1), 0, { cor: [10, 6, 6], tom: 0.03, hach: 0, realce: 0 });
    }
    const ec = esc ? [240, 240, 230] : P.olhoCor || [170, 230, 255];
    olhoP(ctx, hx - 12, hy + 2, 3.2 * g, 'brilho', ec); olhoP(ctx, hx + 6, hy + 2, 2.8 * g, 'brilho', ec);
    braco(4, -14, true);
    if (esc) suaveForma(ctx, corpo, [6, 4, 6], 0.25, 14);
  }
  /* ---------- elementais ---------- */
  function elemental(ctx, P, r) {
    const ch = CHAO, cx = 160, el = P.el || 'fogo', pis = QUADRO === 'piscar';
    if (el === 'fogo') {
      ctx.save(); ctx.globalCompositeOperation = 'screen'; suave(ctx, cx, 190, 150, 170, 0, [200, 110, 50], 0.35); ctx.restore();
      if (P.forma === 'brasa') {
        suave(ctx, cx, ch + 2, 60, 6, 0, [20, 12, 8], 0.4);
        const rr = Rng(hash('brasa' + (P.cor || '')));
        chamas(ctx, cx, 200, 60, 140, rr, 6);
        const pts = []; for (let i = 0; i < 11; i++) { const a = i / 11 * TAU; pts.push([cx + Math.cos(a) * (46 + r.f(-8, 8)), 210 + Math.sin(a) * (40 + r.f(-8, 8))]); }
        tinta(ctx, forma(pts, 0.5), { cor: [50, 36, 30], tom: 0.14, tex: 'brasa', hach: 0.4 });
        for (const s of [-1, 1]) olhoP(ctx, cx - 10 + s * 12, 204, 4, 'brilho', [255, 230, 150]);
        T(ctx, [[cx - 22, 222], [cx, 218], [cx + 16, 224], [cx, 232]], { cor: [255, 170, 60], tom: 0.9, hach: 0, cont: 0.6 }, 0.6);
        for (let i = 0; i < 14; i++) brilho(ctx, cx + r.f(-90, 90), r.f(60, 300), r.f(1, 2.5), [255, 180, 80], 0.6);
        return;
      }
      if (P.forma === 'mulher') {
        const t = { alt: 268, roupa: 'vestido', roupaCor: [60, 30, 20], roupaTom: 0.2, pele: { cor: [70, 40, 30], tom: 0.22, tex: 'brasa' }, cabelo: null, fem: 1, pose: 'abertos', olhos: { tipo: 'brilho', cor: [255, 230, 160] }, chamasCorpo: 1, roda: 1.5, garras: 0 };
        figuraCompleta(ctx, t, r);
        const rr = Rng(hash('cab_fogo'));
        for (let i = 0; i < 6; i++) chamas(ctx, 150 + i * 8, 80 - i * 4, 14, 70, rr, 2, 0.9);
        return;
      }
      /* coluna de fogo com um núcleo de brasa em forma de gente: tronco, braços abertos e cabeça */
      const rr = Rng(hash('chama' + P.cor)), B = { cor: [64, 32, 20], tom: 0.18, tex: 'brasa', hach: 0.3 };
      chamas(ctx, cx, ch - 2, 74, 130, rr, 5, 0.8);
      T(ctx, [[cx - 10, ch - 36], [cx - 44, ch - 118], [cx - 56, ch - 186], [cx - 28, ch - 212], [cx + 28, ch - 212], [cx + 54, ch - 184], [cx + 42, ch - 118], [cx + 12, ch - 36], [cx, ch - 8]], B, 0.7);
      for (const s of [-1, 1]) { TT(ctx, [[cx + s * 44, ch - 196, 12], [cx + s * 84, ch - 172 - (pis ? 4 : 0), 9], [cx + s * 102, ch - 130, 7]], B); chamas(ctx, cx + s * 102, ch - 124, 16, 58, rr, 3, 0.85); chamas(ctx, cx + s * 38, ch - 200, 22, 60, rr, 3, 0.7); }
      TE(ctx, cx - 4, ch - 236, 21, 25, 0, B);
      chamas(ctx, cx - 4, ch - 226, 32, 92, rr, 5, 0.9);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 8; i++) { let x = cx + rr.f(-36, 36), y = ch - rr.f(60, 200); const pts = [[x, y]]; for (let k = 0; k < 3; k++) { x += rr.f(-7, 7); y += rr.f(4, 10); pts.push([x, y]); } traco(ctx, pts, 1.4, [255, 160, 60], pis ? 0.9 : 0.7); }
      ctx.restore();
      for (const s of [-1, 1]) olhoP(ctx, cx - 6 + s * 9, ch - 240, 3.6, 'brilho', [255, 240, 190]);
      for (let i = 0; i < 14; i++) brilho(ctx, cx + r.f(-110, 110), r.f(40, 300), r.f(1, 2.4), [255, 180, 80], 0.6);
      return;
    }
    if (el === 'agua') {
      sombraChao(ctx, cx, 200);
      const O = { cor: [80, 110, 120], tom: 0.5, hach: 0.6, alfa: 0.85 };
      const pts = [[cx - 90, ch], [cx - 70, ch - 120], [cx - 40, ch - 200], [cx, ch - 250], [cx + 50, ch - 210], [cx + 30, ch - 180], [cx + 70, ch - 140], [cx + 100, ch]];
      tinta(ctx, forma(pts, 0.8), O);
      for (let i = 0; i < 7; i++) guache(ctx, [[cx - 70 + i * 22, ch - 20], [cx - 60 + i * 20, ch - 120 - i * 8], [cx - 40 + i * 14, ch - 200]], 1.6, 0.4);
      for (const s of [-1, 1]) TT(ctx, [[cx + s * 40, ch - 170, 14], [cx + s * 100, ch - 150 - (pis ? 6 : 0), 9], [cx + s * 120, ch - 190, 4]], O);
      for (const s of [-1, 1]) olhoP(ctx, cx - 6 + s * 12, ch - 210, 3.4, 'brilho', [200, 240, 255]);
      return;
    }
    /* ar: redemoinho */
    for (let i = 0; i < 14; i++) { const y = 60 + i * 18, w = 20 + i * 7; ctx.save(); ctx.strokeStyle = rgba(OSSO, 0.45); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(cx + Math.sin(i + (pis ? 0.5 : 0)) * 10, CHAO - y, w * 1.2, w * 0.28, 0, 0.2, PI * 1.7); ctx.stroke(); ctx.restore(); pena(ctx, [[cx - w, CHAO - y], [cx + w, CHAO - y - 4]], 0.8, 0.4); }
    for (const s of [-1, 1]) olhoP(ctx, cx - 6 + s * 14, 90, 3.6, 'brilho', [220, 240, 255]);
  }
  /* ---------- gosma e cubo ---------- */
  function gosma(ctx, P, r) {
    const ch = CHAO, cx = 160, c = P.cor || [110, 140, 90];
    sombraChao(ctx, cx, 240);
    if (P.cubo) {
      const O = { cor: c, tom: 0.65, hach: 0.4, alfa: 0.55 };
      T(ctx, [[60, ch], [60, ch - 180], [110, ch - 220], [270, ch - 220], [270, ch - 40], [220, ch]], O, 0.1);
      pena(ctx, [[60, ch - 180], [220, ch - 180], [270, ch - 220]], 1.2, 0.8); pena(ctx, [[220, ch - 180], [220, ch]], 1.2, 0.8);
      figura(ctx, { alt: 150, cx: 150, chao: ch - 30, esqueleto: 1, cabeca: 'cranio', pele: Object.assign({}, OSSO_P, { tom: 0.6 }), roupa: 'nada', pose: 'zumbi', olhos: { tipo: 'vazio' } }, r);
      ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = rgba(c); ctx.fillRect(60, ch - 180, 160, 180); ctx.restore();
      return;
    }
    const pts = []; for (let i = 0; i <= 14; i++) { const u2 = i / 14, x = lerp(40, 290, u2); pts.push([x, ch - Math.sin(u2 * PI) * (150 + r.f(-20, 30)) - (i % 3 === 0 ? 20 : 0)]); }
    pts.push([290, ch], [40, ch]);
    const f = forma(pts, 0.8);
    tinta(ctx, f, { cor: c, tom: 0.45, hach: 0.5, alfa: 0.9 });
    ctx.save(); ctx.clip(f.p);
    for (let i = 0; i < 3; i++) { const x = r.f(90, 230), y = r.f(ch - 110, ch - 30); TE(ctx, x, y, 10, 12, 0, { cor: [210, 200, 170], tom: 0.7, alfa: 0.6, hach: 0.2 }); TE(ctx, x - 3, y, 2.4, 3, 0, { cor: [10, 6, 4], tom: 0.05, hach: 0 }); TE(ctx, x + 4, y, 2.4, 3, 0, { cor: [10, 6, 4], tom: 0.05, hach: 0 }); }
    for (let i = 0; i < 8; i++) guache(ctx, [[r.f(50, 280), r.f(ch - 160, ch - 20)], [r.f(50, 280), r.f(ch - 160, ch - 20)]], 1.4, 0.35);
    ctx.restore();
    for (let i = 0; i < 6; i++) { const x = r.f(60, 270); pena(ctx, [[x, ch - 2], [x + 2, ch + 6]], 2, 0.6, mul(c, 0.5)); }
    if (P.olhos !== 0) for (let i = 0; i < 3; i++) olhoP(ctx, r.f(110, 210), r.f(ch - 130, ch - 70), 3, 'fera', [230, 220, 120]);
  }
  /* ---------- dragão ---------- */
  function dragao(ctx, P, r) {
    const c = P.cor || [120, 90, 70], ch = CHAO, cx = 175, O = { cor: c, tom: 0.42, tex: 'escama', escala: 5, hach: 0.7 }, Ol = Object.assign({}, O, { tom: 0.3, sombra: 1.3 });
    sombraChao(ctx, cx, 270);
    const asa = (tras) => {
      const b = [cx - 10, ch - 150], up = QUADRO === 'piscar' ? 0.93 : 1;
      const pts = [b, [b[0] + 20, b[1] - 110 * up], [b[0] + 80, b[1] - 150 * up], [b[0] + 140, b[1] - 120 * up], [b[0] + 120, b[1] - 80 * up], [b[0] + 140, b[1] - 40], [b[0] + 100, b[1] - 20], [b[0] + 90, b[1] + 10], [b[0] + 40, b[1] + 6]];
      tinta(ctx, forma(pts.map(p => [p[0] + (tras ? 30 : 0), p[1] - (tras ? 10 : 0)]), 0.4), Object.assign({}, tras ? Ol : O, { tex: null, tom: tras ? 0.3 : 0.4 }));
      for (const d of [3, 5, 7]) pena(ctx, [[pts[2][0] + (tras ? 30 : 0), pts[2][1] - (tras ? 10 : 0)], [pts[d][0] + (tras ? 30 : 0), pts[d][1] - (tras ? 10 : 0)]], 1.6, 0.8);
      TT(ctx, [[b[0] + (tras ? 30 : 0), b[1] - (tras ? 10 : 0), 6], [pts[1][0] + (tras ? 30 : 0), pts[1][1] - (tras ? 10 : 0), 4], [pts[2][0] + (tras ? 30 : 0), pts[2][1] - (tras ? 10 : 0), 2]], tras ? Ol : O);
    };
    asa(true);
    TT(ctx, [[cx + 60, ch - 90, 22], [cx + 110, ch - 60, 14], [cx + 130, ch - 20, 8], [cx + 100, ch - 6, 4], [cx + 60, ch - 4, 1.5]], O);
    if (!P.duasPatas) { TT(ctx, [[cx - 40, ch - 80, 11], [cx - 46, ch - 36, 8], [cx - 56, ch - 4, 6]], Ol); }
    TT(ctx, [[cx + 40, ch - 80, 18], [cx + 30, ch - 40, 10], [cx + 44, ch - 4, 7]], Ol);
    T(ctx, [[cx - 70, ch - 110], [cx - 40, ch - 140], [cx + 40, ch - 130], [cx + 80, ch - 100], [cx + 70, ch - 60], [cx, ch - 52], [cx - 60, ch - 66]], O);
    for (let i = 0; i < 6; i++) pena(ctx, [[cx - 40 + i * 20, ch - 70], [cx - 36 + i * 20, ch - 56]], 1, 0.6);
    TT(ctx, [[cx + 20, ch - 80, 17], [cx + 6, ch - 40, 10], [cx + 20, ch - 4, 7]], O);
    if (!P.duasPatas) TT(ctx, [[cx - 54, ch - 86, 12], [cx - 66, ch - 44, 8], [cx - 80, ch - 4, 6]], O);
    const pesc = [[cx - 60, ch - 110, 20], [cx - 90, ch - 160, 15], [cx - 96, ch - 200, 12], [cx - 110, ch - 226, 10]];
    TT(ctx, pesc, O);
    for (let i = 0; i < 7; i++) { const u2 = i / 6, x = lerp(cx + 100, cx - 100, u2), y = lerp(ch - 60, ch - 228, u2) - (u2 < 0.5 ? 70 * Math.sin(u2 * PI * 2) : 0); T(ctx, [[x - 5, y - 4], [x + 3, y - 16, 1], [x + 6, y - 2]], Object.assign({}, O, { tom: 0.6, tex: null }), 0.4); }
    asa(false);
    const hx = cx - 116, hy = ch - 236, ab = QUADRO === 'piscar' ? 0.7 : 1;
    T(ctx, [[hx + 4, hy + 8], [hx - 40, hy + 16 + 8 * ab], [hx - 44, hy + 22 + 8 * ab], [hx - 6, hy + 20]], Object.assign({}, O, { tom: 0.34 }), 0.6);
    T(ctx, [[hx + 22, hy + 6], [hx + 18, hy - 16], [hx - 6, hy - 18], [hx - 48, hy + 2], [hx - 50, hy + 12], [hx - 10, hy + 12]], O, 0.7);
    for (const s of [1, -1]) TT(ctx, [[hx + 12, hy - 14, 4], [hx + 34 + s * 4, hy - 36 - s * 6, 2.6], [hx + 54 + s * 6, hy - 40 - s * 10, 0.6]], { cor: [214, 200, 170], tom: s > 0 ? 0.55 : 0.72, hach: 0.4 });
    for (let k = 0; k < 4; k++) T(ctx, [[hx - 44 + k * 9, hy + 12], [hx - 41 + k * 9, hy + 18, 1], [hx - 38 + k * 9, hy + 12]], { cor: [236, 226, 200], tom: 0.86, hach: 0, cont: 0.5 }, 0.2);
    olhoP(ctx, hx - 10, hy - 6, 3.4, 'fera', [255, 200, 60]);
    if (P.sopro) chamas(ctx, hx - 70, hy + 30, 22, 50, r, 3);
  }
  /* ---------- tentáculos (aberrações, polvos) ---------- */
  function tentaculos(ctx, P, r) {
    const c = P.cor || [140, 90, 90], ch = CHAO, cx = 160, O = { cor: c, tom: 0.45, hach: 0.6, tex: 'podre' };
    sombraChao(ctx, cx, 260);
    const tent = (i, frente) => { const s = i % 2 ? 1 : -1, x0 = cx + (i - 3) * 14, y0 = ch - 110, pis = QUADRO === 'piscar' ? 6 : 0; const js = [[x0, y0, 12], [x0 + s * 40, ch - 50, 9], [x0 + s * 80 + pis, ch - 30 - i * 6, 6], [x0 + s * 100 + pis, ch - 70 - i * 10, 3], [x0 + s * 90 + pis, ch - 96 - i * 8, 1]]; TT(ctx, js, Object.assign({}, O, { tom: frente ? 0.48 : 0.34, sombra: frente ? 1 : 1.3 })); if (frente) for (let k = 1; k < 4; k++) TE(ctx, js[k][0], js[k][1] + js[k][2] * 0.6, js[k][2] * 0.3, js[k][2] * 0.25, 0, { cor: [220, 190, 180], tom: 0.75, hach: 0, cont: 0.5 }); };
    for (let i = 0; i < 6; i++) tent(i, false);
    const f = T(ctx, [[cx - 70, ch - 110], [cx - 80, ch - 180], [cx - 40, ch - 250], [cx + 30, ch - 260], [cx + 80, ch - 200], [cx + 76, ch - 120], [cx, ch - 90]], O, 0.8);
    olhoP(ctx, cx - 20, ch - 170, 9, 'fera', [230, 200, 80]);
    for (let i = 0; i < 4; i++) olhoP(ctx, cx + r.f(-50, 50), ch - r.f(130, 230), r.f(2, 4), 'fera', [230, 200, 80]);
    for (let i = 0; i < 6; i++) tent(i + 6, true);
  }
  /* ---------- peixe ---------- */
  function peixe(ctx, P, r) {
    const c = P.cor || [90, 100, 106], cx = 160, cy = 190, O = { cor: c, tom: 0.45, hach: 0.6, tex: 'escama', escala: 4 };
    for (let i = 0; i < 6; i++) pena(ctx, [[30, 60 + i * 50], [290, 64 + i * 50]], 0.6, 0.2);
    suave(ctx, cx, CHAO + 2, 100, 6, 0, [20, 12, 8], 0.25);
    T(ctx, [[cx + 100, cy], [cx + 150, cy - 50], [cx + 140, cy], [cx + 152, cy + 46]], O, 0.5);
    T(ctx, [[cx - 20, cy - 40], [cx + 10, cy - 90], [cx + 30, cy - 40]], O, 0.5);
    T(ctx, [[cx - 130, cy + 6], [cx - 80, cy - 40], [cx + 20, cy - 44], [cx + 110, cy - 6], [cx + 100, cy + 14], [cx, cy + 40], [cx - 90, cy + 34]], O, 0.85);
    pena(ctx, [[cx - 126, cy + 10], [cx - 90, cy + 20]], 1.6, 0.9);
    for (let k = 0; k < 6; k++) T(ctx, [[cx - 124 + k * 7, cy + 9], [cx - 121 + k * 7, cy + 16, 1], [cx - 118 + k * 7, cy + 9]], { cor: [236, 226, 200], tom: 0.86, hach: 0, cont: 0.5 }, 0.2);
    for (let k = 0; k < 4; k++) pena(ctx, [[cx - 70 + k * 6, cy - 14], [cx - 74 + k * 6, cy + 10]], 1, 0.8);
    olhoP(ctx, cx - 98, cy - 6, 3.5, 'fera', [200, 200, 180]);
  }
  /* ---------- mímico ---------- */
  function bau(ctx, P, r) {
    const ch = CHAO, cx = 160, md = { cor: [110, 76, 44], tom: 0.42, tex: 'casca', hach: 0.6 }, mt = { cor: [120, 110, 90], tom: 0.6, tex: 'metal' };
    sombraChao(ctx, cx, 200);
    for (const s of [-1, 1]) TT(ctx, [[cx + s * 60, ch - 40, 10], [cx + s * 100, ch - 20, 7], [cx + s * 110, ch - 2, 4]], { cor: [140, 110, 90], tom: 0.45, tex: 'podre' });
    T(ctx, [[cx - 90, ch - 10], [cx - 90, ch - 100], [cx + 90, ch - 100], [cx + 90, ch - 10]], md, 0.1);
    const ab = QUADRO === 'piscar' ? 0.8 : 1;
    T(ctx, [[cx - 92, ch - 104], [cx - 70, ch - 104 - 70 * ab], [cx + 110, ch - 104 - 70 * ab], [cx + 92, ch - 104]], md, 0.2);
    T(ctx, [[cx - 80, ch - 102], [cx + 84, ch - 102], [cx + 100, ch - 100 - 64 * ab], [cx - 62, ch - 100 - 64 * ab]], { cor: [110, 30, 30], tom: 0.25, hach: 0.4 }, 0.6);
    for (let k = 0; k < 9; k++) { const x = cx - 76 + k * 19; T(ctx, [[x - 5, ch - 102], [x, ch - 82, 1], [x + 5, ch - 102]], { cor: [236, 226, 200], tom: 0.86, hach: 0, cont: 0.6 }, 0.2); T(ctx, [[x - 4 + 10, ch - 100 - 64 * ab], [x + 10, ch - 118 - 50 * ab, 1], [x + 4 + 10, ch - 100 - 64 * ab]], { cor: [236, 226, 200], tom: 0.86, hach: 0, cont: 0.6 }, 0.2); }
    TT(ctx, [[cx, ch - 110, 10], [cx - 40, ch - 80, 8], [cx - 80, ch - 60, 5], [cx - 110, ch - 70, 2]], { cor: [170, 70, 70], tom: 0.5, hach: 0.4 });
    for (const x of [cx - 90, cx + 90]) T(ctx, [[x - 6, ch - 10], [x - 6, ch - 100], [x + 6, ch - 100], [x + 6, ch - 10]], mt, 0.1);
  }
  /* caco de espelho: lasca escura e afiada com um fio de luz na aresta */
  function caco(ctx, x, y, s, ang, luz) {
    const ca = Math.cos(ang), sa = Math.sin(ang), Q = (a, b) => [x + ca * a - sa * b, y + sa * a + ca * b];
    const f = T(ctx, [Q(-s * 0.7, -s * 0.32, 1), Q(s * 1.1, -s * 0.05, 1), Q(-s * 0.3, s * 0.42, 1), Q(-s * 0.55, s * 0.12, 1)], { cor: [124, 134, 150], tom: 0.5, tex: 'vidro', hach: 0.3, cont: 0.7 }, 0.05);
    traco(ctx, [Q(-s * 0.66, -s * 0.26), Q(s * 1.0, -s * 0.04)], 0.9, [240, 244, 250], 0.85);
    if (luz) brilho(ctx, ...Q(s * 0.2, -s * 0.12), s * 0.9, [255, 255, 255], 0.55);
    return f;
  }
  function sinoP(ctx, x, y, s) {
    T(ctx, [[x - s * 0.32, y - s * 0.9], [x + s * 0.32, y - s * 0.9], [x + s * 0.55, y - s * 0.2], [x + s * 0.95, y + s * 0.75, 1], [x - s * 0.95, y + s * 0.75, 1], [x - s * 0.55, y - s * 0.2]], { cor: [176, 132, 60], tom: 0.62, tex: 'metal', hach: 0.5 }, 0.8);
    ctx.fillStyle = rgba(TINTA, 0.9); ctx.beginPath(); ctx.ellipse(x, y + s * 0.75, s * 0.9, s * 0.18, 0, 0, TAU); ctx.fill();
  }
  function escudo(ctx, x, y, rad, o = {}) {
    if (o.forma === 'torre') T(ctx, [[x - rad * 0.7, y - rad, 1], [x + rad * 0.7, y - rad, 1], [x + rad * 0.65, y + rad * 0.6], [x, y + rad * 1.1], [x - rad * 0.65, y + rad * 0.6]], { cor: o.cor || [110, 50, 34], tom: 0.42, hach: 0.6 }, 0.4);
    else { TE(ctx, x, y, rad, rad * 1.04, 0, { cor: o.cor || [120, 90, 60], tom: 0.45, tex: 'casca', hach: 0.6 }); TE(ctx, x, y, rad * 0.28, rad * 0.28, 0, { cor: METAL, tom: 0.7, tex: 'metal' }); }
    if (o.emblema === 'ferro') { ctx.save(); ctx.strokeStyle = rgba(TINTA, 0.85); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, rad * 0.45, 0, TAU); ctx.moveTo(x, y - rad * 0.75); ctx.lineTo(x, y + rad * 0.75); ctx.stroke(); ctx.restore(); }
  }

  /* ===================================================================== */
  /* Bloco de estatísticas (formato do SRD 5.1)                             */
  /* ===================================================================== */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const DANO = { cort: 'cortante', perf: 'perfurante', cont: 'contundente', fogo: 'fogo', frio: 'frio', raio: 'elétrico', trov: 'trovejante', acido: 'ácido', ven: 'veneno', necro: 'necrótico', rad: 'radiante', psi: 'psíquico', ener: 'energia' };
  const ATRN = { for: 'Força', des: 'Destreza', con: 'Constituição', int: 'Inteligência', sab: 'Sabedoria', car: 'Carisma' };
  const sinal = v => (v >= 0 ? '+' + v : '−' + Math.abs(v));
  function nomeDano(t) { try { if (typeof SRD !== 'undefined' && SRD.dano && SRD.dano[t]) return SRD.dano[t]; } catch (e) { /* */ } return DANO[t] || t; }
  /* "dano cortante", mas "dano de fogo": substantivos pedem preposição */
  function deDano(t) { const n = String(nomeDano(t) || ''), b = sem(n); return /^(fogo|frio|veneno|energia|forca|acido|luz|trevas|sangue)/.test(b) ? `dano de ${n}` : `dano ${n}`; }
  function nomeCond(c) { try { if (typeof SRD !== 'undefined' && SRD.cond && SRD.cond[c]) return SRD.cond[c].n.toLowerCase(); } catch (e) { /* */ } return c; }
  function media(d) {
    const m = String(d).replace(/\s/g, '').match(/^(\d+)d(\d+)([+-]\d+)?$/);
    if (!m) return /^\d+$/.test(String(d)) ? String(d) : esc(d);
    const n = +m[1], f = +m[2], b = +(m[3] || 0), avg = Math.max(1, Math.floor(n * (f + 1) / 2) + b);
    return `${avg} (${n}d${f}${b ? (b > 0 ? ' + ' + b : ' − ' + Math.abs(b)) : ''})`;
  }
  const TAM_N = { mi: 'Miúdo', pe: 'Pequeno', me: 'Médio', gr: 'Grande', en: 'Enorme', ga: 'Imenso' };
  const DADO_TAM = { mi: 4, pe: 6, me: 8, gr: 10, en: 12, ga: 20 };
  function tamanhoDe(id, m) {
    const v = sem(m.tamanho || m.tam || '');
    if (v) { if (/^mi/.test(v)) return 'mi'; if (/^pe|^p$/.test(v)) return 'pe'; if (/^me|^m$/.test(v)) return 'me'; if (/^gr|^g$/.test(v)) return 'gr'; if (/^en|^e$/.test(v)) return 'en'; if (/^ime|^col|^ga/.test(v)) return 'ga'; }
    try { const p = classificar(id, m); if (p && p.tam) return p.tam; } catch (e) { /* */ }
    return 'me';
  }
  const TEND_TIPO = { fera: 'sem tendência', planta: 'sem tendência', constructo: 'sem tendência', 'morto-vivo': 'neutro e mau', humanoide: 'qualquer tendência', monstruosidade: 'sem tendência', elemental: 'neutro', gigante: 'caótico e mau', aspecto: 'neutro e mau', imperador: 'leal e mau', dragao: 'caótico e mau', 'dragão': 'caótico e mau', corruptor: 'caótico e mau', infernal: 'leal e mau', demonio: 'caótico e mau', celestial: 'leal e bom', fada: 'neutro', 'feérico': 'neutro', gosma: 'sem tendência', limo: 'sem tendência', aberracao: 'caótico e mau', 'aberração': 'caótico e mau' };
  const TEND_ID = { inquieto: 'neutro e mau', esqueleto: 'leal e mau', carnical: 'caótico e mau', sombra: 'caótico e mau', espectro: 'caótico e mau', sepulcral: 'leal e mau', aparicao: 'neutro e mau', mumia: 'leal e mau', cultista: 'qualquer tendência não boa', sineiro: 'caótico e mau', bandido: 'qualquer tendência não leal', capitao_bandido: 'qualquer tendência não leal', juramentado: 'leal e neutro', inquisidor: 'leal e mau', sahuagin: 'leal e mau', harpia: 'caótico e mau', ogro: 'caótico e mau', troll: 'caótico e mau', gargula: 'caótico e mau', driade: 'neutro', lobo_inverno: 'neutro e mau', teodric: 'leal e neutro', corvin: 'neutro e bom', ilvane: 'neutro e bom', mara: 'caótico e neutro', corvin_inimigo: 'neutro e mau', teodric_inimigo: 'leal e mau' };
  function deslocamentoDe(id, m, plano) {
    if (m.desl) return typeof m.desl === 'number' ? `${String(m.desl).replace('.', ',')} m` : esc(m.desl);
    const p = plano || {};
    const base = { mi: 6, pe: 7.5, me: 9, gr: 12, en: 12, ga: 15 }[p.tam || 'me'] || 9;
    const fmt = v => String(v).replace('.', ',') + ' m';
    const tipo = p.plano;
    if (tipo === 'espectro') return `0 m, voo ${fmt(p.tam === 'gr' ? 18 : 12)} (planar)`;
    if (tipo === 'ave' || tipo === 'enxame_ave') return `3 m, voo ${fmt(18)}`;
    if (tipo === 'quadrupede' || tipo === 'aranha') return fmt(p.tam === 'gr' ? 15 : 12) + (tipo === 'aranha' ? ', escalada ' + fmt(9) : '');
    if (tipo === 'elemental') return `${fmt(9)}, voo ${fmt(9)}`;
    if (tipo === 'dragao') return `${fmt(12)}, voo ${fmt(24)}`;
    if (tipo === 'serpente' || tipo === 'larva') return `${fmt(6)}, natação ${fmt(9)}`;
    if (tipo === 'arvore') return fmt(6);
    if (p.asas) return `${fmt(9)}, voo ${fmt(15)}`;
    if (p.nada) return `${fmt(9)}, natação ${fmt(12)}`;
    return fmt(base);
  }
  function listaDanos(l) { return (l || []).map(nomeDano).join(', '); }
  function descAtaque(a, m) {
    const partes = [];
    const rec = a.rec ? ` (Recarga ${a.rec >= 6 ? '6' : a.rec + '–6'})` : '';
    const nome = `<b><i>${esc(a.n)}${rec}.</i></b> `;
    const alvosTxt = n => (n >= 99 ? 'Cada inimigo à vista' : n > 1 ? `Até ${n} inimigos` : 'Um alvo');
    const cond = c => {
      if (!c) return '';
      const [nm, dur, sv, cd] = c, d = dur ? ` por ${dur} rodada${dur > 1 ? 's' : ''}` : '';
      return sv ? ` O alvo deve passar numa salvaguarda de ${ATRN[sv] || sv} CD ${cd} ou fica ${nomeCond(nm)}${d}.` : ` O alvo fica ${nomeCond(nm)}${d}.`;
    };
    if (a.inv) return nome + `Invoca ${a.inv.map(([id, q]) => `${q} ${esc((typeof BEST !== 'undefined' && BEST[id] ? BEST[id].n : id))}`).join(' e ')}.`;
    if (a.cura) return nome + `${a.si ? `${esc((m && m.n) || 'A criatura')} recupera` : 'Um aliado recupera'} ${media(a.cura)} pontos de vida.`;
    if (a.auto) { partes.push(`${a.magia ? '<i>Magia.</i> ' : ''}Acerta automaticamente um alvo: ${media(a.d)} de ${deDano(a.t)}.`); return nome + partes.join(''); }
    if (a.sv) {
      let s = `${a.magia ? '<i>Magia.</i> ' : ''}${alvosTxt(a.alvos || 1)} faz${(a.alvos || 1) > 1 && (a.alvos || 1) < 99 ? 'em' : ''} uma salvaguarda de ${ATRN[a.sv] || a.sv} CD ${a.cd}.`;
      if (a.d) s += ` Falha: ${media(a.d)} de ${deDano(a.t)}${a.c ? ` e fica ${nomeCond(a.c[0])}${a.c[1] ? ` por ${a.c[1]} rodada${a.c[1] > 1 ? 's' : ''}` : ''}` : ''}${a.meia ? '; sucesso: metade do dano' : '; sucesso: nenhum efeito'}.`;
      else if (a.c) s += ` Falha: fica ${nomeCond(a.c[0])}${a.c[1] ? ` por ${a.c[1]} rodada${a.c[1] > 1 ? 's' : ''}` : ''}.`;
      return nome + s;
    }
    if (a.a !== undefined) {
      const tipo = a.magia ? `Ataque ${a.dist ? 'à Distância' : 'Corpo a Corpo'} com Magia` : `Ataque ${a.dist ? 'à Distância' : 'Corpo a Corpo'} com Arma`;
      let s = `<i>${tipo}:</i> ${sinal(a.a)} para acertar, ${a.dist ? 'à distância' : 'alcance 1,5 m'}, um alvo. <i>Acerto:</i> ${media(a.d)} de ${deDano(a.t)}`;
      if (a.x) s += a.x.map(x => `, mais ${media(x.d)} de ${deDano(x.t)}`).join('');
      if (a.vsDominado) s += `, mais ${media(a.vsDominado)} contra um alvo dominado`;
      s += '.' + cond(a.c);
      return nome + s;
    }
    return nome + esc(a.desc || '');
  }
  function bloco(id) {
    const m = (typeof BEST !== 'undefined' && BEST && BEST[id]) || null;
    if (!m) return `<div class="bloco-est"><div class="be-nome">${esc(id)}</div><p class="be-sub">Criatura desconhecida.</p></div>`;
    let plano = null; try { plano = classificar(id, m); } catch (e) { plano = null; }
    const tam = tamanhoDe(id, m);
    const tipoN = esc(m.tipo || 'criatura');
    const tend = esc(m.tend || m.tendencia || TEND_ID[id] || TEND_TIPO[sem(m.tipo)] || 'sem tendência');
    const mods = m.m || [0, 0, 0, 0, 0, 0];
    const conM = mods[2] || 0;
    let pvTxt = String(m.pv);
    const dado = DADO_TAM[tam] || 8;
    for (let n = 1; n <= 40; n++) { if (Math.floor(n * (dado + 1) / 2) + n * conM === m.pv) { pvTxt = `${m.pv} (${n}d${dado}${conM ? (conM > 0 ? ' + ' : ' − ') + Math.abs(n * conM) : ''})`; break; } }
    const regua = '<svg class="be-regua" viewBox="0 0 400 6" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,0 400,3 0,6"/></svg>';
    const prop = (n, v) => (v ? `<div class="be-prop"><b>${n}</b> ${v}</div>` : '');
    const atr = ['FOR', 'DES', 'CON', 'INT', 'SAB', 'CAR'].map((n, i) => { const mo = mods[i] || 0; return `<div><b>${n}</b><span>${10 + mo * 2} (${sinal(mo)})</span></div>`; }).join('');
    const svs = m.sv ? (Array.isArray(m.sv) ? m.sv.map(s => `${(SRD_AB[s] || s)} ${sinal((mods[['for', 'des', 'con', 'int', 'sab', 'car'].indexOf(s)] || 0) + profDe(m.nd))}`) : Object.entries(m.sv).map(([s, v]) => `${SRD_AB[s] || s} ${sinal(v)}`)).join(', ') : '';
    const pers = m.per || m.pericias ? (Array.isArray(m.per || m.pericias) ? (m.per || m.pericias).join(', ') : Object.entries(m.per || m.pericias).map(([k, v]) => `${esc(nomePericia(k))} ${sinal(v)}`).join(', ')) : '';
    const sab = mods[4] || 0;
    const visao = m.sentidos ? esc(m.sentidos) : ((m.visao || ['morto-vivo', 'aberracao', 'dragao', 'demonio', 'elemental', 'aspecto', 'imperador', 'monstruosidade', 'corruptor', 'infernal'].includes(sem(m.tipo)) || (plano && plano.visao)) ? 'visão no escuro 18 m, ' : '') + `Percepção passiva ${10 + sab}`;
    const idiomas = m.idiomas ? esc(m.idiomas) : ({ humanoide: 'Comum', aspecto: 'entende todas as línguas dos que morreram', imperador: 'Comum e as línguas antigas do Primeiro Mundo', 'morto-vivo': 'entende as línguas que conhecia em vida, mas não fala', gigante: 'Comum e Gigante', elemental: 'Primordial', dragao: 'Comum e Dracônico', corruptor: 'Abissal ou Infernal, telepatia 36 m' }[sem(m.tipo)] || '—');
    const nd = m.nd != null ? `${esc(m.nd)} (${(typeof SRD !== 'undefined' && SRD.xpND && SRD.xpND[m.nd] != null ? SRD.xpND[m.nd] : '—').toLocaleString('pt-BR')} XP)` : '—';
    const tracos = [];
    if (m.tracos) for (const tr of m.tracos) tracos.push(Array.isArray(tr) ? `<p><b><i>${esc(tr[0])}.</i></b> ${esc(tr[1])}</p>` : `<p>${esc(tr)}</p>`);
    if (m.fort) tracos.push('<p><b><i>Fortitude de Morto-Vivo.</i></b> Se o dano o reduzir a 0 pontos de vida, faz uma salvaguarda de Constituição com CD 5 + o dano sofrido, a menos que o dano seja radiante ou de um acerto crítico. Se passar, fica com 1 ponto de vida.</p>');
    if (m.matilha) tracos.push('<p><b><i>Táticas de Matilha.</i></b> Tem vantagem nas jogadas de ataque enquanto um aliado estiver em combate ao seu lado.</p>');
    if (m.regen) tracos.push(`<p><b><i>Regeneração.</i></b> Recupera ${m.regen} pontos de vida no início do turno, a menos que tenha sofrido dano de fogo ou ácido desde o turno anterior.</p>`);
    if (m.drena) tracos.push(`<p><b><i>Banquete.</i></b> Recupera pontos de vida iguais a ${m.drena >= 1 ? 'todo' : m.drena >= 0.5 ? 'metade do' : 'parte do'} dano que causa.</p>`);
    if (m.aura) tracos.push(`<p><b><i>${esc(m.aura.n)}.</i></b> No início do turno de cada inimigo ${m.aura.d ? `ele sofre ${media(m.aura.d)} de ${deDano(m.aura.t)}` : `ele faz uma salvaguarda de ${ATRN[m.aura.sv] || m.aura.sv} CD ${m.aura.cd}${m.aura.c ? ` ou fica ${nomeCond(m.aura.c[0])}` : ''}`}.</p>`);
    if (m.turnos === 2) tracos.push('<p><b><i>Dois Turnos.</i></b> Diante de quatro ou mais inimigos, age duas vezes por rodada.</p>');
    if (m.chefe) tracos.push(`<p><b><i>Resistência Lendária (${m.lend || 1} por combate).</i></b> Se falhar numa salvaguarda grave, pode escolher passar.</p>`);
    for (const f of m.fases || []) {
      const efe = [];
      if (f.inv) efe.push('surgem ' + f.inv.map(([iid, q]) => `${q} ${esc(typeof BEST !== 'undefined' && BEST[iid] ? BEST[iid].n : iid)}`).join(' e '));
      if (f.ca) efe.push(`+${f.ca} na CA`);
      if (f.dano) efe.push(`+${f.dano} de dano em cada golpe`);
      if (f.cura) efe.push(`recupera ${Math.round(f.cura * 100)}% dos pontos de vida`);
      if (f.aura) efe.push(`passa a ter a aura ${esc(f.aura.n)}`);
      tracos.push(`<p><b><i>Ao cair a ${Math.round(f.em * 100)}% dos pontos de vida.</i></b> ${esc(f.txt || '')}${efe.length ? ` (${efe.join('; ')}.)` : ''}</p>`);
    }
    const acoes = [];
    if (m.multi && m.multi.length) {
      const cont = {}; m.multi.forEach(n => { cont[n] = (cont[n] || 0) + 1; });
      const ext = ['um', 'dois', 'três', 'quatro', 'cinco'];
      const lista = Object.entries(cont).map(([n, q]) => `${q > 1 ? ext[q - 1] : 'um'} com ${esc(n)}`);
      acoes.push(`<p><b><i>Ataques Múltiplos.</i></b> Faz ${ext[m.multi.length - 1] || m.multi.length} ataques: ${lista.length > 1 ? lista.slice(0, -1).join(', ') + ' e ' + lista[lista.length - 1] : lista[0].replace(/^(dois|três|quatro|cinco) com/, 'todos com')}.</p>`);
    }
    for (const a of m.ac || []) acoes.push(`<p>${descAtaque(a, m)}</p>`);
    let lend = '';
    if (m.lend) {
      const a = (m.ac || []).find(x => x.n === (m.multi || [])[0]) || (m.ac || []).find(x => x.a !== undefined) || (m.ac || [])[0];
      lend = `<h4 class="be-h">Ações Lendárias</h4><p>${esc(m.n)} pode realizar ${m.lend} ${m.lend > 1 ? 'ações lendárias' : 'ação lendária'} por rodada, uma de cada vez, ao fim do turno de um inimigo. Recupera as ações gastas no início do próprio turno.</p>${a ? `<p><b><i>Golpe.</i></b> Faz um ataque com ${esc(a.n)}.</p>` : ''}`;
    }
    return `<div class="bloco-est${m.chefe ? ' chefe' : ''}">
<div class="be-nome">${esc(m.n)}</div>
<div class="be-sub">${TAM_N[tam]}, ${tipoN}, ${tend}</div>
${regua}
${prop('Classe de Armadura', esc(m.ca))}${prop('Pontos de Vida', pvTxt)}${prop('Deslocamento', deslocamentoDe(id, m, plano))}
${regua}
<div class="be-atr">${atr}</div>
${regua}
${prop('Salvaguardas', svs)}${prop('Perícias', pers)}${prop('Vulnerabilidades a Dano', listaDanos(m.vul))}${prop('Resistências a Dano', listaDanos(m.res))}${prop('Imunidades a Dano', listaDanos(m.imu))}${prop('Imunidades a Condição', (m.cimu || []).map(nomeCond).join(', '))}${prop('Sentidos', visao)}${prop('Idiomas', idiomas)}${prop('Nível de Desafio', nd)}
${regua}
${tracos.join('')}
${m.desc ? `<p class="be-desc">${esc(m.desc)}</p>` : ''}
<h4 class="be-h">Ações</h4>
${acoes.join('')}
${lend}
</div>`;
  }
  const SRD_AB = { for: 'FOR', des: 'DES', con: 'CON', int: 'INT', sab: 'SAB', car: 'CAR' };
  function profDe(nd) { const v = typeof nd === 'string' && nd.includes('/') ? 0 : +nd || 0; return v >= 17 ? 6 : v >= 13 ? 5 : v >= 9 ? 4 : v >= 5 ? 3 : 2; }
  function nomePericia(k) { try { if (typeof SRD !== 'undefined' && SRD.pericias && SRD.pericias[k]) return SRD.pericias[k].n; } catch (e) { /* */ } return k; }

  /* ===================================================================== */
  /* CSS                                                                    */
  /* ===================================================================== */
  let cssFeito = false;
  function css() {
    if (cssFeito || typeof document === 'undefined' || !document.head) return;
    cssFeito = true;
    const st = document.createElement('style');
    st.id = 'retratos-css';
    st.textContent = `
.retrato { display: inline-block; vertical-align: top; background: #0b0908; border: 1px solid var(--linha, #3b322b); box-shadow: 0 0 0 1px #000, 0 6px 18px rgba(0,0,0,.55); border-radius: 2px; overflow: hidden; line-height: 0; }
.retrato img { display: block; width: 100%; height: auto; }
img.retrato { height: auto; }
.retrato.p { width: 64px; } .retrato.m { width: 160px; } .retrato.g { width: 320px; max-width: 100%; }
.retrato.chefe { border: 2px solid var(--latao, #c9a25f); box-shadow: 0 0 0 1px #000, 0 0 0 4px #241b12, 0 0 0 5px rgba(201,162,95,.55), 0 10px 30px rgba(0,0,0,.7); }
.retrato.p.chefe { border-width: 1px; box-shadow: 0 0 0 1px #000, 0 0 0 2px rgba(201,162,95,.5); }
.retrato-vivo { position: relative; }
.retrato-vivo > img { animation: retrato-respira var(--resp, 5s) ease-in-out var(--atraso, 0s) infinite; transform-origin: 50% 92%; backface-visibility: hidden; }
.retrato-vivo > img.piscar { position: absolute; left: 0; top: 0; width: 100%; height: 100%; opacity: 0; pointer-events: none;
  animation: retrato-respira var(--resp, 5s) ease-in-out var(--atraso, 0s) infinite, retrato-pisca var(--ciclo, 5s) linear var(--atraso, 0s) infinite; }
@keyframes retrato-respira { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-1px) scale(1.012); } }
@keyframes retrato-pisca { 0%, 96.4% { opacity: 0; } 96.5%, 99.3% { opacity: 1; } 99.4%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .retrato-vivo > img, .retrato-vivo > img.piscar { animation: none !important; } .retrato-vivo > img.piscar { opacity: 0 !important; } }
.bloco-est { --be-tinta: #2a1b11; --be-titulo: #6e1f16; font-family: "Alegreya", Georgia, "Times New Roman", serif; color: var(--be-tinta); font-size: 15px; line-height: 1.38; max-width: 440px; padding: 14px 18px 16px; position: relative;
  background: radial-gradient(ellipse at 30% 20%, rgba(255,246,222,.35), transparent 60%), radial-gradient(ellipse at 80% 90%, rgba(70,40,15,.28), transparent 55%), linear-gradient(#d6c39d, #c7b085);
  border-top: 5px solid #7d5a2a; border-bottom: 5px solid #7d5a2a; box-shadow: 0 0 0 1px #2a1d10, inset 0 0 40px rgba(60,35,10,.35), 0 8px 24px rgba(0,0,0,.6); }
.bloco-est.chefe { border-color: var(--latao, #c9a25f); }
.bloco-est p { margin: 0 0 .5em; }
.bloco-est .be-nome { font-family: "Alegreya SC", "Alegreya", Georgia, serif; font-variant: small-caps; font-weight: 700; font-size: 1.65rem; line-height: 1.05; color: var(--be-titulo); letter-spacing: .01em; }
.bloco-est .be-sub { font-style: italic; margin: .1em 0 .3em; }
.bloco-est .be-regua { display: block; width: 100%; height: 6px; margin: .45em 0; fill: #8a2a1a; }
.bloco-est .be-prop { color: var(--be-titulo); margin: .1em 0; } .bloco-est .be-prop b { font-weight: 700; } .bloco-est .be-prop { color: var(--be-tinta); } .bloco-est .be-prop b { color: var(--be-titulo); }
.bloco-est .be-atr { display: grid; grid-template-columns: repeat(6, 1fr); text-align: center; gap: 2px; }
.bloco-est .be-atr b { display: block; color: var(--be-titulo); font-size: .86rem; letter-spacing: .04em; } .bloco-est .be-atr span { font-variant-numeric: tabular-nums; font-size: .92rem; }
.bloco-est .be-h { font-family: "Alegreya SC", "Alegreya", Georgia, serif; font-variant: small-caps; text-transform: none; font-weight: 500; font-size: 1.3rem; color: var(--be-titulo); border-bottom: 1px solid #8a2a1a; margin: .7em 0 .35em; letter-spacing: .02em; }
.bloco-est .be-desc { font-style: italic; color: #4a3424; }
.bloco-est b i, .bloco-est i b { font-weight: 700; }
`;
    document.head.appendChild(st);
  }

  /* ===================================================================== */
  /* Classificação (substituída na parte das pranchas)                      */
  /* ===================================================================== */
  /* Cada monstro vira um "plano" de desenho (bípede, quadrúpede, aranha, enxame, ave, serpente, larva, árvore,
     espectro, elemental, gosma, dragão, tentáculos, inseto, peixe, baú) e um conjunto de traços. A ordem é:
     predefinições do bestiário atual > chefes únicos > regras por nome > regras por descrição e ataques > tipo. */
  const PODRE = { cor: [128, 136, 98], tom: 0.5, tex: 'podre' }, OSSO_P = { cor: [214, 200, 166], tom: 0.76, tex: 'osso' };
  const PELES_P = [[184, 142, 108], [160, 118, 86], [128, 92, 66], [196, 160, 128], [104, 74, 54]];
  const CAB_P = [[40, 30, 22], [70, 50, 32], [110, 80, 50], [150, 140, 128], [130, 70, 36]];
  const ARMAS_RE = [
    [['espada grande', 'montante', 'espadao', 'espada de duas maos'], 'espada_grande'], [['cimitarra', 'sabre', 'alfanje'], 'cimitarra'], [['espada', 'lamina', 'gladio'], 'espada'],
    [['adaga', 'punhal', 'faca', 'estilete'], 'adaga'], [['machadinha'], 'machadinha'], [['machado', 'acha'], 'machado'], [['tridente'], 'tridente'], [['arpao'], 'arpao'],
    [['lanca', 'azagaia', 'pique', 'alabarda', 'glaive'], 'lanca'], [['clava', 'tacape'], 'clava'], [['porrete ferrado'], 'porrete_ferrado'], [['porrete', 'cacete', 'bordoada'], 'porrete'],
    [['maca', 'mangual', 'mangoal'], 'maca'], [['martelo', 'malho', 'marreta'], 'martelo'], [['cajado-badalo', 'badalo'], 'cajado_sino'], [['cajado de junco'], 'cajado_junco'],
    [['cajado', 'bastao', 'bordao'], 'cajado'], [['foice'], 'foice'], [['forcado'], 'forcado'], [['chicote de corrente'], 'chicote_corrente'], [['chicote de vidro'], 'chicote_vidro'],
    [['chicote', 'acoite', 'relho'], 'chicote'], [['arco'], 'arco'], [['besta de mao'], 'besta_mao'], [['besta'], 'besta'], [['rede'], 'rede'], [['gancho'], 'gancho'], [['tenaz'], 'tenaz'], [['tocha'], 'tocha']
  ];
  function armasDe(ac) {
    const out = [];
    for (const a of ac || []) {
      const n = sem(a.n);
      if (n === 'pa' || /(^|[^a-z])pa($|[^a-z])/.test(n)) { out.push({ w: 'pa', dist: a.dist }); continue; }
      for (const [l, w] of ARMAS_RE) if (tem(n, l, w === 'arco' || w === 'rede' || w === 'maca')) { out.push({ w, dist: a.dist || w === 'arco' || w.startsWith('besta') }); break; }
    }
    return out;
  }
  const corDragao = n => (tem(n, ['vermelh', 'rubro', 'carmesim']) ? [150, 50, 36] : tem(n, ['azul']) ? [70, 96, 140] : tem(n, ['branc', 'gelo', 'neve']) ? [200, 206, 210] : tem(n, ['negr', 'pret']) ? [44, 40, 40] : tem(n, ['verde']) ? [70, 106, 64] : tem(n, ['dourad', 'ouro']) ? [196, 156, 70] : tem(n, ['prata', 'prate']) ? [180, 184, 190] : tem(n, ['bronze']) ? [150, 110, 60] : tem(n, ['latao']) ? [180, 140, 70] : tem(n, ['cobre']) ? [160, 90, 56] : [120, 90, 70]);
  const CLASSE = new Map();
  function classificar(id, m) {
    m = m || {};
    const chave = id + '|' + (m.n || '');
    if (CLASSE.has(chave)) return CLASSE.get(chave);
    const nome = sem(m.n), desc = sem(m.desc), tipo = sem(m.tipo), at = sem((m.ac || []).map(a => a.n).join(' . '));
    const txt = nome + ' . ' + desc + ' . ' + at;
    const r = Rng(hash('classe|' + id));
    let P;
    const U = UNICOS[id] || (/^tri_/.test(id) ? UNICOS.tri_cabeca : null);
    if (U) { P = U(m, r, id); if (!P.plano) P.plano = 'bipede'; }
    else {
      P = porTexto(id, m, nome, desc, tipo, at, txt, r);
      if (PRESETS[id]) Object.assign(P, typeof PRESETS[id] === 'function' ? PRESETS[id](m, r, P) : PRESETS[id]);
    }
    if (P.chefe == null) P.chefe = !!(m.chefe || m.aliado);
    if (!P.tam) P.tam = 'me';
    if (m.tamanho || m.tam) { const v = sem(m.tamanho || m.tam); P.tam = /^mi/.test(v) ? 'mi' : /^pe/.test(v) ? 'pe' : /^gr/.test(v) ? 'gr' : /^en/.test(v) ? 'en' : /^(ime|col|ga)/.test(v) ? 'ga' : /^me/.test(v) ? 'me' : P.tam; }
    CLASSE.set(chave, P);
    return P;
  }
  /* humanoide genérico a partir do texto */
  function humanoide(P, m, nome, desc, txt, r) {
    const arm = armasDe(m.ac);
    const corpo = arm.filter(a => !a.dist), dist = arm.filter(a => a.dist);
    P.plano = 'bipede';
    P.pele = { cor: r.pick(PELES_P), tom: 0.56 };
    P.cabeca = 'humana';
    P.cabelo = { cor: r.pick(CAB_P), estilo: r.pick(['curto', 'curto', 'longo', 'careca', 'ralo']) };
    P.barba = r.sim(0.45);
    P.roupa = 'tunica'; P.roupaCor = r.pick([[96, 74, 52], [72, 66, 60], [110, 90, 64], [84, 44, 36], [64, 70, 60]]);
    P.pose = 'pendente';
    if (corpo.length) { P.armaD = corpo[0].w; P.pose = 'arma'; if (corpo.length > 1 || (corpo[0].w === 'adaga' && m.multi && m.multi.length > 1)) { P.armaE = corpo[1] ? corpo[1].w : corpo[0].w; P.pose = 'dupla'; } }
    else if (dist.length) { if (dist[0].w === 'arco') { P.armaE = 'arco'; P.pose = 'arco'; } else { P.armaD = dist[0].w; P.pose = 'arma_baixa'; } }
    if (P.armaD === 'porrete_ferrado') { P.armaD = 'porrete'; P.armaOpc = { ferrado: 1 }; }
    if (['cajado', 'cajado_sino', 'cajado_junco'].includes(P.armaD)) P.pose = (m.ac || []).some(a => a.magia) ? 'cajado_magia' : 'cajado';
    if (P.armaD && P.armaD.startsWith('chicote')) P.pose = 'chicote';
    if (['lanca', 'tridente', 'arpao', 'foice', 'forcado', 'pa', 'espada_grande'].includes(P.armaD)) { P.pose = 'arma_baixa'; }
    if (!corpo.length && (m.ac || []).some(a => a.magia)) { P.pose = 'conjurar'; P.magiaMao = (m.ac || []).some(a => a.t === 'fogo') ? 'fogo' : (m.ac || []).some(a => a.t === 'frio') ? 'gelo' : (m.ac || []).some(a => a.t === 'necro' || a.t === 'psi') ? 'sombra' : 'luz'; }
    if (tem(txt, ['escudo'])) P.escudo = { cor: r.pick([[110, 50, 34], [80, 70, 50], [60, 62, 70]]) };
    const fem = tem(nome, ['senhora', 'rainha', 'imperatriz', 'mae ', 'irma', 'dona', 'bruxa', 'feiticeira', 'sacerdotisa', 'capita'], 0) || /a$/.test(nome.split(/[ ,]/)[0]) || tem(desc, ['ela ', 'mulher', 'filha', 'viuva']);
    if (fem) { P.fem = 1; P.barba = false; P.cabelo.estilo = r.pick(['longo', 'longo', 'curto']); }
    if ((m.ca || 0) >= 16 || tem(txt, ['armadura', 'cavaleiro', 'juramentad', 'sargento', 'soldado', 'guarda', 'sentinela', 'campeao', 'inquisidor', 'coletor', 'vigia'])) { P.roupa = (m.ca || 0) >= 15 ? 'armadura' : 'couro'; if (r.sim(0.6) || tem(txt, ['soldado', 'sargento', 'recruta', 'guarda'])) P.elmo = r.pick(['nasal', 'chapeu', 'nasal']); P.capa = r.sim(0.4); }
    if (tem(txt, ['de ferro', 'juramento', 'durnhal'])) { P.metalCor = [104, 106, 114]; P.capaCor = [100, 32, 24]; P.escudoEmblema = 'ferro'; if (P.escudo) P.escudo.emblema = 'ferro'; if (tem(txt, ['juramento', 'juramentad', 'recruta'])) P.marcaPeito = 1; }
    if (tem(txt, ['sacerdot', 'clerig', 'mago', 'feiticeir', 'bruxo', 'cultista', 'sineiro', 'monge', 'beato', 'escriba', 'erudit', 'mestre', 'profeta', 'xama'])) { P.roupa = 'robe'; P.mangaLarga = 1; if (r.sim(0.6)) P.capuz = 1; }
    if (tem(txt, ['sino', 'sineiro', 'ultimo sino', 'badalada', 'dobre'])) P.sinetas = 1;
    if (tem(txt, ['salteador', 'bandid', 'ladr', 'capanga', 'assassin', 'cacador'])) { P.roupa = 'couro'; P.roupaCor = r.pick([[80, 62, 44], [60, 54, 44], [70, 76, 56]]); P.capuz = r.sim(0.6); P.capa = r.sim(0.5); P.capaCurta = 1; }
    if (tem(txt, ['aldea', 'campones', 'lavrador', 'cavador', 'coveir', 'pescador', 'catador', 'mendig', 'beato', 'doente'])) { P.roupa = 'trapos'; P.roupaCor = r.pick([[96, 84, 64], [80, 72, 58], [110, 96, 70]]); P.pes = r.sim(0.4) ? 'descalco' : null; }
    if (tem(txt, ['pescador', 'mergulhador', 'marujo', 'perola'])) { P.roupa = tem(txt, ['mergulhador']) ? 'nada' : 'tunica'; P.pele.cor = r.pick([[150, 106, 74], [130, 92, 62]]); P.cabelo.estilo = 'curto'; }
    if (tem(txt, ['queimad', 'catador', 'brasa'])) { P.pele = { cor: [120, 84, 66], tom: 0.42, tex: 'podre' }; }
    if (tem(txt, ['garoto', 'menino', 'jovem', 'recruta', 'quinze anos', 'aprendiz'])) { P.alt = 222; P.magro = 0.3; P.barba = false; }
    if (tem(txt, ['gigante', 'enorme', 'do dobro', 'grande'])) { P.alt = 290; P.larg = 1.4; }
    if (tem(txt, ['velad', 'veu'])) { P.capuz = 1; P.rostoSombra = 1; }
    if (tem(txt, ['coral'])) { P.pele = { cor: [170, 120, 110], tom: 0.55, tex: 'coral' }; P.cabeca = 'coral'; P.olhos = { tipo: 'brilho', cor: [150, 210, 220] }; P.armaOpc = { coral: 1 }; }
    if (tem(txt, ['vidro', 'espelho']) && !tem(nome, ['senhora', 'mestre'])) { P.armaOpc = Object.assign(P.armaOpc || {}, { lamina: { cor: [170, 210, 220], tom: 0.8, tex: 'vidro' } }); }
    if (tem(txt, ['doente', 'febre', 'peste'])) { P.pele = Object.assign({}, PODRE, { cor: [170, 160, 110] }); P.curv = 0.3; P.magro = 0.5; }
    if (tem(txt, ['careca', 'raspad'])) P.cabelo.estilo = 'careca';
    if (tem(txt, ['elfo', 'elfa', 'elfic', 'seiva', 'dizimo'])) { P.orelhasPontudas = 1; P.barba = false; P.cabelo = { cor: r.pick([[200, 180, 130], [60, 44, 30], [220, 214, 200]]), estilo: 'longo' }; }
    if ((m.ca || 0) <= 11 && P.roupa === 'tunica') P.roupa = 'trapos';
    return P;
  }
  function porTexto(id, m, nome, desc, tipo, at, txt, r) {
    const P = { plano: 'bipede', tam: 'me', alt: 250 };
    const N = l => tem(nome, l), X = l => tem(txt, l);
    /* --- planos não humanoides, pelo nome --- */
    if (N(['enxame', 'revoada', 'bando de', 'nuvem de', 'cardume', 'ninhada'])) {
      P.plano = 'enxame'; P.de = X(['corvo', 'olheir', 'ave', 'passaro', 'gralha', 'urubu']) ? 'corvo' : X(['morcego']) ? 'morcego' : X(['inseto', 'mosca', 'vespa', 'abelha', 'besouro', 'gafanhot', 'escaravelho']) ? 'inseto' : X(['aranha']) ? 'aranha' : X(['serpente', 'cobra', 'vibora']) ? 'cobra' : X(['peixe', 'piranha', 'enguia']) ? 'peixe' : 'rato';
      P.olheiro = X(['olho de gente', 'olheir']); P.tam = 'me'; P.visao = 0; return P;
    }
    /* palavra inteira: 'serpe' não pode pegar 'serpente' */
    const NW = l => l.some(w => new RegExp('(^|[^a-z])' + w + '($|[^a-z])').test(nome));
    /* criaturas do SRD com desenho próprio (reconhecíveis à primeira vista) */
    const esp = (desenho, tam, extra) => Object.assign(P, { plano: 'especial', desenho, tam }, extra || {});
    if (N(['estirge'])) return esp(estirge, 'mi', { visao: 1 });
    if (N(['espada voadora', 'espada dancante', 'lamina voadora', 'arma animada'])) return esp(espadaVoadora, 'pe');
    if (N(['fogo-fatuo', 'fogo fatuo', 'luz-fatua', 'luz fatua'])) return esp(fogoFatuo, 'mi');
    if (NW(['sapo', 'ra', 'perereca']) && !N(['homem'])) return esp(sapo, N(['gigante']) ? 'gr' : 'me');
    if (N(['hidra'])) return esp(hidra, 'en', { visao: 1 });
    if (N(['mamute', 'mastodonte', 'elefante'])) { Object.assign(P, { plano: 'quadrupede', cabeca: 'elefante', tam: 'en', cor: N(['mamute']) ? [104, 74, 50] : [120, 112, 104], pelo: N(['mamute']), tom: 0.42, massa: 1.4 }); return P; }
    if (N(['lamia'])) { Object.assign(P, { plano: 'quadrupede', cabeca: 'felino', tam: 'gr', cor: [170, 130, 76], tom: 0.5, massa: 1.05, centauro: { fem: 1, barba: false, cabelo: { cor: [30, 22, 18], estilo: 'longo' }, pele: { cor: [190, 150, 116], tom: 0.58 }, armaE: 'adaga', pose: 'abertos', olhos: { tipo: 'humano' } } }); return P; }
    if (N(['chuul'])) return esp(chuul, 'gr', { visao: 1 });
    if (N(['monte rastejante', 'monturo', 'amontoado'])) return esp(monteRastejante, 'gr');
    if (N(['salamandra']) && (tipo === 'elemental' || X(['fogo', 'chama', 'brasa', 'calor']))) { Object.assign(P, { plano: 'serpente', naga: 1, fogo: 1, tam: 'gr', cor: [150, 74, 40], torso: { fem: 0, pele: { cor: [130, 60, 36], tom: 0.4, tex: 'brasa' }, cabelo: null, olhos: { tipo: 'brilho', cor: [255, 200, 90] }, chifres: 'retos', armaE: 'lanca', pose: 'abertos' } }); return P; }
    if (N(['mefite'])) {
      const gelo = X(['gelo', 'frio', 'neve']), vapor = X(['vapor']), poeira = X(['poeira', 'po ']);
      Object.assign(P, { plano: 'bipede', alt: 168, tam: 'pe', cabeca: 'goblin', cabecaEsc: 1.25, curv: 0.35, magro: 0.4, roupa: 'nada', asas: 'morcego', asaCor: gelo ? [190, 210, 226] : [90, 50, 40], cauda: 'ponta', garras: 1, pes: 'garras_ave', pose: 'garras', agachado: 0, flutua: 1, cabelo: null, barba: false, chifres: 'retos', bocaAberta: 1,
        pele: gelo ? { cor: [196, 214, 230], tom: 0.72, tex: 'gelo' } : vapor ? { cor: [180, 180, 186], tom: 0.66 } : poeira ? { cor: [150, 130, 100], tom: 0.55 } : { cor: [70, 44, 36], tom: 0.26, tex: 'brasa' },
        olhos: { tipo: 'brilho', cor: gelo ? [170, 230, 255] : [255, 170, 60] }, geada: gelo ? 1 : 0, chamasDentro: !gelo && !vapor && !poeira ? 1 : 0 });
      return P;
    }
    if (N(['dragao', 'draco', 'wyvern', 'dragonete', 'wyrm']) || NW(['serpe'])) { P.plano = 'dragao'; P.cor = corDragao(nome); P.duasPatas = NW(['serpe', 'wyvern']); P.tam = N(['filhote', 'dragonete']) ? 'me' : N(['jovem']) ? 'gr' : N(['anciao', 'antigo', 'velho']) ? 'ga' : 'en'; P.visao = 1; return P; }
    if (N(['aranha', 'tarantula', 'viuva-negra'])) { P.plano = 'aranha'; P.tam = N(['gigante']) ? 'gr' : 'me'; P.cor = X(['vidro']) ? [170, 200, 210] : [60, 50, 44]; return P; }
    if (N(['escorpiao', 'lacraia'])) { P.plano = 'aranha'; P.escorpiao = 1; P.tam = 'gr'; P.cor = [120, 90, 50]; return P; }
    if (N(['escaravelho', 'besouro', 'barata', 'formiga', 'louva', 'gafanhot', 'vespa', 'abelha', 'mosca gigante', 'libelula', 'ankheg', 'monstro da ferrugem'])) { P.plano = 'inseto'; P.voa = N(['vespa', 'abelha', 'mosca', 'libelula']); P.vidro = X(['vidro']); P.cor = P.vidro ? [160, 200, 210] : X(['ferrugem']) ? [150, 80, 40] : [70, 60, 44]; P.tam = N(['gigante', 'ankheg']) ? 'gr' : 'pe'; return P; }
    if (N(['larva', 'verme', 'minhoca', 'cria da fome', 'lesma', 'sanguessuga', 'centopeia', 'rasteja'])) { P.plano = 'larva'; P.patas = N(['centopeia', 'rasteja']); P.tam = N(['purpura', 'gigante', 'colossal']) ? 'en' : 'pe'; P.cor = N(['purpura']) ? [100, 60, 110] : [180, 160, 130]; return P; }
    if (N(['cobra', 'serpente', 'vibora', 'piton', 'naja', 'jiboia', 'enguia', 'naga', 'basilisco'])) { if (!N(['basilisco'])) { P.plano = 'serpente'; P.naga = N(['naga']); P.tam = N(['gigante', 'constritora']) ? 'gr' : 'me'; P.cor = X(['venenosa', 'verde']) ? [80, 110, 60] : [120, 100, 64]; return P; } }
    if (N(['polvo', 'lula', 'kraken', 'tentacul', 'otyugh', 'aboleth', 'devorador'])) { P.plano = 'tentaculos'; P.tam = N(['gigante', 'kraken']) ? 'en' : 'gr'; P.cor = [140, 90, 90]; return P; }
    if (N(['tubarao', 'peixe', 'piranha', 'baleia', 'barracuda', 'quimera do mar'])) { P.plano = 'peixe'; P.tam = N(['gigante', 'baleia']) ? 'en' : 'gr'; P.cor = [90, 100, 106]; return P; }
    if (N(['mimico', 'imitador', 'bau '])) { P.plano = 'bau'; P.tam = 'me'; return P; }
    if (N(['gosma', 'limo', 'cubo', 'pudim', 'geleia', 'lodo', 'muco', 'massa ', 'pasta', 'bolor', 'mofo'])) { P.plano = 'gosma'; P.cor = X(['negr', 'pret']) ? [40, 36, 34] : X(['ocre', 'amarel']) ? [170, 140, 60] : X(['cinz']) ? [130, 130, 126] : X(['gelatin', 'cubo']) ? [150, 190, 170] : [110, 140, 90]; P.cubo = N(['cubo']); P.tam = 'gr'; return P; }
    if (N(['cogumelo', 'fungo', 'micon'])) { P.plano = 'arvore'; P.fungo = 1; P.tam = 'me'; P.cor = [150, 110, 90]; return P; }
    if (N(['arvore', 'treant', 'carvalho', 'salgueiro', 'espinheiro', 'arbusto', 'enforcada em flor', 'tronco']) || (tipo === 'planta' && !N(['driade', 'ninfa']))) {
      P.plano = 'arvore'; P.tam = N(['arbusto']) ? 'me' : 'gr'; P.cor = [96, 74, 50]; P.folhas = !X(['morta', 'seca', 'inverno']); P.flores = X(['flor']); P.guardiao = N(['guardiao', 'guardia']); P.vinhas = X(['vinha', 'enredar', 'raiz']); return P;
    }
    if (N(['espectro', 'fantasma', 'aparicao', 'assombr', 'banshee', 'carpideira', 'alma ', 'almas', 'sombra', 'espirito', 'vulto', 'penumbra', 'vazio que'])) {
      P.plano = 'espectro'; P.escuro = N(['sombra', 'vulto', 'penumbra']); P.grande = N(['aparicao', 'grande', 'antig']); P.tam = P.grande ? 'gr' : 'me'; P.garras = !N(['banshee', 'carpideira']); P.capuz = !N(['banshee', 'carpideira']) || P.grande; P.fem = N(['banshee', 'carpideira', 'dama', 'senhora']); P.visao = 1; return P;
    }
    if (tipo === 'elemental' || N(['elemental', 'brasa viva', 'labareda', 'fogo-fatuo', 'fogo fatuo', 'salamandra de fogo', 'turbilhao', 'redemoinho'])) {
      if (N(['gargula', 'estatua'])) { /* segue para bípede de pedra */ }
      else if (X(['agua', 'mar', 'onda', 'mare', 'chuva'])) { P.plano = 'elemental'; P.el = 'agua'; P.tam = 'gr'; return P; }
      else if (X(['ar', 'vento', 'tempestade', 'turbilhao', 'redemoinho', 'nevoa']) && !X(['brasa', 'fogo'])) { P.plano = 'elemental'; P.el = 'ar'; P.tam = 'gr'; return P; }
      else if (X(['terra', 'pedra', 'rocha', 'lama', 'barro', 'areia'])) { Object.assign(P, { plano: 'bipede', alt: 285, larg: 1.6, cabeca: 'humana', pele: { cor: [130, 116, 96], tom: 0.5, tex: 'pedra' }, roupa: 'nada', bracoGrosso: 1.5, olhos: { tipo: 'brilho', cor: [255, 200, 120] }, tam: 'gr', pose: 'pendente' }); return P; }
      else { P.plano = 'elemental'; P.el = 'fogo'; P.pequeno = N(['brasa', 'centelha', 'fagulha', 'fogo-fatuo']); P.forma = X(['mulher', 'que aquece', 'senhora', 'ela ']) ? 'mulher' : P.pequeno ? 'brasa' : 'chama'; P.tam = P.pequeno ? 'pe' : 'gr'; return P; }
    }
    if (N(['lobo', 'cao', 'cachorro', 'sabujo', 'chacal', 'hiena', 'mastim', 'cao infernal', 'raposa', 'coiote', 'warg']) && !N(['lobisomem', 'homem-lobo'])) {
      P.plano = 'quadrupede'; P.cabeca = 'canino'; P.tam = N(['atroz', 'gigante', 'infernal']) ? 'gr' : 'me'; P.cor = X(['inverno', 'neve', 'gelo', 'branco']) ? [214, 214, 210] : X(['infernal', 'brasa']) ? [60, 40, 34] : [110, 96, 80];
      P.tom = X(['inverno', 'neve', 'branco']) ? 0.78 : 0.42; P.pelo = 1; P.bocaAberta = 1; P.fogo = X(['infernal']); P.gelo = X(['inverno', 'gelo']); P.metal = X(['ferro', 'constructo']) || tipo === 'constructo'; P.massa = N(['atroz']) ? 1.25 : 1; P.duasCabecas = N(['cao da morte', 'bicefalo', 'ortro']) || X(['duas cabecas']); return P;
    }
    if (N(['urso', 'corujurso'])) { P.plano = 'quadrupede'; P.cabeca = N(['corujurso', 'coruja']) ? 'coruja' : 'urso'; P.tam = 'gr'; P.cor = X(['polar', 'branco']) ? [210, 206, 196] : [104, 72, 46]; P.tom = 0.42; P.pelo = 1; P.massa = 1.5; return P; }
    if (N(['leao', 'tigre', 'pantera', 'felino', 'gato', 'lince', 'onca', 'leopardo', 'esfinge', 'mantic', 'quimera', 'grifo'])) {
      P.plano = 'quadrupede'; P.cabeca = N(['grifo']) ? 'ave' : N(['esfinge', 'mantic']) ? 'humana' : 'felino'; P.asas = N(['esfinge', 'mantic', 'grifo', 'quimera']); P.tam = N(['gato']) ? 'pe' : 'gr'; P.cor = N(['pantera']) ? [40, 38, 38] : [170, 130, 76]; P.tom = 0.5; P.juba = N(['leao', 'mantic']); P.massa = 1.1; P.caudaEspinhos = N(['mantic']); return P;
    }
    if (N(['cavalo', 'egua', 'corcel', 'unicornio', 'pegaso', 'pesadelo', 'hipogrifo', 'centauro', 'mula', 'burro', 'jumento'])) { P.plano = 'quadrupede'; P.cabeca = N(['hipogrifo']) ? 'ave' : 'equino'; P.chifre = N(['unicornio']); P.asas = N(['pegaso', 'hipogrifo']); P.centauro = N(['centauro']); P.fogo = N(['pesadelo']); P.tam = 'gr'; P.cor = N(['pesadelo']) ? [30, 26, 26] : N(['unicornio', 'pegaso']) ? [220, 214, 200] : [120, 86, 56]; P.tom = N(['unicornio', 'pegaso']) ? 0.78 : 0.45; P.massa = 1.15; if (N(['esqueleto', 'ossada'])) Object.assign(P, { costelas: 1, cor: [214, 204, 176], tom: 0.74, massa: 0.72, pelo: 0, olhos: { tipo: 'brilho', cor: [220, 230, 150] } }); return P; }
    if (N(['touro', 'boi', 'bisao', 'gorgona', 'auroque'])) { P.plano = 'quadrupede'; P.cabeca = 'bovino'; P.tam = 'gr'; P.cor = N(['gorgona']) ? [120, 124, 130] : [70, 50, 40]; P.metal = N(['gorgona']); P.massa = 1.5; return P; }
    if (N(['javali', 'porco', 'suino', 'varrao']) && !N(['homem-', 'homem '])) { P.plano = 'quadrupede'; P.cabeca = 'suino'; P.tam = N(['gigante', 'atroz']) ? 'gr' : 'me'; P.cor = [90, 70, 56]; P.pelo = 1; P.massa = 1.3; return P; }
    if (N(['crocodilo', 'jacare', 'lagarto', 'basilisco', 'iguana', 'salamandra', 'camaleao', 'sapo', 'ra gigante'])) { P.plano = 'quadrupede'; P.cabeca = 'reptil'; P.baixo = 1; P.tam = N(['gigante', 'basilisco', 'crocodilo']) ? 'gr' : 'me'; P.cor = N(['basilisco']) ? [90, 110, 80] : [96, 104, 70]; P.escama = 1; P.oitoPatas = N(['basilisco']); return P; }
    if (N(['rato', 'ratazana', 'doninha', 'texugo', 'lontra']) && !N(['ratomem', 'homem-rato'])) { P.plano = 'quadrupede'; P.cabeca = 'rato'; P.tam = N(['gigante', 'atroz']) ? 'pe' : 'mi'; P.cor = [96, 84, 72]; P.pelo = 1; P.caudaFina = 1; return P; }
    if (N(['corvo', 'gralha', 'coruja', 'aguia', 'falcao', 'abutre', 'urubu', 'ave', 'passaro', 'gaviao', 'roca', 'morcego', 'contador'])) { P.plano = 'ave'; P.morcego = N(['morcego']); P.coruja = N(['coruja']); P.cor = N(['aguia', 'falcao']) ? [120, 90, 60] : N(['coruja']) ? [140, 120, 90] : [40, 38, 40]; P.tam = N(['gigante', 'roca', 'do tamanho']) || X(['do tamanho de um homem']) ? 'gr' : N(['morcego']) ? 'pe' : 'me'; P.pousado = !N(['morcego']); P.bicoFerro = X(['bico de ferro']); return P; }
    /* --- bípedes especiais --- */
    humanoide(P, m, nome, desc, txt, r);
    if (tipo === 'morto-vivo' || X(['zumbi', 'inquieto', 'morto', 'cadaver', 'carnical', 'carniçal', 'pestilento', 'afogado', 'que a morte'])) {
      Object.assign(P, { cabeca: 'podre', pele: Object.assign({}, PODRE), olhos: { tipo: 'brilho', cor: [220, 230, 150] }, curv: 0.3, magro: 0.3, barba: false, pes: 'descalco' });
      if (P.roupa === 'tunica' || P.roupa === 'couro') P.roupa = 'trapos';
      if (!P.armaD && !P.armaE) P.pose = 'zumbi';
      P.rasgado = 1; P.visao = 1;
      if (X(['esqueleto', 'ossada', 'ossos', 'lich'])) Object.assign(P, { esqueleto: 1, cabeca: 'cranio', pele: Object.assign({}, OSSO_P), roupa: 'nada', trapos: 1, magro: 1, curv: 0.05 });
      if (X(['mumia', 'enfaixad'])) Object.assign(P, { cabeca: 'mumia', roupa: 'faixas', pele: { cor: [190, 170, 124], tom: 0.6, tex: 'faixas' } });
      if (X(['vampir'])) Object.assign(P, { cabeca: 'humana', pele: { cor: [210, 200, 196], tom: 0.72 }, roupa: 'robe', roupaCor: [30, 26, 30], capa: 1, capaCor: [90, 20, 24], curv: 0, olhos: { tipo: 'brilho', cor: [255, 60, 40] }, bocaAberta: 1, pose: 'garras', garras: 1 });
      if (X(['lich'])) Object.assign(P, { roupa: 'robe', roupaCor: [50, 40, 60], coroa: 'ouro', pose: 'conjurar', magiaMao: 'sombra', esqueleto: 0, cabeca: 'cranio', pele: Object.assign({}, OSSO_P), magro: 0.9 });
      if (X(['cal'])) Object.assign(P, { pele: { cor: [226, 222, 210], tom: 0.85, tex: 'podre' }, larg: 1.6, barriga: 1.2, alt: 295, garras: 1, bocaAberta: 1, tam: 'gr' });
      if (X(['sal'])) Object.assign(P, { pele: { cor: [220, 216, 204], tom: 0.82, tex: 'sal' }, cabeca: 'sal' });
      if (X(['brasa', 'queima', 'chamas', 'fogo'])) Object.assign(P, { pele: { cor: [56, 46, 40], tom: 0.24, tex: 'brasa' }, cabeca: X(['coroa']) ? 'brasa' : 'podre', chamasCorpo: 1, olhos: { tipo: 'brilho', cor: [255, 160, 60] } });
      if (X(['neve', 'gelo', 'frio', 'congelad'])) Object.assign(P, { pele: { cor: [190, 204, 214], tom: 0.7, tex: 'gelo' }, olhos: { tipo: 'brilho', cor: [170, 220, 255] }, geada: 1 });
      if (X(['espantalho', 'palha'])) Object.assign(P, { cabeca: 'espantalho', pele: { cor: [176, 150, 100], tom: 0.55, tex: 'casca' }, roupa: 'trapos', pose: 'abertos', garras: 'longas', estaca: 1, olhos: { tipo: 'brilho', cor: [255, 190, 80] } });
    }
    if (tipo === 'constructo' || N(['golem', 'automato', 'estatua', 'armadura animada', 'sentinela de', 'guardiao de'])) {
      const mat = X(['vidro', 'espelho']) ? { cor: [170, 204, 214], tom: 0.72, tex: 'vidro' } : X(['sal']) ? { cor: [222, 218, 206], tom: 0.82, tex: 'sal' } : X(['ferro', 'aco', 'armadura', 'metal']) ? { cor: [110, 112, 120], tom: 0.6, tex: 'metal' } : X(['carne', 'costurad']) ? { cor: [170, 130, 110], tom: 0.5, tex: 'podre' } : X(['barro', 'argila']) ? { cor: [150, 110, 76], tom: 0.5, tex: 'pedra' } : { cor: [130, 124, 116], tom: 0.55, tex: 'pedra' };
      Object.assign(P, { pele: mat, roupa: 'nada', cabeca: X(['gnomo']) ? 'goblin' : 'humana', cabelo: null, barba: false, olhos: { tipo: 'brilho', cor: X(['vidro']) ? [190, 240, 255] : [255, 200, 120] }, bracoGrosso: 1.3, larg: 1.3, alt: 270, alfa: X(['vidro']) ? 0.85 : 1 });
      if (X(['gnomo'])) Object.assign(P, { cabecaEsc: 1.35, orelhasPontudas: 1, larg: 1.1 });
      if (X(['carne', 'costurad'])) Object.assign(P, { costuras: 1, cabeca: 'podre', bocaAberta: 0, pele: { cor: [170, 140, 116], tom: 0.5, tex: 'podre' }, roupa: 'trapos', roupaCor: [80, 70, 60], alt: 285, larg: 1.45, curv: 0.25, olhos: { tipo: 'brilho', cor: [220, 230, 160] }, marcaPeito: 0 });
      if (X(['espelho', 'reflexo', 'um de voces'])) Object.assign(P, { cabeca: 'semrosto', moldura: 1, larg: 1, bracoGrosso: 1, alt: 250 });
      if (N(['armadura'])) Object.assign(P, { roupa: 'armadura', elmo: 'fechado', metalCor: [110, 112, 120], pele: { cor: [110, 112, 120], tom: 0.6, tex: 'metal' }, olhos: { tipo: 'vazio' }, bracoGrosso: 1, larg: 1.15, alt: 260, armaD: P.armaD || 'espada', pose: 'arma', capa: 0, vazia: 1 });
      P.tam = P.alt >= 270 ? 'gr' : 'me';
    }
    if (tipo === 'gigante' || N(['ogro', 'troll', 'gigante', 'ettin', 'ciclope', 'tita'])) {
      Object.assign(P, { alt: 296, larg: 1.6, barriga: N(['ogro']) ? 1 : 0.3, cabeca: N(['troll']) ? 'troll' : 'ogro', pele: { cor: N(['troll']) ? [112, 128, 108] : [176, 140, 104], tom: 0.5, tex: N(['troll']) ? 'pedra' : null }, roupa: 'trapos', roupaCor: [110, 90, 66], pes: 'descalco', curv: N(['troll']) ? 0.6 : 0.2, tam: 'gr', cabelo: { cor: [60, 48, 36], estilo: 'ralo' }, barba: false, elmo: null, capa: 0, mangaLarga: 0, capuz: 0 });
      if (N(['troll'])) Object.assign(P, { magro: 0.35, larg: 1.25, garras: 'longas', bracoLongo: 1.3, pose: P.armaD ? P.pose : 'garras', cabelo: { cor: [50, 60, 46], estilo: 'longo' } });
      if (!P.armaD && N(['ogro', 'gigante'])) { P.armaD = 'clava'; P.pose = 'arma'; P.armaEsc = 1.3; }
      if (X(['gelo', 'degelo', 'neve', 'inverno'])) P.geada = 1;
      if (N(['gelo'])) Object.assign(P, { pele: { cor: [190, 206, 222], tom: 0.66 }, cabelo: { cor: [230, 234, 240], estilo: 'longo' }, barba: [230, 234, 240], roupa: 'couro', roupaCor: [120, 110, 100], geada: 1, armaD: P.armaD === 'clava' ? 'machado' : P.armaD, armaEsc: 1.5 });
      if (N(['fogo'])) Object.assign(P, { pele: { cor: [60, 50, 50], tom: 0.3 }, cabelo: { cor: [190, 70, 30], estilo: 'curto' }, barba: [190, 70, 30], roupa: 'armadura', metalCor: [90, 70, 60], armaD: P.armaD === 'clava' ? 'espada_grande' : P.armaD, chamasDentro: 1 });
      if (N(['pedra'])) Object.assign(P, { pele: { cor: [140, 136, 128], tom: 0.55, tex: 'pedra' }, cabelo: null, roupa: 'trapos', magro: 0.2, larg: 1.4 });
      if (N(['oni'])) Object.assign(P, { pele: { cor: [90, 110, 150], tom: 0.45 }, chifres: 'retos', cabelo: { cor: [30, 30, 40], estilo: 'longo' }, roupa: 'couro', roupaCor: [110, 40, 34], bocaAberta: 1, armaD: P.armaD === 'clava' ? 'espada_grande' : P.armaD });
      if (N(['ettin']) || X(['duas cabecas'])) Object.assign(P, { cabecasExtra: 1, cabExtraEsc: 1.3, cabExtraViva: 1, armaE: P.armaE || 'machado', pose: 'dupla' });
    }
    if (tipo === 'corruptor' || tipo === 'infernal' || tipo === 'demonio' || N(['demonio', 'diabo', 'diabrete', 'quasit', 'imp ', 'abissal', 'infernal', 'balor', 'vrock', 'tiferino'])) {
      Object.assign(P, { cabeca: 'humana', chifres: r.pick(['retos', 'carneiro', 'touro']), pele: { cor: r.pick([[150, 50, 40], [70, 40, 50], [40, 36, 40]]), tom: 0.38 }, asas: N(['diabrete', 'quasit', 'imp', 'balor', 'vrock']) || r.sim(0.5) ? 'morcego' : null, cauda: 'ponta', garras: 1, pes: 'casco', roupa: 'nada', olhos: { tipo: 'brilho', cor: [255, 120, 40] }, cabelo: null, barba: false });
      P.tam = N(['diabrete', 'quasit', 'imp']) ? 'mi' : N(['balor', 'senhor', 'principe']) ? 'en' : 'me';
      if (P.tam === 'mi') { P.alt = 160; P.cabecaEsc = 1.3; } else if (P.tam === 'en') { P.alt = 300; P.larg = 1.6; }
    }
    if (tipo === 'celestial' || N(['anjo', 'deva', 'planetar', 'solar ', 'serafim'])) Object.assign(P, { asas: 'penas', asaCor: [220, 214, 200], roupa: 'robe', roupaCor: [210, 204, 190], roupaTom: 0.75, olhos: { tipo: 'brilho', cor: [255, 240, 190] }, atm: { cor: [200, 180, 120], halo: [160, 110, 90], haloCor: [255, 240, 200] } });
    if (tipo === 'fada' || tipo === 'feerico' || N(['fada', 'pixie', 'duende', 'satiro', 'driade', 'ninfa', 'sprite'])) {
      if (N(['driade', 'ninfa'])) Object.assign(P, { fem: 1, pele: { cor: [130, 104, 70], tom: 0.48, tex: 'casca' }, roupa: 'nada', cabelo: { cor: [80, 110, 56], estilo: 'longo', tom: 0.35 }, cabeloFolhas: 1, barba: false, flores: 1 });
      else Object.assign(P, { asas: N(['fada', 'pixie', 'sprite']) ? 'inseto' : null, alt: N(['satiro']) ? 240 : 170, tam: N(['satiro']) ? 'me' : 'mi', chifres: N(['satiro']) ? 'carneiro' : null, pes: N(['satiro']) ? 'casco' : null });
    }
    if (N(['lobisomem', 'homem-lobo'])) Object.assign(P, { cabeca: 'lobo', pele: { cor: [90, 76, 62], tom: 0.4, tex: 'pelo' }, roupa: 'trapos', garras: 'longas', curv: 0.4, alt: 270, larg: 1.3, pose: 'garras', pes: 'descalco' });
    if (N(['homem-javali', 'homem javali'])) Object.assign(P, { cabeca: 'lobo', presas: 1, pele: { cor: [96, 76, 58], tom: 0.4, tex: 'pelo' }, roupa: 'trapos', alt: 270, larg: 1.35, barriga: 0.5, pes: 'casco', barba: false, cabelo: null });
    if (N(['ratomem', 'homem-rato'])) Object.assign(P, { cabeca: 'lobo', pele: { cor: [100, 90, 80], tom: 0.42, tex: 'pelo' }, cauda: 'fina', curv: 0.4, garras: 1 });
    if (N(['gnoll'])) Object.assign(P, { cabeca: 'lobo', pele: { cor: [150, 130, 90], tom: 0.5, tex: 'pelo' }, alt: 270, curv: 0.2 });
    if (N(['goblin', 'hobgoblin', 'bugbear', 'kobold'])) Object.assign(P, { cabeca: N(['kobold']) ? 'lagarto' : 'goblin', pele: { cor: N(['kobold']) ? [140, 80, 60] : N(['hobgoblin']) ? [170, 100, 60] : [120, 130, 80], tom: 0.45, tex: N(['bugbear']) ? 'pelo' : N(['kobold']) ? 'escama' : null }, alt: N(['goblin', 'kobold']) ? 175 : N(['bugbear']) ? 275 : 250, tam: N(['goblin', 'kobold']) ? 'pe' : 'me', barba: false, cabelo: null });
    if (N(['orc', 'orque'])) Object.assign(P, { cabeca: 'orc', pele: { cor: [110, 126, 90], tom: 0.45 }, larg: 1.25, alt: 260, barba: false });
    if (N(['homem-lagarto', 'homem lagarto', 'troglodita'])) Object.assign(P, { cabeca: 'lagarto', pele: { cor: [90, 110, 70], tom: 0.45, tex: 'escama' }, cauda: 'fina', barba: false, cabelo: null });
    if (N(['minotauro'])) { Object.assign(P, { cabeca: 'touro', pele: { cor: [100, 70, 50], tom: 0.4, tex: 'pelo' }, alt: 290, larg: 1.55, tam: 'gr', pes: 'casco', barba: false, cabelo: null, armaD: P.armaD || 'machado', pose: 'arma', armaEsc: 1.3 }); if (N(['esqueleto'])) Object.assign(P, { esqueleto: 1, pele: Object.assign({}, OSSO_P), roupa: 'nada', trapos: 1, olhos: { tipo: 'brilho', cor: [220, 230, 150] } }); }
    if (N(['medusa', 'gorgona humana'])) Object.assign(P, { fem: 1, cabelo: null, cobrasCabelo: 1, roupa: 'vestido', roupaCor: [70, 80, 60], olhos: { tipo: 'brilho', cor: [200, 255, 120] } });
    if (N(['bruxa', 'megera', 'feiticeira velha', 'hag'])) Object.assign(P, { fem: 1, curv: 0.55, magro: 0.5, garras: 'longas', roupa: 'robe', roupaCor: [50, 56, 40], rasgado: 1, cabelo: { cor: [160, 156, 150], estilo: 'longo' }, pele: { cor: N(['verde']) ? [110, 130, 90] : N(['mar']) ? [120, 140, 130] : [150, 140, 120], tom: 0.5 }, bocaAberta: 1, pose: 'garras', orelhasPontudas: 0 });
    if (N(['harpia'])) Object.assign(P, { fem: 1, asas: 'penas', asaCor: [90, 70, 56], pes: 'garras_ave', roupa: 'nada', cabelo: { cor: [40, 34, 30], estilo: 'longo' }, garras: 1, pose: 'abertos', curv: 0.2 });
    if (N(['gargula'])) Object.assign(P, { agachado: 1, pose: 'garras', cabeca: 'humana', chifres: 'retos', bocaAberta: 1, pele: { cor: [126, 122, 114], tom: 0.52, tex: 'pedra' }, asas: 'pedra', cauda: 'ponta', garras: 1, pes: 'garras_ave', roupa: 'nada', cabelo: null, barba: false, olhos: { tipo: 'brilho', cor: [255, 190, 100] } });
    if (N(['sahuagin', 'tritao', 'homem-peixe', 'homem peixe', 'sereiano', 'merrow', 'kuo-toa'])) Object.assign(P, { cabeca: 'peixe', pele: { cor: [78, 108, 96], tom: 0.45, tex: 'escama' }, roupa: 'nada', cauda: 'peixe', garras: 1, barba: false, cabelo: null, curv: 0.2, nada: 1 });
    if (N(['merrow'])) Object.assign(P, { alt: 292, larg: 1.55, barriga: 0.5, tam: 'gr', pele: { cor: [70, 100, 84], tom: 0.42, tex: 'escama' }, cabecaEsc: 1.2, armaD: P.armaD || 'arpao', pose: 'arma_baixa', algas: 1 });
    if (N(['vampir'])) P.capa = 1;
    if (tipo === 'monstruosidade' && P.cabeca === 'humana' && !P.armaD) Object.assign(P, { garras: 1, curv: 0.3, olhos: { tipo: 'brilho', cor: [230, 200, 120] }, pose: 'garras' });
    if (tipo === 'aberracao' && P.plano === 'bipede') { P.plano = 'tentaculos'; P.tam = 'gr'; P.cor = [120, 100, 110]; }
    if (tipo === 'gosma' || tipo === 'limo') { P.plano = 'gosma'; P.cor = [110, 140, 90]; P.tam = 'gr'; }
    if (tipo === 'fera' && P.plano === 'bipede') { P.plano = 'quadrupede'; P.cabeca = 'canino'; P.cor = [110, 90, 70]; P.pelo = 1; }
    if (tipo === 'dragao' && P.plano === 'bipede') { P.plano = 'dragao'; P.cor = corDragao(nome); P.tam = 'gr'; }
    if (P.alt >= 285 && P.tam === 'me') P.tam = 'gr';
    if (P.alt <= 180 && P.tam === 'me') P.tam = 'pe';
    return P;
  }
  /* predefinições para o bestiário atual: garantem a leitura de cada criatura conhecida */
  const PRESETS = {
    inquieto: { cabeca: 'podre', pele: PODRE, roupa: 'trapos', roupaCor: [92, 82, 64], pose: 'zumbi', curv: 0.35, magro: 0.25, rasgado: 1, olhos: { tipo: 'vazio' }, pes: 'descalco', cabelo: { cor: [60, 50, 40], estilo: 'ralo' }, bocaAberta: 1, armaD: null, armaE: null },
    zumbi_peste: { cabeca: 'podre', pele: { cor: [158, 150, 96], tom: 0.52, tex: 'podre' }, roupa: 'trapos', roupaCor: [120, 110, 84], pose: 'zumbi', curv: 0.45, magro: 0.4, rasgado: 1, moscas: 1, pustulas: 1, olhos: { tipo: 'brilho', cor: [230, 230, 120] }, pes: 'descalco', cabelo: { cor: [60, 50, 40], estilo: 'ralo' }, bocaAberta: 1 },
    esqueleto: { esqueleto: 1, cabeca: 'cranio', pele: OSSO_P, roupa: 'nada', trapos: 1, magro: 1, curv: 0.05, armaD: 'espada', pose: 'arma', aljava: 1, olhos: { tipo: 'brilho', cor: [255, 196, 110] }, cabelo: null, barba: false, pes: 'descalco', escudo: { cor: [100, 76, 50] } },
    carnical: { cabeca: 'carnical', pele: { cor: [150, 150, 128], tom: 0.5, tex: 'podre' }, roupa: 'nada', magro: 0.85, curv: 0.75, agachado: 1, pose: 'garras', garras: 'longas', bracoLongo: 1.2, olhos: { tipo: 'brilho', cor: [220, 240, 160] }, pes: 'descalco', cabelo: null, barba: false, orelhasPontudas: 1 },
    sepulcral: { cabeca: 'cranio', pele: { cor: [170, 150, 116], tom: 0.6, tex: 'osso' }, roupa: 'armadura', metalCor: [118, 104, 88], capa: 1, capaCor: [70, 40, 34], rasgado: 1, armaD: 'espada', pose: 'arma', elmo: 'nasal', olhos: { tipo: 'brilho', cor: [150, 210, 255] }, cabelo: null, barba: false },
    mumia: { cabeca: 'mumia', roupa: 'faixas', pele: { cor: [192, 172, 126], tom: 0.6, tex: 'faixas' }, pose: 'zumbi', curv: 0.15, olhos: { tipo: 'brilho', cor: [255, 210, 120] }, areia: 1, cabelo: null, barba: false, pes: 'descalco' },
    inquieto_chamas: { cabeca: 'podre', pele: { cor: [56, 46, 40], tom: 0.24, tex: 'brasa' }, roupa: 'trapos', roupaCor: [50, 40, 34], chamasCorpo: 1, pose: 'zumbi', curv: 0.3, olhos: { tipo: 'brilho', cor: [255, 160, 60] }, cabelo: null, pes: 'descalco', rasgado: 1 },
    afogado: { cabeca: 'podre', pele: { cor: [148, 170, 160], tom: 0.56, tex: 'podre' }, larg: 1.35, barriga: 1, roupa: 'trapos', roupaCor: [70, 84, 80], algas: 1, pinga: 1, pose: 'garras', garras: 1, olhos: { tipo: 'vazio' }, cabelo: { cor: [40, 50, 40], estilo: 'longo' }, pes: 'descalco', bocaAberta: 1 },
    afogado_real: { roupa: 'armadura', metalCor: [104, 120, 108], capa: 1, capaCor: [44, 64, 58], rasgado: 1, armaD: 'tridente', pose: 'arma_baixa', elmo: 'fechado', olhos: { tipo: 'brilho', cor: [140, 230, 220] }, algas: 1, coralCorpo: 1, pinga: 1, alt: 272, larg: 1.2, tam: 'me' },
    cultista: { roupa: 'robe', roupaCor: [58, 50, 50], capuz: 1, rostoSombra: 1, olhos: { tipo: 'humano' }, armaD: 'cimitarra', pose: 'arma_baixa', sinetas: 1, mangaLarga: 1 },
    sineiro: { roupa: 'robe', roupaCor: [84, 34, 28], capuz: 1, sinetas: 1, armaD: 'adaga', armaE: 'adaga', pose: 'dupla', magro: 0.4, mangaLarga: 1, sinoMao: 1, cabelo: null, barba: false },
    bandido: { roupa: 'couro', roupaCor: [84, 64, 44], capuz: 1, lencoBoca: 1, armaD: 'cimitarra', pose: 'arma', capa: 1, capaCurta: 1, besta: 1 },
    capitao_bandido: { roupa: 'couro', roupaCor: [90, 40, 32], chapeu: 1, capa: 1, capaCor: [50, 40, 34], armaD: 'cimitarra', armaE: 'adaga', pose: 'dupla', barba: true, larg: 1.15, cicatriz: 1 },
    juramentado: { roupa: 'armadura', metalCor: [100, 102, 110], elmo: 'nasal', marcaPeito: 1, armaD: 'espada', pose: 'arma', escudo: { cor: [96, 30, 24], forma: 'torre', emblema: 'ferro' }, capa: 1, capaCurta: 1, capaCor: [100, 30, 24] },
    inquisidor: { roupa: 'armadura', metalCor: [86, 88, 96], elmo: null, armaD: 'espada_grande', pose: 'arma', capa: 1, capaCor: [26, 24, 26], marcaPeito: 1, cenho: 1, cabelo: { cor: [50, 44, 40], estilo: 'curto' }, larg: 1.15 },
    mago_inimigo: { roupa: 'robe', roupaCor: [50, 46, 84], capuz: 1, pose: 'cajado_magia', armaD: 'cajado', magiaMao: 'fogo', barba: true, barbaLonga: 1, cabelo: { cor: [170, 166, 160], estilo: 'longo' }, mangaLarga: 1 },
    sacerdote_seiva: { roupa: 'robe', roupaCor: [64, 92, 52], pose: 'cajado_magia', armaD: 'cajado', magiaMao: 'luz', coroa: 'galhos', orelhasPontudas: 1, barba: false, cabelo: { cor: [210, 196, 150], estilo: 'longo' }, mangaLarga: 1, pele: { cor: [214, 190, 160], tom: 0.62 } },
    sahuagin: { cabeca: 'peixe', pele: { cor: [78, 108, 96], tom: 0.45, tex: 'escama' }, roupa: 'nada', armaD: 'lanca', pose: 'arma_baixa', cauda: 'peixe', garras: 1, curv: 0.2, barba: false, cabelo: null, pes: 'garras_ave' },
    reflexo: { cabeca: 'semrosto', pele: { cor: [170, 204, 214], tom: 0.72, tex: 'vidro' }, alfa: 0.85, roupa: 'nada', armaD: 'espada', armaOpc: { lamina: { cor: [190, 226, 236], tom: 0.85, tex: 'vidro' } }, pose: 'arma', moldura: 1, cabelo: null, barba: false, rachado: 1 },
    sentinela_vidro: { cabeca: 'humana', cabelo: null, barba: false, pele: { cor: [168, 202, 212], tom: 0.7, tex: 'vidro' }, roupa: 'nada', alt: 292, larg: 1.7, bracoGrosso: 1.6, pose: 'pendente', olhos: { tipo: 'brilho', cor: [200, 245, 255] }, tam: 'gr', rachado: 1 },
    ogro: { armaD: 'clava', pose: 'arma', armaEsc: 1.35, peleAnimal: 1 },
    troll: { geada: 1, molhado: 1 },
    lobo_atroz: { massa: 1.3 },
    lobo_inverno: { geloBafo: 1 },
    driade: { plano: 'bipede', armaD: 'clava', pose: 'arma_baixa', fem: 1, roupa: 'nada', pele: { cor: [130, 104, 70], tom: 0.5, tex: 'casca' }, cabelo: { cor: [80, 110, 56], estilo: 'longo', tom: 0.35 }, cabeloFolhas: 1, barba: false, flores: 1, olhos: { tipo: 'brilho', cor: [210, 240, 140] } },
    guardiao_seiva: { plano: 'bipede', pele: { cor: [96, 76, 50], tom: 0.42, tex: 'casca' }, roupa: 'nada', alt: 292, larg: 1.5, bracoGrosso: 1.35, cabeca: 'humana', coroa: 'galhos', cabelo: null, barba: false, olhos: { tipo: 'brilho', cor: [210, 240, 120] }, tam: 'gr', pose: 'garras', garras: 'longas', algas: 1, cabeloFolhas: 1, pes: 'descalco' },
    harpia: { pose: 'abertos' },
    n_sabujo_sangue: { plano: 'quadrupede', cabeca: 'canino', metal: 1, cor: [100, 100, 108], tom: 0.55, frasco: 1, costelas: 1, tam: 'me', bocaAberta: 1 },
    n_capataz_morto: { capacete: 1, roupa: 'couro', roupaCor: [70, 58, 44], armaD: 'chicote_corrente', pose: 'chicote', cabeca: 'podre', lanterna: 1, larg: 1.2, alt: 262 },
    n_cacador_dizimo: { roupa: 'couro', roupaCor: [70, 84, 56], capuz: 1, armaD: 'machadinha', pose: 'arma', rede: 1, aljava: 1 },
    n_varo: { roupa: 'couro', roupaCor: [76, 66, 50], capa: 1, capaCurta: 1, armaD: 'espada', armaE: 'adaga', pose: 'dupla', aljava: 1, barba: true },
    n_hask: { roupa: 'couro', roupaCor: [40, 38, 36], larg: 1.35, alt: 268, armaD: 'machado', pose: 'arma', armaEsc: 1.2, escudo: { cor: [36, 34, 32] }, cicatriz: 1, cabelo: { cor: [40, 32, 26], estilo: 'careca' }, barba: true },
    n_wil: { roupa: 'tunica', roupaCor: [40, 38, 36], alt: 220, magro: 0.35, armaD: 'lanca', pose: 'arma_baixa', barba: false, cabelo: { cor: [60, 46, 32], estilo: 'curto' } },
    n_iskar: { roupa: 'robe', roupaCor: [54, 60, 96], capuz: 1, rostoSombra: 1, armaD: 'adaga', armaOpc: { lamina: { cor: [200, 230, 240], tom: 0.88, tex: 'vidro' } }, pose: 'conjurar', magiaMao: 'sombra', mangaLarga: 1 },
    n_zaida: { fem: 1, roupa: 'vestido', roupaCor: [110, 40, 46], armaD: 'chicote_vidro', pose: 'chicote', cabelo: { cor: [30, 24, 22], estilo: 'longo' }, barba: false, pele: { cor: [170, 120, 86], tom: 0.55 }, joias: 1 },
    n_vigia_estante: { frascos: 1 },
    s_recruta: { alt: 228, magro: 0.3, roupa: 'couro', roupaCor: [90, 80, 64], elmo: 'chapeu', marcaPeito: 1, armaD: 'lanca', pose: 'arma_baixa', barba: false },
    s_sargento: { roupa: 'armadura', elmo: 'nasal', armaD: 'espada', pose: 'arma', barba: true, capa: 1, capaCurta: 1, capaCor: [100, 30, 24], larg: 1.15 },
    s_cavador: { roupa: 'trapos', roupaCor: [84, 74, 58], armaD: 'pa', pose: 'arma_baixa', capuz: 1, curv: 0.2, sujo: 1 },
    s_aldeao: { roupa: 'trapos', armaD: 'foice', pose: 'arma_baixa', cabelo: { cor: [70, 54, 40], estilo: 'ralo' }, curv: 0.15 },
    s_pastor_nevoa: { cabeca: 'podre', pele: { cor: [150, 160, 150], tom: 0.55, tex: 'podre' }, roupa: 'robe', roupaCor: [70, 76, 70], capa: 1, rasgado: 1, armaD: 'cajado_junco', pose: 'cajado', nevoa: 1, olhos: { tipo: 'brilho', cor: [200, 230, 220] } },
    s_contador: { plano: 'ave', cor: [40, 38, 40], tam: 'gr', pousado: 1, bicoFerro: 1, velho: 1, livro: 1 },
    s_beato: { roupa: 'trapos', roupaCor: [110, 100, 84], armaD: 'porrete', pose: 'arma_baixa', curv: 0.35, magro: 0.4, pele: { cor: [176, 166, 120], tom: 0.55, tex: 'podre' }, pustulas: 1 },
    s_capanga: { roupa: 'couro', roupaCor: [70, 56, 44], armaD: 'porrete', armaOpc: { ferrado: 1 }, pose: 'arma', larg: 1.3, cabelo: { cor: [40, 30, 22], estilo: 'careca' }, barba: true },
    s_comedor_cal: { argola: 1 },
    s_coletor: { roupa: 'armadura', elmo: 'chapeu', armaD: 'maca', pose: 'arma', capa: 1, capaCurta: 1, capaCor: [100, 30, 24], saco: 1 },
    s_catador: { roupa: 'trapos', roupaCor: [64, 56, 50], armaD: 'gancho', armaE: 'tenaz', pose: 'dupla', lencoBoca: 1, curv: 0.2 },
    s_brasa_fala: { alt: 284, magro: 0.3, cabeca: 'brasa', roupa: 'nada', chamasCorpo: 1, garras: 1, pose: 'oferta' },
    s_estatua_sal: { pele: { cor: [222, 218, 206], tom: 0.82, tex: 'sal' }, cabeca: 'sal', roupa: 'nada', pose: 'pendente', cabelo: null, barba: false, larg: 1.2 },
    s_calcedon: { roupa: 'armadura', metalCor: [180, 200, 196], vidroArmadura: 1, armaD: 'espada_grande', armaOpc: { lamina: { cor: [190, 226, 236], tom: 0.85, tex: 'vidro', brilho: [255, 140, 40] } }, pose: 'arma', elmo: 'fechado', olhos: { tipo: 'brilho', cor: [255, 160, 60] }, chamasDentro: 1, alt: 272, larg: 1.25 },
    s_vigia_coral: { coralCorpo: 1, roupa: 'armadura', metalCor: [90, 110, 104], armaD: 'tridente', pose: 'arma_baixa' },
    s_pescador: { roupa: 'tunica', roupaCor: [74, 80, 84], armaD: 'arpao', pose: 'arma_baixa', gorro: 1, barba: true },
    s_mergulhador: { roupa: 'nada', magro: 0.4, armaD: 'arpao', armaE: 'adaga', pose: 'dupla', pele: { cor: [150, 104, 72], tom: 0.5 }, cabelo: { cor: [30, 24, 20], estilo: 'longo' }, pinga: 1, barba: false }
  };
  /* ===================================================================== */
  /* Chefes e figuras únicas: mesma linguagem da prancha, com aguada        */
  /* colorida, motivo de fundo e moldura de latão.                          */
  /* ===================================================================== */
  const ATM = (cor, motivo, extra) => Object.assign({ cor, motivo }, extra || {});
  const UNICOS = {
    asp_guerra: () => ({ chefe: 1, tam: 'gr', alt: 292, larg: 1.45, roupa: 'armadura', metalCor: [128, 70, 58], elmo: 'fechado', crista: [140, 30, 24], olhos: { tipo: 'brilho', cor: [255, 90, 50] }, armaD: 'espada_grande', armaEsc: 1.2, angD: -PI / 2 + 0.75, armaOpc: { lamina: { cor: [176, 50, 36], tom: 0.5, brilho: [255, 60, 40] } }, pose: 'arma', capa: 1, capaCor: [124, 26, 20], rasgado: 1, correntes: 0, sangue: 1, atm: ATM([150, 40, 30], 'espadas', { halo: [190, 110, 170], haloCor: [255, 110, 70] }) }),
    asp_inverno: () => ({ chefe: 1, tam: 'gr', alt: 292, magro: 0.55, roupa: 'robe', roupaCor: [184, 202, 214], roupaTom: 0.7, roda: 1.45, mangaLarga: 1, coroa: 'gelo', barba: [226, 232, 236], barbaLonga: 1, cabelo: { cor: [226, 232, 236], estilo: 'longo', tom: 0.8 }, pele: { cor: [196, 212, 226], tom: 0.74, tex: 'gelo' }, olhos: { tipo: 'brilho', cor: [160, 220, 255] }, geada: 1, pose: 'pendente', passo: 0.2, atm: ATM([110, 150, 196], 'neve', { halo: [170, 110, 170], haloCor: [220, 240, 255] }) }),
    asp_traicao: () => ({ chefe: 1, tam: 'me', alt: 272, roupa: 'robe', roupaCor: [86, 44, 96], roupaTom: 0.45, mangaLarga: 1, capa: 1, capaCor: [44, 22, 54], cabelo: { cor: [206, 176, 96], estilo: 'curto', tom: 0.6 }, barba: false, sorriso: 1, mascara: 1, pele: { cor: [220, 190, 160], tom: 0.66 }, pose: 'oferta', armaD: 'adaga', angD: PI / 2 + 0.5, olhos: { tipo: 'humano' }, sombraFaca: 1, atm: ATM([96, 60, 120], 'mascaras', { halo: [160, 120, 140], haloCor: [255, 220, 200] }) }),
    asp_fome: () => ({ chefe: 1, tam: 'gr', plano: 'especial', desenho: vorragh, atm: ATM([150, 130, 70], 'ossos', { halo: [160, 150, 170], haloCor: [255, 230, 160] }) }),
    asp_peste: () => ({ chefe: 1, tam: 'me', alt: 276, fem: 1, roupa: 'vestido', roupaCor: [70, 76, 48], roda: 1.75, rasgado: 1, capuz: 1, capuzCor: [52, 56, 36], cabeca: 'podre', pele: { cor: [170, 166, 116], tom: 0.55, tex: 'podre' }, olhos: { tipo: 'brilho', cor: [220, 240, 120] }, pustulas: 1, moscas: 1, ratosPe: 1, pose: 'abertos', garras: 1, curv: 0.2, atm: ATM([120, 126, 60], 'miasma', { halo: [160, 130, 160], haloCor: [230, 240, 160] }) }),
    asp_velhice: () => ({ chefe: 1, tam: 'me', alt: 262, fem: 1, curv: 0.45, magro: 0.5, roupa: 'robe', roupaCor: [104, 92, 76], roda: 1.3, cabelo: { cor: [232, 228, 218], estilo: 'longo', tom: 0.85 }, cabeloChao: 1, pele: { cor: [200, 184, 160], tom: 0.62 }, olhos: { tipo: 'brilho', cor: [255, 230, 170] }, pose: 'oferta', roda_fiar: 1, fios: 1, cx: 132, atm: ATM([150, 128, 86], 'fios', { halo: [150, 130, 160], haloCor: [255, 240, 200] }) }),
    asp_cinza: () => ({ chefe: 1, tam: 'gr', alt: 292, larg: 1.25, magro: 0.2, cabeca: 'brasa', pele: { cor: [54, 44, 40], tom: 0.22, tex: 'brasa' }, roupa: 'robe', roupaCor: [56, 50, 48], roupaTom: 0.24, roupaTex: 'brasa', rasgado: 1, capa: 1, capaCor: [44, 38, 36], chamasCorpo: 1, olhos: { tipo: 'brilho', cor: [255, 170, 60] }, pose: 'abertos', garras: 1, atm: ATM([170, 90, 40], 'cinzas', { halo: [160, 160, 150], haloCor: [255, 150, 70] }) }),
    asp_desalento: () => ({ chefe: 1, tam: 'pe', plano: 'especial', desenho: meninoCinzento, atm: ATM([120, 120, 126], 'nevoa', { halo: [160, 150, 140], haloCor: [210, 210, 214] }) }),
    asp_mare: () => ({ chefe: 1, tam: 'gr', plano: 'especial', desenho: ondessa, atm: ATM([70, 106, 116], 'ondas', { halo: [160, 120, 140], haloCor: [200, 240, 240] }) }),
    asp_esquecimento: () => ({ chefe: 1, tam: 'gr', plano: 'especial', desenho: semNome, semNome: 1, atm: ATM([70, 66, 80], 'espelhos', { halo: [160, 150, 150], haloCor: [240, 236, 230] }) }),
    imp_ferro: () => ({ chefe: 1, tam: 'gr', alt: 292, larg: 1.5, roupa: 'armadura', metalCor: [92, 94, 102], coroa: 'ferro', cabelo: { cor: [130, 124, 118], estilo: 'curto' }, barba: [130, 124, 118], cenho: 1, pele: { cor: [200, 170, 140], tom: 0.6 }, armaD: 'martelo', armaEsc: 1.2, armaOpc: { brasa: 1 }, pose: 'pendente', angD: PI / 2 + 0.12, marcaPeito: 1, correntes: 1, capa: 1, capaCor: [120, 30, 22], atm: ATM([150, 80, 40], 'forja', { halo: [170, 120, 150], haloCor: [255, 150, 70] }) }),
    imp_vida: () => ({ chefe: 1, tam: 'gr', plano: 'especial', desenho: sylwen, atm: ATM([86, 126, 60], 'folhas', { halo: [160, 110, 150], haloCor: [240, 240, 170] }) }),
    imp_memoria: () => ({ chefe: 1, tam: 'gr', alt: 292, magro: 0.2, roupa: 'robe', roupaCor: [50, 54, 100], roupaTom: 0.4, mangaLarga: 1, roda: 1.5, cabeca: 'semrosto', capuz: 1, capuzCor: [40, 44, 86], coroa: 'prata', pose: 'abertos', cabelo: null, barba: false, cacos: 1, atm: ATM([110, 104, 140], 'espelhos', { halo: [160, 120, 150], haloCor: [236, 236, 250] }) }),
    imp_veu: () => ({ chefe: 1, tam: 'gr', alt: 286, fem: 1, roupa: 'vestido', roupaCor: [44, 72, 82], roda: 1.6, rasgado: 1, coroa: 'coral', cabelo: { cor: [26, 30, 34], estilo: 'longo', tom: 0.2 }, pele: { cor: [176, 196, 200], tom: 0.66 }, olhos: { tipo: 'brilho', cor: [170, 230, 240] }, armaD: 'adaga', armaOpc: { lamina: { cor: [210, 236, 246], tom: 0.9, brilho: [190, 240, 255] } }, pose: 'arma_baixa', pinga: 1, algas: 1, perolas: 1, atm: ATM([60, 96, 112], 'almas', { halo: [160, 120, 150], haloCor: [190, 240, 250] }) }),
    i_morwenna_sem_adaga: () => ({ chefe: 1, tam: 'gr', alt: 286, fem: 1, roupa: 'vestido', roupaCor: [44, 72, 82], roda: 1.6, rasgado: 1, coroa: 'coral', cabelo: { cor: [26, 30, 34], estilo: 'longo', tom: 0.2 }, pele: { cor: [176, 196, 200], tom: 0.66 }, olhos: { tipo: 'brilho', cor: [170, 230, 240] }, garras: 'longas', maoCor: [200, 120, 104], pose: 'garras', pinga: 1, algas: 1, coralCorpo: 1, atm: ATM([60, 96, 112], 'almas', { halo: [160, 120, 150], haloCor: [190, 240, 250] }) }),
    corvin: () => ({ chefe: 1, tam: 'me', alt: 266, roupa: 'robe', roupaCor: [64, 56, 52], mangaLarga: 1, cabelo: { cor: [222, 218, 210], estilo: 'ralo', tom: 0.8 }, barba: [222, 218, 210], sinetas: 1, armaD: 'cajado_sino', pose: 'cajado', sorriso: 1, pele: { cor: [210, 180, 150], tom: 0.64 }, atm: ATM([110, 96, 70], 'sinos', { halo: [150, 120, 150], haloCor: [255, 230, 180] }) }),
    corvin_inimigo: () => ({ chefe: 1, tam: 'me', alt: 272, roupa: 'robe', roupaCor: [56, 40, 36], mangaLarga: 1, capa: 1, capaCor: [30, 24, 24], cabelo: { cor: [222, 218, 210], estilo: 'ralo', tom: 0.8 }, barba: [222, 218, 210], sinetas: 1, armaD: 'cajado_sino', pose: 'cajado_magia', magiaMao: 'luz', cenho: 1, pele: { cor: [200, 170, 140], tom: 0.6 }, ondasSom: 1, atm: ATM([120, 80, 46], 'sinos', { halo: [150, 110, 140], haloCor: [255, 210, 140], grande: 1 }) }),
    teodric: () => ({ chefe: 1, tam: 'me', alt: 280, larg: 1.25, roupa: 'armadura', metalCor: [96, 98, 106], cabelo: { cor: [120, 112, 104], estilo: 'curto' }, barba: [96, 88, 80], cenho: 1, cicatriz: 1, pele: { cor: [206, 170, 138], tom: 0.6 }, armaD: 'espada', pose: 'arma_baixa', capa: 1, capaCor: [30, 28, 30], marcaPeito: 1, atm: ATM([96, 90, 96], 'forja', { halo: [150, 120, 150], haloCor: [240, 200, 160] }) }),
    teodric_inimigo: () => ({ chefe: 1, tam: 'me', alt: 280, larg: 1.25, roupa: 'armadura', metalCor: [86, 88, 96], cabelo: { cor: [120, 112, 104], estilo: 'curto' }, barba: [96, 88, 80], cenho: 1, cicatriz: 1, pele: { cor: [200, 160, 128], tom: 0.56 }, armaD: 'espada', pose: 'arma', capa: 1, capaCor: [110, 26, 20], marcaPeito: 1, armaOpc: { lamina: { cor: [150, 150, 156], tom: 0.7, brilho: [200, 40, 30] } }, atm: ATM([140, 40, 30], 'forja', { halo: [160, 110, 150], haloCor: [255, 120, 80] }) }),
    ilvane: () => ({ chefe: 1, tam: 'me', alt: 262, fem: 1, roupa: 'robe', roupaCor: [30, 28, 32], mangaLarga: 1, capuz: 1, capuzCor: [28, 26, 30], toucaBranca: 1, pele: { cor: [214, 182, 150], tom: 0.64 }, pose: 'oferta', magiaMao: 'luz', simbolo: 1, olhos: { tipo: 'humano' }, atm: ATM([90, 86, 80], 'luz', { halo: [140, 120, 150], haloCor: [255, 240, 200] }) }),
    mara: () => ({ chefe: 1, tam: 'me', alt: 270, fem: 1, roupa: 'couro', roupaCor: [40, 48, 60], chapeu: 1, pena_chapeu: 1, capa: 1, capaCurta: 1, capaCor: [30, 34, 44], cabelo: { cor: [28, 24, 22], estilo: 'longo' }, pele: { cor: [176, 128, 92], tom: 0.55 }, armaD: 'cimitarra', pose: 'arma', cicatriz: 1, brinco: 1, botaCor: [40, 30, 24], calca: [60, 50, 40], atm: ATM([70, 90, 104], 'ondas', { halo: [150, 120, 150], haloCor: [220, 236, 240] }) }),
    n_enforcada: () => ({ chefe: 1, tam: 'gr', plano: 'especial', desenho: enforcada, atm: ATM([90, 110, 70], 'folhas', { halo: [160, 120, 150], haloCor: [240, 230, 200] }) }),
    n_pelotao: () => ({ chefe: 1, tam: 'gr', alt: 292, larg: 1.75, barriga: 0.8, roupa: 'trapos', roupaCor: [80, 74, 66], cabeca: 'podre', pele: { cor: [150, 132, 110], tom: 0.5, tex: 'podre' }, costuras: 1, bracosExtra: 3, cabecasExtra: 2, olhos: { tipo: 'brilho', cor: [255, 210, 120] }, pose: 'zumbi', marcaPeito: 1, metalCor: [96, 98, 106], atm: ATM([110, 90, 70], 'espadas', { halo: [150, 120, 150], haloCor: [240, 200, 150] }) }),
    n_comensal: () => ({ chefe: 1, tam: 'gr', alt: 292, larg: 1.7, barriga: 1, roupa: 'trapos', roupaCor: [120, 126, 130], cabeca: 'podre', pele: { cor: [196, 208, 216], tom: 0.7, tex: 'gelo' }, bracosExtra: 4, cabecasExtra: 3, rostosCorpo: 1, geada: 1, olhos: { tipo: 'brilho', cor: [170, 220, 255] }, pose: 'abertos', bocaAberta: 1, atm: ATM([110, 140, 176], 'neve', { halo: [160, 120, 150], haloCor: [230, 240, 255] }) }),
    s_velho_recife: () => ({ chefe: 1, tam: 'ga', plano: 'especial', desenho: velhoRecife, atm: ATM([70, 100, 110], 'ondas', { halo: [160, 120, 150], haloCor: [240, 240, 230] }) }),
    n_rei_sal: () => ({ chefe: 1, tam: 'me', alt: 280, fem: 1, magro: 0.5, roupa: 'vestido', roupaCor: [196, 190, 172], roupaTom: 0.7, roupaTex: 'sal', roda: 1.4, cabeca: 'sal', pele: { cor: [222, 216, 204], tom: 0.8, tex: 'sal' }, coroa: 'ouro', olhos: { tipo: 'brilho', cor: [255, 220, 140] }, pose: 'abertos', garras: 'longas', areia: 1, atm: ATM([170, 150, 110], 'cinzas', { halo: [160, 140, 150], haloCor: [255, 240, 210] }) })
  };
  /* --- desenhos especiais --- */
  function vorragh(ctx, P, r) {
    const ch = CHAO, cx = 165, O = { cor: [176, 150, 112], tom: 0.5, tex: 'podre', hach: 0.7 }, Ol = Object.assign({}, O, { tom: 0.38, sombra: 1.3 });
    sombraChao(ctx, cx, 270);
    const ab = QUADRO === 'piscar' ? 0.85 : 1;
    for (const s of [1, -1]) TT(ctx, [[cx + s * 50, ch - 90, 26], [cx + s * 62, ch - 40, 20], [cx + s * 58, ch - 6, 16]], s > 0 ? Ol : O);
    for (const s of [1, -1]) { const o = s > 0 ? Ol : O; TT(ctx, [[cx + s * 86, ch - 196, 14], [cx + s * 128, ch - 140, 10], [cx + s * 136, ch - 70, 8], [cx + s * 120, ch - 20, 6]], o); for (let k = -1; k <= 2; k++) T(ctx, [[cx + s * 120 - 4, ch - 22], [cx + s * 120 - 18 + k * 8, ch + 6, 1], [cx + s * 120 + 4, ch - 18]], { cor: [214, 204, 176], tom: 0.75, hach: 0.2 }, 0.4); }
    const corpo = TE(ctx, cx, ch - 158, 108, 124, 0, O);
    ctx.save(); ctx.clip(corpo.p);
    for (let i = 0; i < 6; i++) pena(ctx, [[cx - 100, ch - 230 + i * 30], [cx + 100, ch - 220 + i * 30 + r.f(-8, 8)]], 1, 0.4);
    ctx.restore();
    /* a boca: atravessa o corpo de cima a baixo */
    const boca = [[cx - 14, ch - 268], [cx + 26 * ab, ch - 220], [cx + 40 * ab, ch - 150], [cx + 24 * ab, ch - 84], [cx - 6, ch - 56], [cx - 30 * ab, ch - 90], [cx - 40 * ab, ch - 160], [cx - 30 * ab, ch - 226]];
    T(ctx, boca.map(([x, y]) => [cx + (x - cx) * 1.35, y]), { cor: [130, 50, 46], tom: 0.35, hach: 0.5 }, 0.8);
    T(ctx, boca, { cor: [20, 6, 6], tom: 0.03, hach: 0, realce: 0 }, 0.8);
    for (let i = 0; i < 14; i++) { const u2 = (i + 0.5) / 14, y = lerp(ch - 260, ch - 62, u2), w = Math.sin(u2 * PI) * 38 * ab + 6; for (const s of [-1, 1]) T(ctx, [[cx + s * w * 1.05, y - 5], [cx + s * w * 0.55, y, 1], [cx + s * w * 1.05, y + 5]], { cor: [236, 226, 196], tom: 0.86, hach: 0.1, cont: 0.6 }, 0.2); }
    for (let i = 0; i < 6; i++) pena(ctx, [[cx + r.f(-20, 20), ch - 70], [cx + r.f(-24, 24), ch - r.f(20, 50)]], 1.4, 0.6, [200, 190, 160]);
    for (const s of [-1, 1]) olhoP(ctx, cx + s * 34 + 40, ch - 250, 3, 'brilho', [255, 230, 120]);
    for (let i = 0; i < 6; i++) { const x = r.f(40, 280), y = ch - r.f(0, 10); TE(ctx, x, y, 12, 6, 0, { cor: [200, 186, 150], tom: 0.7, hach: 0.4, tex: 'podre' }); TE(ctx, x - 10, y - 1, 3, 3, 0, { cor: [40, 10, 8], tom: 0.1, hach: 0 }); }
  }
  function meninoCinzento(ctx, P, r) {
    const ch = CHAO, cx = 150, O = { cor: [150, 150, 152], tom: 0.55, hach: 0.6 };
    /* a sombra enorme na parede, que não é do tamanho dele */
    ctx.save(); ctx.globalAlpha = 0.85;
    T(ctx, [[cx + 10, ch - 2], [cx + 60, ch - 120], [cx + 70, ch - 230], [cx + 92, ch - 262], [cx + 118, ch - 240], [cx + 118, ch - 200], [cx + 140, ch - 160], [cx + 160, ch - 60], [cx + 140, ch]], { cor: [26, 24, 28], tom: 0.03, hach: 0, realce: 0, cont: 0, mancha: 0 }, 0.8);
    ctx.restore();
    for (const s of [-1, 1]) olhoP(ctx, cx + 100 + s * 7, ch - 230, 2.4, 'brilho', [220, 220, 230]);
    sombraChao(ctx, cx, 120);
    /* sentado, abraçando os joelhos */
    T(ctx, [[cx - 40, ch - 4], [cx - 44, ch - 40], [cx - 30, ch - 70], [cx + 10, ch - 74], [cx + 30, ch - 50], [cx + 34, ch - 4]], Object.assign({}, O, { cor: [110, 110, 114], tom: 0.42 }), 0.8);
    T(ctx, [[cx - 6, ch - 120], [cx + 26, ch - 116], [cx + 38, ch - 60], [cx + 30, ch - 10], [cx - 4, ch - 8], [cx - 16, ch - 60]], O, 0.8);
    for (const s of [-1, 1]) TT(ctx, [[cx + 8 + s * 6, ch - 110, 7], [cx - 30, ch - 86 + s * 4, 6], [cx - 40, ch - 60 + s * 6, 5]], Object.assign({}, O, { tom: s > 0 ? 0.45 : 0.58 }));
    TE(ctx, cx - 40, ch - 58, 7, 6, 0, O);
    TE(ctx, cx - 2, ch - 140, 22, 25, -0.2, Object.assign({}, O, { tom: 0.6 }));
    T(ctx, [[cx - 24, ch - 148], [cx - 14, ch - 166], [cx + 10, ch - 168], [cx + 24, ch - 150], [cx + 14, ch - 158], [cx - 10, ch - 160]], { cor: [90, 90, 94], tom: 0.3, tex: 'pelo', dir: 1.7 }, 0.8);
    if (QUADRO === 'piscar') pena(ctx, [[cx - 16, ch - 138], [cx - 8, ch - 137]], 1.4, 0.9);
    else olhoP(ctx, cx - 12, ch - 138, 2.2, 'humano');
    pena(ctx, [[cx - 14, ch - 124], [cx - 6, ch - 125]], 1, 0.8);
    traco(ctx, [[cx - 14, ch - 134], [cx - 16, ch - 120]], 0.8, [210, 220, 230], 0.5);
  }
  function ondessa(ctx, P, r) {
    const ch = CHAO, cx = 150, ag = { cor: [64, 100, 110], tom: 0.44, hach: 0.7 };
    const pis = QUADRO === 'piscar' ? 5 : 0;
    /* a grande vaga atrás dela, com a crista que se enrola */
    const vaga = [[24, ch], [30, ch - 120], [60, ch - 200], [110, ch - 250], [180, ch - 272], [246, ch - 262], [288, ch - 222], [294, ch - 182], [272, ch - 160 + pis], [250, ch - 176 + pis], [258, ch - 204], [236, ch - 224], [200, ch - 222], [170, ch - 196], [206, ch - 150], [250, ch - 110], [296, ch - 70], [298, ch]];
    tinta(ctx, forma(vaga, 0.75), Object.assign({}, ag, { tom: 0.36, sombra: 1.2 }));
    for (let i = 0; i < 9; i++) { const u2 = i / 8; pena(ctx, [[lerp(40, 230, u2), ch - lerp(40, 236, u2) + 30], [lerp(70, 250, u2), ch - lerp(100, 252, u2)], [lerp(120, 270, u2), ch - lerp(150, 236, u2)]], 0.8, 0.4); }
    for (let i = 0; i < 26; i++) { const a = PI * (1.05 + i / 25 * 0.95), x = 254 + Math.cos(a) * 34, y = ch - 196 + Math.sin(a) * 30; suave(ctx, x + r.f(-4, 4), y + r.f(-3, 3) + pis * 0.4, r.f(1.5, 4), r.f(1.2, 3), 0, [236, 244, 240], r.f(0.5, 0.9)); }
    /* o cabelo de alga cai por trás dos ombros até a água */
    for (let i = 0; i < 16; i++) { const u2 = i / 15, x0 = cx - 20 + u2 * 36, xa = cx - 46 + u2 * 92; pena(ctx, [[x0, 102], [lerp(x0, xa, 0.5) + Math.sin(i) * 5, 160], [xa + Math.sin(i * 1.7) * 6, 232]], 2.4, 0.75, [36, 64, 44]); }
    const t = { alt: 240, cx: cx, chao: ch - 82, pele: { cor: [176, 196, 198], tom: 0.62 }, roupa: 'nada', cabelo: { cor: [40, 70, 50], estilo: 'longo', tom: 0.25 }, fem: 1, pose: 'abertos', olhos: { tipo: 'brilho', cor: [190, 240, 240] } };
    figuraTorso(ctx, t, r);
    for (let i = 0; i < 6; i++) pena(ctx, [[cx - 24 + i * 9, 138], [cx - 30 + i * 11 + r.f(-4, 4), 196], [cx - 34 + i * 13, 230]], 1.6, 0.7, [36, 64, 44]);
    /* a água na cintura, que é o corpo dela */
    const onda = [[26, ch], [34, ch - 54], [74, ch - 76], [cx - 40, ch - 90], [cx, ch - 80], [cx + 46, ch - 96], [cx + 96, ch - 86], [cx + 130, ch - 70], [296, ch - 40], [298, ch]];
    tinta(ctx, forma(onda, 0.7), ag);
    for (let k = 0; k < 4; k++) { const pts = []; for (let i = 0; i <= 10; i++) pts.push([36 + i * 26, ch - 72 + k * 18 + Math.sin(i * 1.2 + k) * 4 - (i > 3 && i < 8 ? 10 - k * 2 : 0)]); guache(ctx, pts, 1, 0.45 - k * 0.08); }
    /* mãos de afogados saindo da água, na frente */
    for (let i = 0; i < 5; i++) { const x = 44 + i * 58 + r.f(-8, 8), y = ch - 8; const o = { cor: [170, 190, 188], tom: 0.6, hach: 0.5 }; TT(ctx, [[x, y + 8, 5], [x + r.f(-6, 6), y - 34 - pis, 4], [x + r.f(-8, 8), y - 50 - pis, 3.4]], o); const m = [x + r.f(-8, 8), y - 52 - pis]; TE(ctx, m[0], m[1], 5, 4, 0, o); for (let k = -1; k <= 2; k++) pena(ctx, [[m[0] + k * 2, m[1] - 2], [m[0] + k * 5, m[1] - 13]], 1.5, 0.8); suave(ctx, x, y - 2, 10, 3, 0, [236, 244, 240], 0.5); }
  }
  function semNome(ctx, P, r) {
    /* um vazio com forma de gente: o papel apagado, o contorno se desfazendo em fragmentos */
    const ch = CHAO, cx = 160;
    /* cabeça, ombros caídos e um manto longo que se abre embaixo, como alguém de pé esperando */
    const pts = [[cx - 12, 92], [cx + 14, 92], [cx + 22, 100], [cx + 62, 114], [cx + 76, 140], [cx + 80, 200], [cx + 70, 236], [cx + 64, 180], [cx + 60, 240], [cx + 84, ch], [cx - 2, ch + 2], [cx - 86, ch], [cx - 62, 240], [cx - 66, 180], [cx - 72, 236], [cx - 82, 200], [cx - 78, 140], [cx - 64, 114], [cx - 22, 100]];
    const cab = elip(cx, 66, 23, 29, 0.05);
    const f = forma(pts, 0.6);
    const zona = new Path2D(); zona.addPath(f.p); zona.addPath(cab.p);
    ctx.save(); ctx.clip(zona);
    ctx.fillStyle = rgba(mix(PAPEL_C, OSSO, 0.55)); ctx.fillRect(0, 0, W, H);
    cobrir(ctx, 'fibras', 'multiply', 0.3, 11, 7, S);
    /* rastros de borracha: o desenho foi esfregado até sumir */
    for (let i = 0; i < 14; i++) { const y = r.f(50, ch), x = cx + r.f(-70, 70); traco(ctx, [[x - 30, y], [x + 30, y + r.f(-12, 12)]], r.f(4, 9), PAPEL_C, 0.12); }
    for (let i = 0; i < 5; i++) pena(ctx, [[cx + r.f(-60, 60), r.f(110, 280)], [cx + r.f(-60, 60), r.f(110, 280)]], 0.6, 0.18);
    ctx.restore();
    ctx.save(); ctx.setLineDash([3, 5]); ctx.strokeStyle = rgba(TINTA, 0.6); ctx.lineWidth = 1; ctx.stroke(f.p); ctx.stroke(cab.p); ctx.setLineDash([]); ctx.restore();
    for (let i = 0; i < 40; i++) { const k = r.i(0, pts.length - 1), p = pts[k], d = r.f(6, 40); const a = r.f(0, TAU), x = p[0] + Math.cos(a) * d, y = p[1] + Math.sin(a) * d; T(ctx, [[x, y], [x + r.f(2, 6), y + r.f(-2, 2)], [x + r.f(0, 4), y + r.f(2, 6)]], { cor: [200, 186, 160], tom: 0.75, hach: 0, cont: 0.6, alfa: r.f(0.5, 1) }, 0.1); }
    const brilha = QUADRO === 'piscar';
    olhoP(ctx, cx - 6, 60, 2.6, 'vazio'); olhoP(ctx, cx + 8, 60, 2.4, 'vazio');
    if (brilha) { olhoP(ctx, cx - 6, 60, 1.6, 'brilho', [255, 255, 255]); olhoP(ctx, cx + 8, 60, 1.4, 'brilho', [255, 255, 255]); }
  }
  function sylwen(ctx, P, r) {
    const ch = CHAO, cx = 160, O = { cor: [100, 80, 54], tom: 0.4, tex: 'casca', hach: 0.7 };
    sombraChao(ctx, cx, 280);
    for (let i = 0; i < 8; i++) { const s = i < 4 ? -1 : 1, k = i % 4; TT(ctx, [[cx + s * 20, ch - 60, 14], [cx + s * (40 + k * 22), ch - 22, 8], [cx + s * (66 + k * 30), ch - 2, 2]], Object.assign({}, O, { tom: 0.34 })); }
    T(ctx, [[cx - 56, ch - 6], [cx - 36, ch - 70], [cx - 40, ch - 140], [cx - 26, ch - 168], [cx + 30, ch - 168], [cx + 44, ch - 140], [cx + 40, ch - 70], [cx + 60, ch - 6]], O, 0.8);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) { const x0 = cx + r.f(-30, 30); traco(ctx, [[x0, ch - 10], [x0 + r.f(-10, 10), ch - 80], [x0 + r.f(-14, 14), ch - 160]], 1.4, [220, 200, 80], QUADRO === 'piscar' ? 0.55 : 0.4); } ctx.restore();
    const ramo = (x, y, ang, len, w, n) => { const x1 = x + Math.cos(ang) * len, y1 = y + Math.sin(ang) * len; TT(ctx, [[x, y, w], [x1, y1, Math.max(0.8, w * 0.5)]], O); if (n > 0) { ramo(x1, y1, ang - 0.45, len * 0.7, w * 0.6, n - 1); ramo(x1, y1, ang + 0.4, len * 0.65, w * 0.55, n - 1); } else for (let k = 0; k < 2; k++) TE(ctx, x1 + r.f(-8, 8), y1 + r.f(-6, 6), r.f(10, 16), r.f(7, 11), r(), { cor: [90, 120, 60], tom: 0.42, tex: 'pena', dir: 1.5, hach: 0.5 }); };
    ramo(cx - 20, 80, -PI / 2 - 0.6, 50, 7, 2); ramo(cx + 16, 80, -PI / 2 + 0.6, 50, 7, 2); ramo(cx - 2, 70, -PI / 2, 40, 6, 2);
    const t = { alt: 236, cx: cx - 2, chao: ch - 150, pele: { cor: [226, 210, 180], tom: 0.72 }, roupa: 'nada', cabelo: { cor: [226, 216, 170], estilo: 'longo', tom: 0.7 }, fem: 1, orelhasPontudas: 1, pose: 'abertos', coroa: 'galhos', olhos: { tipo: 'brilho', cor: [220, 240, 140] } };
    figuraTorso(ctx, t, r);
    for (let i = 0; i < 16; i++) { const x = cx + r.f(-110, 110), y = r.f(40, ch - 100); for (let k = 0; k < 5; k++) TE(ctx, x + Math.cos(k * 1.26) * 3, y + Math.sin(k * 1.26) * 3, 2.4, 1.6, k * 1.26, { cor: r.pick([[230, 214, 160], [220, 200, 200]]), tom: 0.84, hach: 0, cont: 0.4 }); }
  }
  function enforcada(ctx, P, r) {
    const ch = CHAO, O = { cor: [90, 70, 48], tom: 0.36, tex: 'casca', hach: 0.7 };
    sombraChao(ctx, 160, 260);
    T(ctx, [[220, ch - 4], [236, ch - 120], [234, 70], [250, 40], [276, 46], [266, 120], [270, ch - 4]], O, 0.8);
    TT(ctx, [[250, 70, 14], [180, 52, 10], [110, 58, 7], [70, 74, 4]], O);
    for (let i = 0; i < 8; i++) TT(ctx, [[lerp(250, 90, i / 7), lerp(66, 64, i / 7), 3], [lerp(250, 90, i / 7) + r.f(-20, 20), r.f(20, 40), 1]], O);
    traco(ctx, [[140, 58], [142, 96]], 2.2, [150, 130, 90], 0.95);
    const t = { alt: 200, cx: 142, chao: 300, fem: 1, roupa: 'vestido', roupaCor: [110, 120, 90], roda: 1.1, rasgado: 1, pele: { cor: [150, 160, 120], tom: 0.55, tex: 'casca' }, cabelo: { cor: [70, 90, 50], estilo: 'longo' }, cabecaTorta: 1, pose: 'pendente', passo: 0, flores: 1, olhos: { tipo: 'brilho', cor: [220, 240, 150] }, pes: 'descalco', cabeloFolhas: 1 };
    t._xr = r.sub('x');
    figura(ctx, t, r);
    for (let i = 0; i < 8; i++) { const x0 = 142 + r.f(-30, 30); pena(ctx, [[x0, r.f(120, 240)], [x0 + r.f(-20, 20), ch - 30], [x0 + r.f(-30, 30), ch]], 1.6, 0.8, [60, 80, 40]); }
  }
  function velhoRecife(ctx, P, r) {
    const ch = CHAO, cx = 160, O = { cor: [214, 196, 180], tom: 0.7, tex: 'coral', hach: 0.6 };
    for (let i = 0; i < 6; i++) pena(ctx, [[24, ch - i * 12], [296, ch - i * 12 + r.f(-3, 3)]], 0.7, 0.25);
    const rosto = [[40, ch], [36, 200], [60, 90], [120, 40], [200, 40], [262, 90], [286, 200], [282, ch]];
    tinta(ctx, forma(rosto, 0.7), O);
    for (let i = 0; i < 30; i++) { const x = r.f(50, 270), y = r.f(50, ch - 10); TT(ctx, [[x, y, 3], [x + r.f(-10, 10), y - r.f(8, 18), 1.6], [x + r.f(-14, 14), y - r.f(16, 30), 0.5]], { cor: r.pick([[220, 140, 120], [230, 214, 200]]), tom: 0.68, hach: 0.3, cont: 0.6 }); }
    for (const s of [-1, 1]) { T(ctx, [[cx + s * 30 - 30, 150], [cx + s * 30 - 26, 116], [cx + s * 30 + 26, 112], [cx + s * 30 + 34, 146], [cx + s * 30, 160]], { cor: [60, 46, 40], tom: 0.15, hach: 0.5 }, 0.8); const ab = QUADRO === 'piscar' ? 0.6 : 1; TE(ctx, cx + s * 30, 134, 20, 15 * ab, 0, { cor: [236, 232, 222], tom: 0.9, hach: 0.2 }); guache(ctx, [[cx + s * 30 - 10, 128], [cx + s * 30 - 4, 124]], 3, 0.9); }
    T(ctx, [[cx - 12, 160], [cx + 8, 160], [cx + 14, 210], [cx - 16, 212]], Object.assign({}, O, { tom: 0.6 }), 0.7);
    T(ctx, [[cx - 70, 240], [cx, 228], [cx + 70, 240], [cx + 40, 262], [cx - 40, 262]], { cor: [30, 16, 14], tom: 0.05, hach: 0, realce: 0 }, 0.7);
    for (let i = 0; i < 9; i++) { const x = cx - 60 + i * 15; T(ctx, [[x - 4, 238], [x, 252, 1], [x + 4, 238]], { cor: [236, 230, 216], tom: 0.88, hach: 0, cont: 0.5 }, 0.2); }
  }
  /* ===================================================================== */
  /* Triságio, o Dragão dos Mil Olhos: três cabeças, seis asas de penas     */
  /* serrilhadas, olhos abertos por toda parte, caudas em gavinhas, contra  */
  /* um céu em brasa. Fase 2 (opc.fase = 2, ou ids trisagio_ferido /        */
  /* tri_ferido): a cabeça da direita tomba no chão, de olhos fechados.     */
  /* ===================================================================== */
  const OURO_T = [204, 158, 70], BRONZE_T = [156, 104, 54];
  /* olho amendoado: íris de ouro, pupila em fenda, prega da pálpebra; fechado, vira um arco com cílios */
  function olhoMil(ctx, x, y, s, ang, aberto) {
    const ca = Math.cos(ang), sa = Math.sin(ang), Q = (u, v) => [x + ca * u - sa * v, y + sa * u + ca * v];
    ctx.save(); ctx.lineCap = 'round';
    if (!aberto) {
      ctx.strokeStyle = rgba(TINTA, 0.9); ctx.lineWidth = Math.max(0.7, s * 0.3);
      ctx.beginPath(); ctx.moveTo(...Q(-s, 0)); ctx.quadraticCurveTo(...Q(0, s * 0.55), ...Q(s, 0)); ctx.stroke();
      ctx.lineWidth = Math.max(0.45, s * 0.14);
      for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(...Q(k * s * 0.45, s * 0.3)); ctx.lineTo(...Q(k * s * 0.6, s * 0.66)); ctx.stroke(); }
      ctx.restore(); return;
    }
    if (s * S < 1.1) { ctx.fillStyle = rgba([240, 200, 110], 0.95); ctx.beginPath(); ctx.ellipse(x, y, s * 0.9, s * 0.5, ang, 0, TAU); ctx.fill(); ctx.fillStyle = rgba(TINTA, 0.95); ctx.fillRect(x - s * 0.12, y - s * 0.4, s * 0.24, s * 0.8); ctx.restore(); return; }
    const lid = new Path2D(); lid.moveTo(...Q(-s, 0)); lid.quadraticCurveTo(...Q(0, -s * 0.95), ...Q(s, 0)); lid.quadraticCurveTo(...Q(0, s * 0.8), ...Q(-s, 0)); lid.closePath();
    ctx.fillStyle = rgba([238, 228, 200], 0.96); ctx.fill(lid);
    /* íris um pouco menor que a abertura; a borda grossa da pálpebra esconde o que sobra (sem recorte, mais rápido) */
    ctx.fillStyle = rgba([216, 162, 54]); ctx.beginPath(); ctx.arc(x, y, s * 0.46, 0, TAU); ctx.fill();
    ctx.strokeStyle = rgba([110, 58, 18], 0.9); ctx.lineWidth = Math.max(0.4, s * 0.1); ctx.stroke();
    ctx.fillStyle = rgba(TINTA, 0.96); ctx.beginPath(); ctx.ellipse(x, y, s * 0.12, s * 0.4, ang, 0, TAU); ctx.fill();
    ctx.strokeStyle = rgba([60, 30, 10], 0.4); ctx.lineWidth = Math.max(0.5, s * 0.24); ctx.beginPath(); ctx.moveTo(...Q(-s * 0.75, -s * 0.12)); ctx.quadraticCurveTo(...Q(0, -s * 0.72), ...Q(s * 0.75, -s * 0.12)); ctx.stroke();
    ctx.strokeStyle = rgba(TINTA, 0.92); ctx.lineWidth = Math.max(0.6, s * 0.24); ctx.stroke(lid);
    ctx.lineWidth = Math.max(0.4, s * 0.11); ctx.beginPath(); ctx.moveTo(...Q(-s * 0.8, -s * 0.55)); ctx.quadraticCurveTo(...Q(0, -s * 1.2), ...Q(s * 0.85, -s * 0.5)); ctx.stroke();
    ctx.fillStyle = rgba([255, 255, 245], 0.95); ctx.beginPath(); ctx.arc(x - s * 0.2, y - s * 0.22, Math.max(0.4, s * 0.14), 0, TAU); ctx.fill();
    ctx.restore();
  }
  /* pena-lâmina da asa: borda de ataque lisa, borda de fuga em dentes de serra */
  function plumaTri(ctx, b, ang, len, w, o, curva = 0) {
    const ca = Math.cos(ang), sa = Math.sin(ang), Q = (u, v) => { v += curva * len * 0.16 * (u / len) * (u / len); return [b[0] + ca * u - sa * v, b[1] + sa * u + ca * v]; };
    const pts = [Q(0, -w * 0.4), Q(len * 0.35, -w * 0.92), Q(len * 0.76, -w * 0.7), [...Q(len, 0), 1]];
    for (let k = 1; k <= 4; k++) { const u = 1 - k * 0.2, h = Math.sin(u * PI * 0.85 + 0.25); pts.push([...Q(len * (u + 0.1), w * 0.85 * h), 1]); pts.push([...Q(len * u, w * 0.55 * h), 1]); }
    pts.push(Q(0, w * 0.4));
    T(ctx, pts, o, 0.6);
    pena(ctx, [Q(0, 0), Q(len * 0.5, -w * 0.05), Q(len * 0.94, 0)], 0.8, 0.6);
    for (let k = 1; k < 5; k++) pena(ctx, [Q(len * k * 0.18, -w * 0.05), Q(len * k * 0.18 + w * 0.7, -w * 0.7)], 0.5, 0.35);
  }
  /* gavinha espiralada: começa na ponta dada e se enrola para dentro, afinando */
  function espiral(ctx, tip, a0, dir, R, w, o, voltas = 1.8) {
    const c0 = [tip[0] - Math.cos(a0) * R, tip[1] - Math.sin(a0) * R], js = [];
    for (let i = 0; i <= 22; i++) { const t = i / 22, a = a0 + dir * t * voltas * TAU, rr = R * (1 - t * 0.82); js.push([c0[0] + Math.cos(a) * rr, c0[1] + Math.sin(a) * rr, Math.max(0.35, w * (1 - t * 0.88))]); }
    TT(ctx, js, o, 0.9);
  }
  /* pescoço com placas de ventre e uma fileira de olhos dos dois lados */
  function pescocoTri(ctx, js, O, k0, fechados) {
    TT(ctx, js, O, 0.8);
    const am = t => { const n = js.length - 1, x = t * n, i = Math.min(n - 1, Math.floor(x)), f = x - i, a = js[i], b = js[i + 1]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
    for (let i = 0; i < (TAMA === 'g' ? 12 : 7); i++) { const [x, y, w, ang] = am(0.05 + i / (TAMA === 'g' ? 12 : 7) * 0.9), nx = -Math.sin(ang), ny = Math.cos(ang); pena(ctx, [[x - nx * w * 0.85, y - ny * w * 0.85], [x + Math.cos(ang) * 2.5, y + Math.sin(ang) * 2.5], [x + nx * w * 0.85, y + ny * w * 0.85]], 0.6, 0.3); }
    const n = TAMA === 'p' ? 7 : 12;
    for (let i = 0; i < n; i++) {
      const [x, y, w, ang] = am(0.06 + i / n * 0.88), lado = i % 2 ? 0.44 : -0.4, nx = -Math.sin(ang), ny = Math.cos(ang);
      let ea = ang + PI / 2; while (ea > PI / 2) ea -= PI; while (ea < -PI / 2) ea += PI;
      olhoMil(ctx, x + nx * w * lado, y + ny * w * lado, Math.max(1.5, w * 0.27), ea * 0.45, !fechados && !(QUADRO === 'piscar' && (i + k0) % 3 === 1));
    }
  }
  /* cabeça de dragão de perfil; f = -1 olha para a esquerda, 1 para a direita; (x, y) é o centro do crânio */
  function cabecaTri(ctx, x, y, f, esc, fechada, k0) {
    const Q = (u, v) => [x + f * u * esc, y + v * esc], Qc = (u, v) => [...Q(u, v), 1];
    const O = { cor: OURO_T, tom: 0.58, tex: 'escama', escala: 2.2, hach: 0.55 }, Os = Object.assign({}, O, { tom: 0.42, sombra: 1.2 }), osso = { cor: [228, 216, 184], hach: 0.4 };
    TT(ctx, [[...Q(-6, -14), 4.2 * esc], [...Q(-26, -30), 2.8 * esc], [...Q(-44, -32), 1.4 * esc], [...Q(-54, -24), 0.3 * esc]], Object.assign({ tom: 0.6 }, osso));
    TT(ctx, [[...Q(4, -16), 3.4 * esc], [...Q(-8, -36), 2.4 * esc], [...Q(-24, -48), 1.1 * esc], [...Q(-36, -46), 0.3 * esc]], Object.assign({ tom: 0.74 }, osso));
    const ab = fechada ? 0 : QUADRO === 'piscar' ? 3.5 : 6;
    T(ctx, [Q(-12, 6), Q(4, 12 + ab), Q(24, 12 + ab * 0.8), Qc(42, 8 + ab * 0.5), Q(36, 5), Q(10, 6)], Os, 0.7);
    if (ab) T(ctx, [Q(8, 7), Q(40, 6), Q(30, 8 + ab * 0.6), Q(10, 9 + ab * 0.7)], { cor: [80, 20, 14], tom: 0.15, hach: 0, realce: 0, cont: 0 }, 0.6);
    T(ctx, [Q(-18, -2), Q(-14, -14), Q(0, -19), Q(18, -14), Q(34, -8), Qc(46, -2), Q(46, 4), Q(30, 6), Q(8, 8), Q(-10, 8)], O, 0.75);
    for (let i = 0; i < 5; i++) T(ctx, [Q(-15 + i * 6, -13 - i * 0.6), Qc(-24 + i * 5, -26 - (i % 2) * 6), Q(-10 + i * 6, -16)], { cor: BRONZE_T, tom: 0.4, hach: 0.4, cont: 0.7 }, 0.3);
    if (!fechada) for (let i = 0; i < 5; i++) { const u = 12 + i * 6; T(ctx, [Q(u, 6), Qc(u + 1.5, 10.5), Q(u + 3, 6)], { cor: [240, 232, 210], tom: 0.88, hach: 0, cont: 0.4 }, 0.2); }
    pena(ctx, [Q(46, 3), Q(28, 6), Q(6, 7)], 1.1, 0.9);
    TE(ctx, ...Q(40, -3), 1.6 * esc, 1.1 * esc, 0, { cor: [20, 12, 8], tom: 0.05, hach: 0, cont: 0 });
    espiral(ctx, Q(6, 12 + ab), PI * 0.5, f > 0 ? 1 : -1, 6 * esc, 1.3 * esc, { cor: OURO_T, tom: 0.5, hach: 0.3 }, 1.4);
    pena(ctx, [Q(0, -12), Q(12, -15), Q(22, -11)], 1.2, 0.8);
    [[10, -8, 4], [20, -10, 2.4], [2, -13, 2.6], [-8, -8, 2.6], [27, -3, 1.8], [-3, 1, 2.2], [14, -16, 1.9]].forEach(([u, v, s], i) => { const p = Q(u, v); olhoMil(ctx, p[0], p[1], s * esc, 0, !fechada && !(QUADRO === 'piscar' && (i + k0) % 3 === 1)); });
  }
  function trisagio(ctx, P, r) {
    const fase = P.fase || FASE, caida = fase >= 2, ch = CHAO, cx = 160;
    const O = { cor: OURO_T, tom: 0.55, tex: 'escama', escala: 3, hach: 0.6 }, Os = Object.assign({}, O, { tom: 0.4, sombra: 1.25 });
    ctx.save(); ctx.beginPath(); ctx.rect(17, 17, W - 34, 326); ctx.clip();
    sombraChao(ctx, cx, 290);
    /* seis asas, de trás para a frente: o par de cima, o de baixo e o do meio */
    const asa = (s, k) => {
      const R = [cx + s * 22, 190 + k * 8], base = [-1.08, -0.22, 0.5][k], A = a => (s > 0 ? a : PI - a);
      const armAng = A(base), fan0 = A(base + 0.95), L = [150, 128, 104][k] * (caida && s > 0 && k === 2 ? 0.82 : 1);
      const E = [R[0] + Math.cos(armAng) * L * 0.42, R[1] + Math.sin(armAng) * L * 0.42], Wr = [E[0] + Math.cos(armAng) * L * 0.3, E[1] + Math.sin(armAng) * L * 0.3];
      const oP = { cor: k === 1 ? OURO_T : BRONZE_T, tom: [0.44, 0.54, 0.36][k], hach: 0.5 };
      const rr = Rng(hash('asa' + s + k));
      /* em tamanho pequeno as penas somem umas nas outras: menos penas, mesmo desenho */
      const nF = TAMA === 'g' ? 11 : 8, nC = TAMA === 'g' ? 6 : 3;
      for (let i = nF; i >= 0; i--) {
        const u = i / nF, b = [lerp(R[0], Wr[0], 0.12 + u * 0.88), lerp(R[1], Wr[1], 0.12 + u * 0.88)], ang = lerp(fan0, armAng, u) + rr.f(-0.05, 0.05), len = L * (0.48 + 0.56 * u) * rr.f(0.92, 1.05);
        plumaTri(ctx, b, ang, len, 6 + u * 3.2, Object.assign({}, oP, { tom: oP.tom + (i % 2 ? 0.05 : -0.03), leve: 1 }), s * (0.5 - u * 0.4));
        if (i % 3 === 1) { const p = [b[0] + Math.cos(ang) * len * 0.66, b[1] + Math.sin(ang) * len * 0.66]; olhoMil(ctx, p[0], p[1], 2.5, 0, !(QUADRO === 'piscar' && (i + k + (s > 0 ? 1 : 0)) % 2 === 0)); }
      }
      for (let i = nC; i >= 0; i--) { const u = i / nC, b = [lerp(R[0], Wr[0], 0.05 + u * 0.95), lerp(R[1], Wr[1], 0.05 + u * 0.95)], ang = lerp(fan0, armAng, u) + 0.1 * s; plumaTri(ctx, b, ang, L * (0.2 + 0.12 * u), 6, Object.assign({}, oP, { cor: OURO_T, tom: oP.tom + 0.1, leve: 1 }), s * 0.3); }
      TT(ctx, [[...R, 7], [...E, 5], [...Wr, 3.5]], Object.assign({}, oP, { tom: oP.tom + 0.1, tex: 'escama', escala: 2 }));
      T(ctx, [[Wr[0], Wr[1] - 2], [Wr[0] + Math.cos(armAng) * 11, Wr[1] + Math.sin(armAng) * 11, 1], [Wr[0] + 2, Wr[1] + 2]], { cor: [230, 220, 190], tom: 0.8, hach: 0, cont: 0.6 }, 0.3);
    };
    for (const k of [0, 2, 1]) for (const s of [-1, 1]) asa(s, k);
    /* caudas que terminam em gavinhas espiraladas */
    for (const s of [-1, 1]) {
      const js = [[cx + s * 40, ch - 16, 16], [cx + s * 84, ch - 6, 12], [cx + s * 114, ch - 10, 8], [cx + s * 126, ch - 30, 5], [cx + s * 122, ch - 46, 3.4]];
      TT(ctx, js, s > 0 ? Os : O, 0.8);
      for (let i = 0; i < 6; i++) { const q = [lerp(js[0][0], js[3][0], i / 6), lerp(js[0][1], js[3][1], i / 6) - lerp(14, 5, i / 6)]; T(ctx, [[q[0] - 3, q[1] + 2], [q[0] + s * 2, q[1] - 6, 1], [q[0] + 3, q[1] + 2]], { cor: BRONZE_T, tom: 0.4, hach: 0.3, cont: 0.6 }, 0.3); }
      espiral(ctx, js[4], s > 0 ? 0 : PI, s > 0 ? -1 : 1, 13, 3.2, s > 0 ? Os : O, 1.7);
      espiral(ctx, js[2], s > 0 ? -PI / 2 : -PI / 2, s > 0 ? 1 : -1, 6, 1.5, O, 1.4);
    }
    if (caida) pescocoTri(ctx, [[182, 196, 18], [224, 200, 15], [252, 230, 13], [262, 266, 11], [250, 292, 10]], Os, 1, true);
    /* ancas, tronco e ventre em placas */
    for (const s of [-1, 1]) TT(ctx, [[cx + s * 44, ch - 62, 22], [cx + s * 62, ch - 32, 15], [cx + s * 58, ch - 8, 10]], Os);
    T(ctx, [[cx - 50, ch - 4], [cx - 66, ch - 60], [cx - 60, ch - 112], [cx - 40, ch - 128], [cx, ch - 134], [cx + 40, ch - 128], [cx + 60, ch - 112], [cx + 66, ch - 60], [cx + 50, ch - 4]], O, 0.8);
    for (let i = 0; i < 8; i++) { const y = ch - 124 + i * 14, w = 24 - Math.abs(i - 3.5) * 1.6; T(ctx, [[cx - w, y], [cx, y + 2], [cx + w, y - 1], [cx + w * 0.9, y + 12], [cx, y + 14], [cx - w * 0.9, y + 12]], { cor: [214, 184, 120], tom: 0.6, hach: 0.5, cont: 0.6 }, 0.6); }
    [[-44, -96], [46, -90], [-52, -52], [52, -48], [-40, -20], [42, -18]].forEach(([dx, dy], i) => olhoMil(ctx, cx + dx, ch + dy, 3, 0, !(QUADRO === 'piscar' && i % 3 === 2)));
    for (const s of [-1, 1]) {
      TT(ctx, [[cx + s * 50, ch - 112, 14], [cx + s * 66, ch - 72, 11], [cx + s * 58, ch - 32, 9], [cx + s * 62, ch - 8, 7]], s < 0 ? O : Os);
      for (let k = -1; k <= 2; k++) T(ctx, [[cx + s * 62 - 4, ch - 10], [cx + s * 62 - 12 + k * 7, ch + 3, 1], [cx + s * 62 + 3, ch - 6]], { cor: [232, 222, 196], tom: 0.82, hach: 0.2, cont: 0.6 }, 0.3);
    }
    /* três pescoços e três cabeças; na fase 2 a da direita jaz no chão */
    const esc = 1.05;
    pescocoTri(ctx, [[140, 198, 18], [112, 174, 15], [94, 140, 13], [88, 112, 11]], Os, 0, false);
    cabecaTri(ctx, 88 - 8 * esc, 112 - 6 * esc, -1, esc, false, 1);
    if (!caida) { pescocoTri(ctx, [[180, 198, 18], [208, 174, 15], [226, 140, 13], [232, 112, 11]], Os, 1, false); cabecaTri(ctx, 232 + 8 * esc, 112 - 6 * esc, 1, esc, false, 2); }
    pescocoTri(ctx, [[160, 194, 19], [150, 158, 16], [164, 122, 14], [156, 96, 12]], O, 2, false);
    cabecaTri(ctx, 156 - 8 * 1.25, 96 - 6 * 1.25, -1, 1.25, false, 0);
    if (caida) {
      /* a cabeça da direita tombou: o pescoço desaba para fora e ela jaz no chão, olhos fechados */
      suave(ctx, 214, CHAO + 3, 40, 5, 0, [120, 24, 14], 0.7);
      cabecaTri(ctx, 250 - 8 * esc, 292 - 6 * esc, -1, esc, true, 2);
      for (let i = 0; i < 4; i++) { const x = 196 + i * 8; pena(ctx, [[x, 302], [x + 1, 308 + (i % 2) * 3]], 1.4, 0.8, [140, 30, 18]); }
    }
    ctx.restore();
  }
  /* uma cabeça sozinha (ids tri_*): close do pescoço cheio de olhos */
  function triCabeca(ctx, P, r) {
    const O = { cor: OURO_T, tom: 0.56, tex: 'escama', escala: 3.4, hach: 0.6 };
    ctx.save(); ctx.beginPath(); ctx.rect(17, 17, W - 34, 326); ctx.clip();
    for (let i = 0; i < 9; i++) plumaTri(ctx, [196, 236], -PI / 2 + (i - 4) * 0.3 + 0.5, 170 - Math.abs(i - 4) * 14, 12, { cor: BRONZE_T, tom: 0.4 + (i % 2) * 0.06, hach: 0.5 });
    pescocoTri(ctx, [[150, 344, 36], [176, 286, 30], [150, 226, 25], [166, 176, 22]], O, 0, P.caida);
    cabecaTri(ctx, 166 - 16, 176 - 12, -1, 2, P.caida, 0);
    ctx.restore();
  }
  Object.assign(UNICOS, {
    trisagio: () => ({ chefe: 1, tam: 'ga', plano: 'especial', desenho: trisagio, visao: 1, atm: ATM([206, 104, 44], 'ceu_brasa', { halo: [158, 92, 150], haloCor: [255, 216, 150] }) }),
    trisagio_ferido: () => Object.assign(UNICOS.trisagio(), { fase: 2 }),
    tri_ferido: () => Object.assign(UNICOS.trisagio(), { fase: 2 }),
    tri_cabeca: (m, r, id) => ({ chefe: 1, tam: 'gr', plano: 'especial', desenho: triCabeca, visao: 1, caida: /caid|mort|tomb|abatid|cortad|decep/.test(sem(String(id || '') + ' ' + ((m && m.n) || ''))), atm: ATM([206, 104, 44], 'ceu_brasa', { halo: [150, 110, 130], haloCor: [255, 216, 150] }) })
  });
  PLANOS.especial = (ctx, P, r) => P.desenho(ctx, P, r);
  /* --- criaturas do SRD com silhueta própria --- */
  function estirge(ctx, P, r) {
    const O = { cor: [110, 70, 58], tom: 0.4, tex: 'pelo', dir: 2.6, hach: 0.6 }, Ol = Object.assign({}, O, { tom: 0.3, sombra: 1.3 }), cx = 176, cy = 176;
    sombraChao(ctx, cx, 90, 0.5);
    const abre = QUADRO === 'piscar' ? 0.8 : 1;
    const asa = (s, o) => { const b = [cx + 4, cy - 10], pts = [b, [b[0] - 30, b[1] - 70 * abre * s], [b[0] + 30, b[1] - 104 * abre * s], [b[0] + 84, b[1] - 82 * abre * s], [b[0] + 70, b[1] - 48 * abre * s], [b[0] + 90, b[1] - 24 * s], [b[0] + 40, b[1] - 4]]; tinta(ctx, forma(pts, 0.5), Object.assign({}, o, { tex: null, tom: o.tom + 0.1, alfa: 0.88 })); for (let k = 1; k < 4; k++) pena(ctx, [b, pts[k + 1]], 1.2, 0.8); };
    asa(1, Ol);
    for (let i = 0; i < 4; i++) { const x = cx - 14 + i * 12; TT(ctx, [[x, cy + 14, 2.4], [x - 10 + i * 3, cy + 46, 1.8], [x - 4 + i * 4, cy + 70, 1]], Ol); for (let k = -1; k <= 1; k++) pena(ctx, [[x - 4 + i * 4, cy + 70], [x - 7 + i * 4 + k * 3, cy + 77]], 0.8, 0.8); }
    TE(ctx, cx + 30, cy + 6, 40, 22, 0.25, O);
    TE(ctx, cx - 16, cy - 2, 26, 21, -0.1, O);
    for (let i = 0; i < 4; i++) pena(ctx, [[cx + 10 + i * 14, cy - 12], [cx + 8 + i * 14, cy + 24]], 0.9, 0.55);
    TE(ctx, cx - 46, cy - 6, 15, 13, 0, O);
    TT(ctx, [[cx - 58, cy - 2, 3], [cx - 92, cy + 12, 1.8], [cx - 126, cy + 30, 0.6]], { cor: [60, 40, 34], tom: 0.25, hach: 0.3 });
    olhoP(ctx, cx - 50, cy - 10, 3.4, 'fera', [210, 60, 40]);
    asa(1, O); asa(-0.15, O);
  }
  function espadaVoadora(ctx, P, r) {
    sombraChao(ctx, 170, 120, 0.45);
    for (let i = 0; i < 4; i++) pena(ctx, [[60 + i * 8, 260 - i * 18], [110 + i * 8, 250 - i * 18]], 0.8, 0.35);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; suave(ctx, 170, 160, 70, 120, -0.75, [170, 190, 220], 0.12); ctx.restore();
    arma(ctx, 'espada', 104, 250, -PI / 4 - 0.12, 210, { lamina: { cor: [176, 180, 190], tom: 0.8, brilho: [210, 230, 255] } });
    const u2 = QUADRO === 'piscar' ? 0.72 : 0.38, ang = -PI / 4 - 0.12;
    brilho(ctx, 104 + Math.cos(ang) * 210 * u2, 250 + Math.sin(ang) * 210 * u2, 6, [255, 255, 255], 0.8);
  }
  function fogoFatuo(ctx, P, r) {
    const pis = QUADRO === 'piscar', x = 166, y = 170 + (pis ? -4 : 0);
    for (let i = 0; i < 9; i++) { const x0 = r.f(40, 290); TT(ctx, [[x0, CHAO + 4, 1.4], [x0 + r.f(-6, 6), CHAO - r.f(30, 70), 0.6]], { cor: [90, 90, 60], tom: 0.35, hach: 0.2 }); }
    for (let i = 0; i < 4; i++) suave(ctx, r.f(40, 280), CHAO - r.f(0, 30), r.f(40, 70), 10, 0, [200, 210, 200], 0.15);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 6; i++) suave(ctx, x + 14 + i * 9, y + 20 + i * 12, 10 - i, 12 - i, 0, [140, 200, 230], 0.12);
    suave(ctx, x, y, 80, 80, 0, [120, 180, 220], pis ? 0.3 : 0.22);
    suave(ctx, x, y, 34, 34, 0, [180, 230, 250], pis ? 0.65 : 0.5);
    suave(ctx, x, y, 14, 14, 0, [250, 255, 255], 0.95, 0.3);
    ctx.restore();
    suave(ctx, x, y + 120 + (CHAO - y - 120), 30, 6, 0, [190, 230, 240], 0.25);
  }
  function sapo(ctx, P, r) {
    const O = { cor: [92, 108, 60], tom: 0.44, tex: 'escama', escala: 2, hach: 0.6 }, Ol = Object.assign({}, O, { tom: 0.32, sombra: 1.3 }), ch = CHAO;
    sombraChao(ctx, 166, 240);
    TT(ctx, [[220, ch - 70, 26], [262, ch - 46, 18], [244, ch - 12, 12], [196, ch - 6, 9]], Ol);
    T(ctx, [[60, ch - 70], [80, ch - 120], [140, ch - 146], [210, ch - 140], [262, ch - 104], [270, ch - 54], [236, ch - 30], [150, ch - 22], [84, ch - 34]], O, 0.8);
    T(ctx, [[66, ch - 64], [110, ch - 44], [170, ch - 34], [236, ch - 40], [220, ch - 26], [150, ch - 20], [84, ch - 32]], { cor: [196, 186, 140], tom: 0.7, hach: 0.4 }, 0.8);
    for (let i = 0; i < 14; i++) TE(ctx, r.f(100, 250), r.f(ch - 132, ch - 70), r.f(3, 7), r.f(2.5, 5), 0, { cor: [60, 70, 40], tom: 0.25, hach: 0, cont: 0.4 });
    TT(ctx, [[232, ch - 76, 30], [276, ch - 56, 20], [262, ch - 10, 12]], O);
    for (let k = -1; k <= 2; k++) TT(ctx, [[262, ch - 8, 3], [240 + k * 16, ch, 2.4]], O);
    for (const x of [96, 124]) { TT(ctx, [[x, ch - 50, 8], [x - 14, ch - 4, 5]], x < 110 ? O : Ol); for (let k = -1; k <= 1; k++) TT(ctx, [[x - 14, ch - 4, 2.4], [x - 24 + k * 10, ch + 2, 1.8]], O); }
    const ab = QUADRO === 'piscar' ? 0.55 : 1;
    pena(ctx, [[62, ch - 74], [110, ch - 66], [168, ch - 72]], 1.8, 0.9);
    for (const [x, s] of [[100, 1], [140, 0.85]]) { TE(ctx, x, ch - 136, 15 * s, 13 * s, 0, O); TE(ctx, x - 1, ch - 138, 9 * s, 8 * s * ab, 0, { cor: [200, 170, 70], tom: 0.7, hach: 0, cont: 0.6 }); if (ab > 0.6) TE(ctx, x - 1, ch - 138, 2 * s, 6 * s, 0, { cor: [10, 8, 6], tom: 0.05, hach: 0, realce: 0, cont: 0 }); }
    TE(ctx, 70, ch - 100, 2, 1.5, 0, { cor: [20, 14, 10], tom: 0.05, hach: 0, cont: 0 });
  }
  function hidra(ctx, P, r) {
    const O = { cor: [80, 100, 70], tom: 0.42, tex: 'escama', escala: 3.5, hach: 0.6 }, Ol = Object.assign({}, O, { tom: 0.3, sombra: 1.3 }), ch = CHAO;
    sombraChao(ctx, 180, 260);
    TT(ctx, [[250, ch - 56, 22], [292, ch - 40, 12], [300, ch - 12, 4]], Ol);
    for (const [x, o] of [[232, Ol], [140, Ol]]) TT(ctx, [[x, ch - 60, 16], [x - 8, ch - 28, 12], [x - 14, ch - 4, 10]], o);
    TE(ctx, 196, ch - 72, 86, 50, 0, O);
    const cabecas = [[70, 96], [104, 54], [150, 36], [202, 50], [250, 84]];
    cabecas.forEach(([hx, hy], i) => {
      const o = i % 2 ? Ol : O, b = [150 + i * 20, ch - 104];
      TT(ctx, [[b[0], b[1], 17], [lerp(b[0], hx, 0.45) + (i - 2) * 10, lerp(b[1], hy, 0.5) + 10, 12], [hx + 10, hy + 12, 9]], o);
      cabecaQ(ctx, 'reptil', [hx, hy], 22, o, { bocaAberta: i % 2 === 0 || (QUADRO === 'piscar' && i === 1), olhos: { tipo: 'fera', cor: [230, 190, 60] } }, r);
    });
    for (const x of [176, 250]) { TT(ctx, [[x, ch - 56, 16], [x - 10, ch - 26, 12], [x - 16, ch - 4, 10]], O); for (let k = 0; k < 3; k++) pena(ctx, [[x - 22 + k * 4, ch], [x - 28 + k * 4, ch + 4]], 1.2, 0.85); }
  }
  function chuul(ctx, P, r) {
    const O = { cor: [130, 112, 70], tom: 0.42, tex: 'metal', hach: 0.6 }, Ol = Object.assign({}, O, { tom: 0.3, sombra: 1.3 }), ch = CHAO;
    sombraChao(ctx, 180, 250);
    const perna = (x, o, f) => TT(ctx, [[x, ch - 70, 7], [x + (f ? -14 : 16), ch - 96, 5.5], [x + (f ? -24 : 26), ch - 2, 2.2]], o);
    for (const x of [200, 236, 268]) perna(x, Ol, false);
    for (let i = 0; i < 5; i++) TE(ctx, 286 - i * 9, ch - 70 + i * 3, 22 - i * 3, 18 - i * 2, 0.3, Ol);
    for (let i = 0; i < 4; i++) T(ctx, [[110 + i * 40, ch - 120 + Math.abs(i - 1) * 6], [158 + i * 40, ch - 126 + Math.abs(i - 1) * 6], [168 + i * 40, ch - 72], [104 + i * 40, ch - 60]], Object.assign({}, O, { tom: 0.46 - i * 0.03 }), 0.8);
    for (let i = 0; i < 4; i++) pena(ctx, [[120 + i * 40, ch - 116], [128 + i * 40, ch - 66]], 1, 0.7);
    for (const [s, o] of [[1, Ol], [-1, O]]) {
      const b = [112, ch - 92 + s * 8], c1 = [76, ch - 140 + s * 14], m = [44, ch - 178 + s * 26];
      TT(ctx, [[...b, 10], [...c1, 8], [...m, 9]], o);
      const ab = QUADRO === 'piscar' ? 0.75 : 1;
      T(ctx, [[m[0] + 8, m[1] + 8], [m[0] - 6, m[1] - 20 * ab], [m[0] - 30, m[1] - 34 * ab], [m[0] - 22, m[1] - 10 * ab, 1]], o, 0.6);
      T(ctx, [[m[0] + 4, m[1] + 10], [m[0] - 26, m[1] + 8], [m[0] - 40, m[1] - 8, 1], [m[0] - 12, m[1] - 2]], o, 0.6);
    }
    TE(ctx, 102, ch - 96, 26, 20, 0, O);
    for (let k = 0; k < 4; k++) { const x = 84 + k * 7; traco(ctx, [[x, ch - 84], [x - 6 + Math.sin(k) * 6, ch - 64], [x - 2, ch - 44]], 2, [150, 120, 120], 0.85); }
    for (const s of [0, 1]) olhoP(ctx, 92 + s * 14, ch - 108, 2.4, 'brilho', [240, 220, 120]);
    for (const x of [130, 160]) perna(x, O, true);
  }
  function monteRastejante(ctx, P, r) {
    const O = { cor: [70, 86, 48], tom: 0.36, tex: 'pelo', dir: 1.9, hach: 0.7 }, Ol = Object.assign({}, O, { tom: 0.26, sombra: 1.3 }), ch = CHAO, cx = 166;
    sombraChao(ctx, cx, 250);
    for (const [s, o] of [[1, Ol], [-1, O]]) { const b = [cx + s * 70, ch - 170], m = [cx + s * 110, ch - 40]; tinta(ctx, forma(serrilha(tuboPts([[...b, 20], [cx + s * 104, ch - 110, 16], [...m, 22]]), 4, r, 2), 0.6), o); for (let k = 0; k < 4; k++) pena(ctx, [m, [m[0] + s * r.f(4, 20), ch + r.f(-2, 4)]], 1.4, 0.8); }
    const corpo = serrilha([[cx - 96, ch - 4], [cx - 108, ch - 90], [cx - 86, ch - 180], [cx - 40, ch - 236], [cx + 20, ch - 246], [cx + 76, ch - 214], [cx + 104, ch - 140], [cx + 100, ch - 4]], 6, r, 3);
    tinta(ctx, forma(corpo, 0.7), O);
    for (let i = 0; i < 26; i++) { const x0 = cx + r.f(-90, 90), y0 = r.f(ch - 230, ch - 40); pena(ctx, [[x0, y0], [x0 + r.f(-8, 8), y0 + r.f(14, 30)], [x0 + r.f(-12, 12), y0 + r.f(30, 50)]], r.f(0.8, 1.8), 0.6, r.pick([[40, 54, 30], [96, 110, 60], [60, 46, 30]])); }
    for (let i = 0; i < 10; i++) TE(ctx, cx + r.f(-80, 80), r.f(ch - 220, ch - 30), r.f(4, 8), r.f(2.5, 4), r.f(0, 3), { cor: r.pick([[120, 130, 60], [90, 70, 46]]), tom: 0.45, hach: 0.3, cont: 0.5 });
    for (const dx of [-26, 4]) olhoP(ctx, cx + dx - 20, ch - 186, 3.4, QUADRO === 'piscar' ? 'brilho' : 'vazio', [200, 230, 120]);
    T(ctx, [[cx - 60, ch - 154], [cx - 10, ch - 160], [cx - 20, ch - 140], [cx - 54, ch - 140]], { cor: [14, 10, 6], tom: 0.04, hach: 0, realce: 0 }, 0.7);
  }
  /* motivos de fundo dos chefes */
  Object.assign(MOTIVOS, {
    espadas(ctx, P, r) { for (let i = 0; i < 16; i++) { const x = r.f(30, 290), y = CHAO - r.f(-4, 40), h = r.f(30, 70), a = r.f(-0.35, 0.35); ctx.save(); ctx.globalAlpha = 0.55; arma(ctx, 'espada', x, y, -PI / 2 + a, h); ctx.restore(); } for (let i = 0; i < 6; i++) { const x = r.f(30, 290), y = r.f(30, 120); pena(ctx, [[x - 6, y], [x, y - 3], [x + 6, y]], 1.4, 0.6); } },
    neve(ctx, P, r) { for (let i = 0; i < 90; i++) { const x = r.f(20, 300), y = r.f(20, 330), s = r.f(0.6, 2.4); suave(ctx, x, y, s * 1.6, s * 1.6, 0, [250, 252, 255], r.f(0.4, 0.9), 0.4); } for (let i = 0; i < 8; i++) { const x = r.f(30, 290); T(ctx, [[x - 6, CHAO + 4], [x + r.f(-4, 4), CHAO - r.f(20, 60), 1], [x + 6, CHAO + 4]], { cor: [200, 220, 230], tom: 0.8, tex: 'gelo', hach: 0.3 }, 0.2); } },
    mascaras(ctx, P, r) { for (let i = 0; i < 6; i++) { const x = i % 2 ? r.f(230, 290) : r.f(30, 90), y = r.f(50, 260), s = r.f(10, 16); TE(ctx, x, y, s, s * 1.25, r.f(-0.4, 0.4), { cor: [226, 216, 196], tom: 0.82, hach: 0.4 }); olhoP(ctx, x - s * 0.35, y - s * 0.2, s * 0.14, 'vazio'); olhoP(ctx, x + s * 0.35, y - s * 0.2, s * 0.14, 'vazio'); pena(ctx, [[x - s * 0.4, y + s * 0.4], [x, y + s * 0.6], [x + s * 0.4, y + s * 0.4]], 1, 0.8); } },
    miasma(ctx, P, r) { for (let i = 0; i < 10; i++) suave(ctx, r.f(20, 300), r.f(40, 320), r.f(30, 70), r.f(20, 50), r.f(0, 3), [150, 170, 80], r.f(0.15, 0.3)); },
    fios(ctx, P, r) {
      const rx = 236, ry = 196, R = 62;
      ctx.save(); ctx.strokeStyle = rgba(TINTA, 0.85); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(rx, ry, R, 0, TAU); ctx.stroke(); ctx.lineWidth = 1.2;
      const giro = QUADRO === 'piscar' ? 0.2 : 0;
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + giro; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + Math.cos(a) * R, ry + Math.sin(a) * R); ctx.stroke(); }
      ctx.restore();
      TT(ctx, [[rx, ry, 4], [rx + 10, CHAO, 3]], { cor: MADEIRA, tom: 0.4 }); TT(ctx, [[rx, ry, 4], [rx - 30, CHAO, 3]], { cor: MADEIRA, tom: 0.4 });
      for (let i = 0; i < 22; i++) { const y0 = r.f(30, 300); traco(ctx, [[120, 160], [lerp(120, 300, r()), lerp(160, y0, 0.5)], [r.f(200, 310), y0]], 0.7, [236, 222, 190], 0.5); }
    },
    cinzas(ctx, P, r) { for (let i = 0; i < 70; i++) suave(ctx, r.f(20, 300), r.f(20, 330), r.f(1, 3), r.f(0.8, 2), r.f(0, 3), [80, 72, 66], r.f(0.3, 0.7)); for (let i = 0; i < 22; i++) brilho(ctx, r.f(20, 300), r.f(60, 330), r.f(1, 2.4), [255, 150, 60], r.f(0.4, 0.9)); },
    ondas(ctx, P, r) { for (let k = 0; k < 4; k++) { const y = CHAO - 10 - k * 16, pts = []; for (let i = 0; i <= 12; i++) pts.push([20 + i * 24, y + Math.sin(i * 1.3 + k) * 5]); pena(ctx, pts, 1, 0.45); guache(ctx, pts.map(p => [p[0], p[1] - 2]), 0.8, 0.25); } },
    espelhos(ctx, P, r) { for (let i = 0; i < 13; i++) { const a = i / 13 * TAU + r.f(-0.2, 0.2), d = r.f(112, 140), x = 160 + Math.cos(a) * d, y = 170 + Math.sin(a) * d * 1.1; caco(ctx, x, y, r.f(9, 17), r.f(0, TAU), QUADRO === 'piscar' ? i % 3 === 1 : i % 3 === 0); if (i % 4 === 2) olhoP(ctx, x, y, 1.3, 'humano'); } },
    almas(ctx, P, r) { for (let i = 0; i < 7; i++) { const x = i % 2 ? r.f(220, 290) : r.f(30, 100), y = r.f(40, 250); ctx.save(); suave(ctx, x, y + 12, 14, 26, 0, [200, 230, 236], 0.25); ctx.restore(); TE(ctx, x, y, 9, 11, 0, { cor: [200, 226, 230], tom: 0.8, alfa: 0.55, hach: 0.2, cont: 0.5 }); olhoP(ctx, x - 3, y - 1, 1.3, 'vazio'); olhoP(ctx, x + 3, y - 1, 1.3, 'vazio'); TE(ctx, x, y + 5, 1.6, 2.4 * (QUADRO === 'piscar' ? 1.4 : 1), 0, { cor: [10, 10, 10], tom: 0.05, hach: 0, cont: 0 }); } },
    forja(ctx, P, r) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; suave(ctx, 250, 300, 120, 90, 0, [220, 90, 30], QUADRO === 'piscar' ? 0.35 : 0.28); ctx.restore(); for (let i = 0; i < 12; i++) brilho(ctx, r.f(180, 300), r.f(150, 320), r.f(1, 2), [255, 170, 70], 0.7); T(ctx, [[220, CHAO], [230, CHAO - 34], [300, CHAO - 34], [296, CHAO]], { cor: [60, 58, 60], tom: 0.3, tex: 'metal' }, 0.2); },
    folhas(ctx, P, r) { for (let i = 0; i < 26; i++) { const x = r.f(24, 296), y = r.f(24, 330); TE(ctx, x, y, r.f(4, 8), r.f(2, 4), r.f(0, 3), { cor: r.pick([[110, 130, 60], [150, 130, 60], [90, 110, 50]]), tom: 0.5, hach: 0.3, cont: 0.5, alfa: 0.8 }); } },
    sinos(ctx, P, r) { ctx.save(); ctx.globalAlpha = 0.35; sinoP(ctx, 236, 120, 70); ctx.restore(); if (P.ondasSom || QUADRO === 'piscar') for (let k = 1; k <= 3; k++) { ctx.strokeStyle = rgba(OSSO, 0.35 / k); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(236, 180, 40 + k * 26 + (QUADRO === 'piscar' ? 8 : 0), PI * 0.6, PI * 1.4); ctx.stroke(); } },
    luz(ctx, P, r) { ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 9; i++) { const a = -PI / 2 + (i - 4) * 0.18; traco(ctx, [[110, 150], [110 + Math.cos(a) * 200, 150 + Math.sin(a) * 200]], 6, [255, 240, 200], 0.08); } ctx.restore(); },
    nevoa(ctx, P, r) { for (let i = 0; i < 8; i++) suave(ctx, r.f(20, 300), r.f(CHAO - 60, CHAO + 10), r.f(40, 90), r.f(10, 20), 0, [200, 200, 206], r.f(0.15, 0.3)); },
    ceu_brasa(ctx, P, r) {
      /* céu em brasa: luz que nasce atrás das cabeças, faixas de nuvem com a borda acesa e fagulhas */
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const g = ctx.createLinearGradient(0, 20, 0, 330); g.addColorStop(0, rgba([110, 28, 12], 0.5)); g.addColorStop(0.5, rgba([230, 120, 40], 0.42)); g.addColorStop(1, rgba([90, 30, 14], 0.25));
      ctx.fillStyle = g; ctx.fillRect(18, 18, W - 36, 330);
      for (let i = 0; i < 22; i++) { const a = -PI / 2 + (i - 10.5) * 0.15; traco(ctx, [[160, 104], [160 + Math.cos(a) * 260, 104 + Math.sin(a) * 260]], 3 + (i % 3) * 2, [255, 220, 150], 0.05 + (i % 2) * 0.04); }
      ctx.restore();
      for (let k = 0; k < 7; k++) {
        const y = 40 + k * 40 + r.f(-10, 10), x = r.f(40, 280), w = r.f(70, 130);
        ctx.save(); ctx.globalCompositeOperation = 'multiply'; suave(ctx, x, y, w, r.f(10, 18), r.f(-0.1, 0.1), [110, 40, 26], 0.55); ctx.restore();
        ctx.save(); ctx.globalCompositeOperation = 'screen'; suave(ctx, x - w * 0.1, y - 8, w * 0.8, 5, 0, [255, 170, 80], 0.35); ctx.restore();
        pena(ctx, [[x - w * 0.8, y + 4], [x - w * 0.2, y - 6], [x + w * 0.6, y - 2], [x + w * 0.9, y + 6]], 0.7, 0.3);
      }
      for (let i = 0; i < 40; i++) brilho(ctx, r.f(24, 296), r.f(30, 320), r.f(0.8, 2.2), [255, 180, 80], r.f(0.4, 0.9) * (QUADRO === 'piscar' && i % 4 === 0 ? 1.4 : 1));
    },
    ossos(ctx, P, r) { for (let i = 0; i < 10; i++) { const x = r.f(30, 290), y = CHAO + r.f(-6, 8); TT(ctx, [[x - 10, y, 2], [x + 10, y + r.f(-3, 3), 2]], { cor: [214, 204, 176], tom: 0.75, hach: 0.2 }); } }
  });

  /* ===================================================================== */
  /* Render, cache e API                                                     */
  /* ===================================================================== */
  const CACHE = new Map();
  const tamDe = opc => (opc && TAM[opc.tam] ? opc.tam : 'm');
  const quadroDe = opc => (opc && opc.quadro === 'piscar' ? 'piscar' : 'base');
  function render(tam, desenhar, quadro) {
    if (!temCanvas()) return '';
    const [w, h] = TAM[tam];
    const sup = tam === 'p' ? 1.25 : 1;
    const c = canvas(w * sup, h * sup), ctx = c.getContext('2d', { willReadFrequently: true });
    S = (w * sup) / W; TAMA = tam; QUADRO = quadro || 'base';
    ctx.setTransform(S, 0, 0, S, 0, 0);
    try { desenhar(ctx); } catch (e) { if (typeof console !== 'undefined') console.warn('RETRATOS:', e); }
    QUADRO = 'base';
    let out = c;
    if (sup > 1) { out = canvas(w, h); const o = out.getContext('2d'); o.imageSmoothingEnabled = true; o.imageSmoothingQuality = 'high'; o.drawImage(c, 0, 0, w, h); }
    try { return out.toDataURL('image/jpeg', 0.85); } catch (e) { return ''; }
  }
  function memo(k, f) {
    if (CACHE.has(k)) return CACHE.get(k);
    let v = '';
    try { v = f() || ''; } catch (e) { v = ''; }
    if (v) CACHE.set(k, v);
    return v;
  }
  function dadosMonstro(id) {
    try { if (typeof BEST !== 'undefined' && BEST && BEST[id]) return BEST[id]; } catch (e) { /* */ }
    return { n: String(id || '').replace(/_/g, ' '), tipo: '' };
  }
  const faseDe = opc => (opc && opc.fase > 1 ? Math.floor(opc.fase) : 1);
  function monstro(id, opc) {
    const tam = tamDe(opc), q = quadroDe(opc), f = faseDe(opc);
    return memo('M|' + id + '|' + tam + '|' + q + (f > 1 ? '|f' + f : ''), () => render(tam, ctx => { FASE = f; try { prancha(ctx, id, dadosMonstro(id)); } finally { FASE = 1; } }, q));
  }
  function dadosPnj(id) {
    try { if (typeof C !== 'undefined' && C && C.pnjs && C.pnjs[id]) return C.pnjs[id]; } catch (e) { /* */ }
    try { if (typeof BEST !== 'undefined' && BEST && BEST[id]) return { n: BEST[id].n, desc: BEST[id].desc || '' }; } catch (e) { /* */ }
    return { n: String(id || '').replace(/^[a-z]+_/, '').replace(/_/g, ' '), desc: '' };
  }
  function pnj(id, opc) {
    const tam = tamDe(opc), q = quadroDe(opc);
    return memo('N|' + id + '|' + tam + '|' + q, () => {
      const d = dadosPnj(id);
      const t = montarPessoa({ nome: d.n, desc: d.desc, reg: d.reg, raca: d.raca, genero: d.genero, idade: d.idade, papel: d.papel, aparencia: d.aparencia, humor: d.humor, semente: d.semente != null ? d.semente : undefined });
      return render(tam, ctx => pintarBusto(ctx, t), q);
    });
  }
  const chavePessoa = d => [d.semente != null ? 'S' + d.semente : '', d.nome || '', d.papel || '', d.reg || '', d.raca || '', d.genero || '', d.idade || '', d.aparencia || '', d.humor || '', d.desc || ''].join('|');
  function pessoa(dados, opc) {
    const tam = tamDe(opc), q = quadroDe(opc), d = dados || {};
    return memo('P|' + chavePessoa(d) + '|' + tam + '|' + q, () => { const t = montarPessoa(d); return render(tam, ctx => pintarBusto(ctx, t), q); });
  }
  /* HTML de retrato vivo: dois quadros empilhados (base e piscar), respiração e piscada por CSS */
  /* o quadro 'piscar' nasce depois, em segundo plano: o primeiro desenho da tela paga só o quadro base.
     Enquanto isso o <img class="piscar"> mostra o próprio quadro base (a piscada fica invisível, nada pisca errado). */
  const PEND = new Map();
  let filaPisc = null;
  function agendarPiscar(chave, gerar) {
    if (PEND.has(chave)) return;
    PEND.set(chave, gerar);
    if (filaPisc) return;
    const passo = () => {
      const t0 = Date.now();
      for (const [k, g] of PEND) {
        if (Date.now() - t0 > 10) break;
        PEND.delete(k);
        const url = g();
        if (url && typeof document !== 'undefined' && document.querySelectorAll) document.querySelectorAll('img[data-rv="' + k + '"]').forEach(im => { im.src = url; im.removeAttribute('data-rv'); });
      }
      filaPisc = PEND.size ? setTimeout(passo, 16) : null;
    };
    filaPisc = setTimeout(passo, 30);
  }
  function htmlVivo(spec, opc) {
    const o = Object.assign({}, opc || {}), tam = tamDe(o);
    let base = '', gerar = null, chave = '', chefe = false, alt = '';
    if (spec && spec.monstro) {
      const m = dadosMonstro(spec.monstro);
      const fase = faseDe({ fase: spec.fase || o.fase });
      base = monstro(spec.monstro, { tam, fase }); gerar = () => monstro(spec.monstro, { tam, fase, quadro: 'piscar' });
      chave = 'M|' + spec.monstro + '|' + tam + '|piscar' + (fase > 1 ? '|f' + fase : ''); chefe = !!(m.chefe || m.aliado || /^(trisagio|tri_)/.test(spec.monstro)); alt = m.n || '';
    } else if (spec && spec.pnj) {
      base = pnj(spec.pnj, { tam }); gerar = () => pnj(spec.pnj, { tam, quadro: 'piscar' });
      chave = 'N|' + spec.pnj + '|' + tam + '|piscar'; alt = dadosPnj(spec.pnj).n || '';
    } else if (spec && spec.pessoa) {
      const d = Object.assign({}, spec.pessoa);
      base = pessoa(d, { tam }); gerar = () => pessoa(d, { tam, quadro: 'piscar' });
      chave = 'P|' + chavePessoa(d) + '|' + tam + '|piscar'; alt = d.nome || '';
    }
    if (!base) return '';
    const h = hash('vivo|' + chave), r = Rng(h);
    const atraso = -(r() * 6).toFixed(2), ciclo = (3 + r() * 4).toFixed(2), resp = (4 + r() * 2).toFixed(2);
    const cls = ['retrato', 'retrato-vivo', tam, chefe || o.chefe ? 'chefe' : '', o.classe || ''].filter(Boolean).join(' ');
    let pisc = CACHE.get(chave), marca = '';
    if (!pisc) {
      if (o.sincrono || typeof setTimeout === 'undefined') pisc = gerar();
      else { const k = String(hash(chave)); marca = ` data-rv="${k}"`; agendarPiscar(k, gerar); }
    }
    return `<span class="${cls}" style="--atraso:${atraso}s;--ciclo:${ciclo}s;--resp:${resp}s" role="img" aria-label="${esc(alt)}"><img src="${base}" alt="" draggable="false"><img class="piscar" src="${pisc || base}"${marca} alt="" draggable="false"></span>`;
  }
  /* gera em segundo plano, em fatias curtas: lista de { monstro } | { pnj } | { pessoa } ou ids de monstro */
  function aquecer(lista, tam, fim) {
    const fila = (lista || []).slice();
    const passo = () => {
      const t0 = Date.now();
      while (fila.length && Date.now() - t0 < 12) {
        const x = fila.shift();
        const op = { tam: (x && x.tam) || tam, quadro: x && x.quadro };
        if (typeof x === 'string') monstro(x, { tam });
        else if (x && x.monstro) monstro(x.monstro, op);
        else if (x && x.pnj) pnj(x.pnj, op);
        else if (x && x.pessoa) pessoa(x.pessoa, op);
      }
      if (fila.length) setTimeout(passo, 0); else if (fim) fim();
    };
    if (typeof setTimeout === 'function') setTimeout(passo, 0);
  }
  /* ===================================================================== */
  /* Figura recortada para o palco de combate: só a criatura, sem papel,    */
  /* céu, chão, moldura nem cartela. PNG transparente, aparado na borda.    */
  /* É reserva: a arte real do ACERVO vem antes. Herói sem imagem enviada   */
  /* sai em contraluz (silhueta com fio de luz), para não inventar rosto.   */
  /* ===================================================================== */
  function aparar(c) {
    const w = c.width, h = c.height;
    let d;
    try { d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data; } catch (e) { return { c, x: 0, y: 0, w, h, cob: 1 }; }
    let x0 = w, y0 = h, x1 = -1, y1 = -1, n = 0;
    for (let y = 0; y < h; y++) {
      const lin = y * w * 4;
      for (let x = 0; x < w; x++) if (d[lin + x * 4 + 3] > 12) { n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    if (x1 < 0 || n < 40) return null;
    const pw = x1 - x0 + 1, ph = y1 - y0 + 1, o = canvas(pw, ph);
    o.getContext('2d').drawImage(c, -x0, -y0);
    return { c: o, x: x0, y: y0, w: pw, h: ph, cob: n / (w * h) };
  }
  function contraluz(c) {
    const w = c.width, h = c.height;
    const mascara = canvas(w, h), mc = mascara.getContext('2d');
    mc.drawImage(c, 0, 0); mc.globalCompositeOperation = 'source-in'; mc.fillStyle = 'rgb(240,196,132)'; mc.fillRect(0, 0, w, h);
    const aro = canvas(w, h), ac = aro.getContext('2d');
    const e = Math.max(2, Math.round(w / 90));
    ac.drawImage(mascara, 0, 0); ac.globalCompositeOperation = 'destination-out'; ac.drawImage(mascara, e, Math.round(e * 0.7));
    const ctx = c.getContext('2d');
    ctx.save(); ctx.globalCompositeOperation = 'source-atop';
    const g = ctx.createLinearGradient(0, 0, w * 0.6, h);
    g.addColorStop(0, 'rgb(46,36,28)'); g.addColorStop(0.5, 'rgb(22,18,15)'); g.addColorStop(1, 'rgb(10,8,7)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.9; ctx.drawImage(aro, 0, 0); ctx.restore();
    return c;
  }
  const FIG = new Map();
  /* figuraPalco(id, { escala, fase, dados, contraluz, chave }) → { src, w, h, cob } | null (exportada como RETRATOS.figura;
     o nome interno é outro porque figura(ctx, t, r) já é o desenho do humanoide de corpo inteiro).
     escala 1 = 320×400 unidades (tamanho 'g'); 2 = o dobro, para chefes grandes. */
  function figuraPalco(id, opc) {
    const o = opc || {}, esc = o.escala > 1 ? Math.min(3, o.escala) : 1, f = faseDe(o);
    const k = 'F|' + id + '|' + esc + '|' + f + '|' + (o.contraluz ? 'c' : '') + '|' + (o.chave || '');
    if (FIG.has(k)) return FIG.get(k);
    let v = null;
    if (temCanvas()) {
      const w = Math.round(W * esc), h = Math.round(H * esc);
      const c = canvas(w, h), ctx = c.getContext('2d', { willReadFrequently: true });
      S = esc; TAMA = 'g'; QUADRO = 'base'; FASE = f;
      ctx.setTransform(S, 0, 0, S, 0, 0);
      try {
        const m = o.dados || dadosMonstro(id), P = classificar(id, m), r = Rng(hash('prancha|' + id));
        RP = r.sub('tex');
        (PLANOS[P.plano] || PLANOS.bipede)(ctx, P, r.sub('criatura'));
      } catch (e) { if (typeof console !== 'undefined') console.warn('RETRATOS figura', id, e); }
      finally { RP = null; FASE = 1; QUADRO = 'base'; }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const a = aparar(c);
      if (a && a.cob < 0.8) {
        if (o.contraluz) contraluz(a.c);
        try { v = { src: a.c.toDataURL('image/png'), w: a.w, h: a.h, cob: a.cob }; } catch (e) { v = null; }
      }
    }
    FIG.set(k, v);
    return v;
  }
  return {
    monstro, pnj, pessoa, bloco, css, aquecer, htmlVivo, figura: figuraPalco,
    limpar() { CACHE.clear(); FIG.clear(); },
    /* para testes e depuração */
    _tracos: d => { const t = montarPessoa(d); const o = Object.assign({}, t); delete o.r; return o; },
    _classe: id => classificar(id, dadosMonstro(id)),
    _perfil: (ids, tam) => { PERF = []; for (const id of ids) { CACHE.delete('M|' + id + '|' + (tam || 'm') + '|base'); monstro(id, { tam: tam || 'm' }); } const o = PERF; PERF = null; return o; },
    temCanvas
  };
})();
