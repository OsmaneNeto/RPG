/* Crônicas de Vaelmor — TRILHA: a música do jogo inteiro, gerada no navegador (Web Audio), original, sem arquivo de som.
   Cada momento tem a sua: explorar cada região com a cor do reino, cidade e festa, taverna, conversa, corte,
   viagem, masmorra, descanso, luto, luta comum, luta dura, luta perdida, os Pilares, vitória, derrota, menu,
   epílogo e o Serafim (o tema da luta final, que tem prioridade sobre tudo). Nada se repete em loop curto:
   cada trecho é composto na hora, com semente, a partir de motivos que mudam de seção em seção.
   Quando existe o acervo de gravações (js/musica_acervo.js), o diretor alterna gravação e música gerada.
   Só toca depois do primeiro gesto do jogador (regra dos navegadores). Baixa e pausa com a aba escondida.

   Partes: trilha.js (núcleo: grafo de áudio, relógio, volume, mudo, tema do Serafim)
           trilha_2.js (instrumentos sintetizados e teoria: escalas, paletas dos reinos, motivos)
           trilha_3.js (o motor de composição e as receitas de cada contexto)
           trilha_4.js (o diretor, as gravações do acervo e os controles na tela)

     TRILHA.tocar('serafim')   TRILHA.parar(seg)   TRILHA.intensidade(0..1)   TRILHA.alternarMudo()
     TRILHA.definirVolume(0..100)   TRILHA.destravar()   TRILHA.estat() */
'use strict';

