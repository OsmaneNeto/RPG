/* Crônicas de Vaelmor — o mapa do mundo aberto.
   O terreno é pintado em ladrilhos de 256 px, em sete níveis de detalhe gerados sob demanda a partir das
   mesmas funções de ruído do terreno (com oitavas extras quando aproxima) e guardados num cache. A cada
   quadro entram por cima, em vetor: marcas de terreno, névoa de guerra, estradas, rotas, nomes de regiões,
   comarcas e marcos (COMARCAS, se existir), lugares com nível de detalhe e rótulos sem sobreposição (até
   ~1.500, com índice espacial), e o grupo. Zoom de 1× a 12× (roda, pinça, botões e teclado) e arrasto com
   mouse ou dedo; nada fica animando sozinho: só se redesenha quando há interação ou ladrilho novo.

   API
     MAPA.W, MAPA.H                    tamanho do mundo em unidades-base (1200 × 760)
     MAPA.hash/ruido/fbm/terra/regiao  funções do terreno (mesma saída numérica de antes)
     MAPA.vista = { cx, cy, z }        centro normalizado (0..1) e zoom (1..12); sobrevive aos re-renders
     MAPA.montar()                     liga o canvas #mapa (chamar depois de cada render da aba do mapa)
     MAPA.desenhar()                   redesenha (também serve para resize)
     MAPA.centralizar(), MAPA.aproximar(fator), MAPA.limpar(), MAPA.stats
   Seleção: clique num lugar → UI.selMapa; num marco → UI.selPonto = { x, y, marco: nome };
   em qualquer outra terra → UI.selPonto = { x, y } (normalizado); no mar, limpa as duas. */
'use strict';

