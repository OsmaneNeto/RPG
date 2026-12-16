/* Crônicas de Vaelmor — REDE: o transporte da mesa online (docs/MESA_ONLINE.md, ADRs 0012 a 0015).
   Só APIs do navegador, sem biblioteca de terceiros e sem servidor próprio:
     - código da sala com mais de 60 bits (5 palavras e 2 números de 4 algarismos, crypto.getRandomValues);
     - cifra AES-GCM (WebCrypto), com a chave tirada do código por PBKDF2, e o tópico do ntfy tirado de um hash
       do código (o código cru nunca sai da máquina);
     - compressão com CompressionStream (nativo) e quadros de até 16 mil caracteres, remontados do outro lado
       com limites de tamanho (o anfitrião não aceita compressão vinda de espelho: nada de bomba de deflate);
     - transportes com a mesma interface: "memoria" (testes), "local" (BroadcastChannel, duas abas da mesma
       máquina) e "webrtc" (DataChannel P2P em estrela, sinalização pelo ntfy.sh ou por códigos colados à mão).

   Interface de um transporte bruto (texto por par):
     t.iniciar({ abriu(par), texto(par, s), caiu(par, motivo), aviso(txt) }) -> Promise
     t.enviar(par, s) · t.desligar(par) · t.fechar() · t.papel ('anfitriao' | 'espelho')
   O canal (REDE.canal) põe por cima o JSON, a compressão, os quadros, a ordem por par e o batimento
   (ping a cada 3 s; 15 s sem nada = caiu). O espelho fala sempre com o par 'anfitriao'. */
'use strict';

