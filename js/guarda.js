/* Crônicas de Vaelmor — GUARDA: onde os saves moram, os pontos de restauração e o save automático (ADR 0016).
   ARMAZEM: a camada de armazenamento, atrás de uma interface pequena e assíncrona, fácil de simular nos testes:
     backend.abrir() · backend.metas() · backend.ler(chave) · backend.gravar(chave, json, meta) · backend.apagar(chave)
   Três backends: IndexedDB (o do navegador: cota muito maior que o localStorage, cabe herói com imagem),
   memória (testes, com falha simulada) e localStorage (reserva síncrona; é o do Node e o de navegador sem
   IndexedDB, e mantém o formato antigo "vaelmor.save.<id>" intacto para os testes que já existem).
   Chaves: principal "vaelmor.save.<gid>" (o slot de sempre), ponto de restauração "vaelmor.ponto.<gid>.<t>"
   (os 8 últimos por crônica) e cópia da mesa "vaelmor.mesa.<gid>.<t>" (no espelho, as 4 últimas).
   Na primeira abertura com IndexedDB, os saves antigos do localStorage são copiados para lá e só então apagados.

   AUTOSAVE: grava sozinho a cada 2 minutos (se algo mudou) e nos marcos (fim de luta, fim de cena, chegada de
   viagem, subida de nível, descanso, compra), com espera curta (1,5 s) para juntar marcos seguidos; também ao
   esconder a aba e antes de fechar. No espelho da mesa online não grava nada (quem guarda é o anfitrião; o
   espelho guarda só a cópia do que recebeu, por REDE_MESA). O indicador "salvo às 22:41" fica na barra de cima;
   falha de gravação vira aviso claro (toast e indicador vermelho), nunca silêncio. */
'use strict';

