/* Crônicas de Vaelmor — O MENESTREL: um mini player oficial do YouTube que toca a trilha que o jogador escolheu como
   referência (O Príncipe do Egito, de Hans Zimmer, e música clássica épica), com um capítulo por contexto do jogo.
     SU "The Prince of Egypt - Ultimate Soundtrack Suite | Hans Zimmer" (SuiteSound Music) — só a partitura, 13 capítulos.
     SR "The Prince of Egypt - Ultimate Relaxing Suite | Hans Zimmer" (SuiteSound Music) — a partitura calma, 12 capítulos.
     V2 "Epic Classical Music for Dictators to conquer the World" (Quintessence Of Classic) — sem capítulos, todo épico.
   O vídeo que o jogador mandou primeiro ("The Prince of Egypt: Music & Ambience", q7nclADU6tU) não serve: o dono da
   música bloqueou a reprodução fora do YouTube (o player embutido responde "Este vídeo não está disponível"). As duas
   suítes acima tocam embutidas (conferido no Chromium em 15/12/2026) e são só instrumentais, sem as canções.
   Nada é baixado: o som sai do player oficial (embed), do jeito que os termos do YouTube permitem:
     - o player fica VISÍVEL enquanto toca (proibido tocar em player escondido: Developer Policies III.I.9);
     - viewport de exatamente 200×200 px, o mínimo permitido (Required Minimum Functionality);
     - nada na frente do player: a barrinha do Menestrel fica acima dele, fora do viewport, e o player fica acima
       do véu dos modais (z-index 30 > 20);
     - um só player tocando por vez: recolhe quando o vídeo do Seraphim aparece no palco;
     - anúncio não é bloqueado (com o YouTube Premium logado no mesmo navegador, não aparece);
     - aba escondida pausa.
   Enquanto o Menestrel toca, a trilha local cala (TRILHA.ceder(true)); recolhido, a trilha local volta.
   Recolhe sozinho no combate (o palco fica limpo e toca o acervo épico local), na luta com o Seraphim e nos momentos
   do epílogo (TRILHA.momento), e volta sozinho depois. No combate, abrir à mão toca a Chariot Race e o V2.
   Por file:// o embed do YouTube não funciona (sem origem): o Menestrel não aparece e fica só a trilha local.

     MENESTREL.abrir()  MENESTREL.recolher()  MENESTREL.estado()  MENESTREL.CAPITULOS  MENESTREL.escolher(ctx) */
'use strict';

