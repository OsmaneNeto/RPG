/* Crônicas de Vaelmor — o Modo do mestre.
   Uma chave para quem conduz a mesa ver o que os jogadores não veem: a Biblioteca inteira (itens com números, preço e
   fontes; o Bestiário com a ficha do SRD, onde cada criatura aparece e o saque) e a ficha completa dos inimigos no combate.

   Senha por crônica, criada na primeira vez que alguém liga o modo. Fica só o resumo SHA-256 com sal (G.mestre =
   { sal, hash, it, maq }), nunca a senha. "Esqueci a senha" apaga a senha, e só no mesmo computador (navegador) em que
   ela foi criada: maq é a marca guardada no localStorage desse navegador. O modo vale para a página aberta: desliga ao
   clicar no selo MESTRE da barra, ao trocar de crônica ou ao recarregar.
   Mesa online (js/rede*.js, REDE_MESA.papel() -> 'anfitriao' | 'espelho' | null): no espelho o modo não aparece nem liga;
   sem REDE_MESA, o jogo é local.

     MESTRE.ativo()            o modo está ligado nesta crônica?
     MESTRE.permitido()        pode ligar aqui? (não no espelho)
     MESTRE.temSenha()         a crônica já tem senha?
     MESTRE.criar(senha)       cria a senha e liga o modo -> true | false
     MESTRE.entrar(senha)      confere e liga -> true | false
     MESTRE.sair()             desliga
     MESTRE.podeApagar()       este computador criou a senha?
     MESTRE.apagar()           esquece a senha (só no mesmo computador) -> true | false
     MESTRE.sha256(texto)      resumo em hexadecimal (UTF-8) */
'use strict';