const ARMAZEM = (function () {
  const PONTOS = 8, COPIAS = 4;
  const P_SAVE = typeof SAVE_PREFIXO !== 'undefined' ? SAVE_PREFIXO : 'vaelmor.save.';
  const P_PONTO = 'vaelmor.ponto.', P_MESA = 'vaelmor.mesa.', EMERG = 'vaelmor.emergencia';

  /* ---------- backends ---------- */
  function idb() {
    let db = null;
    const req = r => new Promise((ok, falha) => { r.onsuccess = () => ok(r.result); r.onerror = () => falha(r.error || new Error('IndexedDB')); });
    const tx = (lojas, modo) => db.transaction(lojas, modo);
    return {
      nome: 'IndexedDB', sincrono: false,
      abrir() {
        return new Promise((ok, falha) => {
          const r = indexedDB.open('vaelmor', 1);
          r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains('dados')) d.createObjectStore('dados', { keyPath: 'chave' }); if (!d.objectStoreNames.contains('meta')) d.createObjectStore('meta', { keyPath: 'chave' }); };
          r.onsuccess = () => { db = r.result; ok(); };
          r.onerror = () => falha(r.error || new Error('IndexedDB bloqueado'));
          r.onblocked = () => falha(new Error('IndexedDB bloqueado por outra aba'));
        });
      },
      metas: () => req(tx(['meta'], 'readonly').objectStore('meta').getAll()),
      ler: async chave => { const r = await req(tx(['dados'], 'readonly').objectStore('dados').get(chave)); return r ? r.json : null; },
      gravar(chave, json, meta) {
        return new Promise((ok, falha) => {
          const t = tx(['dados', 'meta'], 'readwrite');
          t.objectStore('dados').put({ chave, json });
          t.objectStore('meta').put(meta);
          t.oncomplete = () => ok(); t.onerror = () => falha(t.error || new Error('falha ao gravar')); t.onabort = () => falha(t.error || new Error('gravação abortada (cota cheia?)'));
        });
      },
      apagar(chave) {
        return new Promise((ok, falha) => { const t = tx(['dados', 'meta'], 'readwrite'); t.objectStore('dados').delete(chave); t.objectStore('meta').delete(chave); t.oncomplete = () => ok(); t.onerror = () => falha(t.error); });
      }
    };
  }
  /* memória: o IndexedDB falso dos testes; falhar() decide se a próxima gravação dá erro */
  function memoria(opc) {
    const dados = new Map(), metas = new Map(); const o = opc || {};
    const talvez = () => { if (o.falhar && o.falhar()) throw new Error('cota cheia (simulado)'); };
    return {
      nome: 'memória', sincrono: false, dados, metasMap: metas,
      abrir: async () => {},
      metas: async () => [...metas.values()].map(m => Object.assign({}, m)),
      ler: async k => (dados.has(k) ? dados.get(k) : null),
      gravar: async (k, json, meta) => { talvez(); dados.set(k, json); metas.set(k, Object.assign({}, meta)); },
      apagar: async k => { dados.delete(k); metas.delete(k); }
    };
  }
  /* localStorage: síncrono; o save principal continua no formato antigo (a chave guarda o JSON do G) */
  function local() {
    const ls = () => (typeof localStorage !== 'undefined' ? localStorage : null);
    const MK = 'vaelmor.meta.';
    return {
      nome: 'localStorage', sincrono: true,
      abrir: async () => {},
      metas: async () => { const out = [], s = ls(); if (!s) return out; for (let i = 0; i < s.length; i++) { const k = s.key(i); if (k && k.startsWith(MK)) { try { out.push(JSON.parse(s.getItem(k))); } catch (e) { /* nada */ } } } return out; },
      ler: async k => { const s = ls(); return s ? s.getItem(k) : null; },
      gravarSinc(k, json, meta) { const s = ls(); if (!s) throw new Error('sem armazenamento'); s.setItem(k, json); s.setItem(MK + k, JSON.stringify(meta)); },
      async gravar(k, json, meta) { this.gravarSinc(k, json, meta); },
      apagar: async k => { const s = ls(); if (s) { s.removeItem(k); s.removeItem(MK + k); } }
    };
  }
  function escolher() {
    try { if (typeof indexedDB !== 'undefined' && indexedDB && typeof indexedDB.open === 'function') return idb(); } catch (e) { /* nada */ }
    return local();
  }

  /* ---------- estado ---------- */
  const A = {
    backend: null, meta: new Map(), pronto: false, falha: null, ultimo: 0, fila: Promise.resolve(),
    aoMudar: [],
    memoria, local, idb,
    usar(b) { A.backend = b; A.pronto = false; A.meta.clear(); },
    ativo: () => !!(A.pronto && A.backend && !A.backend.sincrono),
    /* hora da gravação, sempre crescente (dois pontos no mesmo milissegundo não dividem a chave) */
    _ultT: 0,
    marca() { A._ultT = Math.max(Date.now(), A._ultT + 1); return A._ultT; },
    /* abre o banco, lê o índice e traz os saves antigos do localStorage */
    async iniciar(b) {
      if (b) A.usar(b);
      if (!A.backend) A.backend = escolher();
      try { await A.backend.abrir(); }
      catch (e) { A.falha = 'Não consegui abrir o banco de saves (' + (e && e.message || e) + '). Uso o localStorage.'; A.backend = local(); await A.backend.abrir(); }
      A.meta.clear();
      for (const m of await A.backend.metas()) if (m && m.chave) A.meta.set(m.chave, m);
      A.pronto = true;
      if (!A.backend.sincrono) await A.migrar();
      A.avisarMudanca();
      return A;
    },
    /* resumo de um save para a lista (sem o JSON inteiro) */
    resumo(chave, tipo, s, extra) {
      const L = typeof LOCAIS !== 'undefined' && s && LOCAIS[s.local] ? LOCAIS[s.local].n : (s && s.local) || '';
      return Object.assign({
        chave, tipo, gid: s && s.id, nome: s && s.nome, dia: s ? Math.floor(s.dia || 1) : 1, local: L, final: !!(s && s.final),
        herois: ((s && s.herois) || []).slice(0, 8).map(h => `${h.nome} (${typeof SRD !== 'undefined' && SRD.classes[h.classe] ? SRD.classes[h.classe].n : '?'} ${h.nivel})`),
        quando: Date.now(), salvo: (s && s.salvo) || 0
      }, extra || {});
    },
    async migrar() {
      if (typeof localStorage === 'undefined') return;
      const velhas = [];
      try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && (k.startsWith(P_SAVE) || k === EMERG)) velhas.push(k); } } catch (e) { return; }
      for (const k of velhas) {
        let json = null, s = null;
        try { json = localStorage.getItem(k); s = JSON.parse(json); } catch (e) { continue; }
        if (!s || !s.id || !Array.isArray(s.herois)) continue;
        const chave = P_SAVE + s.id;
        const ja = A.meta.get(chave);
        try {
          if (!ja || (ja.salvo || 0) < (s.salvo || 0)) await A.gravarRegistro(chave, 'principal', json, s, { quando: s.salvo || Date.now(), migrado: 1 });
          localStorage.removeItem(k);
        } catch (e) { A.avisarFalha(e); return; }
      }
    },
    gravarRegistro(chave, tipo, json, s, extra) {
      const meta = A.resumo(chave, tipo, s, extra);
      if (A.backend.sincrono) { A.backend.gravarSinc(chave, json, meta); A.meta.set(chave, meta); A.avisarMudanca(); return Promise.resolve(); }
      const p = A.fila.then(() => A.backend.gravar(chave, json, meta)).then(() => { A.meta.set(chave, meta); A.avisarMudanca(); });
      A.fila = p.catch(() => {});
      return p;
    },
    ler(chave) { return A.backend.ler(chave); },
    async apagar(chave) { await A.backend.apagar(chave); A.meta.delete(chave); A.avisarMudanca(); },
    /* o save principal do G (Salvar.gravar delega para cá): o JSON sai agora, a escrita termina depois */
    gravarJogo(g, json) {
      json = json || JSON.stringify(g);
      const p = A.gravarRegistro(P_SAVE + g.id, 'principal', json, g);
      p.then(() => { A.falha = null; A.ultimo = Date.now(); A.avisarMudanca(); }, e => A.avisarFalha(e));
      return true;
    },
    /* ponto de restauração: guarda e apaga os mais velhos, ficando os 8 últimos da crônica */
    async ponto(g, motivo) {
      const json = JSON.stringify(g);
      const t = A.marca();
      await A.gravarRegistro(P_PONTO + g.id + '.' + t, 'ponto', json, g, { motivo: motivo || '', quando: t });
      await A.rodar(P_PONTO + g.id + '.', PONTOS);
    },
    /* cópia da mesa (só no espelho): o JSON exatamente como veio do anfitrião, mais a tabela de assentos */
    async copiaMesa(gJson, mesa) {
      let s; try { s = JSON.parse(gJson); } catch (e) { return; }
      if (!s || !s.id) return;
      const t = A.marca();
      await A.gravarRegistro(P_MESA + s.id + '.' + t, 'mesa', JSON.stringify({ g: gJson, mesa: mesa || null }), s, { quando: t, anfitriao: mesa && mesa.anfitriao || '' });
      await A.rodar(P_MESA + s.id + '.', COPIAS);
    },
    async rodar(prefixo, max) {
      const lista = [...A.meta.values()].filter(m => m.chave.startsWith(prefixo)).sort((a, b) => b.quando - a.quando);
      for (const m of lista.slice(max)) { try { await A.apagar(m.chave); } catch (e) { /* nada */ } }
    },
    listaSaves() { return [...A.meta.values()].filter(m => m.tipo === 'principal').sort((a, b) => (b.salvo || b.quando) - (a.salvo || a.quando)).map(m => ({ chave: m.chave, nome: m.nome, dia: m.dia, herois: m.herois, quando: m.salvo || m.quando, final: m.final, gid: m.gid })); },
    pontos(gid) { return [...A.meta.values()].filter(m => m.tipo === 'ponto' && (!gid || m.gid === gid)).sort((a, b) => b.quando - a.quando); },
    copias(gid) { return [...A.meta.values()].filter(m => m.tipo === 'mesa' && (!gid || m.gid === gid)).sort((a, b) => b.quando - a.quando); },
    /* apagar a crônica: o principal, os pontos e as cópias */
    async apagarJogo(chave) {
      const m = A.meta.get(chave); const gid = m ? m.gid : String(chave).slice(P_SAVE.length);
      for (const x of [...A.meta.values()]) if (x.chave === chave || (gid && x.gid === gid && x.tipo !== 'principal')) { try { await A.apagar(x.chave); } catch (e) { /* nada */ } }
    },
    avisarFalha(e) {
      A.falha = 'O jogo não conseguiu salvar: ' + (e && e.message || e) + '. Exporte o save pelo menu para não perder o progresso.';
      try { if (typeof console !== 'undefined') console.error('ARMAZEM:', e); } catch (x) { /* nada */ }
      try { if (typeof UI !== 'undefined' && UI.toast) UI.toast(A.falha, 'mau'); } catch (x) { /* nada */ }
      A.avisarMudanca();
    },
    avisarMudanca() { for (const f of A.aoMudar) { try { f(); } catch (e) { /* nada */ } } },
    /* cópia de emergência síncrona (pagehide): o IndexedDB pode não terminar antes de a aba fechar */
    emergencia(g) { try { if (typeof localStorage !== 'undefined' && g) localStorage.setItem(EMERG, JSON.stringify(g)); } catch (e) { /* não coube: fica o último save */ } },
    P_SAVE, P_PONTO, P_MESA
  };
  return A;
})();