const TRILHA = {
  ctx: null, S: null, atual: null, i: 0.15, oculto: false, erros: [],
  /* a constante de nível: o volume 100 dá pico perto de -3 dBFS nas músicas mais cheias */
  NIVEL: 0.9, OLHAR: 1.4, PASSO_MS: 220,
  mudo: (() => { try { return localStorage.getItem('vaelmor_mudo') === '1'; } catch (e) { return false; } })(),
  volume: (() => { try { const v = parseFloat(localStorage.getItem('vaelmor_volume')); return isFinite(v) ? Math.max(0, Math.min(100, v)) : 55; } catch (e) { return 55; } })(),
  _tid: 0, _est: { passos: 0, ms: 0, msMax: 0, notas: 0, desde: 0 },

  /* ---------- o grafo: cada contexto de áudio (o de verdade ou um offline, nos testes) tem o seu ---------- */
  grafo(ctx) {
    const S = { ctx, vivos: 0, motores: new Set(), tarefas: [], cache: {}, ks: new Map() };
    const cola = ctx.createDynamicsCompressor();
    cola.threshold.value = -20; cola.knee.value = 8; cola.ratio.value = 3.5; cola.attack.value = 0.015; cola.release.value = 0.35;
    const mestre = ctx.createGain(); mestre.gain.value = 1;
    const lim = ctx.createDynamicsCompressor();
    lim.threshold.value = -4; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.12;
    const hall = ctx.createConvolver(); hall.buffer = TRILHA.impulso(ctx, 5.5, 2.6);
    const sala = ctx.createConvolver(); sala.buffer = TRILHA.impulsoSala(ctx, 1.6);
    S.molhado = ctx.createGain(); S.molhado.gain.value = 0.9;
    S.sala = ctx.createGain(); S.sala.gain.value = 0.7;
    S.seco = ctx.createGain(); S.seco.gain.value = 0.55;
    S.gravacao = ctx.createGain(); S.gravacao.gain.value = 1;
    S.molhado.connect(hall); hall.connect(cola); S.sala.connect(sala); sala.connect(cola); S.seco.connect(cola);
    cola.connect(mestre); S.gravacao.connect(mestre); mestre.connect(lim); lim.connect(ctx.destination);
    S.cola = cola; S.mestre = mestre; S.limite = lim; S.saidaFinal = lim;
    /* destino: seco + salão (hall) + sala pequena, na proporção pedida; devolve os nós para desligar depois */
    S.saida = (g, molhado = 0.6, salinha = 0) => {
      const nos = [];
      const s = ctx.createGain(); s.gain.value = Math.max(0, 1 - molhado * 0.6 - salinha * 0.3); g.connect(s); s.connect(S.seco); nos.push(s);
      if (molhado > 0) { const m = ctx.createGain(); m.gain.value = molhado; g.connect(m); m.connect(S.molhado); nos.push(m); }
      if (salinha > 0) { const r = ctx.createGain(); r.gain.value = salinha; g.connect(r); r.connect(S.sala); nos.push(r); }
      S.vivos += nos.length;
      return nos;
    };
    S.tarefa = (t, f) => { S.tarefas.push({ t, f }); };
    /* um passo do relógio: cada motor agenda o que cai antes do horizonte; tarefas vencidas rodam */
    S.passo = h => {
      for (const m of Array.from(S.motores)) { try { m.agendar(h); } catch (e) { TRILHA._erro(e); S.motores.delete(m); try { if (m._morrer) m._morrer(); } catch (e2) { /* nada */ } } }
      const agora = ctx.currentTime;
      if (S.tarefas.length) {
        const vencidas = S.tarefas.filter(x => x.t <= agora);
        if (vencidas.length) { S.tarefas = S.tarefas.filter(x => x.t > agora); for (const x of vencidas) { try { x.f(); } catch (e) { TRILHA._erro(e); } } }
      }
    };
    return S;
  },
  iniciar() {
    if (TRILHA.ctx) return TRILHA.ctx;
    const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
    if (!AC) return null;
    let ctx;
    try { ctx = new AC({ latencyHint: 'playback' }); } catch (e) { try { ctx = new AC(); } catch (e2) { return null; } }
    TRILHA.ctx = ctx;
    TRILHA.S = TRILHA.grafo(ctx);
    TRILHA._aplicarVolume(0);
    TRILHA._est.desde = TRILHA._agora();
    return ctx;
  },
  impulso(ctx, seg, decai) {
    const n = Math.floor(ctx.sampleRate * seg), b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, decai); }
    return b;
  },
  /* sala pequena (taverna, conversa): reflexões cedo e cauda curta, mais escura no fim */
  impulsoSala(ctx, seg) {
    const sr = ctx.sampleRate, n = Math.floor(sr * seg), b = ctx.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c); let lp = 0;
      for (let i = 0; i < n; i++) { const x = i / n, k = 0.9 - 0.75 * x; lp += ((Math.random() * 2 - 1) - lp) * k; d[i] = lp * Math.exp(-x * 6.5); }
      for (let r = 0; r < 7; r++) { const p = Math.floor(sr * (0.007 + 0.011 * r + Math.random() * 0.006)); if (p < n) d[p] += (c ? 0.5 : -0.5) * (0.8 - r * 0.09); }
    }
    return b;
  },
  /* ruído guardado (um por grafo): branco, rosa ou marrom, 4 s; quem usa sorteia o ponto de partida */
  ruido(ctx, seg, marrom) {
    const S = TRILHA.S && TRILHA.S.ctx === ctx ? TRILHA.S : null;
    const k = 'r_' + (marrom ? 'marrom' : 'branco');
    if (S && S.cache[k]) return S.cache[k];
    const n = Math.floor(ctx.sampleRate * Math.max(seg, 4)), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    let u = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; if (marrom) { u = (u + 0.02 * w) / 1.02; d[i] = u * 3.5; } else d[i] = w; }
    if (S) S.cache[k] = b;
    return b;
  },

  /* ---------- volume, mudo, aba escondida ---------- */
  ganhoVolume(v = TRILHA.volume) { return v <= 0 ? 0 : Math.pow(v / 100, 1.7) * TRILHA.NIVEL; },
  _aplicarVolume(tau = 0.25) {
    const S = TRILHA.S; if (!S) return;
    const alvo = TRILHA.mudo || TRILHA.oculto ? 0 : TRILHA.ganhoVolume();
    const p = S.mestre.gain, t = S.ctx.currentTime;
    try { p.cancelScheduledValues(t); if (tau <= 0) p.setValueAtTime(alvo, t); else { p.setValueAtTime(p.value, t); p.setTargetAtTime(alvo, t, tau); } } catch (e) { p.value = alvo; }
    if (TRILHA.acervo && TRILHA.acervo.volume) TRILHA.acervo.volume();
  },
  definirVolume(v) {
    const n = Math.max(0, Math.min(100, Math.round(+v || 0)));
    TRILHA.volume = n;
    try { localStorage.setItem('vaelmor_volume', String(n)); } catch (e) { /* nada */ }
    if (n > 0 && TRILHA.mudo) { TRILHA.mudo = false; try { localStorage.setItem('vaelmor_mudo', '0'); } catch (e) { /* nada */ } }
    TRILHA._aplicarVolume(0.12);
    return n;
  },
  alternarMudo() {
    TRILHA.mudo = !TRILHA.mudo;
    try { localStorage.setItem('vaelmor_mudo', TRILHA.mudo ? '1' : '0'); } catch (e) { /* nada */ }
    if (!TRILHA.mudo) TRILHA.destravar();
    TRILHA._aplicarVolume(0.3);
    return TRILHA.mudo;
  },
  _esconder() {
    TRILHA.oculto = true;
    TRILHA._aplicarVolume(0.15);
    if (TRILHA.acervo && TRILHA.acervo.pausar) TRILHA.acervo.pausar();
    setTimeout(() => { if (TRILHA.oculto && TRILHA.ctx && TRILHA.ctx.state === 'running') TRILHA.ctx.suspend().catch(() => {}); }, 700);
  },
  _mostrar() {
    TRILHA.oculto = false;
    if (!TRILHA.ctx) return;
    if (TRILHA.ctx.state !== 'running') TRILHA.ctx.resume().catch(() => {});
    TRILHA._aplicarVolume(0.4);
    if (TRILHA.acervo && TRILHA.acervo.retomar) TRILHA.acervo.retomar();
    TRILHA._acordar();
    if (TRILHA.diretor) TRILHA.diretor.avaliar(true);
  },
  /* o primeiro gesto do jogador liga o áudio; se já houver luta, cena ou menu, o diretor escolhe na hora */
  destravar() {
    if (TRILHA.oculto) return;
    const ctx = TRILHA.iniciar(); if (!ctx) return;
    if (ctx.state !== 'running') ctx.resume().then(() => { TRILHA._acordar(); if (TRILHA.diretor) TRILHA.diretor.avaliar(true); }).catch(() => {});
    TRILHA._acordar();
    if (TRILHA.diretor) TRILHA.diretor.avaliar(true);
  },

  /* ---------- relógio: um setTimeout só, com olhar à frente pelo relógio do áudio ---------- */
  _agora() { return typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now(); },
  _acordar() { if (!TRILHA._tid && TRILHA.S) TRILHA._tid = setTimeout(TRILHA._pulso, 0); },
  _pulso() {
    TRILHA._tid = 0;
    const S = TRILHA.S; if (!S) return;
    if (S.ctx.state === 'running') {
      const a = TRILHA._agora();
      S.passo(S.ctx.currentTime + TRILHA.OLHAR);
      const d = TRILHA._agora() - a, e = TRILHA._est;
      e.passos++; e.ms += d; if (d > e.msMax) e.msMax = d;
      if (TRILHA.acervo && TRILHA.acervo.passo) { try { TRILHA.acervo.passo(); } catch (er) { TRILHA._erro(er); } }
    }
    if (S.motores.size || S.tarefas.length || (TRILHA.acervo && TRILHA.acervo.ativo && TRILHA.acervo.ativo())) TRILHA._tid = setTimeout(TRILHA._pulso, TRILHA.PASSO_MS);
  },
  estat() {
    const e = TRILHA._est, S = TRILHA.S;
    return { passos: e.passos, msMedio: e.passos ? +(e.ms / e.passos).toFixed(3) : 0, msMax: +e.msMax.toFixed(2), cpuRelogio: e.desde ? +(e.ms / Math.max(1, TRILHA._agora() - e.desde) * 100).toFixed(3) : 0, nosVivos: S ? S.vivos : 0, motores: S ? S.motores.size : 0, tema: TRILHA.atual ? TRILHA.atual.tema : null, estado: TRILHA.ctx ? TRILHA.ctx.state : 'sem áudio', erros: TRILHA.erros.length };
  },
  _erro(e) { TRILHA.erros.push(String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); if (TRILHA.erros.length > 50) TRILHA.erros.shift(); },

  /* ---------- tocar e parar ---------- */
  /* opc: { pal, reg, var, intens, semente, fade, chave } — a chave decide se é a mesma música (só ajusta) ou outra (crossfade) */
  tocar(tema, opc = {}) {
    if (!TRILHA.S) TRILHA.iniciar();
    const S = TRILHA.S; if (!S || !TRILHA.criarMotor) return null;
    if (S.ctx.state === 'suspended' && !TRILHA.oculto) S.ctx.resume().catch(() => {});
    const chave = opc.chave || tema;
    const a = TRILHA.atual;
    if (a && a.chave === chave && !a.parando) { a.ajustar(opc); return a; }
    const fade = opc.fade !== undefined ? opc.fade : 3;
    TRILHA.parar(fade);
    let m = null;
    try { m = TRILHA.criarMotor(S, tema, Object.assign({}, opc, { chave, entrada: opc.entrada !== undefined ? opc.entrada : Math.max(1.5, fade) })); } catch (e) { TRILHA._erro(e); m = null; }
    TRILHA.atual = m;
    TRILHA._acordar();
    return m;
  },
  parar(fade = 3) {
    const a = TRILHA.atual; TRILHA.atual = null;
    if (a && a.parar) a.parar(fade);
  },
  intensidade(x) { TRILHA.i = Math.max(0, Math.min(1, +x || 0)); if (TRILHA.atual) TRILHA.atual.intens = TRILHA.i; },

  TEMAS: {
    /* ---------- o Serafim: o Triságio das três cabeças ----------
       Recebe o grafo S e o motor m (m.bus com o fade, m.em para agendar, m.intens para a intensidade).
       Devolve { agendar(h), parar() }. Mesmo som de sempre; agora cada nota nasce perto da hora de tocar
       e se desliga sozinha quando acaba. */
    serafim(S, m) {
      const ctx = S.ctx, t0 = ctx.currentTime + 0.1, BPM = 52, B = 60 / BPM, CICLO = 16;
      const SOM = TRILHA.SOM;
      const camada = SOM.camada(S);
      const bus = camada.ganho(0); bus.gain.setValueAtTime(0, ctx.currentTime); bus.gain.linearRampToValueAtTime(1, t0 + 4);
      bus.connect(m.bus);
      const nota = n => 440 * Math.pow(2, (n - 69) / 12);
      /* 1. zumbido de catedral: serras graves desafinadas num passa-baixa que respira */
      const lp = camada.filtro('lowpass', 130, 7);
      const lfo = camada.osc('sine', 0.05); const lfoG = camada.ganho(45); lfo.connect(lfoG); lfoG.connect(lp.frequency); camada.tocar(lfo, t0);
      for (const [f, tipo, g] of [[nota(26), 'sawtooth', 0.22], [nota(26) * 1.004, 'sawtooth', 0.22], [nota(38), 'sine', 0.3], [nota(32), 'sawtooth', 0.08]]) {
        const o = camada.osc(tipo, f); const gg = camada.ganho(g); o.connect(gg); gg.connect(lp); camada.tocar(o, t0);
      }
      const dr = camada.ganho(0.55); lp.connect(dr); dr.connect(bus);
      const rum = camada.buf(SOM.ruido(S, 'marrom'), true);
      const rlp = camada.filtro('lowpass', 85); const rg = camada.ganho(0.35);
      rum.connect(rlp); rlp.connect(rg); rg.connect(bus); camada.tocar(rum, t0);
      /* vozes: serra com vibrato por três formantes de vogal */
      const VOG = { a: [800, 1150, 2900], o: [450, 800, 2830], u: [325, 700, 2700], e: [400, 1600, 2700] };
      const voz = (f, vog, ini, dur, g, desliza) => {
        const N = SOM.nota(S);
        const o = N.osc('sawtooth', f); o.frequency.setValueAtTime(f, ini);
        if (desliza) o.frequency.linearRampToValueAtTime(f * desliza, ini + dur);
        const vib = N.osc('sine', 4.6 + Math.random()); const vg = N.ganho(f * 0.006); vib.connect(vg); vg.connect(o.frequency);
        const o2 = N.osc('sawtooth', f * 1.006); o2.frequency.setValueAtTime(f * 1.006, ini); if (desliza) o2.frequency.linearRampToValueAtTime(f * desliza * 1.006, ini + dur);
        const env = N.ganho(0); env.gain.setValueAtTime(0, ini); env.gain.linearRampToValueAtTime(g, ini + Math.min(1.6, dur * 0.35)); env.gain.setValueAtTime(g, ini + dur * 0.7); env.gain.linearRampToValueAtTime(0, ini + dur + 1.2);
        const soma = N.ganho(0.5);
        for (const [k, fr] of VOG[vog].entries()) { const bp = N.filtro('bandpass', fr, 9 + k * 3); const bg = N.ganho([1, 0.55, 0.25][k]); o.connect(bp); o2.connect(bp); bp.connect(bg); bg.connect(soma); }
        soma.connect(env); env.connect(bus);
        for (const x of [o, o2, vib]) N.tocar(x, ini, ini + dur + 1.5);
      };
      /* sino FM grave */
      const sino = (f, ini, g) => {
        const N = SOM.nota(S);
        const c = N.osc('sine', f); const md = N.osc('sine', f * 1.4);
        const mi = N.ganho(0); mi.gain.setValueAtTime(f * 3.2, ini); mi.gain.exponentialRampToValueAtTime(f * 0.2, ini + 5);
        md.connect(mi); mi.connect(c.frequency);
        const e = N.ganho(0); e.gain.setValueAtTime(0.0001, ini); e.gain.exponentialRampToValueAtTime(g, ini + 0.02); e.gain.exponentialRampToValueAtTime(0.0001, ini + 8);
        c.connect(e); e.connect(bus); N.tocar(c, ini, ini + 8.2); N.tocar(md, ini, ini + 8.2);
      };
      /* coração: lub-dub de seno que cai */
      const batida = (ini, g) => {
        for (const [dt, gg] of [[0, g], [0.24, g * 0.6]]) {
          const N = SOM.nota(S);
          const o = N.osc('sine', 72); o.frequency.setValueAtTime(72, ini + dt); o.frequency.exponentialRampToValueAtTime(36, ini + dt + 0.22);
          const e = N.ganho(0); e.gain.setValueAtTime(0.0001, ini + dt); e.gain.exponentialRampToValueAtTime(gg, ini + dt + 0.01); e.gain.exponentialRampToValueAtTime(0.0001, ini + dt + 0.35);
          o.connect(e); e.connect(m.seco); N.tocar(o, ini + dt, ini + dt + 0.4);
        }
      };
      /* cordas em tremolo: aglomerado dissonante que cresce */
      const cordas = (ini, dur, g) => {
        const N = SOM.nota(S);
        const bp = N.filtro('bandpass', 1100, 0.8);
        const trem = N.ganho(0);
        const tl = N.osc('sine', 11); const tg = N.ganho(0.5); tl.connect(tg); tg.connect(trem.gain);
        const e = N.ganho(0); e.gain.setValueAtTime(0, ini); e.gain.linearRampToValueAtTime(g, ini + dur * 0.8); e.gain.linearRampToValueAtTime(0, ini + dur);
        for (const n of [62, 63, 64, 65, 69.5]) { const o = N.osc('sawtooth', nota(n) * (1 + (Math.random() - 0.5) * 0.004)); o.connect(bp); N.tocar(o, ini, ini + dur + 0.2); }
        bp.connect(trem); trem.connect(e); e.connect(bus); N.tocar(tl, ini, ini + dur + 0.2);
      };
      /* sussurros: ruído por um formante, em lugares diferentes */
      const sussurro = (ini) => {
        const N = SOM.nota(S);
        const s = N.buf(SOM.ruido(S, 'branco'));
        const bp = N.filtro('bandpass', 2200 + Math.random() * 1800, 4);
        const e = N.ganho(0); e.gain.setValueAtTime(0, ini); e.gain.linearRampToValueAtTime(0.12, ini + 0.25); e.gain.linearRampToValueAtTime(0, ini + 1.1);
        const p = N.pan(Math.random() * 2 - 1);
        s.connect(bp); bp.connect(e);
        if (p) { e.connect(p); p.connect(m.molhado); } else e.connect(m.molhado);
        N.tocar(s, ini, ini + 1.2, Math.random() * 2.5);
      };
      /* golpe: metal grave e ruído, no começo dos ciclos mais tensos */
      const golpe = (ini) => {
        const N = SOM.nota(S);
        const s = N.buf(SOM.ruido(S, 'branco'));
        const lp2 = N.filtro('lowpass', 3000); lp2.frequency.setValueAtTime(3000, ini); lp2.frequency.exponentialRampToValueAtTime(200, ini + 1.2);
        const e = N.ganho(0); e.gain.setValueAtTime(0.5, ini); e.gain.exponentialRampToValueAtTime(0.001, ini + 1.4);
        s.connect(lp2); lp2.connect(e); e.connect(bus); N.tocar(s, ini, ini + 1.5, Math.random() * 2);
        for (const n of [38, 45, 50.5]) { const o = N.osc('sawtooth', nota(n)); const g = N.ganho(0); g.gain.setValueAtTime(0.18, ini); g.gain.exponentialRampToValueAtTime(0.001, ini + 2.5); const f = N.filtro('lowpass', 1800); f.frequency.setValueAtTime(1800, ini); f.frequency.exponentialRampToValueAtTime(220, ini + 2); o.connect(f); f.connect(g); g.connect(bus); N.tocar(o, ini, ini + 2.6); }
      };
      /* o hino: "Tri-sá-gio", três cabeças em entradas defasadas, em trítono */
      const HINO = [
        { entra: 0, notas: [[50, 4, 'a'], [51, 2, 'o'], [50, 6, 'u', 0.985]], g: 0.16 },          /* a Que Come, grave */
        { entra: 2, notas: [[56, 4, 'a'], [55, 2, 'e'], [56, 6, 'o', 1.02]], g: 0.11, min: 0.25 }, /* a Que Vê, trítono */
        { entra: 4, notas: [[62, 3, 'e'], [63, 3, 'a'], [61, 6, 'u', 0.97]], g: 0.08, min: 0.45 }  /* a Que Canta, aguda */
      ];
      let prox = t0, ciclo = 0;
      const em = (t, f) => m.em(t, f);
      return {
        agendar(h) {
          while (prox < h + 0.5) {
            const i = m.intens, ini = prox;
            for (const cab of HINO) {
              if (i < (cab.min || 0)) continue;
              let t = ini + cab.entra * B;
              for (const [n, d, v, des] of cab.notas) { const tt = t, dd = d * B; em(tt, () => voz(nota(n), v, tt, dd, cab.g * (0.7 + i * 0.5), des)); t += d * B; }
            }
            em(ini, () => sino(nota(38), ini, 0.35));
            if (i >= 0.2) em(ini + 8 * B, () => sino(nota(32), ini + 8 * B, 0.28));
            if (i >= 0.6) em(ini + 12 * B, () => sino(nota(44), ini + 12 * B, 0.18));
            const bat = i < 0.15 ? 0 : i < 0.5 ? 2 : i < 0.8 ? 4 : 8;
            for (let k = 0; k < CICLO; k += CICLO / Math.max(1, bat)) if (bat) { const tk = ini + k * B, gk = 0.5 + i * 0.4; em(tk, () => batida(tk, gk)); }
            if (i >= 0.4) { const tc = ini + 4 * B, gc = 0.05 + (i - 0.4) * 0.14; em(tc, () => cordas(tc, 10 * B, gc)); }
            if (i >= 0.3) for (let k = 0; k < 2 + Math.floor(i * 5); k++) { const ts = ini + Math.random() * CICLO * B; em(ts, () => sussurro(ts)); }
            if (i >= 0.7 && ciclo % 2 === 0) em(ini, () => golpe(ini));
            prox += CICLO * B; ciclo++;
          }
        },
        parar(t) { camada.parar(t); }
      };
    }
  }
};

