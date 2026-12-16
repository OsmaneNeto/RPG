/* Crônicas de Vaelmor — TRILHA, parte 3: o motor de composição e as receitas.
   Um Motor toca um contexto (explorar, cidade, taverna, conversa, corte, viagem, masmorra, descanso, luto,
   combate, combate_duro, pilares, vitoria, derrota, menu, epilogo, serafim) com a paleta de um reino.
   A música é planejada barra a barra, uma barra à frente do relógio, e cada nota só nasce quando falta
   pouco para tocar. A forma vem de seções (introdução, A, variação, B, respiro, pulso, construção,
   explosão...) sorteadas com a semente; os motivos mudam de seção em seção e voltam às vezes, variados.
   Nenhuma receita repete um laço curto: cada barra é composta de novo. */
'use strict';

(() => {
  const T = TRILHA, SOM = T.SOM;
  const segurar = (p, t) => { if (p.cancelAndHoldAtTime) { try { p.cancelAndHoldAtTime(t); return; } catch (e) { /* segue */ } } const v = p.value; p.cancelScheduledValues(t); p.setValueAtTime(v, t); };

  /* percussão: a letra do padrão vira um golpe (nome em SOM.GOLPES/bater, força relativa) */
  const KITS = {
    memoria: { D: ['dum', 1], T: ['tek', 0.8], t: ['tek', 0.45], k: ['ka', 0.5], B: ['bendir', 0.9], b: ['bendir_t', 0.5], J: ['riq', 0.5], C: ['palma', 0.7], S: ['sistro', 0.5] },
    tabla: { A: ['tabla_dha', 0.9], I: ['tabla_dhin', 0.85], n: ['tabla_na', 0.7], i: ['tabla_tin', 0.6], T: ['tabla_na', 0.8], t: ['tabla_te', 0.55], g: ['tabla_ge', 0.7], G: ['tabla_ghe', 0.85], k: ['tabla_ke', 0.55], M: ['manjira', 0.35], C: ['palma', 0.6] },
    ferro: { B: ['bombo', 1], s: ['caixa', 0.75], r: ['rufo', 0.45], T: ['taiko_m', 0.7], C: ['prato', 0.45], c: ['palma', 0.6] },
    jade: { G: ['tanggu', 1], b: ['bangu', 0.7], m: ['muyu', 0.5], O: ['bo', 0.45], C: ['palma', 0.5] },
    veu: { D: ['tympanon', 1], t: ['tympanon_t', 0.6], k: ['krotala', 0.5], Z: ['zil', 0.4], C: ['palma', 0.6] },
    bruma: { D: ['bodhran', 1], t: ['bodhran_t', 0.6], x: ['osso', 0.5], B: ['baque', 0.7], C: ['palma', 0.55] },
    limiar: { B: ['baque', 0.8], D: ['baque', 0.5], t: ['krotala', 0.25], x: ['krotala', 0.25], S: ['sistro', 0.2], k: ['krotala', 0.2], G: ['baque', 0.6], T: ['baque', 0.5], A: ['baque', 0.6] },
    epico: { T: ['taiko', 1], t: ['taiko_m', 0.75], r: ['rufo', 0.5], B: ['bombo', 0.8], X: ['taiko', 1.15], s: ['caixa', 0.6] }
  };
  /* padrões: [passos por batida, desenho] */
  const PADROES = {
    memoria: { festa: [[2, 'DT.TD.T.'], [2, 'DD.TD.T.'], [2, 'DT.DD.T.'], [4, 'D.kTk.T.D.kTk.Tk']], marcha: [[2, 'D..TD.T.'], [2, 'B..bB.b.']], guerra: [[4, 'D..TD.tTD..TDTkT'], [4, 'D.TkD.TkD.TkDTkT']], lento: [[2, 'D.......'], [2, 'B...b...']], enfeite: [[4, 'J.J.J.J.J.J.J.J.']], palmas: [[2, '..C...C.']] },
    tabla: { festa: [[2, 'AgntnkIn'], [2, 'AgntnkIn'], [4, 'A.g.n.t.n.k.I.n.']], marcha: [[2, 'A.n.I.n.'], [2, 'AgnkIg n'.replace(' ', '.')]], guerra: [[4, 'AIIAAIIAAiiTTIIA'], [4, 'AtkAtkAtAtkAtkAt']], lento: [[2, 'G.......'], [2, 'A...n...']], enfeite: [[1, 'M.M.']], palmas: [[2, '..C...C.']] },
    ferro: { festa: [[2, 'B.s.Bss.'], [2, 'B.sBB.s.']], marcha: [[2, 'B...s...'], [4, 'B.......s...s.r.']], guerra: [[4, 'B.s.B.ssB.s.BBrr'], [4, 'B..sB.s.B..sBrrr']], lento: [[2, 'B.......']], enfeite: [[4, 'r.r.r.r.r.r.rrrr']], palmas: [[2, '..c...c.']] },
    jade: { festa: [[2, 'G.b.Gbb.'], [2, 'G.bbG.b.']], marcha: [[2, 'G..bG.b.'], [2, 'm.m.m.m.']], guerra: [[4, 'G.b.G.bbG.b.GGbb'], [4, 'G..bG.b.GbbbG.bb']], lento: [[2, 'G.......']], enfeite: [[2, 'm.m.m.m.']], palmas: [[2, '..C...C.']] },
    veu: { festa: [[2, 'D.kDtDk'], [2, 'D.tD.t.']], marcha: [[2, 'D..tD.t.']], guerra: [[4, 'D.t.D.ttD.t.DDtt'], [4, 'D.kkD.k.D.kkDtkt']], lento: [[2, 'D.......']], enfeite: [[2, 'k.k.k.k.']], palmas: [[2, '..C...C.']] },
    bruma: { festa: [[2, 'D.tDt.'], [2, 'D.tD.t']], marcha: [[2, 'D...t...']], guerra: [[4, 'D.t.D.ttD.t.DBtt'], [4, 'D..tD.t.D..tDttt']], lento: [[2, 'D.......']], enfeite: [[2, 'x.x.x.x.']], palmas: [[2, '..C..C']] },
    limiar: { festa: [[2, 'B.......']], marcha: [[2, 'B.......']], guerra: [[2, 'B...x...']], lento: [[1, 'B...']], enfeite: [[2, 'x.......']], palmas: [[2, '........']] },
    epico: { pesado: [[4, 'T...t.t.T...t.tt'], [4, 'T..tT..tT.t.T.tt']], construir: [[4, 'T.t.T.t.TtTtTtTt']], rufo: [[4, 'rrrrrrrrrrrrrrrr']], explosao: [[4, 'X.ttT.ttT.ttTttt'], [4, 'X..tT.ttX..tTttt']], respiro: [[2, 'T.......']] }
  };
  /* equalização e lugar no estéreo de cada canal */
  const CANAIS = {
    oud: [-0.2, ['peaking', 240, 1, 3]], alaude: [-0.22, ['peaking', 300, 1, 2]], lira: [0.25, ['highshelf', 3000, 0.7, 2]], harpa: [0.3, null],
    citara: [-0.15, ['peaking', 2600, 1, 2]], tanpura: [0.05, ['lowpass', 5000, 0.7]], guzheng: [-0.18, ['highshelf', 3200, 0.7, 2]], pizz: [0, ['lowpass', 3000, 0.7]],
    cordas: [0, ['lowpass', 4200, 0.6]], ostinato: [-0.05, ['lowpass', 3800, 0.6]], perc: [0.05, null], metal: [0.15, null], coro: [0, null], ambiente: [0, null], bordao: [0, null]
  };
  /* o tema de Vaelmor (original): volta no menu, no epílogo e de longe nas viagens */
  const TEMA = [
    [{ g: 0, d: 1 }, { g: 4, d: 1.5 }, { g: 3, d: 0.5 }, { g: 2, d: 1 }, { g: 3, d: 0.5 }, { g: 1, d: 0.5 }, { g: 0, d: 3 }],
    [{ g: 2, d: 1 }, { g: 4, d: 1 }, { g: 7, d: 1.5 }, { g: 6, d: 0.5 }, { g: 5, d: 1 }, { g: 4, d: 1 }, { g: 3, d: 0.5 }, { g: 2, d: 0.5 }, { g: 1, d: 1 }, { g: 0, d: 4 }]
  ];
  T.TEMA = TEMA;

  class Motor {
    constructor(S, nome, opc = {}) {
      this.S = S; this.ctx = S.ctx; this.nome = this.tema = nome; this.chave = opc.chave || nome; this.opc = opc;
      this.rec = T.RECEITAS[nome] || T.RECEITAS.explorar;
      this.semente = opc.semente !== undefined ? (opc.semente >>> 0) : ((Math.random() * 4294967296) >>> 0);
      this.R = SOM.rng(this.semente);
      this.reg = opc.reg || null; this.pal = SOM.paleta(opc.pal || 'bruma', this.reg);
      this.var = Object.assign({}, opc.var || {}); this.intens = opc.intens !== undefined ? +opc.intens : 0.3;
      this.ev = []; this.sujo = false; this.canais = {}; this.camadas = []; this.bancos = []; this._vibs = []; this.notas = new Set();
      const ctx = this.ctx, t = ctx.currentTime;
      this.nivel = (this.rec.ganho || 0.7) * (opc.ganho !== undefined ? opc.ganho : 1);
      this.bus = ctx.createGain(); this.seco = ctx.createGain(); this.molhado = ctx.createGain();
      this.seco.connect(S.seco); this.molhado.connect(S.molhado); S.vivos += 3;
      this.envio = S.saida(this.bus, this.rec.molhado !== undefined ? this.rec.molhado : 0.5, this.rec.sala || 0);
      this._fades = [this.bus.gain, this.seco.gain, this.molhado.gain];
      const ent = Math.max(0.05, opc.entrada !== undefined ? opc.entrada : 2.5);
      for (const p of this._fades) { p.setValueAtTime(0, t); p.linearRampToValueAtTime(this.nivel, t + ent); }
      this.fixa = SOM.camada(S);
      this.t0 = t + 0.1; this.tb = this.t0; this.barra = 0; this.nsec = 0; this.sec = null;
      this.tempo(70); this.bpb = 4; this.ton = this.pal.tonica; this.escala(this.pal.base); this.motivos = [];
      if (this.rec.tema) this.temaObj = this.rec.tema(S, this);
      else this.rec.iniciar(this);
      S.motores.add(this);
    }
    /* ---------- relógio ---------- */
    em(t, f) { this.ev.push({ t, f }); this.sujo = true; }
    agendar(h) {
      if (this.morto) return;
      const ate = this.parando ? Math.min(h, this.ateFim) : h;
      if (this.temaObj) this.temaObj.agendar(ate);
      else if (!this.fimPlano) { let g = 0; while (this.tb < ate + 0.02 && g++ < 8 && !this.fimPlano) this._barra(); }
      if (this.sujo) { this.ev.sort((a, b) => a.t - b.t); this.sujo = false; }
      let i = 0; while (i < this.ev.length && this.ev[i].t < ate) i++;
      if (i) {
        const lote = this.ev.splice(0, i);
        this.S._dono = this;
        try { for (const e of lote) { try { e.f(e.t); } catch (er) { T._erro(er); } } } finally { this.S._dono = null; }
      }
      const agora = this.ctx.currentTime;
      if (this.parando && agora >= this.ateFim) this._morrer();
      else if (this.duracao && !this.avisou && agora >= this.t0 + this.duracao) { this.avisou = true; if (this.aoFim) { try { this.aoFim(this); } catch (e) { T._erro(e); } } }
    }
    _barra() {
      if (!this.sec || this.barra >= this.sec.ini + this.sec.barras) {
        const s = this.rec.secao(this, this.sec) || { tipo: 'A', barras: 4 };
        s.ini = this.barra; s.n = this.nsec++; s.barras = Math.max(1, s.barras || 4); this.sec = s;
        if (this.rec.aoSecao) this.rec.aoSecao(this, s, this.tb);
      }
      const k = this.barra - this.sec.ini;
      try { this.rec.barra(this, this.tb, k, this.sec); } catch (e) { T._erro(e); }
      this.tb += this.bpb * this.spb; this.barra++;
      if (this.duracao && this.tb >= this.t0 + this.duracao) this.fimPlano = true;
    }
    parar(fade = 3) {
      if (this.parando || this.morto) return;
      this.parando = true;
      const t = this.ctx.currentTime; this.ateFim = t + Math.max(0.05, fade);
      for (const p of this._fades) { segurar(p, t); p.linearRampToValueAtTime(0, this.ateFim); }
    }
    _morrer() {
      if (this.morto) return; this.morto = true; this.ev.length = 0;
      this.S.motores.delete(this);
      const t = this.ctx.currentTime;
      if (this.temaObj && this.temaObj.parar) this.temaObj.parar(t);
      /* notas longas (acordes de cordas, sinos) que ainda soariam em silêncio: corta já */
      for (const n of Array.from(this.notas)) n.cortar(t + 0.05);
      this.notas.clear();
      for (const c of this.camadas) { try { c.parar(t); } catch (e) { /* nada */ } }
      for (const b of this.bancos) { try { b.parar(t); } catch (e) { /* nada */ } }
      this.fixa.parar(t);
      const nos = [this.bus, this.seco, this.molhado].concat(this.envio);
      this.S.tarefa(t + 0.3, () => { for (const n of nos) { try { n.disconnect(); } catch (e) { /* nada */ } } this.S.vivos -= nos.length; });
    }
    ajustar(opc = {}) {
      if (opc.var) Object.assign(this.var, opc.var);
      if (opc.intens !== undefined) this.intens = +opc.intens;
      if (this.rec.ajustar) this.rec.ajustar(this, opc);
    }
    /* ---------- teoria ---------- */
    tempo(bpm) { this.bpm = SOM.lim(SOM.fin(bpm, 70), 30, 200); this.spb = 60 / this.bpm; }
    escala(nome) { this.escNome = nome; this.esc = SOM.ESCALAS[nome] || SOM.ESCALAS.eolio; this.tam = this.esc.length; this.fortes = SOM.FORTES[nome] || { 0: 3, [this.quinta()]: 1.6, 2: 1 }; }
    quinta() { return SOM.idxSemitom(this.esc, 7); }
    nota(g, oit = 0) { const d = this.pal.desafina || 0; return SOM.grau(this.esc, this.ton + 12 * oit, Math.round(g)) + (d ? (this.R() - 0.5) * d : 0); }
    triade(r, oit = 0) { return [this.nota(r, oit), this.nota(r + 2, oit), this.nota(r + 4, oit)]; }
    novosMotivos(carater, n = 3, o = {}) {
      const novos = [], resto = Object.assign({}, o), bat = resto.batidas; delete resto.batidas;
      for (let i = 0; i < n; i++) { const mo = SOM.motivo(this.R, Object.assign({ carater, ambito: [-2, Math.min(9, this.tam + 2)], pausas: 0.25 }, resto, { batidas: this.R.pick(Array.isArray(bat) ? bat : [bat || 2, 4, 4]) })); if (mo.length) novos.push(mo); }
      this.motivos = novos.concat(this.motivos.slice(0, this.R.int(0, 2)));
    }
    hum(a = 0.12) { return 1 - a / 2 + this.R() * a; }
    /* ---------- canais, LFOs, coro, bordão, ambiência (camadas fixas do motor) ---------- */
    canal(nome) {
      if (this.canais[nome]) return this.canais[nome];
      const C = this.fixa, def = CANAIS[nome] || CANAIS[SOM.SOPROS[nome] ? 'perc' : 'cordas'] || [0, null];
      const g = C.ganho(1); let s = g;
      if (def[1]) { const [tipo, f, q, gn] = def[1]; const fl = C.filtro(tipo, f, q); if (gn !== undefined) fl.gain.value = gn; s.connect(fl); s = fl; }
      const pan = SOM.SOPROS[nome] ? 0.1 : def[0];
      if (pan) { const p = C.pan(pan); if (p) { s.connect(p); s = p; } }
      s.connect(this.bus);
      return (this.canais[nome] = g);
    }
    vib(i = 0) {
      if (this._vibs[i]) return this._vibs[i];
      const l = this.fixa.osc('sine', [5.1, 5.7, 4.6][i % 3] + this.R() * 0.3), g = this.fixa.ganho([9, 11, 7][i % 3]);
      l.connect(g); this.fixa.tocar(l, this.ctx.currentTime); return (this._vibs[i] = g);
    }
    coro(lado = 0) {
      if (!this._coro) { const d = this.canal('coro'); this._coro = [SOM.bancoCoro(this.S, d, -0.45, this.var.grave), SOM.bancoCoro(this.S, d, 0.45, this.var.grave)]; this.bancos.push(...this._coro); }
      return this._coro[lado % 2];
    }
    vogal(v, t, tau) { if (this._coro) for (const b of this._coro) b.vogal(v, t, tau); }
    drone(tipo, v, raiz = 0) {
      this.droneT = tipo; this.droneV = v; this.droneRaiz = raiz;
      if (tipo === 'tanpura') { this.tanpuraT = this.t0 + 0.2; return; }
      const m = this.nota(raiz, tipo === 'catedral' ? -2 : -1);
      const b = SOM.bordao(this.S, this.canal('bordao'), m, tipo, v);
      this.bordaoAtual = b; this.camadas.push(b);
    }
    droneMudar(raiz, t) { this.droneRaiz = raiz; if (this.bordaoAtual) this.bordaoAtual.mudar(this.nota(raiz, this.droneT === 'catedral' ? -2 : -1), t, 1.5); }
    droneNivel(v, t) { this.droneV = v; if (this.bordaoAtual) this.bordaoAtual.nivel(v, t); }
    /* a tanpura: quatro cordas dedilhadas em ciclo, sem ligar para o andamento */
    _tanpura(ate) {
      if (this.droneT !== 'tanpura' || !this.droneV) return;
      while (this.tanpuraT < ate) {
        const t = this.tanpuraT, r = this.droneRaiz || 0, q = this.quinta();
        const ns = [this.nota(r + q - this.tam, 0), this.nota(r, 1), this.nota(r, 1), this.nota(r, 0)];
        ns.forEach((m, i) => this.dedilhar('tanpura', t + i * 1.12 + this.R() * 0.04, m, this.droneV * (i === 3 ? 0.9 : 0.65)));
        this.tanpuraT += 4 * 1.12 + 0.35;
      }
    }
    amb(tipo, v) { const a = SOM.ambiente(this.S, this.canal('ambiente'), tipo, v); this.ambTipo = tipo; this.ambObj = a; this.camadas.push(a); return a; }
    /* ---------- instrumentos (cada um agenda a nota para a hora certa) ---------- */
    dedilhar(inst, t, m, v, o) { const S = this.S, d = this.canal(inst); this.em(t, () => SOM.dedilhar(S, d, inst, t, m, v, o || {})); }
    soprar(inst, notas, o) { if (!notas || !notas.length) return; const S = this.S, d = this.canal(inst); this.em(notas[0].t - 0.03, () => SOM.soprar(S, d, inst, notas, o || {})); }
    cordas(t, notas, dur, v, o = {}) { const S = this.S, d = this.canal('cordas'), vb = this.vib(0); this.em(t, () => SOM.cordas(S, d, t, notas, dur, v, Object.assign({ vib: vb }, o))); }
    arco(t, m, v, o) { const S = this.S, d = this.canal('ostinato'); this.em(t, () => SOM.arcoCurto(S, d, t, m, v, o || {})); }
    tremolo(t, notas, dur, v, o) { const S = this.S, d = this.canal('cordas'); this.em(t, () => SOM.tremolo(S, d, t, notas, dur, v, o || {})); }
    cantar(t, m, dur, v, o = {}) { const S = this.S, b = this.coro(o.lado || 0), vb = this.vib(1); this.em(t, () => SOM.cantar(S, b, t, m, dur, v, Object.assign({ vib: vb }, o))); }
    bater(nome, t, v, o) { const S = this.S, d = this.canal('perc'), tt = t + (this.R() - 0.5) * 0.01; this.em(tt, () => SOM.bater(S, d, nome, tt, v, o || {})); }
    metal(nome, t, m, v, o = {}) {
      const S = this.S, d = this.canal('metal');
      if (nome === 'gongo') this.em(t, () => SOM.gongo(S, d, t, m, v, o));
      else if (nome === 'sino') this.em(t, () => SOM.sino(S, d, t, m, v, o));
      else this.em(t, () => SOM.bater(S, d, nome, t, v, o));
    }
    evento(t, f) { this.em(t, () => f(this.S, t)); }
    ehSopro(inst) { return !!SOM.SOPROS[inst]; }
    /* ---------- frases ---------- */
    /* toca uma frase (graus em batidas) num instrumento, com a ornamentação do reino */
    tocarFrase(inst, frase, t, o = {}) {
      if (!frase || !frase.length) return;
      const R = this.R, orn = o.orn || this.pal.orn, oit = o.oit || 0, tr = o.transp || 0, v = o.v !== undefined ? o.v : 0.4, spb = this.spb;
      if (this.ehSopro(inst)) {
        const notas = frase.map((n, i) => {
          const m = this.nota(n.g + tr, oit), tn = t + n.b * spb + (o.rubato ? (R() - 0.5) * o.rubato * spb : 0), d = n.d * spb * (o.sep || 0.97);
          const x = { t: tn, d, m, v: v * this.hum(0.15) * (n.d >= 2 ? 1.08 : 1) };
          const longa = n.d >= 1, cima = this.nota(n.g + tr + 1, oit), baixo = this.nota(n.g + tr - 1, oit);
          if (orn === 'maqam') { if (longa && R.chance(0.35)) x.orn = [[0, cima, 0.06]]; else if (n.d >= 1.5 && R.chance(0.18)) x.orn = [0.12, 0.27, 0.42].map(dt => [dt, cima, 0.07]); if (i && R.chance(0.3)) x.liga = true; }
          else if (orn === 'raga') { if (i && Math.abs(n.g - frase[i - 1].g) <= 2 && R.chance(0.5)) x.liga = true; if (longa && R.chance(0.3)) x.vib = 2.2; if (R.chance(0.2)) x.orn = [[0, cima, 0.05]]; }
          else if (orn === 'jade') { if (longa && R.chance(0.35)) x.orn = [[0, m - 2, 0.09]]; if (n.d >= 1.5) x.vib = 1.6; }
          else if (orn === 'grego' || orn === 'medieval') { if (longa && R.chance(0.2)) x.orn = [[0.08, cima, 0.06]]; }
          else if (orn === 'romano') { /* limpo */ }
          if (o.lamento && longa && R.chance(0.35)) x.orn = (x.orn || []).concat([[n.d * spb * 0.7, baixo, 0.2]]);
          return x;
        });
        this.soprar(inst, notas, { pan: o.pan, bordao: this.pal.orn === 'grego' || inst === 'aulo' || inst === 'tibia' ? this.nota(0, oit - 1) : undefined, cresce: o.cresce, solta: o.solta });
      } else {
        for (const n of frase) {
          const m = this.nota(n.g + tr, oit), tn = t + n.b * spb, dd = n.d * spb;
          const op = { pan: o.pan, dur: o.abafa ? dd * 1.1 : undefined };
          let mm = m;
          if (inst === 'guzheng' && n.d >= 1 && R.chance(0.35)) { mm = m - 2; op.dobra = [[0.1, 0], [0.24, 2]]; }
          else if (inst === 'citara' && n.d >= 1 && R.chance(0.3)) { mm = this.nota(n.g + tr - 1, oit); op.dobra = [[0.12, 0], [0.3, m - mm]]; }
          if ((inst === 'guzheng' || inst === 'citara') && n.d >= 1.5) op.vib = [5, inst === 'guzheng' ? 0.25 : 0.18];
          this.dedilhar(inst, tn, mm, v * this.hum(0.18), op);
          /* tremolo de palheta (oud, alaúde) nas notas longas */
          if ((inst === 'oud' || inst === 'alaude' || inst === 'lira') && n.d >= 2 && R.chance(0.22)) for (let k = 1; k < Math.min(10, n.d * 4); k++) this.dedilhar(inst, tn + k * 0.085, m, v * 0.45 * this.hum(0.2), op);
        }
      }
    }
    frase(inst, t, batidas, o = {}) {
      if (!this.motivos.length) this.novosMotivos('medio', 3);
      const f = SOM.frase(this.R, this.motivos, { batidas, fortes: this.fortes, tam: this.tam, respira: o.respira, forma: o.forma });
      this.tocarFrase(inst, f, t, o);
      return f;
    }
    /* poucas notas, de leve (o resto de uma frase lembrada) */
    fragmento(inst, t, v, o = {}) {
      if (!this.motivos.length) this.novosMotivos('lento', 2);
      const M = this.R.pick(this.motivos).slice(0, this.R.int(2, 3));
      let b = 0; const f = M.map(n => { const x = { b, g: n.g, d: Math.max(1, n.d) }; b += x.d; return x; });
      this.tocarFrase(inst, f, t, Object.assign({ v, oit: o.oit !== undefined ? o.oit : 0 }, o));
    }
    tocarTema(inst, t, k, o = {}) {
      let b = 0; const f = TEMA[k % TEMA.length].map(n => { const x = { b, g: n.g, d: n.d * (o.alarga || 1) }; b += x.d; return x; });
      this.tocarFrase(inst, f, t, o);
      return b;
    }
    /* arpejo de um acorde do modo pelo compasso (harpa, lira, cítara de tábua, oud) */
    arpejo(inst, t, raiz, nb, v, o = {}) {
      const R = this.R, oit = o.oit !== undefined ? o.oit : 0, des = o.desenho || R.pick([[0, 2, 4, 7], [0, 4, 7, 9], [0, 2, 4, 2], [0, 4, 2, 7, 4], [-3, 0, 2, 4]]);
      const passo = o.passo || (nb >= 4 ? R.pick([0.5, 1, 1]) : 0.5);
      let k = 0;
      for (let b = 0; b < nb - 0.01; b += passo) { if (o.esparso && R.chance(o.esparso)) { k++; continue; } this.dedilhar(inst, t + b * this.spb, this.nota(raiz + des[k % des.length], oit), v * (b === 0 ? 1.1 : 0.85) * this.hum(), { pan: o.pan }); k++; }
    }
    /* ostinato dedilhado (caminhada, festa): raiz, quinta, oitava com variações */
    ostinatoDedilhado(inst, t, raiz, v, o = {}) {
      const R = this.R, q = this.quinta(), t8 = this.tam, des = o.desenho || this._ost || (this._ost = R.pick([[0, q, t8, q], [0, q, 0, t8], [0, t8, q, t8], [0, 0, q, t8, q, 0, t8, q]]));
      const sub = o.sub || 2, n = Math.round(this.bpb * sub), oit = o.oit !== undefined ? o.oit : 0;
      for (let i = 0; i < n; i++) { if (o.esparso && i % 2 && R.chance(o.esparso)) continue; this.dedilhar(inst, t + i * this.spb / sub, this.nota(raiz + des[i % des.length], oit), v * (i % sub === 0 ? 1 : 0.72) * this.hum(), {}); }
    }
    /* ostinato de cordas graves (arco curto) */
    ostinatoArco(t, raiz, v, o = {}) {
      const R = this.R, sub = o.sub || 2, n = Math.round(this.bpb * sub), oit = o.oit !== undefined ? o.oit : -1;
      const des = o.desenho || this._ostA || (this._ostA = R.pick([[0, 0, 0, 0, 0, 0, 1, 0], [0, 0, this.tam, 0, 0, 0, -1, 0], [0, 0, 0, 1, 0, 0, -1, 0], [0, this.tam, 0, 0, this.tam, 0, 1, 0]]));
      for (let i = 0; i < n; i++) this.arco(t + i * this.spb / sub, this.nota(raiz + des[i % des.length], oit), v * (i % (sub * 2) === 0 ? 1 : 0.7) * this.hum(), { d: this.spb / sub * 0.8 });
      if (o.dobra) for (let i = 0; i < n; i += 2) this.arco(t + i * this.spb / sub, this.nota(raiz + des[i % des.length], oit - 1), v * 0.6, { d: this.spb / sub * 0.9 });
    }
    /* acorde de cordas sustentado e acorde de coro */
    pad(t, raiz, nb, v, o = {}) { const oit = o.oit !== undefined ? o.oit : -1, n = this.triade(raiz, oit); if (o.baixo) n.unshift(this.nota(raiz, oit - 1)); this.cordas(t, n, nb * this.spb, v, o); }
    coroAcorde(t, raiz, nb, v, vog, o = {}) {
      const oit = o.oit !== undefined ? o.oit : 0, n = o.notas || this.triade(raiz, oit), dur = nb * this.spb;
      if (vog) this.vogal(vog, t, 0.3);
      n.forEach((m, i) => this.cantar(t + i * 0.04, m, dur, v * this.hum(0.1), { lado: i, a: o.a, r: o.r }));
      if (o.oitava) this.cantar(t, n[0] - 12, dur, v * 0.8, { lado: 1, a: o.a, r: o.r });
    }
    /* uma barra de percussão de um padrão do kit (com 'v' e uma variação de vez em quando) */
    perc(kit, nome, t, v, o = {}) {
      const lista = (PADROES[kit] || PADROES.bruma)[nome] || PADROES.bruma.marcha, mapa = KITS[kit] || KITS.bruma;
      const esc = o.padrao || (this._perc && this._perc[kit + nome]) || (this._perc = this._perc || {}, this._perc[kit + nome] = this.R.pick(lista));
      const [sub, des] = esc, n = Math.round(this.bpb * sub), dt = this.spb / sub, fp = SOM.mtof(this.ton + 12);
      for (let i = 0; i < n; i++) {
        const c = des[i % des.length]; if (c === '.' || c === ' ') { if (o.enche && this.R.chance(o.enche)) this.bater(mapa[Object.keys(mapa)[1]][0], t + i * dt, v * 0.4); continue; }
        const g = mapa[c]; if (!g) continue;
        const cresc = o.cresce ? 0.45 + 0.55 * (i / n) : 1;
        this.bater(g[0], t + i * dt, v * g[1] * cresc * this.hum(), { fp });
      }
    }
    novoPadrao(kit, nome) { if (this._perc) delete this._perc[kit + nome]; }
    /* toques do reino na virada de seção */
    gesto(t, forte = 0.5) {
      const p = this.pal, R = this.R;
      if (p.orn === 'jade' && R.chance(0.5)) { const base = R.int(-2, 2); for (let i = 0; i < 6; i++) this.dedilhar('guzheng', t + i * 0.055, this.nota(base + i, 1), 0.18 * forte); }
      else if (p.orn === 'maqam' && R.chance(0.5)) this.metal('sistro', t + R.entre(0, 0.5) * this.spb, 0, 0.22 * forte);
      else if (p.orn === 'raga' && R.chance(0.4)) this.metal('manjira', t, 0, 0.16 * forte);
      else if (p.orn === 'grego' && R.chance(0.45)) this.arpejo('lira', t, 0, 2, 0.18 * forte, { passo: 0.25, oit: 1 });
      else if (p.orn === 'romano' && R.chance(0.25) && p.metalSopro) this.chamadaMetal(t, 0.24 * forte);
      else if (p.orn === 'medieval' && R.chance(0.35)) this.metal('sino', t + R.entre(0, 2) * this.spb, this.nota(0, 1), 0.1 * forte, { razao: 2, dec: 8 });
    }
    /* chamada de buccina: só notas da série harmônica (2, 3, 4, 6, 8 sobre a tônica grave) */
    chamadaMetal(t, v) {
      const R = this.R, base = this.ton - 12, ser = [12, 19, 24, 31, 36], n = R.int(3, 5), notas = [];
      let tt = t;
      for (let i = 0; i < n; i++) { const d = i === n - 1 ? R.pick([1.5, 2]) : R.pick([0.5, 0.5, 1, 0.25]); notas.push({ t: tt, d: d * this.spb * 0.92, m: base + R.pick(i === n - 1 ? [24, 31] : ser), v: v * this.hum() }); tt += d * this.spb; }
      this.soprar('buccina', notas, {});
    }
    /* pequenos acontecimentos da ambiência (pássaros, estalos, gotas) */
    ambEventos(t, dur, k = 1) {
      const R = this.R, S = this.S, d = this.canal('ambiente'), a = this.ambTipo;
      if (a === 'floresta' && R.chance(0.5 * k)) for (let i = R.int(1, 3); i > 0; i--) { const tt = t + R() * dur; this.em(tt, () => SOM.pio(S, d, tt, 0.035)); }
      if ((a === 'fogo' || a === 'cinza') && R.chance(0.9 * k)) for (let i = R.int(2, 6); i > 0; i--) { const tt = t + R() * dur; this.em(tt, () => SOM.estalo(S, d, tt, a === 'fogo' ? 0.16 : 0.07)); }
      if (a === 'caverna' && R.chance(0.8 * k)) for (let i = R.int(1, 3); i > 0; i--) { const tt = t + R() * dur; this.bater('gota', tt, 0.12 * R.entre(0.5, 1)); }
      if (a === 'vazio' && R.chance(0.3 * k)) { const tt = t + R() * dur * 0.5; this.em(tt, () => SOM.inchaco(S, d, tt, 0.06, R.entre(1.5, 3), R.entre(500, 1500))); }
    }
  }
  T.Motor = Motor;
  T.criarMotor = (S, nome, opc) => new Motor(S, nome, opc);
  T.PADROES = PADROES; T.KITS = KITS;

  /* ======================================================================
     As receitas. Cada uma: ganho, molhado, sala, iniciar(m), secao(m, anterior), barra(m, t, k, secao).
     ====================================================================== */
  const R_ = T.RECEITAS = {};
  const entre = (m, par, f = 1) => m.R.entre(par[0], par[1]) * f;
  const sopro = m => m.pal.sopro, dedo = m => m.pal.dedilhado, dedo2 = m => m.pal.dedilhado2;
  const prox = (m, tab, ant) => m.R.peso(tab[ant && ant.tipo] || tab._ || { A: 1 });

  /* ---------- explorar: a região, com a cor do reino; à noite vira cantiga de flauta ---------- */
  R_.explorar = {
    ganho: 0.8, molhado: 0.55,
    iniciar(m) {
      const p = m.pal, R = m.R, noite = m.var.noite;
      m.tempo(entre(m, p.tempos.lento, (noite ? 0.88 : 1) * (m.var.alto ? 0.92 : 1) * (p.lento || 1)));
      m.bpb = R.chance(0.25) ? 3 : 4;
      m.escala(noite ? p.lamento : R.chance(0.7) ? p.base : p.claro);
      m.amb(m.var.alto ? 'neve' : p.ambiente, noite ? 0.7 : 0.95);
      m.drone(p.drone, noite ? 0.28 : 0.36);
      m.lider = noite ? p.soproL : R.pick([p.sopro, p.dedilhado]);
      m.segundo = m.lider === p.dedilhado ? p.sopro : p.dedilhado;
      m.novosMotivos(noite ? 'lento' : R.pick(['lento', 'medio', 'livre']), 3);
    },
    secao(m, ant) {
      const R = m.R, noite = m.var.noite;
      if (!ant) return { tipo: 'intro', barras: R.int(1, 2) };
      let tipo = prox(m, { intro: { A: 1 }, A: { A2: 0.4, B: 0.35, respiro: 0.25 }, A2: { B: 0.45, respiro: 0.35, pulso: noite ? 0 : 0.2 }, B: { A: 0.5, respiro: 0.3, pulso: noite ? 0 : 0.2 }, respiro: { A: 0.45, B: 0.3, novo: 0.25 }, pulso: { A2: 0.5, respiro: 0.5 } }, ant);
      if (tipo === 'novo') { m.novosMotivos(R.pick(['lento', 'medio', 'livre']), 2); if (R.chance(0.4)) [m.lider, m.segundo] = [m.segundo, m.lider]; tipo = 'A'; }
      return { tipo, barras: tipo === 'respiro' ? R.int(2, 3) : 4, raiz: tipo === 'B' ? +R.pick([0, 3, m.quinta(), 5]) : 0 };
    },
    aoSecao(m, s, t) { m.droneMudar(s.raiz || 0, t); if (s.tipo !== 'respiro') m.gesto(t, 0.8); },
    barra(m, t, k, s) {
      const R = m.R, p = m.pal, nb = m.bpb, noite = m.var.noite, dur = nb * m.spb, vL = noite ? 0.3 : 0.4, esp = p.esparso || 1;
      m._tanpura(t + dur);
      m.ambEventos(t, dur);
      if (s.tipo === 'intro') { if (k === 0 && R.chance(0.6)) m.metal(p.metal === 'gongo' ? 'gongo' : 'sino', t + R.entre(0, 1), m.nota(0, p.metal === 'gongo' ? 0 : 1), 0.12, { razao: 2, dec: 7 }); return; }
      const oitL = m.ehSopro(m.lider) ? 1 : 0, oitS = m.ehSopro(m.segundo) ? 1 : 0;
      if (s.tipo === 'A' || s.tipo === 'A2') {
        if (k === 0 && R.chance(esp + 0.2)) m.frase(m.lider, t, nb * 2 - (noite ? 1.5 : 0.5), { v: vL, oit: oitL, rubato: noite ? 0.15 : 0.05 });
        if (k === 2) { const quem = s.tipo === 'A2' && R.chance(0.6) ? m.segundo : m.lider; if (R.chance(esp)) m.frase(quem, t, nb * 2 - 1, { v: vL * 0.9, oit: quem === m.lider ? oitL : oitS }); }
        if (!noite && !m.ehSopro(dedo2(m)) && R.chance(0.25)) m.arpejo(dedo2(m), t, s.raiz || 0, nb, 0.14, { oit: 0, esparso: 0.4 });
      } else if (s.tipo === 'B') {
        if (k === 0) { m.frase(m.segundo, t, nb * 2 - 1, { v: vL * 0.95, oit: oitS }); if (!noite) m.pad(t, s.raiz || 0, nb * 4, 0.07, { a: 2.5, r: 2, corte: 900 }); }
        if (k === 2 && R.chance(esp)) m.frase(m.lider, t, nb * 2, { v: vL, oit: oitL });
      } else if (s.tipo === 'pulso') {
        m.ostinatoDedilhado(dedo(m), t, s.raiz || 0, 0.2, { esparso: 0.3 });
        m.perc(p.kit, 'marcha', t, 0.22);
        if (k === 1) m.frase(m.lider, t, nb * 2, { v: vL, oit: oitL });
      } else if (s.tipo === 'respiro') {
        if (k === 0 && R.chance(0.45)) m.metal(p.metal === 'gongo' ? 'gongo' : 'sino', t + R.entre(0, dur * 0.5), m.nota(R.pick([0, m.quinta()]), p.metal === 'gongo' ? 0 : 1), 0.1, { razao: 2, dec: 8 });
        if (R.chance(0.35)) m.fragmento(m.segundo, t + R.entre(0, dur * 0.4), 0.2, { oit: oitS });
      }
      if (m.var.sagrado && k === 0) m.coroAcorde(t, s.raiz || 0, nb * s.barras, 0.07, 'u', { a: 2.5, r: 2.5 });
      /* no alto (torre, pico, ameia): um chamado de longe, de vez em quando */
      if (m.var.alto && R.chance(0.12)) { if (p.metalSopro === 'buccina') m.chamadaMetal(t + R.entre(0, dur * 0.5), 0.1); else m.fragmento(p.sopro, t + R.entre(0, dur * 0.5), 0.14, { oit: 1 }); }
    }
  };

  /* ---------- abismo: o fundo do mundo; quase sem nota, só pressão, vozes e inchaços ---------- */
  R_.abismo = {
    ganho: 0.78, molhado: 0.85,
    iniciar(m) {
      const p = m.pal;
      m.tempo(44); m.bpb = 4; m.escala(p.id === 'limiar' ? 'octatonica' : 'locrio');
      m.drone('catedral', 0.46); m.amb('vazio', 0.95); m.novosMotivos('lento', 2, { ambito: [-4, 2] });
    },
    secao(m, ant) { const R = m.R; const tipo = !ant ? 'fundo' : prox(m, { fundo: { voz: 0.45, fundo: 0.3, eco: 0.25 }, voz: { fundo: 0.6, eco: 0.4 }, eco: { fundo: 0.7, voz: 0.3 } }, ant); return { tipo, barras: R.int(3, 5) }; },
    aoSecao(m, s, t) { m.droneMudar(s.tipo === 'voz' ? 1 : 0, t); },
    barra(m, t, k, s) {
      const R = m.R, dur = m.bpb * m.spb, d = m.canal('ambiente');
      m.ambEventos(t, dur, 1.6);
      if (R.chance(0.35)) { const tt = t + R() * dur * 0.5; m.evento(tt, (S, x) => SOM.inchaco(S, d, x, 0.07, R.entre(2, 4), R.entre(300, 900))); }
      if (R.chance(0.3)) { const tt = t + R() * dur; m.evento(tt, (S, x) => SOM.sussurro(S, m.molhado, x, 0.06, 1.6)); }
      if (R.chance(0.2)) m.metal('sino', t + R.int(0, 3) * m.spb, m.nota(0, -1), 0.12, { razao: 1.4, dec: 9 });
      if (R.chance(0.25)) m.bater('baque', t + R.int(0, 3) * m.spb, 0.3);
      if (s.tipo === 'voz' && k === 0) { const b = m.ton - 12; m.coroAcorde(t, 0, m.bpb * 3, 0.05, 'u', { notas: [b, b + 1, b + 6], a: 3, r: 3 }); }
      if (s.tipo === 'eco' && k === 0) m.fragmento(m.pal.soproL, t + m.spb, 0.12, { oit: 0, rubato: 0.2 });
    }
  };

  /* ---------- céu: alto demais para o chão; vidro, vozes agudas, sinos claros ---------- */
  R_.ceu = {
    ganho: 0.6, molhado: 0.85,
    iniciar(m) {
      const p = m.pal, R = m.R;
      m.tempo(R.entre(50, 58)); m.bpb = 3; m.escala(R.chance(0.6) ? 'lidio' : p.claro);
      m.drone('vidro', 0.2); m.amb('neve', 0.45); m.novosMotivos('lento', 3, { ambito: [2, 10] });
      m.flauta = ({ memoria: 'ney', vida: 'bansuri', jade: 'xiao', veu: 'aulo', ferro: 'tibia', bruma: 'flauta_osso', limiar: 'xiao' })[p.id] || 'xiao';
    },
    secao(m, ant) { const R = m.R; if (!ant) return { tipo: 'coro', barras: 4 }; const tipo = prox(m, { coro: { flauta: 0.5, respiro: 0.3, coro: 0.2 }, flauta: { coro: 0.6, respiro: 0.4 }, respiro: { coro: 0.5, flauta: 0.5 } }, ant); return { tipo, barras: tipo === 'respiro' ? 2 : 4, raiz: tipo === 'coro' ? +R.pick([0, 3, 4]) : 0 }; },
    aoSecao(m, s, t) { m.droneMudar(s.raiz || 0, t); },
    barra(m, t, k, s) {
      const R = m.R, nb = m.bpb;
      if (s.tipo === 'coro' && k % 2 === 0) m.coroAcorde(t, s.raiz || 0, nb * 2, 0.055, R.pick(['u', 'i', 'o']), { oit: 1, a: 2.5, r: 2.5 });
      if (s.tipo !== 'respiro') m.arpejo(m.pal.dedilhado2, t, s.raiz || 0, nb, 0.09, { oit: 1, esparso: 0.45, passo: 1 });
      if (s.tipo === 'flauta' && k === 0) m.frase(m.flauta, t, nb * 3, { v: 0.24, oit: 1, rubato: 0.1, solta: 0.5 });
      if (R.chance(0.3)) m.metal('sino', t + R.int(0, 2) * m.spb, m.nota(R.pick([0, 2, 4]), 2), 0.07, { razao: 3.5, dec: 6 });
    }
  };

  /* ---------- cidade: festa de rua (sem ameaça) ou vila acuada; capital ganha cordas e metais ---------- */
  R_.cidade = {
    ganho: 0.75, molhado: 0.42, sala: 0.1,
    iniciar(m) {
      const p = m.pal, R = m.R, festa = m.var.festa;
      if (festa) { m.tempo(entre(m, [p.tempos.medio[1], p.tempos.rapido[0] - 4])); m.bpb = p.festaComp || 4; m.escala(p.festa); m.drone(p.drone, 0.2); }
      else { m.tempo(entre(m, p.tempos.lento, 1.05)); m.bpb = 4; m.escala(m.var.noite ? p.lamento : p.alt); m.drone(p.drone, 0.3); m.amb(p.ambiente, 0.5); }
      m.novosMotivos(festa ? 'danca' : 'lento', 3);
      m.lider = festa ? R.pick([p.sopro, p.dedilhado]) : p.sopro;
    },
    secao(m, ant) {
      const R = m.R;
      if (!ant) return { tipo: 'intro', barras: 1 };
      if (!m.var.festa) { const tipo = prox(m, { intro: { A: 1 }, A: { B: 0.4, respiro: 0.35, A: 0.25 }, B: { A: 0.6, respiro: 0.4 }, respiro: { A: 0.7, B: 0.3 } }, ant); return { tipo, barras: tipo === 'respiro' ? 2 : 4, raiz: tipo === 'B' ? 3 : 0 }; }
      let tipo = prox(m, { intro: { A: 1 }, A: { A2: 0.35, B: 0.35, C: 0.3 }, A2: { B: 0.5, C: 0.5 }, B: { C: 0.45, A: 0.35, quebra: 0.2 }, C: { quebra: 0.45, A: 0.35, B: 0.2 }, quebra: { A: 0.6, novo: 0.4 } }, ant);
      if (tipo === 'novo') { m.novosMotivos('danca', 2); m.novoPadrao(m.pal.kit, 'festa'); m.lider = m.lider === m.pal.sopro ? m.pal.dedilhado : m.pal.sopro; tipo = 'A'; }
      return { tipo, barras: tipo === 'quebra' ? 1 : 4, raiz: tipo === 'B' ? +R.pick([3, m.quinta(), 5]) : 0 };
    },
    aoSecao(m, s, t) { m.droneMudar(s.raiz || 0, t); if (s.tipo === 'C' || s.tipo === 'A') m.gesto(t, 0.7); if (m.var.grande && s.tipo !== 'quebra' && m.R.chance(0.5)) { if (m.pal.metalSopro === 'buccina') m.chamadaMetal(t, 0.26); else m.metal(m.pal.metal === 'gongo' ? 'gongo' : 'sino', t, m.nota(0, 0), 0.15); } },
    barra(m, t, k, s) {
      const R = m.R, p = m.pal, nb = m.bpb, dur = nb * m.spb;
      m._tanpura(t + dur);
      if (!m.var.festa) {
        m.ambEventos(t, dur, 0.5);
        if (s.tipo === 'intro') return;
        m.arpejo(dedo(m), t, s.raiz || 0, nb, 0.2, { esparso: 0.35, passo: 1 });
        if (s.tipo === 'A' && k % 2 === 0 && R.chance(0.7)) m.frase(p.sopro, t + m.spb, nb * 2 - 1, { v: 0.3, oit: 1 });
        if (s.tipo === 'B' && k === 0) m.pad(t, s.raiz || 0, nb * 4, 0.08, { a: 2, corte: 900 });
        if (R.chance(0.3)) m.perc(p.kit, 'lento', t, 0.2);
        return;
      }
      const vP = s.tipo === 'C' ? 0.5 : 0.4;
      if (s.tipo === 'intro') { m.ostinatoDedilhado(dedo(m), t, 0, 0.26); return; }
      if (s.tipo === 'quebra') { m.perc(p.kit, 'festa', t, vP * 1.1, { enche: 0.25 }); return; }
      m.perc(p.kit, 'festa', t, vP, { enche: k === s.barras - 1 ? 0.3 : 0 });
      if (k % 2 === 0) m.perc(p.kit, 'enfeite', t, 0.18);
      if (s.tipo === 'C') m.perc(p.kit, 'palmas', t, 0.42);
      m.ostinatoDedilhado(dedo(m) === m.lider ? dedo2(m) : dedo(m), t, s.raiz || 0, 0.2, { sub: 2, esparso: s.tipo === 'A' ? 0.2 : 0 });
      if (k === 0 || k === 2) { const q = s.tipo === 'B' && k === 2 ? (m.lider === p.sopro ? p.dedilhado : p.sopro) : m.lider; m.frase(q, t, nb * 2 - 0.5, { v: 0.36, oit: m.ehSopro(q) ? 1 : 0, sep: 0.88 }); }
      if (m.var.grande && k === 0 && s.tipo !== 'A') m.pad(t, s.raiz || 0, nb * 4, 0.08, { a: 1.5, corte: 1400 });
    }
  };

  /* ---------- taverna: o calor da mesa, baixo para não atrapalhar a leitura ---------- */
  R_.taverna = {
    ganho: 0.55, molhado: 0.15, sala: 0.55,
    iniciar(m) {
      const p = m.pal, R = m.R;
      m.tempo(entre(m, [p.tempos.medio[0] + 6, p.tempos.medio[1] + 14])); m.bpb = p.festaComp === 3.5 ? 3.5 : R.pick([4, 4, 3]); m.escala(R.chance(0.6) ? p.festa : p.base);
      m.novosMotivos('danca', 3); m.lider = R.chance(0.7) ? p.dedilhado : p.sopro;
    },
    secao(m, ant) {
      const R = m.R;
      if (!ant) return { tipo: 'intro', barras: 1 };
      let tipo = prox(m, { intro: { A: 1 }, A: { A: 0.3, B: 0.4, roda: 0.3 }, B: { A: 0.5, roda: 0.3, calma: 0.2 }, roda: { A: 0.4, calma: 0.3, B: 0.3 }, calma: { A: 0.6, novo: 0.4 } }, ant);
      if (tipo === 'novo') { m.novosMotivos('danca', 2); m.novoPadrao(m.pal.kit, 'festa'); tipo = 'A'; }
      return { tipo, barras: tipo === 'calma' ? 2 : 4, raiz: tipo === 'B' ? +R.pick([3, m.quinta()]) : 0 };
    },
    barra(m, t, k, s) {
      const R = m.R, p = m.pal, nb = m.bpb;
      if (s.tipo === 'intro') { m.ostinatoDedilhado(dedo(m), t, 0, 0.24, { sub: 2 }); return; }
      if (s.tipo === 'calma') { m.arpejo(dedo2(m), t, s.raiz || 0, nb, 0.2, { passo: 1 }); return; }
      if (s.tipo !== 'A' || k > 0) m.perc(p.kit, 'festa', t, 0.3);
      if (s.tipo === 'roda' && k % 2 === 1) m.perc(p.kit, 'palmas', t, 0.3);
      m.ostinatoDedilhado(m.lider === dedo(m) ? dedo2(m) : dedo(m), t, s.raiz || 0, 0.17, { sub: 2, esparso: 0.25 });
      if (k === 0 || (k === 2 && R.chance(0.7))) m.frase(m.lider, t, nb * 2 - 0.5, { v: 0.34, oit: m.ehSopro(m.lider) ? 1 : 0, sep: 0.85 });
      if (s.tipo === 'B' && k === 2) m.frase(m.lider === p.sopro ? p.dedilhado : p.sopro, t, nb * 2, { v: 0.28, oit: 1 });
    }
  };

  /* ---------- conversa: harpa e um sopro solo, de longe; quase só cor ---------- */
  R_.conversa = {
    ganho: 0.62, molhado: 0.5, sala: 0.18,
    iniciar(m) {
      const p = m.pal, R = m.R;
      m.tempo(entre(m, p.tempos.lento, 0.92)); m.bpb = 4; m.escala(m.var.triste ? p.lamento : R.chance(0.6) ? p.base : p.claro);
      /* dentro de casa (estrato interior): sem bordão, só a sala */
      if (m.var.interior) { m.amb('nenhum', 1); m.drone('bordao', 0.12); } else m.drone(p.drone, 0.22);
      m.novosMotivos('lento', 3);
      m.harpa = R.pick([p.dedilhado2, p.dedilhado]);
    },
    secao(m, ant) { const R = m.R; if (!ant) return { tipo: 'A', barras: 4, raiz: 0 }; const tipo = prox(m, { A: { B: 0.45, respiro: 0.3, A: 0.25 }, B: { A: 0.6, respiro: 0.4 }, respiro: { A: 0.6, B: 0.4 } }, ant); if (R.chance(0.2)) m.novosMotivos('lento', 2); return { tipo, barras: tipo === 'respiro' ? 2 : 4, raiz: tipo === 'B' ? +R.pick([3, 5, m.quinta()]) : 0 }; },
    aoSecao(m, s, t) { m.droneMudar(s.raiz || 0, t); },
    barra(m, t, k, s) {
      const R = m.R, p = m.pal, nb = m.bpb;
      m._tanpura(t + nb * m.spb);
      if (s.tipo === 'respiro') { if (R.chance(0.4)) m.fragmento(m.harpa, t, 0.16, { oit: 0 }); return; }
      m.arpejo(m.harpa, t, s.raiz || 0, nb, 0.22, { passo: R.pick([1, 1, 0.5]), esparso: 0.25, oit: R.pick([-1, 0]) });
      if (k === 1 && R.chance(s.tipo === 'B' ? 0.7 : 0.4)) m.frase(p.soproL, t, nb * 2, { v: 0.24, oit: 1, rubato: 0.08 });
    }
  };

  /* ---------- corte: pulso grave contido, harmonia instável, um sopro solo ---------- */
  R_.corte = {
    ganho: 0.55, molhado: 0.5,
    iniciar(m) {
      const p = m.pal, R = m.R;
      m.tempo(R.entre(60, 70)); m.bpb = 4; m.escala(p.alt); m.novosMotivos('lento', 3, { ambito: [-3, 5] });
      m.drone('catedral', 0.22);
      m.choques = R.pick([[0, 1], [0, 6], [0, 1, 0, 11]]);
    },
    secao(m, ant) { const R = m.R; if (!ant) return { tipo: 'A', barras: 4 }; const tipo = prox(m, { A: { B: 0.5, A: 0.3, respiro: 0.2 }, B: { A: 0.6, respiro: 0.4 }, respiro: { A: 1 } }, ant); return { tipo, barras: tipo === 'respiro' ? 2 : 4 }; },
    barra(m, t, k, s) {
      const R = m.R, p = m.pal, nb = m.bpb;
      const raizSt = m.choques[(m.barra >> 1) % m.choques.length], base = m.ton - 12 + raizSt;
      if (s.tipo !== 'respiro') { m.dedilhar('pizz', t, base - 12, 0.42); m.dedilhar('pizz', t + 2 * m.spb, base - 12, 0.32); }
      else m.bater('coracao', t, 0.35);
      if (k % 2 === 0) m.cordas(t, [base, base + 3, base + (raizSt ? 6 : 7)], nb * 2 * m.spb, 0.07, { a: 1.6, r: 1.5, corte: 750 });
      if (s.tipo === 'B' && k === 1) m.frase(p.soproL === 'flauta_osso' ? 'duduk' : p.soproL, t, nb * 2, { v: 0.26, oit: 0, rubato: 0.06 });
      if (R.chance(0.3)) m.metal(p.metal === 'sistro' ? 'sistro' : p.metal === 'gongo' ? 'bo' : 'zil', t + R.int(1, 3) * m.spb, 0, 0.06);
    }
  };

  /* ---------- luto: um sopro de cana solo sobre bordão e harpa (o luto, os mártires) ---------- */
  R_.luto = {
    ganho: 0.62, molhado: 0.65,
    iniciar(m) {
      const p = m.pal, R = m.R;
      m.tempo(R.entre(48, 56)); m.bpb = 4; m.escala(p.lamento);
      m.drone(p.drone === 'tanpura' ? 'tanpura' : p.drone === 'sheng' ? 'sheng' : 'bordao', 0.3);
      m.cana = ({ memoria: 'ney', vida: 'bansuri', jade: 'xiao', veu: 'aulo', ferro: 'duduk', bruma: 'duduk', limiar: 'ney' })[p.id] || 'ney';
      m.novosMotivos('livre', 3, { passos: { '-3': 0.4, '-2': 1.2, '-1': 3.5, 0: 0.6, 1: 2.2, 2: 0.9, 3: 0.3 }, ambito: [-3, 6] });
    },
    secao(m, ant) { const R = m.R; if (!ant) return { tipo: 'A', barras: 4 }; const tipo = prox(m, { A: { A2: 0.5, B: 0.3, respiro: 0.2 }, A2: { respiro: 0.5, B: 0.5 }, B: { A: 0.6, respiro: 0.4 }, respiro: { A: 0.7, B: 0.3 } }, ant); if (tipo === 'A' && R.chance(0.35)) m.novosMotivos('livre', 2, { ambito: [-3, 6] }); return { tipo, barras: tipo === 'respiro' ? 2 : 4, raiz: tipo === 'B' ? 3 : 0 }; },
    aoSecao(m, s, t) { m.droneMudar(s.raiz || 0, t); },
    barra(m, t, k, s) {
      const R = m.R, nb = m.bpb;
      m._tanpura(t + nb * m.spb);
      if (k % 2 === 0) m.arpejo(m.pal.dedilhado2, t, s.raiz || 0, nb * 2, 0.15, { passo: 2, oit: -1, desenho: [0, 4, 7, 9] });
      if ((s.tipo === 'A' || s.tipo === 'A2') && k % 2 === 0) m.frase(m.cana, t + m.spb * 0.5, nb * 2 - 0.5, { v: 0.42, oit: 1, rubato: 0.2, lamento: 1, cresce: 1, solta: 0.4 });
      if (s.tipo === 'B' && k === 0) m.coroAcorde(t, s.raiz || 0, nb * 4, 0.06, 'u', { a: 3, r: 3 });
      if (s.tipo === 'B' && k === 2) m.frase(m.cana, t, nb * 2, { v: 0.36, oit: 1, rubato: 0.2, lamento: 1 });
    }
  };

  /* ---------- descanso: cantiga de ninar de flauta; poucas notas, muito espaço ---------- */
  R_.descanso = {
    ganho: 0.55, molhado: 0.6,
    iniciar(m) {
      const p = m.pal, R = m.R;
      m.tempo(R.entre(54, 62)); m.bpb = R.chance(0.6) ? 3 : 4; m.escala(R.chance(0.6) ? p.claro : p.base);
      if (m.var.fogueira) m.amb('fogo', 0.8); else m.amb('nenhum', 1);
      m.drone(p.drone === 'tanpura' ? 'tanpura' : 'bordao', 0.14);
      m.flauta = ({ memoria: 'ney', vida: 'bansuri', jade: 'xiao', veu: 'aulo', ferro: 'tibia', bruma: 'flauta_osso', limiar: 'xiao' })[p.id] || 'flauta_osso';
      m.novosMotivos('lento', 3, { batidas: [3, 4], ambito: [0, 7], passos: { '-2': 0.8, '-1': 3, 0: 0.4, 1: 3, 2: 1.2, 3: 0.3 } });
    },
    secao(m, ant) { const R = m.R; if (!ant) return { tipo: 'silencio', barras: 1 }; const tipo = prox(m, { silencio: { canto: 1 }, canto: { silencio: 0.55, canto: 0.25, harpa: 0.2 }, harpa: { canto: 0.6, silencio: 0.4 } }, ant); return { tipo, barras: tipo === 'silencio' ? R.int(1, 2) : tipo === 'canto' ? 3 : 2 }; },
    barra(m, t, k, s) {
      const R = m.R, nb = m.bpb;
      m._tanpura(t + nb * m.spb);
      m.ambEventos(t, nb * m.spb);
      if (s.tipo === 'canto' && k === 0) m.frase(m.flauta, t + m.spb * R.pick([0, 0.5, 1]), Math.min(nb * 2.5, 9), { v: 0.3, oit: 1, rubato: 0.1, solta: 0.5, respira: 0.8 });
      if (s.tipo === 'harpa' || (s.tipo === 'canto' && R.chance(0.3))) m.arpejo(m.pal.dedilhado2, t, R.pick([0, 0, 3]), nb, 0.12, { passo: nb / 2, oit: 0, desenho: [0, 4, 7] });
    }
  };

  /* ---------- viagem: um tema de caminhada que cresce aos poucos e varia por região ---------- */
  R_.viagem = {
    ganho: 0.72, molhado: 0.5,
    iniciar(m) {
      const p = m.pal, R = m.R;
      m.tempo(entre(m, [p.tempos.medio[0] - 4, p.tempos.medio[1]], p.lento || 1)); m.bpb = 4; m.escala(R.chance(0.65) ? p.base : p.claro);
      m.amb(p.ambiente, 0.55); m.drone(p.drone, 0.22);
      m.arcoN = 0; m.novosMotivos('marcha', 3);
      m.lider = p.id === 'bruma' ? R.pick([p.sopro, p.arco]) : p.id === 'ferro' ? R.pick([p.sopro, p.arco]) : p.sopro;
      m.pulsoInst = R.chance(0.7) ? p.dedilhado : 'pizz';
    },
    /* o arco: pulso → percussão → melodia → cordas → coro → recua → respiro, e recomeça diferente */
    secao(m, ant) {
      const R = m.R, ETAPAS = ['pulso', 'passo', 'melodia', 'melodia2', 'cordas', 'auge', 'recua', 'respiro'];
      if (ant && ant.tipo === 'respiro') { m.arcoN = 0; m.novosMotivos('marcha', 2); m._ost = null; m.novoPadrao(m.pal.kit, 'marcha'); if (R.chance(0.4)) m.lider = m.lider === m.pal.sopro ? (m.pal.arco || m.pal.dedilhado) : m.pal.sopro; }
      let i = ant ? m.arcoN + 1 : 0;
      if (i === 3 && R.chance(0.35)) i = 4;
      if (i === 5 && R.chance(0.2)) i = 6;
      m.arcoN = Math.min(i, ETAPAS.length - 1);
      const tipo = ETAPAS[m.arcoN];
      return { tipo, barras: tipo === 'respiro' ? 2 : tipo === 'pulso' ? 2 : 4, raiz: tipo === 'cordas' || tipo === 'auge' ? +R.pick([0, 3, 5]) : 0, tema: tipo === 'auge' && R.chance(0.3) };
    },
    aoSecao(m, s, t) { m.droneMudar(s.raiz || 0, t); if (s.tipo === 'auge' || s.tipo === 'melodia') m.gesto(t, 0.7); },
    barra(m, t, k, s) {
      const R = m.R, p = m.pal, nb = m.bpb, i = m.arcoN, dur = nb * m.spb;
      m._tanpura(t + dur);
      m.ambEventos(t, dur, 0.6);
      const prog = [0, 0, 5, 3][k % 4] * (i >= 4 ? 1 : 0);
      const raiz = (s.raiz || 0) + prog;
      if (s.tipo !== 'respiro') m.ostinatoDedilhado(m.pulsoInst, t, raiz, 0.16 + 0.03 * Math.min(i, 5), { sub: 2, oit: m.pulsoInst === 'pizz' ? -1 : 0, esparso: i < 2 ? 0.3 : 0 });
      else if (k === 0) m.fragmento(p.dedilhado2, t, 0.15);
      if (i >= 1 && i <= 6) m.perc(p.kit, 'marcha', t, 0.16 + 0.04 * Math.min(i, 5));
      if ((i === 2 || i === 3 || i === 5) && k % 2 === 0) {
        if (s.tema && k === 0) m.tocarTema(m.lider, t, R.int(0, 1), { v: 0.34, oit: m.ehSopro(m.lider) ? 1 : 0 });
        else if (!s.tema) m.frase(m.lider, t, nb * 2 - 0.5, { v: 0.32 + 0.03 * i, oit: m.ehSopro(m.lider) ? 1 : 0 });
      }
      if (i === 4 && k === 1) m.frase(p.dedilhado2, t, nb * 2, { v: 0.24, oit: 1 });
      if (i >= 4 && i <= 6 && k % 2 === 0) m.pad(t, raiz, nb * 2, i === 5 ? 0.12 : 0.08, { a: 1.6, corte: i === 5 ? 1800 : 1100 });
      if (i === 5 && k % 2 === 0) m.coroAcorde(t, raiz, nb * 2, 0.06, p.coro || 'o', { a: 2, r: 2, oit: 0 });
    }
  };

  /* ---------- masmorra e ruína: escuro, gotas, metal raspado, um tambor longe ---------- */
  R_.masmorra = {
    ganho: 0.8, molhado: 0.75,
    iniciar(m) {
      const p = m.pal, ruina = m.var.ruina;
      m.tempo(50); m.bpb = 4; m.escala(p.alt);
      m.drone('catedral', 0.42); m.amb(ruina ? p.ambiente : 'caverna', ruina ? 0.6 : 0.85);
      m.novosMotivos('lento', 2, { ambito: [-3, 3] });
    },
    secao(m, ant) { const R = m.R; const tipo = !ant ? 'calmo' : prox(m, { calmo: { tenso: 0.4, eco: 0.4, calmo: 0.2 }, tenso: { calmo: 0.5, eco: 0.5 }, eco: { calmo: 0.6, tenso: 0.4 } }, ant); return { tipo, barras: R.int(3, 5) }; },
    aoSecao(m, s, t) { m.droneMudar(s.tipo === 'tenso' ? 1 : 0, t); },
    barra(m, t, k, s) {
      const R = m.R, p = m.pal, dur = m.bpb * m.spb, ruina = m.var.ruina;
      m.ambEventos(t, dur, ruina ? 0.4 : 1);
      if (R.chance(ruina ? 0.15 : 0.25)) { const tt = t + R() * dur * 0.5; m.evento(tt, (S, x) => SOM.raspar(S, m.canal('metal'), x, m.nota(R.int(0, 4), 0), 0.05, R.entre(2, 4))); }
      if (R.chance(s.tipo === 'tenso' ? 0.6 : 0.25)) m.bater('baque', t + R.int(0, 3) * m.spb, 0.32);
      if (s.tipo === 'tenso' && k % 2 === 0) { m.bater('coracao', t, 0.32); m.bater('coracao', t + 0.24, 0.2); m.bater('coracao', t + 2 * m.spb, 0.3); m.bater('coracao', t + 2 * m.spb + 0.24, 0.18); }
      if (R.chance(0.12)) { const tt = t + R() * dur; m.evento(tt, (S, x) => SOM.sussurro(S, m.molhado, x, 0.07)); }
      if (R.chance(ruina ? 0.4 : 0.2)) m.fragmento(R.pick([p.sopro, p.dedilhado]), t + R() * dur * 0.5, 0.15, { oit: 0 });
      if (s.tipo === 'eco' && k === 0 && R.chance(0.5)) { const b = m.ton - 12; m.tremolo(t, [b + 12, b + 13, b + 18], dur * 2, 0.035, { f: 700, hz: 7 }); }
    }
  };

  /* ---------- combate: percussão do reino, ostinato de cordas graves, riff e golpes; perdendo = mais tenso ---------- */
  const PROG_GUERRA = [[0, 0, 5, 6], [0, 5, 3, 4], [0, 6, 5, 4], [0, 1, 0, 6], [0, 3, 0, 4]];
  R_.combate = {
    ganho: 0.78, molhado: 0.35,
    iniciar(m) {
      const p = m.pal, R = m.R;
      m.tempo(entre(m, p.tempos.rapido)); m.bpb = p.id === 'veu' && R.chance(0.4) ? 3.5 : 4; m.escala(p.guerra);
      m.prog = R.pick(PROG_GUERRA); m.novosMotivos('danca', 3, { ambito: [-1, 6] });
      m.riff = R.pick([p.dedilhado, p.sopro]);
      m.drone('catedral', 0.2);
    },
    secao(m, ant) {
      const R = m.R, i = m.intens;
      if (!ant) return { tipo: 'A', barras: 2 };
      let tipo = prox(m, { A: { B: 0.6, C: 0.2, quebra: 0.2 }, B: { C: 0.45 + i * 0.2, A: 0.3, quebra: 0.25 }, C: { quebra: 0.35, B: 0.4, A: 0.25 }, quebra: { A: 0.4, B: 0.4, C: 0.2 } }, ant);
      if (tipo === 'quebra' && R.chance(0.4)) { m.prog = R.pick(PROG_GUERRA); m.novosMotivos('danca', 2, { ambito: [-1, 6] }); m.novoPadrao(m.pal.kit, 'guerra'); m._ostA = null; }
      return { tipo, barras: tipo === 'quebra' ? 1 : 4 };
    },
    aoSecao(m, s, t) { if (s.tipo === 'C' || (s.tipo === 'A' && s.n > 0)) { m.metal(m.pal.metal === 'gongo' ? 'gongo' : 'prato', t, m.nota(0, 0), 0.22); } },
    barra(m, t, k, s) {
      const R = m.R, p = m.pal, nb = m.bpb, perde = m.var.perdendo, raiz = (m.prog[m.barra % m.prog.length] % m.tam) + (perde && k % 2 ? 1 : 0);
      if (s.tipo === 'quebra') { if (R.chance(0.5)) m.perc(p.kit, 'guerra', t, 0.5, { cresce: 1 }); else m.ostinatoArco(t, raiz, 0.34, {}); if (perde) m.bater('coracao', t, 0.4); return; }
      m.perc(p.kit, 'guerra', t, perde ? 0.42 : 0.5, { enche: k === s.barras - 1 ? 0.35 : 0 });
      m.ostinatoArco(t, raiz, perde ? 0.3 : 0.36, { dobra: s.tipo === 'C' || m.intens > 0.6 });
      if (s.tipo !== 'A' && k % 2 === 0) m.frase(m.riff, t, nb * 2 - 0.5, { v: 0.36, oit: m.ehSopro(m.riff) ? 1 : 0, sep: 0.8, forma: R.pick(['eco', 'sequencia']) });
      if (s.tipo === 'C') {
        if (p.metalSopro === 'buccina' && k % 2 === 1) m.chamadaMetal(t, 0.3);
        else { const ac = m.triade(raiz, 0); m.coroAcorde(t, raiz, 0.5, 0.12, 'a', { notas: ac, a: 0.02, r: 0.3 }); m.coroAcorde(t + 1.5 * m.spb, raiz, 0.5, 0.1, 'a', { notas: ac, a: 0.02, r: 0.3 }); }
      }
      if (p.metalSopro === 'shehnai' && s.tipo === 'C' && k === 0) m.frase('shehnai', t, nb * 2, { v: 0.32, oit: 1 });
      if (perde) {
        m.bater('coracao', t, 0.42); m.bater('coracao', t + 0.24, 0.26);
        if (k % 2 === 0) { const b = m.ton + 12; m.tremolo(t, [b, b + 1, b + 6], nb * 2 * m.spb, 0.04, { f: 1300 }); }
      }
    }
  };

  /* ---------- épico sagrado: chefes, Aspectos, luta dura e os Pilares ---------- */
  const EPICO = {
    ganho: 0.85, molhado: 0.55,
    iniciar(m) {
      const p = m.pal, R = m.R, pil = m.nome === 'pilares', asp = m.var.aspecto;
      m.tempo(pil ? R.entre(76, 86) : entre(m, p.tempos.epico)); m.bpb = 4;
      m.escala(asp ? (p.id === 'limiar' ? 'octatonica' : 'locrio') : pil ? p.base : p.guerra);
      m.drone('catedral', 0.3); m.prog = R.pick([[0, 5, 3, 4], [0, 6, 5, 6], [0, 5, 6, 4], [0, 1, 0, 5]]);
      m.novosMotivos('marcha', 3, { ambito: [0, 7] });
      m.voz = p.metalSopro && p.metalSopro !== 'buccina' ? p.metalSopro : p.sopro;
    },
    secao(m, ant) {
      const R = m.R, i = m.intens;
      if (!ant) return { tipo: 'pesado', barras: 4 };
      const tab = { pesado: { construir: 0.55 + i * 0.2, respiro: 0.2 - i * 0.1, pesado: 0.25 }, construir: { explosao: 1 }, explosao: { pesado: 0.45, explosao: 0.15 + i * 0.25, respiro: 0.4 - i * 0.2 }, respiro: { pesado: 0.5, construir: 0.5 } };
      const tipo = R.peso(tab[ant.tipo] || tab.pesado);
      if (tipo === 'respiro' && R.chance(0.5)) { m.novosMotivos('marcha', 2, { ambito: [0, 7] }); m.prog = R.pick([[0, 5, 3, 4], [0, 6, 5, 6], [0, 5, 6, 4], [0, 3, 5, 4]]); }
      return { tipo, barras: tipo === 'respiro' ? 2 : 4 };
    },
    aoSecao(m, s, t) {
      const p = m.pal;
      if (s.tipo === 'explosao') {
        m.bater('taiko', t, 1); m.bater('baque', t, 0.7);
        m.metal(p.metal === 'gongo' ? 'gongo' : 'prato', t, m.nota(0, -1), 0.4, { dec: 6 });
        if (p.metal === 'sistro') m.metal('sistro', t + 0.05, 0, 0.35);
        if (p.metalSopro === 'buccina') m.chamadaMetal(t + m.spb, 0.34);
      }
      if (s.tipo === 'respiro') m.droneNivel(0.38, t); else m.droneNivel(0.28, t);
    },
    barra(m, t, k, s) {
      const R = m.R, p = m.pal, nb = m.bpb, i = m.intens, asp = m.var.aspecto, raiz = m.prog[m.barra % m.prog.length] % m.tam, dur = nb * m.spb;
      const vog = asp ? 'u' : s.tipo === 'explosao' ? 'a' : 'o';
      const acorde = asp ? [m.ton, m.ton + 1, m.ton + 6, m.ton + 12].map(x => x + (raiz % 2)) : null;
      if (s.tipo === 'respiro') {
        m.bater('coracao', t, 0.4); m.bater('coracao', t + 0.25, 0.26); m.bater('coracao', t + 2 * m.spb, 0.36); m.bater('coracao', t + 2 * m.spb + 0.25, 0.22);
        if (k === 0) m.frase(m.voz, t + m.spb, nb * 2 - 1, { v: 0.34, oit: 1, rubato: 0.1, lamento: 1 });
        if (asp && R.chance(0.6)) m.evento(t + R() * dur, (S, x) => SOM.sussurro(S, m.molhado, x, 0.08));
        return;
      }
      const forte = s.tipo === 'explosao' ? 1 : s.tipo === 'construir' ? 0.6 + 0.4 * (k / s.barras) : 0.72;
      m.perc('epico', s.tipo === 'construir' ? 'construir' : s.tipo, t, 0.55 * forte + 0.1 * i, { cresce: s.tipo === 'construir' });
      if (s.tipo === 'construir' && k >= 2) m.perc('epico', 'rufo', t, 0.2 + 0.15 * k, { cresce: 1 });
      if (p.kit !== 'limiar' && (s.tipo === 'explosao' || (s.tipo === 'pesado' && k % 2 === 1))) m.perc(p.kit, 'guerra', t, 0.26 * forte);
      m.ostinatoArco(t, raiz, 0.3 + 0.12 * forte, { sub: s.tipo === 'pesado' && i < 0.4 ? 2 : 4, dobra: s.tipo !== 'pesado' || i > 0.5 });
      if (s.tipo === 'construir') m.pad(t, raiz, nb, 0.06 + 0.04 * k, { a: dur * 0.8, r: 0.3, corte: 700 + 500 * k, abre: 1200 + 700 * k, baixo: true });
      if (k % 2 === 0 || s.tipo === 'explosao') m.coroAcorde(t, raiz, nb * (s.tipo === 'explosao' ? 1 : 2), (s.tipo === 'explosao' ? 0.16 : s.tipo === 'construir' ? 0.07 + 0.03 * k : 0.1) * (0.85 + 0.3 * i), vog, { notas: acorde || undefined, oitava: s.tipo === 'explosao' || i > 0.6, a: s.tipo === 'construir' ? dur * 1.5 : 0.25, r: 0.8 });
      if (s.tipo === 'explosao') m.pad(t, raiz, nb, 0.12, { a: 0.08, r: 0.6, corte: 2400, baixo: true });
      if ((s.tipo === 'pesado' || s.tipo === 'explosao') && k % 2 === 0) m.frase(m.voz, t, nb * 2 - 0.5, { v: 0.34 + 0.08 * forte, oit: 1, sep: 0.92 });
      if (m.nome === 'pilares' && k === 0) m.gesto(t, 1);
      if (asp && R.chance(0.35)) m.evento(t + R() * dur, (S, x) => SOM.sussurro(S, m.molhado, x, 0.07));
    }
  };
  R_.combate_duro = EPICO;
  R_.pilares = Object.assign({}, EPICO, { ganho: 0.88, molhado: 0.6 });

  /* ---------- vitória e derrota: curtos; depois o diretor volta ao contexto ---------- */
  R_.vitoria = {
    ganho: 0.8, molhado: 0.55,
    iniciar(m) { const p = m.pal; m.tempo(84); m.bpb = 4; m.escala(p.claro); m.duracao = 8.5; },
    secao() { return { tipo: 'fim', barras: 4 }; },
    barra(m, t, k) {
      if (k !== 0) return;
      const p = m.pal, sp = m.spb, ac = m.triade(0, 0);
      m.bater('taiko', t, 0.8); m.metal(p.metal === 'gongo' ? 'gongo' : p.metal === 'sistro' ? 'sistro' : 'prato', t, m.nota(0, 0), 0.25);
      m.cordas(t, [m.nota(0, -1)].concat(ac), 6.5, 0.14, { a: 2.2, r: 1.8, corte: 1600, abre: 2800 });
      m.coroAcorde(t + 0.3, 0, 6, 0.1, 'a', { a: 2, r: 2 });
      const q = m.quinta(), linha = [{ b: 0.5, g: 0, d: 0.5 }, { b: 1, g: 2, d: 0.5 }, { b: 1.5, g: q, d: 1 }, { b: 2.5, g: q + 1, d: 0.5 }, { b: 3, g: m.tam, d: 3 }];
      m.tocarFrase(m.ehSopro(p.metalSopro || '') ? p.metalSopro : p.sopro, linha, t, { v: 0.4, oit: 1 });
      m.metal('sino', t + 4.2 * sp, m.nota(0, 1), 0.14, { razao: 3.5, dec: 4 });
    }
  };
  R_.derrota = {
    ganho: 0.78, molhado: 0.7,
    iniciar(m) { const p = m.pal; m.tempo(52); m.bpb = 4; m.escala(p.lamento); m.duracao = 10.5; m.drone('catedral', 0.3); },
    secao() { return { tipo: 'fim', barras: 4 }; },
    barra(m, t, k) {
      if (k !== 0) return;
      const p = m.pal, sp = m.spb;
      m.bater('taiko', t, 0.75); m.bater('baque', t, 0.5); m.bater('taiko', t + 2.4, 0.55);
      m.coroAcorde(t + 0.5, 0, 6, 0.08, 'u', { a: 2.5, r: 2.5, oit: 0 });
      const linha = [{ b: 0.5, g: 4, d: 1.5 }, { b: 2, g: 3, d: 1 }, { b: 3, g: 2, d: 1 }, { b: 4, g: 1, d: 1 }, { b: 5, g: 0, d: 3 }];
      m.tocarFrase(p.soproL === 'flauta_osso' ? 'duduk' : p.soproL, linha, t, { v: 0.38, oit: 1, lamento: 1, solta: 0.6 });
      m.metal('sino', t + 6.5 * sp, m.nota(0, -1), 0.16, { razao: 1.4, dec: 6 });
    }
  };

  /* ---------- menu (título, criação, prólogo): o tema de Vaelmor pelas cores do mundo ---------- */
  const CORES = ['bruma', 'memoria', 'vida', 'jade', 'veu', 'ferro'];
  R_.menu = {
    ganho: 0.7, molhado: 0.65,
    iniciar(m) {
      const R = m.R;
      m.tempo(R.entre(58, 64)); m.bpb = 4; m.ton = m.pal.id === 'limiar' ? 47 : 50; m.escala(m.var.luz ? 'lidio' : 'eolio');
      m.drone('bordao', 0.24); m.amb('vento', 0.35); m.novosMotivos('lento', 3);
      m.cor = m.pal.id; m.vez = 0;
    },
    secao(m, ant) {
      const R = m.R;
      if (!ant) return { tipo: 'intro', barras: 2 };
      const tipo = prox(m, { intro: { tema: 1 }, tema: { cores: 0.5, coro: 0.3, respiro: 0.2 }, cores: { coro: 0.4, tema: 0.3, respiro: 0.3 }, coro: { respiro: 0.4, tema: 0.3, cores: 0.3 }, respiro: { tema: 0.5, cores: 0.5 } }, ant);
      if (tipo === 'cores') { m.cor = m.var.fixa ? m.pal.id : R.pick(CORES); m.novosMotivos(R.pick(['lento', 'livre']), 2); }
      return { tipo, barras: tipo === 'respiro' ? 2 : tipo === 'intro' ? 2 : 6, raiz: tipo === 'coro' ? +R.pick([0, 5, 3]) : 0 };
    },
    aoSecao(m, s, t) { m.droneMudar(s.raiz || 0, t); if (s.tipo === 'intro' || s.tipo === 'respiro') m.metal('sino', t + m.spb, m.nota(0, 0), 0.12, { razao: 2, dec: 9 }); },
    barra(m, t, k, s) {
      const R = m.R, nb = m.bpb, cor = SOM.PALETAS[m.cor] || SOM.PALETAS.bruma, luz = m.var.luz;
      if (s.tipo === 'intro') { if (k === 1) m.arpejo('harpa', t, 0, nb, 0.14, { passo: 1, desenho: [0, 4, 7, 9] }); return; }
      if (s.tipo !== 'respiro') m.arpejo('harpa', t, s.raiz || [0, 0, 5, 3, 0, 4][k % 6] * (s.tipo === 'tema' ? 1 : 0), nb, 0.13, { passo: luz ? 0.5 : 1, oit: R.pick([-1, 0]), esparso: 0.2 });
      if (s.tipo === 'tema' && (k === 0 || k === 3)) m.tocarTema(luz ? 'bansuri' : 'ney', t, k === 0 ? 0 : 1, { v: 0.34, oit: 1, orn: 'grego' });
      if (s.tipo === 'cores' && k % 2 === 0) {
        const inst = k === 2 && cor.dedilhado ? cor.dedilhado : cor.soproL || cor.sopro;
        if (k === 0) m.tocarTema(inst, t, R.int(0, 1), { v: 0.32, oit: m.ehSopro(inst) ? 1 : 0, orn: cor.orn });
        else m.frase(inst, t, nb * 2, { v: 0.3, oit: m.ehSopro(inst) ? 1 : 0, orn: cor.orn });
        if (k === 0 && cor.metal) m.metal(cor.metal === 'gongo' ? 'gongo' : cor.metal === 'sino' ? 'sino' : cor.metal, t, m.nota(0, 0), 0.1, { razao: 2 });
      }
      if (s.tipo === 'coro' && k % 3 === 0) { m.coroAcorde(t, s.raiz || 0, nb * 3, 0.08, luz ? 'a' : 'o', { a: 3, r: 3 }); m.pad(t, s.raiz || 0, nb * 3, 0.06, { a: 3, corte: 1000 }); }
      if (s.tipo === 'coro' && k === 3) m.tocarTema('violoncelo', t, 0, { v: 0.26, oit: 0, alarga: 1.5 });
      if (luz && s.tipo === 'tema' && k === 0) m.metal('sino', t, m.nota(0, 1), 0.1, { razao: 3.5, dec: 6 });
      if (luz && k === s.barras - 1 && s.tipo !== 'respiro') m.bater('taiko', t, 0.25);
    }
  };
  /* ---------- epílogo: a versão luminosa e reverente, guardada para o fim ---------- */
  R_.epilogo = Object.assign({}, R_.menu, {
    ganho: 0.72, molhado: 0.7,
    iniciar(m) { m.var.luz = true; m.var.fixa = false; R_.menu.iniciar(m); m.tempo(m.R.entre(56, 60)); }
  });

  /* ---------- o Serafim: o tema da luta final (js/trilha.js) ---------- */
  R_.serafim = { ganho: 1, molhado: 0.55, tema: (S, m) => T.TEMAS.serafim(S, m) };
})();