/* ---------- Save automático ---------- */
const AUTOSAVE = {
  INTERVALO: 120000, ESPERA: 1500, ENTRE_PONTOS: 60000,
  relogio: { agora: () => Date.now(), depois: (f, ms) => setTimeout(f, ms), cancelar: id => clearTimeout(id), cada: (f, ms) => (typeof setInterval === 'function' ? setInterval(f, ms) : 0) },
  _t: 0, _ponto: false, _motivo: '', _ultPonto: 0, _ultJson: '', _ligado: false, gravacoes: 0, pontos: 0,
  podeSalvar() {
    if (typeof G === 'undefined' || !G) return false;
    try { if (typeof REDE_MESA !== 'undefined' && REDE_MESA.papel() === 'espelho') return false; } catch (e) { /* nada */ }
    return true;
  },
  /* um marco do jogo: grava depois de uma espera curta; marcos seguidos viram uma gravação só */
  marco(motivo, ponto) {
    if (!AUTOSAVE.podeSalvar()) return;
    AUTOSAVE._motivo = motivo || AUTOSAVE._motivo;
    AUTOSAVE._ponto = AUTOSAVE._ponto || !!ponto;
    if (AUTOSAVE._t) AUTOSAVE.relogio.cancelar(AUTOSAVE._t);
    AUTOSAVE._t = AUTOSAVE.relogio.depois(() => { AUTOSAVE._t = 0; AUTOSAVE.agora(AUTOSAVE._motivo, AUTOSAVE._ponto); }, AUTOSAVE.ESPERA);
  },
  agora(motivo, ponto) {
    AUTOSAVE._ponto = false; const m = motivo || ''; AUTOSAVE._motivo = '';
    if (!AUTOSAVE.podeSalvar()) return false;
    const ok = Salvar.gravar();
    AUTOSAVE.gravacoes++;
    AUTOSAVE._ultJson = AUTOSAVE.assinatura();
    const t = AUTOSAVE.relogio.agora();
    if (ponto && typeof ARMAZEM !== 'undefined' && ARMAZEM.pronto && t - AUTOSAVE._ultPonto >= AUTOSAVE.ENTRE_PONTOS) {
      AUTOSAVE._ultPonto = t; AUTOSAVE.pontos++;
      ARMAZEM.ponto(G, m).catch(e => ARMAZEM.avisarFalha(e));
    }
    return ok;
  },
  /* o que mudou desde a última gravação (barato: o tamanho do log e o dia, mais o estado da luta e da cena) */
  assinatura() { try { return [G.id, G.dia, G.log.length, G.local, G.cena && G.cena.no, G.combate && G.combate.rodada, (G.mesa || []).length, G.herois.map(h => h.pv + ':' + h.xp).join(',')].join('|'); } catch (e) { return ''; } },
  relogioTick() {
    if (!AUTOSAVE.podeSalvar()) return;
    if (AUTOSAVE.assinatura() === AUTOSAVE._ultJson) return;
    AUTOSAVE.agora('a cada 2 minutos', true);
  },
  /* embrulha uma função global ou um método: chama o original e marca */
  _embrulhar(obj, nome, motivo, ponto) {
    if (!obj || typeof obj[nome] !== 'function' || obj[nome]._autosave) return;
    const f = obj[nome];
    const g = function () { const r = f.apply(this, arguments); try { AUTOSAVE.marco(motivo, ponto); } catch (e) { /* nada */ } return r; };
    g._autosave = true; obj[nome] = g;
  },
  ligar() {
    if (AUTOSAVE._ligado) return;
    AUTOSAVE._ligado = true;
    const E = AUTOSAVE._embrulhar;
    if (typeof BATALHA !== 'undefined') E(BATALHA, 'sair', 'fim de luta', true);
    if (typeof CENA !== 'undefined') E(CENA, 'fim', 'fim de cena', false);
    if (typeof VIAGEM !== 'undefined') E(VIAGEM, 'chegar', 'chegada de viagem', true);
    if (typeof NIVEL !== 'undefined') E(NIVEL, 'confirmar', 'subida de nível', true);
    if (typeof LOJA !== 'undefined') { E(LOJA, 'comprar', 'compra', false); E(LOJA, 'comprarEstoque', 'compra', false); }
    /* descansos são funções globais (o mesa.js já embrulha o descansoLongo; este vem por cima) */
    if (typeof descansoLongo === 'function' && !descansoLongo._autosave) { const f = descansoLongo; const g = function () { const r = f.apply(this, arguments); AUTOSAVE.marco('descanso longo', true); return r; }; g._autosave = true; g._mesa = f._mesa; descansoLongo = g; } // eslint-disable-line no-global-assign
    if (typeof descansoCurto === 'function' && !descansoCurto._autosave) { const f = descansoCurto; const g = function () { const r = f.apply(this, arguments); AUTOSAVE.marco('descanso curto', false); return r; }; g._autosave = true; descansoCurto = g; } // eslint-disable-line no-global-assign
    AUTOSAVE.relogio.cada(AUTOSAVE.relogioTick, AUTOSAVE.INTERVALO);
    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && AUTOSAVE.podeSalvar()) { AUTOSAVE.agora('aba escondida', false); ARMAZEM.emergencia(G); } });
    }
    if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('pagehide', () => { if (AUTOSAVE.podeSalvar()) { AUTOSAVE.agora('antes de fechar', false); ARMAZEM.emergencia(G); } });
  }
};

