/* Crônicas de Vaelmor — dados 3D.
   Animação de dados rolando no centro da tela, numa camada por cima do jogo (o registro de combate continua embaixo).
   Renderizador próprio em canvas 2D: poliedros reais (d4, d6, d8, d10, d12, d20; d100 = dois d10), faces achadas por
   fecho convexo, rotação por matriz, perspectiva leve, sombreamento plano e o número impresso com a transformação afim
   de cada face. Cada dado termina com a face do resultado voltada para a câmera, o número de pé e uma leve inclinação.

   API (script clássico, global):
     DADOS3D.lancar({ dados: [{ f, v, tom, apagado }], legenda, destaque: 'crit'|'falha'|null, quem: 'heroi'|'inimigo'|'neutro', depois })
     DADOS3D.ocupado()       true enquanto houver lance tocando ou na fila
     DADOS3D.pular()         assenta tudo na hora e chama os `depois` pendentes, em ordem
     DADOS3D.aoEsvaziar(fn)  fn uma vez quando a fila esvaziar (se já vazia, na hora)
     DADOS3D.modo            'completo' | 'herois' | 'desligado' (persistido em localStorage 'vaelmor_dados')

   Fora de um navegador de verdade (Node/vm, sem requestAnimationFrame ou sem canvas 2D funcional) tudo é imediato:
   `lancar` só chama `depois` na hora. Nenhuma função pública lança exceção. */
'use strict';