const MESTRE = {
  _on: false, _gid: null, ITER: 2000, MIN: 4, CHAVE_MAQ: 'vaelmor_maquina',
  papel() {
    try { return typeof REDE_MESA !== 'undefined' && REDE_MESA && typeof REDE_MESA.papel === 'function' ? REDE_MESA.papel() : null; } catch (e) { return null; }
  },
  permitido() { return typeof G !== 'undefined' && !!G && MESTRE.papel() !== 'espelho'; },
  ativo() {
    if (!MESTRE._on) return false;
    if (!MESTRE.permitido() || G.id !== MESTRE._gid) { MESTRE._on = false; MESTRE._gid = null; return false; }
    return true;
  },
  temSenha: () => typeof G !== 'undefined' && !!G && !!(G.mestre && G.mestre.hash && G.mestre.sal),

  /* ---------- SHA-256 (FIPS 180-4), sem depender de crypto.subtle (que o file:// nem sempre tem) ---------- */
  _K: null, _H0: null,
  _const() {
    if (MESTRE._K) return;
    const primos = [];
    for (let n = 2; primos.length < 64; n++) if (primos.every(p => n % p)) primos.push(n);
    const frac = x => Math.floor((x - Math.floor(x)) * 4294967296) >>> 0;
    MESTRE._K = primos.map(p => frac(Math.cbrt(p)));
    MESTRE._H0 = primos.slice(0, 8).map(p => frac(Math.sqrt(p)));
  },
  _utf8(s) {
    s = String(s);
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(s);
    const b = unescape(encodeURIComponent(s)), out = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) out[i] = b.charCodeAt(i);
    return out;
  },
  sha256(texto) {
    MESTRE._const();
    const K = MESTRE._K, msg = MESTRE._utf8(texto), l = msg.length;
    const tam = ((l + 9 + 63) >> 6) << 6, buf = new Uint8Array(tam);
    buf.set(msg); buf[l] = 0x80;
    const dv = new DataView(buf.buffer), bits = l * 8;
    dv.setUint32(tam - 4, bits >>> 0); dv.setUint32(tam - 8, Math.floor(bits / 4294967296) >>> 0);
    const W = new Uint32Array(64), H = MESTRE._H0.slice();
    const ror = (x, n) => (x >>> n) | (x << (32 - n));
    for (let i = 0; i < tam; i += 64) {
      for (let t = 0; t < 16; t++) W[t] = dv.getUint32(i + t * 4);
      for (let t = 16; t < 64; t++) {
        const x = W[t - 15], y = W[t - 2];
        W[t] = (W[t - 16] + (ror(x, 7) ^ ror(x, 18) ^ (x >>> 3)) + W[t - 7] + (ror(y, 17) ^ ror(y, 19) ^ (y >>> 10))) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) {
        const t1 = (h + (ror(e, 6) ^ ror(e, 11) ^ ror(e, 25)) + ((e & f) ^ (~e & g)) + K[t] + W[t]) >>> 0;
        const t2 = ((ror(a, 2) ^ ror(a, 13) ^ ror(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    return H.map(x => x.toString(16).padStart(8, '0')).join('');
  },
  _aleatorio(n) {
    const b = new Uint8Array(n);
    try { if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(b); else throw 0; } catch (e) { for (let i = 0; i < n; i++) b[i] = Math.floor(Math.random() * 256); }
    return Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
  },
  /* sal + senha, repassado ITER vezes (custa um pouco a quem tentar adivinhar pelo save) */
  _resumo(sal, senha, it) {
    let h = MESTRE.sha256(sal + ':' + String(senha));
    for (let i = 0; i < (it || 1); i++) h = MESTRE.sha256(h + sal);
    return h;
  },
  /* a marca deste navegador (para o "esqueci a senha" valer só aqui) */
  maquina(criar) {
    try {
      let m = localStorage.getItem(MESTRE.CHAVE_MAQ);
      if (!m && criar) { m = MESTRE._aleatorio(16); localStorage.setItem(MESTRE.CHAVE_MAQ, m); }
      return m || null;
    } catch (e) { return null; }
  },
  criar(senha) {
    if (!MESTRE.permitido() || MESTRE.temSenha() || String(senha || '').length < MESTRE.MIN) return false;
    const sal = MESTRE._aleatorio(16);
    G.mestre = { v: 1, sal, it: MESTRE.ITER, hash: MESTRE._resumo(sal, senha, MESTRE.ITER), maq: MESTRE.maquina(true), criado: Date.now() };
    MESTRE._on = true; MESTRE._gid = G.id;
    try { if (typeof Salvar !== 'undefined') Salvar.gravar(); } catch (e) { /* salva depois */ }
    return true;
  },
  conferir(senha) {
    if (!MESTRE.temSenha()) return false;
    const m = G.mestre, h = MESTRE._resumo(m.sal, senha, m.it || 1);
    let dif = h.length ^ m.hash.length;
    for (let i = 0; i < h.length; i++) dif |= h.charCodeAt(i) ^ (m.hash.charCodeAt(i) || 0);
    return dif === 0;
  },
  entrar(senha) {
    if (!MESTRE.permitido() || !MESTRE.conferir(senha)) return false;
    MESTRE._on = true; MESTRE._gid = G.id;
    return true;
  },
  sair() { MESTRE._on = false; MESTRE._gid = null; },
  podeApagar() { return MESTRE.temSenha() && !!G.mestre.maq && MESTRE.maquina(false) === G.mestre.maq; },
  apagar() {
    if (!MESTRE.permitido() || !MESTRE.podeApagar()) return false;
    delete G.mestre;
    MESTRE.sair();
    try { if (typeof Salvar !== 'undefined') Salvar.gravar(); } catch (e) { /* salva depois */ }
    return true;
  },

  /* ---------- interface ---------- */
  botaoMenu() {
    if (!MESTRE.permitido()) return '';
    return MESTRE.ativo() ? '<button class="sec" data-a="mestre_sair">Sair do modo do mestre</button>' : '<button class="sec" data-a="mestre_abrir">Modo do mestre</button>';
  },
  /* o menu ☰ (UI.menu) ganha o botão; o html pode ser texto ou função (js/trilha_4.js também embrulha) */
  injetar(html) {
    const b = MESTRE.botaoMenu();
    if (!b || typeof html !== 'string' || html.includes('data-a="mestre_')) return html;
    const alvo = '<button class="sec" data-a="sair_titulo">';
    if (html.includes(alvo)) return html.replace(alvo, b + alvo);
    const i = html.indexOf('menu-lista');
    const j = i >= 0 ? html.indexOf('</div>', i) : -1;
    return j >= 0 ? html.slice(0, j) + b + html.slice(j) : html + b;
  },
  valor: id => { const el = typeof document !== 'undefined' && document.getElementById ? document.getElementById(id) : null; return el && typeof el.value === 'string' ? el.value : ''; },
  abrir() {
    if (!MESTRE.permitido() || typeof UI === 'undefined') return;
    if (MESTRE.ativo()) return ACOES2.mestre_sair();
    if (!MESTRE.temSenha()) {
      UI.modal({ t: 'Modo do mestre', mestre: 1, html: () => `<p>O modo do mestre mostra o que os jogadores não veem: a ficha inteira dos inimigos, onde cada criatura aparece, os números, os preços e as fontes de cada item.</p>
        <p>Esta crônica ainda não tem senha. Crie uma agora: ela vale só para esta crônica e não fica guardada, só um resumo dela.</p>
        <p><label>Senha <input type="password" id="mestre_s1" autocomplete="new-password" minlength="${MESTRE.MIN}"></label></p>
        <p><label>Repita a senha <input type="password" id="mestre_s2" autocomplete="new-password" minlength="${MESTRE.MIN}"></label></p>
        <div class="botoes"><button data-a="mestre_criar">Criar a senha e ligar</button><button class="sec" data-a="fechar_modal">Agora não</button></div>
        <p class="mini">Pelo menos ${MESTRE.MIN} caracteres. Quem esquecer só consegue apagar a senha neste mesmo computador.</p>` });
      return;
    }
    UI.modal({ t: 'Modo do mestre', mestre: 1, html: () => `<p>Digite a senha do mestre desta crônica.</p>
      <p><label>Senha <input type="password" id="mestre_senha" autocomplete="current-password"></label></p>
      <div class="botoes"><button data-a="mestre_entrar">Ligar o modo do mestre</button><button class="sec" data-a="mestre_esqueci">Esqueci a senha</button></div>` });
  },
  /* o selo discreto na barra de cima, enquanto o modo estiver ligado */
  selo() {
    if (typeof document === 'undefined' || !document.querySelector) return;
    const est = document.querySelector('.topo .estado');
    if (!est || !MESTRE.ativo() || est.querySelector('.selo-mestre')) return;
    est.insertAdjacentHTML('afterbegin', '<button class="selo-mestre" data-a="mestre_sair" title="Modo do mestre ligado. Clique para desligar.">Mestre</button>');
  },
  css() {
    if (MESTRE._css || typeof document === 'undefined' || !document.createElement || !document.head) return;
    MESTRE._css = 1;
    const s = document.createElement('style');
    s.textContent = '.selo-mestre{font-family:var(--f-sc);letter-spacing:.16em;text-transform:uppercase;font-size:.68rem;line-height:1;padding:.32em .6em;min-height:0;color:#d9b26a;background:#231a12;border:1px solid rgba(201,162,95,.6);border-radius:2px;cursor:pointer}' +
      '.selo-mestre:hover:not(:disabled){background:#2e2216;color:#f0cf8a}';
    document.head.appendChild(s);
  }
};

Object.assign(typeof ACOES2 !== 'undefined' ? ACOES2 : ACOES, {
  mestre_abrir() { MESTRE.abrir(); },
  mestre_criar() {
    const a = MESTRE.valor('mestre_s1'), b = MESTRE.valor('mestre_s2');
    if (a.length < MESTRE.MIN) return UI.toast(`A senha precisa de pelo menos ${MESTRE.MIN} caracteres.`, 'mau');
    if (a !== b) return UI.toast('As duas senhas não são iguais.', 'mau');
    if (!MESTRE.criar(a)) return UI.toast('Não deu para criar a senha aqui.', 'mau');
    UI.modais = UI.modais.filter(m => m.bib); UI.toast('Senha criada. Modo do mestre ligado.', 'bom'); UI.render();
  },
  mestre_entrar() {
    if (!MESTRE.entrar(MESTRE.valor('mestre_senha'))) return UI.toast('Senha errada.', 'mau');
    UI.modais = UI.modais.filter(m => m.bib); UI.toast('Modo do mestre ligado.', 'bom'); UI.render();
  },
  mestre_sair() { MESTRE.sair(); UI.modais = UI.modais.filter(m => m.bib); UI.toast('Modo do mestre desligado.', 'sis'); UI.render(); },
  mestre_esqueci() {
    UI.modais.pop();
    if (!MESTRE.podeApagar()) {
      UI.modal({ t: 'Esqueci a senha', html: '<p>Esta senha foi criada em outro computador (ou em outro navegador). Só lá dá para apagá-la.</p><div class="botoes"><button class="sec" data-a="fechar_modal">Voltar</button></div>' });
      return;
    }
    UI.modal({ t: 'Esqueci a senha', html: `<p><b>Atenção:</b> isto apaga a senha do mestre desta crônica. Depois, qualquer pessoa neste computador pode criar outra e ver tudo o que os jogadores não veem.</p>
      <p>Nada mais muda na crônica.</p><div class="botoes"><button data-a="mestre_apagar">Apagar a senha</button><button class="sec" data-a="fechar_modal">Cancelar</button></div>` });
  },
  mestre_apagar() {
    if (!MESTRE.apagar()) { UI.toast('Não deu para apagar a senha aqui.', 'mau'); return; }
    UI.modais = []; UI.toast('A senha do mestre foi apagada.', 'sis'); UI.render();
  }
});

/* o menu ☰ ganha o botão "Modo do mestre" (fora do espelho da mesa online) */
if (typeof UI !== 'undefined' && typeof UI.menu === 'function' && !UI.menu._mestre) {
  const menu0 = UI.menu;
  UI.menu = function () {
    const modal = UI.modal;
    UI.modal = function (m) {
      UI.modal = modal;
      if (m && m.t === 'Menu') {
        const base = m.html;
        m.html = typeof base === 'function' ? function () { return MESTRE.injetar(base.apply(this, arguments)); } : MESTRE.injetar(base);
      }
      return modal.apply(UI, arguments);
    };
    try { return menu0.apply(UI, arguments); } finally { UI.modal = modal; }
  };
  UI.menu._mestre = true;
  if (menu0._trilha) UI.menu._trilha = true;
}
if (typeof UI !== 'undefined' && Array.isArray(UI.posRender)) UI.posRender.push(() => { MESTRE.css(); MESTRE.selo(); });
/* Enter no campo da senha liga o modo */
if (typeof document !== 'undefined' && document.addEventListener) {
  document.addEventListener('keydown', ev => {
    if (ev.key !== 'Enter' || !ev.target) return;
    if (ev.target.id === 'mestre_senha') { ev.preventDefault(); ACOES2.mestre_entrar(); }
    else if (ev.target.id === 'mestre_s2') { ev.preventDefault(); ACOES2.mestre_criar(); }
  });
}