const REDE = (function () {
  const VERSAO = 1;
  const QUADRO = 16000;          // caracteres por quadro
  const COMPRIMIR_ACIMA = 4096;   // mensagens menores vão em texto puro
  const PING = 3000, SILENCIO = 15000;
  const STUN = ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302', 'stun:stun.cloudflare.com:3478'];

  /* relógio trocável (os testes usam o do Node) */
  const relogio = {
    agora: () => Date.now(),
    depois: (f, ms) => setTimeout(f, ms),
    cancelar: id => clearTimeout(id),
    cada: (f, ms) => (typeof setInterval === 'function' ? setInterval(f, ms) : 0),
    parar: id => { if (typeof clearInterval === 'function') clearInterval(id); }
  };

  /* ---------- Utilidades ---------- */
  function utf8(s) {
    if (typeof TextEncoder === 'function') return new TextEncoder().encode(s);
    const b = unescape(encodeURIComponent(s)); const out = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) out[i] = b.charCodeAt(i);
    return out;
  }
  function deUtf8(bytes) {
    if (typeof TextDecoder === 'function') return new TextDecoder().decode(bytes);
    let s = ''; for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return decodeURIComponent(escape(s));
  }
  function b64(bytes) {
    let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s);
  }
  function deB64(s) { const b = atob(s); const out = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) out[i] = b.charCodeAt(i); return out; }
  const b64url = bytes => b64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  function deB64url(s) { s = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return deB64(s); }
  function juntar(partes) { let n = 0; for (const p of partes) n += p.length; const out = new Uint8Array(n); let i = 0; for (const p of partes) { out.set(p, i); i += p.length; } return out; }
  function cripto() { return typeof crypto !== 'undefined' && crypto && crypto.getRandomValues ? crypto : null; }
  function aleatorio(n) {
    const c = cripto();
    if (!c) throw new Error('Este navegador não tem gerador seguro de números (crypto.getRandomValues).');
    return c.getRandomValues(new Uint8Array(n));
  }
  const hex = bytes => Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
  const idAleatorio = (n = 12) => hex(aleatorio(n));
  /* FNV-1a de 32 bits: confere a cópia do estado (não é segurança) */
  function fnv(s) {
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
    return (h >>> 0).toString(16).padStart(8, '0');
  }
  async function sha256(texto) {
    const c = cripto();
    if (!c || !c.subtle) throw new Error('Sem WebCrypto: abra o jogo por https (ou localhost).');
    return new Uint8Array(await c.subtle.digest('SHA-256', utf8(texto)));
  }

  /* ---------- Compressão (CompressionStream) ---------- */
  const temCompressao = () => typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';
  async function passar(bytes, fluxo, limite) {
    const w = fluxo.writable.getWriter();
    w.write(bytes).catch(() => {}); w.close().catch(() => {});
    const r = fluxo.readable.getReader();
    const partes = []; let total = 0;
    for (;;) {
      const { value, done } = await r.read();
      if (done) break;
      total += value.length;
      if (limite && total > limite) { try { await r.cancel(); } catch (e) { /* nada */ } throw new Error('mensagem grande demais depois de descomprimir'); }
      partes.push(value);
    }
    return juntar(partes);
  }
  const comprimir = bytes => passar(bytes, new CompressionStream('deflate-raw'));
  const descomprimir = (bytes, limite) => passar(bytes, new DecompressionStream('deflate-raw'), limite);

  /* ---------- Código da sala, tópico e cifra ---------- */
  /* 256 palavras (8 bits cada), sem acento, para ditar ou digitar sem erro */
  const PALAVRAS = ('abismo adaga agulha alcova aldeia alma altar ambar ancora anel anjo arado arame arauto arco areia '
    + 'arpao astro aurora aveia azeite bacia bainha balde banco bando barca barro basalto bastao beco bispo '
    + 'bode bosque bota brasa brejo broche bruma bruxa cabra cadeia cajado calice campo canela canto capela '
    + 'capuz carvao casca castelo caveira cedro cego cela cera chave chifre cinza cipreste cisne clava cobre '
    + 'colina cometa coroa corrente corvo costa cova cripta cruz dado dente deserto duna eclipse elmo enxada '
    + 'escudo espada espelho espinho estrela faca facho falcao farol fenda ferro figo flauta flecha floresta foice '
    + 'fogo fonte forca forja fosso freixo fumo funil galho ganso garra gelo gralha granito gruta harpa '
    + 'hera hidra ilha incenso jarro junco lacre lago lama lamina lanterna lapide lebre leme lenha leque '
    + 'lobo lodo lontra lua luva machado malva manto mapa marfim martelo mastro medalha mel menir mina '
    + 'moeda moinho monge morcego mortalha musgo nabo navalha neblina ninho nogueira nuvem obelisco oleo olmo onda '
    + 'orvalho osso ouro ovelha pacto palha pantano papiro pedra pena picareta pinho poco ponte porco portao '
    + 'prata prego punhal quartzo queijo raiz rato relva remo rio rocha roda rosa runa sal salgueiro '
    + 'sangue selo serpente sino sombra sopa tambor tear teia telha tigela tinta tocha toco torre touro '
    + 'trigo trono tumulo urso urtiga urze vale vela veneno verme vespa vinho viola vulto zimbro abelha '
    + 'agave alho ametista anta argila aspide atalaia avelã azinheira baleia barril besouro bigorna bolota brasao cachimbo '
    + 'caldeira camelo caneca cardo carroca cavalo cervo cigarra cinzel coruja cutelo dragao enigma escama garrafa gaviao')
    .replace(/ã/g, 'a').split(/\s+/).filter(Boolean);
  /* formato: palavra-palavra-1234-palavra-palavra-5678-palavra = 5 × 8 + 2 × log2(10000) ≈ 66,6 bits */
  const FORMA = ['p', 'p', 'n', 'p', 'p', 'n', 'p'];
  function numero4() {
    for (;;) { const b = aleatorio(2); const v = (b[0] << 8) | b[1]; if (v < 60000) return String(v % 10000).padStart(4, '0'); }
  }
  function gerarCodigo() {
    return FORMA.map(f => (f === 'p' ? PALAVRAS[aleatorio(1)[0]] : numero4())).join('-');
  }
  /* devolve o código na forma canônica, ou null; aceita espaços, maiúsculas e acentos */
  function normalizarCodigo(txt) {
    const s = String(txt == null ? '' : txt).normalize('NFD').replace(/[\u0300-\u036F]/g, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    const p = s.split('-');
    if (p.length !== FORMA.length) return null;
    for (let i = 0; i < p.length; i++) {
      if (FORMA[i] === 'p' && !PALAVRAS.includes(p[i])) return null;
      if (FORMA[i] === 'n') { if (!/^\d{1,4}$/.test(p[i])) return null; p[i] = p[i].padStart(4, '0'); }
    }
    return p.join('-');
  }
  const bitsDoCodigo = () => 5 * Math.log2(PALAVRAS.length) + 2 * Math.log2(10000);
  /* a sala: tópico público (hash do código) e chave AES-GCM (PBKDF2 do código) */
  async function derivarSala(codigo) {
    const cod = normalizarCodigo(codigo);
    if (!cod) throw new Error('Código de sala inválido.');
    const c = cripto();
    if (!c || !c.subtle) throw new Error('Sem WebCrypto: abra o jogo por https (ou localhost).');
    const topico = 'vaelmor-' + hex((await sha256('vaelmor-topico-v1|' + cod)).subarray(0, 16));
    const base = await c.subtle.importKey('raw', utf8(cod), 'PBKDF2', false, ['deriveKey']);
    const chave = await c.subtle.deriveKey({ name: 'PBKDF2', salt: utf8('vaelmor-mesa-online-v1|sal'), iterations: 150000, hash: 'SHA-256' },
      base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    return { codigo: cod, topico, chave };
  }
  /* cifra um objeto: JSON, comprimido se der, AES-GCM com IV aleatório de 12 bytes; o tópico entra como AAD */
  async function cifrar(chave, obj, aad) {
    const c = cripto();
    let dados = utf8(JSON.stringify(obj)), z = 0;
    if (temCompressao() && dados.length > 200) { dados = await comprimir(dados); z = 1; }
    const iv = aleatorio(12);
    const ct = new Uint8Array(await c.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: utf8(aad || '') }, chave, dados));
    return 'v1.' + z + '.' + b64url(juntar([iv, ct]));
  }
  async function decifrar(chave, txt, aad, limite = 65536) {
    try {
      const m = /^v1\.([01])\.([A-Za-z0-9_-]{20,12000})$/.exec(String(txt || ''));
      if (!m) return null;
      const tudo = deB64url(m[2]);
      const c = cripto();
      const claro = new Uint8Array(await c.subtle.decrypt({ name: 'AES-GCM', iv: tudo.subarray(0, 12), additionalData: utf8(aad || '') }, chave, tudo.subarray(12)));
      const bytes = m[1] === '1' ? await descomprimir(claro, limite) : claro;
      if (bytes.length > limite) return null;
      const obj = JSON.parse(deUtf8(bytes));
      return obj && typeof obj === 'object' && !Array.isArray(obj) ? obj : null;
    } catch (e) { return null; }
  }

  /* ---------- Canal: JSON, compressão, quadros, ordem, batimento e medidas ---------- */
  /* limites: { maxChars (por mensagem remontada), maxQuadros, aceitaZ, maxBytesZ }
     Medidas por par (ping "P<seq>.<t>" a cada 3 s, o outro lado devolve "Q<seq>.<t>"): rtt e jitter em média móvel,
     perda = pings sem resposta em 9 s, entre os últimos 20. eventos.medida(par, m) a cada resposta ou perda. */
  function canal(transporte, eventos, limites) {
    const L = Object.assign({ maxChars: 64 * 1024, maxQuadros: 8, aceitaZ: false, maxBytesZ: 0, comprimir: true, limitePar: null }, limites || {});
    const lim = id => { const o = L.limitePar ? L.limitePar(id) : null; return o ? Object.assign({}, L, o) : L; };
    const pares = new Map();   // par -> { envio, rec, partes, visto, enviado, pings, hist, rtt, jitter, ultima }
    let seq = 0, vigia = 0, fechado = false, nPing = 0;
    const par = id => { let p = pares.get(id); if (!p) { p = { envio: Promise.resolve(), rec: Promise.resolve(), partes: new Map(), visto: relogio.agora(), enviado: relogio.agora(), pingEm: 0, pings: new Map(), hist: [], rtt: null, jitter: 0, ultima: null, recebidos: 0, enviados: 0 }; pares.set(id, p); } return p; };
    const medidasDe = p => { const perdidos = p.hist.filter(x => x === 0).length; return { rtt: p.rtt == null ? null : Math.round(p.rtt), jitter: Math.round(p.jitter), perda: p.hist.length ? perdidos / p.hist.length : 0, amostras: p.hist.length, visto: p.visto, recebidos: p.recebidos, enviados: p.enviados }; };
    function aoPong(id, p, s) {
      const m = /^Q(\d{1,9})\.(\d{1,15})$/.exec(s);
      if (!m || !p.pings.has(+m[1])) return;
      p.pings.delete(+m[1]);
      const amostra = Math.max(0, relogio.agora() - +m[2]);
      p.jitter = p.ultima == null ? 0 : 0.7 * p.jitter + 0.3 * Math.abs(amostra - p.ultima);
      p.ultima = amostra;
      p.rtt = p.rtt == null ? amostra : 0.7 * p.rtt + 0.3 * amostra;
      p.hist.push(1); if (p.hist.length > 20) p.hist.shift();
      if (eventos.medida) eventos.medida(id, medidasDe(p));
    }
    function cru(id, s) { const p = pares.get(id); if (p) { p.enviado = relogio.agora(); p.enviados++; } try { return transporte.enviar(id, s); } catch (e) { return false; } }
    async function montar(obj) {
      const s = JSON.stringify(obj);
      if (L.comprimir && s.length > COMPRIMIR_ACIMA && temCompressao()) { try { return 'Z' + b64(await comprimir(utf8(s))); } catch (e) { /* manda puro */ } }
      return 'J' + s;
    }
    function enviar(id, obj) {
      if (fechado) return Promise.resolve(false);
      const p = par(id);
      p.envio = p.envio.then(async () => {
        const corpo = await montar(obj);
        const n = Math.max(1, Math.ceil(corpo.length / QUADRO));
        const mid = (seq = (seq + 1) % 1e9).toString(36);
        for (let i = 0; i < n; i++) {
          if (transporte.cheio && transporte.cheio(id)) await esperarVazio(id);
          if (cru(id, `M${mid},${i},${n}|${corpo.slice(i * QUADRO, (i + 1) * QUADRO)}`) === false) return false;
        }
        return true;
      }).catch(() => false);
      return p.envio;
    }
    function esperarVazio(id) {
      return new Promise(res => { let n = 0; const olha = () => { if (!transporte.cheio(id) || ++n > 200) res(); else relogio.depois(olha, 50); }; olha(); });
    }
    function aoTexto(id, s) {
      if (fechado) return;
      const p = par(id);
      p.visto = relogio.agora(); p.recebidos++;
      if (typeof s !== 'string' || !s) return;
      if (s[0] === 'P' && s.length < 40) { if (/^P\d{1,9}\.\d{1,15}$/.test(s)) cru(id, 'Q' + s.slice(1)); return; }
      if (s[0] === 'Q' && s.length < 40) { aoPong(id, p, s); return; }
      const m = /^M([0-9a-z]{1,8}),(\d{1,5}),(\d{1,5})\|/.exec(s.slice(0, 32));
      if (!m) return;
      const i = +m[2], n = +m[3], LP = lim(id);
      if (n < 1 || n > LP.maxQuadros || i >= n) { if (eventos.abuso) eventos.abuso(id, 'quadros demais'); return; }
      const corpo = s.slice(m[0].length);
      let msg;
      if (n === 1) msg = corpo;
      else {
        let pt = p.partes.get(m[1]);
        if (!pt) {
          if (p.partes.size >= 4) p.partes.delete(p.partes.keys().next().value);
          pt = { n, recebidos: 0, lista: new Array(n), tam: 0, t: relogio.agora() };
          p.partes.set(m[1], pt);
        }
        if (pt.n !== n || pt.lista[i] !== undefined) return;
        pt.lista[i] = corpo; pt.recebidos++; pt.tam += corpo.length;
        if (pt.tam > LP.maxChars + 16) { p.partes.delete(m[1]); if (eventos.abuso) eventos.abuso(id, 'mensagem grande demais'); return; }
        if (pt.recebidos < n) return;
        p.partes.delete(m[1]);
        msg = pt.lista.join('');
      }
      if (msg.length > LP.maxChars + 1) { if (eventos.abuso) eventos.abuso(id, 'mensagem grande demais'); return; }
      p.rec = p.rec.then(async () => {
        let json;
        if (msg[0] === 'J') json = msg.slice(1);
        else if (msg[0] === 'Z') {
          if (!LP.aceitaZ) { if (eventos.abuso) eventos.abuso(id, 'compressão recusada'); return; }
          json = deUtf8(await descomprimir(deB64(msg.slice(1)), LP.maxBytesZ || 64 * 1024 * 1024));
        } else return;
        let obj;
        try { obj = JSON.parse(json); } catch (e) { if (eventos.abuso) eventos.abuso(id, 'JSON inválido'); return; }
        if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return;
        try { eventos.mensagem(id, obj); } catch (e) { if (typeof console !== 'undefined') console.error('REDE:', e); }
      }).catch(e => { if (eventos.abuso) eventos.abuso(id, String(e && e.message || e)); });
    }
    function batimento() {
      const agora = relogio.agora();
      for (const [id, p] of pares) {
        if (agora - p.visto > SILENCIO) { pares.delete(id); try { transporte.desligar(id); } catch (e) { /* nada */ } if (eventos.caiu) eventos.caiu(id, 'silêncio'); continue; }
        let perdeu = false;
        for (const [k, t] of p.pings) if (agora - t > 9000) { p.pings.delete(k); p.hist.push(0); if (p.hist.length > 20) p.hist.shift(); perdeu = true; }
        if (perdeu && eventos.medida) eventos.medida(id, medidasDe(p));
        if (agora - p.pingEm >= PING - 50) { p.pingEm = agora; const k = (nPing = (nPing + 1) % 1e9); p.pings.set(k, agora); cru(id, `P${k}.${agora}`); }
        for (const [k, pt] of p.partes) if (agora - pt.t > 30000) p.partes.delete(k);
      }
    }
    const api = {
      transporte,
      enviar,
      pares: () => [...pares.keys()],
      tem: id => pares.has(id),
      medidas: id => { const p = pares.get(id); return p ? medidasDe(p) : null; },
      /* o detalhe do WebRTC (getStats), quando o transporte tem */
      estatisticas: id => (transporte.estatisticas ? transporte.estatisticas(id) : Promise.resolve(null)),
      desligar(id) { pares.delete(id); try { transporte.desligar(id); } catch (e) { /* nada */ } },
      fechar() { fechado = true; relogio.parar(vigia); for (const id of pares.keys()) { try { transporte.desligar(id); } catch (e) { /* nada */ } } pares.clear(); try { transporte.fechar(); } catch (e) { /* nada */ } },
      async iniciar() {
        vigia = relogio.cada(batimento, 1000);
        await transporte.iniciar({
          abriu: id => { if (fechado) return; par(id); if (eventos.abriu) eventos.abriu(id); },
          texto: aoTexto,
          caiu: (id, motivo) => { if (!pares.has(id)) return; pares.delete(id); if (eventos.caiu) eventos.caiu(id, motivo); },
          aviso: t => { if (eventos.aviso) eventos.aviso(t); }
        });
      },
      batimento
    };
    return api;
  }

  /* ---------- Transporte "memoria": uma central em memória (testes no Node) ----------
     opc: { latencia (ms, só ida), perda (0 a 1, só os textos), relogio } — simula a internet ruim */
  function criarCentral(opc) {
    const cfg = Object.assign({ latencia: 0, perda: 0 }, opc || {});
    const rel = cfg.relogio || relogio;
    const pontos = new Map(); // id -> { papel, ev }
    let anfitriao = null;
    const entregar = (id, fn, atraso) => {
      const vai = () => { const p = pontos.get(id); if (p) fn(p.ev); };
      if (atraso > 0) rel.depois(vai, atraso); else Promise.resolve().then(vai);
    };
    /* o aviso de queda vai mesmo para quem acabou de sair da central (o "ev" é guardado agora, não na entrega) */
    const avisarQueda = (id, de, motivo) => { const p = pontos.get(id); if (p) Promise.resolve().then(() => p.ev.caiu(de, motivo)); };
    return {
      conectar(id, papel, ev) {
        pontos.set(id, { papel, ev });
        if (papel === 'anfitriao') { anfitriao = id; return true; }
        if (!anfitriao || !pontos.has(anfitriao)) return false;
        entregar(anfitriao, e => e.abriu(id));
        entregar(id, e => e.abriu('anfitriao'));
        return true;
      },
      enviar(de, para, s) {
        const alvo = para === 'anfitriao' ? anfitriao : para;
        if (!pontos.has(alvo) || !pontos.has(de)) return false;
        const origem = pontos.get(de).papel === 'anfitriao' ? 'anfitriao' : de;
        /* a perda só vale para os pings (a ordem dos quadros de dados é garantida, como no DataChannel) */
        if (cfg.perda > 0 && /^[PQ]\d/.test(s) && Math.random() < cfg.perda) return true;
        entregar(alvo, e => e.texto(origem, s), cfg.latencia);
        return true;
      },
      configurar(o) { Object.assign(cfg, o || {}); },
      desligar(id, outro) {
        /* derruba a ligação entre "id" e "outro" (o espelho e o anfitrião), avisando os dois lados */
        const a = pontos.get(id);
        if (!a) return;
        if (a.papel === 'anfitriao') { if (pontos.has(outro)) { avisarQueda(outro, 'anfitriao', 'desligado'); avisarQueda(id, outro, 'desligado'); pontos.delete(outro); } }
        else { avisarQueda(anfitriao, id, 'desligado'); avisarQueda(id, 'anfitriao', 'desligado'); pontos.delete(id); }
      },
      sair(id) {
        const a = pontos.get(id); if (!a) return;
        if (a.papel === 'anfitriao') { for (const [k, p] of pontos) if (k !== id) entregar(k, e => e.caiu('anfitriao', 'anfitrião saiu')); anfitriao = null; }
        else avisarQueda(anfitriao, id, 'saiu');
        pontos.delete(id);
      },
      pontos
    };
  }
  function transporteMemoria(central, papel) {
    const meuId = papel === 'anfitriao' ? 'anfitriao' : 'e' + idAleatorio(6);
    return {
      tipo: 'memoria', papel, meuId,
      iniciar(ev) {
        const ok = central.conectar(meuId, papel, ev);
        if (!ok) ev.aviso('Ninguém abriu esta mesa ainda.');
        return Promise.resolve();
      },
      enviar: (par, s) => central.enviar(meuId, par, s),
      desligar: par => central.desligar(meuId, par),
      fechar: () => central.sair(meuId)
    };
  }

  /* ---------- Transporte "local": BroadcastChannel (duas abas da mesma máquina, sem internet) ---------- */
  function transporteLocal(sala, papel) {
    const meuId = papel === 'anfitriao' ? 'anfitriao' : 'e' + idAleatorio(6);
    let bc = null, ev = null, tOla = 0;
    const conhecidos = new Set();
    const nome = 'vaelmor-mesa-' + sala.topico;
    const post = m => { try { bc.postMessage(m); return true; } catch (e) { return false; } };
    return {
      tipo: 'local', papel, meuId,
      iniciar(eventos) {
        ev = eventos;
        if (typeof BroadcastChannel !== 'function') { ev.aviso('Este navegador não tem BroadcastChannel.'); return Promise.resolve(); }
        bc = new BroadcastChannel(nome);
        bc.onmessage = e => {
          const m = e.data;
          if (!m || typeof m !== 'object' || typeof m.de !== 'string' || m.de.length > 40) return;
          if (papel === 'anfitriao') {
            if (m.de === 'anfitriao') return;
            if (m.t === 'ola') { if (!conhecidos.has(m.de)) { conhecidos.add(m.de); ev.abriu(m.de); } post({ t: 'oi', de: 'anfitriao', para: m.de }); return; }
            if (!conhecidos.has(m.de)) return;
            if (m.t === 'tchau') { conhecidos.delete(m.de); ev.caiu(m.de, 'saiu'); return; }
            if (m.t === 'd' && typeof m.s === 'string') ev.texto(m.de, m.s);
            return;
          }
          if (m.de !== 'anfitriao' || m.para !== meuId) { if (m.de === 'anfitriao' && m.t === 'tchau' && conhecidos.has('anfitriao')) { conhecidos.delete('anfitriao'); ev.caiu('anfitriao', 'anfitrião saiu'); } return; }
          if (m.t === 'oi') { if (!conhecidos.has('anfitriao')) { conhecidos.add('anfitriao'); relogio.cancelar(tOla); ev.abriu('anfitriao'); } return; }
          if (m.t === 'fora') { conhecidos.delete('anfitriao'); ev.caiu('anfitriao', 'desligado'); return; }
          if (m.t === 'd' && typeof m.s === 'string' && conhecidos.has('anfitriao')) ev.texto('anfitriao', m.s);
        };
        if (papel === 'espelho') {
          let n = 0;
          const ola = () => { if (conhecidos.has('anfitriao') || !bc) return; post({ t: 'ola', de: meuId }); if (++n < 40) tOla = relogio.depois(ola, 1500); else ev.aviso('Ninguém respondeu nesta máquina.'); };
          ola();
        }
        if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('pagehide', () => { if (bc) post({ t: 'tchau', de: meuId }); });
        return Promise.resolve();
      },
      enviar(par, s) {
        if (!bc) return false;
        return papel === 'anfitriao' ? post({ t: 'd', de: 'anfitriao', para: par, s }) : post({ t: 'd', de: meuId, s });
      },
      desligar(par) { if (papel === 'anfitriao') { conhecidos.delete(par); post({ t: 'fora', de: 'anfitriao', para: par }); } else conhecidos.delete('anfitriao'); },
      fechar() { if (bc) { post({ t: 'tchau', de: meuId }); try { bc.close(); } catch (e) { /* nada */ } bc = null; } }
    };
  }

  /* ---------- ntfy.sh: publicar e assinar (só a sinalização: poucas mensagens, pequenas e cifradas) ---------- */
  const NTFY = 'https://ntfy.sh';
  const PEDACO_NTFY = 3500;   // acima de 4096 bytes o ntfy vira anexo: corta antes
  const ntfy = {
    base: NTFY,
    async publicar(topico, texto) {
      if (typeof fetch !== 'function') throw new Error('Sem fetch.');
      const partes = texto.length > PEDACO_NTFY ? Math.ceil(texto.length / PEDACO_NTFY) : 1;
      const id = idAleatorio(4);
      for (let i = 0; i < partes; i++) {
        const corpo = partes === 1 ? texto : `p1.${id}.${i}.${partes}.${texto.slice(i * PEDACO_NTFY, (i + 1) * PEDACO_NTFY)}`;
        const r = await fetch(`${ntfy.base}/${topico}`, { method: 'POST', body: corpo, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' });
        if (!r.ok) throw new Error('ntfy respondeu ' + r.status + (r.status === 429 ? ' (limite de mensagens: espere um pouco)' : ''));
      }
    },
    /* duas vias para ouvir o tópico: o fluxo SSE (instantâneo em casa) e, junto, uma consulta curta (?poll=1) a cada
       poucos segundos, porque proxy de empresa costuma segurar o fluxo SSE (medido: o SSE nem abre, o poll responde).
       opc.poll: função que devolve o intervalo em ms agora (0 = pausa). O id de cada mensagem evita a repetição. */
    assinar(topico, aoTexto, aoEstado, opc) {
      if (typeof EventSource !== 'function' && typeof fetch !== 'function') throw new Error('Sem EventSource nem fetch.');
      const partes = new Map(), vistos = new Set(), ordem = [];
      const novo = id => { if (typeof id !== 'string' || !id) return true; if (vistos.has(id)) return false; vistos.add(id); ordem.push(id); if (ordem.length > 400) vistos.delete(ordem.shift()); return true; };
      const tratar = d => {
        if (!d || d.event !== 'message' || typeof d.message !== 'string' || d.message.length > 4200 || !novo(d.id)) return;
        const m = /^p1\.([0-9a-f]{8})\.(\d{1,2})\.(\d{1,2})\.(.*)$/s.exec(d.message);
        if (!m) { aoTexto(d.message); return; }
        const n = +m[3], i = +m[2];
        if (n > 8 || i >= n) return;
        let p = partes.get(m[1]);
        if (!p) { if (partes.size > 16) partes.clear(); p = { n, l: new Array(n), k: 0 }; partes.set(m[1], p); }
        if (p.l[i] !== undefined) return;
        p.l[i] = m[4]; p.k++;
        if (p.k === p.n) { partes.delete(m[1]); aoTexto(p.l.join('')); }
      };
      let es = null;
      if (typeof EventSource === 'function') {
        try {
          es = new EventSource(`${ntfy.base}/${topico}/sse`);
          es.onopen = () => { if (aoEstado) aoEstado('aberto'); };
          es.onerror = () => { if (aoEstado) aoEstado(es.readyState === 2 ? 'fechado' : 'tentando'); };
          es.onmessage = e => { let d; try { d = JSON.parse(e.data); } catch (x) { return; } tratar(d); };
        } catch (e) { es = null; }
      }
      const intervalo = opc && typeof opc.poll === 'function' ? opc.poll : null;
      let parado = false, tPoll = 0, ultimoId = '';
      const desde = Math.floor(relogio.agora() / 1000) - 10;
      const puxar = async () => {
        tPoll = 0;
        if (parado) return;
        const ms = intervalo();
        if (ms > 0 && typeof fetch === 'function') {
          try {
            const r = await fetch(`${ntfy.base}/${topico}/json?poll=1&since=${/^[A-Za-z0-9]{1,24}$/.test(ultimoId) ? ultimoId : desde}`, { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' });
            if (r.ok) {
              const txt = await r.text();
              if (txt.length < 600000) for (const l of txt.split('\n')) { if (!l.trim()) continue; let d; try { d = JSON.parse(l); } catch (x) { continue; } if (d && typeof d.id === 'string') ultimoId = d.id; tratar(d); }
              if (aoEstado) aoEstado('consulta');
            }
          } catch (e) { /* a próxima consulta tenta de novo */ }
        }
        if (!parado) tPoll = relogio.depois(puxar, ms > 0 ? ms : 3000);
      };
      if (intervalo) tPoll = relogio.depois(puxar, 1200);
      return { fechar: () => { parado = true; if (tPoll) relogio.cancelar(tPoll); try { if (es) es.close(); } catch (x) { /* nada */ } } };
    }
  };

  /* ---------- WebRTC ---------- */
  function servidoresIce(turn) {
    const lista = [{ urls: STUN }];
    if (turn && turn.url && /^turns?:[^\s"'<>]{3,200}$/.test(turn.url)) lista.push({ urls: turn.url, username: String(turn.usuario || '').slice(0, 128), credential: String(turn.senha || '').slice(0, 256) });
    return lista;
  }
  function iceCompleto(pc, ms) {
    return new Promise(res => {
      if (pc.iceGatheringState === 'complete') return res();
      const t = relogio.depois(res, ms || 5000);
      pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { relogio.cancelar(t); res(); } });
    });
  }
  function ligarCanalDados(dc, id, ev, onFechar) {
    let aberto = false;
    dc.onopen = () => { aberto = true; ev.abriu(id); };
    dc.onmessage = e => { if (typeof e.data === 'string') ev.texto(id, e.data); };
    dc.onclose = () => { if (aberto) ev.caiu(id, 'canal fechado'); aberto = false; if (onFechar) onFechar(); };
    dc.onerror = () => { /* o onclose vem depois */ };
  }
  /* códigos colados à mão (WhatsApp): o anfitrião gera o convite, o espelho devolve a resposta */
  async function empacotarCodigo(prefixo, obj) {
    let b = utf8(JSON.stringify(obj));
    if (temCompressao()) b = await comprimir(b);
    return prefixo + (temCompressao() ? 'z' : 'j') + b64url(b);
  }
  async function abrirCodigo(prefixo, txt) {
    const s = String(txt || '').replace(/\s+/g, '');
    if (!s.startsWith(prefixo) || s.length > 20000) return null;
    try {
      const z = s[prefixo.length];
      let b = deB64url(s.slice(prefixo.length + 1));
      if (z === 'z') b = await descomprimir(b, 64 * 1024); else if (z !== 'j') return null;
      const o = JSON.parse(deUtf8(b));
      return o && typeof o === 'object' && typeof o.sdp === 'string' && o.sdp.length < 20000 ? o : null;
    } catch (e) { return null; }
  }
  /* opc: { sala (derivada), sinal: 'ntfy' | 'manual', turn } */
  function transporteWebrtc(papel, opc) {
    const meuId = papel === 'anfitriao' ? 'anfitriao' : 'e' + idAleatorio(6);
    const ice = servidoresIce(opc.turn);
    const pcs = new Map();   // par -> { pc, dc }
    let ev = null, assinatura = null, fechado = false, tentativa = 0;
    const vistos = new Map();  // ofertas já respondidas (de -> quando)
    const sala = opc.sala;
    const temRTC = () => typeof RTCPeerConnection === 'function';
    async function publicar(obj) { await ntfy.publicar(sala.topico, await cifrar(sala.chave, obj, sala.topico)); }
    function novoPc(id) {
      const pc = new RTCPeerConnection({ iceServers: ice });
      const reg = { pc, dc: null };
      pcs.set(id, reg);
      pc.addEventListener('connectionstatechange', () => { if (pc.connectionState === 'failed') { ev.aviso('A conexão direta falhou (a rede não deixou passar). Um servidor TURN resolve; veja o guia.'); try { pc.close(); } catch (e) { /* nada */ } } });
      return reg;
    }
    /* anfitrião: responde a uma oferta vinda pelo ntfy */
    async function responder(m) {
      const reg = novoPc(m.de);
      reg.pc.ondatachannel = e => { reg.dc = e.channel; ligarCanalDados(e.channel, m.de, ev, () => pcs.delete(m.de)); };
      await reg.pc.setRemoteDescription({ type: 'offer', sdp: m.sdp });
      await reg.pc.setLocalDescription(await reg.pc.createAnswer());
      await iceCompleto(reg.pc, 5000);
      await publicar({ k: 'resposta', para: m.de, sdp: reg.pc.localDescription.sdp, t: relogio.agora() });
    }
    async function aoSinal(txt) {
      const m = await decifrar(sala.chave, txt, sala.topico);
      if (!m || typeof m.k !== 'string' || typeof m.t !== 'number' || Math.abs(relogio.agora() - m.t) > 3 * 60000) return;
      if (papel === 'anfitriao' && m.k === 'oferta' && typeof m.de === 'string' && /^e[0-9a-f]{12}$/.test(m.de) && typeof m.sdp === 'string' && m.sdp.length < 12000) {
        if (vistos.has(m.de)) return;
        vistos.set(m.de, relogio.agora());
        if (vistos.size > 200) vistos.delete(vistos.keys().next().value);
        responder(m).catch(e => ev.aviso('Não consegui responder a quem chamou: ' + (e && e.message || e)));
      } else if (papel === 'espelho' && m.k === 'resposta' && m.para === meuId && typeof m.sdp === 'string' && m.sdp.length < 12000) {
        const reg = pcs.get('anfitriao');
        if (!reg || reg.pc.signalingState !== 'have-local-offer') return;
        reg.pc.setRemoteDescription({ type: 'answer', sdp: m.sdp }).catch(e => ev.aviso('Resposta inválida: ' + e.message));
      }
    }
    /* espelho: oferta pelo ntfy, repetida até alguém responder (no máximo 6 vezes, de 12 em 12 s) */
    async function chamarPeloNtfy() {
      const reg = novoPc('anfitriao');
      reg.dc = reg.pc.createDataChannel('mesa', { ordered: true });
      ligarCanalDados(reg.dc, 'anfitriao', ev, () => pcs.delete('anfitriao'));
      await reg.pc.setLocalDescription(await reg.pc.createOffer());
      await iceCompleto(reg.pc, 5000);
      const oferta = { k: 'oferta', de: meuId, sdp: reg.pc.localDescription.sdp };
      const minha = ++tentativa;
      const manda = async n => {
        if (fechado || minha !== tentativa || (reg.dc && reg.dc.readyState === 'open')) return;
        if (n >= 6) { ev.aviso('O anfitrião não respondeu. Confira o código e se a mesa dele está aberta.'); return; }
        try { await publicar(Object.assign({}, oferta, { t: relogio.agora() })); } catch (e) { ev.aviso('Não consegui falar com o ntfy.sh: ' + (e && e.message || e)); }
        relogio.depois(() => manda(n + 1), 12000);
      };
      manda(0);
    }
    return {
      tipo: 'webrtc', papel, meuId,
      async iniciar(eventos) {
        ev = eventos;
        if (!temRTC()) { ev.aviso('Este navegador não tem WebRTC.'); return; }
        if (opc.sinal === 'manual') return;
        /* consulta curta: o espelho, a cada 2,5 s enquanto não liga; o anfitrião, a cada 4 s nos 3 minutos depois de
           abrir ou de alguém chamar, e a cada 8 s no resto (o ntfy.sh repõe 1 pedido a cada 5 s, com folga de 60) */
        let atividade = relogio.agora(), consultaOk = false, avisouFluxo = false;
        const poll = () => {
          if (papel === 'espelho') { const r = pcs.get('anfitriao'); return r && r.dc && r.dc.readyState === 'open' ? 0 : 2500; }
          return relogio.agora() - atividade < 180000 ? 4000 : 8000;
        };
        assinatura = ntfy.assinar(sala.topico, t => { atividade = relogio.agora(); aoSinal(t).catch(() => {}); }, est => {
          if (est === 'consulta') consultaOk = true;
          else if (est === 'tentando' && !consultaOk && !avisouFluxo) { avisouFluxo = true; ev.aviso('O fluxo do ntfy.sh não abriu (proxy?); sigo por consultas curtas…'); }
        }, { poll });
        if (papel === 'espelho') await chamarPeloNtfy();
      },
      /* espelho: tentar de novo (reconexão), com outra oferta */
      async rechamar() { if (papel !== 'espelho' || fechado || opc.sinal === 'manual') return; const r = pcs.get('anfitriao'); if (r) { try { r.pc.close(); } catch (e) { /* nada */ } pcs.delete('anfitriao'); } await chamarPeloNtfy(); },
      /* anfitrião, modo manual: gera um convite para um jogador */
      async convidar() {
        const id = 'e' + idAleatorio(6);
        const reg = novoPc(id);
        reg.dc = reg.pc.createDataChannel('mesa', { ordered: true });
        ligarCanalDados(reg.dc, id, ev, () => pcs.delete(id));
        await reg.pc.setLocalDescription(await reg.pc.createOffer());
        await iceCompleto(reg.pc, 5000);
        return { id, codigo: await empacotarCodigo('VMC', { k: 'convite', para: id, sdp: reg.pc.localDescription.sdp }) };
      },
      async aceitarResposta(codigo) {
        const o = await abrirCodigo('VMR', codigo);
        if (!o || o.k !== 'resposta' || typeof o.de !== 'string') throw new Error('Código de resposta inválido.');
        const reg = pcs.get(o.de);
        if (!reg || reg.pc.signalingState !== 'have-local-offer') throw new Error('Esse código não é de um convite aberto aqui.');
        await reg.pc.setRemoteDescription({ type: 'answer', sdp: o.sdp });
      },
      /* espelho, modo manual: cola o convite e recebe a resposta para mandar de volta */
      async responderConvite(codigo) {
        const o = await abrirCodigo('VMC', codigo);
        if (!o || o.k !== 'convite' || typeof o.para !== 'string') throw new Error('Código de convite inválido.');
        const reg = novoPc('anfitriao');
        reg.pc.ondatachannel = e => { reg.dc = e.channel; ligarCanalDados(e.channel, 'anfitriao', ev, () => pcs.delete('anfitriao')); };
        await reg.pc.setRemoteDescription({ type: 'offer', sdp: o.sdp });
        await reg.pc.setLocalDescription(await reg.pc.createAnswer());
        await iceCompleto(reg.pc, 5000);
        return empacotarCodigo('VMR', { k: 'resposta', de: o.para, sdp: reg.pc.localDescription.sdp });
      },
      enviar(par, s) {
        const reg = pcs.get(par);
        if (!reg || !reg.dc || reg.dc.readyState !== 'open') return false;
        try { reg.dc.send(s); return true; } catch (e) { return false; }
      },
      cheio(par) { const reg = pcs.get(par); return !!(reg && reg.dc && reg.dc.bufferedAmount > 8 * 1024 * 1024); },
      /* o par de candidatos escolhido (getStats): RTT do ICE, banda, bytes e se a ligação é direta ou por TURN */
      async estatisticas(par) {
        const reg = pcs.get(par);
        if (!reg || !reg.pc || typeof reg.pc.getStats !== 'function') return null;
        const st = await reg.pc.getStats();
        const porId = new Map(); let parId = null, cp = null;
        st.forEach(r => { porId.set(r.id, r); if (r.type === 'transport' && r.selectedCandidatePairId) parId = r.selectedCandidatePairId; });
        if (parId) cp = porId.get(parId);
        if (!cp) st.forEach(r => { if (!cp && r.type === 'candidate-pair' && r.state === 'succeeded' && (r.selected || r.nominated)) cp = r; });
        if (!cp) return null;
        const loc = porId.get(cp.localCandidateId) || {}, rem = porId.get(cp.remoteCandidateId) || {};
        return {
          rtt: typeof cp.currentRoundTripTime === 'number' ? Math.round(cp.currentRoundTripTime * 1000) : null,
          banda: typeof cp.availableOutgoingBitrate === 'number' ? Math.round(cp.availableOutgoingBitrate) : null,
          enviados: cp.bytesSent || 0, recebidos: cp.bytesReceived || 0,
          local: loc.candidateType || '?', remoto: rem.candidateType || '?', protocolo: loc.protocol || '',
          via: loc.candidateType === 'relay' || rem.candidateType === 'relay' ? 'turn' : 'direta'
        };
      },
      desligar(par) { const reg = pcs.get(par); if (reg) { try { if (reg.dc) reg.dc.close(); reg.pc.close(); } catch (e) { /* nada */ } pcs.delete(par); } },
      fechar() { fechado = true; if (assinatura) assinatura.fechar(); for (const [k] of pcs) this.desligar(k); }
    };
  }

  /* ---------- "Testar conexão": ntfy, STUN e o tipo de NAT, em linguagem simples ----------
     NAT: um RTCPeerConnection com dois servidores STUN. Os dois devolvem o endereço que o roteador mostra para fora
     (candidato srflx). Mesma porta para os dois = NAT comum (cone), a ligação direta costuma passar; portas
     diferentes para a mesma porta local = NAT simétrico, que costuma precisar de TURN. */
  function candidatoDe(txt) {
    const p = String(txt || '').split(/\s+/);
    if (p.length < 8 || !/^candidate:/.test(p[0])) return null;
    const c = { ip: p[4], porta: +p[5], tipo: p[7], rporta: 0, protocolo: String(p[2]).toLowerCase() };
    const i = p.indexOf('rport'); if (i > 0) c.rporta = +p[i + 1] || 0;
    return c;
  }
  async function colher(servidores, ms, politica) {
    const pc = new RTCPeerConnection({ iceServers: servidores, iceTransportPolicy: politica || 'all' });
    const lista = [];
    pc.onicecandidate = e => { if (e.candidate && e.candidate.candidate) { const c = candidatoDe(e.candidate.candidate); if (c) { c.url = e.url || ''; lista.push(c); } } };
    pc.createDataChannel('teste');
    await pc.setLocalDescription(await pc.createOffer());
    await iceCompleto(pc, ms);
    try { pc.close(); } catch (e) { /* nada */ }
    return lista;
  }
  async function testarConexao(opc) {
    opc = opc || {};
    const r = { ntfy: null, stun: null, nat: '?', turn: null, linhas: [] };
    try {
      const t0 = relogio.agora();
      const resp = await fetch(ntfy.base + '/v1/health', { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' });
      const j = await resp.json();
      r.ntfy = { ok: !!(j && j.healthy), ms: relogio.agora() - t0 };
    } catch (e) { r.ntfy = { ok: false, erro: String(e && e.message || e) }; }
    r.linhas.push(r.ntfy.ok ? `O ntfy.sh respondeu (${r.ntfy.ms} ms): a entrada pelo código da sala deve funcionar.` : 'O ntfy.sh não respondeu (rede bloqueada ou sem internet). Use o convite por código colado, que não depende dele.');
    if (typeof RTCPeerConnection !== 'function') { r.linhas.push('Este navegador não tem WebRTC: a mesa online não funciona nele.'); return r; }
    try {
      const cands = await colher([{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun.cloudflare.com:3478' }], 6000);
      const srflx = cands.filter(c => c.tipo === 'srflx');
      r.stun = { ok: srflx.length > 0, n: srflx.length, host: cands.filter(c => c.tipo === 'host').length };
      if (!srflx.length) { r.nat = 'bloqueado'; r.linhas.push('Os servidores STUN não responderam: a sua rede bloqueia o tráfego UDP. Vai precisar de um servidor TURN (de preferência por TCP ou TLS).'); }
      else {
        const grupos = new Map();
        for (const c of srflx) { const k = c.ip + '|' + (c.rporta || '?'); if (!grupos.has(k)) grupos.set(k, new Set()); grupos.get(k).add(c.porta); }
        const simetrico = [...grupos.values()].some(s => s.size > 1);
        r.nat = simetrico ? 'simetrico' : 'cone';
        r.linhas.push(simetrico
          ? 'O seu roteador muda a porta para cada destino (NAT simétrico). A ligação direta pode não passar: se não conectar, configure um servidor TURN.'
          : 'O STUN respondeu e o seu roteador mantém a mesma porta (NAT comum). A ligação direta deve funcionar com quase todo mundo.');
      }
    } catch (e) { r.stun = { ok: false, erro: String(e && e.message || e) }; r.linhas.push('Não consegui testar o STUN: ' + r.stun.erro); }
    if (opc.turn && opc.turn.url) {
      try {
        const rel = (await colher(servidoresIce(opc.turn).slice(1), 7000, 'relay')).filter(c => c.tipo === 'relay');
        r.turn = { ok: rel.length > 0 };
        r.linhas.push(rel.length ? 'O seu servidor TURN respondeu: a mesa passa por ele quando a ligação direta falhar.' : 'O servidor TURN não respondeu: confira o endereço, o usuário e a senha.');
      } catch (e) { r.turn = { ok: false }; r.linhas.push('O servidor TURN deu erro: ' + (e && e.message || e)); }
    }
    return r;
  }

  /* ---------- Fábrica ---------- */
  /* tipo: 'memoria' ({ central }) | 'local' ({ sala }) | 'webrtc' ({ sala, sinal, turn }) */
  function transporte(tipo, papel, opc) {
    if (tipo === 'memoria') return transporteMemoria(opc.central, papel);
    if (tipo === 'local') return transporteLocal(opc.sala, papel);
    if (tipo === 'webrtc') return transporteWebrtc(papel, opc);
    throw new Error('Transporte desconhecido: ' + tipo);
  }

  return {
    VERSAO, relogio, PALAVRAS, STUN,
    utf8, deUtf8, b64, deB64, b64url, deB64url, idAleatorio, aleatorio, fnv, sha256,
    temCompressao, comprimir, descomprimir,
    gerarCodigo, normalizarCodigo, bitsDoCodigo, derivarSala, cifrar, decifrar,
    canal, criarCentral, transporte, ntfy, servidoresIce, empacotarCodigo, abrirCodigo,
    testarConexao, candidatoDe
  };
})();