/* ---------- Indicador "salvo às 22:41" e a janela dos pontos de restauração ---------- */
const GUARDA_UI = {
  hora: t => { try { return new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } },
  dataHora: t => { try { return new Date(t).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } },
  css() {
    if (typeof document === 'undefined' || !document.head || document.getElementById('guarda_css')) return;
    const s = document.createElement('style'); s.id = 'guarda_css';
    s.textContent = `.salvo-ind{font-family:var(--f-sc,sans-serif);font-size:.72rem;color:var(--osso3,#7f7464);letter-spacing:.03em;white-space:nowrap}
.salvo-ind.falhou{color:#e8553a;font-weight:700}
.pontos-lista{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.pontos-lista li{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;border:1px solid var(--linha,#3b322b);padding:8px 10px;background:rgba(0,0,0,.18)}
.pontos-lista li b{font-family:var(--f-titulo,serif);font-weight:400}
.pontos-lista .mini{display:block}`;
    document.head.appendChild(s);
  },
  /* entra no UI.posRender: escreve o indicador na barra de cima do jogo */
  indicador() {
    if (typeof document === 'undefined' || !document.querySelector || typeof UI === 'undefined' || UI.tela !== 'jogo') return;
    const barra = document.querySelector('.topo .estado');
    if (!barra || typeof barra.insertBefore !== 'function') return;
    GUARDA_UI.css();
    let el = barra.querySelector('.salvo-ind');
    if (!el) { el = document.createElement('span'); el.className = 'salvo-ind'; barra.insertBefore(el, barra.firstChild); }
    let txt = '', titulo = '', falhou = false;
    let espelho = false; try { espelho = typeof REDE_MESA !== 'undefined' && REDE_MESA.papel() === 'espelho'; } catch (e) { /* nada */ }
    if (espelho) { txt = 'quem salva é o anfitrião'; titulo = 'Na mesa online, o save é do anfitrião. Este navegador guarda só uma cópia do que recebe.'; }
    else if (ARMAZEM.falha) { txt = 'não salvou!'; titulo = ARMAZEM.falha; falhou = true; }
    else if (G && G.salvo) { txt = 'salvo às ' + GUARDA_UI.hora(G.salvo); titulo = `Salvo sozinho a cada 2 minutos e nos marcos do jogo${ARMAZEM.backend ? ' (' + ARMAZEM.backend.nome + ')' : ''}.`; }
    el.textContent = txt; el.title = titulo; el.classList.toggle('falhou', falhou);
  },
  /* os pontos de restauração (e as cópias da mesa) de uma crônica */
  abrir(gid) {
    GUARDA_UI.css();
    const lista = ARMAZEM.pontos(gid), copias = ARMAZEM.copias(gid);
    const li = (m, rot) => `<li><div><b>${U.esc(m.nome || 'Crônica')}</b><span class="mini">${U.esc(GUARDA_UI.dataHora(m.quando))} · dia ${m.dia}${m.local ? ' · ' + U.esc(m.local) : ''}${m.motivo ? ' · ' + U.esc(m.motivo) : ''}${rot ? ' · ' + rot : ''}</span></div><div class="botoes"><button data-a="sv_carregar" data-v="${U.esc(m.chave)}">Carregar</button><button class="sec" data-a="sv_exportar" data-v="${U.esc(m.chave)}">Exportar</button></div></li>`;
    UI.modal({ t: 'Pontos de restauração', k: 'largo', html: () => `<p class="mini">O jogo guarda sozinho os últimos ${8} pontos de cada crônica (a cada 2 minutos e nos marcos: fim de luta, chegada de viagem, subida de nível, descanso longo). Carregar um ponto não apaga os outros.</p>
      ${lista.length ? `<ul class="pontos-lista">${lista.map(m => li(m)).join('')}</ul>` : '<p class="mini">Nenhum ponto ainda. Eles aparecem depois do primeiro marco ou de 2 minutos de jogo.</p>'}
      ${copias.length ? `<h3>Cópias da mesa online</h3><p class="mini">O que este navegador recebeu do anfitrião, como veio.</p><ul class="pontos-lista">${copias.map(m => li(m, m.anfitriao ? 'mesa de ' + U.esc(m.anfitriao) : 'mesa online')).join('')}</ul>` : ''}
      <div class="botoes"><button class="sec" data-a="importar">Importar arquivo</button><button class="sec" data-a="fechar_modal">Voltar</button></div>` });
  },
  async carregar(chave) {
    let json = null;
    try { json = await ARMAZEM.ler(chave); } catch (e) { json = null; }
    let s = null;
    try { s = JSON.parse(json); if (s && s.g && typeof s.g === 'string') s = JSON.parse(s.g); } catch (e) { s = null; }
    if (!s || !Salvar.abrir(s)) { UI.toast('Esse ponto não abriu.', 'mau'); return; }
    UI.modais = []; UI.tela = G.final ? 'final' : 'jogo'; UI.aba = 'local'; if (G.combate) CB.st = G.combate;
    Salvar.gravar();
    UI.render(); UI.toast('Ponto de restauração carregado.', 'bom');
  },
  async exportar(chave) {
    let json = null;
    try { json = await ARMAZEM.ler(chave); const s = JSON.parse(json); if (s && s.g) json = s.g; } catch (e) { json = null; }
    if (!json) { UI.toast('Não achei esse ponto.', 'mau'); return; }
    const cod = 'VAELMOR1:' + btoa(unescape(encodeURIComponent(json)));
    try {
      const blob = new Blob([cod], { type: 'text/plain' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      const m = ARMAZEM.meta.get(chave) || {};
      a.download = `${String(m.nome || 'cronica').replace(/[^\w\- ]+/g, '').trim() || 'cronica'} dia ${m.dia || ''}.vaelmor`;
      document.body.appendChild(a); a.click(); a.remove();
    } catch (e) { UI.toast('Este ambiente não permite baixar.', 'mau'); }
  }
};

if (typeof ACOES2 !== 'undefined') Object.assign(ACOES2, {
  sv_pontos(v) { GUARDA_UI.abrir(v || (G && G.id)); },
  sv_carregar(v) { GUARDA_UI.carregar(v); },
  sv_exportar(v) { GUARDA_UI.exportar(v); }
});
if (typeof UI !== 'undefined' && Array.isArray(UI.posRender)) UI.posRender.push(GUARDA_UI.indicador);
ARMAZEM.aoMudar.push(() => { try { GUARDA_UI.indicador(); } catch (e) { /* nada */ } });
/* na tela de título, a lista de crônicas se redesenha quando o banco termina de abrir ou migrar (sem janela aberta) */
ARMAZEM.aoMudar.push(() => {
  if (typeof UI === 'undefined' || UI.tela !== 'titulo' || (UI.modais || []).length || GUARDA_UI._tTitulo || typeof setTimeout !== 'function') return;
  GUARDA_UI._tTitulo = setTimeout(() => {
    GUARDA_UI._tTitulo = 0;
    if (UI.tela !== 'titulo' || (UI.modais || []).length) return;
    try { UI.render(); if (UI.arteTitulo) UI.arteTitulo(); } catch (e) { /* nada */ }
  }, 250);
});
AUTOSAVE.ligar();
