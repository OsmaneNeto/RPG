/* Crônicas de Vaelmor — TRILHA, parte 2: os instrumentos e a teoria.
   Tudo sintetizado: cordas dedilhadas por Karplus-Strong (alaúde, oud, lira, harpa, cítara com jawari,
   tanpura, cítara de tábua), sopros por voz contínua com sopro de ar filtrado (ney, duduk, bansuri, dizi,
   aulo, tíbia, charamela, flauta de osso, buccina, rabeca de arco), sinos e gongo por FM, sistro, címbalos,
   coro por formantes de vogal, cordas de orquestra e tambores de membrana com queda de afinação.
   Cada nota é uma "Nota": os nós que nascem juntos se desligam juntos quando a última fonte acaba.
   As camadas fixas (bordão, vento, mar) são "Camadas", paradas e desligadas pelo motor.
   A teoria: escalas (modos, maqamat, ragas originais deste jogo, pentatônicas), as paletas dos reinos
   e os geradores de motivo e de variação. Nada de melodia conhecida: tudo nasce da semente. */
'use strict';

(() => {
  const T = TRILHA;
  const SOM = T.SOM = {};
  const fin = (x, d) => (typeof x === 'number' && isFinite(x) ? x : d);
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  SOM.fin = fin; SOM.lim = lim;

  /* ---------- acaso com semente ---------- */
  SOM.hash = s => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  SOM.rng = semente => {
    let a = (typeof semente === 'number' ? semente : SOM.hash(semente)) >>> 0;
    const R = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    R.int = (x, y) => x + Math.floor(R() * (y - x + 1));
    R.entre = (x, y) => x + R() * (y - x);
    R.pick = l => l[Math.floor(R() * l.length)];
    R.chance = p => R() < p;
    R.peso = o => { let s = 0; for (const k in o) s += o[k]; let x = R() * s; for (const k in o) { x -= o[k]; if (x <= 0) return k; } return Object.keys(o)[0]; };
    R.filho = s => SOM.rng((a ^ SOM.hash(s)) >>> 0);
    return R;
  };
  SOM.mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  /* ---------- ciclo de vida dos nós ---------- */
  class Nota {
    /* o motor que está agendando (S._dono) fica dono da nota: se ele morrer, corta o que ainda soa */
    constructor(S) { this.S = S; this.ctx = S.ctx; this.nos = []; this.ext = []; this.fontes = []; this.f = 0; this.vivo = true; this.dono = S._dono || null; if (this.dono && this.dono.notas) this.dono.notas.add(this); }
    cortar(t) { for (const s of this.fontes) { try { s.stop(Math.max(this.ctx.currentTime, t)); } catch (e) { /* nada */ } } }
    no(n) { this.nos.push(n); this.S.vivos++; return n; }
    osc(tipo, f) { const o = this.no(this.ctx.createOscillator()); if (tipo && typeof tipo === 'object') o.setPeriodicWave(tipo); else o.type = tipo || 'sine'; o.frequency.value = lim(fin(f, 220), 1, 20000); return o; }
    ganho(v) { const g = this.no(this.ctx.createGain()); g.gain.value = fin(v, 0); return g; }
    filtro(tipo, f, q) { const b = this.no(this.ctx.createBiquadFilter()); b.type = tipo; b.frequency.value = lim(fin(f, 1000), 10, 20000); if (q !== undefined) b.Q.value = fin(q, 1); return b; }
    pan(p) { if (!this.ctx.createStereoPanner) return null; const n = this.no(this.ctx.createStereoPanner()); n.pan.value = lim(fin(p, 0), -1, 1); return n; }
    buf(b, loop) { const s = this.no(this.ctx.createBufferSource()); s.buffer = b; s.loop = !!loop; return s; }
    /* liga um nó de fora (LFO compartilhado do motor) a um parâmetro desta nota; desliga no fim */
    ligar(de, param) { try { de.connect(param); this.ext.push([de, param]); } catch (e) { /* nada */ } }
    tocar(src, t0, t1, off, dur) {
      t0 = Math.max(0, fin(t0, this.ctx.currentTime)); t1 = Math.max(t0 + 0.01, fin(t1, t0 + 1));
      this.f++; this.fontes.push(src);
      src.onended = () => this.acabou();
      try { if (off !== undefined) { const d = src.buffer ? src.buffer.duration : 0; const o = d ? fin(off, 0) % Math.max(0.01, d - 0.05) : 0; if (dur !== undefined && !src.loop) src.start(t0, o, Math.max(0.01, dur)); else src.start(t0, o); } else src.start(t0); src.stop(t1); }
      catch (e) { this.f--; T._erro(e); if (this.f <= 0) this.acabou(true); }
    }
    acabou(forcar) {
      if (!forcar && --this.f > 0) return;
      if (!this.vivo) return;
      this.vivo = false;
      for (const [de, p] of this.ext) { try { de.disconnect(p); } catch (e) { /* já desligado */ } }
      for (const n of this.nos) { try { n.disconnect(); } catch (e) { /* nada */ } }
      this.S.vivos -= this.nos.length; this.nos.length = 0; this.ext.length = 0; this.fontes.length = 0;
      if (this.dono && this.dono.notas) this.dono.notas.delete(this);
    }
  }
  /* camada fixa: as fontes tocam até alguém chamar parar(t); depois desliga tudo */
  class Camada extends Nota {
    constructor(S) { super(S); if (this.dono && this.dono.notas) this.dono.notas.delete(this); this.dono = null; }
    tocar(src, t0, off) { t0 = Math.max(0, fin(t0, this.ctx.currentTime)); this.f++; this.fontes = this.fontes || []; this.fontes.push(src); try { if (off !== undefined) src.start(t0, fin(off, 0)); else src.start(t0); } catch (e) { T._erro(e); } }
    parar(t) {
      if (this.parada) return; this.parada = true;
      t = Math.max(this.ctx.currentTime, fin(t, this.ctx.currentTime));
      for (const s of this.fontes || []) { try { s.stop(t + 0.05); } catch (e) { /* nada */ } }
      this.S.tarefa(t + 0.2, () => this.acabou(true));
    }
  }
  SOM.nota = S => new Nota(S);
  SOM.camada = S => new Camada(S);

  /* ---------- buffers guardados ---------- */
  SOM.ruido = (S, tipo = 'branco') => {
    const k = 'r_' + tipo; if (S.cache[k]) return S.cache[k];
    const sr = S.ctx.sampleRate, n = Math.floor(sr * 4), b = S.ctx.createBuffer(1, n, sr), d = b.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, u = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      if (tipo === 'rosa') { b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852; b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898; d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926; }
      else if (tipo === 'marrom') { u = (u + 0.02 * w) / 1.02; d[i] = u * 3.5; }
      else d[i] = w;
    }
    /* emenda sem clique no loop */
    const k2 = Math.min(2000, n >> 3); for (let i = 0; i < k2; i++) { const x = i / k2; d[n - k2 + i] = d[n - k2 + i] * (1 - x) + d[i] * x; }
    return (S.cache[k] = b);
  };
  /* timbres por série harmônica (amplitudes dos parciais) */
  SOM.ONDAS = {
    ney: [1, 0.32, 0.14, 0.07, 0.035, 0.02],
    flauta: [1, 0.22, 0.08, 0.03],
    osso: [1, 0.12, 0.28, 0.05, 0.08, 0.02],
    dizi: [1, 0.48, 0.3, 0.2, 0.14, 0.1, 0.07, 0.05],
    duduk: [1, 0.62, 0.46, 0.28, 0.21, 0.13, 0.09, 0.06],
    palheta: [1, 0.72, 0.52, 0.42, 0.33, 0.27, 0.21, 0.16, 0.12, 0.09],
    corda: [1, 0.5, 0.33, 0.25, 0.2, 0.16, 0.14, 0.12, 0.1, 0.09, 0.08, 0.07],
    orgao: [1, 0.5, 0.05, 0.25, 0.02, 0.12, 0, 0.06],
    vidro: [1, 0, 0.18, 0, 0.06, 0, 0.02]
  };
  SOM.onda = (S, nome) => {
    const k = 'o_' + nome; if (S.cache[k]) return S.cache[k];
    const h = SOM.ONDAS[nome] || SOM.ONDAS.flauta, re = new Float32Array(h.length + 1), im = new Float32Array(h.length + 1);
    for (let i = 0; i < h.length; i++) im[i + 1] = h[i];
    return (S.cache[k] = S.ctx.createPeriodicWave(re, im, { disableNormalization: false }));
  };

  /* ---------- Karplus-Strong: a corda dedilhada calculada amostra por amostra ---------- */
  SOM.KS = {
    alaude: { dur: 1.7, t60: 1.5, brilho: 0.62, pos: 0.17, s: 0.5 },
    oud: { dur: 2.0, t60: 1.9, brilho: 0.5, pos: 0.21, s: 0.55 },
    lira: { dur: 2.3, t60: 2.3, brilho: 0.8, pos: 0.12, s: 0.45 },
    harpa: { dur: 3.2, t60: 3.4, brilho: 0.55, pos: 0.28, s: 0.5 },
    citara: { dur: 3.0, t60: 3.6, brilho: 0.92, pos: 0.09, s: 0.42, buzz: 0.62 },
    tanpura: { dur: 4.4, t60: 5.5, brilho: 0.72, pos: 0.13, s: 0.45, buzz: 0.5 },
    guzheng: { dur: 2.9, t60: 2.9, brilho: 0.76, pos: 0.1, s: 0.44 },
    pizz: { dur: 1.0, t60: 0.7, brilho: 0.42, pos: 0.25, s: 0.62 }
  };
  SOM.gerarKS = (sr, f, o) => {
    const n = Math.floor(sr * o.dur), out = new Float32Array(n);
    const P = sr / f, s = o.s, L = Math.max(2, Math.floor(P - s)), fr = lim(P - s - L, 0.001, 0.999), C = (1 - fr) / (1 + fr);
    const t60 = lim(o.t60 * Math.pow(220 / f, 0.35), 0.25, 9);
    const g = Math.pow(0.001, 1 / (t60 * f));
    const d = new Float32Array(L);
    let lp = 0; const a = 0.08 + 0.9 * o.brilho;
    for (let i = 0; i < L; i++) { lp += (Math.random() * 2 - 1 - lp) * a; d[i] = lp; }
    const k = Math.max(1, Math.round(L * o.pos)), e = d.slice();
    for (let i = 0; i < L; i++) d[i] = e[i] - (i >= k ? e[i - k] : 0) * 0.9;
    let m = 0; for (let i = 0; i < L; i++) m += d[i]; m /= L;
    let pk = 0; for (let i = 0; i < L; i++) { d[i] -= m; pk = Math.max(pk, Math.abs(d[i])); }
    for (let i = 0; i < L; i++) d[i] /= pk || 1;
    let idx = 0, ant = 0, x1 = 0, y1 = 0, env = 1;
    const bz = o.buzz || 0, de = Math.pow(0.001, 1 / (sr * 0.05));
    for (let i = 0; i < n; i++) {
      const x = d[idx];
      out[i] = x;
      const y = (1 - s) * x + s * ant; ant = x;
      let v = C * y + x1 - C * y1; x1 = y; y1 = v;
      v *= g;
      if (bz) { const av = Math.abs(v); env = av > env ? av : env * de; const th = bz * env; if (v > th) v = th + (v - th) * 0.22; }
      d[idx] = v;
      if (++idx >= L) idx = 0;
    }
    /* tira o DC, entra em 1 ms e sai suave no fim do buffer */
    let dc = 0, xp = 0;
    for (let i = 0; i < n; i++) { const x = out[i]; dc = x - xp + 0.995 * dc; xp = x; out[i] = dc; }
    const ai = Math.floor(sr * 0.001), af = Math.floor(n * 0.12);
    for (let i = 0; i < ai; i++) out[i] *= i / ai;
    for (let i = 0; i < af; i++) out[n - 1 - i] *= i / af;
    pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(out[i]));
    if (pk > 0) for (let i = 0; i < n; i++) out[i] *= 0.9 / pk;
    return out;
  };
  /* guardado por instrumento e nota (até 64, o mais velho sai) */
  SOM.ks = (S, inst, midi) => {
    const k = inst + '|' + midi;
    if (S.ks.has(k)) { const b = S.ks.get(k); S.ks.delete(k); S.ks.set(k, b); return b; }
    const o = SOM.KS[inst] || SOM.KS.alaude, sr = Math.min(S.ctx.sampleRate, 32000);
    const dados = SOM.gerarKS(sr, SOM.mtof(midi), o);
    let b;
    try { b = typeof AudioBuffer === 'function' ? new AudioBuffer({ length: dados.length, numberOfChannels: 1, sampleRate: sr }) : S.ctx.createBuffer(1, dados.length, sr); }
    catch (e) { b = S.ctx.createBuffer(1, dados.length, sr); }
    b.getChannelData(0).set(dados);
    S.ks.set(k, b);
    if (S.ks.size > 64) S.ks.delete(S.ks.keys().next().value);
    return b;
  };
  /* dedilha uma nota. o: { pan, dur (abafa depois), dobra: [[dt, semitons], ...] (cítara de tábua, meend), vib: [Hz, semitons] } */
  SOM.dedilhar = (S, dest, inst, t, midi, v, o = {}) => {
    midi = lim(fin(midi, 60), 24, 100);
    const base = Math.round(midi), det = midi - base, b = SOM.ks(S, inst, base);
    const N = SOM.nota(S);
    const src = N.buf(b), r0 = Math.pow(2, det / 12);
    src.playbackRate.setValueAtTime(r0, t);
    if (o.dobra) for (const [dt, st] of o.dobra) src.playbackRate.linearRampToValueAtTime(r0 * Math.pow(2, st / 12), t + Math.max(0.005, dt));
    if (o.vib) { const l = N.osc('sine', o.vib[0]), lg = N.ganho(r0 * (Math.pow(2, o.vib[1] / 12) - 1)); l.connect(lg); lg.connect(src.playbackRate); N.tocar(l, t + (o.vibAtraso || 0.15), t + b.duration); }
    const g = N.ganho(lim(fin(v, 0.3), 0, 1.5));
    let fim = t + b.duration / r0;
    if (o.dur) { const tf = t + Math.max(0.05, o.dur); if (tf < fim) { g.gain.setValueAtTime(g.gain.value, tf); g.gain.setTargetAtTime(0, tf, 0.06); fim = tf + 0.4; } }
    src.connect(g);
    const p = o.pan !== undefined ? N.pan(o.pan) : null;
    if (p) { g.connect(p); p.connect(dest); } else g.connect(dest);
    N.tocar(src, t, fim + 0.02);
  };

  /* ---------- sopros: uma voz para a frase inteira (portamento, vibrato, ar) ----------
     notas: [{ t, d, m, v, liga, orn: [[dt, m, dur]] }] */
  SOM.SOPROS = {
    ney: { onda: 'ney', ar: 0.34, arQ: 2.2, arMul: 1, chiado: 0.05, corte: 2600, vib: [5.0, 18], ataque: 0.09, desliza: 0.05, escorrega: -0.7 },
    duduk: { onda: 'duduk', ar: 0.07, arQ: 3, arMul: 1, chiado: 0.012, corte: 1500, nasal: [1100, 4, 4], vib: [5.4, 12], ataque: 0.07, desliza: 0.06, escorrega: -0.35 },
    bansuri: { onda: 'flauta', ar: 0.2, arQ: 3, arMul: 1, chiado: 0.03, corte: 3200, vib: [5.2, 16], ataque: 0.08, desliza: 0.13, escorrega: -1 },
    dizi: { onda: 'dizi', ar: 0.1, arQ: 2, arMul: 1, chiado: 0.02, membrana: 0.07, corte: 4600, vib: [6.0, 24], ataque: 0.04, desliza: 0.04, escorrega: -1 },
    xiao: { onda: 'flauta', ar: 0.3, arQ: 2.5, arMul: 1, chiado: 0.04, corte: 1900, vib: [4.6, 14], ataque: 0.14, desliza: 0.08, escorrega: -0.5 },
    aulo: { onda: 'palheta', ar: 0.05, arQ: 3, arMul: 2, chiado: 0.01, corte: 2300, nasal: [1300, 4, 3], vib: [5.8, 10], ataque: 0.04, desliza: 0.035, escorrega: -0.3, bordao: 0.32 },
    tibia: { onda: 'duduk', ar: 0.06, arQ: 3, arMul: 2, chiado: 0.01, corte: 2000, nasal: [1200, 3, 2], vib: [5.5, 9], ataque: 0.05, desliza: 0.04, escorrega: -0.3, bordao: 0.24 },
    shehnai: { onda: 'palheta', ar: 0.05, arQ: 3, arMul: 2, chiado: 0.012, corte: 3400, nasal: [1700, 5, 5], vib: [6.2, 18], ataque: 0.04, desliza: 0.09, escorrega: -0.8 },
    charamela: { onda: 'palheta', ar: 0.05, arQ: 3, arMul: 2, chiado: 0.01, corte: 2800, nasal: [1500, 4, 4], vib: [5.6, 8], ataque: 0.04, desliza: 0.03, escorrega: -0.2 },
    flauta_osso: { onda: 'osso', ar: 0.4, arQ: 2.4, arMul: 1, chiado: 0.06, corte: 2200, vib: [4.4, 14], ataque: 0.1, desliza: 0.06, escorrega: -0.5 },
    buccina: { onda: 'sawtooth', ar: 0.02, arQ: 2, arMul: 1, chiado: 0.004, metal: 1, corte: 900, vib: null, ataque: 0.03, desliza: 0.025, escorrega: -0.9 },
    rabeca: { onda: 'sawtooth', ar: 0.03, arQ: 1.2, arMul: 3, chiado: 0.02, corte: 2700, nasal: [950, 3, 4], vib: [5.6, 20], ataque: 0.12, desliza: 0.05, escorrega: -0.25 },
    violoncelo: { onda: 'corda', ar: 0.02, arQ: 1.2, arMul: 3, chiado: 0.012, corte: 1800, nasal: [600, 2, 3], vib: [5.2, 16], ataque: 0.18, desliza: 0.07, escorrega: -0.2 }
  };
  SOM.soprar = (S, dest, inst, notas, o = {}) => {
    notas = (notas || []).filter(n => n && isFinite(n.t) && isFinite(n.m) && n.d > 0).sort((a, b) => a.t - b.t);
    if (!notas.length) return;
    const P = SOM.SOPROS[inst] || SOM.SOPROS.ney, N = SOM.nota(S), ctx = S.ctx;
    const t0 = notas[0].t, ult = notas[notas.length - 1], tf = ult.t + ult.d, rel = o.solta || 0.18, fimTudo = tf + rel * 5 + 0.1;
    const onda = P.onda === 'sawtooth' || P.onda === 'triangle' ? P.onda : SOM.onda(S, P.onda);
    const o1 = N.osc(onda, SOM.mtof(notas[0].m));
    const f0 = SOM.mtof(notas[0].m);
    o1.frequency.setValueAtTime(f0 * Math.pow(2, (P.escorrega || 0) / 12), t0);
    const lp = N.filtro('lowpass', P.corte, P.metal ? 1.2 : 0.7);
    const env = N.ganho(0);
    env.gain.setValueAtTime(0, Math.max(0, t0 - 0.01));
    const vib = P.vib ? N.osc('sine', P.vib[0] * (0.92 + Math.random() * 0.16)) : null;
    const vg = vib ? N.ganho(0) : null;
    if (vib) { vib.connect(vg); vg.connect(o1.detune); }
    const ar = N.buf(SOM.ruido(S, 'rosa'), true), arBp = N.filtro('bandpass', f0 * P.arMul, P.arQ), arG = N.ganho(P.ar * (o.ar !== undefined ? o.ar : 1));
    ar.connect(arBp); arBp.connect(arG); arG.connect(env);
    if (P.chiado) { const ch = N.filtro('highpass', 5200, 0.7), cg = N.ganho(P.chiado); ar.connect(ch); ch.connect(cg); cg.connect(env); }
    if (P.membrana) { const mb = N.filtro('bandpass', 4200, 6), mg = N.ganho(P.membrana); o1.connect(mb); mb.connect(mg); mg.connect(env); }
    let cadeia = lp;
    o1.connect(lp);
    if (P.nasal) { const pk = N.filtro('peaking', P.nasal[0], P.nasal[1]); pk.gain.value = P.nasal[2]; lp.connect(pk); cadeia = pk; }
    cadeia.connect(env);
    /* bordão do aulo: o segundo tubo segura a tônica (o.bordao = midi) */
    if (P.bordao && o.bordao !== undefined) {
      const ob = N.osc(onda, SOM.mtof(o.bordao)), bl = N.filtro('lowpass', P.corte * 0.7, 0.7), bg = N.ganho(0);
      bg.gain.setValueAtTime(0, t0); bg.gain.linearRampToValueAtTime(P.bordao * 0.5, t0 + 0.4); bg.gain.setValueAtTime(P.bordao * 0.5, tf); bg.gain.linearRampToValueAtTime(0, tf + rel * 2);
      ob.connect(bl); bl.connect(bg); bg.connect(env); N.tocar(ob, t0, fimTudo);
    }
    for (let k = 0; k < notas.length; k++) {
      const n = notas[k], f = SOM.mtof(n.m), vel = lim(fin(n.v, 0.4), 0, 1.2), prox = notas[k + 1];
      const tn = n.t, tend = n.t + n.d;
      if (k > 0) o1.frequency.setTargetAtTime(f, tn, (n.liga ? 1.6 : 1) * P.desliza);
      else o1.frequency.setTargetAtTime(f, tn, 0.035);
      arBp.frequency.setTargetAtTime(lim(f * P.arMul, 60, 12000), tn, 0.03);
      /* timbre: o filtro abre com a dinâmica (no metal, a "explosão" da buccina) */
      if (P.metal) { lp.frequency.setTargetAtTime(lim(f * (3 + 5 * vel), 200, 9000), tn, 0.025); lp.frequency.setTargetAtTime(lim(f * (2.2 + 2 * vel), 200, 7000), tn + 0.12, 0.25); }
      else lp.frequency.setTargetAtTime(lim(Math.max(P.corte * (0.6 + 0.5 * vel), f * 3), 300, 14000), tn, 0.06);
      /* articulação: um respiro curto antes da nota nova (menos no legato) */
      if (k > 0 && !n.liga) env.gain.setTargetAtTime(vel * 0.35, Math.max(t0, tn - 0.035), 0.012);
      env.gain.setTargetAtTime(vel, tn, P.ataque * (k === 0 ? 1.4 : 1));
      if (o.cresce && n.d > 1.2) env.gain.setTargetAtTime(vel * 1.18, tn + n.d * 0.4, n.d * 0.3);
      /* ornamentos: notas de graça dentro da nota */
      if (n.orn) for (const [dt, mo, du] of n.orn) { const ta = tn + dt; if (ta >= tend - 0.02) continue; o1.frequency.setTargetAtTime(SOM.mtof(mo), ta, 0.012); o1.frequency.setTargetAtTime(f, ta + (du || 0.07), 0.018); }
      if (vg) { const dv = P.vib[1] * (n.vib !== undefined ? n.vib : 1); vg.gain.setTargetAtTime(0, tn, 0.02); if (n.d > 0.3) vg.gain.setTargetAtTime(dv, tn + Math.min(0.32, n.d * 0.45), 0.12); }
      /* pausa entre esta e a próxima: solta o som */
      if (!prox || prox.t > tend + 0.06) env.gain.setTargetAtTime(0, tend, rel * (prox ? 0.6 : 1));
    }
    let saida = env;
    if (o.pan !== undefined) { const p = N.pan(o.pan); if (p) { env.connect(p); saida = p; } }
    saida.connect(dest);
    N.tocar(o1, t0, fimTudo);
    if (vib) N.tocar(vib, t0, fimTudo);
    N.tocar(ar, t0, fimTudo, Math.random() * 3);
  };

  /* ---------- cordas de orquestra ---------- */
  /* naipe sustentado: acorde de notas (midi), cada uma com duas serras desafinadas; o: { a, r, corte, vib (nó LFO do motor), pan } */
  SOM.cordas = (S, dest, t, notas, dur, v, o = {}) => {
    const N = SOM.nota(S), a = o.a !== undefined ? o.a : 0.6, r = o.r !== undefined ? o.r : 0.9, tf = t + Math.max(0.1, dur);
    const lp = N.filtro('lowpass', o.corte || 1600, 0.5), env = N.ganho(0);
    env.gain.setValueAtTime(0, t); env.gain.linearRampToValueAtTime(lim(v, 0, 1), t + a); env.gain.setValueAtTime(lim(v, 0, 1), tf); env.gain.linearRampToValueAtTime(0, tf + r);
    if (o.abre) { lp.frequency.setValueAtTime(o.corte || 1600, t); lp.frequency.linearRampToValueAtTime(o.abre, tf); }
    const onda = SOM.onda(S, 'corda');
    for (const m of notas) {
      const f = SOM.mtof(m);
      for (const d of [-7, 6]) {
        const os = N.osc(onda, f); os.detune.value = d + (Math.random() - 0.5) * 4;
        if (o.vib) N.ligar(o.vib, os.detune);
        const g = N.ganho(1 / Math.sqrt(notas.length * 2)); os.connect(g); g.connect(lp); N.tocar(os, t, tf + r + 0.05);
      }
    }
    lp.connect(env);
    const p = o.pan !== undefined ? N.pan(o.pan) : null;
    if (p) { env.connect(p); p.connect(dest); } else env.connect(dest);
  };
  /* arco curto (spiccato) para ostinatos */
  SOM.arcoCurto = (S, dest, t, m, v, o = {}) => {
    const N = SOM.nota(S), f = SOM.mtof(m), d = o.d || 0.16;
    const os = N.osc('sawtooth', f), os2 = N.osc('sawtooth', f * 1.004);
    const lp = N.filtro('lowpass', f * 8, 0.9);
    lp.frequency.setValueAtTime(lim(f * (6 + 4 * v), 200, 12000), t); lp.frequency.exponentialRampToValueAtTime(lim(f * 2.2, 120, 8000), t + d);
    const env = N.ganho(0); env.gain.setValueAtTime(0.0001, t); env.gain.exponentialRampToValueAtTime(lim(v, 0.001, 1) * 0.5, t + 0.006); env.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.12);
    os.connect(lp); os2.connect(lp); lp.connect(env);
    const p = o.pan !== undefined ? N.pan(o.pan) : null;
    if (p) { env.connect(p); p.connect(dest); } else env.connect(dest);
    N.tocar(os, t, t + d + 0.15); N.tocar(os2, t, t + d + 0.15);
  };
  /* tremolo dissonante (tensão) */
  SOM.tremolo = (S, dest, t, notas, dur, v, o = {}) => {
    const N = SOM.nota(S), bp = N.filtro('bandpass', o.f || 1100, 0.8), trem = N.ganho(0.5), tl = N.osc('sine', o.hz || 11), tg = N.ganho(0.5);
    tl.connect(tg); tg.connect(trem.gain);
    const e = N.ganho(0); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + dur * 0.75); e.gain.linearRampToValueAtTime(0, t + dur);
    for (const n of notas) { const os = N.osc('sawtooth', SOM.mtof(n) * (1 + (Math.random() - 0.5) * 0.004)); os.connect(bp); N.tocar(os, t, t + dur + 0.1); }
    bp.connect(trem); trem.connect(e); e.connect(dest); N.tocar(tl, t, t + dur + 0.1);
  };

  /* ---------- coro: um banco de formantes por motor (a vogal é a mesma para o naipe), vozes leves ---------- */
  SOM.VOGAIS = { a: [800, 1150, 2900], o: [450, 800, 2830], u: [325, 700, 2700], e: [400, 1600, 2700], i: [300, 2100, 2950] };
  SOM.bancoCoro = (S, dest, pan, grave) => {
    const C = SOM.camada(S), ent = C.ganho(1), sai = C.ganho(0.9), fs = [], k = grave ? 0.88 : 1;
    const v0 = SOM.VOGAIS.a;
    for (let i = 0; i < 3; i++) { const bp = C.filtro('bandpass', v0[i] * k, 8 + i * 3), g = C.ganho([1, 0.6, 0.28][i]); ent.connect(bp); bp.connect(g); g.connect(sai); fs.push(bp); }
    const corpo = C.filtro('lowpass', 500, 0.7), cg = C.ganho(0.18); ent.connect(corpo); corpo.connect(cg); cg.connect(sai);
    const p = C.pan(pan || 0); if (p) { sai.connect(p); p.connect(dest); } else sai.connect(dest);
    return {
      entrada: ent, camada: C,
      vogal(v, t, tau = 0.4) { const f = SOM.VOGAIS[v] || v0; for (let i = 0; i < 3; i++) fs[i].frequency.setTargetAtTime(f[i] * k, t, tau); },
      parar(t) { C.parar(t); }
    };
  };
  /* uma voz do coro: duas serras desafinadas com vibrato; o: { a, r, vib (LFO do motor) } */
  SOM.cantar = (S, banco, t, m, dur, v, o = {}) => {
    const N = SOM.nota(S), f = SOM.mtof(m), a = o.a !== undefined ? o.a : Math.min(1.4, dur * 0.35), r = o.r !== undefined ? o.r : 1.1, tf = t + Math.max(0.1, dur);
    const env = N.ganho(0); env.gain.setValueAtTime(0, t); env.gain.linearRampToValueAtTime(lim(v, 0, 1), t + a); env.gain.setValueAtTime(lim(v, 0, 1), tf); env.gain.linearRampToValueAtTime(0, tf + r);
    for (const d of [-9, 8]) {
      const os = N.osc('sawtooth', f); os.detune.value = d + (Math.random() - 0.5) * 6;
      if (o.desliza) os.frequency.linearRampToValueAtTime(f * o.desliza, tf);
      if (o.vib) N.ligar(o.vib, os.detune);
      os.connect(env); N.tocar(os, t, tf + r + 0.05);
    }
    env.connect(banco.entrada);
  };

  /* ---------- metais e sinos (FM) ---------- */
  SOM.sino = (S, dest, t, m, v, o = {}) => {
    const N = SOM.nota(S), f = SOM.mtof(m), razao = o.razao || 1.4, dec = o.dec || 7;
    const c = N.osc('sine', f), md = N.osc('sine', f * razao), mi = N.ganho(0);
    mi.gain.setValueAtTime(f * (o.indice || 3.2), t); mi.gain.exponentialRampToValueAtTime(Math.max(0.5, f * 0.15), t + dec * 0.6);
    md.connect(mi); mi.connect(c.frequency);
    const e = N.ganho(0); e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(lim(v, 0.001, 1), t + 0.012); e.gain.exponentialRampToValueAtTime(0.0001, t + dec);
    c.connect(e);
    const p = o.pan !== undefined ? N.pan(o.pan) : null;
    if (p) { e.connect(p); p.connect(dest); } else e.connect(dest);
    N.tocar(c, t, t + dec + 0.1); N.tocar(md, t, t + dec + 0.1);
  };
  /* gongo: parciais inarmônicos que florescem e uma leve queda de afinação */
  SOM.gongo = (S, dest, t, m, v, o = {}) => {
    const N = SOM.nota(S), f = SOM.mtof(m), dec = o.dec || 8;
    const c = N.osc('sine', f), m1 = N.osc('sine', f * 1.483), m2 = N.osc('sine', f * 2.71), i1 = N.ganho(0), i2 = N.ganho(0);
    i1.gain.setValueAtTime(f * 0.4, t); i1.gain.linearRampToValueAtTime(f * 2.6, t + 0.9); i1.gain.exponentialRampToValueAtTime(f * 0.2, t + dec);
    i2.gain.setValueAtTime(f * 1.2, t); i2.gain.exponentialRampToValueAtTime(f * 0.05, t + dec * 0.5);
    m1.connect(i1); i1.connect(c.frequency); m2.connect(i2); i2.connect(c.frequency);
    c.frequency.setValueAtTime(f, t); c.frequency.linearRampToValueAtTime(f * (o.curva || 0.985), t + 2.5);
    const e = N.ganho(0); e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(lim(v, 0.001, 1), t + 0.03); e.gain.exponentialRampToValueAtTime(0.0001, t + dec);
    const ns = N.buf(SOM.ruido(S, 'rosa')), hp = N.filtro('bandpass', 3800, 1.2), ng = N.ganho(0);
    ng.gain.setValueAtTime(0, t); ng.gain.linearRampToValueAtTime(v * 0.25, t + 0.6); ng.gain.exponentialRampToValueAtTime(0.0001, t + dec * 0.7);
    ns.connect(hp); hp.connect(ng); ng.connect(dest);
    c.connect(e); e.connect(dest);
    N.tocar(c, t, t + dec + 0.1); N.tocar(m1, t, t + dec + 0.1); N.tocar(m2, t, t + dec + 0.1); N.tocar(ns, t, t + dec, Math.random() * 3, dec);
  };
  /* sistro: discos de metal chacoalhados (rajadas de ruído num formante metálico) */
  SOM.sistro = (S, dest, t, v, o = {}) => {
    const N = SOM.nota(S), ns = N.buf(SOM.ruido(S, 'branco')), bp = N.filtro('bandpass', o.f || 6200, 7), bp2 = N.filtro('bandpass', (o.f || 6200) * 1.37, 9), e = N.ganho(0);
    const n = o.n || 4, dt = o.dt || 0.045;
    e.gain.setValueAtTime(0, t);
    for (let k = 0; k < n; k++) { const tk = t + k * dt * (1 + Math.random() * 0.25), vk = v * (1 - k / (n + 1)); e.gain.setValueAtTime(vk, tk); e.gain.setTargetAtTime(0, tk + 0.004, 0.018); }
    ns.connect(bp); ns.connect(bp2); bp.connect(e); bp2.connect(e); e.connect(dest);
    N.tocar(ns, t, t + n * dt + 0.3, Math.random() * 3, n * dt + 0.3);
  };
  /* címbalos (choque), crótalos e manjira (pratinhos) */
  SOM.cimbalo = (S, dest, t, v, o = {}) => {
    const N = SOM.nota(S), dec = o.dec || 1.8, ns = N.buf(SOM.ruido(S, 'branco')), hp = N.filtro('highpass', o.f || 3200, 0.7), e = N.ganho(0);
    e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(lim(v, 0.001, 1), t + 0.004); e.gain.exponentialRampToValueAtTime(0.0001, t + dec);
    ns.connect(hp); hp.connect(e); e.connect(dest);
    const c = N.osc('sine', 4100), mo = N.osc('sine', 4100 * 1.31), mi = N.ganho(1800), ce = N.ganho(0);
    mo.connect(mi); mi.connect(c.frequency); ce.gain.setValueAtTime(0.0001, t); ce.gain.exponentialRampToValueAtTime(v * 0.15, t + 0.005); ce.gain.exponentialRampToValueAtTime(0.0001, t + dec * 0.6); c.connect(ce); ce.connect(dest);
    N.tocar(ns, t, t + dec + 0.05, Math.random() * 3, dec + 0.05); N.tocar(c, t, t + dec); N.tocar(mo, t, t + dec);
  };
  SOM.pratinho = (S, dest, t, v, o = {}) => {
    const N = SOM.nota(S), f = o.f || 2350, dec = o.dec || 1.3, c = N.osc('sine', f), mo = N.osc('sine', f * 1.53), mi = N.ganho(f * 0.9), e = N.ganho(0);
    mo.connect(mi); mi.connect(c.frequency);
    e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(lim(v, 0.001, 1), t + 0.003); e.gain.exponentialRampToValueAtTime(0.0001, t + dec);
    c.connect(e); e.connect(dest); N.tocar(c, t, t + dec + 0.05); N.tocar(mo, t, t + dec + 0.05);
  };

  /* ---------- tambores: membrana com queda de afinação + pele (ruído) ---------- */
  SOM.membrana = (S, dest, t, o) => {
    const N = SOM.nota(S), v = lim(fin(o.v, 0.5), 0, 1.2);
    let fimT = t + 0.1;
    if (o.f0) {
      const os = N.osc(o.onda || 'sine', o.f0); os.frequency.setValueAtTime(o.f0, t); os.frequency.exponentialRampToValueAtTime(Math.max(20, o.f1 || o.f0 * 0.6), t + (o.queda || 0.08));
      if (o.sobe) os.frequency.linearRampToValueAtTime(o.sobe, t + (o.queda || 0.08) + 0.25);
      const e = N.ganho(0); e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(v, t + 0.003); e.gain.exponentialRampToValueAtTime(0.0001, t + o.dec);
      os.connect(e); e.connect(dest); N.tocar(os, t, t + o.dec + 0.05); fimT = Math.max(fimT, t + o.dec);
    }
    if (o.parciais) for (const [r, a, dd] of o.parciais) {
      const os = N.osc('sine', o.fp * r), e = N.ganho(0); e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(v * a, t + 0.002); e.gain.exponentialRampToValueAtTime(0.0001, t + dd);
      os.connect(e); e.connect(dest); N.tocar(os, t, t + dd + 0.05);
    }
    if (o.pele) {
      const [tipo, f, q, dec, a] = o.pele, ns = N.buf(SOM.ruido(S, 'branco')), fl = N.filtro(tipo, f, q), e = N.ganho(0);
      e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(v * a, t + 0.002); e.gain.exponentialRampToValueAtTime(0.0001, t + dec);
      ns.connect(fl); fl.connect(e); e.connect(dest); N.tocar(ns, t, t + dec + 0.05, Math.random() * 3, dec + 0.05);
    }
    if (o.palmas) {
      const ns = N.buf(SOM.ruido(S, 'branco')), bp = N.filtro('bandpass', o.palmas, 1.4), e = N.ganho(0);
      e.gain.setValueAtTime(0, t);
      for (const [dt, a] of [[0, 1], [0.011, 0.8], [0.023, 0.9]]) { e.gain.setValueAtTime(v * a, t + dt); e.gain.setTargetAtTime(0, t + dt + 0.002, 0.006); }
      e.gain.setValueAtTime(v * 0.7, t + 0.034); e.gain.setTargetAtTime(0, t + 0.036, 0.04);
      ns.connect(bp); bp.connect(e); e.connect(dest); N.tocar(ns, t, t + 0.3, Math.random() * 3, 0.3);
    }
  };
  /* os golpes de cada estilo (afinação em Hz; fp = tônica do dayan da tabla) */
  SOM.GOLPES = {
    taiko: { f0: 105, f1: 46, queda: 0.22, dec: 1.4, pele: ['lowpass', 500, 0.8, 0.25, 0.5] },
    taiko_m: { f0: 170, f1: 95, queda: 0.12, dec: 0.7, pele: ['bandpass', 900, 0.9, 0.12, 0.45] },
    bombo: { f0: 90, f1: 50, queda: 0.15, dec: 0.9, pele: ['lowpass', 380, 0.8, 0.18, 0.5] },
    caixa: { f0: 220, f1: 170, queda: 0.03, dec: 0.12, pele: ['highpass', 1800, 0.7, 0.18, 0.9] },
    rufo: { f0: 230, f1: 180, queda: 0.02, dec: 0.07, pele: ['highpass', 2000, 0.7, 0.09, 0.7] },
    dum: { f0: 128, f1: 82, queda: 0.09, dec: 0.45, pele: ['lowpass', 700, 0.8, 0.08, 0.35] },
    tek: { f0: 1250, f1: 900, queda: 0.01, dec: 0.05, pele: ['bandpass', 4800, 1.2, 0.05, 0.9] },
    ka: { f0: 980, f1: 760, queda: 0.01, dec: 0.04, pele: ['bandpass', 3600, 1.4, 0.04, 0.6] },
    bendir: { f0: 92, f1: 70, queda: 0.1, dec: 0.6, pele: ['bandpass', 380, 0.7, 0.2, 0.4] },
    bendir_t: { f0: 300, f1: 240, queda: 0.03, dec: 0.12, pele: ['highpass', 2600, 0.7, 0.22, 0.6] },
    palma: { palmas: 1250 },
    tabla_na: { fp: 294, parciais: [[1, 1, 0.55], [2, 0.5, 0.32], [3, 0.28, 0.2], [4.08, 0.16, 0.12]], pele: ['highpass', 3000, 0.7, 0.025, 0.5] },
    tabla_tin: { fp: 294, parciais: [[1, 1, 0.8], [2, 0.3, 0.4]], pele: ['bandpass', 2000, 1, 0.02, 0.3] },
    tabla_te: { pele: ['bandpass', 2400, 1.1, 0.035, 0.9] },
    tabla_ge: { f0: 96, f1: 86, queda: 0.05, dec: 0.65, pele: ['lowpass', 500, 0.8, 0.05, 0.3] },
    tabla_ghe: { f0: 88, f1: 84, queda: 0.04, sobe: 122, dec: 0.8, pele: ['lowpass', 500, 0.8, 0.05, 0.3] },
    tabla_ke: { pele: ['lowpass', 750, 0.8, 0.06, 0.9] },
    tanggu: { f0: 150, f1: 88, queda: 0.12, dec: 0.75, pele: ['bandpass', 700, 0.8, 0.12, 0.45] },
    bangu: { f0: 900, f1: 820, queda: 0.01, dec: 0.06, pele: ['bandpass', 2200, 2, 0.04, 0.8] },
    muyu: { f0: 760, f1: 700, queda: 0.008, dec: 0.08, onda: 'triangle' },
    tympanon: { f0: 104, f1: 76, queda: 0.1, dec: 0.55, pele: ['bandpass', 420, 0.7, 0.18, 0.4] },
    tympanon_t: { f0: 340, f1: 280, queda: 0.03, dec: 0.1, pele: ['highpass', 2400, 0.7, 0.16, 0.6] },
    krotala: { f0: 1500, f1: 1300, queda: 0.006, dec: 0.035, onda: 'triangle', pele: ['bandpass', 3200, 2, 0.03, 0.5] },
    bodhran: { f0: 82, f1: 60, queda: 0.12, dec: 0.5, pele: ['lowpass', 300, 0.7, 0.15, 0.5] },
    bodhran_t: { f0: 220, f1: 180, queda: 0.03, dec: 0.1, pele: ['bandpass', 1100, 0.8, 0.08, 0.5] },
    osso: { f0: 1900, f1: 1700, queda: 0.004, dec: 0.025, onda: 'triangle', pele: ['bandpass', 2600, 3, 0.02, 0.6] },
    coracao: { f0: 72, f1: 36, queda: 0.22, dec: 0.35 },
    gota: { f0: 1400, f1: 2600, queda: 0.03, dec: 0.16 },
    baque: { f0: 62, f1: 32, queda: 0.3, dec: 1.6, pele: ['lowpass', 200, 0.7, 0.4, 0.4] }
  };
  SOM.bater = (S, dest, nome, t, v, o = {}) => {
    if (nome === 'riq') return SOM.sistro(S, dest, t, v * 0.7, { f: 7400, n: 2, dt: 0.012 });
    if (nome === 'sistro') return SOM.sistro(S, dest, t, v, { n: 4 });
    if (nome === 'manjira') return SOM.pratinho(S, dest, t, v, { f: 2650, dec: 1.4 });
    if (nome === 'zil') return SOM.pratinho(S, dest, t, v, { f: 3100, dec: 0.9 });
    if (nome === 'bo') return SOM.cimbalo(S, dest, t, v, { f: 2600, dec: 2.2 });
    if (nome === 'prato') return SOM.cimbalo(S, dest, t, v, { dec: 2.6 });
    if (nome === 'tabla_dha') { SOM.membrana(S, dest, t, Object.assign({ v }, SOM.GOLPES.tabla_na, o.fp ? { fp: o.fp } : {})); return SOM.membrana(S, dest, t, Object.assign({ v: v * 0.8 }, SOM.GOLPES.tabla_ge)); }
    if (nome === 'tabla_dhin') { SOM.membrana(S, dest, t, Object.assign({ v }, SOM.GOLPES.tabla_tin, o.fp ? { fp: o.fp } : {})); return SOM.membrana(S, dest, t, Object.assign({ v: v * 0.8 }, SOM.GOLPES.tabla_ge)); }
    const g = SOM.GOLPES[nome]; if (!g) return;
    SOM.membrana(S, dest, t, Object.assign({ v }, g, o.fp && g.fp ? { fp: o.fp } : {}, o.afina ? { f0: g.f0 * o.afina, f1: g.f1 * o.afina } : {}));
  };

  /* ---------- camadas fixas: bordões e ambiências ---------- */
  /* bordão: serras graves num passa-baixa que respira (catedral) ou palheta (aulo/arghul) ou órgão de boca (sheng) */
  SOM.bordao = (S, dest, midi, tipo, v) => {
    const C = SOM.camada(S), t = S.ctx.currentTime + 0.05, g = C.ganho(0), oscs = [];
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 3);
    const lp = C.filtro('lowpass', tipo === 'catedral' ? 140 : tipo === 'palheta' ? 900 : tipo === 'sheng' ? 2200 : 520, tipo === 'catedral' ? 5 : 0.8);
    const lfo = C.osc('sine', 0.04 + Math.random() * 0.04), lg = C.ganho(tipo === 'catedral' ? 40 : 160); lfo.connect(lg); lg.connect(lp.frequency); C.tocar(lfo, t);
    const voz = (mult, det, a, onda) => { const os = C.osc(onda, SOM.mtof(midi) * mult); os.detune.value = det; const og = C.ganho(a); os.connect(og); og.connect(lp); C.tocar(os, t); oscs.push([os, mult]); };
    if (tipo === 'sheng') { const w = SOM.onda(S, 'orgao'); voz(1, 0, 0.3, w); voz(1.5, 3, 0.22, w); voz(2, -4, 0.18, w); voz(3, 2, 0.08, w); }
    else if (tipo === 'palheta') { const w = SOM.onda(S, 'palheta'); voz(1, 0, 0.35, w); voz(1, 6, 0.25, w); voz(0.5, -3, 0.2, 'triangle'); }
    else if (tipo === 'vidro') { const w = SOM.onda(S, 'vidro'); voz(1, 0, 0.3, w); voz(1.5, 7, 0.16, w); voz(2.01, -5, 0.1, w); }
    else { voz(1, -6, 0.3, 'sawtooth'); voz(1, 7, 0.3, 'sawtooth'); voz(0.5, 0, 0.4, 'sine'); voz(1.5, 3, tipo === 'catedral' ? 0.1 : 0.06, 'sawtooth'); }
    lp.connect(g); g.connect(dest);
    return {
      camada: C,
      mudar(m, t2, tau = 1.2) { for (const [os, mult] of oscs) os.frequency.setTargetAtTime(SOM.mtof(m) * mult, t2, tau); },
      nivel(x, t2, tau = 1.5) { g.gain.setTargetAtTime(lim(x, 0, 1), t2, tau); },
      parar(t2) { C.parar(t2); }
    };
  };
  /* ambiência: vento, charco, mar, deserto, neve, fogo, caverna, cinza, floresta, vazio */
  SOM.ambiente = (S, dest, tipo, v = 1) => {
    const C = SOM.camada(S), t = S.ctx.currentTime + 0.05, sai = C.ganho(0);
    sai.gain.setValueAtTime(0, t); sai.gain.linearRampToValueAtTime(v, t + 4); sai.connect(dest);
    const leito = (ruido, tipoF, f, q, a, lfoHz, lfoF, lfoA) => {
      const s = C.buf(SOM.ruido(S, ruido), true), fl = C.filtro(tipoF, f, q), g = C.ganho(a);
      s.connect(fl); fl.connect(g); g.connect(sai); C.tocar(s, t, Math.random() * 3);
      if (lfoHz) { const l = C.osc('sine', lfoHz), lg = C.ganho(lfoF); l.connect(lg); lg.connect(fl.frequency); C.tocar(l, t); }
      if (lfoA) { const l = C.osc('sine', lfoA[0]), lg = C.ganho(a * lfoA[1]); l.connect(lg); lg.connect(g.gain); C.tocar(l, t); }
    };
    if (tipo === 'mar') { leito('marrom', 'lowpass', 520, 0.6, 0.5, 0, 0, [0.09, 0.8]); leito('rosa', 'bandpass', 1900, 0.6, 0.05, 0.09, 600, [0.09, 0.9]); }
    else if (tipo === 'charco') { leito('marrom', 'bandpass', 260, 0.8, 0.32, 0.05, 90, [0.06, 0.5]); leito('rosa', 'highpass', 4200, 0.6, 0.012); }
    else if (tipo === 'deserto') { leito('rosa', 'bandpass', 700, 0.9, 0.14, 0.07, 350, [0.05, 0.6]); leito('branco', 'highpass', 6500, 0.5, 0.01, 0, 0, [0.11, 0.9]); }
    else if (tipo === 'neve') { leito('rosa', 'bandpass', 1500, 3.5, 0.12, 0.06, 700, [0.05, 0.7]); leito('marrom', 'lowpass', 220, 0.6, 0.18); }
    else if (tipo === 'fogo') { leito('marrom', 'lowpass', 300, 0.6, 0.35, 0, 0, [0.3, 0.25]); leito('rosa', 'bandpass', 2600, 0.7, 0.025, 0, 0, [1.7, 0.6]); }
    else if (tipo === 'caverna') { leito('marrom', 'lowpass', 110, 0.8, 0.6, 0.03, 30); leito('rosa', 'bandpass', 600, 2, 0.02, 0.04, 200, [0.04, 0.7]); }
    else if (tipo === 'cinza') { leito('rosa', 'bandpass', 520, 0.8, 0.16, 0.05, 220, [0.04, 0.7]); leito('marrom', 'lowpass', 160, 0.7, 0.25); }
    else if (tipo === 'floresta') { leito('rosa', 'bandpass', 900, 0.5, 0.06, 0.05, 300, [0.07, 0.6]); leito('rosa', 'highpass', 5000, 0.5, 0.008, 0, 0, [0.13, 0.8]); }
    else if (tipo === 'vazio') { leito('marrom', 'lowpass', 70, 0.9, 0.55, 0.02, 20); leito('rosa', 'bandpass', 3000, 6, 0.02, 0.03, 1500, [0.02, 0.9]); }
    else if (tipo === 'nenhum') { /* silêncio de fundo: só um sopro quase inaudível para a sala não morrer */ leito('rosa', 'lowpass', 400, 0.5, 0.012); }
    else { leito('rosa', 'bandpass', 480, 0.7, 0.16, 0.06, 240, [0.07, 0.65]); leito('marrom', 'lowpass', 180, 0.6, 0.18); }
    return { camada: C, nivel(x, t2, tau = 2) { sai.gain.setTargetAtTime(lim(x, 0, 1.5), t2, tau); }, parar(t2) { C.parar(t2); } };
  };
  /* um estalo de fogueira, um pio de pássaro, um sussurro, um raspar de metal: pequenos acontecimentos */
  SOM.estalo = (S, dest, t, v) => { const N = SOM.nota(S), ns = N.buf(SOM.ruido(S, 'branco')), hp = N.filtro('highpass', 1800 + Math.random() * 2500, 0.8), e = N.ganho(0); e.gain.setValueAtTime(v, t); e.gain.setTargetAtTime(0, t + 0.002, 0.006 + Math.random() * 0.01); ns.connect(hp); hp.connect(e); e.connect(dest); N.tocar(ns, t, t + 0.12, Math.random() * 3, 0.12); };
  SOM.pio = (S, dest, t, v) => { const N = SOM.nota(S), f = 2400 + Math.random() * 2400, o = N.osc('sine', f), e = N.ganho(0); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * (Math.random() < 0.5 ? 1.35 : 0.75), t + 0.09); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + 0.015); e.gain.linearRampToValueAtTime(0, t + 0.1); o.connect(e); e.connect(dest); N.tocar(o, t, t + 0.12); };
  SOM.sussurro = (S, dest, t, v, dur = 1.1) => { const N = SOM.nota(S), s = N.buf(SOM.ruido(S, 'branco')), bp = N.filtro('bandpass', 2200 + Math.random() * 1800, 4), e = N.ganho(0); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + dur * 0.25); e.gain.linearRampToValueAtTime(0, t + dur); const p = N.pan(Math.random() * 2 - 1); s.connect(bp); bp.connect(e); if (p) { e.connect(p); p.connect(dest); } else e.connect(dest); N.tocar(s, t, t + dur + 0.05, Math.random() * 2.5, dur + 0.05); };
  SOM.raspar = (S, dest, t, m, v, dur = 3) => { const N = SOM.nota(S), f = SOM.mtof(m), c = N.osc('sine', f), md = N.osc('sine', f * 2.414), mi = N.ganho(0), e = N.ganho(0); mi.gain.setValueAtTime(f * 0.3, t); mi.gain.linearRampToValueAtTime(f * 2.2, t + dur * 0.6); mi.gain.linearRampToValueAtTime(f * 0.2, t + dur); md.connect(mi); mi.connect(c.frequency); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + dur * 0.55); e.gain.linearRampToValueAtTime(0, t + dur); c.connect(e); e.connect(dest); N.tocar(c, t, t + dur + 0.05); N.tocar(md, t, t + dur + 0.05); };
  /* inchaço ao contrário (o Limiar): ruído filtrado que cresce e corta */
  SOM.inchaco = (S, dest, t, v, dur = 2.5, f = 900) => { const N = SOM.nota(S), s = N.buf(SOM.ruido(S, 'rosa')), bp = N.filtro('bandpass', f * 0.5, 3), e = N.ganho(0); bp.frequency.setValueAtTime(f * 0.5, t); bp.frequency.exponentialRampToValueAtTime(f * 2, t + dur); e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(v, t + dur); e.gain.linearRampToValueAtTime(0, t + dur + 0.04); s.connect(bp); bp.connect(e); e.connect(dest); N.tocar(s, t, t + dur + 0.1, Math.random() * 1.5, dur + 0.1); };

  /* ---------- teoria ---------- */
  SOM.ESCALAS = {
    eolio: [0, 2, 3, 5, 7, 8, 10], dorio: [0, 2, 3, 5, 7, 9, 10], frigio: [0, 1, 3, 5, 7, 8, 10], mixolidio: [0, 2, 4, 5, 7, 9, 10],
    jonio: [0, 2, 4, 5, 7, 9, 11], lidio: [0, 2, 4, 6, 7, 9, 11], locrio: [0, 1, 3, 5, 6, 8, 10],
    /* maqamat (sem quartos de tom): frígio dominante, dupla harmônica, frígio, menor harmônica */
    hijaz: [0, 1, 4, 5, 7, 8, 10], duplo: [0, 1, 4, 5, 7, 8, 11], kurd: [0, 1, 3, 5, 7, 8, 10], nahawand: [0, 2, 3, 5, 7, 8, 11],
    /* ragas deste jogo: conjuntos de notas com as notas fortes e as frases de Aelvarin */
    r_seiva: [0, 1, 4, 5, 7, 8, 11], r_brasa: [0, 1, 3, 6, 7, 8, 11], r_aurora: [0, 2, 4, 6, 7, 9, 11], r_chuva: [0, 2, 3, 5, 7, 9, 10], r_poente: [0, 1, 4, 6, 9, 11],
    /* pentatônicas do Céu de Jade */
    gong: [0, 2, 4, 7, 9], shang: [0, 2, 5, 7, 10], jue: [0, 3, 5, 8, 10], zhi: [0, 2, 5, 7, 9], yu: [0, 3, 5, 7, 10],
    inteiros: [0, 2, 4, 6, 8, 10], octatonica: [0, 1, 3, 4, 6, 7, 9, 10]
  };
  /* notas fortes por escala (graus): onde as frases pousam */
  SOM.FORTES = { r_seiva: { 0: 3, 4: 2, 5: 1.5, 1: 1 }, r_brasa: { 0: 3, 2: 1.5, 5: 2 }, r_aurora: { 0: 3, 2: 2, 4: 1.5, 6: 1 }, r_chuva: { 0: 3, 4: 2, 2: 1.5 }, r_poente: { 0: 3, 1: 1.5, 4: 2 }, hijaz: { 0: 3, 3: 2, 4: 2 }, duplo: { 0: 3, 4: 2, 1: 1 } };
  SOM.grau = (esc, ton, g) => { const n = esc.length, o = Math.floor(g / n), i = ((g % n) + n) % n; return ton + 12 * o + esc[i]; };
  SOM.idxSemitom = (esc, st) => { let melhor = 0, d = 99; for (let i = 0; i < esc.length; i++) { const dd = Math.abs(esc[i] - st); if (dd < d) { d = dd; melhor = i; } } return melhor; };

  /* ---------- paletas dos reinos ----------
     dedilhado/dedilhado2: cordas; sopro/lamento: sopros; drone: bordão; kit: percussão; metal: sinos e chocalhos;
     orn: ornamentação; escalas por clima; tempos (bpm) por andamento; compasso da festa (3,5 = 7/8). */
  SOM.PALETAS = {
    bruma: { n: 'Brumafunda', tonica: 50, base: 'eolio', alt: 'frigio', claro: 'dorio', festa: 'dorio', guerra: 'frigio', lamento: 'eolio', dedilhado: 'alaude', dedilhado2: 'harpa', sopro: 'flauta_osso', soproL: 'flauta_osso', arco: 'rabeca', metalSopro: null, drone: 'bordao', ambiente: 'charco', kit: 'bruma', metal: 'sino', orn: 'medieval', coro: 'u', tempos: { lento: [52, 62], medio: [76, 88], rapido: [112, 124], epico: [86, 94] }, festaComp: 3 },
    ferro: { n: 'Ferro', tonica: 45, base: 'eolio', alt: 'frigio', claro: 'mixolidio', festa: 'mixolidio', guerra: 'eolio', lamento: 'dorio', dedilhado: 'lira', dedilhado2: 'alaude', sopro: 'tibia', soproL: 'duduk', arco: 'violoncelo', metalSopro: 'buccina', drone: 'bordao', ambiente: 'vento', kit: 'ferro', metal: 'sino', orn: 'romano', coro: 'o', tempos: { lento: [56, 64], medio: [82, 94], rapido: [118, 132], epico: [90, 100] }, festaComp: 4 },
    memoria: { n: 'Memória', tonica: 52, base: 'hijaz', alt: 'duplo', claro: 'hijaz', festa: 'hijaz', guerra: 'duplo', lamento: 'kurd', dedilhado: 'oud', dedilhado2: 'harpa', sopro: 'ney', soproL: 'ney', arco: 'violoncelo', metalSopro: null, drone: 'palheta', ambiente: 'deserto', kit: 'memoria', metal: 'sistro', orn: 'maqam', coro: 'a', tempos: { lento: [54, 64], medio: [84, 98], rapido: [116, 132], epico: [86, 96] }, festaComp: 4 },
    vida: { n: 'Vida', tonica: 50, base: 'r_seiva', alt: 'r_chuva', claro: 'r_aurora', festa: 'r_aurora', guerra: 'r_brasa', lamento: 'r_poente', dedilhado: 'citara', dedilhado2: 'harpa', sopro: 'bansuri', soproL: 'bansuri', arco: 'violoncelo', metalSopro: 'shehnai', drone: 'tanpura', ambiente: 'floresta', kit: 'tabla', metal: 'manjira', orn: 'raga', coro: 'a', tempos: { lento: [52, 60], medio: [80, 92], rapido: [118, 136], epico: [88, 98] }, festaComp: 4 },
    jade: { n: 'Céu de Jade', tonica: 50, base: 'yu', alt: 'jue', claro: 'gong', festa: 'gong', guerra: 'shang', lamento: 'yu', dedilhado: 'guzheng', dedilhado2: 'guzheng', sopro: 'dizi', soproL: 'xiao', arco: 'violoncelo', metalSopro: null, drone: 'sheng', ambiente: 'neve', kit: 'jade', metal: 'gongo', orn: 'jade', coro: 'o', tempos: { lento: [50, 60], medio: [78, 90], rapido: [112, 128], epico: [84, 94] }, festaComp: 4 },
    veu: { n: 'Véu', tonica: 50, base: 'dorio', alt: 'frigio', claro: 'mixolidio', festa: 'mixolidio', guerra: 'dorio', lamento: 'eolio', dedilhado: 'lira', dedilhado2: 'harpa', sopro: 'aulo', soproL: 'aulo', arco: 'violoncelo', metalSopro: null, drone: 'palheta', ambiente: 'mar', kit: 'veu', metal: 'zil', orn: 'grego', coro: 'o', tempos: { lento: [54, 64], medio: [84, 96], rapido: [116, 130], epico: [88, 96] }, festaComp: 3.5 },
    limiar: { n: 'Limiar', tonica: 47, base: 'inteiros', alt: 'octatonica', claro: 'lidio', festa: 'inteiros', guerra: 'octatonica', lamento: 'inteiros', dedilhado: 'harpa', dedilhado2: 'harpa', sopro: 'xiao', soproL: 'ney', arco: 'violoncelo', metalSopro: null, drone: 'vidro', ambiente: 'vazio', kit: 'limiar', metal: 'sino', orn: 'nenhum', coro: 'u', tempos: { lento: [44, 52], medio: [60, 70], rapido: [100, 112], epico: [76, 86] }, festaComp: 4, desafina: 0.35 }
  };
  /* sotaques das regiões dentro do reino */
  SOM.REGIOES = {
    vale_putrido: { base: 'frigio', alt: 'locrio', ambiente: 'charco', desafina: 0.25, lento: 0.92 },
    terra_magra: { ambiente: 'vento', esparso: 0.7, sopro: 'charamela' },
    durnhal: {},
    sahrim: {},
    cinzal: { ruina: 1, ambiente: 'cinza', esparso: 0.6, desafina: 0.18, lento: 0.9, base: 'kurd' },
    aelvarin: {},
    planicie_rubra: { guerra: 'r_brasa', base: 'r_brasa', ambiente: 'vento', sopro: 'shehnai', guerraRegiao: 1 },
    ermo_branco: {},
    mares_cinzentas: {},
    brumafunda: {},
    limiar: {}
  };
  SOM.paleta = (id, reg) => {
    const p = Object.assign({ id }, SOM.PALETAS[id] || SOM.PALETAS.bruma);
    const r = reg && SOM.REGIOES[reg];
    if (r) Object.assign(p, r, { tempos: p.tempos });
    p.reg = reg || null;
    return p;
  };

  /* ---------- motivos e variações ----------
     Um motivo é uma lista de { g (grau), d (batidas) }. As células rítmicas mudam com o caráter. */
  SOM.CELULAS = {
    lento: [[2], [1, 1], [1.5, 0.5], [3, 1], [1, 0.5, 0.5], [2, 2], [4], [0.5, 1.5], [1, 2, 1]],
    medio: [[1], [0.5, 0.5], [1, 0.5, 0.5], [0.75, 0.25], [1.5, 0.5], [2], [0.5, 0.5, 1]],
    danca: [[0.5, 0.5], [0.25, 0.25, 0.5], [0.75, 0.25], [1], [0.5, 0.25, 0.25], [0.5, 1, 0.5]],
    marcha: [[1], [0.5, 0.5], [0.75, 0.25], [1, 1], [1.5, 0.5]],
    livre: [[1.5], [0.75, 0.75], [2.5], [0.5, 2], [1, 0.33, 0.33, 0.34], [3]]
  };
  SOM.motivo = (R, o = {}) => {
    const cel = SOM.CELULAS[o.carater || 'medio'], alvo = o.batidas || 4, ritmo = [];
    let tot = 0, voltas = 0;
    while (tot < alvo - 0.01 && voltas++ < 40) { const c = R.pick(cel); for (const d of c) { if (tot + d > alvo + 0.01) break; ritmo.push(d); tot += d; } if (ritmo.length > 12) break; if (tot < alvo && R.chance(0.08)) { ritmo.push(alvo - tot); tot = alvo; } }
    if (tot < alvo - 0.01) ritmo.push(alvo - tot);
    const amb = o.ambito || [-2, 7], pas = o.passos || { '-3': 0.25, '-2': 1, '-1': 3, 0: 0.5, 1: 3, 2: 1.4, 3: 0.5, 4: 0.3 };
    let g = o.inicio !== undefined ? o.inicio : R.pick([0, 0, 2, 4]), dir = 0;
    const notas = [];
    for (let i = 0; i < ritmo.length; i++) {
      notas.push({ g, d: ritmo[i] });
      let p = +R.peso(pas);
      if (Math.abs(dir) >= 2 && Math.sign(p) === Math.sign(dir)) p = -Math.sign(dir) * R.int(1, 2);
      g += p; dir = p;
      if (g < amb[0]) g = amb[0] + (amb[0] - g); if (g > amb[1]) g = amb[1] - (g - amb[1]);
    }
    if (o.pausas && notas.length > 2 && R.chance(o.pausas)) notas[R.int(1, notas.length - 1)].pausa = true;
    return notas;
  };
  SOM.variar = (R, mot, op, k) => {
    if (!Array.isArray(mot) || !mot.length) return [];
    const c = mot.map(n => Object.assign({}, n));
    if (op === 'transpor') return c.map(n => Object.assign(n, { g: n.g + (k || R.pick([-2, -1, 1, 2, 3])) }));
    if (op === 'inverter') { const g0 = c[0].g; return c.map(n => Object.assign(n, { g: g0 - (n.g - g0) })); }
    if (op === 'retro') { const gs = c.map(n => n.g).reverse(); return c.map((n, i) => Object.assign(n, { g: gs[i] })); }
    if (op === 'aumentar') return c.map(n => Object.assign(n, { d: n.d * 2 }));
    if (op === 'diminuir') return c.map(n => Object.assign(n, { d: n.d / 2 }));
    if (op === 'fragmento') return c.slice(0, Math.max(2, Math.ceil(c.length / 2)));
    if (op === 'ornamentar') return c.flatMap(n => (n.d >= 1 && R.chance(0.5) ? [{ g: n.g + R.pick([1, -1]), d: 0.25 }, { g: n.g, d: n.d - 0.25 }] : [n]));
    if (op === 'repetir') return c.concat(mot.map(n => Object.assign({}, n)));
    return c;
  };
  /* frase: motivo + variações até completar as batidas, pousando numa nota forte */
  SOM.frase = (R, banco, o = {}) => {
    banco = (banco || []).filter(x => Array.isArray(x) && x.length);
    if (!banco.length) return [];
    const alvo = o.batidas || 8, forma = o.forma || R.pick(['pergunta', 'sequencia', 'arco', 'eco']);
    const M = R.pick(banco);
    let partes;
    if (forma === 'sequencia') { const s = R.pick([1, -1, 2]); partes = [M, SOM.variar(R, M, 'transpor', s), SOM.variar(R, M, 'transpor', 2 * s)]; }
    else if (forma === 'arco') partes = [M, SOM.variar(R, M, R.pick(['inverter', 'retro'])), SOM.variar(R, M, 'fragmento')];
    else if (forma === 'eco') partes = [M, SOM.variar(R, M, 'ornamentar')];
    else partes = [M, SOM.variar(R, R.pick(banco), R.pick(['transpor', 'inverter', 'ornamentar', 'retro']))];
    const notas = []; let b = 0;
    for (const p of partes) { for (const n of p) { if (b + n.d > alvo) break; notas.push({ b, g: n.g, d: n.d, pausa: n.pausa }); b += n.d; } if (b < alvo - 1 && R.chance(o.respira !== undefined ? o.respira : 0.5)) b += R.pick([0.5, 1]); if (b >= alvo) break; }
    /* cadência: a última nota vai para um grau forte e fica longa */
    if (notas.length) {
      const fortes = o.fortes || { 0: 3, 4: 1.6, 2: 1 }, u = notas[notas.length - 1];
      const alvoG = +R.peso(fortes), oit = Math.round((u.g - alvoG) / (o.tam || 7));
      u.g = alvoG + oit * (o.tam || 7); u.d = Math.max(u.d, Math.min(alvo - u.b, 2));
    }
    return notas.filter(n => !n.pausa);
  };
})();