const DADOS3D = (function () {
  /* ---------- Parâmetros ---------- */
  const CHAVE_MODO = 'vaelmor_dados';
  const MODOS = ['completo', 'herois', 'desligado'];
  const MAX_VISIVEIS = 24;
  const T_ROLAR = 1000;   // ms nominais rolando
  const T_PARADO = 500;   // ms nominais parado, mostrando o resultado
  const T_SURGIR = 240;   // ms do fade quando o sistema pede menos movimento
  const T_BRILHO = 260;   // ms para o brilho de crítico/falha acender
  const T_APAGAR = 220;   // ms para o dado descartado esmaecer
  const CAM = 7;          // distância da câmera, em raios do dado (perspectiva leve)
  const LUZ = unitario([-0.45, 0.65, 0.62]);              // luz vinda de cima, à esquerda
  const MEIO = unitario([LUZ[0], LUZ[1], LUZ[2] + 1]);    // vetor meio-caminho (brilho especular) com o olho em +z
  const TIPOS = { 4: 'd4', 6: 'd6', 8: 'd8', 10: 'd10', 12: 'd12', 20: 'd20' };
  const TONS = ['osso', 'sangue', 'latao', 'seiva', 'cinza'];
  const TAMANHO = { d4: 1.12, d6: 0.9, d8: 0.98, d10: 1, d12: 0.95, d20: 0.96 };  // equaliza o tamanho aparente
  const TEXTO = { d4: 0.8, d6: 0.74, d8: 0.98, d10: 0.98, d12: 0.86, d20: 1.02 };   // fração do círculo inscrito ocupada pelo número
  const INCLINA = { d6: 1, d8: 1, d10: 0.9, d12: 1, d20: 1 };                       // quanto o dado fica inclinado em repouso (o d4 tem regra própria)

  /* ---------- Estado ---------- */
  let modoAtual = lerModo();
  const fila = [];          // lances esperando a vez
  let atual = null;         // lance tocando agora
  let ouvintes = [];        // funções de aoEsvaziar
  let bombeando = false;    // trava contra reentrada ao processar a fila
  let quebrado = false;     // houve erro de desenho: o resto da sessão segue sem animação
  let ambiente = false;     // cache positivo de ambienteOk()
  let dom = null;           // camada, canvas, legenda etc. (criados na primeira utilização)
  let rafId = 0, vigiaId = 0, ultimo = 0;
  let teclaEngolida = null; // tecla que pulou: o keyup e as repetições dela também são engolidos
  let lancesMostrados = 0;
  let rajada = 0;           // lances animados desde a última vez que a fila esvaziou
  const GEO = {};
  const medidas = new Map();

  /* ---------- Álgebra 3D (vetores [x, y, z], matrizes 3×3 em linha) ---------- */
  function sub3(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function soma3(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function esc3(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function dot3(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cruz3(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function unitario(a) { const n = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / n, a[1] / n, a[2] / n]; }
  function mulM(A, B) {
    const C = new Array(9);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) C[i * 3 + j] = A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j];
    return C;
  }
  function mulMV(M, v) { return [M[0] * v[0] + M[1] * v[1] + M[2] * v[2], M[3] * v[0] + M[4] * v[1] + M[5] * v[2], M[6] * v[0] + M[7] * v[1] + M[8] * v[2]]; }
  function rotX(a) { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, -s, 0, s, c]; }
  function rotY(a) { const c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 1, 0, -s, 0, c]; }
  function rotZ(a) { const c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, s, c, 0, 0, 0, 1]; }
  function rotEixo(k, a) { // fórmula de Rodrigues
    const c = Math.cos(a), s = Math.sin(a), t = 1 - c, x = k[0], y = k[1], z = k[2];
    return [t * x * x + c, t * x * y - s * z, t * x * z + s * y,
      t * x * y + s * z, t * y * y + c, t * y * z - s * x,
      t * x * z - s * y, t * y * z + s * x, t * z * z + c];
  }
  const limitar = (v, a, b) => (v < a ? a : v > b ? b : v);
  const sorteio = (a, b) => a + Math.random() * (b - a);

  /* ---------- Poliedros ---------- */
  function verticesDe(tipo) {
    const PHI = (1 + Math.sqrt(5)) / 2;
    const v = [];
    if (tipo === 'd4') return [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]];
    if (tipo === 'd6') { for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) v.push([x, y, z]); return v; }
    if (tipo === 'd8') return [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    if (tipo === 'd10') {
      /* trapezoedro pentagonal: dois ápices e um anel de 10 vértices em alturas alternadas ±c;
         c é escolhido para que cada pipa (ápice + 3 vértices do anel) seja plana. */
      const a = 1.05, c36 = Math.cos(Math.PI / 5), c = a * (1 - c36) / (1 + c36);
      v.push([0, 0, a], [0, 0, -a]);
      for (let k = 0; k < 10; k++) { const t = k * Math.PI / 5; v.push([Math.cos(t), Math.sin(t), k % 2 ? -c : c]); }
      return v;
    }
    if (tipo === 'd12') {
      const i = 1 / PHI;
      for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) v.push([x, y, z]);
      for (const s of [-1, 1]) for (const t of [-1, 1]) v.push([0, s * i, t * PHI], [s * i, t * PHI, 0], [s * PHI, 0, t * i]);
      return v;
    }
    for (const s of [-1, 1]) for (const t of [-1, 1]) v.push([0, s, t * PHI], [s, t * PHI, 0], [t * PHI, 0, s]); // d20
    return v;
  }

  /* Fecho convexo por força bruta (bom para até ~20 vértices): cada plano por 3 vértices que deixa todos os
     outros de um lado só é uma face; os vértices sobre o plano formam o polígono. */
  function fecho(vs) {
    const EPS = 1e-6, faces = [], vistas = new Set(), n = vs.length;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) {
      let nr = cruz3(sub3(vs[j], vs[i]), sub3(vs[k], vs[i]));
      const L = Math.hypot(nr[0], nr[1], nr[2]);
      if (L < 1e-9) continue;
      nr = esc3(nr, 1 / L);
      let d = dot3(nr, vs[i]), acima = false, abaixo = false;
      for (const p of vs) {
        const s = dot3(nr, p) - d;
        if (s > EPS) acima = true; else if (s < -EPS) abaixo = true;
        if (acima && abaixo) break;
      }
      if (acima && abaixo) continue;
      if (acima) { nr = esc3(nr, -1); d = -d; } // normal sempre para fora
      const chave = nr.map(x => Math.round(x * 1e4)).join(',');
      if (vistas.has(chave)) continue;
      vistas.add(chave);
      const idx = [];
      vs.forEach((p, q) => { if (Math.abs(dot3(nr, p) - d) < EPS) idx.push(q); });
      faces.push({ idx, n: nr });
    }
    return faces;
  }

  /* Prepara a face: ordena os vértices (anti-horário visto de fora), acha onde imprimir o número (centro do maior
     círculo inscrito), o raio disponível e a direção "de pé" do número. */
  function prepararFace(vs, f) {
    const pts = f.idx.map(q => vs[q]);
    const c = esc3(pts.reduce((a, p) => soma3(a, p), [0, 0, 0]), 1 / pts.length);
    const e1 = unitario(sub3(pts[0], c)), e2 = cruz3(f.n, e1);
    const ang = q => { const d = sub3(vs[q], c); return Math.atan2(dot3(d, e2), dot3(d, e1)); };
    f.idx.sort((a, b) => ang(a) - ang(b));
    const p2 = f.idx.map(q => { const d = sub3(vs[q], c); return [dot3(d, e1), dot3(d, e2)]; });
    const distBorda = (x, y) => {
      let m = Infinity;
      for (let i = 0; i < p2.length; i++) {
        const a = p2[i], b = p2[(i + 1) % p2.length], ex = b[0] - a[0], ey = b[1] - a[1];
        const s = (ex * (y - a[1]) - ey * (x - a[0])) / Math.hypot(ex, ey);
        if (s < m) m = s;
      }
      return m;
    };
    const raios = p2.map(p => Math.hypot(p[0], p[1]));
    const regular = Math.max(...raios) - Math.min(...raios) < 1e-6;
    let cx = 0, cy = 0;
    if (!regular) { // pipa do d10: busca em grade cada vez mais fina
      let passo = Math.max(...raios) / 8;
      for (let it = 0; it < 6; it++) {
        let bx = cx, by = cy, bd = distBorda(cx, cy);
        for (let gx = -4; gx <= 4; gx++) for (let gy = -4; gy <= 4; gy++) {
          const x = cx + gx * passo, y = cy + gy * passo, dd = distBorda(x, y);
          if (dd > bd) { bd = dd; bx = x; by = y; }
        }
        cx = bx; cy = by; passo /= 3;
      }
    }
    const tc = soma3(c, soma3(esc3(e1, cx), esc3(e2, cy)));
    let alvo; // o "alto" do número aponta para um vértice (triângulos, pentágonos, ápice da pipa) ou para o meio de uma aresta (quadrado)
    if (regular && pts.length === 4) alvo = esc3(soma3(vs[f.idx[0]], vs[f.idx[1]]), 0.5);
    else if (regular) alvo = vs[f.idx[0]];
    else alvo = f.idx.map(q => vs[q]).reduce((m, p) => (Math.hypot(...sub3(p, tc)) > Math.hypot(...sub3(m, tc)) ? p : m));
    const cima = unitario(sub3(alvo, tc));
    return { idx: f.idx, n: f.n, c, tc, rIn: distBorda(cx, cy), cima, dir: cruz3(cima, f.n), valor: 0 };
  }

  /* Numeração canônica: faces opostas somam F + 1 (como nos dados de verdade); o d4 não tem faces opostas. */
  function numerar(faces) {
    const F = faces.length;
    let prox = 1;
    for (let i = 0; i < F; i++) {
      if (faces[i].valor) continue;
      let op = -1;
      for (let j = 0; j < F; j++) if (j !== i && !faces[j].valor && dot3(faces[i].n, faces[j].n) < -0.999) { op = j; break; }
      faces[i].valor = prox;
      if (op >= 0) faces[op].valor = F + 1 - prox;
      prox++;
    }
  }

  function geometria(tipo) {
    if (GEO[tipo]) return GEO[tipo];
    const brutos = verticesDe(tipo);
    const r = Math.max(...brutos.map(v => Math.hypot(v[0], v[1], v[2])));
    const vs = brutos.map(v => esc3(v, 1 / r));
    const faces = fecho(vs).map(f => prepararFace(vs, f));
    numerar(faces);
    GEO[tipo] = { tipo, vs, faces };
    return GEO[tipo];
  }

  /* ---------- Cores (das variáveis CSS do jogo, com reserva) ---------- */
  let PAL = null;
  function lerCor(css, nome, reserva) {
    try {
      const s = String(css.getPropertyValue(nome) || '').trim();
      let m = s.match(/^#([0-9a-f]{6})$/i);
      if (m) return [0, 2, 4].map(i => parseInt(m[1].slice(i, i + 2), 16));
      m = s.match(/^#([0-9a-f]{3})$/i);
      if (m) return [0, 1, 2].map(i => parseInt(m[1][i] + m[1][i], 16));
    } catch (e) { /* usa a reserva */ }
    return reserva;
  }
  const mult = (c, k) => c.map(x => Math.min(255, x * k));
  const rgb = c => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
  const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a.toFixed(3)})`;
  function montarPaleta() {
    let css = null;
    try { css = getComputedStyle(document.documentElement); } catch (e) { css = null; }
    const cor = (n, r) => (css ? lerCor(css, n, r) : r);
    const osso = cor('--osso', [232, 221, 201]), osso2 = cor('--osso2', [181, 168, 146]), osso3 = cor('--osso3', [127, 116, 100]);
    const sangue = cor('--sangue', [110, 35, 27]), latao = cor('--latao', [201, 162, 95]);
    const ferida = cor('--ferida', [200, 67, 47]), bom = cor('--bom', [127, 166, 106]);
    const fam = (n, r) => { try { return (css && String(css.getPropertyValue(n) || '').trim()) || r; } catch (e) { return r; } };
    PAL = {
      // face: cor base; tinta: número; aresta: traço das arestas; amb: luz ambiente; esp: brilho especular; sulco: relevo do número
      osso: { face: osso, tinta: [46, 31, 22], aresta: 'rgba(70,50,34,0.55)', amb: 0.5, esp: 0.14, sulco: 'rgba(255,250,236,0.5)' },
      sangue: { face: mult(sangue, 1.22), tinta: mult(latao, 1.06), aresta: 'rgba(255,214,170,0.2)', amb: 0.42, esp: 0.07, sulco: 'rgba(0,0,0,0.45)' },
      latao: { face: mult(latao, 0.9), tinta: [44, 28, 14], aresta: 'rgba(60,38,16,0.5)', amb: 0.46, esp: 0.22, sulco: 'rgba(255,240,200,0.4)' },
      seiva: { face: mult(bom, 0.46), tinta: mult(osso, 0.96), aresta: 'rgba(220,240,200,0.18)', amb: 0.42, esp: 0.06, sulco: 'rgba(0,0,0,0.45)' },
      cinza: { face: mult(osso3, 0.66), tinta: mult(osso, 0.98), aresta: 'rgba(255,250,240,0.16)', amb: 0.44, esp: 0.08, sulco: 'rgba(0,0,0,0.45)' },
      brilho: { crit: latao, falha: ferida },
      mais: osso2,
      fonteNum: '700 100px ' + fam('--f-sc', '"Alegreya Sans SC", "Alegreya Sans", "Segoe UI", sans-serif'),
      famTitulo: fam('--f-titulo', '"Pirata One", Georgia, serif')
    };
    try { if (document.fonts && document.fonts.load) document.fonts.load(PAL.fonteNum, '0123456789').catch(() => {}); } catch (e) { /* sem fontes web: usa a reserva */ }
  }

  /* ---------- Ambiente ---------- */
  function ambienteOk() {
    if (ambiente) return true;
    try {
      if (typeof window === 'undefined' || typeof document === 'undefined' || !document) return false;
      if (typeof window.requestAnimationFrame !== 'function' || typeof setTimeout !== 'function') return false;
      if (!document.body || typeof document.createElement !== 'function') return false;
      const c = document.createElement('canvas');
      const g = c && typeof c.getContext === 'function' ? c.getContext('2d') : null;
      if (!g || g.canvas !== c || typeof g.setTransform !== 'function' || typeof g.fillText !== 'function') return false;
      const m = g.measureText('8');
      if (!m || typeof m.width !== 'number') return false;
      ambiente = true;
    } catch (e) { return false; }
    return true;
  }
  function agoraMs() { try { return typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now(); } catch (e) { return Date.now(); } }
  function menosMovimento() { try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } }
  function toqueGrosso() { try { return !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches); } catch (e) { return false; } }
  function oculto() { try { return document.visibilityState === 'hidden'; } catch (e) { return false; } }
  function avisar(msg, e) { try { if (typeof console !== 'undefined' && console.error) console.error(msg, e); } catch (x) { /* sem console */ } }

  function lerModo() {
    try {
      const v = typeof localStorage !== 'undefined' && localStorage ? localStorage.getItem(CHAVE_MODO) : null;
      return MODOS.includes(v) ? v : 'completo';
    } catch (e) { return 'completo'; }
  }
  function gravarModo(v) { try { if (typeof localStorage !== 'undefined' && localStorage) localStorage.setItem(CHAVE_MODO, v); } catch (e) { /* sem armazenamento */ } }

  /* ---------- Camada (DOM + CSS) ---------- */
  const CSS = `