const MAPA = (() => {
  /* ---------- Medidas e utilidades ---------- */
  const W0 = 1200, H0 = 760;            // o mundo em unidades-base (o tamanho do mapa antigo)
  const TS = 256;                        // lado do ladrilho, em pixels
  const NMAX = 6;                        // nível máximo de detalhe: 32 px por unidade-base (zoom 12× em tela densa)
  const ZMIN = 1, ZMAX = 12;
  const SOBRE = 1.3;                     // quanto um nível pode ser ampliado antes de pedir o seguinte
  const GRADE = [4, 8, 8, 8, 8, 16, 32]; // passo (px) da grade de amostras exatas de terra e região, por nível
  const dens = n => 0.5 * 2 ** n;        // pixels do nível n por unidade-base
  const BW = 600, BH = 380;              // a base (nível 0) inteira: sempre pronta, serve de reserva
  const ESCURO = '#120f0e', OSSO = '#e8ddc9', OSSO_V = '#a89a86', LATAO = '#d4aa60';
  const F_SC = '"Alegreya Sans SC", "Alegreya Sans", "Segoe UI", sans-serif';
  const F_TIT = '"Pirata One", "UnifrakturCook", Georgia, serif';
  /* referências locais: no vm do teste de fumaça, buscar `Math` no global a cada pixel custa caro */
  const floor = Math.floor, sqrt = Math.sqrt, hypot = Math.hypot, abs = Math.abs, mmax = Math.max, mmin = Math.min, PI2 = Math.PI * 2;
  const agora = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());
  const temRAF = () => typeof requestAnimationFrame === 'function';
  const lim = (x, a, b) => (x < a ? a : x > b ? b : x);
  const suave = (a, b, x) => { const t = lim((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  /* ---------- Estado interno ---------- */
  const S = {
    ass: '', prep: null, base: null, baseT: null, baseF: null,
    ladrilhos: new Map(), fila: [], job: null, img: null, quadroN: 0, visiveis: 0,
    nevoa: null, revela: null, nevoaChave: '', visivel: null, indice: null, comarcas: null,
    glifos: new Map(), larguras: new Map(),
    cw: 0, ch: 0, r: 1, obs: null, botoes: null, dica: null, dicaVista: false, estilo: null, fontes: false,
    ponteiros: new Map(), gesto: null, pinca: null, ultimoToque: null, ultimaInteracao: -1e9,
    raf: 0, sujo: false, anim: null, ov: null, movTimer: 0, tAnim: 0, tMov: 0, naTela: true, reduzido: false, obsTela: null, ouvintes: false, alvos: [], rotaMemo: null, ultimoLocal: null, montadoEm: 0, esperaDesde: 0,
    stats: { fases: {}, baseCheia: 0, base: 0, nevoa: 0, primeiro: 0, quadro: 0, quadroMax: 0, ladrilhos: 0, msLadrilho: 0, msLadrilhoMax: 0, pronto: false, prontoEm: 0, nivel: 0, erros: 0 }
  };
  function erro(e) { S.stats.erros++; if (typeof console !== 'undefined' && console.error) console.error('Mapa:', e); }
  function seguro(fn) { try { return fn(); } catch (e) { erro(e); return undefined; } }

  /* ---------- Ruído rápido: a mesma aritmética de MAPA.hash/ruido/fbm, sem buscas de propriedade ---------- */
  const hashR = (x, y) => { let h = x * 374761393 + y * 668265263; h = (h ^ (h >> 13)) * 1274126177; return ((h ^ (h >> 16)) >>> 0) / 4294967295; };
  const sR = t => t * t * (3 - 2 * t);
  function ruidoR(x, y) {
    const xi = floor(x), yi = floor(y), xf = x - xi, yf = y - yi;
    const a = hashR(xi, yi), b = hashR(xi + 1, yi), c = hashR(xi, yi + 1), d = hashR(xi + 1, yi + 1);
    const u = sR(xf), v = sR(yf);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  function fbmR(x, y, o) { let t = 0, amp = 0.5, f = 1, n = 0; for (let i = 0; i < o; i++) { t += amp * ruidoR(x * f, y * f); n += amp; amp *= 0.5; f *= 2; } return t / n; }
  /* Ruído só visual (textura, manchas, grão): hash inteiro com Math.imul, várias vezes mais rápido. Não entra em
     terra nem em região, então não precisa bater com o ruído do jogo. */
  const imul = Math.imul;
  const hashV = (x, y) => { let h = imul(x, 0x27d4eb2d) ^ imul(y, 0x165667b1); h = imul(h ^ (h >>> 15), 0x2c1b3c6d); h ^= h >>> 12; h = imul(h, 0x297a2d39); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
  function ruidoV(x, y) {
    const xi = floor(x), yi = floor(y), xf = x - xi, yf = y - yi;
    const a = hashV(xi, yi), b = hashV(xi + 1, yi), c = hashV(xi, yi + 1), d = hashV(xi + 1, yi + 1);
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }

  /* Terra idêntica a MAPA.terra, calculando uma vez só os fbm que a original repete em cada círculo e ilha. */
  const CIRCULOS = [[0.24, 0.1, 0.1], [0.15, 0.36, 0.09], [0.19, 0.7, 0.09]];
  function terraR(P, u, v) {
    let t = 1 - ((u - P.cx) / P.rx) ** 2 - ((v - P.cy) / P.ry) ** 2;
    t += (fbmR(u * 6, v * 6, 4) - 0.5) * 0.45;
    const f9 = (fbmR(u * 9, v * 9, 3) - 0.5) * 0.5;
    for (let k = 0; k < 3; k++) { const q = CIRCULOS[k]; t = mmax(t, 1 - hypot(u - q[0], (v - q[1]) * 0.8) / q[2] + f9 - 0.15); }
    const il = P.il;
    if (il.length) { const f14 = (fbmR(u * 14, v * 14, 2) - 0.5) * 0.6; for (let k = 0; k < il.length; k += 3) t = mmax(t, 1 - hypot(u - il[k], v - il[k + 1]) / il[k + 2] + f14); }
    return t;
  }
  /* Região idêntica a MAPA.regiao (devolve o índice) e, em MARGEM, a distância aproximada até a fronteira
     com outra região (unidades normalizadas): serve para a faixa colorida e o traço das fronteiras. */
  let MARGEM = 0;
  function regM(P, u, v) {
    const wu = u + (fbmR(u * 5 + 11, v * 5, 3) - 0.5) * 0.09, wv = v + (fbmR(u * 5, v * 5 + 7, 3) - 0.5) * 0.09;
    const mins = P.mins; mins.fill(9);
    let d = 9, best = -1;
    for (let k = 0; k < P.ns; k++) {
      const dd = (wu - P.sx[k]) ** 2 + ((wv - P.sy[k]) * 1.15) ** 2;
      if (dd < d) { d = dd; best = k; }
      const r = P.sr[k]; if (dd < mins[r]) mins[r] = dd;
    }
    const ri = best < 0 ? P.bruma : P.sr[best];
    let d2 = 9; for (let r = 0; r < mins.length; r++) if (r !== ri && mins[r] < d2) d2 = mins[r];
    MARGEM = (sqrt(d2) - sqrt(d)) * 0.5;
    return ri;
  }

  /* ---------- Campo de textura ----------
     F = soma de oitavas de ruído com frequência 12·2^k e amplitude 0,55^k. As oitavas largas vão na grade de
     amostras (interpoladas); as finas são calculadas por pixel até o limite de nitidez de cada nível, então quem
     aproxima ganha detalhe novo em vez de borrão. As oitavas a partir de 96 ciclos também recortam a costa. */
  /* a: amplitude na costa (cai rápido, para o contorno não mudar com o nível); b: amplitude na textura e no relevo
     (cai mais devagar, para quem aproxima ver grão novo em vez de chapado) */
  const OCT = Array.from({ length: 11 }, (_, k) => ({ f: 12 * 2 ** k, a: 0.55 ** k / 2.2, b: 0.68 ** k / 2.4, ox: 17.31 * k + 3.7, oy: 29.13 * k + 8.9 }));
  const K_COSTA = 3, C_COSTA = 0.25;
  /* Parâmetros de cada nível: densidade d, passo g da grade, oitavas na grade [0, kg) e por pixel [kg, kp).
     O nível -1 é a prévia de 300×190 que aparece no primeiro quadro enquanto a base de verdade é pintada. */
  const INFO = new Map();
  function infoNivel(n) {
    let inf = INFO.get(n);
    if (inf) return inf;
    const d = n < 0 ? 0.25 : dens(n), g = n < 0 ? 4 : GRADE[n], gBase = g / d;
    let kg = 0; while (kg < OCT.length && W0 / (OCT[kg].f * gBase) >= 6) kg++;
    let kp = kg; while (kp < OCT.length && W0 * d / OCT[kp].f >= 3 && kp - kg < 3) kp++;
    INFO.set(n, inf = { d, g, kg, kp });
    return inf;
  }
  const OND = [-0.02, -0.045, -0.08];   // linhas de água paralelas à costa (valores de terra)

  /* ---------- Marcas de terreno por região: [tipo, probabilidade por célula, tamanho relativo à célula] ---------- */
  const ESTILOS = {
    durnhal: [['montanha', 0.8, 0.95]],
    ermo_branco: [['neve', 0.5, 0.95], ['pinheiro', 0.24, 0.5]],
    aelvarin: [['arvore', 0.86, 0.6]],
    brumafunda: [['tufo', 0.42, 0.42], ['lapide', 0.05, 0.34]],
    vale_putrido: [['tufo', 0.34, 0.42], ['cova', 0.1, 0.42]],
    terra_magra: [['sulco', 0.34, 0.55], ['espantalho', 0.035, 0.42]],
    planicie_rubra: [['espada', 0.24, 0.42], ['tufo', 0.12, 0.36]],
    cinzal: [['duna', 0.3, 0.6], ['brasa', 0.24, 0.22]],
    sahrim: [['duna', 0.56, 0.7]],
    limiar: [['espiral', 0.3, 0.45]],
    _: [['tufo', 0.12, 0.36]]
  };
  const RELEVO = { durnhal: 6, ermo_branco: 5, aelvarin: 2.4, sahrim: 3, cinzal: 2.4 };
  const PAPEL = [92, 78, 60];

  /* Prepara os dados do pintor. Muda quando o Limiar abre ou o TERRENO muda (mundo_2.js pode acrescentar ilhas
     e sementes); aí todos os caches são refeitos. */
  function preparar(conferirTerreno) {
    const T = typeof TERRENO !== 'undefined' ? TERRENO : null;
    if (!T || !T.sementes || !T.continente) return null;
    const aberto = !!(typeof G !== 'undefined' && G && G.flags && G.flags.limiar_aberto);
    let ass = S.ass;
    if (conferirTerreno || !S.prep) ass = (aberto ? 'L' : 'N') + JSON.stringify([T.continente, T.ilhas || [], T.sementes]);
    else if (S.prep.aberto !== aberto) ass = (aberto ? 'L' : 'N') + S.ass.slice(1);
    if (S.prep && ass === S.ass) return S.prep;
    S.ass = ass;
    S.ladrilhos.clear(); S.glifos.clear(); S.fila = []; S.job = null; S.base = null; S.baseCheia = false; S.nevoaChave = ''; S.rotaMemo = null; S.brilho = null;
    const nomes = [], idx = Object.create(null);
    const ri = nome => (nome in idx ? idx[nome] : (idx[nome] = nomes.push(nome) - 1));
    const sx = [], sy = [], sr = [];
    for (const [reg, pts] of Object.entries(T.sementes)) {
      ri(reg);
      const alvo = ri(reg === 'limiar' && !aberto ? 'planicie_rubra' : reg);
      for (const [x, y] of pts) { sx.push(x); sy.push(y); sr.push(alvo); }
    }
    const bruma = ri('brumafunda');
    const nr = nomes.length, tc = new Float32Array(nr * 3), relevo = new Float32Array(nr), est = [];
    for (let k = 0; k < nr; k++) {
      const R = typeof REGIOES !== 'undefined' && REGIOES[nomes[k]];
      const cor = R && R.cor ? MAPA.rgb(R.cor) : [88, 82, 72];
      for (let q = 0; q < 3; q++) tc[k * 3 + q] = cor[q] * 0.6 + PAPEL[q] * 0.4;   // aguada da região sobre o papel
      relevo[k] = RELEVO[nomes[k]] || 1.6;
      est.push(ESTILOS[nomes[k]] || ESTILOS._);
    }
    const il = [];
    for (const q of T.ilhas || []) il.push(q[0], q[1], q[2]);
    const c = T.continente;
    S.prep = { aberto, cx: c.cx, cy: c.cy, rx: c.rx, ry: c.ry, il, sx, sy, sr, ns: sx.length, mins: new Float64Array(nr), bruma, nomes, tc, relevo, est };
    return S.prep;
  }

  /* ---------- Pintor de terreno ----------
     Pinta w×h pixels do nível n a partir do pixel global (gi0, gj0) em `dados` (largura de linha `passo`).
     Primeiro uma grade de amostras exatas (terra, região e oitavas largas), depois linha a linha, por pixel:
     interpolação, oitavas finas, cor da região, relevo, faixa e traço de fronteira, costa e águas rasas.
     Devolve { passo(ate) }: avança até o instante `ate` (ms) e diz se terminou; assim nada trava a interação. */
  function pintura(P, dados, passo, w, h, gi0, gj0, n, guardaT, guardaF) {
    const { d, g, kg, kp } = infoNivel(n);
    const ga = floor(w / g) + 2, gb = floor(h / g) + 2, NN = ga * gb;
    const NT = new Float32Array(NN), NF = new Float32Array(NN), NH = new Float32Array(NN), NS = new Float32Array(NN), NM = new Float32Array(NN), NR = new Int16Array(NN);
    const iu = 1 / (d * W0), iv = 1 / (d * H0), C = w + 1;
    let tA = new Float32Array(C), tB = new Float32Array(C), fA = new Float32Array(C), fB = new Float32Array(C);
    const RR = new Int16Array(C), MM = new Float32Array(C), SS = new Float32Array(C);
    const tc = P.tc, rel = P.relevo;
    const ond = n <= 0 ? [0.14, 0.07, 0.03] : [0.22, 0.14, 0.08];
    const nn = mmax(0, n), banda = 7 * d, k900 = 900 * d, traco = 0.9 + 0.12 * nn, costa = 1.15 + 0.1 * nn;
    let fase = 0, b = 0, py = -1;

    function no(a, bb) {
      const gi = gi0 - 1 + a * g, gj = gj0 - 1 + bb * g;
      const u = (gi + 0.5) * iu, v = (gj + 0.5) * iv;
      const i = bb * ga + a, t = terraR(P, u, v);
      let f = 0, fh = 0;
      for (let k = 0; k < kg; k++) { const o = OCT[k], r = ruidoV(u * o.f + o.ox, v * o.f + o.oy) - 0.5; f += r * o.b; if (k >= K_COSTA) fh += r * o.a; }
      NT[i] = t; NF[i] = f; NH[i] = fh;
      NS[i] = 0.5 * ruidoV(u * 3 + 5.3, v * 3 + 1.7) + 0.3 * ruidoV(u * 7.1 + 2.2, v * 7.1 + 9.4) + 0.2 * ruidoV(u * 17.3 + 4.1, v * 17.3 + 0.6);
      if (t > -0.12) { NR[i] = regM(P, u, v); NM[i] = MARGEM; } else { NR[i] = -1; NM[i] = 1; }
    }

    function linha(py) {
      const ly = py + 1, bb = (ly / g) | 0, fy = (ly - bb * g) / g, gj = gj0 + py, v = (gj + 0.5) * iv, saida = py >= 0;
      for (let c = 0; c < C; c++) {
        const aa = (c / g) | 0, fx = (c - aa * g) / g;
        const i00 = bb * ga + aa, i10 = i00 + 1, i01 = i00 + ga, i11 = i01 + 1;
        const w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy), w01 = (1 - fx) * fy, w11 = fx * fy;
        const t = NT[i00] * w00 + NT[i10] * w10 + NT[i01] * w01 + NT[i11] * w11;
        let f = NF[i00] * w00 + NF[i10] * w10 + NF[i01] * w01 + NF[i11] * w11;
        let fh = NH[i00] * w00 + NH[i10] * w10 + NH[i01] * w01 + NH[i11] * w11;
        const gi = gi0 + c - 1, u = (gi + 0.5) * iu;
        for (let k = kg; k < kp; k++) { const o = OCT[k], r = ruidoV(u * o.f + o.ox, v * o.f + o.oy) - 0.5; f += r * o.b; if (k >= K_COSTA) fh += r * o.a; }
        const tv = t + C_COSTA * fh;
        tB[c] = tv; fB[c] = f;
        if (saida && c > 0) {
          SS[c] = NS[i00] * w00 + NS[i10] * w10 + NS[i01] * w01 + NS[i11] * w11;
          if (tv > -0.03) {
            const r0 = NR[i00];
            if (r0 >= 0 && r0 === NR[i10] && r0 === NR[i01] && r0 === NR[i11]) { RR[c] = r0; MM[c] = NM[i00] * w00 + NM[i10] * w10 + NM[i01] * w01 + NM[i11] * w11; }
            else { RR[c] = regM(P, u, v); MM[c] = MARGEM; }
          } else RR[c] = -1;
        }
      }
      if (saida) {
        const Y = (gj + 0.5) / d;
        for (let c = 1; c < C; c++) {
          const px = c - 1, gi = gi0 + px;
          const tv = tB[c], gx = tv - tB[c - 1], gy = tv - tA[c];
          const gr = sqrt(gx * gx + gy * gy) + 1e-7;
          const f = fB[c], df = (f - fB[c - 1]) + (f - fA[c]);
          const X = (gi + 0.5) / d, q = mmin(X, W0 - X, Y, H0 - Y);
          let mult = (0.76 + 0.38 * SS[c]) * (0.93 + 0.14 * hashV(gi, gj));
          if (q < 36) { const e = q / 36; mult *= 0.5 + 0.5 * e * (2 - e); }   // bordas queimadas do papel
          let R, Gg, B;
          if (tv > 0) {
            const ri = RR[c] < 0 ? P.bruma : RR[c], o3 = ri * 3;
            let sh = 1 + df * d * rel[ri]; sh = sh < 0.7 ? 0.7 : sh > 1.32 ? 1.32 : sh;
            let m = mult * sh * (0.9 + f * 0.85);
            if (tv < 0.03) m *= 0.74 + tv * 8.667;                 // sombra da terra junto à costa
            const mp = MM[c] * k900;
            if (mp < banda) m *= 0.8 + 0.2 * mp / banda;          // faixa pintada à mão ao longo da fronteira
            R = tc[o3] * m; Gg = tc[o3 + 1] * m; B = tc[o3 + 2] * m;
            if (mp < traco) { const al = (traco - mp) / traco * 0.42; R += (18 - R) * al; Gg += (13 - Gg) * al; B += (10 - B) * al; }
          } else {
            const fu = mmin(1, -tv / 0.075), m = (0.76 + 0.38 * SS[c]) * (0.97 + 0.06 * hashV(gi, gj)) * (q < 36 ? 0.5 + 0.5 * (q / 36) * (2 - q / 36) : 1) * (0.95 + f * 0.45);   // água com menos grão
            R = (47 - 27 * fu) * m; Gg = (57 - 30 * fu) * m; B = (59 - 27 * fu) * m;
            for (let o = 0; o < 3; o++) { const dl = abs(tv - OND[o]) / gr; if (dl < 1.25) { const al = (1.25 - dl) * ond[o]; R += (150 - R) * al; Gg += (166 - Gg) * al; B += (168 - B) * al; } }
          }
          const dc = abs(tv) / gr;                                   // traço de tinta da costa
          if (dc < costa) { const al = (dc < costa - 1 ? 1 : costa - dc) * 0.9; R += (15 - R) * al; Gg += (11 - Gg) * al; B += (9 - B) * al; }
          const o = (py * passo + px) * 4;
          dados[o] = R; dados[o + 1] = Gg; dados[o + 2] = B; dados[o + 3] = 255;
          if (guardaT) { guardaT[py * w + px] = tv; guardaF[py * w + px] = f; }
        }
      }
      let x = tA; tA = tB; tB = x; x = fA; fA = fB; fB = x;
    }

    return {
      passo(ate) {
        while (fase === 0) {
          for (let a = 0; a < ga; a++) no(a, b);
          if (++b >= gb) { fase = 1; break; }
          if (agora() > ate) return false;
        }
        while (py < h) {
          linha(py);
          if (++py >= h) return true;
          if (agora() > ate) return false;
        }
        return true;
      }
    };
  }

  function canvasNovo(w, h) {
    if (typeof document === 'undefined' || !document.createElement) return null;
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    return cv;
  }
  /* A base cobre o mundo inteiro e é a reserva enquanto os ladrilhos finos chegam. No primeiro quadro sai uma
     prévia de 300×190 (rápida); a base de 600×380 (nível 0) entra na fila de trabalho e a substitui. */
  const PW = 300, PH = 190;
  function gerarPrevia(P) {
    const t0 = agora();
    const cv = canvasNovo(PW, PH); if (!cv) return;
    const c = cv.getContext('2d');
    const img = c && c.createImageData ? c.createImageData(PW, PH) : null;
    const dados = img && img.data ? img.data : new Uint8ClampedArray(PW * PH * 4);
    const T = new Float32Array(PW * PH), F = new Float32Array(PW * PH);
    pintura(P, dados, PW, PW, PH, 0, 0, -1, T, F).passo(Infinity);
    if (img && c.putImageData) c.putImageData(img, 0, 0);
    S.base = cv; S.baseT = T; S.baseF = F; S.baseW = PW; S.baseH = PH; S.baseCheia = false; S.nevoaChave = '';
    S.stats.base = agora() - t0;
  }

  /* ---------- Ladrilhos ---------- */
  function ladrilhosEm(n, X0, X1, Y0, Y1, vw) {
    const d = dens(n), ni = Math.ceil(W0 * d / TS), nj = Math.ceil(H0 * d / TS);
    const i0 = lim(floor(X0 * d / TS), 0, ni - 1), i1 = lim(floor((X1 * d - 1e-6) / TS), 0, ni - 1);
    const j0 = lim(floor(Y0 * d / TS), 0, nj - 1), j1 = lim(floor((Y1 * d - 1e-6) / TS), 0, nj - 1);
    const cx = (S.cw / 2 - vw.ox) / vw.k * d / TS - 0.5, cy = (S.ch / 2 - vw.oy) / vw.k * d / TS - 0.5;
    const out = [];
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) out.push({ chave: n + '/' + i + '/' + j, n, i, j, dist: (i - cx) ** 2 + (j - cy) ** 2 });
    out.sort((a, b) => a.dist - b.dist);
    return out;
  }
  function desenharLadrilho(c, q, L, vw) {
    const d = dens(q.n), X0 = q.i * TS / d, Y0 = q.j * TS / d, X1 = X0 + L.cv.width / d, Y1 = Y0 + L.cv.height / d, r = S.r;
    const ax = Math.round((X0 * vw.k + vw.ox) * r), ay = Math.round((Y0 * vw.k + vw.oy) * r);
    const bx = Math.round((X1 * vw.k + vw.ox) * r), by = Math.round((Y1 * vw.k + vw.oy) * r);
    c.drawImage(L.cv, ax, ay, bx - ax, by - ay);
    L.uso = S.quadroN;
  }
  /* Gera ladrilhos da fila até o instante `ate`; devolve quantos ficaram prontos. */
  function trabalhar(ate) {
    let novos = 0;
    const P = S.prep; if (!P) return 0;
    if (!S.img) { const cv = canvasNovo(1, 1), c = cv && cv.getContext('2d'); S.img = c && c.createImageData ? c.createImageData(TS, TS) : null; if (!S.img || !S.img.data) { S.fila = []; return 0; } }
    while (agora() < ate) {
      if (!S.job) {
        let q; do { q = S.fila.shift(); } while (q && (q.base ? S.baseCheia : S.ladrilhos.has(q.chave)));
        if (!q) break;
        if (q.base) {
          if (!S.imgBase) { const cv = canvasNovo(1, 1), c = cv && cv.getContext('2d'); S.imgBase = c && c.createImageData ? c.createImageData(BW, BH) : { data: new Uint8ClampedArray(BW * BH * 4) }; }
          const T = new Float32Array(BW * BH), F = new Float32Array(BW * BH);
          S.job = { q, w: BW, h: BH, ms: 0, T, F, p: pintura(P, S.imgBase.data, BW, BW, BH, 0, 0, 0, T, F) };
        } else {
          const d = dens(q.n), w = mmin(TS, W0 * d - q.i * TS), h = mmin(TS, H0 * d - q.j * TS);
          S.job = { q, w, h, ms: 0, p: pintura(P, S.img.data, TS, w, h, q.i * TS, q.j * TS, q.n, null, null) };
        }
      }
      const t1 = agora(), feito = S.job.p.passo(ate);
      S.job.ms += agora() - t1;
      if (!feito) break;
      const { q, w, h, ms } = S.job;
      if (q.base) {
        const cv = canvasNovo(BW, BH), c = cv && cv.getContext('2d');
        if (c && c.putImageData) c.putImageData(S.imgBase, 0, 0);
        S.base = cv; S.baseT = S.job.T; S.baseF = S.job.F; S.baseW = BW; S.baseH = BH; S.baseCheia = true;
        S.stats.baseCheia = ms; S.job = null; novos++;   // a névoa (300×190) não precisa ser refeita
        continue;
      }
      const cv = canvasNovo(w, h), c = cv && cv.getContext('2d');
      if (c && c.putImageData) c.putImageData(S.img, 0, 0, 0, 0, w, h);
      S.ladrilhos.set(q.chave, { cv, uso: S.quadroN });
      const st = S.stats; st.ladrilhos++; st.msLadrilho += (ms - st.msLadrilho) / mmin(st.ladrilhos, 50); st.msLadrilhoMax = mmax(st.msLadrilhoMax, ms);
      S.job = null; novos++;
    }
    const limite = mmax(140, S.visiveis * 3);
    if (S.ladrilhos.size > limite) {
      const velhos = [...S.ladrilhos.entries()].filter(([, L]) => L.uso < S.quadroN - 1).sort((a, b) => a[1].uso - b[1].uso);
      for (let q = 0; q < velhos.length && S.ladrilhos.size > limite * 0.8; q++) S.ladrilhos.delete(velhos[q][0]);
    }
    return novos;
  }

  /* ---------- Névoa de guerra ----------
     Um campo de revelação numa grade de 150×95 (8 unidades-base por célula): um disco em volta de cada lugar
     descoberto (maior nos visitados, menor nos pontos procedurais) e discos ao longo do rastro do grupo, sempre
     pelo máximo. Vira uma imagem de 600×380 com a borda quebrada por ruído; no escuro, o contorno do continente
     continua visível de leve. Também sai a faixa da borda, que a camada de movimento faz "respirar".
     Só é refeita quando descobertos, visitados, rastro ou a base mudam. */
  const RW = 150, RH = 95, RC = W0 / RW;
  const FW = 300, FH = 190;   // resolução da imagem da névoa (a borda é macia: não precisa de mais)
  const R_DESC = 85, R_VISIT = 120, R_DIN = 55, R_DIN_VISIT = 80, R_RASTRO = 55;
  /* Quanto o ponto (u, v) está revelado, de 0 a 1 (sem máscara, por exemplo fora do navegador: tudo visível). */
  function revelado(u, v) {
    const V = S.visivel;
    if (!V) return 1;
    const x = floor(u * FW), y = floor(v * FH);
    if (x < 0 || y < 0 || x >= FW || y >= FH) return 0;
    return V[y * FW + x] / 255;
  }
  function rastroValido() { return (Array.isArray(G.rastro) ? G.rastro : []).filter(p => p && typeof p[0] === 'number' && typeof p[1] === 'number'); }
  function construirNevoa() {
    const rs = rastroValido(), u = rs[rs.length - 1];
    const desc = Object.keys(G.descobertos || {}), vis = Object.keys(G.visitados || {});
    const chave = desc.length + ':' + desc[desc.length - 1] + '|' + vis.length + ':' + vis[vis.length - 1] + '|' + rs.length + (u ? ':' + u[0] + ',' + u[1] : '');
    if (S.nevoa && S.nevoaChave === chave) return;
    if (!S.baseT) return;
    const t0 = agora();
    S.nevoaChave = chave;
    /* campo de revelação */
    const RF = S.campo && S.campo.length === RW * RH ? S.campo.fill(0) : (S.campo = new Float32Array(RW * RH));
    const disco = (cx, cy, r, plato) => {
      const rc = r / RC, x0 = mmax(0, floor(cx - rc)), x1 = mmin(RW - 1, Math.ceil(cx + rc)), y0 = mmax(0, floor(cy - rc)), y1 = mmin(RH - 1, Math.ceil(cy + rc));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const q = hypot(x + 0.5 - cx, y + 0.5 - cy) / rc; if (q >= 1) continue;
        const val = q < plato ? 1 : (1 - q) / (1 - plato), i = y * RW + x;
        if (val > RF[i]) RF[i] = val;
      }
    };
    for (const id of desc) {
      const L = LOCAIS[id]; if (!L || typeof L.x !== 'number' || typeof L.y !== 'number') continue;
      const visto = G.visitados && G.visitados[id];
      disco(L.x * RW, L.y * RH, L.din ? (visto ? R_DIN_VISIT : R_DIN) : visto ? R_VISIT : R_DESC, 0.3);
    }
    for (let q = 0; q < rs.length; q++) {
      const a = rs[q], b = rs[q + 1] || a, passos = mmax(1, Math.ceil(hypot((b[0] - a[0]) * RW, (b[1] - a[1]) * RH)));
      for (let s = 0; s < passos; s++) { const f = s / passos; disco((a[0] + (b[0] - a[0]) * f) * RW, (a[1] + (b[1] - a[1]) * f) * RH, R_RASTRO, 0.45); }
    }
    /* imagem da névoa e faixa da borda, em 300×190 (amostra a base, seja a prévia ou a cheia) */
    if (!S.nevoa) S.nevoa = canvasNovo(FW, FH);
    if (!S.borda) S.borda = canvasNovo(FW, FH);
    if (!S.contorno) S.contorno = canvasNovo(FW, FH);
    const cn = S.nevoa && S.nevoa.getContext('2d'), cb = S.borda && S.borda.getContext('2d'), cc = S.contorno && S.contorno.getContext('2d');
    if (!cn || !cb || !cc || !cn.createImageData) return;
    const out = cn.createImageData(FW, FH), ob = cb.createImageData(FW, FH), oc = cc.createImageData(FW, FH);
    if (!out || !out.data || !ob || !ob.data || !oc || !oc.data) return;
    const o = out.data, oB = ob.data, oC = oc.data, T = S.baseT, F = S.baseF, sw = S.baseW, passo = sw / FW;
    const V = S.visivel && S.visivel.length === FW * FH ? S.visivel : (S.visivel = new Uint8Array(FW * FH));
    let tAnt = new Float32Array(FW), tAtu = new Float32Array(FW);
    for (let y = 0; y < FH; y++) {
      const fy = (y + 0.5) / 2 - 0.5, ry = lim(floor(fy), 0, RH - 2), ay = lim(fy - ry, 0, 1), lb = floor(y * passo) * sw;
      for (let x = 0; x < FW; x++) {
        const i = y * FW + x, i4 = i * 4, ib = lb + floor(x * passo), t = T[ib];
        tAtu[x] = t;
        const fx = (x + 0.5) / 2 - 0.5, rx = lim(floor(fx), 0, RW - 2), ax = lim(fx - rx, 0, 1), j = ry * RW + rx;
        const rv = (RF[j] * (1 - ax) + RF[j + 1] * ax) * (1 - ay) + (RF[j + RW] * (1 - ax) + RF[j + RW + 1] * ax) * ay;
        let q = (rv + F[ib] * 0.45 - 0.2) / 0.45; q = q < 0 ? 0 : q > 1 ? 1 : q;
        const vis = q * q * (3 - 2 * q);
        V[i] = vis * 255;
        oB[i4] = 8; oB[i4 + 1] = 7; oB[i4 + 2] = 6; oB[i4 + 3] = vis * (1 - vis) * 1020;
        if (vis >= 0.999) { o[i4 + 3] = 0; continue; }
        const gx = x > 0 ? t - tAtu[x - 1] : 0, gy = y > 0 ? t - tAnt[x] : 0;
        const dc = abs(t) / (sqrt(gx * gx + gy * gy) + 1e-7);
        const cont = dc < 1.1 ? (dc < 0.4 ? 1 : (1.1 - dc) / 0.7) : 0;
        o[i4] = 13; o[i4 + 1] = 11; o[i4 + 2] = 9; o[i4 + 3] = (t > 0 ? 0.87 : 0.93) * (1 - vis) * 255;
        if (cont > 0) { oC[i4] = 92; oC[i4 + 1] = 80; oC[i4 + 2] = 62; oC[i4 + 3] = cont * (1 - vis) * 150; }
      }
      const tr = tAnt; tAnt = tAtu; tAtu = tr;
    }
    cn.putImageData(out, 0, 0); cb.putImageData(ob, 0, 0); cc.putImageData(oc, 0, 0);
    S.stats.nevoa = agora() - t0;
  }

  /* ---------- Marcas de terreno (vetor, por cima dos ladrilhos) ----------
     Em postos: o posto r tem uma célula a cada 96/2^r unidades-base e marcas desse tamanho. A cada zoom
     aparecem os postos cujo espaçamento na tela fica entre ~12 e ~96 px (com transição suave), então as
     montanhas grandes cedem lugar às pequenas ao aproximar. Um glifo some se encosta num do posto acima. */
  const G_ESP0 = 96, G_POSTOS = 7;
  function glifo(P, r, i, j) {
    const chave = (r * 4096 + i) * 4096 + j;
    let gl = S.glifos.get(chave);
    if (gl !== undefined) return gl;
    gl = null;
    const s = G_ESP0 / 2 ** r;
    const h1 = hashR(i * 7 + r * 131 + 1, j * 13 + 5), h2 = hashR(j * 11 + r * 71 + 3, i * 5 + 17), h3 = hashR(i + 919 * r, j + 37), h4 = hashR(j + 419 * r + 7, i + 3);
    const x = (i + 0.5 + (h1 - 0.5) * 0.7) * s, y = (j + 0.5 + (h2 - 0.5) * 0.7) * s;
    if (x > 6 && y > 6 && x < W0 - 6 && y < H0 - 6) {
      const u = x / W0, v = y / H0, t = terraR(P, u, v);
      if (t > 0.045) {
        const ri = regM(P, u, v), m = MARGEM * 900;
        let acc = 0;
        for (const [tipo, p, tam] of P.est[ri]) {
          acc += p;
          if (h3 < acc) { const z = s * tam * (0.78 + 0.4 * h4); if (m > z * 0.55) gl = { x, y, tipo, tam: z, h: h4 }; break; }
        }
      } else if (t < -0.07 && h3 < 0.1) gl = { x, y, tipo: 'onda', tam: s * 0.42 * (0.8 + 0.4 * h4), h: h4 };
      if (gl) for (let rr = r - 1; rr >= mmax(0, r - 2) && gl; rr--) {
        const sp = G_ESP0 / 2 ** rr, ci = floor(x / sp - 0.5), cj = floor(y / sp - 0.5);
        for (let jj = cj; jj <= cj + 1 && gl; jj++) for (let ii = ci; ii <= ci + 1 && gl; ii++) {
          if (ii < 0 || jj < 0) continue;
          const pg = glifo(P, rr, ii, jj);
          if (pg && hypot(pg.x - x, (pg.y - y) * 1.3) < (pg.tam + gl.tam) * 0.5) gl = null;
        }
      }
    }
    if (S.glifos.size > 120000) S.glifos.clear();
    S.glifos.set(chave, gl);
    return gl;
  }
  const TRACO = { tufo: 'rgba(14,12,9,0.62)', lapide: 'rgba(200,190,170,0.6)', cova: 'rgba(14,12,9,0.55)', sulco: 'rgba(20,15,10,0.5)', espantalho: 'rgba(14,10,8,0.72)', espada: 'rgba(22,12,10,0.7)', duna: 'rgba(26,18,11,0.55)', espiral: 'rgba(176,128,196,0.5)', onda: 'rgba(168,184,190,0.26)', brasa: 'rgba(214,96,44,0.7)' };
  const TRACOS = {
    tufo(c, x, y, z, h) { c.moveTo(x - z * 0.5, y); c.lineTo(x + z * 0.5, y); c.moveTo(x - z * 0.26, y); c.lineTo(x - z * 0.4, y - z * 0.42); c.moveTo(x, y); c.lineTo(x + (h - 0.5) * z * 0.2, y - z * 0.62); c.moveTo(x + z * 0.26, y); c.lineTo(x + z * 0.4, y - z * 0.42); },
    lapide(c, x, y, z) { c.moveTo(x, y); c.lineTo(x, y - z); c.moveTo(x - z * 0.3, y - z * 0.7); c.lineTo(x + z * 0.3, y - z * 0.7); },
    cova(c, x, y, z) { c.moveTo(x - z * 0.5, y); c.quadraticCurveTo(x, y - z * 0.55, x + z * 0.5, y); },
    sulco(c, x, y, z, h) {
      const a = (h - 0.5) * 0.7, ca = Math.cos(a) * z * 0.5, sa = Math.sin(a) * z * 0.5;
      for (let q = -1; q <= 1; q++) { const ox = -sa * 0.5 * q, oy = ca * 0.5 * q; c.moveTo(x - ca + ox, y - z * 0.3 - sa + oy); c.lineTo(x + ca + ox, y - z * 0.3 + sa + oy); }
    },
    espantalho(c, x, y, z) { c.moveTo(x, y); c.lineTo(x, y - z * 0.82); c.moveTo(x - z * 0.4, y - z * 0.62); c.lineTo(x + z * 0.4, y - z * 0.62); c.moveTo(x + z * 0.12, y - z * 0.92); c.arc(x, y - z * 0.92, z * 0.12, 0, PI2); },
    espada(c, x, y, z, h) { const i = (h - 0.5) * z * 0.35; c.moveTo(x, y); c.lineTo(x + i, y - z); c.moveTo(x + i * 0.72 - z * 0.22, y - z * 0.72); c.lineTo(x + i * 0.72 + z * 0.22, y - z * 0.72); },
    duna(c, x, y, z) { c.moveTo(x - z * 0.5, y); c.quadraticCurveTo(x - z * 0.1, y - z * 0.42, x + z * 0.5, y - z * 0.06); c.moveTo(x - z * 0.12, y - z * 0.04); c.quadraticCurveTo(x + z * 0.15, y - z * 0.2, x + z * 0.36, y - z * 0.02); },
    espiral(c, x, y, z) { c.moveTo(x + z * 0.4, y - z * 0.4); c.arc(x, y - z * 0.4, z * 0.4, 0, Math.PI * 1.5); c.moveTo(x + z * 0.18, y - z * 0.4); c.arc(x, y - z * 0.4, z * 0.18, 0, Math.PI * 1.3); },
    onda(c, x, y, z) { c.moveTo(x - z * 0.5, y); c.quadraticCurveTo(x - z * 0.25, y - z * 0.22, x, y); c.quadraticCurveTo(x + z * 0.25, y - z * 0.22, x + z * 0.5, y); },
    brasa(c, x, y, z) { const r = mmax(1, z * 0.2); c.moveTo(x + r, y - r); c.arc(x, y - r, r, 0, PI2); }
  };
  function monte(c, x, y, z, h, luz, sombra, neve) {
    const w = z, a = z * (0.5 + 0.22 * h), px = x + (h - 0.5) * w * 0.18, topo = y - a, xe = x - w / 2, xd = x + w / 2;
    c.beginPath(); c.moveTo(xe, y); c.quadraticCurveTo(px - w * 0.2, topo + a * 0.25, px, topo); c.quadraticCurveTo(px + w * 0.18, topo + a * 0.3, xd, y); c.closePath();
    c.fillStyle = luz; c.fill();
    c.beginPath(); c.moveTo(px, topo); c.quadraticCurveTo(px + w * 0.18, topo + a * 0.3, xd, y); c.lineTo(px + w * 0.06, y); c.quadraticCurveTo(px + w * 0.02, topo + a * 0.55, px, topo);
    c.fillStyle = sombra; c.fill();
    if (neve) {
      c.beginPath(); c.moveTo(px, topo); c.lineTo(px - w * 0.14, topo + a * 0.3); c.lineTo(px - w * 0.05, topo + a * 0.24); c.lineTo(px + w * 0.02, topo + a * 0.36); c.lineTo(px + w * 0.1, topo + a * 0.26); c.closePath();
      c.fillStyle = neve; c.fill();
    }
    const lw = lim(z / 20, 0.8, 1.7);
    c.beginPath(); c.moveTo(xe, y); c.quadraticCurveTo(px - w * 0.2, topo + a * 0.25, px, topo); c.quadraticCurveTo(px + w * 0.18, topo + a * 0.3, xd, y);
    if (z > 24) for (let q = 1; q <= 3; q++) { const hx = px + w * (0.04 + 0.085 * q); c.moveTo(hx, topo + a * (0.3 + 0.13 * q)); c.lineTo(hx - w * 0.04, y - a * 0.06); }
    c.strokeStyle = 'rgba(12,9,8,0.85)'; c.lineWidth = lw; c.stroke();
  }
  const INDIV = {
    montanha(c, x, y, z, h) { monte(c, x, y, z, h, 'rgba(124,119,116,0.96)', 'rgba(22,19,20,0.55)', null); },
    neve(c, x, y, z, h) { monte(c, x, y, z, h, 'rgba(128,134,140,0.96)', 'rgba(30,38,48,0.55)', 'rgba(206,214,220,0.82)'); },
    arvore(c, x, y, z, h) {
      const r = z * (0.32 + 0.08 * h), cy = y - r * 1.2, lw = lim(z / 18, 0.8, 1.6);
      c.beginPath(); c.moveTo(x, y); c.lineTo(x, cy + r * 0.6); c.strokeStyle = 'rgba(14,10,8,0.85)'; c.lineWidth = lw; c.stroke();
      c.beginPath(); c.arc(x, cy, r, 0, PI2); c.fillStyle = 'rgba(32,48,34,0.97)'; c.fill(); c.stroke();
      if (z > 10) { c.beginPath(); c.arc(x - r * 0.22, cy - r * 0.2, r * 0.55, Math.PI * 1.02, Math.PI * 1.72); c.strokeStyle = 'rgba(128,156,108,0.4)'; c.stroke(); }
    },
    pinheiro(c, x, y, z) {
      const w = z * 0.34;
      c.beginPath(); c.moveTo(x, y - z); c.lineTo(x + w, y - z * 0.18); c.lineTo(x - w, y - z * 0.18); c.closePath();
      c.fillStyle = 'rgba(30,42,42,0.96)'; c.fill(); c.strokeStyle = 'rgba(12,9,8,0.85)'; c.lineWidth = lim(z / 18, 0.7, 1.4); c.stroke();
      c.beginPath(); c.moveTo(x, y - z * 0.18); c.lineTo(x, y); c.stroke();
    }
  };
  function desenharGlifos(c, P, vw, disp) {
    const k = vw.k;
    const X0 = mmax(0, -vw.ox / k), X1 = mmin(W0, (S.cw - vw.ox) / k), Y0 = mmax(0, -vw.oy / k), Y1 = mmin(H0, (S.ch - vw.oy) / k);
    if (X1 <= X0 || Y1 <= Y0) return;
    const indiv = [], lotes = new Map();
    for (let r = 0; r < G_POSTOS; r++) {
      const s = G_ESP0 / 2 ** r, esp = s * k;
      const alfa = suave(12, 19, esp) * (1 - suave(66, 96, esp));
      if (alfa < 0.03) continue;
      const i0 = mmax(0, floor(X0 / s) - 1), i1 = mmin(Math.ceil(W0 / s), floor(X1 / s) + 1);
      const j0 = mmax(0, floor(Y0 / s) - 1), j1 = mmin(Math.ceil(H0 / s), floor(Y1 / s) + 2);
      if ((i1 - i0 + 1) * (j1 - j0 + 1) > 12000) continue;
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const gl = glifo(P, r, i, j); if (!gl) continue;
        const z = gl.tam * k, x = gl.x * k + vw.ox, y = gl.y * k + vw.oy;
        if (x + z < 0 || x - z > S.cw || y < 0 || y - z > S.ch) continue;
        if (disp.ocup.hit(x - z * 0.45, y - z * 0.9, x + z * 0.45, y)) continue;
        if (INDIV[gl.tipo]) indiv.push([y, x, z, gl, alfa]);
        else {
          const ch = gl.tipo + r;
          let l = lotes.get(ch);
          if (!l) lotes.set(ch, l = { tipo: gl.tipo, alfa, z: s * k * 0.5, itens: [] });
          l.itens.push(x, y, z, gl.h);
        }
      }
    }
    c.lineCap = 'round'; c.lineJoin = 'round'; c.setLineDash([]);
    for (const l of lotes.values()) {
      const fn = TRACOS[l.tipo]; if (!fn) continue;
      c.globalAlpha = l.alfa; c.beginPath();
      for (let q = 0; q < l.itens.length; q += 4) fn(c, l.itens[q], l.itens[q + 1], l.itens[q + 2], l.itens[q + 3]);
      if (l.tipo === 'brasa') { c.fillStyle = TRACO.brasa; c.fill(); }
      else { c.strokeStyle = TRACO[l.tipo] || TRACO.tufo; c.lineWidth = lim(l.z / 14, 0.7, 1.5); c.stroke(); }
    }
    indiv.sort((a, b) => a[0] - b[0]);
    for (const [y, x, z, gl, alfa] of indiv) { c.globalAlpha = alfa; INDIV[gl.tipo](c, x, y, z, gl.h); }
    c.globalAlpha = 1;
  }

  /* ---------- Lugares: nível de detalhe e disputa por espaço ----------
     Até ~1.500 lugares descobertos: um índice espacial (células de 40 unidades-base) entrega só os que estão na
     tela, e a disputa por espaço usa uma grade de 32 px na tela, sem comparar todos contra todos.
     Camadas × faixas de zoom (afastado, médio, perto, bem perto):
       0 capitais e cidades: ícone e nome sempre;  1 demais lugares feitos à mão: ponto de longe, nome a partir do médio;
       2 pontos procedurais (din): aparecem como ponto no médio, nome de perto;  3 tipo ermo: só de perto.
     pr: prioridade na disputa (menor ganha). esc: escala do ícone. */
  const TIPOS = {
    cidade: { pr: 3, esc: 1.15 }, porto: { pr: 4, esc: 1 },
    palacio: { pr: 5, esc: 1.05 }, vila: { pr: 6, esc: 1 }, fortaleza: { pr: 7, esc: 1 }, templo: { pr: 8, esc: 1 },
    masmorra: { pr: 9, esc: 0.95 }, ruina: { pr: 9, esc: 0.95 }, marco: { pr: 10, esc: 0.9 },
    aldeia: { pr: 11, esc: 0.92 }, santuario: { pr: 12, esc: 0.9 }, acampamento: { pr: 12, esc: 0.9 },
    cemiterio: { pr: 12, esc: 0.9 }, campo_batalha: { pr: 12, esc: 0.9 }, caverna: { pr: 12, esc: 0.9 },
    torre: { pr: 12, esc: 0.9 }, ponte: { pr: 13, esc: 0.88 }, forca: { pr: 13, esc: 0.9 },
    poco: { pr: 13, esc: 0.88 }, moinho: { pr: 13, esc: 0.9 },
    ermo: { pr: 16, esc: 0.8 }, _: { pr: 14, esc: 0.9 }
  };
  const REPS = [['nome', 'nome', 'nome', 'nome'], ['ponto', 'nome', 'nome', 'nome'], [null, 'ponto', 'nome', 'nome'], [null, null, 'ponto', 'nome']];
  const FAIXAS = [1.4, 2.6, 5];     // limites de e (escala relativa ao desktop em 1×) entre as faixas
  const faixaDe = e => (e < FAIXAS[0] ? 0 : e < FAIXAS[1] ? 1 : e < FAIXAS[2] ? 2 : 3);
  function camada(L) { return L.capital || L.tipo === 'cidade' ? 0 : L.tipo === 'ermo' ? 3 : L.din ? 2 : 1; }
  function largura(c, fonte, txt, tam, esp = 0.4) {   // esp: o letterSpacing em uso (entra na chave do cache)
    const ch = fonte + '|' + esp + '|' + txt;
    let w = S.larguras.get(ch);
    if (w === undefined) {
      c.font = fonte;
      const m = c.measureText ? c.measureText(txt) : null;
      w = m && typeof m.width === 'number' ? m.width : txt.length * tam * 0.55;
      if (S.larguras.size > 12000) S.larguras.clear();
      S.larguras.set(ch, w);
    }
    return w;
  }
  const cruza = (a, x0, y0, x1, y1) => a[0] < x1 && a[2] > x0 && a[1] < y1 && a[3] > y0;
  /* Grade de retângulos na tela (células de 32 px): colisão de ícones, rótulos e marcas em tempo quase constante. */
  function novaGrade() {
    const m = new Map();
    const chave = (gx, gy) => (gy + 64) * 8192 + gx + 64;
    return {
      add(r) {
        const gy1 = floor(r[3] / 32), gx1 = floor(r[2] / 32);
        for (let gy = floor(r[1] / 32); gy <= gy1; gy++) for (let gx = floor(r[0] / 32); gx <= gx1; gx++) { const ch = chave(gx, gy); const l = m.get(ch); if (l) l.push(r); else m.set(ch, [r]); }
      },
      hit(x0, y0, x1, y1) {
        const gy1 = floor(y1 / 32), gx1 = floor(x1 / 32);
        for (let gy = floor(y0 / 32); gy <= gy1; gy++) for (let gx = floor(x0 / 32); gx <= gx1; gx++) {
          const l = m.get(chave(gx, gy));
          if (l) for (let q = 0; q < l.length; q++) if (cruza(l[q], x0, y0, x1, y1)) return true;
        }
        return false;
      }
    };
  }
  /* Índice espacial dos lugares descobertos, em unidades-base; refeito quando descobertos ou LOCAIS mudam. */
  const CEL = 40;
  function indice() {
    const ids = Object.keys(G.descobertos || {});
    const chave = ids.length + '|' + ids[ids.length - 1] + '|' + Object.keys(LOCAIS).length;
    if (S.indice && S.indice.chave === chave) return S.indice;
    const cel = new Map();
    for (const id of ids) {
      const L = LOCAIS[id]; if (!L || typeof L.x !== 'number' || typeof L.y !== 'number') continue;
      const ch = floor(L.y * H0 / CEL) * 1000 + floor(L.x * W0 / CEL);
      const l = cel.get(ch); if (l) l.push(id); else cel.set(ch, [id]);
    }
    S.indice = { chave, cel, n: ids.length };
    return S.indice;
  }
  function lugaresNaTela(vw) {
    const ix = indice(), out = [];
    const X0 = (-70 - vw.ox) / vw.k, X1 = (S.cw + 70 - vw.ox) / vw.k, Y0 = (-50 - vw.oy) / vw.k, Y1 = (S.ch + 50 - vw.oy) / vw.k;
    const i0 = mmax(0, floor(X0 / CEL)), i1 = mmin(floor(W0 / CEL), floor(X1 / CEL)), j0 = mmax(0, floor(Y0 / CEL)), j1 = mmin(floor(H0 / CEL), floor(Y1 / CEL));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const l = ix.cel.get(j * 1000 + i); if (l) for (const id of l) out.push(id); }
    return out;
  }
  function dispor(c, vw, e) {
    const faixa = forcaReino() > 0.5 ? 0 : faixaDe(e), escFaixa = [0.8, 0.92, 1.02, 1.1][faixa];
    const sel = typeof UI !== 'undefined' ? UI.selMapa : null, aqui = G.local;
    const ids = lugaresNaTela(vw);
    for (const extra of [sel, aqui]) if (extra && LOCAIS[extra] && !(G.descobertos && G.descobertos[extra])) ids.push(extra);
    const lista = [];
    for (const id of ids) {
      const L = LOCAIS[id]; if (!L || typeof L.x !== 'number' || typeof L.y !== 'number') continue;
      const cam = camada(L);
      if (id !== sel && id !== aqui && !REPS[cam][faixa]) continue;
      const sx = L.x * W0 * vw.k + vw.ox, sy = L.y * H0 * vw.k + vw.oy;
      if (sx < -60 || sy < -40 || sx > S.cw + 60 || sy > S.ch + 40) continue;
      const tp = TIPOS[L.tipo] || TIPOS._, capital = !!L.capital;
      let pr = capital ? 2 : tp.pr + (cam >= 2 ? 10 : 0); if (id === aqui) pr = 1; if (id === sel) pr = 0;
      lista.push({ id, L, sx, sy, pr, cam, esc: capital ? 1.3 : tp.esc, capital, visto: !!(G.visitados && G.visitados[id]), sel: id === sel });
    }
    lista.sort((a, b) => a.pr - b.pr || (b.visto - a.visto) || (a.id < b.id ? -1 : 1));
    /* Um lugar de cada vez, do mais importante para o menos: ícone e nome entram juntos, e quem vem depois
       desvia dos dois. Assim o nome de uma vila ganha do ícone de um ponto procedural. Pontos não bloqueiam nada. */
    const icones = [], pontos = [], rotulos = [], alvos = [], ocupa = novaGrade(), grade = novaGrade();
    if (c.letterSpacing !== undefined) c.letterSpacing = '0.4px';
    let tentativas = 0, nomes = null;
    const fazerNomes = () => { nomes = disporNomes(c, vw, e, ocupa, grade, alvos); if (c.letterSpacing !== undefined) c.letterSpacing = '0.4px'; };
    for (const p of lista) {
      if (!nomes && p.pr >= 20) fazerNomes();   // acabaram os lugares feitos à mão: vez dos nomes da terra
      let rep = p.pr <= 1 ? 'nome' : REPS[p.cam][faixa];
      if (!rep) continue;
      /* de perto, os procedurais só ganham nome se forem aldeia ou já visitados; bem perto, todos */
      if (rep === 'nome' && p.cam === 2 && faixa === 2 && !p.visto && p.L.tipo !== 'aldeia' && p.pr > 1) rep = 'icone';
      if (rep !== 'ponto') {
        const esc = escFaixa * p.esc, m = 8.5 * esc;
        const caixa = [p.sx - m, p.sy - m - (p.capital ? 7 * esc : 0), p.sx + m, p.sy + m];
        if (p.pr > 2 && p.cam > 0 && ocupa.hit(caixa[0] + 2, caixa[1] + 2, caixa[2] - 2, caixa[3] - 2)) rep = 'ponto';
        else { p.esc2 = esc; p.caixa = caixa; ocupa.add(caixa); grade.add([caixa[0] - 3, caixa[1] - 3, caixa[2] + 3, caixa[3] + 3]); icones.push(p); alvos.push({ id: p.id, x: p.sx, y: p.sy, r: m + 2 }); }
      }
      if (rep === 'ponto') {
        if (!ocupa.hit(p.sx - 2, p.sy - 2, p.sx + 2, p.sy + 2)) { pontos.push(p); alvos.push({ id: p.id, x: p.sx, y: p.sy, r: 4 }); grade.add([p.sx - 4, p.sy - 4, p.sx + 4, p.sy + 4]); }
        continue;
      }
      if (rep !== 'nome' || !p.L.n) continue;
      if (++tentativas > 700 && p.pr > 1) continue;   // segurança: numa tela gigante, o resto fica sem nome
      const tam = p.capital ? 14.5 : p.cam === 0 ? 13 : p.cam === 1 ? 12.5 : 12;
      const pes = p.sel || p.cam === 0 ? 700 : 500;
      const fonte = p.cam >= 3 ? `italic ${p.sel ? 700 : 400} ${tam}px Alegreya, Georgia, serif` : `${pes} ${tam}px ${F_SC}`;
      const lw = largura(c, fonte, p.L.n, tam), alt = tam * 1.2;
      const cx = p.caixa, folga = p.id === aqui ? 21 - (cx[3] - p.sy) : 1;
      const opc = [[p.sx - lw / 2, cx[3] + folga], [p.sx - lw / 2, cx[1] - folga - alt], [cx[2] + 4 + (folga - 1), p.sy - alt / 2], [cx[0] - 4 - (folga - 1) - lw, p.sy - alt / 2]];
      let ok = null;
      for (const [x, y] of opc) { if (!ocupa.hit(x, y, x + lw, y + alt)) { ok = [x, y]; break; } }
      if (!ok && p.pr <= 1) ok = opc[0];
      if (!ok) continue;
      const rect = [ok[0], ok[1], ok[0] + lw, ok[1] + alt];
      ocupa.add(rect); grade.add(rect);
      rotulos.push({ p, x: ok[0] + lw / 2, y: ok[1] + alt / 2 + 0.5, fonte, cor: p.sel ? LATAO : p.cam >= 3 ? '#a3967f' : p.cam === 2 && !p.visto ? '#a99c86' : p.visto ? OSSO : '#b3a690' });
      alvos.push({ id: p.id, rot: rect });
    }
    if (!nomes) fazerNomes();
    if (c.letterSpacing !== undefined) c.letterSpacing = '0px';
    return { icones, pontos, rotulos, alvos, ocup: grade, faixa, nomes };
  }

  /* ---------- Ícones dos lugares (desenhados em torno de 0,0, numa caixa de ~16 px) ---------- */
  const ICONES = {
    cidade: { p(c) { c.rect(-8, -5, 16, 10); c.moveTo(-8, -5); c.lineTo(-8, -9); c.lineTo(-4, -9); c.lineTo(-4, -5); c.moveTo(4, -5); c.lineTo(4, -9); c.lineTo(8, -9); c.lineTo(8, -5); }, x(c) { c.fillRect(-1.6, 0.5, 3.2, 4.5); } },
    vila: { p(c) { c.moveTo(-6, 5); c.lineTo(-6, -1); c.lineTo(0, -7); c.lineTo(6, -1); c.lineTo(6, 5); c.closePath(); } },
    templo: { p(c) { c.arc(0, 0, 6, 0, PI2); c.moveTo(0, -4); c.lineTo(0, 4); c.moveTo(-3, -1); c.lineTo(3, -1); } },
    porto: { p(c) { c.arc(0, 1, 6, 0, Math.PI); c.moveTo(0, -7); c.lineTo(0, 7); c.moveTo(-3, -4); c.lineTo(3, -4); } },
    fortaleza: { p(c) { c.rect(-5, -7, 10, 14); c.moveTo(-5, -7); c.lineTo(-5, -9.5); c.lineTo(-2, -9.5); c.lineTo(-2, -7); c.moveTo(2, -7); c.lineTo(2, -9.5); c.lineTo(5, -9.5); c.lineTo(5, -7); } },
    palacio: { p(c) { c.moveTo(-8, 5); c.lineTo(-8, -3); c.lineTo(-4, 1); c.lineTo(0, -7); c.lineTo(4, 1); c.lineTo(8, -3); c.lineTo(8, 5); c.closePath(); } },
    masmorra: { p(c) { c.arc(0, 2, 7, Math.PI, 0); c.lineTo(7, 4); c.lineTo(-7, 4); c.closePath(); }, x(c) { c.beginPath(); c.moveTo(-2.4, 4); c.lineTo(-2.4, 0.6); c.arc(0, 0.6, 2.4, Math.PI, 0); c.lineTo(2.4, 4); c.closePath(); c.fill(); } },
    ruina: { p(c) { c.moveTo(-7, 5); c.lineTo(-7, -4); c.lineTo(-3, -1); c.lineTo(-1, -6); c.lineTo(3, -2); c.lineTo(7, -5); c.lineTo(7, 5); c.closePath(); } },
    aldeia: { p(c) { c.moveTo(-8, 5); c.lineTo(-8, 0); c.lineTo(-4.5, -3.5); c.lineTo(-1, 0); c.lineTo(-1, 5); c.closePath(); c.moveTo(1, 5); c.lineTo(1, -1.5); c.lineTo(4.5, -5); c.lineTo(8, -1.5); c.lineTo(8, 5); c.closePath(); } },
    santuario: { p(c) { c.moveTo(-5, 6); c.lineTo(-5, -1); c.quadraticCurveTo(-5, -8, 0, -8); c.quadraticCurveTo(5, -8, 5, -1); c.lineTo(5, 6); c.closePath(); }, x(c) { c.beginPath(); c.arc(0, 0.5, 1.9, 0, PI2); c.fill(); } },
    acampamento: { p(c) { c.moveTo(-8, 6); c.lineTo(0, -7); c.lineTo(8, 6); c.closePath(); }, x(c) { c.beginPath(); c.moveTo(-2.4, 6); c.lineTo(0, 0); c.lineTo(2.4, 6); c.closePath(); c.fill(); } },
    cemiterio: { p(c) { c.moveTo(-5, 6); c.lineTo(-5, -2); c.arc(0, -2, 5, Math.PI, 0); c.lineTo(5, 6); c.closePath(); }, x(c) { c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, -4.5); c.lineTo(0, 3); c.moveTo(-2.6, -1.8); c.lineTo(2.6, -1.8); c.stroke(); } },
    campo_batalha: { linhas: 1, p(c) { c.moveTo(-6.5, -6.5); c.lineTo(6.5, 6.5); c.moveTo(6.5, -6.5); c.lineTo(-6.5, 6.5); c.moveTo(2, 6.2); c.lineTo(6.2, 2); c.moveTo(-6.2, 2); c.lineTo(-2, 6.2); } },
    caverna: { p(c) { c.moveTo(-8.5, 5); c.quadraticCurveTo(-7, -7, 0, -7); c.quadraticCurveTo(7, -7, 8.5, 5); c.closePath(); }, x(c) { c.beginPath(); c.moveTo(-3.4, 5); c.quadraticCurveTo(-3, -2.5, 0, -2.5); c.quadraticCurveTo(3, -2.5, 3.4, 5); c.closePath(); c.fill(); } },
    torre: { p(c) { c.moveTo(-3.2, 7); c.lineTo(-3.6, -7); c.lineTo(3.6, -7); c.lineTo(3.2, 7); c.closePath(); c.moveTo(-3.6, -7); c.lineTo(-3.6, -9.5); c.lineTo(-1.2, -9.5); c.lineTo(-1.2, -7); c.moveTo(1.2, -7); c.lineTo(1.2, -9.5); c.lineTo(3.6, -9.5); c.lineTo(3.6, -7); }, x(c) { c.fillRect(-0.9, -4, 1.8, 3); } },
    ponte: { p(c) { c.moveTo(-9, 4); c.lineTo(-9, -2); c.lineTo(9, -2); c.lineTo(9, 4); c.lineTo(5.5, 4); c.quadraticCurveTo(0, -2.5, -5.5, 4); c.closePath(); } },
    forca: { linhas: 1, p(c) { c.moveTo(-6, 7); c.lineTo(5, 7); c.moveTo(-3.5, 7); c.lineTo(-3.5, -7); c.lineTo(4.5, -7); c.lineTo(4.5, -3.8); c.moveTo(-3.5, -3.5); c.lineTo(0, -7); }, x(c, cl) { c.lineWidth = 1.3; c.strokeStyle = cl; c.beginPath(); c.arc(4.5, -2, 1.7, 0, PI2); c.stroke(); } },
    poco: { p(c) { c.rect(-6, 0, 12, 6.5); c.moveTo(-7.5, -4.5); c.lineTo(0, -9); c.lineTo(7.5, -4.5); c.closePath(); c.moveTo(-5, 0); c.lineTo(-5, -4.5); c.moveTo(5, 0); c.lineTo(5, -4.5); } },
    moinho: {
      p(c) { c.moveTo(-4.5, 7); c.lineTo(-2.6, -2.5); c.lineTo(2.6, -2.5); c.lineTo(4.5, 7); c.closePath(); },
      x(c, cl) { c.beginPath(); c.moveTo(-5.5, -8); c.lineTo(5.5, 3); c.moveTo(5.5, -8); c.lineTo(-5.5, 3); c.lineWidth = 3.8; c.stroke(); c.strokeStyle = cl; c.lineWidth = 1.6; c.stroke(); }
    },
    ermo: { leve: 1, p(c) { c.arc(0, 0, 3.6, 0, PI2); }, x(c) { c.beginPath(); c.arc(0, 0, 1.1, 0, PI2); c.fill(); } },
    _: { p(c) { c.moveTo(0, -8); c.lineTo(4, 5); c.lineTo(-4, 5); c.closePath(); } }
  };
  function icone(c, tipo, x, y, esc, cl) {
    const ic = ICONES[tipo] || ICONES._;
    c.save(); c.translate(x, y); c.scale(esc, esc);
    c.lineJoin = 'round'; c.lineCap = 'round';
    c.beginPath(); ic.p(c);
    if (ic.linhas) { c.strokeStyle = ESCURO; c.lineWidth = 4.4; c.stroke(); c.strokeStyle = cl; c.lineWidth = 1.9; c.stroke(); }
    else if (ic.leve) { c.fillStyle = 'rgba(168,154,134,0.5)'; c.fill(); c.strokeStyle = ESCURO; c.lineWidth = 1.6; c.stroke(); }
    else { c.fillStyle = cl; c.fill(); c.strokeStyle = ESCURO; c.lineWidth = 2.2; c.stroke(); }
    if (ic.x) { c.fillStyle = ESCURO; c.strokeStyle = ESCURO; ic.x(c, cl); }
    c.restore();
  }
  function coroa(c, x, y, esc) {
    c.save(); c.translate(x, y - 12.5 * esc); c.scale(esc, esc);
    c.beginPath(); c.moveTo(-4.5, 0); c.lineTo(-4.5, -4); c.lineTo(-2.2, -2.2); c.lineTo(0, -5); c.lineTo(2.2, -2.2); c.lineTo(4.5, -4); c.lineTo(4.5, 0); c.closePath();
    c.fillStyle = '#c9a25f'; c.fill(); c.strokeStyle = ESCURO; c.lineWidth = 1.2; c.lineJoin = 'round'; c.stroke();
    c.restore();
  }
  function desenharLugares(c, disp) {
    c.setLineDash([]);
    c.lineWidth = 1.4; c.strokeStyle = ESCURO;
    for (const p of disp.pontos) {
      const proc = p.cam >= 2;   // pontos procedurais: menores e mais apagados, para não virarem chuvisco
      c.beginPath(); c.arc(p.sx, p.sy, proc ? 1.7 : 2.5, 0, PI2);
      c.fillStyle = proc ? (p.visto ? 'rgba(200,188,166,0.85)' : 'rgba(150,138,118,0.75)') : p.visto ? OSSO : OSSO_V;
      c.lineWidth = proc ? 1 : 1.4; c.fill(); c.stroke();
    }
    for (let q = disp.icones.length - 1; q >= 0; q--) {
      const p = disp.icones[q];
      icone(c, p.L.tipo, p.sx, p.sy, p.esc2, p.visto ? OSSO : OSSO_V);
      if (p.capital) coroa(c, p.sx, p.sy, p.esc2 / 1.3);
    }
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    if (c.letterSpacing !== undefined) c.letterSpacing = '0.4px';
    for (const r of disp.rotulos) {
      c.font = r.fonte; c.lineWidth = 3.6; c.strokeStyle = 'rgba(12,10,9,0.86)';
      c.strokeText(r.p.L.n, r.x, r.y); c.fillStyle = r.cor; c.fillText(r.p.L.n, r.x, r.y);
    }
    if (c.letterSpacing !== undefined) c.letterSpacing = '0px';
  }

  /* ---------- Camadas vetoriais ---------- */
  const tela = (vw, u, v) => [u * W0 * vw.k + vw.ox, v * H0 * vw.k + vw.oy];
  function desenharNevoa(c, vw) {
    if (!S.nevoa) return;
    const k = vw.k, X0 = mmax(0, -vw.ox / k), X1 = mmin(W0, (S.cw - vw.ox) / k), Y0 = mmax(0, -vw.oy / k), Y1 = mmin(H0, (S.ch - vw.oy) / k);
    if (X1 <= X0 || Y1 <= Y0) return;
    const d = S.nevoa.width / W0;
    c.drawImage(S.nevoa, X0 * d, Y0 * d, (X1 - X0) * d, (Y1 - Y0) * d, X0 * k + vw.ox, Y0 * k + vw.oy, (X1 - X0) * k, (Y1 - Y0) * k);
    /* o contorno do continente no escuro: de leve, e some ao aproximar (de perto ele viraria um borrão) */
    const a = 1 - suave(1.1, 2.4, k / 0.6);
    if (S.contorno && a > 0.02) { c.globalAlpha = a; c.drawImage(S.contorno, X0 * d, Y0 * d, (X1 - X0) * d, (Y1 - Y0) * d, X0 * k + vw.ox, Y0 * k + vw.oy, (X1 - X0) * k, (Y1 - Y0) * k); c.globalAlpha = 1; }
  }
  /* ---------- Macromapa: os reinos, no zoom afastado ----------
     Um reino é um conjunto de regiões (REINOS[id].regioes); o que não é de reino nenhum é "Terras sem Reino".
     A máscara é amostrada uma vez (RX × RY) e vira dois canvases: o manto (a cor do reino, aplicada em modo
     'color', que tinge o terreno sem apagar o relevo) e a fronteira grossa onde dois reinos se tocam.
     Ao aproximar, o reino esmaece e entram região → comarca → lugar. */
  const RX = 300, RY = 190;
  const hexRgb = h => { const m = /^#?([0-9a-f]{6})$/i.exec(String(h || '')); const n = m ? parseInt(m[1], 16) : 0x777777; return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const forcaReino = () => (typeof REINOS === 'undefined' || !MAPA.vista ? 0 : 1 - suave(1.3, 2.4, MAPA.vista.z || 1));
  function reinoDaRegiao(reg) {
    if (typeof REINOS === 'undefined' || !REINOS) return 'sem_reino';
    for (const id of Object.keys(REINOS)) if ((REINOS[id].regioes || []).includes(reg)) return id;
    return 'sem_reino';
  }
  function dadosReinos(P) {
    if (typeof REINOS === 'undefined' || !REINOS || typeof document === 'undefined' || !document.createElement) return null;
    const ids = Object.keys(REINOS), chave = ids.join(',') + '|' + P.nomes.join(',');
    if (S.reinos && S.reinos.chave === chave) return S.reinos;
    const lista = [...ids, 'sem_reino'], porReg = {};
    for (const n of P.nomes) porReg[n] = lista.indexOf(reinoDaRegiao(n));
    const idx = new Int8Array(RX * RY).fill(-1), soma = lista.map(() => ({ x: 0, y: 0, n: 0 }));
    for (let j = 0; j < RY; j++) for (let i = 0; i < RX; i++) {
      const u = (i + 0.5) / RX, v = (j + 0.5) / RY;
      if (terraR(P, u, v) <= 0.02) continue;
      const k = porReg[P.nomes[regM(P, u, v)]];
      if (k == null || k < 0) continue;
      idx[j * RX + i] = k;
    }
    /* ilhas: o mar (Marés Cinzentas) não tem semente em terra, então o terreno põe as ilhas na região vizinha.
       Cada ilha (componente de terra fora do continente) fica com o reino do lugar escrito mais perto dela. */
    const comp = new Int32Array(RX * RY).fill(-1), tams = [], fila = new Int32Array(RX * RY);
    for (let p0 = 0; p0 < RX * RY; p0++) {
      if (idx[p0] < 0 || comp[p0] >= 0) continue;
      const c = tams.length; let ini = 0, fim = 0, n = 0; fila[fim++] = p0; comp[p0] = c;
      while (ini < fim) {
        const p = fila[ini++]; n++;
        const i = p % RX, j = (p / RX) | 0;
        for (const q of [i > 0 ? p - 1 : -1, i < RX - 1 ? p + 1 : -1, j > 0 ? p - RX : -1, j < RY - 1 ? p + RX : -1]) if (q >= 0 && idx[q] >= 0 && comp[q] < 0) { comp[q] = c; fila[fim++] = q; }
      }
      tams.push(n);
    }
    const continente = tams.indexOf(Math.max(...tams, 0));
    const escritos = Object.keys(LOCAIS).filter(k => LOCAIS[k] && !LOCAIS[k].ermo && typeof LOCAIS[k].x === 'number');
    const cen = tams.map(() => ({ x: 0, y: 0, n: 0 }));
    for (let p = 0; p < RX * RY; p++) if (comp[p] >= 0 && comp[p] !== continente) { const s = cen[comp[p]]; s.x += (p % RX + 0.5) / RX; s.y += (((p / RX) | 0) + 0.5) / RY; s.n++; }
    const donoIlha = cen.map((s, c) => {
      if (c === continente || !s.n) return -1;
      const x = s.x / s.n, y = s.y / s.n;
      let melhor = null, d = 0.09 * 0.09;
      for (const k of escritos) { const L = LOCAIS[k], dd = (L.x - x) ** 2 + ((L.y - y) * H0 / W0) ** 2; if (dd < d) { d = dd; melhor = L; } }
      return melhor ? lista.indexOf(reinoDaRegiao(melhor.reg)) : -1;
    });
    for (let p = 0; p < RX * RY; p++) {
      if (idx[p] < 0) continue;
      const c = comp[p];
      if (c !== continente && donoIlha[c] >= 0) idx[p] = donoIlha[c];
      const k = idx[p], s = soma[k]; s.x += (p % RX + 0.5) / RX; s.y += (((p / RX) | 0) + 0.5) / RY; s.n++;
    }
    const manto = document.createElement('canvas'), borda = document.createElement('canvas');
    manto.width = borda.width = RX; manto.height = borda.height = RY;
    const mc = manto.getContext('2d'), bc = borda.getContext('2d');
    if (!mc || !bc) return null;
    const im = mc.createImageData(RX, RY), ib = bc.createImageData(RX, RY);
    /* a cor do reino: a primeira das cores dele que não seja escura demais para tingir o terreno */
    const corDe = id => { const cs = (REINOS[id] && REINOS[id].cores) || []; for (const h of cs) { const c = hexRgb(h); if (c[0] + c[1] + c[2] > 150) return c; } return hexRgb(cs[0]); };
    const cores = lista.map(id => (id === 'sem_reino' ? [96, 92, 84] : corDe(id)));
    for (let j = 0; j < RY; j++) for (let i = 0; i < RX; i++) {
      const p = j * RX + i, k = idx[p];
      if (k < 0) continue;
      const q = p * 4, cr = cores[k];
      im.data[q] = cr[0]; im.data[q + 1] = cr[1]; im.data[q + 2] = cr[2]; im.data[q + 3] = 255;
      const viz = [i > 0 ? idx[p - 1] : -1, i < RX - 1 ? idx[p + 1] : -1, j > 0 ? idx[p - RX] : -1, j < RY - 1 ? idx[p + RX] : -1];
      if (viz.some(z => z >= 0 && z !== k)) { ib.data[q] = 18; ib.data[q + 1] = 12; ib.data[q + 2] = 9; ib.data[q + 3] = 235; }
    }
    mc.putImageData(im, 0, 0); bc.putImageData(ib, 0, 0);
    const centros = soma.map((s, k) => (s.n > 6 ? { id: lista[k], x: s.x / s.n, y: s.y / s.n, n: s.n } : null)).filter(Boolean);
    S.reinos = { chave, lista, manto, borda, centros, idx };
    return S.reinos;
  }
  /* manto e fronteira: antes da névoa (a névoa cobre o que ninguém viu) */
  function desenharReinosManto(c, vw, e) {
    const a = forcaReino();
    if (a < 0.02 || !S.prep) return;
    const R = dadosReinos(S.prep); if (!R) return;
    const x = vw.ox, y = vw.oy, w = W0 * vw.k, h = H0 * vw.k;
    c.save(); c.imageSmoothingEnabled = true;
    c.globalCompositeOperation = 'color'; c.globalAlpha = 0.62 * a; c.drawImage(R.manto, x, y, w, h);
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 0.85 * a;
    const d = Math.max(1, vw.k * 0.5);
    c.drawImage(R.borda, x, y, w, h); c.drawImage(R.borda, x + d, y, w, h); c.drawImage(R.borda, x, y + d, w, h);
    c.restore();
  }
  /* nomes dos reinos: depois da névoa, só dos reinos de que o grupo conhece ao menos uma região */
  function desenharReinosNomes(c, vw, e) {
    const a = forcaReino();
    if (a < 0.02 || !S.prep || typeof REINOS === 'undefined') return;
    const R = dadosReinos(S.prep); if (!R) return;
    const conhecidas = new Set();
    for (const id of Object.keys(G.descobertos || {})) { const L = LOCAIS[id]; if (L && L.reg) conhecidas.add(L.reg); }
    const tam = lim(25 * sqrt(e), 20, 44);
    c.save(); c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const ct of R.centros) {
      const regs = ct.id === 'sem_reino' ? [...conhecidas].filter(r => reinoDaRegiao(r) === 'sem_reino') : (REINOS[ct.id].regioes || []).filter(r => conhecidas.has(r));
      if (!regs.length) continue;
      const nome = ct.id === 'sem_reino' ? 'Terras sem Reino' : REINOS[ct.id].n, tit = ct.id === 'sem_reino' ? 'onde nenhum Pilar governa' : REINOS[ct.id].titulo || '';
      const [x, y] = tela(vw, ct.x, ct.y);
      if (x < -300 || x > S.cw + 300 || y < -80 || y > S.ch + 80) continue;
      c.font = `${tam.toFixed(1)}px ${F_TIT}`;
      if (c.letterSpacing !== undefined) c.letterSpacing = (tam * 0.12).toFixed(1) + 'px';
      c.lineWidth = Math.max(3, tam * 0.16); c.strokeStyle = `rgba(10,8,7,${(0.75 * a).toFixed(3)})`; c.lineJoin = 'round';
      c.strokeText(nome.toUpperCase(), x, y); c.fillStyle = `rgba(236,214,166,${(0.95 * a).toFixed(3)})`; c.fillText(nome.toUpperCase(), x, y);
      if (tit) {
        c.font = `italic ${(tam * 0.42).toFixed(1)}px Georgia, serif`;
        if (c.letterSpacing !== undefined) c.letterSpacing = '0.5px';
        c.lineWidth = 3; c.strokeText(tit, x, y + tam * 0.72); c.fillStyle = `rgba(216,200,170,${(0.85 * a).toFixed(3)})`; c.fillText(tit, x, y + tam * 0.72);
      }
    }
    if (c.letterSpacing !== undefined) c.letterSpacing = '0px';
    c.restore();
  }
  function desenharRegioes(c, vw, e, disp) {
    if (typeof TERRENO === 'undefined' || typeof REGIOES === 'undefined') return;
    const grade = disp && disp.ocup;
    const conhecidas = new Set();
    for (const id of Object.keys(G.descobertos || {})) { const L = LOCAIS[id]; if (L && L.reg) conhecidas.add(L.reg); }
    /* com comarcas, o nome da região cede lugar a elas a partir do zoom médio */
    const temComarcas = typeof COMARCAS !== 'undefined' && COMARCAS;
    const tam = lim(19 * sqrt(e), 15, 38), alfa = (temComarcas ? 0.3 * (1 - suave(1.5, 2.8, e)) : 0.3 - 0.17 * suave(1.2, 4, e)) * (typeof REINOS !== 'undefined' ? 0.55 + 0.45 * (1 - forcaReino()) : 1);
    if (alfa < 0.01) return;
    c.font = `${tam.toFixed(1)}px ${F_TIT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (c.letterSpacing !== undefined) c.letterSpacing = (tam * 0.16).toFixed(1) + 'px';
    const aberto = S.prep && S.prep.aberto;
    /* tenta o centro das sementes e, se cair em cima de nomes de lugares, sobe ou desce um pouco */
    const rotulo = (txt, u, v, cor) => {
      const [x, y] = tela(vw, u, v);
      if (x < -400 || x > S.cw + 400 || y < -60 || y > S.ch + 60) return;
      const lw = largura(c, c.font, txt, tam, (tam * 0.16).toFixed(1)), al = tam * 0.8;
      let dy = 0;
      if (grade) for (const d of [0, -1, 1, -2, 2]) { const yy = y + d * tam * 1.3; if (!grade.hit(x - lw / 2, yy - al / 2, x + lw / 2, yy + al / 2)) { dy = d * tam * 1.3; break; } }
      c.fillStyle = cor; c.fillText(txt, x, y + dy);
    };
    for (const [reg, pts] of Object.entries(TERRENO.sementes)) {
      if (!REGIOES[reg] || !conhecidas.has(reg) || (reg === 'limiar' && !aberto) || !pts || !pts.length) continue;
      let x = 0, y = 0; for (const p of pts) { x += p[0]; y += p[1]; }
      rotulo(REGIOES[reg].n.toUpperCase(), x / pts.length, y / pts.length - 0.025, `rgba(232,221,201,${alfa.toFixed(3)})`);
    }
    /* o mar ganha o nome de pé, ao longo da costa oeste */
    if (conhecidas.has('mares_cinzentas') && REGIOES.mares_cinzentas) {
      const [x, y] = tela(vw, 0.034, 0.6);
      if (x > -60 && x < S.cw + 60) {
        c.save(); c.translate(x, y); c.rotate(-Math.PI / 2);
        c.fillStyle = `rgba(190,206,214,${(alfa * 0.95).toFixed(3)})`; c.fillText(REGIOES.mares_cinzentas.n.toUpperCase(), 0, 0);
        c.restore();
      }
    }
    if (c.letterSpacing !== undefined) c.letterSpacing = '0px';
  }
  /* ---------- Nomes da terra: comarcas (zoom médio) e marcos (de perto), em caligrafia de mapa antigo ----------
     Lê COMARCAS[id] = { reg, n, centro: [x, y], marcos: [{ n, tipo, x, y, desc }] } quando existir.
     Só aparece o que está perto de área revelada pela névoa; os lugares têm prioridade na disputa por espaço. */
  const hashTxt = s => { let h = 5381; for (let q = 0; q < s.length; q++) h = ((h * 33) ^ s.charCodeAt(q)) >>> 0; return h / 4294967296; };
  function dadosComarcas() {
    if (typeof COMARCAS === 'undefined' || !COMARCAS || typeof COMARCAS !== 'object') return null;
    const ids = Object.keys(COMARCAS), chave = ids.length + '|' + ids[ids.length - 1];
    if (S.comarcas && S.comarcas.fonte === COMARCAS && S.comarcas.chave === chave) return S.comarcas;
    const lista = [], marcos = [];
    for (const id of ids) {
      const cm = COMARCAS[id]; if (!cm || typeof cm !== 'object') continue;
      const c0 = cm.centro;
      if (cm.n && Array.isArray(c0) && typeof c0[0] === 'number' && typeof c0[1] === 'number') lista.push({ id, n: String(cm.n), reg: cm.reg, x: c0[0], y: c0[1] });
      for (const m of Array.isArray(cm.marcos) ? cm.marcos : []) {
        if (m && m.n && typeof m.x === 'number' && typeof m.y === 'number') marcos.push({ n: String(m.n), tipo: m.tipo, x: m.x, y: m.y, reg: cm.reg, h: hashTxt(String(m.n)) });
      }
    }
    S.comarcas = { fonte: COMARCAS, chave, lista, marcos };
    return S.comarcas;
  }
  /* estilo de cada tipo de marco: fonte, cor (com A no lugar da opacidade), espaçamento, caixa alta e enfeite */
  const IT = 'Alegreya, Georgia, serif';
  const MARCOS = {
    rio: { f: `italic 500 12.5px ${IT}`, t: 12.5, cor: 'rgba(152,178,194,A)', esp: 0.8, enfeite: 'onda' },
    lago: { f: `italic 500 12px ${IT}`, t: 12, cor: 'rgba(152,178,194,A)', esp: 0.5, enfeite: 'lago' },
    costa: { f: `italic 400 11.5px ${IT}`, t: 11.5, cor: 'rgba(150,172,186,A)', esp: 0.6 },
    ilha: { f: `italic 500 11.5px ${IT}`, t: 11.5, cor: 'rgba(176,188,192,A)', esp: 0.4 },
    serra: { f: `500 11px ${F_SC}`, t: 11, cor: 'rgba(214,204,186,A)', esp: 4.2, alta: 1 },
    pico: { f: `500 11px ${F_SC}`, t: 11, cor: 'rgba(222,212,194,A)', esp: 0.8, enfeite: 'pico' },
    floresta: { f: `italic 500 12.5px ${IT}`, t: 12.5, cor: 'rgba(160,186,140,A)', esp: 1.2, enfeite: 'arvores' },
    pantano: { f: `italic 500 12px ${IT}`, t: 12, cor: 'rgba(166,170,128,A)', esp: 1, enfeite: 'tufos' },
    vale: { f: `italic 400 12px ${IT}`, t: 12, cor: 'rgba(208,196,172,A)', esp: 2.2 },
    desfiladeiro: { f: `italic 400 11.5px ${IT}`, t: 11.5, cor: 'rgba(200,186,162,A)', esp: 1.6 },
    deserto: { f: `500 11.5px ${F_SC}`, t: 11.5, cor: 'rgba(208,186,138,A)', esp: 4, alta: 1 },
    geleira: { f: `italic 500 12px ${IT}`, t: 12, cor: 'rgba(206,220,230,A)', esp: 1.2 },
    ruina_antiga: { f: `italic 400 11.5px ${IT}`, t: 11.5, cor: 'rgba(200,188,166,A)', esp: 0.4, enfeite: 'ruina' },
    _: { f: `italic 400 11.5px ${IT}`, t: 11.5, cor: 'rgba(204,192,170,A)', esp: 0.5 }
  };
  const cor = (modelo, a) => modelo.replace('A', a.toFixed(3));
  function enfeite(c, tipo, x, y, m, a) {
    c.save(); c.globalAlpha = a; c.lineCap = 'round'; c.lineJoin = 'round'; c.setLineDash([]);
    if (tipo === 'lago') {
      c.beginPath();
      for (let q = 0; q <= 14; q++) { const an = q / 14 * PI2, r = 7.5 * (0.82 + 0.3 * hashR(floor(m.h * 1e6) + q % 14, 3)); const px = x + Math.cos(an) * r * 1.35, py = y + Math.sin(an) * r * 0.8; if (q) c.lineTo(px, py); else c.moveTo(px, py); }
      c.closePath(); c.fillStyle = 'rgba(40,52,58,0.95)'; c.fill(); c.strokeStyle = 'rgba(14,11,9,0.9)'; c.lineWidth = 1.2; c.stroke();
      c.beginPath(); c.moveTo(x - 5, y + 0.5); c.quadraticCurveTo(x - 2.5, y - 1.5, x, y + 0.5); c.quadraticCurveTo(x + 2.5, y + 2.5, x + 5, y + 0.5);
      c.strokeStyle = 'rgba(150,176,190,0.6)'; c.lineWidth = 0.9; c.stroke();
    } else if (tipo === 'pico') {
      c.beginPath(); c.moveTo(x - 5.5, y + 3.5); c.lineTo(x, y - 5.5); c.lineTo(x + 5.5, y + 3.5); c.closePath();
      c.fillStyle = 'rgba(196,186,168,0.95)'; c.fill(); c.strokeStyle = ESCURO; c.lineWidth = 1.3; c.stroke();
      c.beginPath(); c.moveTo(x, y - 5.5); c.lineTo(x + 2.2, y + 3.5); c.lineTo(x + 5.5, y + 3.5); c.closePath(); c.fillStyle = 'rgba(30,24,22,0.7)'; c.fill();
    } else if (tipo === 'ruina') {
      c.beginPath(); c.moveTo(x - 5, y + 4); c.lineTo(x + 5, y + 4); c.moveTo(x - 3.5, y + 4); c.lineTo(x - 3.5, y - 4); c.lineTo(x + 1, y - 4); c.moveTo(x + 3.5, y + 4); c.lineTo(x + 3.5, y - 1);
      c.strokeStyle = ESCURO; c.lineWidth = 3.4; c.stroke(); c.strokeStyle = 'rgba(200,188,166,0.95)'; c.lineWidth = 1.5; c.stroke();
    }
    c.restore();
  }
  /* textura leve em volta do nome de florestas e pântanos: arvorezinhas ou tufos espalhados numa elipse */
  function textura(c, tipo, x, y, lw, m, a) {
    c.save(); c.globalAlpha = a * 0.55; c.lineCap = 'round'; c.setLineDash([]);
    c.beginPath();
    const n = 9 + floor(lw / 14);
    for (let q = 0; q < n; q++) {
      const an = hashR(floor(m.h * 9973) + q, 11) * PI2, rr = 0.75 + 0.35 * hashR(q, floor(m.h * 7919));
      const px = x + Math.cos(an) * (lw * 0.62 + 8) * rr, py = y + Math.sin(an) * 17 * rr;
      if (abs(py - y) < 8 && abs(px - x) < lw / 2 + 3) continue;   // não encosta no texto
      if (tipo === 'arvores') { c.moveTo(px + 2.4, py - 2.4); c.arc(px, py - 2.4, 2.4, 0, PI2); c.moveTo(px, py); c.lineTo(px, py + 1.6); }
      else { c.moveTo(px - 3, py); c.lineTo(px + 3, py); c.moveTo(px - 1.6, py); c.lineTo(px - 2.3, py - 2.8); c.moveTo(px, py); c.lineTo(px, py - 3.6); c.moveTo(px + 1.6, py); c.lineTo(px + 2.3, py - 2.8); }
    }
    c.strokeStyle = tipo === 'arvores' ? 'rgba(150,180,130,0.9)' : 'rgba(170,170,126,0.9)'; c.lineWidth = 1; c.stroke();
    c.restore();
  }
  /* Disposição dos nomes da terra, chamada de dentro de dispor() entre os lugares feitos à mão e os procedurais:
     comarcas e marcos perdem espaço para vilas e cidades, mas ganham dos pontos procedurais. */
  function disporNomes(c, vw, e, ocupa, grade, alvos) {
    const D = dadosComarcas(), out = [];
    if (!D) return out;
    const aberto = S.prep && S.prep.aberto;
    const selP = typeof UI !== 'undefined' && UI.selPonto && UI.selPonto.marco ? UI.selPonto : null;
    const temLS = c.letterSpacing !== undefined;
    const ocupado = r => ocupa.hit(r[0], r[1], r[2], r[3]);
    const marca = r => { ocupa.add(r); grade.add(r); };
    /* comarcas: zoom médio, caixa alta espaçada */
    const aC = suave(1.2, 1.6, e) * (1 - suave(4.5, 6.5, e)) * (1 - forcaReino());
    if (aC > 0.02) {
      const tam = lim(11.5 * sqrt(e / 1.4), 11.5, 16), fonte = `500 ${tam.toFixed(1)}px ${F_SC}`, esp = (tam * 0.32).toFixed(1);
      if (temLS) c.letterSpacing = esp + 'px';
      for (const cm of D.lista) {
        if (cm.reg === 'limiar' && !aberto) continue;
        const [x, y] = tela(vw, cm.x, cm.y);
        if (x < -200 || x > S.cw + 200 || y < -30 || y > S.ch + 30) continue;
        const rv = mmax(revelado(cm.x, cm.y), revelado(cm.x - 0.02, cm.y), revelado(cm.x + 0.02, cm.y), revelado(cm.x, cm.y - 0.02), revelado(cm.x, cm.y + 0.02));
        if (rv < 0.25) continue;
        const txt = cm.n.toUpperCase(), lw = largura(c, fonte, txt, tam, esp), alt = tam * 1.25;
        let ok = null;
        for (const dy of [0, -alt * 1.1, alt * 1.1]) { const r = [x - lw / 2, y + dy - alt / 2, x + lw / 2, y + dy + alt / 2]; if (!ocupado(r)) { ok = r; break; } }
        if (!ok) continue;
        marca(ok);
        out.push({ comarca: 1, txt, x, cy: (ok[1] + ok[3]) / 2, fonte, esp, a: aC * rv });
      }
    }
    /* marcos: de perto */
    const aM = suave(2.3, 2.9, e);
    if (aM > 0.02) {
      for (const m of D.marcos) {
        if (m.reg === 'limiar' && !aberto) continue;
        const [x, y] = tela(vw, m.x, m.y);
        if (x < -150 || x > S.cw + 150 || y < -40 || y > S.ch + 40) continue;
        const rv = revelado(m.x, m.y), escolhido = !!(selP && selP.marco === m.n && abs(selP.x - m.x) < 1e-6 && abs(selP.y - m.y) < 1e-6);
        if (rv < 0.35 && !escolhido) continue;
        const es = MARCOS[m.tipo] || MARCOS._, a = aM * lim((rv - 0.35) / 0.4, 0.25, 1) * (escolhido ? 1 : 0.95);
        const txt = es.alta ? m.n.toUpperCase() : m.n;
        if (temLS) c.letterSpacing = es.esp + 'px';
        const lw = largura(c, es.f, txt, es.t, es.esp), alt = es.t * 1.3;
        const comSimb = es.enfeite === 'lago' || es.enfeite === 'pico' || es.enfeite === 'ruina';
        const base = comSimb ? y + (es.enfeite === 'lago' ? 15 : 12) : y;
        let ok = null;
        for (const dy of [0, alt * 1.05, -alt * 1.05]) {
          const r = [x - lw / 2 - 1, base + dy - alt / 2, x + lw / 2 + 1, base + dy + alt / 2];
          const caixa = comSimb ? [mmin(r[0], x - 10), mmin(r[1], y - 7), mmax(r[2], x + 10), r[3]] : r;
          if (!ocupado(caixa) || escolhido) { ok = { r, caixa }; break; }
        }
        if (!ok) continue;
        marca(ok.caixa);
        alvos.push({ marco: { n: m.n, x: m.x, y: m.y }, rot: ok.caixa });
        out.push({ m, es, txt, x, y, cy: (ok.r[1] + ok.r[3]) / 2, lw, alt, a, escolhido, comSimb });
      }
    }
    if (temLS) c.letterSpacing = '0px';
    return out;
  }
  function desenharNomes(c, nomes) {
    if (!nomes || !nomes.length) return;
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    const temLS = c.letterSpacing !== undefined;
    for (const n of nomes) {
      if (n.comarca) {
        if (temLS) c.letterSpacing = n.esp + 'px';
        c.font = n.fonte; c.lineWidth = 3; c.strokeStyle = `rgba(12,10,9,${(0.55 * n.a).toFixed(3)})`;
        c.strokeText(n.txt, n.x, n.cy); c.fillStyle = `rgba(226,214,192,${(0.62 * n.a).toFixed(3)})`; c.fillText(n.txt, n.x, n.cy);
        continue;
      }
      const { m, es, txt, x, y, cy, lw, alt, a, escolhido, comSimb } = n;
      if (temLS) c.letterSpacing = es.esp + 'px';
      if (es.enfeite === 'arvores' || es.enfeite === 'tufos') textura(c, es.enfeite, x, cy, lw, m, a);
      if (comSimb) enfeite(c, es.enfeite, x, y, m, a);
      c.font = escolhido ? es.f.replace(/ (400|500) /, ' 700 ') : es.f;
      c.lineWidth = 3.2; c.strokeStyle = `rgba(12,10,9,${(0.7 * a).toFixed(3)})`; c.strokeText(txt, x, cy);
      c.fillStyle = escolhido ? LATAO : cor(es.cor, a); c.fillText(txt, x, cy);
      if (es.enfeite === 'onda') {
        c.save(); c.globalAlpha = a * 0.7; c.beginPath();
        const w = lw * 0.42, yy = cy + alt * 0.5;
        for (let q = 0; q <= 16; q++) { const px = x - w + q / 16 * 2 * w, py = yy + Math.sin(q / 16 * PI2 * 2 + m.h * 6) * 1.6; if (q) c.lineTo(px, py); else c.moveTo(px, py); }
        c.strokeStyle = 'rgba(140,166,182,0.9)'; c.lineWidth = 1; c.stroke(); c.restore();
      }
    }
    if (temLS) c.letterSpacing = '0px';
  }
  function desenharRosa(c, vw, e) {
    const [x, y] = tela(vw, 0.062, 0.115), R = lim(28 * sqrt(e), 24, 62);
    if (x < -R || y < -R || x > S.cw + R || y > S.ch + R) return;
    c.save(); c.translate(x, y); c.globalAlpha = 0.58; c.lineJoin = 'round';
    c.beginPath(); c.arc(0, 0, R * 0.62, 0, PI2); c.strokeStyle = 'rgba(181,168,146,0.55)'; c.lineWidth = 1; c.stroke();
    for (let q = 0; q < 8; q++) {
      const a = q * Math.PI / 4, L = q % 2 ? R * 0.5 : R, w = q % 2 ? R * 0.09 : R * 0.13;
      const ca = Math.cos(a - Math.PI / 2), sa = Math.sin(a - Math.PI / 2), px = -sa, py = ca;
      for (const lado of [1, -1]) {
        c.beginPath(); c.moveTo(0, 0); c.lineTo(ca * L, sa * L); c.lineTo(ca * L * 0.22 + px * w * lado, sa * L * 0.22 + py * w * lado); c.closePath();
        c.fillStyle = lado > 0 ? 'rgba(201,180,140,0.9)' : 'rgba(20,15,12,0.9)'; c.fill();
      }
    }
    c.font = `${(R * 0.42).toFixed(1)}px ${F_TIT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(232,221,201,0.95)';
    c.fillText('N', 0, -R * 1.22);
    c.restore();
  }
  function desenharMoldura(c, vw) {
    const x = vw.ox, y = vw.oy, w = W0 * vw.k, h = H0 * vw.k;
    c.setLineDash([]);
    c.strokeStyle = 'rgba(0,0,0,0.6)'; c.lineWidth = 3; c.strokeRect(x - 1.5, y - 1.5, w + 3, h + 3);
    c.strokeStyle = 'rgba(10,8,7,0.92)'; c.lineWidth = 1.6; c.strokeRect(x + 3, y + 3, w - 6, h - 6);
    c.strokeStyle = 'rgba(181,168,146,0.26)'; c.lineWidth = 0.8; c.strokeRect(x + 6.5, y + 6.5, w - 13, h - 13);
  }
  function desenharRastro(c, vw) {
    const rs = rastroValido(); if (rs.length < 2) return;
    c.beginPath();
    rs.forEach((p, q) => { const [x, y] = tela(vw, p[0], p[1]); if (q) c.lineTo(x, y); else c.moveTo(x, y); });
    c.lineCap = 'round'; c.lineJoin = 'round'; c.setLineDash([1.5, 5]);
    c.strokeStyle = 'rgba(12,10,9,0.55)'; c.lineWidth = 3.6; c.stroke();
    c.strokeStyle = 'rgba(201,162,95,0.75)'; c.lineWidth = 1.8; c.stroke();
    c.setLineDash([]);
  }
  function rotaMemo(de, para) {
    const ch = de + '>' + para + '|' + Object.keys(G.descobertos || {}).length + '|' + (S.prep && S.prep.aberto ? 1 : 0) + '|' + (typeof ESTRADAS !== 'undefined' ? ESTRADAS.length : 0);
    if (S.rotaMemo && S.rotaMemo.ch === ch) return S.rotaMemo.r;
    const r = typeof rota === 'function' ? rota(de, para) : null;
    S.rotaMemo = { ch, r };
    return r;
  }
  function desenharEstradas(c, vw, e) {
    const sel = typeof UI !== 'undefined' ? UI.selMapa : null;
    const rt = sel && sel !== G.local && LOCAIS[sel] && LOCAIS[G.local] ? rotaMemo(G.local, sel) : null;
    const naRota = new Set();
    if (rt && rt.passos) for (const p of rt.passos) { naRota.add(p.de + '|' + p.id); naRota.add(p.id + '|' + p.de); }
    const ests = typeof estradasVisiveis === 'function' ? estradasVisiveis() : [];
    const terra = [], mar = [], marcadas = [];
    for (const [a, b, , o] of ests) {
      const A = LOCAIS[a], B = LOCAIS[b]; if (!A || !B) continue;
      const [ax, ay] = tela(vw, A.x, A.y), [bx, by] = tela(vw, B.x, B.y);
      const mx = ((A.x + B.x) / 2 * W0 + (MAPA.hash(a.length, b.length) - 0.5) * 30) * vw.k + vw.ox;
      const my = ((A.y + B.y) / 2 * H0 + (MAPA.hash(b.length, a.length) - 0.5) * 30) * vw.k + vw.oy;
      if (mmax(ax, bx, mx) < -10 || mmin(ax, bx, mx) > S.cw + 10 || mmax(ay, by, my) < -10 || mmin(ay, by, my) > S.ch + 10) continue;
      const s = [ax, ay, mx, my, bx, by];
      if (naRota.has(a + '|' + b)) marcadas.push(s); else (o && o.mar ? mar : terra).push(s);
    }
    const tracar = l => { c.beginPath(); for (const s of l) { c.moveTo(s[0], s[1]); c.quadraticCurveTo(s[2], s[3], s[4], s[5]); } };
    const lw = e < 1.2 ? 1.35 : 1.8;
    c.lineCap = 'round'; c.lineJoin = 'round'; c.setLineDash([]);
    if (terra.length) { tracar(terra); c.strokeStyle = 'rgba(206,184,142,0.2)'; c.lineWidth = lw + 2.6; c.stroke(); c.strokeStyle = 'rgba(24,17,12,0.88)'; c.lineWidth = lw; c.stroke(); }
    if (mar.length) { tracar(mar); c.setLineDash([5, 6]); c.strokeStyle = 'rgba(150,175,190,0.6)'; c.lineWidth = lw; c.stroke(); c.setLineDash([]); }
    if (marcadas.length) { tracar(marcadas); c.strokeStyle = 'rgba(12,10,9,0.72)'; c.lineWidth = 6.2; c.stroke(); c.strokeStyle = LATAO; c.lineWidth = 3; c.stroke(); }
    return rt;
  }
  /* Travessia pelo campo: linha tracejada reta do grupo até o ponto escolhido, ou até um lugar sem estrada conhecida. */
  function desenharTravessia(c, vw, rt) {
    if (typeof UI === 'undefined') return;
    const ori = LOCAIS[G.local]; if (!ori) return;
    let alvo = null;
    if (UI.selPonto && typeof UI.selPonto.x === 'number' && typeof UI.selPonto.y === 'number') alvo = UI.selPonto;
    else if (UI.selMapa && UI.selMapa !== G.local && LOCAIS[UI.selMapa] && !rt) alvo = LOCAIS[UI.selMapa];
    if (!alvo) return;
    const [ax, ay] = tela(vw, ori.x, ori.y), [bx, by] = tela(vw, alvo.x, alvo.y);
    c.lineCap = 'round'; c.setLineDash([]);
    c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by);
    c.strokeStyle = 'rgba(12,10,9,0.62)'; c.lineWidth = 5; c.stroke();
    c.setLineDash([8, 7]); c.strokeStyle = LATAO; c.lineWidth = 2.4; c.stroke();
    c.setLineDash([]);
  }
  function desenharGrupo(c, vw) {
    const L = LOCAIS[G.local];
    if (L) {
      const [x, y] = tela(vw, L.x, L.y);
      c.setLineDash([]);
      c.beginPath(); c.arc(x, y, 15, 0, PI2); c.strokeStyle = 'rgba(12,10,9,0.7)'; c.lineWidth = 5; c.stroke();
      c.strokeStyle = LATAO; c.lineWidth = 2.5; c.stroke();
      c.beginPath(); c.arc(x, y, 19.5, 0, PI2); c.strokeStyle = 'rgba(212,170,96,0.35)'; c.lineWidth = 2; c.stroke();
    }
    seguro(() => {
      if (typeof H === 'undefined' || !H.todos) return;
      const cont = {};
      for (const h of H.todos()) {
        if (!h || h.local === G.local) continue;
        const O = LOCAIS[h.local]; if (!O) continue;
        const q = cont[h.local] = (cont[h.local] || 0) + 1;
        const [x, y] = tela(vw, O.x, O.y);
        c.beginPath(); c.arc(x + 9 + (q - 1) * 7, y - 10, 3.6, 0, PI2); c.fillStyle = LATAO; c.fill(); c.strokeStyle = ESCURO; c.lineWidth = 1.3; c.stroke();
      }
    });
  }
  function desenharSelecao(c, vw) {
    if (typeof UI === 'undefined') return;
    const L = UI.selMapa && LOCAIS[UI.selMapa];
    if (L && typeof L.x === 'number') {
      const [x, y] = tela(vw, L.x, L.y);
      c.setLineDash([3, 3]); c.strokeStyle = LATAO; c.lineWidth = 1.5;
      c.beginPath(); c.arc(x, y, 12.5, 0, PI2); c.stroke(); c.setLineDash([]);
    }
    const p = UI.selPonto;
    if (p && typeof p.x === 'number' && typeof p.y === 'number') {
      const [x, y] = tela(vw, p.x, p.y), s = 6;
      c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - s, y - s); c.lineTo(x + s, y + s); c.moveTo(x + s, y - s); c.lineTo(x - s, y + s);
      c.strokeStyle = 'rgba(12,10,9,0.85)'; c.lineWidth = 5.5; c.stroke();
      c.strokeStyle = '#c8432f'; c.lineWidth = 2.6; c.stroke();
      c.setLineDash([3, 3]); c.strokeStyle = LATAO; c.lineWidth = 1.4;
      c.beginPath(); c.arc(x, y, 12, 0, PI2); c.stroke(); c.setLineDash([]);
    }
  }
  function desenharVinheta(c) {
    const g = c.createRadialGradient ? c.createRadialGradient(S.cw / 2, S.ch / 2, mmin(S.cw, S.ch) * 0.36, S.cw / 2, S.ch / 2, hypot(S.cw, S.ch) * 0.62) : null;
    if (!g) return;
    g.addColorStop(0, 'rgba(8,6,5,0)'); g.addColorStop(1, 'rgba(8,6,5,0.42)');
    c.fillStyle = g; c.fillRect(0, 0, S.cw, S.ch);
  }

  /* ---------- Camada de movimento ----------
     Num canvas próprio por cima do mapa (sem eventos, sem repintar ladrilhos), a ~10 quadros por segundo, como
     animação limitada: sombras de nuvens derivando, brilho fraco no mar, a borda da névoa respirando e o anel do
     grupo pulsando. Para quando a aba está oculta, quando o mapa sai da tela e durante arrasto ou zoom (aí a camada
     acompanha o redesenho normal, congelada). Com prefers-reduced-motion fica parada. */
  const MOV_MS = 100;
  const MOV_PARTES = { nuvens: true, brilho: true, borda: true, pulso: true };   // chaves para testes (MAPA._interno.mov)
  function texturaNuvem() {
    const N = 128, P = 6, cv = canvasNovo(N, N), c = cv && cv.getContext('2d');
    if (!c || !c.createImageData) return null;
    const img = c.createImageData(N, N), o = img.data;
    /* ruído de valor periódico (repete a cada N px sem emenda) em três oitavas */
    const rp = (x, y, per, sem) => {
      const xi = floor(x), yi = floor(y), xf = x - xi, yf = y - yi, m = q => ((q % per) + per) % per;
      const a = hashV(m(xi) + sem, m(yi)), b = hashV(m(xi + 1) + sem, m(yi)), cc = hashV(m(xi) + sem, m(yi + 1)), d = hashV(m(xi + 1) + sem, m(yi + 1));
      const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      return a + (b - a) * u + (cc - a) * v + (a - b - cc + d) * u * v;
    };
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const n = 0.55 * rp(x / N * P, y / N * P, P, 11) + 0.3 * rp(x / N * P * 2, y / N * P * 2, P * 2, 37) + 0.15 * rp(x / N * P * 4, y / N * P * 4, P * 4, 71);
      const i = (y * N + x) * 4;
      o[i] = 10; o[i + 1] = 12; o[i + 2] = 16; o[i + 3] = suave(0.5, 0.76, n) * 255;
    }
    c.putImageData(img, 0, 0);
    return cv;
  }
  /* Brilho do mar: reflexos curtos e deitados, em posições fixas no mundo (mais perto da costa), cada um
     cintilando no seu tempo. Vetor, então ficam nítidos em qualquer zoom; somem debaixo da névoa. */
  function pontosBrilho() {
    if (!S.baseT) return null;
    const N = 2400, out = new Float32Array(N * 3), sw = S.baseW, sh = S.baseH;
    let n = 0;
    for (let q = 0; n < N && q < N * 40; q++) {
      const u = hashV(q, 911), v = hashV(77, q), t = S.baseT[floor(v * sh) * sw + floor(u * sw)];
      if (!(t < -0.004) || hashV(q, 5) > 1 - 0.85 * suave(0.03, 0.4, -t)) continue;
      out[n * 3] = u; out[n * 3 + 1] = v; out[n * 3 + 2] = hashV(q, 13);
      n++;
    }
    return out.subarray(0, n * 3);
  }
  /* construir: só o relógio da camada constrói as texturas (fora do primeiro quadro, que precisa ser rápido) */
  function movimento(construir) {
    const ov = S.ov;
    if (!ov || !MAPA.vista || !S.cw || typeof ov.getContext !== 'function') return;
    const t0 = agora(), rv = mmin(S.r, 1.5), w = Math.round(S.cw * rv), h = Math.round(S.ch * rv);
    if (ov.width !== w) ov.width = w;
    if (ov.height !== h) ov.height = h;
    if (ov.style) { ov.style.width = S.cw + 'px'; ov.style.height = S.ch + 'px'; }
    const c = ov.getContext('2d'); if (!c) return;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, w, h);
    c.setTransform(rv, 0, 0, rv, 0, 0);
    const vw = vista(), k = vw.k, t = S.tAnim / 1000;
    const x0 = mmax(0, vw.ox), y0 = mmax(0, vw.oy), x1 = mmin(S.cw, vw.ox + W0 * k), y1 = mmin(S.ch, vw.oy + H0 * k);
    if (x1 > x0 && y1 > y0) {
      c.save(); c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip();
      /* sombras de nuvens: textura de 128 px (1 px = 10 unidades-base) que deriva devagar para leste */
      if (S.nuvem === undefined && construir) S.nuvem = texturaNuvem();
      const liga = MOV_PARTES;
      if (S.nuvem && c.createPattern && liga.nuvens) {
        const pad = c.createPattern(S.nuvem, 'repeat');
        if (pad) {
          for (const [esc, vx, vy, a] of [[10, 7, 2.2, 0.2], [17, 4.4, -1.3, 0.11]]) {
            const sc = esc * k, tx = vw.ox + ((t * vx) % (128 * esc)) * k, ty = vw.oy + ((t * vy) % (128 * esc)) * k;
            c.save(); c.translate(tx, ty); c.scale(sc, sc);
            c.globalAlpha = a; c.fillStyle = pad; c.fillRect((x0 - tx) / sc, (y0 - ty) / sc, (x1 - x0) / sc, (y1 - y0) / sc);
            c.restore();
          }
        }
      }
      /* brilho do mar, alternando entre duas texturas */
      if (!S.brilho && construir) S.brilho = pontosBrilho();
      const X0 = (x0 - vw.ox) / k, Y0 = (y0 - vw.oy) / k, X1 = (x1 - vw.ox) / k, Y1 = (y1 - vw.oy) / k;
      const sub = (img, a) => { if (!img || a < 0.01) return; const d = img.width / W0; c.globalAlpha = a; c.drawImage(img, X0 * d, Y0 * d, (X1 - X0) * d, (Y1 - Y0) * d, x0, y0, x1 - x0, y1 - y0); };
      if (S.brilho && liga.brilho) {
        /* quatro faixas de intensidade, um traço por faixa */
        const B = S.brilho, u0 = X0 / W0, u1 = X1 / W0, v0 = Y0 / H0, v1 = Y1 / H0, comp = lim(2.4 * sqrt(k / 0.6), 2, 7);
        const caminhos = [[], [], [], []];
        for (let q = 0; q < B.length; q += 3) {
          const u = B[q], v = B[q + 1];
          if (u < u0 || u > u1 || v < v0 || v > v1) continue;
          const a = (0.5 + 0.5 * Math.sin(t * (1.1 + B[q + 2]) + B[q + 2] * 40)) * revelado(u, v);
          if (a < 0.4) continue;
          caminhos[mmin(3, floor(a * 4))].push(u * W0 * k + vw.ox, v * H0 * k + vw.oy, comp * (0.6 + B[q + 2]));
        }
        c.lineCap = 'round'; c.strokeStyle = 'rgb(200,214,218)'; c.lineWidth = 1.1;
        for (let b = 0; b < 4; b++) {
          const l = caminhos[b]; if (!l.length) continue;
          c.globalAlpha = (b + 0.5) / 4 * 0.4; c.beginPath();
          for (let q = 0; q < l.length; q += 3) { c.moveTo(l[q] - l[q + 2], l[q + 1]); c.lineTo(l[q] + l[q + 2], l[q + 1]); }
          c.stroke();
        }
      }
      /* a borda da névoa engrossa e afina de leve */
      if (S.borda && liga.borda) sub(S.borda, 0.2 + 0.17 * Math.sin(t * 0.85));
      c.restore();
    }
    /* o anel do grupo pulsa */
    const L = typeof G !== 'undefined' && G && LOCAIS[G.local];
    if (L && !S.reduzido && MOV_PARTES.pulso) {
      const [gx, gy] = tela(vw, L.x, L.y);
      for (const atraso of [0, 1.2]) {
        const p = ((t + atraso) % 2.4) / 2.4;
        c.globalAlpha = 0.5 * (1 - p) * (1 - p);
        c.beginPath(); c.arc(gx, gy, 16 + 15 * p, 0, PI2); c.strokeStyle = LATAO; c.lineWidth = 2 - p; c.stroke();
      }
    }
    c.globalAlpha = 1;
    const ms = agora() - t0, st = S.stats;
    st.mov = ms; st.movN = (st.movN || 0) + 1; st.movMedio = (st.movMedio || 0) + (ms - (st.movMedio || 0)) / mmin(st.movN, 60); st.movMax = mmax(st.movMax || 0, ms);
  }
  function movAtivo() {
    return !S.reduzido && !!S.ov && typeof document !== 'undefined' && !document.hidden && S.naTela !== false && !!document.getElementById('mapa') && S.ov.isConnected !== false;
  }
  function passoMov() {
    S.movTimer = 0;
    if (!movAtivo()) return;   // volta pela troca de aba, pelo observador de tela ou no próximo montar
    const t = agora(), interagindo = S.ponteiros.size > 0 || !!S.anim || t - S.ultimaInteracao < 250;
    if (!interagindo) { S.tAnim += lim(t - S.tMov, 0, 150); seguro(() => movimento(true)); }
    S.tMov = t;
    S.movTimer = setTimeout(passoMov, MOV_MS);
  }
  function iniciarMov() {
    if (S.movTimer || !temRAF() || !movAtivo()) return;   // sem navegador de verdade (teste de fumaça), nada de relógio
    S.tMov = agora();
    S.movTimer = setTimeout(passoMov, MOV_MS);
  }

  /* ---------- Vista: tamanho do canvas, transformação e limites ---------- */
  function ajustar(cv) {
    const pai = cv.parentNode;
    let cw = (pai && pai.clientWidth) || 0;
    if (!cw && cv.getBoundingClientRect) { const r = cv.getBoundingClientRect(); cw = (r && r.width) || 0; }
    cw = mmax(200, Math.round(cw || W0));
    const janela = typeof window !== 'undefined' ? window : {};
    const vh = janela.innerHeight || 800;
    let ch = cw * H0 / W0;
    if (cw < 700) ch = mmax(ch, mmin(cw * 1.08, vh * 0.62));   // no celular o mapa ganha altura
    ch = Math.round(mmax(180, mmin(ch, vh * 0.8)));
    let r = mmin(janela.devicePixelRatio || 1, 3);
    if (cw * ch * r * r > 6e6) r = sqrt(6e6 / (cw * ch));
    const dw = Math.round(cw * r), dh = Math.round(ch * r);
    if (cv.width !== dw) cv.width = dw;
    if (cv.height !== dh) cv.height = dh;
    if (cv.style) { cv.style.width = cw + 'px'; cv.style.height = ch + 'px'; }
    S.cw = cw; S.ch = ch; S.r = dw / cw;
  }
  const k0 = () => mmin(S.cw / W0, S.ch / H0);
  function vista() {
    const v = MAPA.vista, k = k0() * v.z;
    return { k, k0: k0(), ox: S.cw / 2 - v.cx * W0 * k, oy: S.ch / 2 - v.cy * H0 * k };
  }
  function limitar() {
    const v = MAPA.vista; if (!v || !S.cw) return;
    v.z = lim(+v.z || 1, ZMIN, ZMAX);
    const k = k0() * v.z, folga = 36 / k * suave(1, 1.4, v.z);
    const mw = S.cw / 2 / k, mh = S.ch / 2 / k;
    const fixa = (lo, hi, val) => (lo >= hi ? (lo + hi) / 2 : lim(val, lo, hi));
    v.cx = fixa(mw - folga, W0 - mw + folga, (Number.isFinite(+v.cx) ? +v.cx : 0.5) * W0) / W0;
    v.cy = fixa(mh - folga, H0 - mh + folga, (Number.isFinite(+v.cy) ? +v.cy : 0.5) * H0) / H0;
  }
  const zMedio = () => 1.7 * 0.6 / k0();   // zoom em que vilas e masmorras ganham nome
  function iniciarVista() {
    const L = LOCAIS[G.local];
    MAPA.vista = { cx: L ? L.x : 0.5, cy: L ? L.y : 0.5, z: lim(0.55 / k0(), ZMIN, 2.4) };
    S.ultimoLocal = G.local;
  }
  /* Se o grupo viajou para fora da vista desde o último quadro, recentra nele (mantendo o zoom). */
  function seguirGrupo() {
    if (S.ultimoLocal === G.local) return;
    S.ultimoLocal = G.local;
    const L = LOCAIS[G.local]; if (!L) return;
    const vw = vista(), [x, y] = tela(vw, L.x, L.y);
    if (x < S.cw * 0.12 || x > S.cw * 0.88 || y < S.ch * 0.12 || y > S.ch * 0.88) { MAPA.vista.cx = L.x; MAPA.vista.cy = L.y; }
  }

  /* ---------- Quadro ---------- */
  function desenharTerreno(c, vw) {
    const r = S.r, kd = vw.k * r;
    const X0 = mmax(0, -vw.ox / vw.k), X1 = mmin(W0, (S.cw - vw.ox) / vw.k), Y0 = mmax(0, -vw.oy / vw.k), Y1 = mmin(H0, (S.ch - vw.oy) / vw.k);
    S.fila = []; S.visiveis = 0;
    if (X1 <= X0 || Y1 <= Y0) return;
    const n = lim(Math.ceil(Math.log2(kd / (dens(0) * SOBRE))), 0, NMAX) + 0;   // + 0: nunca -0
    S.stats.nivel = n;
    const precisa = n > 0 ? ladrilhosEm(n, X0, X1, Y0, Y1, vw) : [];
    const completo = precisa.every(q => S.ladrilhos.has(q.chave));
    if (!completo || !n) {
      const d0 = S.base ? S.base.width / W0 : 1, ax = Math.round((X0 * vw.k + vw.ox) * r), ay = Math.round((Y0 * vw.k + vw.oy) * r);
      const bx = Math.round((X1 * vw.k + vw.ox) * r), by = Math.round((Y1 * vw.k + vw.oy) * r);
      if (S.base) c.drawImage(S.base, X0 * d0, Y0 * d0, (X1 - X0) * d0, (Y1 - Y0) * d0, ax, ay, bx - ax, by - ay);
      for (const m of [n - 2, n - 1, n + 1]) if (m >= 1 && m <= NMAX) for (const q of ladrilhosEm(m, X0, X1, Y0, Y1, vw)) { const L = S.ladrilhos.get(q.chave); if (L) desenharLadrilho(c, q, L, vw); }
    }
    for (const q of precisa) { const L = S.ladrilhos.get(q.chave); if (L) desenharLadrilho(c, q, L, vw); }
    /* fila: primeiro uma cobertura grosseira (n-2, poucos ladrilhos), depois o nível certo, do centro para fora */
    const fila = [], baseQ = { chave: 'base', base: true, n: 0 };
    if (!S.baseCheia && n === 0) fila.push(baseQ);              // em 1× a base é o próprio nível de exibição
    if (!completo && n - 2 >= 1) for (const q of ladrilhosEm(n - 2, X0, X1, Y0, Y1, vw)) if (!S.ladrilhos.has(q.chave)) fila.push(q);
    for (const q of precisa) if (!S.ladrilhos.has(q.chave)) fila.push(q);
    if (!S.baseCheia && n > 0) fila.push(baseQ);                // senão, ela vem depois (serve de reserva e de névoa)
    S.fila = fila; S.visiveis = precisa.length;
    if (S.job && !fila.some(q => q.chave === S.job.q.chave)) S.job = null;
  }
  function desenharQuadro() {
    if (typeof G === 'undefined' || !G || typeof LOCAIS === 'undefined' || typeof document === 'undefined') return;
    const cv = document.getElementById('mapa');
    if (!cv || typeof cv.getContext !== 'function') return;
    const t0 = agora();
    const P = preparar(false); if (!P) return;
    if (!S.base) gerarPrevia(P);
    ajustar(cv);
    if (!MAPA.vista || typeof MAPA.vista.z !== 'number') iniciarVista();
    seguirGrupo();
    limitar();
    const c = cv.getContext('2d'); if (!c) return;
    S.quadroN++; S.sujo = false;
    const vw = vista(), e = vw.k / 0.6;
    /* cada etapa é medida (MAPA.stats.fases, em ms, do último quadro) e protegida: um erro não apaga o resto */
    const fases = S.stats.fases;
    const fase = (nome, fn) => { const a = agora(), r = seguro(fn); fases[nome] = +(agora() - a).toFixed(2); return r; };
    fase('nevoa', construirNevoa);
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    c.fillStyle = '#0c0a09'; c.fillRect(0, 0, cv.width, cv.height);
    c.imageSmoothingEnabled = true;
    fase('terreno', () => desenharTerreno(c, vw));
    c.setTransform(S.r, 0, 0, S.r, 0, 0);
    const disp = fase('dispor', () => dispor(c, vw, e)) || { icones: [], pontos: [], rotulos: [], alvos: [], ocup: novaGrade(), faixa: 0, nomes: [] };
    fase('glifos', () => desenharGlifos(c, P, vw, disp));
    fase('veu', () => { desenharReinosManto(c, vw, e); desenharNevoa(c, vw); desenharRegioes(c, vw, e, disp); desenharRosa(c, vw, e); desenharMoldura(c, vw); desenharRastro(c, vw); });
    const rt = fase('estradas', () => desenharEstradas(c, vw, e));
    fase('nomes', () => { desenharTravessia(c, vw, rt); desenharNomes(c, disp.nomes); });
    fase('lugares', () => { desenharLugares(c, disp); desenharGrupo(c, vw); desenharSelecao(c, vw); desenharReinosNomes(c, vw, e); desenharVinheta(c); });
    if (S.ov) fase('mov', () => movimento(false));   // a camada de movimento acompanha a vista nova, no instante em que parou
    S.alvos = disp.alvos;
    atualizarBotoes();
    const st = S.stats, ms = agora() - t0;
    st.quadro = ms; st.quadroMax = mmax(st.quadroMax, ms);
    if (S.fila.length || S.job) { if (st.pronto) { st.pronto = false; S.esperaDesde = t0; } }
  }
  function marcarPronto() { const st = S.stats; if (!st.pronto) { st.pronto = true; st.prontoEm = agora() - S.esperaDesde; } }
  function pedirQuadro() { if (!S.raf && temRAF()) S.raf = requestAnimationFrame(quadro); }
  function pedirDesenho() { S.sujo = true; if (temRAF()) pedirQuadro(); else desenharQuadro(); }
  /* Um quadro de trabalho: avança a animação, gera ladrilhos dentro de um orçamento de tempo (menor durante
     arrasto e zoom) e redesenha se algo mudou. Só se reagenda enquanto houver animação ou ladrilho na fila. */
  function quadro() {
    S.raf = 0;
    seguro(() => {
      if (typeof document === 'undefined' || !document.getElementById('mapa')) { S.anim = null; S.ponteiros.clear(); return; }
      const t = agora();
      if (S.anim) passoAnim(t);
      const interagindo = S.ponteiros.size > 0 || !!S.anim || t - S.ultimaInteracao < 180;
      const novos = trabalhar(t + (interagindo ? 6 : 22));   // parado, o refino pode gastar mais do quadro
      if (S.sujo || novos) desenharQuadro();
      if (S.anim || S.fila.length || S.job) pedirQuadro(); else marcarPronto();
    });
  }

  /* ---------- Movimento ---------- */
  function zoomEm(f, x, y) {
    const v = MAPA.vista; if (!v || !S.cw) return;
    const vw = vista(), X = (x - vw.ox) / vw.k, Y = (y - vw.oy) / vw.k;
    v.z = lim(v.z * f, ZMIN, ZMAX);
    const k = vw.k0 * v.z;
    v.cx = (X - (x - S.cw / 2) / k) / W0; v.cy = (Y - (y - S.ch / 2) / k) / H0;
    limitar(); S.ultimaInteracao = agora(); pedirDesenho();
  }
  function arrastar(dx, dy) {
    const v = MAPA.vista; if (!v || !S.cw) return;
    const k = vista().k;
    v.cx -= dx / (k * W0); v.cy -= dy / (k * H0);
    limitar(); S.ultimaInteracao = agora(); pedirDesenho();
  }
  function animar(alvo, dur) {
    const v = MAPA.vista; if (!v) return;
    if (!temRAF()) { Object.assign(v, alvo.z !== undefined ? { z: alvo.z } : {}); if (alvo.cx !== undefined) { v.cx = alvo.cx; v.cy = alvo.cy; } if (alvo.ancora) { const a = alvo.ancora, k = k0() * v.z; v.cx = (a.X - (a.x - S.cw / 2) / k) / W0; v.cy = (a.Y - (a.y - S.ch / 2) / k) / H0; } limitar(); desenharQuadro(); return; }
    S.anim = { de: { cx: v.cx, cy: v.cy, z: v.z }, para: alvo, t0: agora(), dur };
    pedirQuadro();
  }
  function passoAnim(t) {
    const a = S.anim, v = MAPA.vista, q = lim((t - a.t0) / a.dur, 0, 1), e = q * q * (3 - 2 * q);
    const z1 = a.para.z !== undefined ? a.para.z : a.de.z;
    v.z = Math.exp(Math.log(a.de.z) + (Math.log(z1) - Math.log(a.de.z)) * e);
    if (a.para.ancora) { const p = a.para.ancora, k = k0() * v.z; v.cx = (p.X - (p.x - S.cw / 2) / k) / W0; v.cy = (p.Y - (p.y - S.ch / 2) / k) / H0; }
    else if (a.para.cx !== undefined) { v.cx = a.de.cx + (a.para.cx - a.de.cx) * e; v.cy = a.de.cy + (a.para.cy - a.de.cy) * e; }
    limitar(); S.sujo = true; S.ultimaInteracao = t;
    if (q >= 1) S.anim = null;
  }
  function animarZoom(f, x, y) {
    const v = MAPA.vista; if (!v || !S.cw) return;
    const vw = vista();
    animar({ z: lim(v.z * f, ZMIN, ZMAX), ancora: { X: (x - vw.ox) / vw.k, Y: (y - vw.oy) / vw.k, x, y } }, 200);
  }
  function centralizar() {
    const v = MAPA.vista, L = typeof G !== 'undefined' && G && LOCAIS[G.local];
    if (!v || !L || !S.cw) return;
    const antes = { cx: v.cx, cy: v.cy, z: v.z };
    v.cx = L.x; v.cy = L.y; v.z = lim(mmax(v.z, zMedio()), ZMIN, ZMAX); limitar();
    const alvo = { cx: v.cx, cy: v.cy, z: v.z };
    Object.assign(v, antes);
    animar(alvo, 320);
  }

  /* ---------- Entrada: mouse, toque, roda e teclado ---------- */
  function posicao(cv, ev) { const r = cv.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; }
  /* O alvo sob (x, y): ícone ou ponto de lugar (o mais perto), rótulo de lugar ou nome de marco. */
  function alvoEm(x, y, tol) {
    let melhor = null, dm = Infinity;
    for (const a of S.alvos) {
      if (a.rot) {
        const r = a.rot, d = a.marco ? 0.6 : 0.5;
        if (x >= r[0] - 2 && x <= r[2] + 2 && y >= r[1] - 2 && y <= r[3] + 2 && d < dm) { dm = d; melhor = a; }
        continue;
      }
      const d = hypot(a.x - x, a.y - y) - a.r;
      if (d < tol && d < dm) { dm = d; melhor = a; }
    }
    return melhor;
  }
  function selecionar(x, y, tipo) {
    if (typeof UI === 'undefined') return;
    const a = alvoEm(x, y, tipo === 'touch' || tipo === 'pen' ? 14 : 8);
    if (a && a.marco) { UI.selPonto = { x: a.marco.x, y: a.marco.y, marco: a.marco.n }; UI.selMapa = null; }
    else if (a) { UI.selMapa = a.id; UI.selPonto = null; }
    else {
      const vw = vista(), u = (x - vw.ox) / vw.k / W0, v = (y - vw.oy) / vw.k / H0;
      if (u >= 0 && u <= 1 && v >= 0 && v <= 1 && MAPA.terra(u, v) > 0) { UI.selPonto = { x: Math.round(u * 1e4) / 1e4, y: Math.round(v * 1e4) / 1e4 }; UI.selMapa = null; }
      else { UI.selPonto = null; UI.selMapa = null; }
    }
    if (typeof UI.render === 'function') UI.render(); else pedirDesenho();
  }
  /* Clique ou toque curto seleciona; dois toques seguidos no mesmo lugar aproximam. */
  function clique(x, y, tipo) {
    const t = Date.now(), u = S.ultimoToque;
    if (u && t - u.t < 330 && hypot(x - u.x, y - u.y) < 26) { S.ultimoToque = null; animarZoom(2, x, y); return; }
    S.ultimoToque = { t, x, y };
    selecionar(x, y, tipo);
  }
  function medirPinca() {
    const ps = [...S.ponteiros.values()];
    if (ps.length < 2) return null;
    return { d: mmax(10, hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y)), x: (ps[0].x + ps[1].x) / 2, y: (ps[0].y + ps[1].y) / 2 };
  }
  function esconderDica() { if (S.dicaVista) return; S.dicaVista = true; if (S.dica && S.dica.style) S.dica.style.opacity = '0'; }
  function aoApertar(cv, ev) {
    if (ev.pointerType === 'mouse' && ev.button !== 0) return;
    const [x, y] = posicao(cv, ev);
    if (cv.setPointerCapture) try { cv.setPointerCapture(ev.pointerId); } catch (e) { /* ponteiro já solto */ }
    S.ponteiros.set(ev.pointerId, { x, y });
    S.anim = null; esconderDica();
    if (S.ponteiros.size === 1) S.gesto = { x0: x, y0: y, t0: Date.now(), movido: false, multi: false, tipo: ev.pointerType || 'mouse' };
    else { if (S.gesto) S.gesto.multi = true; S.pinca = medirPinca(); }
    if (cv.focus) try { cv.focus({ preventScroll: true }); } catch (e) { /* sem foco */ }
    if (ev.pointerType !== 'mouse' && ev.preventDefault) ev.preventDefault();
  }
  function aoMover(cv, ev) {
    const p = S.ponteiros.get(ev.pointerId);
    const [x, y] = posicao(cv, ev);
    if (!p) { if (ev.pointerType === 'mouse' && cv.style) cv.style.cursor = alvoEm(x, y, 6) ? 'pointer' : 'grab'; return; }
    const dx = x - p.x, dy = y - p.y; p.x = x; p.y = y;
    const g = S.gesto;
    if (S.ponteiros.size >= 2) {
      const nova = medirPinca();
      if (S.pinca && nova) { arrastar(nova.x - S.pinca.x, nova.y - S.pinca.y); zoomEm(nova.d / S.pinca.d, nova.x, nova.y); }
      S.pinca = nova; if (g) g.movido = true;
    } else if (g) {
      if (!g.movido && hypot(x - g.x0, y - g.y0) > (g.tipo === 'mouse' ? 4 : 9)) { g.movido = true; if (cv.style) cv.style.cursor = 'grabbing'; arrastar(x - g.x0, y - g.y0); }
      else if (g.movido) arrastar(dx, dy);
    }
  }
  function aoSoltar(cv, ev, ok) {
    if (!S.ponteiros.has(ev.pointerId)) return;
    S.ponteiros.delete(ev.pointerId);
    const g = S.gesto;
    if (S.ponteiros.size === 1) { S.pinca = null; if (g) g.movido = true; return; }
    if (S.ponteiros.size > 1) { S.pinca = medirPinca(); return; }
    S.gesto = null; S.pinca = null;
    if (cv.style) cv.style.cursor = 'grab';
    S.ultimaInteracao = -1e9;   // terminou o gesto: os ladrilhos voltam a ter o orçamento cheio
    if (ok && g && !g.movido && !g.multi && (g.tipo === 'mouse' || Date.now() - g.t0 < 650)) clique(g.x0, g.y0, g.tipo);
    else pedirQuadro();
  }
  function aoRolar(cv, ev) {
    let dy = ev.deltaY || 0;
    if (ev.deltaMode === 1) dy *= 16; else if (ev.deltaMode === 2) dy *= 400;
    const v = MAPA.vista;
    if (!dy || !v || (dy > 0 && v.z <= ZMIN + 1e-6 && !ev.ctrlKey)) return;   // no zoom mínimo, a roda volta a rolar a página
    if (ev.preventDefault) ev.preventDefault();
    const [x, y] = posicao(cv, ev);
    S.anim = null; esconderDica();
    zoomEm(Math.exp(-dy * (ev.ctrlKey ? 0.01 : 0.0022)), x, y);
  }
  function aoTeclar(ev) {
    const p = 70;
    switch (ev.key) {
      case 'ArrowLeft': arrastar(p, 0); break;
      case 'ArrowRight': arrastar(-p, 0); break;
      case 'ArrowUp': arrastar(0, p); break;
      case 'ArrowDown': arrastar(0, -p); break;
      case '+': case '=': animarZoom(1.6, S.cw / 2, S.ch / 2); break;
      case '-': case '_': animarZoom(1 / 1.6, S.cw / 2, S.ch / 2); break;
      case '0': case 'Home': centralizar(); break;
      default: return;
    }
    if (ev.preventDefault) ev.preventDefault();
  }
  function ligar(cv) {
    if (typeof cv.addEventListener !== 'function') return;
    cv.addEventListener('pointerdown', ev => seguro(() => aoApertar(cv, ev)));
    cv.addEventListener('pointermove', ev => seguro(() => aoMover(cv, ev)));
    cv.addEventListener('pointerup', ev => seguro(() => aoSoltar(cv, ev, true)));
    cv.addEventListener('pointercancel', ev => seguro(() => aoSoltar(cv, ev, false)));
    cv.addEventListener('wheel', ev => seguro(() => aoRolar(cv, ev)), { passive: false });
    cv.addEventListener('keydown', ev => seguro(() => aoTeclar(ev)));
  }

  /* ---------- Controles injetados (+, −, centralizar) ---------- */
  const CSS = `.mapa-vista{position:relative;overflow:hidden!important;max-height:none!important}
.mapa-vista>canvas#mapa{display:block;max-width:none;touch-action:none;cursor:grab;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;outline:none}
.mapa-vista>canvas#mapa:focus-visible{outline:2px solid var(--latao,#c9a25f);outline-offset:-2px}
.mapa-vista>canvas.mapa-mov{position:absolute;left:0;top:0;pointer-events:none;z-index:1}
.mapa-ctrl{position:absolute;top:10px;right:10px;display:flex;flex-direction:column;gap:6px;z-index:2}
.mapa-ctrl button{width:36px;height:36px;padding:0;display:grid;place-items:center;background:rgba(27,23,21,0.9);border:1px solid var(--linha,#3b322b);color:var(--osso,#e8ddc9);border-radius:3px;box-shadow:0 1px 4px rgba(0,0,0,0.55);cursor:pointer}
.mapa-ctrl button:hover:not(:disabled){background:var(--elevado,#25201c);border-color:var(--osso3,#7f7464)}
.mapa-ctrl button:disabled{opacity:0.38;cursor:default}
.mapa-ctrl svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round}
.mapa-dica{position:absolute;left:10px;bottom:10px;right:56px;width:max-content;max-width:calc(100% - 66px);font:0.8rem/1.3 var(--f-ui,sans-serif);color:var(--osso2,#b5a892);background:rgba(18,16,16,0.82);border:1px solid var(--linha,#3b322b);padding:4px 9px;border-radius:3px;pointer-events:none;transition:opacity 0.5s}
@media (pointer:coarse){.mapa-ctrl button{width:42px;height:42px}}`;
  const SVG = {
    mais: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg>',
    menos: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12"/></svg>',
    grupo: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="5.2"/><circle cx="10" cy="10" r="1.2"/><path d="M10 1.5v3.2M10 15.3v3.2M1.5 10h3.2M15.3 10h3.2"/></svg>'
  };
  function injetarEstilo() {
    if (S.estilo || !document.head || typeof document.head.appendChild !== 'function') return;
    const st = document.createElement('style'); st.id = 'mapa-estilo'; st.textContent = CSS;
    document.head.appendChild(st); S.estilo = st;
  }
  function controles(cv) {
    const pai = cv.parentNode;
    if (!pai || typeof pai.appendChild !== 'function' || typeof pai.querySelector !== 'function') return;
    injetarEstilo();
    if (pai.classList) pai.classList.add('mapa-vista');
    const ov = document.createElement('canvas');
    ov.className = 'mapa-mov'; ov.width = 1; ov.height = 1;
    if (ov.setAttribute) ov.setAttribute('aria-hidden', 'true');
    if (typeof pai.insertBefore === 'function') pai.insertBefore(ov, cv.nextSibling); else pai.appendChild(ov);
    S.ov = ov;
    const box = document.createElement('div');
    box.className = 'mapa-ctrl';
    box.innerHTML = `<button type="button" data-mz="mais" title="Aproximar (+)" aria-label="Aproximar">${SVG.mais}</button>`
      + `<button type="button" data-mz="menos" title="Afastar (−)" aria-label="Afastar">${SVG.menos}</button>`
      + `<button type="button" data-mz="grupo" title="Centralizar no grupo (0)" aria-label="Centralizar no grupo">${SVG.grupo}</button>`;
    pai.appendChild(box);
    box.addEventListener('click', ev => seguro(() => {
      const b = ev.target && ev.target.closest ? ev.target.closest('button[data-mz]') : null;
      if (!b || b.disabled) return;
      ev.preventDefault(); esconderDica();
      const q = b.dataset.mz;
      if (q === 'mais') animarZoom(1.6, S.cw / 2, S.ch / 2);
      else if (q === 'menos') animarZoom(1 / 1.6, S.cw / 2, S.ch / 2);
      else centralizar();
    }));
    S.botoes = { mais: box.querySelector('[data-mz="mais"]'), menos: box.querySelector('[data-mz="menos"]') };
    S.dica = null;
    if (!S.dicaVista) {
      const toque = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      const d = document.createElement('div');
      d.className = 'mapa-dica';
      d.textContent = toque ? 'Arraste para mover · pince para aproximar · toque num lugar ou em qualquer terra' : 'Arraste para mover · role para aproximar · clique num lugar ou em qualquer terra';
      pai.appendChild(d); S.dica = d;
      if (temRAF()) setTimeout(esconderDica, 9000);   // some sozinha depois de um tempo
    }
    if (typeof ResizeObserver === 'function') {
      if (S.obs) S.obs.disconnect();
      S.obs = new ResizeObserver(() => { if (pai.clientWidth && abs(pai.clientWidth - S.cw) > 1) pedirDesenho(); });
      S.obs.observe(pai);
    }
  }
  function atualizarBotoes() {
    const b = S.botoes, v = MAPA.vista; if (!b || !v) return;
    if (b.mais) b.mais.disabled = v.z >= ZMAX - 1e-3;
    if (b.menos) b.menos.disabled = v.z <= ZMIN + 1e-3;
  }

  /* ---------- API ---------- */
  const MAPA = {
    W: W0, H: H0,
    vista: null,
    stats: S.stats,
    /* Funções do terreno: idênticas às do mapa antigo (outros módulos e o teste de fumaça dependem da saída). */
    hash(x, y) { let h = x * 374761393 + y * 668265263; h = (h ^ (h >> 13)) * 1274126177; return ((h ^ (h >> 16)) >>> 0) / 4294967295; },
    ruido(x, y) {
      const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      const s = t => t * t * (3 - 2 * t);
      const a = MAPA.hash(xi, yi), b = MAPA.hash(xi + 1, yi), c = MAPA.hash(xi, yi + 1), d = MAPA.hash(xi + 1, yi + 1);
      const u = s(xf), v = s(yf);
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    },
    fbm(x, y, o = 4) { let t = 0, amp = 0.5, f = 1, n = 0; for (let i = 0; i < o; i++) { t += amp * MAPA.ruido(x * f, y * f); n += amp; amp *= 0.5; f *= 2; } return t / n; },
    terra(u, v) {
      const c = TERRENO.continente;
      let t = 1 - ((u - c.cx) / c.rx) ** 2 - ((v - c.cy) / c.ry) ** 2;
      t += (MAPA.fbm(u * 6, v * 6, 4) - 0.5) * 0.45;
      for (const [x, y, r] of [[0.24, 0.1, 0.1], [0.15, 0.36, 0.09], [0.19, 0.7, 0.09]]) t = Math.max(t, 1 - Math.hypot(u - x, (v - y) * 0.8) / r + (MAPA.fbm(u * 9, v * 9, 3) - 0.5) * 0.5 - 0.15);
      for (const [x, y, r] of TERRENO.ilhas) t = Math.max(t, 1 - Math.hypot(u - x, v - y) / r + (MAPA.fbm(u * 14, v * 14, 2) - 0.5) * 0.6);
      return t;
    },
    regiao(u, v) {
      const wu = u + (MAPA.fbm(u * 5 + 11, v * 5, 3) - 0.5) * 0.09, wv = v + (MAPA.fbm(u * 5, v * 5 + 7, 3) - 0.5) * 0.09;
      let melhor = 'brumafunda', d = 9;
      for (const [reg, pts] of Object.entries(TERRENO.sementes)) for (const [x, y] of pts) { const dd = (wu - x) ** 2 + ((wv - y) * 1.15) ** 2; if (dd < d) { d = dd; melhor = reg; } }
      if (melhor === 'limiar' && !(G && G.flags.limiar_aberto)) melhor = 'planicie_rubra';
      return melhor;
    },
    rgb(hex) { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; },

    /* Liga o canvas #mapa recém-criado pelo UI.render: tamanho, controles, eventos e primeiro quadro. */
    montar() {
      seguro(() => {
        if (typeof document === 'undefined' || !document.getElementById) return;
        const cv = document.getElementById('mapa');
        if (!cv || typeof cv.getContext !== 'function') return;
        const t0 = agora();
        S.montadoEm = t0; S.esperaDesde = t0; S.stats.pronto = false;
        S.ponteiros.clear(); S.gesto = null; S.pinca = null; S.ov = null;
        preparar(true);
        cv.tabIndex = 0;
        controles(cv);
        ligar(cv);
        const janela = typeof window !== 'undefined' ? window : null;
        S.reduzido = !!(janela && janela.matchMedia && janela.matchMedia('(prefers-reduced-motion: reduce)').matches);
        desenharQuadro();
        S.stats.primeiro = agora() - t0;
        if (S.fila.length || S.job) pedirQuadro(); else marcarPronto();
        if (!S.fontes && document.fonts && document.fonts.ready && document.fonts.ready.then) {
          S.fontes = true;
          document.fonts.ready.then(() => { S.larguras.clear(); pedirDesenho(); });
        }
        /* relógio da camada de movimento: pausa com a aba oculta e com o mapa fora da tela */
        if (!S.ouvintes && typeof document.addEventListener === 'function') {
          S.ouvintes = true;
          document.addEventListener('visibilitychange', () => { if (!document.hidden) iniciarMov(); });
        }
        if (typeof IntersectionObserver === 'function') {
          if (S.obsTela) S.obsTela.disconnect();
          S.naTela = true;
          S.obsTela = new IntersectionObserver(ents => { const e = ents[ents.length - 1]; S.naTela = !!(e && e.isIntersecting); if (S.naTela) iniciarMov(); });
          S.obsTela.observe(cv);
        }
        iniciarMov();
      });
    },
    desenhar() { seguro(() => { desenharQuadro(); if (S.fila.length || S.job) pedirQuadro(); }); },
    /* Macromapa: o reino do ponto (u, v normalizados) e se a camada de reinos está forte no zoom atual. */
    reinoEm(u, v) { const P = preparar(false); return P && terraR(P, u, v) > 0.02 ? reinoDaRegiao(P.nomes[regM(P, u, v)]) : null; },
    vistaDeReinos() { return forcaReino() > 0.5; },
    /* Centraliza no grupo (anima) e garante um zoom em que as vilas têm nome. */
    centralizar() { seguro(centralizar); },
    aproximar(f) { seguro(() => animarZoom(+f || 1.6, S.cw / 2, S.ch / 2)); },
    /* Esquece ladrilhos, névoa e marcas (por exemplo, depois de trocar TERRENO em tempo de jogo). */
    limpar() { S.reinos = null; S.ass = ''; S.prep = null; S.base = null; S.ladrilhos.clear(); S.glifos.clear(); S.fila = []; S.job = null; S.nevoaChave = ''; S.rotaMemo = null; S.indice = null; S.comarcas = null; },
    /* Só para testes: as versões rápidas usadas pelo pintor (devem bater com terra/regiao). */
    _interno: {
      terra: (u, v) => { const P = preparar(false); return P ? terraR(P, u, v) : NaN; },
      regiao: (u, v) => { const P = preparar(false); return P ? P.nomes[regM(P, u, v)] : null; },
      ladrilhos: () => S.ladrilhos.size,
      paraTela: (u, v) => (MAPA.vista && S.cw ? tela(vista(), u, v) : null),
      alvos: () => S.alvos,
      mov: MOV_PARTES
    }
  };
  return MAPA;
})();