const MENESTREL = (() => {
  const SU = '4MZs9-8i55c', SR = 'gXpYztUTuuo', V2 = 'NMl7eRYXPyc';
  const DUR = { [SU]: 2132, [SR]: 1067, [V2]: 12563 };
  /* capítulos das duas suítes, conforme a descrição de cada vídeo (segundos; o "Intro" de 4 s fica de fora) */
  const CAPITULOS = {
    su_carros: { v: SU, ini: 4, fim: 182, n: 'Chariot Race' },
    su_irmaos: { v: SU, ini: 182, fim: 298, n: 'Brothers' },
    su_camelos: { v: SU, ini: 298, fim: 375, n: 'Camel Boogie' },
    su_tzipporah: { v: SU, ini: 375, fim: 432, n: 'Following Tzipporah' },
    su_sarca: { v: SU, ini: 432, fim: 971, n: 'The Burning Bush' },
    su_reprimenda: { v: SU, ini: 971, fim: 1107, n: 'The Reprimand' },
    su_deserto: { v: SU, ini: 1107, fim: 1309, n: 'Desert Montage' },
    su_linha: { v: SU, ini: 1309, fim: 1394, n: 'Line in the Sand' },
    su_seti: { v: SU, ini: 1394, fim: 1456, n: 'Seti' },
    su_renegado: { v: SU, ini: 1456, fim: 1669, n: 'Moses Reviled' },
    su_mar: { v: SU, ini: 1669, fim: 1922, n: 'The Red Sea' },
    su_epilogo: { v: SU, ini: 1922, fim: 2132, n: 'Epilogue' },
    sr_titulo: { v: SR, ini: 4, fim: 51, n: 'Main Title' },
    sr_sarca: { v: SR, ini: 51, fim: 288, n: 'Burning Bush (calma)' },
    sr_mar: { v: SR, ini: 288, fim: 322, n: 'Red Sea (calma)' },
    sr_sarca2: { v: SR, ini: 322, fim: 503, n: 'Burning Bush (calma, II)' },
    sr_tzipporah: { v: SR, ini: 503, fim: 557, n: 'Following Tzipporah (calma)' },
    sr_deserto: { v: SR, ini: 557, fim: 648, n: 'Desert Montage (calma)' },
    sr_reprimenda: { v: SR, ini: 648, fim: 715, n: 'The Reprimand (calma)' },
    sr_memoria: { v: SR, ini: 715, fim: 781, n: 'Memory Lane' },
    sr_deserto2: { v: SR, ini: 781, fim: 853, n: 'Desert Montage (calma, II)' },
    sr_primogenito: { v: SR, ini: 853, fim: 915, n: 'Death of the First Born' },
    sr_renegado: { v: SR, ini: 915, fim: 978, n: 'Moses Reviled (calma)' },
    sr_epilogo: { v: SR, ini: 978, fim: 1067, n: 'Epilogue (calma)' },
    epico: { v: V2, ini: 0, fim: 12563, n: 'Epic Classical (Mozart, Vivaldi, Tchaikovsky)', solto: true }
  };
  /* contexto do diretor da trilha -> capítulos, tocados em sequência (a lista recomeça quando acaba) */
  const POR_CTX = {
    menu: ['sr_titulo', 'sr_sarca', 'sr_epilogo'],
    explorar: ['su_deserto', 'sr_deserto', 'su_sarca', 'sr_deserto2'],
    viagem: ['su_deserto', 'su_tzipporah', 'sr_tzipporah', 'sr_deserto2'],
    cidade: ['su_camelos', 'su_irmaos', 'su_deserto'],
    taverna: ['su_camelos', 'su_irmaos'],
    conversa: ['sr_memoria', 'sr_reprimenda', 'su_irmaos', 'sr_sarca2'],
    corte: ['su_reprimenda', 'su_seti', 'su_linha'],
    masmorra: ['sr_sarca', 'su_renegado'],
    abismo: ['su_sarca', 'sr_primogenito'],
    ceu: ['sr_sarca2', 'sr_epilogo'],
    descanso: ['sr_sarca', 'sr_epilogo', 'sr_titulo'],
    luto: ['sr_primogenito', 'sr_renegado', 'su_renegado'],
    derrota: ['sr_primogenito'],
    vitoria: ['su_mar', 'su_epilogo'],
    pilares: ['epico', 'su_mar'],
    combate: ['su_carros', 'epico'], combate_duro: ['epico'], combate_perdendo: ['epico']
  };
  const LUTA = /^(combate|combate_duro|combate_perdendo|pilares)$/;
  const CHAVE = 'vaelmor_menestrel';
  const ORIGEM_YT = /^https:\/\/(www\.)?youtube(-nocookie)?\.com$/;

  const st = {
    pref: (() => { try { return localStorage.getItem(CHAVE) || 'aberto'; } catch (e) { return 'aberto'; } })(),
    caixa: null, ifr: null, video: null, cap: null, ctx: null, lista: [], idx: 0,
    tocando: false, t: 0, pronto: false, gesto: false, auto: false, manual: false, timer: 0, vol: -1, mudo: null, fadeAte: 0
  };
  const temDom = () => typeof window !== 'undefined' && typeof document !== 'undefined' && !!document.body;
  const porHttp = () => typeof location !== 'undefined' && /^https?:$/.test(location.protocol);
  const temTrilha = () => typeof TRILHA !== 'undefined' && TRILHA;

  function escolher(ctx) {
    const l = POR_CTX[ctx];
    return l ? l.slice() : null;
  }
  function ctxAtual() {
    const T = temTrilha();
    const d = T && T.diretor && T.diretor.atual;
    if (!d) return typeof UI !== 'undefined' && UI.tela === 'titulo' ? 'menu' : null;
    return POR_CTX[d.ctx] ? d.ctx : POR_CTX[d.motor] ? d.motor : null;
  }
  /* o que obriga a recolher sem mudar a preferência do jogador */
  function bloqueio() {
    const T = temTrilha();
    if (T && typeof T.prioritario === 'function') { try { const p = T.prioritario(); if (p) return typeof p === 'string' && /seraf/i.test(p) ? 'Seraphim' : 'epílogo'; } catch (e) { /* nada */ } }
    if (T && T.diretor && T.diretor.momentoAtual) return 'epílogo';
    const d = T && T.diretor && T.diretor.atual;
    if (d && (d.ctx === 'serafim' || d.ctx === 'epilogo' || /^epilogo/.test(String(d.ctx || '')))) return 'epílogo';
    if (typeof PALCO !== 'undefined' && PALCO._caixa && PALCO._caixa.style.display !== 'none' && document.body.contains(PALCO._caixa)) return 'Seraphim';
    if (typeof G !== 'undefined' && G && G.combate && !st.manual) return 'combate';
    return null;
  }

  /* ---------- comandos ao player oficial (postMessage da IFrame API) ---------- */
  function manda(func, args) {
    try { if (st.ifr && st.ifr.contentWindow) st.ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args: args || [] }), '*'); } catch (e) { /* nada */ }
  }
  function volumeAlvo() {
    const T = temTrilha();
    const v = T && isFinite(T.volume) ? T.volume : 55;
    return Math.max(0, Math.min(100, Math.round(v)));
  }
  function aplicarVolume(forcar) {
    const T = temTrilha();
    const mudo = !!(T && T.mudo);
    if (Date.now() < st.fadeAte) return;
    const v = volumeAlvo();
    if (forcar || v !== st.vol) { manda('setVolume', [v]); st.vol = v; }
    if (forcar || mudo !== st.mudo) { manda(mudo ? 'mute' : 'unMute'); st.mudo = mudo; }
  }
  /* troca de capítulo com uma descida curta de volume */
  function irPara(seg, depois) {
    const v = volumeAlvo(), passos = 6;
    st.fadeAte = Date.now() + 1300;
    for (let i = 1; i <= passos; i++) setTimeout(() => manda('setVolume', [Math.round(v * (1 - i / passos))]), i * 100);
    setTimeout(() => {
      manda('seekTo', [seg, true]); if (depois) depois();
      for (let i = 1; i <= passos; i++) setTimeout(() => manda('setVolume', [Math.round(v * i / passos)]), i * 100);
      setTimeout(() => { st.fadeAte = 0; st.vol = -1; aplicarVolume(true); }, passos * 100 + 50);
    }, passos * 100 + 50);
  }

  /* ---------- a caixa na tela ---------- */
  function css() {
    if (document.getElementById('menestrel-css')) return;
    const s = document.createElement('style'); s.id = 'menestrel-css';
    s.textContent = `
.menestrel { position: fixed; right: 14px; bottom: 14px; z-index: 30; width: 200px; font: 0.82rem/1.25 var(--fonte-corpo, Georgia, serif); color: #d9cbb4; filter: drop-shadow(0 6px 18px rgba(0,0,0,0.65)); }
.menestrel .mn-barra { display: flex; align-items: center; gap: 6px; height: 26px; padding: 0 4px 0 8px; background: rgba(20,16,13,0.92); border: 1px solid #3a2f27; border-bottom: 0; border-radius: 6px 6px 0 0; }
.menestrel .mn-barra b { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: normal; letter-spacing: 0.02em; }
.menestrel .mn-barra button { all: unset; cursor: pointer; padding: 0 6px; line-height: 22px; border-radius: 4px; color: #e8d9bf; }
.menestrel .mn-barra button:hover, .menestrel .mn-barra button:focus-visible { background: #3a2f27; }
.menestrel .mn-vista { width: 200px; height: 200px; background: #0a0807; border: 1px solid #3a2f27; border-radius: 0 0 6px 6px; overflow: hidden; }
.menestrel .mn-vista iframe { display: block; width: 200px; height: 200px; border: 0; }
.menestrel.recolhido { width: auto; }
.menestrel.recolhido .mn-vista { display: none; }
.menestrel.recolhido .mn-barra { border-radius: 16px; border-bottom: 1px solid #3a2f27; padding: 0 10px; height: 30px; opacity: 0.82; }
.menestrel .mn-barra .mn-abrir { display: none; }
.menestrel.recolhido .mn-barra b, .menestrel.recolhido .mn-barra .mn-min { display: none; }
.menestrel.recolhido .mn-barra .mn-abrir { display: inline; }
.menestrel .mn-motivo { font-size: 0.72rem; opacity: 0.7; }
@media (max-width: 560px) { .menestrel { right: 8px; bottom: 8px; } }
/* com o player aberto, as janelas (modais) abrem espaço para ele em vez de passar por baixo */
@media (min-width: 901px) { body.com-menestrel .fundo-modal { padding-right: 236px; } body.com-menestrel-esq .fundo-modal { padding-left: 236px; } }
@media (max-width: 900px) { body.com-menestrel .fundo-modal, body.com-menestrel-esq .fundo-modal { padding-bottom: 262px; } body.com-menestrel-cima .fundo-modal { padding-bottom: 16px; padding-top: 262px; } }`;
    document.head.appendChild(s);
  }
  function montarCaixa() {
    if (st.caixa && document.body.contains(st.caixa)) return st.caixa;
    css();
    const cx = document.createElement('div');
    cx.className = 'menestrel recolhido';
    cx.setAttribute('role', 'region'); cx.setAttribute('aria-label', 'Menestrel: trilha do YouTube');
    cx.innerHTML = '<div class="mn-barra"><span aria-hidden="true">♪</span><b class="mn-nome">Menestrel</b>' +
      '<button class="mn-abrir" type="button" title="Abrir o Menestrel (trilha do YouTube)">Menestrel <span class="mn-motivo"></span></button>' +
      '<button class="mn-min" type="button" title="Recolher: volta a trilha do jogo" aria-label="Recolher o Menestrel">–</button></div>' +
      '<div class="mn-vista"></div>';
    cx.querySelector('.mn-abrir').addEventListener('click', () => abrir(true));
    cx.querySelector('.mn-min').addEventListener('click', () => recolher(true));
    document.body.appendChild(cx);
    st.caixa = cx;
    return cx;
  }
  function carregarVideo(cap) {
    const vista = st.caixa.querySelector('.mn-vista');
    if (st.ifr && st.video === cap.v && vista.contains(st.ifr)) return false;
    const origem = location.origin && location.origin !== 'null' ? '&origin=' + encodeURIComponent(location.origin) : '';
    const ini = Math.floor(cap.ini);
    /* controls=0: sem barra de controles (permitido); o player e a marca do YouTube ficam à mostra */
    const src = `https://www.youtube.com/embed/${cap.v}?enablejsapi=1&autoplay=1&controls=0&disablekb=1&fs=0&rel=0&iv_load_policy=3&playsinline=1&start=${ini}${origem}`;
    vista.innerHTML = `<iframe src="${src}" title="Menestrel: trilha do YouTube" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    st.ifr = vista.firstElementChild; st.video = cap.v; st.pronto = false; st.ouvindo = false; st.pendente = null; st.t = cap.ini; st.vol = -1; st.mudo = null;
    st.ifr.addEventListener('load', () => { st.pronto = true; escutar(); });
    return true;
  }
  /* como a IFrame API oficial: repete o "listening" até o player responder (o primeiro pode chegar cedo demais) */
  function escutar() {
    try { if (st.ifr && st.ifr.contentWindow) st.ifr.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'menestrel' }), '*'); } catch (e) { /* nada */ }
  }
  function nomear() {
    if (!st.caixa) return;
    const b = st.caixa.querySelector('.mn-nome');
    if (b) { b.textContent = st.cap ? CAPITULOS[st.cap].n : 'Menestrel'; b.title = b.textContent; }
  }
  function tocarCapitulo(id, entrada) {
    const cap = CAPITULOS[id]; if (!cap) return;
    st.cap = id; st.desde = Date.now(); nomear();
    const ini = entrada != null ? entrada : cap.solto ? Math.floor(Math.random() * Math.max(1, cap.fim - 400)) : cap.ini;
    if (carregarVideo(Object.assign({}, cap, { ini }))) return;
    /* o player ainda não respondeu: o pulo espera a primeira mensagem dele */
    if (!st.ouvindo) { st.pendente = ini; st.t = ini; return; }
    irPara(ini, () => manda('playVideo'));
  }
  function seguinte() {
    if (!st.lista.length) return;
    st.idx = (st.idx + 1) % st.lista.length;
    tocarCapitulo(st.lista[st.idx]);
  }

  /* ---------- abrir e recolher ---------- */
  function ceder(on) {
    const T = temTrilha();
    if (!T || typeof T.ceder !== 'function') return;
    if (st.cedido === on && T.cedido === on) return;
    try { T.ceder(on); st.cedido = on; } catch (e) { /* nada */ }
  }
  function abrir(peloJogador) {
    if (!temDom() || !porHttp()) return false;
    montarCaixa();
    if (peloJogador) { st.pref = 'aberto'; try { localStorage.setItem(CHAVE, 'aberto'); } catch (e) { /* nada */ } st.gesto = true; if (typeof G !== 'undefined' && G && G.combate) st.manual = true; }
    if (!st.gesto) return false;
    st.caixa.classList.remove('recolhido');
    st.auto = false;
    st.ctx = null;
    passo();
    return true;
  }
  function recolher(peloJogador, motivo) {
    if (peloJogador) { st.pref = 'recolhido'; st.manual = false; try { localStorage.setItem(CHAVE, 'recolhido'); } catch (e) { /* nada */ } }
    if (st.caixa) {
      st.caixa.classList.add('recolhido');
      const m = st.caixa.querySelector('.mn-motivo'); if (m) m.textContent = motivo ? '(' + motivo + ')' : '';
    }
    if (st.ifr) { manda('pauseVideo'); }
    st.tocando = false; st.auto = !peloJogador;
    ceder(false);
    marcarCorpo();
  }

  /* ---------- o relógio: segue o contexto do diretor da trilha ---------- */
  /* as janelas abrem espaço do lado em que o player está (ele pode ser arrastado: js/arrastar.js) */
  function marcarCorpo() {
    try {
      const aberto = !!st.caixa && !st.caixa.classList.contains('recolhido');
      let esq = false, cima = false;
      if (aberto) { const r = st.caixa.getBoundingClientRect(); esq = r.left + r.width / 2 < window.innerWidth / 2; cima = r.top + r.height / 2 < window.innerHeight / 2; }
      const b = document.body.classList;
      b.toggle('com-menestrel', aberto && !esq); b.toggle('com-menestrel-esq', aberto && esq); b.toggle('com-menestrel-cima', aberto && cima);
      /* o controle de som sai da frente do player e as barras de baixo abrem folga (js/arrastar.js) */
      if (typeof ARRASTAR !== 'undefined' && ARRASTAR.folgas) ARRASTAR.folgas();
    } catch (e) { /* nada */ }
  }
  function passo() {
    if (!st.caixa) return;
    try { passoDentro(); } finally { marcarCorpo(); }
  }
  function passoDentro() {
    if (typeof document !== 'undefined' && document.hidden) { if (st.tocando) manda('pauseVideo'); return; }
    const bl = bloqueio();
    if (st.manual && !(typeof G !== 'undefined' && G && G.combate)) st.manual = false;
    if (bl || st.pref !== 'aberto') {
      if (!st.caixa.classList.contains('recolhido')) recolher(false, bl);
      else { const m = st.caixa.querySelector('.mn-motivo'); if (m) m.textContent = bl ? '(' + bl + ')' : ''; }
      return;
    }
    if (st.caixa.classList.contains('recolhido')) { if (!st.gesto) return; st.caixa.classList.remove('recolhido'); st.ctx = null; }
    const ctx = ctxAtual() || st.ctx || 'explorar';
    const lista = escolher(ctx) || escolher('explorar');
    if (ctx !== st.ctx) {
      st.ctx = ctx; st.lista = lista;
      const ja = st.cap && st.ifr ? lista.indexOf(st.cap) : -1;
      /* o capítulo que já toca e também serve ao contexto novo continua (explorar -> viagem, luta -> luta dura) */
      if (ja >= 0) st.idx = ja;
      else { st.idx = 0; tocarCapitulo(lista[0]); }
    }
    if (st.pronto && !st.ouvindo) escutar();
    else if (st.ouvindo) { if (!st.tocando) manda('playVideo'); aplicarVolume(false); }
    /* vigia: se o vídeo não anda há 12 s (rede, anúncio travado, restrição do YouTube), a trilha local volta por baixo,
       e cala de novo quando o vídeo andar. O jogo nunca fica mudo. */
    const agora = Date.now();
    st.engasgado = agora - Math.max(st.ultMov || 0, st.desde || 0) > 12000;
    ceder(!st.engasgado);
    const cap = st.cap && CAPITULOS[st.cap];
    if (cap && st.tocando && st.t >= cap.fim - 0.8 && Date.now() >= st.fadeAte) seguinte();
  }
  function ouvir(ev) {
    if (!ORIGEM_YT.test(String(ev.origin || ''))) return;
    st.msgs = (st.msgs || 0) + 1;
    if (!st.ifr || ev.source !== st.ifr.contentWindow) return;
    st.msgsOk = (st.msgsOk || 0) + 1;
    let d = ev.data; if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return; } }
    if (!d || typeof d !== 'object') return;
    if (!st.ouvindo) {
      st.ouvindo = true; st.vol = -1; st.mudo = null; aplicarVolume(true);
      if (st.pendente != null) { manda('seekTo', [st.pendente, true]); st.pendente = null; }
      manda('playVideo');
    }
    const info = d.info && typeof d.info === 'object' ? d.info : null;
    if (info && isFinite(info.currentTime)) { if (Math.abs(info.currentTime - st.t) > 0.05) st.ultMov = Date.now(); st.t = info.currentTime; }
    const est = info && 'playerState' in info ? info.playerState : d.event === 'onStateChange' ? d.info : undefined;
    if (est === 1) st.tocando = true;
    else if (est === 2 || est === 5 || est === -1) st.tocando = false;
    else if (est === 0) { st.tocando = false; seguinte(); }
  }
  function iniciar() {
    if (!temDom() || !porHttp() || st.timer) return;
    window.addEventListener('message', ouvir);
    /* o som do player só sai depois do primeiro gesto do jogador (regra dos navegadores) */
    const gesto = () => { st.gesto = true; window.removeEventListener('pointerdown', gesto, true); window.removeEventListener('keydown', gesto, true); setTimeout(passo, 300); };
    window.addEventListener('pointerdown', gesto, true); window.addEventListener('keydown', gesto, true);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) passo(); else if (st.tocando) manda('pauseVideo'); });
    const comecar = () => { montarCaixa(); st.timer = setInterval(passo, 1000); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', comecar); else comecar();
  }

  iniciar();
  return {
    CAPITULOS, POR_CTX, SU, SR, V2, DUR,
    escolher, abrir: () => abrir(true), recolher: () => recolher(true), _marcar: () => marcarCorpo(),
    estado: () => ({ pref: st.pref, aberto: !!(st.caixa && !st.caixa.classList.contains('recolhido')), cap: st.cap, ctx: st.ctx, tocando: st.tocando, t: st.t, video: st.video, msgs: st.msgs || 0, msgsOk: st.msgsOk || 0, ouvindo: !!st.ouvindo, engasgado: !!st.engasgado, bloqueio: temDom() ? bloqueio() : null })
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = { MENESTREL };