.d3d-camada { position: fixed; inset: 0; z-index: 40; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; overflow: hidden;
  padding: max(12px, env(safe-area-inset-top, 0px)) max(12px, env(safe-area-inset-right, 0px)) max(12px, env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
  background: radial-gradient(ellipse 66% 52% at 50% 48%, rgba(36, 27, 21, 0.86), rgba(14, 11, 10, 0.74) 62%, rgba(10, 8, 8, 0.6));
  cursor: pointer; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent;
  opacity: 0; transition: opacity 0.14s ease-out; }
.d3d-camada.d3d-on { opacity: 1; }
.d3d-camada[hidden] { display: none; }
.d3d-tela { display: block; flex: none; pointer-events: none; }
.d3d-legenda { position: relative; font-family: var(--f-sc, "Alegreya Sans SC", "Alegreya Sans", "Segoe UI", sans-serif); font-weight: 700; font-size: clamp(1rem, 3.6vw, 1.3rem);
  letter-spacing: 0.05em; line-height: 1.3; color: var(--osso, #e8ddc9); background: rgba(18, 16, 16, 0.92); border: 1px solid var(--linha, #3b322b); border-radius: 3px;
  padding: 0.3em 1em 0.36em; max-width: min(92vw, 640px); text-align: center; text-wrap: balance; box-shadow: 0 10px 28px rgba(0, 0, 0, 0.6);
  opacity: 0; transform: translateY(6px); transition: opacity 0.18s ease-out, transform 0.18s ease-out; pointer-events: none; }
.d3d-legenda.d3d-vis { opacity: 1; transform: none; }
.d3d-legenda.d3d-vazia { visibility: hidden; }
.d3d-legenda.d3d-crit { color: var(--latao, #c9a25f); border-color: var(--latao, #c9a25f); box-shadow: 0 0 22px rgba(201, 162, 95, 0.25), 0 10px 28px rgba(0, 0, 0, 0.6); }
.d3d-legenda.d3d-falha { color: var(--ferida, #c8432f); border-color: var(--sangue-borda, #a8432a); box-shadow: 0 0 22px rgba(200, 67, 47, 0.22), 0 10px 28px rgba(0, 0, 0, 0.6); }
.d3d-dica { position: absolute; left: 0; right: 0; bottom: max(14px, env(safe-area-inset-bottom, 0px)); text-align: center; pointer-events: none;
  font-family: var(--f-ui, "Alegreya Sans", "Segoe UI", sans-serif); font-size: 0.8rem; letter-spacing: 0.04em; color: var(--osso3, #7f7464); }
.d3d-dica[hidden] { display: none; }
@media (prefers-reduced-motion: reduce) { .d3d-camada, .d3d-legenda { transition-duration: 0.01s; } .d3d-legenda { transform: none; } }
`;

  function garantirDom() {
    if (dom) return dom;
    const estilo = document.createElement('style');
    estilo.id = 'd3d-estilo';
    estilo.textContent = CSS;
    (document.head || document.body).appendChild(estilo);
    const camada = document.createElement('div');
    camada.className = 'd3d-camada';
    camada.hidden = true;
    const tela = document.createElement('canvas');
    tela.className = 'd3d-tela';
    tela.setAttribute('aria-hidden', 'true');
    const legenda = document.createElement('div');
    legenda.className = 'd3d-legenda d3d-vazia';
    legenda.setAttribute('role', 'status');
    legenda.setAttribute('aria-live', 'polite');
    const dica = document.createElement('div');
    dica.className = 'd3d-dica';
    dica.hidden = true;
    camada.appendChild(tela);
    camada.appendChild(legenda);
    camada.appendChild(dica);
    document.body.appendChild(camada);
    camada.addEventListener('click', aoClicar);
    camada.addEventListener('contextmenu', e => { e.preventDefault(); });
    window.addEventListener('keydown', aoTeclar, true);
    window.addEventListener('keyup', aoSoltar, true);
    window.addEventListener('resize', aoRedimensionar);
    window.addEventListener('blur', () => { teclaEngolida = null; });
    document.addEventListener('visibilitychange', () => { if (oculto() && ocupado()) pular(); });
    dom = { camada, tela, g: tela.getContext('2d'), legenda, dica, estilo, dpr: 1, visivel: false, timer: 0 };
    montarPaleta();
    return dom;
  }

  function mostrarCamada() {
    clearTimeout(dom.timer);
    const c = dom.camada;
    if (!c.isConnected) { // alguém limpou o body: religa a camada e o estilo
      document.body.appendChild(c);
      if (dom.estilo && !dom.estilo.isConnected) (document.head || document.body).appendChild(dom.estilo);
    }
    c.style.pointerEvents = '';
    if (!dom.visivel) {
      c.hidden = false;
      void c.offsetWidth; // força o reflow para a transição de opacidade
      c.classList.add('d3d-on');
      dom.visivel = true;
    }
    dom.dica.textContent = toqueGrosso() ? 'toque para pular' : 'clique ou tecle Espaço para pular';
    dom.dica.hidden = lancesMostrados > 4;
  }

  function esconderCamada() {
    pararLaco();
    if (!dom) return;
    dom.visivel = false;
    const c = dom.camada;
    c.style.pointerEvents = 'none'; // nada fica interceptando cliques a partir daqui
    c.classList.remove('d3d-on');
    dom.legenda.classList.remove('d3d-vis');
    clearTimeout(dom.timer);
    dom.timer = setTimeout(() => {
      if (dom.visivel) return;
      c.hidden = true;
      try { dom.g.setTransform(1, 0, 0, 1, 0, 0); dom.g.clearRect(0, 0, dom.tela.width, dom.tela.height); } catch (e) { /* nada */ }
    }, 170);
  }

  function aoClicar(e) {
    if (!dom || !dom.visivel) return;
    e.preventDefault();
    e.stopPropagation();
    pular();
  }
  function ehTeclaDePular(k) { return k === ' ' || k === 'Spacebar' || k === 'Enter' || k === 'Escape' || k === 'Esc'; }
  function engolir(e) { e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); }
  function aoTeclar(e) {
    try {
      if (teclaEngolida && e.key === teclaEngolida && e.repeat) { engolir(e); return; } // segurar a tecla não aciona o jogo por baixo
      if (!dom || !dom.visivel) { if (!e.repeat) teclaEngolida = null; return; } // keyup perdido (troca de janela): esquece
      if (!ehTeclaDePular(e.key)) return;
      engolir(e);
      teclaEngolida = e.key;
      if (!e.repeat) pular();
    } catch (x) { avisar('DADOS3D: erro no teclado', x); }
  }
  function aoSoltar(e) {
    if (teclaEngolida && e.key === teclaEngolida) { teclaEngolida = null; engolir(e); }
  }
  function aoRedimensionar() {
    try { if (atual && dom && dom.visivel) { diagramar(atual); desenhar(); } } catch (e) { falhaSegura(e); }
  }

  /* ---------- Fila ---------- */
  function prepararLance(o) {
    const op = o && typeof o === 'object' ? o : {};
    const l = {
      depois: typeof op.depois === 'function' ? op.depois : null,
      legenda: op.legenda == null ? '' : String(op.legenda),
      destaque: op.destaque === 'crit' || op.destaque === 'falha' ? op.destaque : null,
      quem: op.quem === 'heroi' || op.quem === 'inimigo' ? op.quem : 'neutro',
      specs: [], extra: 0, chamado: false, instantaneo: false
    };
    const lista = Array.isArray(op.dados) ? op.dados : [];
    let total = 0;
    for (const d of lista) {
      if (!d || typeof d !== 'object') continue;
      const f = Number(d.f);
      const partes = f === 100 ? ['dezena', 'unidade'] : [null];
      const tom = TONS.includes(d.tom) ? d.tom : (f === 20 ? 'osso' : 'sangue');
      total += partes.length;
      if (l.specs.length + partes.length > MAX_VISIVEIS) continue; // o d100 entra inteiro ou não entra
      for (const parte of partes) l.specs.push({ f, v: d.v, parte, tom, apagado: !!d.apagado });
    }
    l.extra = total - l.specs.length;
    return l;
  }

  function podeAnimar(l) {
    if (quebrado || modoAtual === 'desligado') return false;
    if (modoAtual === 'herois' && l.quem === 'inimigo') return false;
    if (!l.specs.length) return false;
    return ambienteOk() && !oculto();
  }

  function chamarDepois(l) {
    if (!l || l.chamado) return;
    l.chamado = true;
    if (!l.depois) return;
    try { l.depois(); } catch (e) { avisar('DADOS3D: erro no `depois` de um lance', e); }
  }

  /* Processa a fila até achar um lance para animar ou esvaziar. Lances que não animam (modo, ambiente, sem dados)
     resolvem na vez deles: se a fila está vazia isso é na hora; se não, a ordem dos `depois` é preservada. */
  function bombear() {
    if (bombeando) return;
    bombeando = true;
    try {
      while (!atual && fila.length) {
        const l = fila.shift();
        if (l.instantaneo || !podeAnimar(l)) { chamarDepois(l); continue; }
        try { iniciar(l); } catch (e) {
          quebrado = true;
          avisar('DADOS3D: falha ao preparar a animação; seguindo sem dados 3D.', e);
          if (atual === l) atual = null;
          chamarDepois(l);
        }
      }
    } finally { bombeando = false; }
    if (!atual && !fila.length) esvaziou();
  }

  function esvaziou() {
    rajada = 0;
    try { esconderCamada(); } catch (e) { /* nada */ }
    const fns = ouvintes;
    ouvintes = [];
    for (const fn of fns) { try { fn(); } catch (e) { avisar('DADOS3D: erro em aoEsvaziar', e); } }
  }

  function ocupado() { return !!atual || fila.length > 0; }

  function falhaSegura(e) {
    quebrado = true;
    avisar('DADOS3D: falha no desenho; seguindo sem animação.', e);
    try { pular(); } catch (x) { /* nada */ }
    try { esconderCamada(); } catch (x) { /* nada */ }
  }

  /* ---------- Preparação de um lance ---------- */
  function textoValor(v) {
    if (v == null || v === '' || typeof v === 'boolean' || typeof v === 'object') return '?';
    const s = String(v);
    return s.length > 4 ? s.slice(0, 4) : s;
  }

  /* Decide o rótulo de cada face e qual face termina de frente. */
  function rotularDado(s, geo) {
    const faces = geo.faces, F = faces.length;
    const rot = new Array(F).fill('');
    const vn = Number(s.v);
    const inteiro = typeof s.v !== 'boolean' && s.v !== null && s.v !== '' && Number.isInteger(vn);
    const acharValor = val => faces.findIndex(fc => fc.valor === val);
    if (s.parte) { // d100: dezenas (00–90) e unidades (0–9)
      for (let i = 0; i < F; i++) {
        const u = faces[i].valor % 10;
        rot[i] = s.parte === 'dezena' ? (u === 0 ? '00' : u + '0') : String(u);
      }
      if (inteiro && vn >= 1 && vn <= 100) {
        const dig = s.parte === 'dezena' ? (vn === 100 ? 0 : Math.floor(vn / 10)) : vn % 10;
        return { rot, frente: acharValor(dig === 0 ? 10 : dig) };
      }
      const fr = Math.floor(Math.random() * F);
      rot[fr] = '?';
      return { rot, frente: fr };
    }
    if (TIPOS[s.f] && inteiro && vn >= 1 && vn <= s.f) {
      for (let i = 0; i < F; i++) rot[i] = String(faces[i].valor);
      return { rot, frente: acharValor(vn) };
    }
    // dado fora do padrão ou valor estranho: mostra o valor na face da frente e números plausíveis nas outras
    const fr = Math.floor(Math.random() * F);
    const fN = Math.floor(Number(s.f));
    rot[fr] = textoValor(s.v);
    if (fN >= 2) {
      const base = inteiro ? Math.round(vn) - 1 : 0;
      let k = 0;
      for (let i = 0; i < F; i++) {
        if (i === fr) continue;
        let val;
        do { k++; val = (((base + k) % fN) + fN) % fN + 1; } while (inteiro && val === vn && k < 64);
        rot[i] = String(val);
      }
    }
    return { rot, frente: fr };
  }

  /* Orientação final: a normal da face escolhida vai para a câmera (+z) e o "alto" do número para cima (+y);
     depois uma leve inclinação (a face olha um pouco para a luz) e um giro mínimo no plano. */
  function orientacaoFinal(geo, fi, tipo) {
    const f = geo.faces[fi];
    const R0 = [f.dir[0], f.dir[1], f.dir[2], f.cima[0], f.cima[1], f.cima[2], f.n[0], f.n[1], f.n[2]];
    const k = INCLINA[tipo] || 1;
    let ax = -sorteio(0.13, 0.27) * k;               // normal sobe um pouco
    let ay = sorteio(-0.3, 0.16) * k;                // e vai mais para a esquerda que para a direita
    if (tipo === 'd4') {
      // de frente o tetraedro vira um triângulo chapado: inclina o bastante (> 19,5°) para aparecer a face de baixo
      ax = -sorteio(0.4, 0.52);
      ay = (Math.random() < 0.5 ? -1 : 1) * sorteio(0.08, 0.24);
    }
    const az = sorteio(-0.07, 0.07);
    return mulM(rotZ(az), mulM(rotX(ax), mulM(rotY(ay), R0)));
  }

  function prepararDado(s, l) {
    const tipo = s.parte ? 'd10' : (TIPOS[s.f] || 'd6');
    const geo = geometria(tipo);
    const { rot, frente } = rotularDado(s, geo);
    const Rf = orientacaoFinal(geo, frente < 0 ? 0 : frente, tipo);
    /* o dado entra deslocado e rola na direção em que anda: eixo = -(z × direção do movimento) */
    const a = Math.random() * Math.PI * 2, mag = sorteio(0.16, 0.32);
    const ox = Math.cos(a) * mag, oy = Math.sin(a) * mag; // deslocamento inicial, em células (y para baixo)
    const eixo = unitario([oy, ox, sorteio(-0.35, 0.35)]);
    const atraso = l.reduzido ? 0 : Math.random() * 90;
    const dur = l.reduzido ? l.tRolar : T_ROLAR - atraso - Math.random() * 110;
    return {
      tipo, geo, rot, Rf, ox, oy, eixo, atraso, dur,
      theta0: Math.PI * 2 * sorteio(1.1, 1.9),
      cor: PAL[s.tom] || PAL.sangue,
      apagado: s.apagado, f: s.f,
      sublinhar: geo.faces.length >= 10,
      destacar: false, x: 0, y: 0, raio: 0
    };
  }

  function iniciar(l) {
    garantirDom();
    medidas.clear(); // a fonte web pode ter carregado desde o último lance
    l.reduzido = menosMovimento();
    l.t = 0;
    l.fase = 'rolando';
    l.tRolar = l.reduzido ? T_SURGIR : T_ROLAR;
    l.tParado = T_PARADO;
    l.render = l.specs.map(s => prepararDado(s, l));
    if (l.destaque) { // o brilho vai no d20 que valeu, se houver; senão em todos os dados que valeram
      const validos = l.render.filter(d => !d.apagado);
      const d20 = validos.filter(d => d.f === 20);
      for (const d of (d20.length ? d20 : validos)) d.destacar = true;
    }
    atual = l;
    lancesMostrados++;
    rajada++;
    diagramar(l);
    dom.legenda.classList.remove('d3d-vis', 'd3d-crit', 'd3d-falha');
    mostrarCamada();
    ultimo = agoraMs();
    desenhar();
    agendar();
    armarVigia();
  }

  /* Layout: fileiras equilibradas, centradas; a célula encolhe com a quantidade. Uma margem extra no canvas
     (compensada por margem negativa) deixa espaço para a queda, a sombra e o brilho sem cortar. */
  function diagramar(l) {
    const vw = Math.max(240, window.innerWidth || 800), vh = Math.max(240, window.innerHeight || 600);
    const n = l.render.length + (l.extra > 0 ? 1 : 0);
    const maxW = Math.min(vw - 24, 780), maxH = Math.min(vh * 0.56, 520);
    const teto = n === 1 ? 176 : n === 2 ? 156 : 128;
    let melhor = null;
    for (let r = 1; r <= n; r++) {
      const porLinha = Math.ceil(n / r);
      const cel = Math.min(teto, maxW / (porLinha + 0.3), maxH / (r + 0.3));
      if (!melhor || cel > melhor.cel + 0.5) melhor = { r, porLinha, cel };
    }
    const { r, porLinha } = melhor, cel = Math.floor(melhor.cel);
    const M = Math.ceil(cel * 0.75);
    const W = Math.ceil(porLinha * cel), H = Math.ceil(r * cel);
    const Wc = W + 2 * M, Hc = H + 2 * M;
    const dpr = Math.min(3, Math.max(1, (typeof window !== 'undefined' && window.devicePixelRatio) || 1));
    const tela = dom.tela;
    tela.width = Math.round(Wc * dpr);
    tela.height = Math.round(Hc * dpr);
    tela.style.width = Wc + 'px';
    tela.style.height = Hc + 'px';
    tela.style.margin = `${-M}px ${-M}px ${-M + 8}px`;
    dom.dpr = tela.width / Wc;
    const base = Math.floor(n / r), resto = n % r;
    const pos = [];
    for (let i = 0; i < r; i++) {
      const m = base + (i < resto ? 1 : 0);
      for (let j = 0; j < m; j++) pos.push([M + W / 2 + (j - (m - 1) / 2) * cel, M + (i + 0.5) * cel]);
    }
    l.cel = cel;
    l.render.forEach((d, i) => { d.x = pos[i][0]; d.y = pos[i][1]; d.raio = cel * 0.42 * (TAMANHO[d.tipo] || 1); });
    l.maisPos = l.extra > 0 ? pos[n - 1] : null;
  }

  /* ---------- Laço de animação (só existe enquanto há lance) ---------- */
  function agendar() { if (atual && !rafId) rafId = window.requestAnimationFrame(quadro); }
  function pararLaco() {
    try { if (rafId) window.cancelAnimationFrame(rafId); } catch (e) { /* nada */ }
    rafId = 0;
    try { clearTimeout(vigiaId); } catch (e) { /* nada */ }
    vigiaId = 0;
  }
  function quadro(agora) {
    rafId = 0;
    try { passo(agora, true); } catch (e) { falhaSegura(e); return; }
    agendar();
  }
  /* Vigia: se o navegador parar de entregar quadros (aba em segundo plano, iframe escondido), o tempo anda mesmo assim. */
  function armarVigia() {
    if (vigiaId) return;
    vigiaId = setTimeout(function vigiar() {
      vigiaId = 0;
      if (!atual) return;
      try { const agora = agoraMs(); if (agora - ultimo > 250) passo(agora, false); } catch (e) { falhaSegura(e); return; }
      armarVigia();
      agendar();
    }, 300);
  }

  function fatorTempo(l) {
    const n = fila.length; // lances esperando atrás deste
    let f = n > 6 ? 0.16 : n > 2 ? 0.45 : 1;
    if (rajada > 3 && f > 0.6) f = 0.6; // cauda de uma rajada longa não volta à velocidade cheia
    if (l.quem === 'inimigo') f *= 0.8;
    return f;
  }

  function passo(agora, limitarDt) {
    const l = atual;
    if (!l) return;
    let dt = agora - ultimo;
    if (!(dt >= 0)) dt = 0;
    if (limitarDt && dt > 64) dt = 64;
    ultimo = agora;
    l.t += dt / fatorTempo(l);
    if (l.fase === 'rolando' && l.t >= l.tRolar) {
      l.fase = 'parado';
      mostrarLegenda(l);
      chamarDepois(l); // assentou: o jogo já pode escrever o resultado no registro
      if (atual !== l) return; // o `depois` pulou ou mexeu na fila
    }
    if (l.fase === 'parado' && l.t >= l.tRolar + l.tParado) {
      atual = null;
      bombear(); // próximo lance ou esvazia
      return;
    }
    desenhar();
  }

  function mostrarLegenda(l) {
    const el = dom.legenda;
    el.textContent = l.legenda;
    el.classList.toggle('d3d-vazia', !l.legenda);
    el.classList.toggle('d3d-crit', l.destaque === 'crit');
    el.classList.toggle('d3d-falha', l.destaque === 'falha');
    if (l.legenda) el.classList.add('d3d-vis');
  }

  /* ---------- Pular ---------- */
  function pular() {
    try {
      const pend = [];
      if (atual) { pend.push(atual); atual = null; }
      while (fila.length) pend.push(fila.shift());
      pararLaco();
      for (const l of pend) chamarDepois(l); // em ordem; os que já assentaram não repetem
      if (!atual && !fila.length) esvaziou();
    } catch (e) { avisar('DADOS3D: erro ao pular', e); }
  }

  /* ---------- Desenho ---------- */
  function altura(p) { // altura acima da mesa (em raios): queda, um quique e um quiquinho
    if (p < 0.36) { const s = p / 0.36; return 1 - s * s; }
    if (p < 0.6) { const s = (p - 0.36) / 0.24; return 0.6 * s * (1 - s); }
    if (p < 0.74) { const s = (p - 0.6) / 0.14; return 0.16 * s * (1 - s); }
    return 0;
  }

  function desenhar() {
    const l = atual;
    if (!l || !dom) return;
    const g = dom.g, dpr = dom.dpr;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = 1;
    g.clearRect(0, 0, dom.tela.width, dom.tela.height);
    for (const d of l.render) desenharDado(g, d, l, dpr);
    if (l.maisPos) {
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.globalAlpha = limitar(l.t / 200, 0, 1);
      g.font = `400 ${Math.round(l.cel * 0.4)}px ${PAL.famTitulo}`;
      g.fillStyle = rgb(PAL.mais);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('+' + l.extra, l.maisPos[0], l.maisPos[1]);
    }
    g.globalAlpha = 1;
  }

  function desenharDado(g, d, l, dpr) {
    let p, alfa, h = 0, R = d.Rf, x = d.x, y = d.y, esc = 1;
    if (l.reduzido) { // sem tombo: a face aparece com um fade curto
      p = limitar(l.t / l.tRolar, 0, 1);
      alfa = p;
    } else {
      p = limitar((l.t - d.atraso) / d.dur, 0, 1);
      alfa = limitar(p / 0.07, 0, 1);
      h = altura(p);
      esc = 1 + 0.38 * h;
      const k = (1 - p) * (1 - p);
      x += d.ox * l.cel * k;
      y += d.oy * l.cel * k;
      const th = d.theta0 * Math.pow(1 - p, 2.4);
      if (th > 1e-4) R = mulM(rotEixo(d.eixo, th), d.Rf);
    }
    const assentado = p >= 1;
    const tAss = assentado ? l.t - (l.reduzido ? l.tRolar : d.atraso + d.dur) : -1;
    if (d.apagado && assentado) alfa *= 1 - 0.64 * limitar(tAss / T_APAGAR, 0, 1);
    if (alfa <= 0.001) return;
    const raio = d.raio * esc;
    g.globalAlpha = alfa;
    sombra(g, x, y, raio, h, dpr);
    if (d.destacar && assentado) brilho(g, x, y, raio, limitar(tAss / T_BRILHO, 0, 1), PAL.brilho[l.destaque], dpr);
    poliedro(g, d, R, x, y, raio, dpr, assentado);
  }

  function sombra(g, x, y, raio, h, dpr) {
    const ox = (0.1 + 0.42 * h) * raio, oy = (0.15 + 0.5 * h) * raio, r = raio * (1.02 + 0.3 * h), a = 0.55 * (1 - 0.6 * h);
    g.setTransform(dpr, 0, 0, dpr * 0.88, dpr * (x + ox), dpr * (y + oy));
    const gr = g.createRadialGradient(0, 0, r * 0.15, 0, 0, r);
    gr.addColorStop(0, `rgba(0,0,0,${a.toFixed(3)})`);
    gr.addColorStop(0.6, `rgba(0,0,0,${(a * 0.5).toFixed(3)})`);
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr;
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.fill();
  }

  function brilho(g, x, y, raio, k, cor, dpr) {
    if (!cor || k <= 0) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const R = raio * 1.5;
    const gr = g.createRadialGradient(x, y, raio * 0.4, x, y, R);
    gr.addColorStop(0, rgba(cor, 0.55 * k));
    gr.addColorStop(0.5, rgba(cor, 0.22 * k));
    gr.addColorStop(1, rgba(cor, 0));
    g.fillStyle = gr;
    g.beginPath();
    g.arc(x, y, R, 0, Math.PI * 2);
    g.fill();
  }

  function medir(g, txt) {
    const chave = PAL.fonteNum + '|' + txt;
    let m = medidas.get(chave);
    if (m) return m;
    const mt = g.measureText(txt);
    const w = mt.width || txt.length * 55;
    const fin = (v, r) => (typeof v === 'number' && isFinite(v) ? v : r);
    const esq = fin(mt.actualBoundingBoxLeft, w / 2), dir = fin(mt.actualBoundingBoxRight, w / 2);
    const asc = fin(mt.actualBoundingBoxAscent, 70), desc = fin(mt.actualBoundingBoxDescent, 0);
    m = { w: Math.max(1, esq + dir), dx: (esq - dir) / 2, asc, desc };
    medidas.set(chave, m);
    return m;
  }

  function poliedro(g, d, R, cx, cy, raio, dpr, assentado) {
    const geo = d.geo, cor = d.cor;
    const P = geo.vs.map(v => {
      const w = mulMV(R, v), k = CAM / (CAM - w[2]);
      return [cx + w[0] * raio * k, cy - w[1] * raio * k];
    });
    const proj = w => { const k = CAM / (CAM - w[2]); return [cx + w[0] * raio * k, cy - w[1] * raio * k]; };
    g.lineJoin = 'round';
    g.font = PAL.fonteNum;
    g.textAlign = 'center';
    g.textBaseline = 'alphabetic';
    const lw = Math.max(0.8, raio * 0.022);
    for (let fi = 0; fi < geo.faces.length; fi++) {
      const f = geo.faces[fi];
      const nw = mulMV(R, f.n), cw = mulMV(R, f.c);
      const olho = unitario([-cw[0], -cw[1], CAM - cw[2]]);
      const frente = dot3(nw, olho);
      if (frente <= 0) continue; // face de costas (o dado é convexo: não precisa ordenar por profundidade)
      const lam = Math.max(0, dot3(nw, LUZ));
      const I = cor.amb + (1 - cor.amb) * lam;
      const e = Math.pow(Math.max(0, dot3(nw, MEIO)), 28) * cor.esp; // brilho especular morno (luz de vela, não branca)
      const c = [cor.face[0] * I + e * 255, cor.face[1] * I + e * 232, cor.face[2] * I + e * 200].map(v => Math.min(255, v));
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.beginPath();
      f.idx.forEach((q, i) => (i ? g.lineTo(P[q][0], P[q][1]) : g.moveTo(P[q][0], P[q][1])));
      g.closePath();
      g.fillStyle = rgb(c);
      g.fill();
      g.lineWidth = lw;
      g.strokeStyle = cor.aresta;
      g.stroke();
      if (frente > 0.22) rotulo(g, d, f, d.rot[fi], R, proj, dpr, I, assentado);
    }
  }

  /* Número impresso: a transformação afim leva o plano do texto (x = direita da face, y = baixo) para a face projetada. */
  function rotulo(g, d, f, txt, R, proj, dpr, I, assentado) {
    if (!txt) return;
    const m = medir(g, txt);
    const hw = m.w / 200, hh = (m.asc + m.desc) / 200;
    const tam = (TEXTO[d.tipo] || 0.9) * f.rIn / Math.hypot(hw, hh); // a caixa do número cabe no círculo inscrito
    const c = mulMV(R, f.tc), r = mulMV(R, f.dir), u = mulMV(R, f.cima);
    const E = 0.02;
    const p0 = proj(c), pr = proj(soma3(c, esc3(r, E))), pb = proj(sub3(c, esc3(u, E)));
    const s = tam / 100 / E;
    g.setTransform(dpr * (pr[0] - p0[0]) * s, dpr * (pr[1] - p0[1]) * s, dpr * (pb[0] - p0[0]) * s, dpr * (pb[1] - p0[1]) * s, dpr * p0[0], dpr * p0[1]);
    const sub = d.sublinhar && (txt === '6' || txt === '9');
    const x = m.dx, yb = (m.asc - m.desc) / 2 - (sub ? 6 : 0);
    if (assentado) { g.fillStyle = d.cor.sulco; g.fillText(txt, x + 3, yb + 3); if (sub) g.fillRect(x - m.w * 0.34 + 3, yb + m.desc + 9, m.w * 0.68, 8); }
    const k = 0.62 + 0.38 * I;
    g.fillStyle = rgb([d.cor.tinta[0] * k, d.cor.tinta[1] * k, d.cor.tinta[2] * k]);
    g.fillText(txt, x, yb);
    if (sub) g.fillRect(x - m.w * 0.34, yb + m.desc + 6, m.w * 0.68, 8);
  }

  /* ---------- API ---------- */
  function lancar(opts) {
    let l;
    try { l = prepararLance(opts); } catch (e) {
      let dep = null;
      try { dep = opts && typeof opts.depois === 'function' ? opts.depois : null; } catch (x) { dep = null; }
      l = { depois: dep, specs: [], instantaneo: true, chamado: false };
    }
    try {
      fila.push(l);
      bombear();
    } catch (e) {
      avisar('DADOS3D: erro ao lançar', e);
      const i = fila.indexOf(l);
      if (i >= 0) fila.splice(i, 1);
      chamarDepois(l);
    }
  }

  function aoEsvaziar(fn) {
    if (typeof fn !== 'function') return;
    if (!ocupado()) { try { fn(); } catch (e) { avisar('DADOS3D: erro em aoEsvaziar', e); } return; }
    ouvintes.push(fn);
  }

  return {
    lancar,
    ocupado,
    pular,
    aoEsvaziar,
    get modo() { return modoAtual; },
    set modo(v) {
      if (!MODOS.includes(v)) return;
      modoAtual = v;
      gravarModo(v);
      if (v === 'desligado' && ocupado()) pular();
    }
  };
})();