/* liga sozinho: depois de cada desenho da tela, o diretor (trilha_4.js) decide o que toca */
if (typeof UI !== 'undefined' && Array.isArray(UI.posRender)) UI.posRender.push(() => {
  try { if (TRILHA.diretor) TRILHA.diretor.aposRender(); } catch (e) { TRILHA._erro(e); /* som nunca derruba a tela */ }
});
if (typeof ACOES2 !== 'undefined') {
  ACOES2.som_alternar = () => { const m = TRILHA.alternarMudo(); UI.toast(m ? 'Música desligada.' : `Música ligada (volume ${TRILHA.volume}%).`); UI.render(); };
  /* o controle deslizante do menu (evento change; o input ao arrastar fica em trilha_4.js) */
  ACOES2.som_volume = (v, el) => { TRILHA.definirVolume(el && el.value !== undefined ? el.value : v); if (TRILHA.ui && TRILHA.ui.atualizar) TRILHA.ui.atualizar(); };
}
/* gesto e aba */
if (typeof document !== 'undefined' && document.addEventListener) {
  const gesto = () => { try { TRILHA.destravar(); } catch (e) { TRILHA._erro(e); } if (TRILHA.ctx && TRILHA.ctx.state === 'running') { document.removeEventListener('pointerdown', gesto, true); document.removeEventListener('keydown', gesto, true); } };
  document.addEventListener('pointerdown', gesto, true);
  document.addEventListener('keydown', gesto, true);
  document.addEventListener('visibilitychange', () => { try { if (!TRILHA.ctx) return; if (document.hidden) TRILHA._esconder(); else TRILHA._mostrar(); } catch (e) { TRILHA._erro(e); } });
}
