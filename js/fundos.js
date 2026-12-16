/* Crônicas de Vaelmor — fundos pintados por código para as cenas de viagem e de chegada.
   Nada vem de fora: céu com gradiente e nuvens de ruído, sol ou lua, silhuetas em camadas com
   névoa e os elementos de cada região, tudo desenhado num canvas e devolvido como JPEG.

     FUNDOS.url({ reg: 'brumafunda', tipo: 'estrada', hora: 'noite', semente: 'vau-porto' })
       -> dataURL 'data:image/jpeg;base64,...' (1280×560) ou '' quando não há canvas.
     FUNDOS.tipos  -> tipos aceitos (tipo desconhecido vira 'estrada').
     FUNDOS.hora(G.dia) -> 'amanhecer' | 'dia' | 'crepusculo' | 'noite'.
     FUNDOS.camadas(o) -> { ceu, longe, meio, frente, particulas, nevoa, largura, altura, margem } para paralaxe.

   Pedido completo: { reg, tipo, estrato, variante, bioma, local, comarca, x, y, hora, semente (ou sem) }.
     estrato: 'superficie' (padrão) | 'ceu' | 'alto' | 'subsolo' | 'abismo' | 'interior' | 'bairro';
     variante: FUNDOS.variantes[estrato] (sem variante, escolhe pelo tipo, pela região e pela semente).
     FUNDOS.biomas, FUNDOS.biomaDe(o), FUNDOS.reinoDe(reg), FUNDOS.cidadeBaixo(reg).

   Mesma chave (reg, tipo, hora, semente, local), mesma imagem: todo acaso vem de um gerador com
   semente, nunca de Math.random. As imagens prontas ficam num cache em memória.
   Composição pensada para banner atrás de texto claro: o interesse fica no terço de cima e a
   metade de baixo é escura e calma. */
'use strict';

const FUNDOS = {
  W: 1280,
  H: 560,
  tipos: ['estrada', 'mar', 'acampamento', 'cidade', 'vila', 'masmorra', 'marco', 'templo',
    'aldeia', 'santuario', 'cemiterio', 'campo_batalha', 'caverna', 'torre', 'ponte', 'forca', 'poco', 'moinho', 'ermo', 'campo'],
  horas: ['amanhecer', 'dia', 'crepusculo', 'noite'],
  /* tipos que são paisagem (o local não muda o desenho) */
  paisagens: ['estrada', 'mar', 'acampamento', 'ermo', 'campo'],
  /* tipos de LOCAIS (e sinônimos) que não estão na lista: caem no mais parecido */
  apelidos: { ruina: 'cidade', fortaleza: 'cidade', palacio: 'cidade', porto: 'vila', viagem: 'estrada', trilha: 'estrada', barco: 'mar', navio: 'mar', travessia: 'mar', capela: 'santuario', altar: 'santuario', vau: 'ponte', gruta: 'caverna', mina: 'masmorra', descampado: 'ermo', batalha: 'campo_batalha' },
  /* locais com desenho próprio quando o chamador passa `local` */
  porLocal: { moinho_corvos: 'moinho', encruzilhada: 'forca', ponte_partida: 'ponte', cemiterio_velho: 'cemiterio', campo_espadas: 'campo_batalha', torre_norte: 'torre', monte_juramento: 'marco', fossas: 'marco', aldeia_criancas: 'marco', cratera: 'marco', ilha_farol: 'vila', lago_hrimvald: 'marco', bosque_enforcados: 'marco' },
  /* margem lateral de cada plano (6% da largura, dos dois lados), para a paralaxe não mostrar o vazio */
  M: 77,
  PLANOS: ['ceu', 'longe', 'meio', 'frente'],
  particulasTipos: ['cinza', 'neve', 'chuva', 'brasas', 'vagalumes', 'poeira', 'areia', 'moscas', 'faiscas', 'motes', 'gotas', 'esporos', 'fogofatuo', 'vento'],
  /* estratos verticais de um lugar (superficie é a vista de sempre) e as variantes de cada um */
  estratos: ['superficie', 'ceu', 'alto', 'subsolo', 'abismo', 'interior', 'bairro'],
  variantes: {
    superficie: [],
    ceu: ['mitico', 'aereo'],
    alto: ['torre', 'campanario', 'muralha', 'telhado'],
    subsolo: ['catacumba', 'ossuario', 'esgoto', 'mina', 'cisterna', 'camara', 'raizes', 'gruta', 'gelo', 'masmorra'],
    abismo: ['cidade', 'templo', 'escadaria'],
    interior: ['salao', 'nave', 'taverna', 'mercado', 'biblioteca', 'oficina', 'porao', 'cripta'],
    bairro: ['porto', 'mercado', 'nobre', 'cortico', 'templos', 'execucao', 'portao']
  },
  apelidosEstrato: { chao: 'superficie', terra: 'superficie', fora: 'superficie', aereo: 'ceu', firmamento: 'ceu', topo: 'alto', telhado: 'alto', torre: 'alto', subterraneo: 'subsolo', porao: 'subsolo', baixo: 'abismo', mundo_de_baixo: 'abismo', profundo: 'abismo', dentro: 'interior', fechado: 'interior', rua: 'bairro', distrito: 'bairro' },
  apelidosVariante: { palacio: 'salao', fortaleza: 'salao', trono: 'salao', templo: 'nave', capela: 'nave', estalagem: 'taverna', hospedaria: 'taverna', feira: 'mercado', arquivo: 'biblioteca', forja: 'oficina', ferraria: 'oficina', adega: 'porao', catacumbas: 'catacumba', esgotos: 'esgoto', minas: 'mina', tumba: 'camara', tumulo: 'camara', cova: 'gruta', caverna: 'gruta', prisao: 'masmorra', calabouco: 'masmorra', cais: 'porto', praca: 'execucao', forca: 'execucao', palacios: 'nobre', favela: 'cortico', portao_cidade: 'portao', muro: 'muralha', sino: 'campanario', escadas: 'escadaria' },
  cache: new Map(),
  limite: 40,
  cacheCamadas: new Map(),
  limiteCamadas: 6,
  _ok: null,
  _grao: null,
  _nevoa: null,

  /* ---------- API ---------- */
  /* normaliza o pedido e monta a chave do cache */
  pedido(o) {
    const F = FUNDOS;
    o = o || {};
    const pedida = typeof o.reg === 'string' ? o.reg : '';
    const reg = F.REG[pedida] && pedida[0] !== '_' ? pedida : '_neutra';
    let tipo = typeof o.tipo === 'string' ? o.tipo : 'estrada', sub = '';
    if (!F.tipos.includes(tipo)) { if (F.apelidos[tipo]) { sub = tipo; tipo = F.apelidos[tipo]; } else tipo = 'estrada'; }
    const local = typeof o.local === 'string' ? o.local : '';
    if (local && F.porLocal[local] && !F.paisagens.includes(tipo)) tipo = F.porLocal[local];
    let estrato = typeof o.estrato === 'string' ? o.estrato : 'superficie';
    if (!F.estratos.includes(estrato)) estrato = F.apelidosEstrato[estrato] || 'superficie';
    /* debaixo da terra não há hora: a mesma luz de tocha a qualquer momento (e o mesmo cache) */
    const hora = estrato === 'subsolo' || estrato === 'abismo' ? 'noite' : F.horas.includes(o.hora) ? o.hora : 'dia';
    const s0 = o.semente !== undefined && o.semente !== null ? o.semente : o.sem;
    const sem = s0 === undefined || s0 === null ? '' : String(s0);
    let bioma = 'campos';
    try { bioma = F.escolherBioma(reg, o.semente === undefined || o.semente === null ? Object.assign({}, o, { semente: o.sem }) : o); } catch (e) { bioma = F.biomaDef(reg).id; }
    let variante = '';
    if (estrato !== 'superficie') {
      const lista = F.variantes[estrato], pv = typeof o.variante === 'string' ? o.variante : '';
      variante = lista.includes(pv) ? pv : lista.includes(F.apelidosVariante[pv]) ? F.apelidosVariante[pv] : F.varianteDe(estrato, { reg, tipo, sub, local, sem, bioma });
    }
    /* a superfície mantém a chave de antes (mesmas imagens, mesmo cache) */
    const chave = [reg === '_neutra' ? '_' + pedida : reg, bioma, tipo, sub, hora, sem, local].join('|') + (estrato === 'superficie' ? '' : '|' + estrato + ':' + variante);
    return { reg, pedida, bioma, tipo, sub, hora, local, estrato, variante, chave };
  },
  /* a variante de um estrato quando o chamador não diz qual: pelo tipo de lugar, pela região e pela semente */
  varianteDe(estrato, q) {
    const F = FUNDOS, r = F.gerador(F.hashTexto([q.reg, q.tipo, q.sub, q.local, q.sem, estrato].join('|'))), u = r(), t = q.tipo, g = q.reg;
    const de = l => l[Math.floor(r() * l.length) % l.length];
    if (estrato === 'ceu') return u < 0.75 ? 'mitico' : 'aereo';
    if (estrato === 'alto') {
      if (t === 'templo' || t === 'santuario' || t === 'cemiterio') return 'campanario';
      if (t === 'torre' || t === 'farol') return 'torre';
      if (t === 'cidade') return u < 0.5 ? 'muralha' : u < 0.8 ? 'torre' : 'telhado';
      if (t === 'vila' || t === 'aldeia' || t === 'moinho' || t === 'poco') return u < 0.7 ? 'telhado' : 'campanario';
      return u < 0.5 ? 'torre' : 'muralha';
    }
    if (estrato === 'subsolo') {
      if (g === 'durnhal') return t === 'cidade' && u < 0.4 ? 'esgoto' : t === 'templo' || t === 'cemiterio' ? 'catacumba' : 'mina';
      if (g === 'sahrim') return t === 'templo' || t === 'cemiterio' || t === 'marco' ? 'camara' : u < 0.6 ? 'cisterna' : 'camara';
      if (g === 'cinzal') return u < 0.6 ? 'camara' : 'masmorra';
      if (g === 'aelvarin') return u < 0.8 ? 'raizes' : 'catacumba';
      if (g === 'mares_cinzentas') return t === 'cidade' && u < 0.3 ? 'cisterna' : 'gruta';
      if (g === 'ermo_branco') return u < 0.8 ? 'gelo' : 'catacumba';
      if (g === 'limiar') return 'ossuario';
      if (t === 'cidade') return u < 0.6 ? 'esgoto' : 'masmorra';
      if (t === 'vila' || t === 'aldeia' || t === 'templo' || t === 'santuario' || t === 'cemiterio') return u < 0.55 ? 'catacumba' : 'ossuario';
      if (t === 'caverna') return 'gruta';
      return 'masmorra';
    }
    if (estrato === 'abismo') return u < 0.55 ? 'cidade' : u < 0.8 ? 'templo' : 'escadaria';
    if (estrato === 'interior') {
      if (t === 'cidade') return de(['salao', 'salao', 'biblioteca', 'mercado', 'taverna', 'oficina']);
      if (t === 'templo' || t === 'santuario') return u < 0.8 ? 'nave' : 'biblioteca';
      if (t === 'cemiterio') return 'cripta';
      if (t === 'masmorra' || t === 'caverna' || t === 'poco') return 'porao';
      if (t === 'torre') return u < 0.6 ? 'biblioteca' : 'salao';
      if (t === 'moinho' || t === 'forca') return 'oficina';
      if (t === 'vila' || t === 'aldeia') return de(['taverna', 'taverna', 'oficina', 'mercado', 'porao']);
      return 'taverna';
    }
    if (estrato === 'bairro') {
      if (g === 'mares_cinzentas' && u < 0.4) return 'porto';
      return de(['porto', 'mercado', 'nobre', 'cortico', 'templos', 'execucao', 'portao']);
    }
    return '';
  },
  guardar(mapa, limite, chave, valor) {
    mapa.set(chave, valor);
    while (mapa.size > limite) mapa.delete(mapa.keys().next().value);
    return valor;
  },
  /* a imagem inteira (os planos empilhados, mais as partículas paradas), JPEG 1280×560 */
  url(o) {
    try {
      const F = FUNDOS, q = F.pedido(o);
      const pronto = F.cache.get(q.chave);
      if (pronto) { F.cache.delete(q.chave); F.cache.set(q.chave, pronto); return pronto; }
      if (!F.disponivel()) return '';
      const P = F.pintar(q);
      const url = F.compor(P, true).toDataURL('image/jpeg', 0.82);
      if (typeof url !== 'string' || url.indexOf('data:image/') !== 0) return '';
      return F.guardar(F.cache, F.limite, q.chave, url);
    } catch (e) {
      return '';
    }
  },
  /* os planos separados para animar: { ceu, longe, meio, frente, particulas, nevoa, largura, altura, margem }.
     Cada plano tem (W + 2·M) × H; empilhados com o mesmo deslocamento -M ficam iguais a url(), menos as
     partículas soltas (no url elas são pintadas paradas; aqui ficam para quem anima). O céu é opaco e
     vai em JPEG (bem mais leve); longe, meio e frente vão em PNG com transparência. */
  camadas(o) {
    const F = FUNDOS;
    let q = null, cl = { particulas: null, nevoa: 0.5 };
    try { q = F.pedido(o); cl = F.clima(q); } catch (e) { q = null; }
    const vazio = { ceu: '', longe: '', meio: '', frente: '', particulas: cl.particulas, nevoa: cl.nevoa, largura: F.W + 2 * F.M, altura: F.H, margem: F.M };
    try {
      if (!q || !F.disponivel()) return vazio;
      const pronto = F.cacheCamadas.get(q.chave);
      if (pronto) { F.cacheCamadas.delete(q.chave); F.cacheCamadas.set(q.chave, pronto); return Object.assign({}, pronto); }
      const P = F.pintar(q), out = Object.assign({}, vazio);
      out.ceu = P.planos.ceu.canvas.toDataURL('image/jpeg', 0.86);
      for (const k of ['longe', 'meio', 'frente']) out[k] = P.planos[k].canvas.toDataURL('image/png');
      if (!F.PLANOS.every(k => typeof out[k] === 'string' && out[k].indexOf('data:image/') === 0)) return vazio;
      return Object.assign({}, F.guardar(F.cacheCamadas, F.limiteCamadas, q.chave, out));
    } catch (e) {
      return vazio;
    }
  },
  /* partícula e névoa da cena (não precisa de canvas; o mesmo pedido dá sempre a mesma resposta) */
  clima(q) {
    const F = FUNDOS, r = F.gerador(F.hashTexto(q.chave + '|clima')), escuro = q.hora !== 'dia';
    const chove = r() < 0.45, garoa = r() < 0.6;
    let p = { brumafunda: chove ? 'chuva' : null, vale_putrido: 'moscas', terra_magra: 'poeira', cinzal: 'cinza', sahrim: 'areia', durnhal: null, aelvarin: escuro ? 'vagalumes' : 'motes', planicie_rubra: 'brasas', ermo_branco: 'neve', mares_cinzentas: garoa ? 'chuva' : null, limiar: 'motes', _neutra: null }[q.reg];
    const b = F.biomaDef(q.reg, q.bioma);
    if (b.particulas !== undefined) p = b.particulas === 'motes' && escuro && q.reg === 'aelvarin' ? 'vagalumes' : b.particulas;
    if (q.tipo === 'acampamento') p = 'faiscas';
    const R = Object.assign({}, F.REG[q.reg], b.R || {}), k = { amanhecer: 1.15, dia: 0.85, crepusculo: 1, noite: 1.05 }[q.hora];
    let nv = F.lim((R.nd / 1.2) * k, 0, 1);
    /* cada estrato tem o seu ar: vento no céu, pó e gotas embaixo, esporos e fogo-fátuo no abismo, brasa na taverna */
    const e = q.estrato || 'superficie', v = q.variante;
    if (e === 'ceu') { p = q.reg === 'ermo_branco' ? 'neve' : q.reg === 'cinzal' ? 'cinza' : q.reg === 'limiar' ? 'motes' : 'vento'; nv = 0.65; }
    else if (e === 'alto') { if (q.tipo === 'acampamento') p = null; p = p || 'vento'; nv *= 0.8; }
    else if (e === 'subsolo') { p = { esgoto: 'gotas', cisterna: 'gotas', gruta: 'gotas', gelo: 'gotas', raizes: 'vagalumes' }[v] || 'poeira'; nv = { gruta: 0.45, gelo: 0.4, cisterna: 0.4, esgoto: 0.35 }[v] || 0.25; }
    else if (e === 'abismo') { p = F.cidadeBaixo(q.reg).part; nv = 0.55; }
    else if (e === 'interior') { p = { taverna: 'brasas', oficina: 'brasas', mercado: 'poeira', porao: 'poeira' }[v] || 'motes'; nv = v === 'taverna' || v === 'oficina' ? 0.3 : 0.15; }
    else if (e === 'bairro') { if (q.tipo === 'acampamento') p = null; p = p || { mercado: 'poeira', execucao: 'moscas', cortico: 'moscas' }[v] || null; nv *= 0.7; }
    return { particulas: p || null, nevoa: Math.round(F.lim(nv, 0, 1) * 100) / 100 };
  },

  /* G.dia anda de meio em meio dia: dia inteiro ~ manhã, meio ~ fim de tarde. A hora varia até
     2 h de um dia para outro (sempre igual para o mesmo dia), para não repetir sempre a mesma luz. */
  hora(dia) {
    const d = Number(dia);
    if (!isFinite(d)) return 'dia';
    const n = Math.floor(d);
    const desvio = (FUNDOS.hashTexto('dia:' + n) / 4294967296 - 0.5) * 4;
    const h = (((d - n) * 24 + 7.5 + desvio) % 24 + 24) % 24;
    if (h >= 5 && h < 8) return 'amanhecer';
    if (h >= 8 && h < 17) return 'dia';
    if (h >= 17 && h < 20) return 'crepusculo';
    return 'noite';
  },

  limpar() { FUNDOS.cache.clear(); FUNDOS.cacheCamadas.clear(); },

  /* há canvas de verdade? (no Node, com DOM falso, não há: a API devolve '' sem lançar nada) */
  disponivel() {
    const F = FUNDOS;
    if (F._ok !== null) return F._ok;
    let ok = false;
    try {
      if (typeof document !== 'undefined' && document && typeof document.createElement === 'function' && typeof Path2D === 'function') {
        const cv = document.createElement('canvas');
        cv.width = 4; cv.height = 4;
        const c = cv && typeof cv.getContext === 'function' ? cv.getContext('2d') : null;
        if (c && typeof cv.toDataURL === 'function' && typeof c.createLinearGradient === 'function' && typeof c.createImageData === 'function') {
          const g = c.createLinearGradient(0, 0, 4, 4);
          if (g && typeof g.addColorStop === 'function') {
            c.fillStyle = '#223344'; c.fillRect(0, 0, 4, 4);
            const u = cv.toDataURL('image/jpeg', 0.5);
            ok = typeof u === 'string' && u.indexOf('data:image/') === 0 && u.length > 40;
          }
        }
      }
    } catch (e) { ok = false; }
    F._ok = ok;
    return ok;
  },

  /* ---------- Utilidades ---------- */
  tela(w, h) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; },
  hashTexto(s) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13;
    return h >>> 0;
  },
  /* mulberry32: gerador pequeno, rápido e com semente */
  gerador(semente) {
    let a = semente >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  },
  /* ruído de valor 2D com semente, e fbm (várias oitavas) */
  ruidos(semente) {
    const s = semente | 0;
    const h = (x, y) => {
      let n = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1442695041)) | 0;
      n = Math.imul(n ^ (n >>> 13), 1274126177);
      n ^= n >>> 16;
      return (n >>> 0) / 4294967296;
    };
    const r = (x, y) => {
      const xi = Math.floor(x), yi = Math.floor(y);
      let u = x - xi, v = y - yi;
      u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
      const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    };
    const fbm = (x, y, o) => {
      let t = 0, amp = 0.5, n = 0;
      for (let i = 0; i < o; i++) { t += amp * r(x, y); n += amp; amp *= 0.5; x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; }
      return t / n;
    };
    return { h, r, fbm };
  },
  rgb(hex) { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; },
  mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; },
  mul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; },
  css(c, a) {
    const r = Math.max(0, Math.min(255, Math.round(c[0]))), g = Math.max(0, Math.min(255, Math.round(c[1]))), b = Math.max(0, Math.min(255, Math.round(c[2])));
    if (a === undefined || a >= 1) return `rgb(${r},${g},${b})`;
    return `rgba(${r},${g},${b},${a > 0 ? a.toFixed(3) : 0})`;
  },
  lim(v, a, b) { return v < a ? a : v > b ? b : v; },

  /* ---------- Luz de cada hora ---------- */
  HORAS: {
    amanhecer: { z: '#1a1c25', m: '#47414a', h: '#a27f74', astro: 'sol', ax: 0.2, ay: 0.41, ar: 30, ac: '#f3d6bd', brilho: 0.6, luz: 0.5, nev: '#8b7f80', nuvL: '#c79c8b', nuvE: '#2a2930', estrelas: 0.12 },
    dia: { z: '#363a41', m: '#5e605d', h: '#949189', astro: 'sol', ax: 0.66, ay: 0.13, ar: 24, ac: '#eeebe0', brilho: 0.38, luz: 0.85, nev: '#a09c93', nuvL: '#b3b0a7', nuvE: '#4a4b4c', estrelas: 0 },
    crepusculo: { z: '#140d11', m: '#461818', h: '#ad3f29', astro: 'sol', ax: 0.76, ay: 0.43, ar: 40, ac: '#ffa766', brilho: 1, luz: 0.42, nev: '#6e3328', nuvL: '#cf5d3a', nuvE: '#211215', estrelas: 0.06 },
    noite: { z: '#05060a', m: '#0b0e16', h: '#1c212e', astro: 'lua', ax: 0.7, ay: 0.17, ar: 22, ac: '#dfe4e6', brilho: 0.5, luz: 0.2, nev: '#262c38', nuvL: '#5c6570', nuvE: '#0a0c12', estrelas: 1 }
  },

  /* ---------- Paleta e clima de cada região (de REGIOES: cor, desc e clima) ----------
     t: tinta do céu, f: quanto ela pesa; hor/fh: brilho do horizonte; nev/nd: cor e densidade da
     névoa; chao: a silhueta mais escura; solo: cor do chão perto; cob: cobertura de nuvens;
     estilo: arquitetura. */
  REG: {
    brumafunda: { t: '#5f7559', f: 0.58, nev: '#9fad98', nd: 1.2, chao: '#0e110d', solo: '#2a3127', cob: 0.64, nuv: '#4f5c4b', estrelas: 0.35, estilo: 'pedra', via: '#2e2c22', mar: '#18201b', ac: { noite: '#d4dcc6', dia: '#dfe3d2' } },
    vale_putrido: { t: '#85823f', f: 0.7, hor: '#a9a253', fh: 0.3, nev: '#9a985a', nd: 1, chao: '#11110a', solo: '#2c2c18', cob: 0.58, nuv: '#605c2e', estrelas: 0.4, estilo: 'lazareto', via: '#322d1c', mar: '#1d2214', ac: { dia: '#e6e0a8', noite: '#d6d6b2' } },
    terra_magra: { t: '#b5924c', f: 0.78, hor: '#c9a862', fh: 0.3, nev: '#b09c6c', nd: 0.62, chao: '#17120b', solo: '#3f3421', cob: 0.74, nuv: '#86703f', nBaixa: 1, estrelas: 0.6, estilo: 'palha', via: '#4d3f27', mar: '#2a2618' },
    cinzal: { t: '#5e3a30', f: 0.65, hor: '#c4521f', fh: 0.55, nev: '#5c4038', nd: 0.7, chao: '#0b0706', solo: '#201614', cob: 0.72, nuv: '#3b2621', estrelas: 0.1, estilo: 'brasa', via: '#1e1512', mar: '#1a1210', ac: { dia: '#e8a070', amanhecer: '#e8946a', noite: '#c98a70' }, horas: { noite: { fh: 0.7 }, dia: { f: 0.78 } } },
    sahrim: { t: '#d4bf8e', f: 0.62, hor: '#efdfb4', fh: 0.3, nev: '#d2bd92', nd: 0.42, chao: '#1a140c', solo: '#7a6440', cob: 0.28, nuv: '#ae9874', estrelas: 1.7, estilo: 'vidro', via: '#6b5838', mar: '#2c2a24', ar: 0.62, brilho: 1.45, nitido: 1, ac: { dia: '#fffdf6' }, horas: { dia: { f: 0.75, fh: 0.45 }, noite: { fh: 0 } } },
    durnhal: { t: '#5a6478', f: 0.6, nev: '#7d8492', nd: 0.72, chao: '#0b0c0f', solo: '#23252a', cob: 0.62, nuv: '#3c404a', estrelas: 0.7, estilo: 'ferro', via: '#2a2a2d', mar: '#151a1f' },
    aelvarin: { t: '#4a6e48', f: 0.66, hor: '#bcae5e', fh: 0.25, nev: '#86a476', nd: 1, chao: '#08100a', solo: '#1d2a1a', cob: 0.45, nuv: '#3b5038', estrelas: 0.6, estilo: 'seiva', via: '#2b2818', mar: '#132018', luzes: [240, 200, 110] },
    planicie_rubra: { t: '#8c3b2f', f: 0.72, hor: '#c24a30', fh: 0.4, nev: '#8c5248', nd: 0.72, chao: '#120807', solo: '#341a15', cob: 0.6, nuv: '#4f2622', estrelas: 0.5, estilo: 'lona', via: '#3b1c16', mar: '#24120f' },
    ermo_branco: { t: '#b6c6d2', f: 0.65, nev: '#cfd8de', nd: 0.85, chao: '#141a20', solo: '#8593a0', cob: 0.6, nuv: '#919daa', estrelas: 1.25, estilo: 'neve', via: '#4f5963', mar: '#1b252d' },
    mares_cinzentas: { t: '#4e6474', f: 0.62, nev: '#8c9ca8', nd: 0.85, chao: '#0a0f13', solo: '#222a30', cob: 0.7, nuv: '#3c4852', estrelas: 0.5, estilo: 'coral', via: '#2d3236', mar: '#1c262d', ac: { noite: '#d0dbe2' } },
    limiar: { t: '#4a3756', f: 0.7, nev: '#6e6474', nd: 0.8, chao: '#0b090c', solo: '#211b1f', cob: 0.6, nuv: '#3b3442', estrelas: 0, sat: 0.3, estilo: 'osso', via: '#2a2528', mar: '#141216', cortado: 1, vortice: 1, ar: 1.35 },
    _neutra: { t: '#5a5650', f: 0.3, nev: '#8c8780', nd: 0.7, chao: '#100e0d', cob: 0.55, nuv: '#4a4744', estrelas: 0.6, estilo: 'pedra', via: '#2d2a26', mar: '#161a1d' }
  },

  /* ---------- O quadro inteiro ---------- */
  /* o quadro e os buffers são reaproveitados: criar canvas novos a cada imagem enche a memória e
     deixa o navegador cada vez mais lento */
  /* pinta os quatro planos (cada um W + 2·M de largura). Coordenadas: x de 0 a P.W, e a parte que
     aparece no url vai de M a M + W. */
  pintar(q) {
    const F = FUNDOS, WT = F.W + 2 * F.M;
    if (!F._planos) { F._planos = {}; for (const k of F.PLANOS) F._planos[k] = F.tela(WT, F.H).getContext('2d'); }
    for (const k of F.PLANOS) F.zerar(F._planos[k], WT, F.H);
    const P = F.contexto(F._planos.ceu, q);
    P.planos = F._planos;
    P.plano = 'ceu';
    P.clima = F.clima(q);
    if (P.estrato !== 'superficie' && F.ESTRATO[P.estrato]) {
      /* os outros estratos pintam os quatro planos do seu jeito (o marco do reino no horizonte só aparece do alto) */
      P.semHorizonte = P.estrato !== 'alto';
      F.ESTRATO[P.estrato](P);
    } else {
      F.ceu(P);
      F.estrelas(P);
      if (P.pais.ceu) P.pais.ceu(P);
      F.astro(P);
      F.nuvens(P);
      F.plano(P, 'longe');
      if (F.TIPO[P.tipo]) F.TIPO[P.tipo](P); else F.lugar(P, P.tipo);
    }
    F.acabamento(P);
    return P;
  },
  zerar(c, w, h) {
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    c.lineCap = 'butt'; c.lineJoin = 'miter'; c.lineWidth = 1; c.clearRect(0, 0, w, h);
  },
  /* passa a desenhar no plano seguinte (só anda para a frente: céu, longe, meio, frente) */
  plano(P, nome) {
    const F = FUNDOS;
    if (!P.planos || F.PLANOS.indexOf(nome) <= F.PLANOS.indexOf(P.plano)) return;
    /* ao sair do plano de longe: o marco do reino no horizonte, na frente da última serra */
    if (P.plano === 'longe') F.horizonteReino(P);
    P.plano = nome;
    P.c = P.planos[nome];
  },
  /* empilha os planos no quadro de 1280×560 (e, no url, pinta as partículas paradas por cima) */
  compor(P, comParticulas) {
    const F = FUNDOS;
    if (!F._quadro) F._quadro = F.tela(F.W, F.H);
    const c = F._quadro.getContext('2d');
    F.zerar(c, F.W, F.H);
    for (const k of F.PLANOS) c.drawImage(P.planos[k].canvas, -F.M, 0);
    if (comParticulas && P.clima.particulas) { c.save(); c.translate(-F.M, 0); P.c = c; F.particulasParadas(P, P.clima.particulas); c.restore(); }
    return F._quadro;
  },

  contexto(c, o) {
    const F = FUNDOS, W = F.W + 2 * F.M, H = F.H, Hr = F.HORAS[o.hora];
    /* o bioma troca peças da região (fundo, chão, beira, frente, ar, paleta); o resto vem da região */
    const b = F.biomaDef(o.reg, o.bioma), base = F.PAIS[o.reg] || F.PAIS._neutra, pais = Object.assign({}, base);
    for (const k of ['fundo', 'sobreChao', 'beira', 'frente', 'ar', 'ceu', 'solitario', 'mar']) if (b[k]) pais[k] = b[k];
    if (b.chao) pais.chao = Object.assign({}, base.chao, b.chao);
    const R = Object.assign({}, F.REG[o.reg], b.R || {});
    const s = F.hashTexto(o.chave);
    const P = { c, W, H, V0: F.M, VW: F.W, R, Hr, reg: o.reg, bioma: b, tipo: o.tipo, sub: o.sub, hora: o.hora, local: o.local, pais, texs: {} };
    P.rnd = F.gerador(s);
    P.rr = (a, b) => a + P.rnd() * (b - a);
    P.lado = () => (P.rnd() < 0.5 ? -1 : 1);
    P.N = F.ruidos(s ^ 0x2c1b3c6d);
    /* reino (arquitetura) e um acaso só dele, para as escolhas do reino não mexerem no resto do quadro */
    P.reino = F.reinoDe(o.reg);
    P.rRei = F.gerador(s ^ 0x5f3759df);
    P.hz = Math.round(H * 0.46);
    P.chaoY = Math.round(H * 0.545);
    const aj = (R.horas && R.horas[o.hora]) || {}, f = aj.f !== undefined ? aj.f : R.f;
    let tinta = F.rgb(R.t);
    /* região que existe em REGIOES mas não tem paleta aqui: usa a cor do mapa */
    if (o.reg === '_neutra' && typeof REGIOES !== 'undefined' && REGIOES && REGIOES[o.pedida] && /^#[0-9a-f]{6}$/i.test(REGIOES[o.pedida].cor || '')) tinta = F.rgb(REGIOES[o.pedida].cor);
    P.cZ = F.mix(F.rgb(Hr.z), F.mul(tinta, 0.4), f * 0.5);
    P.cM = F.mix(F.rgb(Hr.m), F.mul(tinta, 0.8), f * 0.75);
    P.cH = F.mix(F.rgb(Hr.h), tinta, f * 0.7);
    if (R.hor) P.cH = F.mix(P.cH, F.rgb(R.hor), aj.fh !== undefined ? aj.fh : R.fh);
    P.cNev = F.mix(F.rgb(Hr.nev), F.mul(F.rgb(R.nev), 0.35 + 0.65 * Hr.luz), 0.55);
    P.nd = R.nd;
    P.luz = Hr.luz;
    P.cEsc = F.mul(F.rgb(R.chao), 0.45 + 0.55 * Hr.luz);
    P.astro = { tipo: Hr.astro, x: W * (Hr.ax + (P.rnd() - 0.5) * 0.18), y: H * (Hr.ay + (P.rnd() - 0.5) * 0.04), r: Hr.ar * (R.ar || 1), cor: F.rgb((R.ac && R.ac[o.hora]) || Hr.ac), brilho: Hr.brilho * (R.brilho || 1) };
    P.cor = d => F.mix(F.mix(P.cH, P.cNev, 0.5), P.cEsc, Math.pow(F.lim(d, 0, 1), 0.8));
    P.css = (d, a) => F.css(P.cor(d), a);
    P.acesas = { noite: 1, crepusculo: 0.75, amanhecer: 0.45, dia: 0 }[o.hora];
    P.estilo = R.estilo;
    P.cultura = F.cultura(o.reg);
    P.estrato = o.estrato || 'superficie';
    P.variante = o.variante || '';
    P.kr = P.reino ? P.reino.estilo : null;
    P.mito = F.mito(P.reino);
    if (P.pais.prep) P.pais.prep(P);
    return P;
  },
  /* REINOS (js/culturas_4.js), se existir: as cores do reino e o texto da cosmologia e da arquitetura */
  mito(rn) {
    const F = FUNDOS, out = { cores: [], txt: '', tem: () => false };
    if (!rn) return out;
    try {
      if (typeof REINOS !== 'undefined' && REINOS && rn.id && REINOS[rn.id]) {
        const R = REINOS[rn.id];
        if (Array.isArray(R.cores)) out.cores = R.cores.filter(h => typeof h === 'string' && /^#[0-9a-f]{6}$/i.test(h)).map(F.rgb);
        out.txt = F.semAcento([R.resumo, R.arquitetura, R.cosmologia, R.queda && R.queda.baixo].filter(x => typeof x === 'string').join(' '));
      }
    } catch (e) { /* sem REINOS: fica o desenho interno */ }
    out.tem = k => out.txt.indexOf(k) >= 0;
    return out;
  },

  /* CULTURAS (outro módulo, se existir) só inspira detalhes: palafitas, telhados de palha, cúpulas, tendas */
  cultura(reg) {
    const out = {};
    try {
      if (typeof CULTURAS !== 'undefined' && CULTURAS && CULTURAS[reg]) {
        const t = JSON.stringify(CULTURAS[reg].arquitetura || '').toLowerCase();
        out.palafita = /palafita/.test(t);
        out.palha = /palha|sapê|colmo/.test(t);
        out.cupula = /c[úu]pula|domo/.test(t);
        out.tenda = /tenda|lona/.test(t);
      }
    } catch (e) { /* sem culturas: segue a região */ }
    return out;
  },

  /* ---------- Céu ---------- */
  ceu(P) {
    const F = FUNDOS, { c, W, H, hz } = P, a = P.astro;
    const g = c.createLinearGradient(0, 0, 0, hz + 30);
    g.addColorStop(0, F.css(P.cZ)); g.addColorStop(0.55, F.css(P.cM)); g.addColorStop(1, F.css(P.cH));
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'screen';
    const rg = c.createRadialGradient(a.x, a.y, 0, a.x, a.y, W * 0.6);
    rg.addColorStop(0, F.css(a.cor, 0.3 * a.brilho)); rg.addColorStop(0.3, F.css(a.cor, 0.1 * a.brilho)); rg.addColorStop(1, F.css(a.cor, 0));
    c.fillStyle = rg; c.fillRect(0, 0, W, H);
    const hg = c.createLinearGradient(0, hz - 140, 0, hz + 20);
    hg.addColorStop(0, F.css(P.cH, 0)); hg.addColorStop(1, F.css(F.mix(P.cH, a.cor, 0.25), 0.35 * a.brilho));
    c.fillStyle = hg; c.fillRect(0, hz - 140, W, 160);
    c.globalCompositeOperation = 'source-over';
  },

  estrelas(P) {
    const F = FUNDOS, { c, W, rnd } = P, k = P.Hr.estrelas * P.R.estrelas;
    if (!(k > 0)) return;
    const n = Math.round(300 * k);
    for (let i = 0; i < n; i++) {
      const x = rnd() * W, y = Math.pow(rnd(), 1.35) * P.hz * 0.95, b = rnd();
      const a = (0.18 + b * b * 0.8) * (1 - (y / P.hz) * 0.75) * Math.min(1, k);
      const s = b > 0.965 ? 2.1 : b > 0.75 ? 1.4 : 1;
      c.fillStyle = `rgba(228,229,236,${a.toFixed(3)})`;
      c.fillRect(x, y, s, s);
      if (b > 0.988) { F.brilho(P, x + 1, y + 1, 7, [220, 226, 240], 0.3 * a, true); }
    }
  },

  astro(P) {
    const F = FUNDOS, { c } = P, a = P.astro, lua = a.tipo === 'lua';
    const R0 = a.r * (lua ? 7 : 9);
    const g = c.createRadialGradient(a.x, a.y, a.r * 0.6, a.x, a.y, R0);
    g.addColorStop(0, F.css(a.cor, (lua ? 0.24 : 0.45) * a.brilho)); g.addColorStop(0.3, F.css(a.cor, (lua ? 0.07 : 0.14) * a.brilho)); g.addColorStop(1, F.css(a.cor, 0));
    c.globalCompositeOperation = 'screen'; c.fillStyle = g; c.fillRect(a.x - R0, a.y - R0, R0 * 2, R0 * 2); c.globalCompositeOperation = 'source-over';
    if (P.R.cortado) { F.astroCortado(P); return; }
    /* sol de dia atrás do céu encoberto: disco velado (no deserto, um prego branco nítido) */
    const velado = !lua && P.hora === 'dia' && !P.R.nitido;
    if (velado) c.globalAlpha = 0.45;
    F.disco(P, a.x, a.y, a.r, lua);
    c.globalAlpha = 1;
    if (velado) F.brilho(P, a.x, a.y, a.r * 2.6, a.cor, 0.35);
  },
  /* luz do astro espalhada sobre as silhuetas distantes (perspectiva aérea) */
  halo(P) {
    const F = FUNDOS, c = P.planos ? P.planos.longe : P.c, a = P.astro, r = P.VW * 0.45;
    const g = c.createRadialGradient(a.x, Math.max(a.y, P.hz * 0.7), 0, a.x, Math.max(a.y, P.hz * 0.7), r);
    g.addColorStop(0, F.css(F.mix(a.cor, P.cH, 0.4), 0.2 * a.brilho)); g.addColorStop(1, F.css(P.cH, 0));
    /* só sobre o que já está pintado no plano de longe (source-atop), para o plano continuar recortado */
    c.globalCompositeOperation = 'source-atop'; c.fillStyle = g; c.fillRect(0, 0, P.W, P.chaoY + 20); c.globalCompositeOperation = 'source-over';
  },
  disco(P, x, y, r, lua) {
    const F = FUNDOS, c = P.c, a = P.astro;
    const g = c.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r);
    if (lua) { g.addColorStop(0, F.css(F.mix(a.cor, [255, 255, 255], 0.3))); g.addColorStop(1, F.css(F.mul(a.cor, 0.74))); }
    else { g.addColorStop(0, F.css(F.mix(a.cor, [255, 255, 255], 0.65))); g.addColorStop(1, F.css(a.cor)); }
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    if (lua) {
      c.save(); c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.clip();
      c.fillStyle = F.css(F.mul(a.cor, 0.5), 0.2);
      for (let i = 0; i < 7; i++) { c.beginPath(); c.ellipse(x + (P.rnd() - 0.5) * r * 1.3, y + (P.rnd() - 0.5) * r * 1.3, r * P.rr(0.14, 0.42), r * P.rr(0.1, 0.3), P.rnd() * 3, 0, Math.PI * 2); c.fill(); }
      c.restore();
    }
  },
  /* O Limiar: a lua (ou o sol) cortada em dez, como a Morte Una */
  astroCortado(P) {
    const F = FUNDOS, c = P.c, a = P.astro, r = a.r, giro = P.rnd() * Math.PI;
    F.brilho(P, a.x, a.y, r * 2.4, [160, 40, 40], 0.3, true);
    for (let k = 0; k < 10; k++) {
      const a0 = giro + (k * Math.PI) / 5, a1 = a0 + Math.PI / 5, meio = (a0 + a1) / 2, afasta = r * P.rr(0.22, 0.75), gira = P.rr(-0.25, 0.25);
      const ox = a.x + Math.cos(meio) * afasta, oy = a.y + Math.sin(meio) * afasta;
      c.save(); c.translate(ox, oy); c.rotate(gira); c.translate(-ox, -oy);
      c.beginPath(); c.moveTo(ox, oy); c.arc(ox, oy, r, a0 + 0.03, a1 - 0.03); c.closePath(); c.clip();
      F.disco(P, ox, oy, r, true);
      c.restore();
    }
  },

  /* nuvens por ruído num buffer pequeno, ampliado com suavização (pinceladas macias) */
  nuvens(P) {
    const F = FUNDOS, { W, N, R, Hr } = P, s = 4;
    const w = Math.ceil(W / s), h = Math.ceil((P.hz + 30) / s);
    if (!F._nuv || F._nuv.width !== w || F._nuv.height !== h) { F._nuv = F.tela(w, h); F._nuvImg = F._nuv.getContext('2d').createImageData(w, h); }
    const cv = F._nuv, cx = cv.getContext('2d'), img = F._nuvImg, d = img.data;
    const tint = F.rgb(R.nuv);
    const cE = F.mix(F.rgb(Hr.nuvE), F.mul(tint, 0.5 + Hr.luz * 0.5), 0.35), cL = F.mix(F.rgb(Hr.nuvL), tint, 0.22);
    const limiar = 1 - R.cob, baixa = !!R.nBaixa;
    const ax = P.astro.x / s, ay = P.astro.y / s;
    const vort = P.vort, vx = vort ? vort.x / s : 0, vy = vort ? vort.y / s : 0;
    for (let y = 0; y < h; y++) {
      const v = y / h;
      const mask = baixa ? 1 - Math.pow(Math.max(0, v - 0.82) / 0.18, 2) : Math.min(1, (1 - v) / 0.38);
      const ey = 4 + v * 10;
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        let u = (x / w) * 3.2, q = v * ey;
        if (vort) {
          const dx = (x - vx) / w, dy = ((y - vy) / w) * 2.2, rr = Math.sqrt(dx * dx + dy * dy), ang = 3.4 / (rr * 7 + 0.7);
          const cs = Math.cos(ang), sn = Math.sin(ang);
          u = (dx * cs - dy * sn) * 6.5 + 3; q = (dx * sn + dy * cs) * 6.5 + 3;
        }
        const wv = N.fbm(u * 0.6 + 7.3, q * 0.5 + 2.1, 3);
        const n0 = N.fbm(u + wv * 1.4, q + wv * 0.7, 5);
        const n = (n0 - 0.5) * 2.3 + 0.5;
        let den = (n - limiar) / 0.32;
        if (den <= 0 || mask <= 0) { d[i + 3] = 0; continue; }
        if (den > 1) den = 1;
        den = den * den * (3 - 2 * den) * mask;
        const dx = ax - x, dy = ay - y, dist = Math.sqrt(dx * dx + dy * dy) + 0.001;
        const n1 = N.fbm(u + wv * 1.4 + (dx / dist) * 0.09, q + wv * 0.7 + (dy / dist) * 0.09, 4);
        const borda = Math.max(0, Math.min(1, (n0 - n1) * 9 + 0.35));
        const perto = Math.exp(-dist / (w * 0.2));
        const k = Math.min(1, borda * 0.55 + perto * 0.8 * (1.2 - den) + (1 - den) * 0.12);
        d[i] = cE[0] + (cL[0] - cE[0]) * k; d[i + 1] = cE[1] + (cL[1] - cE[1]) * k; d[i + 2] = cE[2] + (cL[2] - cE[2]) * k;
        d[i + 3] = den * 240;
      }
    }
    cx.putImageData(img, 0, 0);
    const c = P.c;
    c.imageSmoothingEnabled = true;
    if ('imageSmoothingQuality' in c) c.imageSmoothingQuality = 'high';
    c.drawImage(cv, 0, 0, w * s, h * s);
  },

  /* ---------- Camadas de silhueta ---------- */
  perfil(P, o) {
    const { W, N } = P, passo = 4, n = Math.ceil(W / passo) + 2, bruto = new Float32Array(n), ys = new Float32Array(n);
    const off = P.rnd() * 500, fq = o.freq || 3;
    let mn = Infinity, mx = -Infinity;
    for (let i = 0; i < n; i++) {
      const u = (i * passo) / W, x = u * fq + off;
      let v;
      if (o.forma === 'serra') {
        let a = 0, amp = 1, f = 1, t = 0;
        for (let k = 0; k < 6; k++) { const r = N.r(x * f, k * 17.3 + off); const q = 1 - Math.abs(r * 2 - 1); a += amp * q * q; t += amp; amp *= 0.5; f *= 2.13; }
        v = a / t + N.fbm(x * 0.45, off + 3, 2) * 0.9;
      } else if (o.forma === 'duna') {
        const p = x * 1.25 + (N.fbm(x * 0.5, off, 3) - 0.5) * 1.6;
        const k = Math.floor(p), fr = p - k, alt = 0.35 + 0.65 * N.h(k, 91);
        const sd = fr < 0.7 ? fr / 0.7 : (1 - fr) / 0.3;
        v = alt * sd * sd * (3 - 2 * sd) + N.fbm(x * 0.3, off + 9, 2) * 0.55;
      } else if (o.forma === 'mesa') {
        /* mesetas: topos chatos e encostas íngremes */
        const b = N.fbm(x * 0.8, off, 3), t = Math.max(0, Math.min(1, (b - 0.47) / 0.06));
        v = t * t * (3 - 2 * t) * (0.85 + N.fbm(x * 0.3, off + 4, 2) * 0.3) + N.fbm(x * 7, off + 2, 2) * 0.06;
      } else if (o.forma === 'gelo') {
        /* blocos de gelo: degraus angulosos */
        const b = N.fbm(x * 1.2, off, 3) * 7, k = Math.floor(b), fr = b - k;
        v = (k + (fr > 0.8 ? (fr - 0.8) * 5 : 0)) / 7 + N.r(x * 9, off) * 0.04;
      } else if (o.forma === 'plano') {
        v = N.fbm(x, off, 3) + N.fbm(x * 6, off + 5, 2) * 0.15;
      } else {
        v = N.fbm(x, off, 4) + N.fbm(x * 5, off + 7, 2) * 0.08;
      }
      if (o.env) v += o.env(u);
      bruto[i] = v;
      if (v < mn) mn = v;
      if (v > mx) mx = v;
    }
    const esc = mx - mn > 1e-6 ? 1 / (mx - mn) : 0, pot = o.pot || 1;
    /* bruto é Float32: o arredondamento pode cair um fio abaixo de mn, e pow(negativo) dá NaN */
    for (let i = 0; i < n; i++) ys[i] = o.y - o.amp * Math.pow(Math.max(0, Math.min(1, (bruto[i] - mn) * esc)), pot);
    return ys;
  },
  linha(ys, passo = 4) {
    return x => { const t = Math.max(0, Math.min(ys.length - 1.001, x / passo)), k = Math.floor(t); return ys[k] + (ys[k + 1] - ys[k]) * (t - k); };
  },
  camada(P, o) {
    const F = FUNDOS, { c, W, H } = P, passo = 4;
    const ys = o.ys || F.perfil(P, o);
    const cor = o.rgb || P.cor(o.d);
    let topo = Infinity;
    for (let i = 0; i < ys.length; i++) if (ys[i] < topo) topo = ys[i];
    const base = o.base || H;
    const fim = Math.max(topo + 20, o.y + (o.fade !== undefined ? o.fade : 50));
    const nev = o.nevoa !== undefined ? o.nevoa : Math.min(0.85, 0.5 * P.nd);
    const g = c.createLinearGradient(0, topo, 0, fim);
    g.addColorStop(0, F.css(cor)); g.addColorStop(1, F.css(F.mix(cor, P.cNev, nev)));
    c.fillStyle = g;
    c.beginPath(); c.moveTo(-4, base);
    for (let i = 0; i < ys.length; i++) c.lineTo(i * passo, ys[i]);
    c.lineTo(W + 4, base); c.closePath(); c.fill();
    const borda = o.borda !== undefined ? o.borda : (P.hora === 'crepusculo' || P.hora === 'amanhecer' ? 0.22 : 0.08);
    if (borda > 0) {
      c.strokeStyle = F.css(F.mix(cor, P.astro.cor, 0.55), borda); c.lineWidth = 1.3;
      c.beginPath(); for (let i = 0; i < ys.length; i++) c[i ? 'lineTo' : 'moveTo'](i * passo, ys[i]); c.stroke();
    }
    const L = { ys, cor, css: F.css(cor), topo, y: o.y, d: o.d, em: F.linha(ys, passo) };
    L.corEm = y => F.css(F.mix(cor, P.cNev, nev * F.lim((y - topo) / (fim - topo), 0, 1)));
    if (P.plano === 'longe') P.ultimaLonge = L;
    return L;
  },
  /* espalha n objetos sobre uma silhueta */
  sobre(P, L, n, x0, x1, fn) { for (let i = 0; i < n; i++) { const x = x0 + P.rnd() * (x1 - x0); fn(x, L.em(x) + 1, i); } },

  /* névoa em faixa: véu liso mais fiapos de textura */
  neblina(P, y, alt, alfa, cor) {
    if (!(alfa > 0)) return;
    const F = FUNDOS, { c, W } = P, rgb = cor || P.cNev;
    const g = c.createLinearGradient(0, y - alt / 2, 0, y + alt / 2);
    g.addColorStop(0, F.css(rgb, 0)); g.addColorStop(0.5, F.css(rgb, Math.min(1, alfa * 0.45))); g.addColorStop(1, F.css(rgb, 0));
    c.fillStyle = g; c.fillRect(0, y - alt / 2, W, alt);
    const tex = F.texNevoa(P, rgb), faixa = Math.floor(P.rnd() * 3);
    c.save(); c.globalAlpha = Math.min(1, alfa * 0.85);
    if (P.rnd() < 0.5) { c.translate(W, 0); c.scale(-1, 1); }
    c.drawImage(tex, 0, faixa * 48, 256, 48, -W * 0.1 - P.rnd() * W * 0.15, y - alt * 0.6, W * 1.35, alt * 1.2);
    c.restore();
  },
  /* fiapos de névoa: a forma (alfa) é gerada uma vez só; cada cor é um tingimento rápido dela */
  texNevoa(P, rgb) {
    const F = FUNDOS, chave = 'n' + rgb.map(Math.round).join(',');
    if (P.texs[chave]) return P.texs[chave];
    if (!F._nevoa) {
      const w = 256, h = 144, cv = F.tela(w, h), c = cv.getContext('2d'), img = c.createImageData(w, h), d = img.data, N = F.ruidos(7741);
      for (let y = 0; y < h; y++) {
        const borda = Math.pow(Math.sin((Math.PI * ((y % 48) + 0.5)) / 48), 1.4);
        for (let x = 0; x < w; x++) {
          const n = N.fbm(x / 38 + y * 0.013 + 40, y / 13 + 11, 4);
          const i = (y * w + x) * 4;
          d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = Math.max(0, Math.min(1, (n - 0.4) * 3)) * borda * 255;
        }
      }
      c.putImageData(img, 0, 0);
      F._nevoa = cv;
    }
    const cv = F.reusar(chave, 256, 144), c = cv.getContext('2d');
    c.globalCompositeOperation = 'copy'; c.drawImage(F._nevoa, 0, 0);
    c.globalCompositeOperation = 'source-in'; c.fillStyle = F.css(rgb); c.fillRect(0, 0, 256, 144);
    c.globalCompositeOperation = 'source-over';
    return (P.texs[chave] = cv);
  },
  /* pequenos canvas de textura: um cache global e limitado, em vez de criar um novo por imagem */
  _texs: new Map(),
  reusar(chave, w, h) {
    const F = FUNDOS, m = F._texs;
    let cv = m.get(chave);
    if (cv) { m.delete(chave); m.set(chave, cv); return cv; }
    if (m.size >= 48) { const velha = m.keys().next().value; cv = m.get(velha); m.delete(velha); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } }
    else cv = F.tela(w, h);
    m.set(chave, cv);
    return cv;
  },
  /* sprite redondo e macio (fumaça, brilho) */
  bolha(P, rgb) {
    const chave = 'b' + rgb.map(Math.round).join(',');
    if (P.texs[chave]) return P.texs[chave];
    const F = FUNDOS, cv = F.reusar(chave, 64, 64), c = cv.getContext('2d'), g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, F.css(rgb, 1)); g.addColorStop(0.45, F.css(rgb, 0.5)); g.addColorStop(1, F.css(rgb, 0));
    c.globalCompositeOperation = 'copy'; c.fillStyle = g; c.fillRect(0, 0, 64, 64); c.globalCompositeOperation = 'source-over';
    return (P.texs[chave] = cv);
  },
  brilho(P, x, y, r, rgb, a, somar) {
    const F = FUNDOS, c = P.c;
    if (!(r > 0) || !(a > 0)) return;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, F.css(rgb, Math.min(1, a))); g.addColorStop(0.4, F.css(rgb, Math.min(1, a) * 0.35)); g.addColorStop(1, F.css(rgb, 0));
    if (somar !== false) c.globalCompositeOperation = 'lighter';
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
    c.globalCompositeOperation = 'source-over';
  },
  fumaca(P, x, y, alt, rgb, alfa, larg = 1, vento = 0.6) {
    const { c, rnd, N } = P, spr = FUNDOS.bolha(P, rgb);
    const n = Math.round(14 + alt / 10);
    for (let i = 0; i < n; i++) {
      const t = i / n, r = (5 + t * 46 * larg) * (0.7 + rnd() * 0.6);
      const px = x + vento * t * t * alt * 0.8 + (N.r(t * 5, x * 0.01) - 0.5) * 34 * t, py = y - t * alt;
      c.globalAlpha = alfa * (1 - t * 0.85) * (0.5 + rnd() * 0.5);
      c.drawImage(spr, px - r, py - r, r * 2, r * 2);
    }
    c.globalAlpha = 1;
  },
  janela(P, x, y, w, h, k = 1) {
    const a = P.acesas * k;
    if (!(a > 0)) return;
    const F = FUNDOS, c = P.c, cor = P.R.luzes || [236, 158, 78];
    c.fillStyle = F.css(cor, 0.14 * a); c.fillRect(x - w * 1.6, y - h * 0.8, w * 4.2, h * 2.6);
    c.fillStyle = F.css(cor, 0.85 * a); c.fillRect(x, y, w, h);
  },
  /* x de um elemento de moldura, junto à borda visível (fora da margem de paralaxe) */
  borda(P, lado) { return P.V0 + P.VW * (lado < 0 ? P.rr(0.015, 0.09) : P.rr(0.91, 0.985)); },

  /* ---------- Figuras ---------- */
  ave(P, x, y, k, fase, cor) {
    const c = P.c, up = fase * 2 - 1;
    c.fillStyle = cor;
    c.beginPath();
    c.moveTo(x - 7 * k, y - 3 * k * up);
    c.quadraticCurveTo(x - 3 * k, y - 2 * k * up - 1.2 * k, x - 0.7 * k, y - 0.5 * k);
    c.lineTo(x + 0.7 * k, y - 0.5 * k);
    c.quadraticCurveTo(x + 3 * k, y - 2 * k * up - 1.2 * k, x + 7 * k, y - 3 * k * up);
    c.quadraticCurveTo(x + 3 * k, y - 0.8 * k * up + 0.7 * k, x + 0.8 * k, y + 1.5 * k);
    c.lineTo(x - 0.8 * k, y + 1.5 * k);
    c.quadraticCurveTo(x - 3 * k, y - 0.8 * k * up + 0.7 * k, x - 7 * k, y - 3 * k * up);
    c.fill();
  },
  corvos(P, n, x, y, rx, ry, k, cor) {
    for (let i = 0; i < n; i++) { const a = P.rnd() * Math.PI * 2, r = Math.sqrt(P.rnd()); FUNDOS.ave(P, x + Math.cos(a) * r * rx, y + Math.sin(a) * r * ry, k * P.rr(0.55, 1.2), P.rnd(), cor); }
  },
  abutre(P, x, y, k, inc, cor) {
    const c = P.c;
    c.save(); c.translate(x, y); c.rotate(inc); c.scale(k, k); c.fillStyle = cor;
    for (const s of [-1, 1]) {
      c.beginPath(); c.moveTo(0, -1); c.lineTo(s * 6, -2.6); c.lineTo(s * 14, -2.2); c.lineTo(s * 17.5, -1.4); c.lineTo(s * 15.6, -0.6); c.lineTo(s * 17.8, 0.3);
      c.lineTo(s * 15.4, 0.8); c.lineTo(s * 17, 1.8); c.lineTo(s * 14, 1.9); c.lineTo(s * 6, 2.4); c.lineTo(0, 1.6); c.fill();
    }
    c.beginPath(); c.ellipse(0, 0.4, 2, 3.2, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(-1.6, 2.5); c.lineTo(0, 7); c.lineTo(1.6, 2.5); c.fill();
    c.restore();
  },
  abutres(P, n, x, y, r, k, cor) {
    for (let i = 0; i < n; i++) { const a = P.rnd() * Math.PI * 2, f = P.rr(0.55, 1); FUNDOS.abutre(P, x + Math.cos(a) * r * f, y + Math.sin(a) * r * 0.32 * f, k * P.rr(0.7, 1.2), Math.cos(a) * 0.25, cor); }
  },
  /* corpo pendurado pelo pescoço; (x, y) é o ponto da corda */
  corpo(P, x, y, s, cor, ang) {
    const c = P.c;
    c.save(); c.translate(x, y); c.rotate(ang || 0); c.scale(s, s);
    c.strokeStyle = cor; c.fillStyle = cor; c.lineCap = 'round';
    c.lineWidth = 0.9; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 15); c.stroke();
    c.beginPath(); c.ellipse(1.2, 18.5, 3.1, 3.7, 0.45, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(-4.2, 22.5); c.lineTo(4.2, 22.5); c.lineTo(3.3, 40); c.lineTo(-3.3, 40); c.closePath(); c.fill();
    c.lineWidth = 2.1; c.beginPath(); c.moveTo(-4, 23.5); c.lineTo(-4.6, 39); c.moveTo(4, 23.5); c.lineTo(4.7, 38.5); c.stroke();
    c.lineWidth = 2.5; c.beginPath(); c.moveTo(-1.6, 40); c.lineTo(-1.9, 57); c.moveTo(1.6, 40); c.lineTo(2.4, 56.5); c.stroke();
    c.restore();
  },
  /* pessoa de pé (y = pés); pose: 'capa', 'bracos' (braços erguidos), 'andando' */
  pessoa(P, x, y, s, cor, pose) {
    const c = P.c;
    c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = cor; c.strokeStyle = cor; c.lineCap = 'round';
    c.beginPath(); c.ellipse(0, -52, 3.6, 4.3, 0, 0, Math.PI * 2); c.fill();
    if (pose === 'bracos') {
      c.beginPath(); c.moveTo(-5, -46); c.lineTo(5, -46); c.lineTo(4, -24); c.lineTo(-4, -24); c.fill();
      c.lineWidth = 2.6; c.beginPath(); c.moveTo(-4.5, -45); c.lineTo(-10, -56); c.lineTo(-8, -66); c.moveTo(4.5, -45); c.lineTo(11, -54); c.lineTo(10, -65); c.stroke();
      c.lineWidth = 3; c.beginPath(); c.moveTo(-2, -25); c.lineTo(-3.5, 0); c.moveTo(2, -25); c.lineTo(3.5, 0); c.stroke();
    } else {
      const passo = pose === 'andando' ? 5 : 2;
      c.beginPath(); c.moveTo(-4.5, -47); c.quadraticCurveTo(-7, -30, -8 - passo * 0.4, 0); c.lineTo(8 + passo * 0.4, 0); c.quadraticCurveTo(7, -30, 4.5, -47); c.fill();
      c.beginPath(); c.moveTo(-3.8, -50); c.quadraticCurveTo(0, -61, 3.8, -50); c.fill();
    }
    c.restore();
  },
  arvoreMorta(P, x, y, alt, cor, o = {}) {
    const c = P.c, rnd = P.rnd, ganchos = [], prof = o.prof || 6, gross = (o.grossura || 0.06) * alt;
    c.strokeStyle = cor; c.fillStyle = cor; c.lineCap = 'round'; c.lineJoin = 'round';
    const galho = (x0, y0, ang, len, larg, p) => {
      const curva = (rnd() - 0.5) * len * 0.5;
      const x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len;
      const mx = (x0 + x1) / 2 - Math.sin(ang) * curva, my = (y0 + y1) / 2 + Math.cos(ang) * curva;
      c.lineWidth = Math.max(0.7, larg);
      c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mx, my, x1, y1); c.stroke();
      if (p < prof - 1 && p > 1 && Math.abs(Math.sin(ang)) < 0.6 && larg > 1.6) ganchos.push([x0 + (x1 - x0) * 0.7, y0 + (y1 - y0) * 0.7 + larg * 0.4, larg]);
      if (p <= 0 || len < 3) return;
      const filhos = rnd() < 0.3 ? 3 : 2;
      for (let i = 0; i < filhos; i++) {
        let a = ang + (i - (filhos - 1) / 2) * (0.55 + rnd() * 0.45) + (rnd() - 0.5) * 0.45;
        if (a > 0.3) a = 0.3 - rnd() * 0.3;
        if (a < -Math.PI - 0.3) a = -Math.PI - 0.3 + rnd() * 0.3;
        galho(x1, y1, a, len * (0.62 + rnd() * 0.2), larg * 0.64, p - 1);
      }
    };
    c.beginPath(); c.moveTo(x - gross * 1.7, y + 1); c.quadraticCurveTo(x - gross * 0.6, y - alt * 0.04, x - gross * 0.5, y - alt * 0.12);
    c.lineTo(x + gross * 0.5, y - alt * 0.12); c.quadraticCurveTo(x + gross * 0.6, y - alt * 0.04, x + gross * 1.8, y + 1); c.fill();
    galho(x, y - alt * 0.02, -Math.PI / 2 + (o.inclina !== undefined ? o.inclina : (rnd() - 0.5) * 0.35), alt * 0.34, gross, prof);
    return ganchos;
  },
  pendurar(P, ganchos, n, cor, s) {
    const usados = ganchos.slice().sort((a, b) => b[2] - a[2]).slice(0, Math.max(n * 3, 1));
    for (let i = 0; i < n && usados.length; i++) { const g = usados.splice(Math.floor(P.rnd() * usados.length), 1)[0]; FUNDOS.corpo(P, g[0], g[1], s || g[2] * 0.22, cor, P.rr(-0.08, 0.08)); }
  },
  pinheiro(P, x, y, h, cor, neve) {
    const c = P.c, n = 6 + Math.floor(P.rnd() * 4), larg = h * P.rr(0.2, 0.28), camadas = [];
    for (let k = 1; k <= n; k++) { const t = k / n; camadas.push([y - h + t * h * 0.86, larg * t * P.rr(0.8, 1.15)]); }
    c.fillStyle = cor;
    c.fillRect(x - h * 0.02, y - h * 0.16, h * 0.04, h * 0.16 + 1);
    c.beginPath(); c.moveTo(x, y - h);
    for (const [yy, ww] of camadas) { c.lineTo(x + ww, yy); c.lineTo(x + ww * 0.32, yy - h * 0.03); }
    for (let k = camadas.length - 1; k >= 0; k--) { const [yy, ww] = camadas[k]; c.lineTo(x - ww * 0.32, yy - h * 0.03); c.lineTo(x - ww, yy); }
    c.closePath(); c.fill();
    if (neve) {
      c.strokeStyle = neve; c.lineWidth = Math.max(1, Math.min(3, h * 0.012)); c.lineCap = 'round';
      c.beginPath();
      let ant = [y - h, 0];
      for (const [yy, ww] of camadas) { c.moveTo(x - ww * 0.15, ant[0] + (yy - ant[0]) * 0.35); c.lineTo(x - ww * 0.85, yy - h * 0.012); ant = [yy, ww]; }
      c.stroke();
    }
  },
  copa(P, x, y, h, cor) {
    const c = P.c; c.fillStyle = cor;
    c.fillRect(x - h * 0.03, y - h * 0.55, h * 0.06, h * 0.55 + 1);
    c.beginPath();
    for (let i = 0; i < 6; i++) { const a = P.rr(0, Math.PI * 2), r = h * P.rr(0.14, 0.26); c.moveTo(x + Math.cos(a) * h * 0.16 + r, y - h * 0.7 + Math.sin(a) * h * 0.13); c.arc(x + Math.cos(a) * h * 0.16, y - h * 0.7 + Math.sin(a) * h * 0.13, r, 0, Math.PI * 2); }
    c.fill();
  },
  forca(P, x, y, s, cor, o = {}) {
    const c = P.c, h = 112 * s, b = 50 * s, w = Math.max(1.4, 5.5 * s), dir = o.dir || 1;
    c.fillStyle = cor; c.strokeStyle = cor;
    c.fillRect(x - w / 2, y - h, w, h);
    c.fillRect(dir > 0 ? x - w / 2 : x - b - w / 2, y - h, b + w, w * 0.85);
    c.lineWidth = w * 0.65; c.beginPath(); c.moveTo(x, y - h + 28 * s); c.lineTo(x + dir * 26 * s, y - h + w * 0.5); c.stroke();
    c.beginPath(); c.moveTo(x - 12 * s, y + 1); c.lineTo(x - 6 * s, y - 6 * s); c.lineTo(x + 6 * s, y - 6 * s); c.lineTo(x + 12 * s, y + 1); c.fill();
    if (o.corpo !== false) FUNDOS.corpo(P, x + dir * (b - 5 * s), y - h + w * 0.8, s * 0.95, cor, P.rr(-0.06, 0.06));
  },
  /* forca de quatro braços (Encruzilhada) ou cadafalso com várias cordas */
  forcaGrande(P, x, y, s, cor, bracos) {
    const F = FUNDOS, c = P.c, h = 150 * s, w = Math.max(2, 8 * s);
    c.fillStyle = cor; c.strokeStyle = cor;
    c.fillRect(x - w / 2, y - h, w, h);
    if (bracos === 4) {
      const v = [[-1, 0, 62], [1, 0, 62], [-0.45, -0.18, 38], [0.5, -0.2, 40]];
      for (const [dx, dy, l] of v) {
        c.lineWidth = w * 0.75; c.beginPath(); c.moveTo(x, y - h + w); c.lineTo(x + dx * l * s, y - h + w + dy * l * s); c.stroke();
        F.corpo(P, x + dx * (l - 6) * s, y - h + w * 1.2 + dy * (l - 6) * s, s * (dy < 0 ? 0.85 : 1.05), cor, P.rr(-0.06, 0.06));
      }
    } else {
      const b = 130 * s;
      c.fillRect(x - w / 2, y - h, b, w);
      c.fillRect(x + b - w * 1.5, y - h, w, h);
      for (let i = 0; i < 3; i++) F.corpo(P, x + b * (0.25 + i * 0.25), y - h + w, s * 1.05, cor, P.rr(-0.05, 0.05));
      c.fillRect(x - 20 * s, y - 34 * s, b + 40 * s, 6 * s);
      for (let i = 0; i < 5; i++) c.fillRect(x - 18 * s + i * (b + 30 * s) / 4, y - 34 * s, 4 * s, 34 * s);
    }
  },
  gaiola(P, x, y, s, cor) {
    const c = P.c, h = 120 * s, w = Math.max(1.4, 5 * s), b = 36 * s;
    c.fillStyle = cor; c.strokeStyle = cor; c.lineCap = 'butt';
    c.fillRect(x - w / 2, y - h, w, h);
    c.fillRect(x - w / 2, y - h, b, w * 0.8);
    c.lineWidth = w * 0.55; c.beginPath(); c.moveTo(x, y - h + 22 * s); c.lineTo(x + 20 * s, y - h + w * 0.4); c.stroke();
    const cx = x + b - 5 * s, cy = y - h + 20 * s, cw = 9 * s, ch = 27 * s;
    c.lineWidth = Math.max(0.7, 1.1 * s);
    c.beginPath(); c.moveTo(cx, y - h + w * 0.8); c.lineTo(cx, cy - 5 * s); c.stroke();
    c.beginPath(); c.ellipse(cx, cy, cw, 5 * s, 0, Math.PI, 0); c.stroke();
    c.beginPath();
    for (let k = -2; k <= 2; k++) { const xx = cx + (k * cw) / 2.1; c.moveTo(xx, cy - (k === 0 ? 5 : 3.6) * s); c.lineTo(xx, cy + ch); }
    c.stroke();
    c.beginPath(); c.ellipse(cx, cy + ch, cw, 2.4 * s, 0, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.ellipse(cx, cy + ch * 0.45, cw, 2 * s, 0, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.ellipse(cx + 1 * s, cy + 5 * s, 3 * s, 3.4 * s, 0.4, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(cx - 5 * s, cy + 9 * s); c.lineTo(cx + 5 * s, cy + 9 * s); c.lineTo(cx + 4 * s, cy + ch - 1 * s); c.lineTo(cx - 6 * s, cy + ch - 1 * s); c.fill();
    c.lineWidth = 2 * s; c.beginPath(); c.moveTo(cx - 2 * s, cy + ch); c.lineTo(cx - 2.6 * s, cy + ch + 10 * s); c.stroke();
  },
  cruz(P, x, y, s, cor, ang) {
    const c = P.c; c.save(); c.translate(x, y); c.rotate(ang); c.fillStyle = cor;
    c.fillRect(-1.6 * s, -34 * s, 3.2 * s, 36 * s); c.fillRect(-10 * s, -25 * s, 20 * s, 3.2 * s);
    c.restore();
  },
  lapide(P, x, y, s, cor, ang) {
    const c = P.c; c.save(); c.translate(x, y); c.rotate(ang); c.fillStyle = cor;
    c.beginPath(); c.moveTo(-7 * s, 2 * s); c.lineTo(-7 * s, -12 * s); c.arc(0, -12 * s, 7 * s, Math.PI, 0); c.lineTo(7 * s, 2 * s); c.fill();
    c.restore();
  },
  tumulos(P, L, x0, x1, n, s0) {
    for (let i = 0; i < n; i++) {
      const x = x0 + P.rnd() * (x1 - x0), y = (typeof L === 'function' ? L(x) : L.em(x)) + P.rr(1, 4), s = s0 * P.rr(0.7, 1.2), a = P.rr(-0.4, 0.4);
      const cor = typeof L === 'function' ? P.css(0.7) : L.corEm(y - 8);
      if (P.rnd() < 0.55) FUNDOS.cruz(P, x, y, s, cor, a); else FUNDOS.lapide(P, x, y, s * 0.9, cor, a * 0.5);
    }
  },
  espantalho(P, x, y, s, cor) {
    const c = P.c, h = 100 * s, w = Math.max(1.3, 4.2 * s);
    c.save(); c.translate(x, y); c.rotate(P.rr(-0.07, 0.07)); c.scale(s, s);
    c.fillStyle = cor; c.strokeStyle = cor; c.lineCap = 'round';
    const H0 = -100;
    c.fillRect(-w / s / 2, H0, w / s, 102);
    c.fillRect(-30, H0 + 20, 60, Math.max(3.5, w / s * 0.9));
    c.beginPath(); c.ellipse(2.5, H0 + 14, 4.3, 5, 0.55, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(-6, H0 + 19); c.lineTo(6, H0 + 19); c.lineTo(5, H0 + 44); c.lineTo(6.5, H0 + 53); c.lineTo(3, H0 + 47); c.lineTo(1, H0 + 56); c.lineTo(-1.5, H0 + 48); c.lineTo(-4.5, H0 + 54); c.lineTo(-5, H0 + 44); c.closePath(); c.fill();
    c.lineWidth = 3.4; c.beginPath(); c.moveTo(-5, H0 + 21); c.lineTo(-27, H0 + 22); c.moveTo(5, H0 + 21); c.lineTo(27, H0 + 22); c.stroke();
    c.lineWidth = 2.4; c.beginPath(); c.moveTo(-27, H0 + 22); c.lineTo(-29, H0 + 33); c.moveTo(27, H0 + 22); c.lineTo(28.5, H0 + 34); c.stroke();
    c.lineWidth = 3; c.beginPath(); c.moveTo(-2, H0 + 50); c.lineTo(-1.2, H0 + 74); c.moveTo(2, H0 + 50); c.lineTo(1.4, H0 + 73); c.stroke();
    c.restore();
  },
  juncos(P, x0, x1, yfn, h, cor, n) {
    const c = P.c; c.strokeStyle = cor; c.fillStyle = cor; c.lineWidth = 1.2; c.lineCap = 'round';
    const pontas = [];
    c.beginPath();
    for (let i = 0; i < n; i++) {
      const x = x0 + P.rnd() * (x1 - x0), y = yfn(x), hh = h * P.rr(0.45, 1.1), inc = P.rr(-0.25, 0.3) * hh;
      c.moveTo(x, y); c.quadraticCurveTo(x + inc * 0.2, y - hh * 0.6, x + inc, y - hh);
      if (P.rnd() < 0.3) pontas.push([x + inc * 0.85, y - hh * 0.88, hh]);
    }
    c.stroke();
    c.beginPath();
    for (const [x, y, hh] of pontas) { c.moveTo(x + hh * 0.035, y); c.ellipse(x, y, hh * 0.035 + 0.6, hh * 0.1 + 1, 0.1, 0, Math.PI * 2); }
    c.fill();
  },
  trigo(P, x0, x1, yfn, h, cor, n, alfa = 1) {
    const c = P.c; c.strokeStyle = cor; c.fillStyle = cor; c.lineWidth = 1; c.lineCap = 'round'; c.globalAlpha = alfa;
    const espigas = [];
    c.beginPath();
    for (let i = 0; i < n; i++) {
      const x = x0 + P.rnd() * (x1 - x0), y = yfn(x), hh = h * P.rr(0.5, 1.15), inc = P.rr(-0.1, 0.35) * hh;
      c.moveTo(x, y); c.quadraticCurveTo(x + inc * 0.25, y - hh * 0.6, x + inc, y - hh);
      if (P.rnd() < 0.65) espigas.push([x + inc, y - hh, hh, inc / hh]);
    }
    c.stroke();
    c.beginPath();
    for (const [x, y, hh, a] of espigas) { c.moveTo(x, y); c.ellipse(x + a * hh * 0.08, y - hh * 0.08, Math.max(0.7, hh * 0.035), Math.max(1.4, hh * 0.11), a * 0.9, 0, Math.PI * 2); }
    c.fill();
    c.globalAlpha = 1;
  },
  estandarte(P, x, y, s, cor, pano) {
    const c = P.c, h = 120 * s;
    c.save(); c.translate(x, y); c.rotate(P.rr(-0.3, 0.3));
    c.fillStyle = cor; c.fillRect(-1.6 * s, -h, 3.2 * s, h);
    c.fillRect(-2 * s, -h + 4 * s, 32 * s, 2.4 * s);
    c.beginPath(); c.moveTo(0, -h + 6 * s); c.lineTo(30 * s, -h + 6 * s);
    const fundo = -h + P.rr(36, 54) * s;
    for (let k = 0; k <= 8; k++) c.lineTo(30 * s - k * 3.75 * s, fundo + P.rr(-7, 5) * s + (k % 2 ? -5 * s : 0));
    c.lineTo(0, -h + 42 * s); c.closePath();
    c.fillStyle = pano; c.fill();
    c.restore();
  },
  espada(P, x, y, s, cor, ang) {
    const c = P.c; c.save(); c.translate(x, y); c.rotate(ang); c.fillStyle = cor;
    c.fillRect(-0.9 * s, -26 * s, 1.8 * s, 27 * s);
    c.fillRect(-5 * s, -27.5 * s, 10 * s, 1.8 * s);
    c.fillRect(-0.8 * s, -34 * s, 1.6 * s, 7 * s);
    c.beginPath(); c.arc(0, -34.5 * s, 1.5 * s, 0, Math.PI * 2); c.fill();
    c.restore();
  },
  espadas(P, yfn, x0, x1, n, s0, d0, d1) {
    for (let i = 0; i < n; i++) {
      const t = P.rnd(), x = x0 + P.rnd() * (x1 - x0), y = yfn(x) + t * 8;
      FUNDOS.espada(P, x, y, s0 * (0.6 + t * 0.6), P.css(d0 + (d1 - d0) * t), P.rr(-0.35, 0.35));
    }
  },
  estacas(P, x0, x1, yfn, h, cor, o = {}) {
    const c = P.c, passo = o.passo || 7;
    c.fillStyle = cor;
    for (let x = x0; x < x1; x += passo * P.rr(0.75, 1.3)) {
      const y = yfn(x) + 2, hh = h * P.rr(0.75, 1.2), w = passo * 0.42, inc = P.rr(-0.12, 0.12);
      c.save(); c.translate(x, y); c.rotate(inc);
      c.beginPath(); c.moveTo(-w, 0); c.lineTo(-w, -hh); c.lineTo(0, -hh - w * 2.6); c.lineTo(w, -hh); c.lineTo(w, 0); c.fill();
      if (o.cabecas && P.rnd() < o.cabecas) { c.beginPath(); c.arc(0, -hh - w * 2.4, w * 1.6, 0, Math.PI * 2); c.fill(); }
      c.restore();
    }
  },
  /* tronco colossal (Aelvarin), com raízes e gente crescida na casca */
  arvoreGigante(P, x, y, larg, cor, o = {}) {
    const F = FUNDOS, c = P.c, topo = o.topo !== undefined ? o.topo : -20, curva = P.rr(-0.25, 0.25) * larg;
    c.fillStyle = cor;
    c.beginPath(); c.moveTo(x - larg * 1.6, y + 2);
    c.quadraticCurveTo(x - larg * 0.7, y - 10, x - larg * 0.55, y - (y - topo) * 0.25);
    c.quadraticCurveTo(x - larg * 0.42 + curva, y - (y - topo) * 0.65, x - larg * 0.4 + curva * 0.6, topo);
    c.lineTo(x + larg * 0.4 + curva * 0.6, topo);
    c.quadraticCurveTo(x + larg * 0.42 + curva, y - (y - topo) * 0.65, x + larg * 0.55, y - (y - topo) * 0.25);
    c.quadraticCurveTo(x + larg * 0.7, y - 10, x + larg * 1.7, y + 2);
    c.fill();
    /* raízes */
    c.strokeStyle = cor; c.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      const s = i % 2 ? 1 : -1, l = larg * P.rr(0.9, 1.8);
      c.lineWidth = larg * P.rr(0.06, 0.12);
      c.beginPath(); c.moveTo(x + s * larg * 0.3, y - larg * 0.4); c.quadraticCurveTo(x + s * l * 0.7, y - larg * 0.3, x + s * l, y + P.rr(0, 6)); c.stroke();
    }
    /* casca: veios mais claros */
    const veio = F.mix(F.rgb(P.R.t), P.cNev, 0.5);
    c.strokeStyle = F.css(veio, 0.12 + 0.1 * P.luz); c.lineWidth = 1.2;
    c.beginPath();
    for (let i = 0; i < 14; i++) { const xx = x + P.rr(-0.4, 0.4) * larg; c.moveTo(xx, y - P.rr(10, 60)); c.quadraticCurveTo(xx + P.rr(-10, 10), (y + topo) / 2, xx + curva * 0.6 + P.rr(-8, 8), topo); }
    c.stroke();
    /* corpos tomados pela casca */
    if (o.corpos) {
      for (let i = 0; i < o.corpos; i++) {
        const cx = x + P.rr(-0.25, 0.25) * larg, cy = y - P.rr(0.3, 0.7) * (y - topo) * 0.6;
        F.pessoa(P, cx, cy, larg / 90, F.css(F.mix(F.rgb(P.R.t), P.cNev, 0.35), 0.12 + 0.08 * P.luz), 'bracos');
      }
    }
  },
  /* cone de vulcão com cratera acesa, rios de lava e pluma */
  vulcao(P, x, y, w, h, cor) {
    const F = FUNDOS, c = P.c, N = P.N, off = P.rnd() * 50;
    c.fillStyle = F.css(cor);
    c.beginPath(); c.moveTo(x - w / 2, y + 2);
    for (let i = 0; i <= 24; i++) { const t = i / 24; c.lineTo(x - w / 2 + t * (w / 2 - w * 0.06), y - h * Math.pow(t, 1.7) + (N.r(t * 9 + off, 3) - 0.5) * 12 * t); }
    c.lineTo(x - w * 0.03, y - h + 8); c.lineTo(x + w * 0.035, y - h + 5);
    for (let i = 24; i >= 0; i--) { const t = i / 24; c.lineTo(x + w / 2 - t * (w / 2 - w * 0.06), y - h * Math.pow(t, 1.65) + (N.r(t * 9 + off, 7) - 0.5) * 12 * t); }
    c.lineTo(x + w / 2, y + 2); c.fill();
    F.brilho(P, x, y - h + 4, w * 0.2, [255, 110, 40], 0.55);
    c.globalCompositeOperation = 'lighter';
    c.strokeStyle = 'rgba(255,96,30,0.5)'; c.lineWidth = 1.6; c.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      let px = x + P.rr(-0.03, 0.03) * w, py = y - h + 6;
      c.beginPath(); c.moveTo(px, py);
      const dir = P.lado(), len = P.rr(0.25, 0.6);
      for (let k = 0; k < 10; k++) { px += dir * w * 0.022 * len + P.rr(-2, 2); py += h * 0.07 * len; c.lineTo(px, py); }
      c.stroke();
    }
    c.globalCompositeOperation = 'source-over';
    F.fumaca(P, x, y - h, h * 1.5, F.mix(P.cEsc, [60, 40, 34], 0.5), 0.55, 2.4, P.rr(0.5, 1.2));
  },
  /* lascas de vidro saindo do chão, refletindo o céu */
  cristais(P, x, y, s, n) {
    const F = FUNDOS, c = P.c, luz = F.mix(P.cH, P.astro.cor, 0.45), perto = s > 2;
    const corpo = perto ? F.mul(P.cEsc, 0.9) : F.mix(P.cor(0.5), P.cEsc, 0.3);
    for (let i = 0; i < n; i++) {
      const h = s * P.rr(18, 56), w = s * P.rr(4, 10), a = P.rr(-0.45, 0.45), xx = x + P.rr(-1, 1) * s * 22;
      c.save(); c.translate(xx, y); c.rotate(a);
      const g = c.createLinearGradient(0, -h, 0, 0);
      g.addColorStop(0, F.css(F.mix(corpo, luz, perto ? 0.18 : 0.45), 0.92)); g.addColorStop(0.35, F.css(F.mix(corpo, P.cM, 0.2), 0.95)); g.addColorStop(1, F.css(corpo));
      c.fillStyle = g;
      c.beginPath(); c.moveTo(-w / 2, 1); c.lineTo(-w * 0.3, -h * 0.85); c.lineTo(w * 0.1, -h); c.lineTo(w / 2, -h * 0.2); c.lineTo(w / 2, 1); c.fill();
      c.strokeStyle = F.css(F.mix(luz, [255, 255, 255], 0.4), 0.5); c.lineWidth = perto ? 1.6 : 1;
      c.beginPath(); c.moveTo(w * 0.1, -h); c.lineTo(w / 2, -h * 0.2); c.moveTo(-w * 0.05, -h * 0.9); c.lineTo(w * 0.05, -h * 0.1); c.stroke();
      c.restore();
    }
  },
  /* cintilação: estrela de quatro pontas */
  cintila(P, x, y, r, a) {
    const c = P.c, g = c.createLinearGradient(x - r, 0, x + r, 0);
    g.addColorStop(0, 'rgba(255,250,235,0)'); g.addColorStop(0.5, `rgba(255,250,235,${(a * 0.7).toFixed(3)})`); g.addColorStop(1, 'rgba(255,250,235,0)');
    c.globalCompositeOperation = 'lighter';
    c.fillStyle = g; c.fillRect(x - r, y - 0.6, r * 2, 1.2);
    FUNDOS.brilho(P, x, y, r * 0.6, [255, 245, 220], a * 0.5);
    c.globalCompositeOperation = 'source-over';
  },
  /* figura queimada de pé, de braços erguidos, com rachaduras em brasa */
  queimado(P, x, y, s) {
    const F = FUNDOS, c = P.c;
    F.pessoa(P, x, y, s, F.css(F.mul(P.cEsc, 0.6)), 'bracos');
    c.globalCompositeOperation = 'lighter';
    c.strokeStyle = 'rgba(255,110,40,0.4)'; c.lineWidth = Math.max(0.6, 0.45 * s); c.lineCap = 'round';
    c.beginPath();
    for (let i = 0; i < 4; i++) { let px = x + P.rr(-2.5, 2.5) * s, py = y - P.rr(14, 44) * s; c.moveTo(px, py); for (let k = 0; k < 2; k++) { px += P.rr(-1.5, 1.5) * s; py += P.rr(2, 5) * s; c.lineTo(px, py); } }
    c.stroke();
    c.globalCompositeOperation = 'source-over';
    F.brilho(P, x, y - 30 * s, 26 * s, [255, 90, 30], 0.18);
  },
  /* cabeça de estátua sem rosto, meio enterrada na areia */
  cabeca(P, x, y, s, cor) {
    const F = FUNDOS, c = P.c;
    c.fillStyle = cor;
    c.beginPath(); c.moveTo(x - 62 * s, y + 2);
    c.quadraticCurveTo(x - 66 * s, y - 70 * s, x - 30 * s, y - 108 * s); c.quadraticCurveTo(x, y - 128 * s, x + 30 * s, y - 108 * s);
    c.quadraticCurveTo(x + 64 * s, y - 70 * s, x + 60 * s, y + 2); c.fill();
    c.beginPath(); c.moveTo(x - 64 * s, y - 64 * s); c.lineTo(x - 92 * s, y + 2); c.lineTo(x - 50 * s, y + 2); c.fill();
    c.beginPath(); c.moveTo(x + 62 * s, y - 64 * s); c.lineTo(x + 90 * s, y + 2); c.lineTo(x + 48 * s, y + 2); c.fill();
    const g = c.createLinearGradient(x - 40 * s, 0, x + 40 * s, 0);
    g.addColorStop(0, F.css(F.mix(P.astro.cor, P.cH, 0.4), 0.0)); g.addColorStop(0.7, F.css(F.mix(P.astro.cor, P.cH, 0.4), 0.16 * (0.4 + P.luz)));
    c.fillStyle = g; c.beginPath(); c.ellipse(x, y - 62 * s, 40 * s, 46 * s, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = F.css(P.cEsc, 0.8); c.lineWidth = 1.4 * s;
    c.beginPath(); c.moveTo(x + 6 * s, y - 112 * s); c.lineTo(x + 2 * s, y - 86 * s); c.lineTo(x + 9 * s, y - 70 * s); c.lineTo(x + 3 * s, y - 44 * s); c.stroke();
  },
  farol(P, x, y, s, cor) {
    const c = P.c; c.fillStyle = cor;
    c.beginPath(); c.moveTo(x - 14 * s, y); c.lineTo(x - 8 * s, y - 120 * s); c.lineTo(x + 8 * s, y - 120 * s); c.lineTo(x + 14 * s, y); c.fill();
    c.fillRect(x - 13 * s, y - 124 * s, 26 * s, 4 * s);
    c.fillRect(x - 7 * s, y - 142 * s, 14 * s, 18 * s);
    c.beginPath(); c.moveTo(x - 9 * s, y - 142 * s); c.lineTo(x, y - 154 * s); c.lineTo(x + 9 * s, y - 142 * s); c.fill();
    c.fillStyle = FUNDOS.css(P.cor(0.15), 0.5);
    c.fillRect(x - 4.5 * s, y - 139 * s, 9 * s, 12 * s);
  },
  /* recife de coral em forma de dedos */
  dedos(P, x, y, s, cor) {
    const c = P.c; c.strokeStyle = cor; c.lineCap = 'round';
    const n = 3 + Math.floor(P.rnd() * 4);
    for (let i = 0; i < n; i++) {
      const xx = x + (i - n / 2) * 7 * s + P.rr(-2, 2) * s, h = P.rr(18, 46) * s, inc = P.rr(-0.4, 0.4) * h;
      c.lineWidth = P.rr(4, 6.5) * s;
      c.beginPath(); c.moveTo(xx, y + 2); c.quadraticCurveTo(xx + inc * 0.1, y - h * 0.6, xx + inc * 0.5, y - h); c.stroke();
    }
    c.strokeStyle = FUNDOS.css(FUNDOS.mix(P.cNev, [255, 255, 255], 0.2), 0.25); c.lineWidth = 1;
    c.beginPath(); c.ellipse(x, y + 2, n * 5 * s, 2 * s, 0, 0, Math.PI * 2); c.stroke();
  },
  /* pedra furada da praia, à espera da próxima lua nova */
  pedraFurada(P, x, y, s, cor) {
    const c = P.c; c.fillStyle = cor;
    c.beginPath(); c.moveTo(x - 22 * s, y + 2); c.quadraticCurveTo(x - 26 * s, y - 50 * s, x - 6 * s, y - 64 * s); c.quadraticCurveTo(x + 18 * s, y - 70 * s, x + 22 * s, y - 34 * s); c.quadraticCurveTo(x + 26 * s, y - 10 * s, x + 20 * s, y + 2); c.closePath();
    c.moveTo(x + 9 * s, y - 38 * s); c.arc(x, y - 38 * s, 9 * s, 0, Math.PI * 2, true);
    c.fill('evenodd');
    c.strokeStyle = cor; c.lineWidth = Math.max(1, 1.4 * s);
    c.beginPath(); c.moveTo(x - 3 * s, y - 30 * s); c.quadraticCurveTo(x - 12 * s, y - 8 * s, x - 28 * s, y + 2); c.stroke();
  },
  moinho(P, x, y, s, cor) {
    const F = FUNDOS, c = P.c, ang = P.rr(0, Math.PI / 2);
    c.fillStyle = cor; c.strokeStyle = cor;
    c.beginPath(); c.moveTo(x - 26 * s, y); c.lineTo(x - 15 * s, y - 120 * s); c.lineTo(x + 15 * s, y - 120 * s); c.lineTo(x + 26 * s, y); c.fill();
    c.beginPath(); c.moveTo(x - 20 * s, y - 118 * s); c.quadraticCurveTo(x, y - 148 * s, x + 20 * s, y - 118 * s); c.fill();
    const cx = x, cy = y - 124 * s;
    for (let k = 0; k < 4; k++) {
      const a = ang + k * Math.PI / 2, quebrada = k === 2 && P.rnd() < 0.7, L = (quebrada ? 46 : 92) * s;
      c.save(); c.translate(cx, cy); c.rotate(a);
      c.lineWidth = 3 * s; c.beginPath(); c.moveTo(0, 0); c.lineTo(L, 0); c.stroke();
      c.lineWidth = 1.1 * s; c.beginPath();
      c.rect(14 * s, -2 * s, L - 16 * s, 13 * s);
      for (let t = 22 * s; t < L - 2 * s; t += 9 * s) { c.moveTo(t, -2 * s); c.lineTo(t, 11 * s); }
      c.stroke();
      if (!quebrada && P.rnd() < 0.6) { c.globalAlpha = 0.55; c.fillRect(30 * s, 0, L * 0.5, 10 * s); c.globalAlpha = 1; }
      c.restore();
    }
    c.beginPath(); c.arc(cx, cy, 4 * s, 0, Math.PI * 2); c.fill();
    if (P.acesas > 0) F.janela(P, x - 3 * s, y - 60 * s, 4 * s, 6 * s, 0.6);
  },
  sino(P, x, y, s, cor, ang) {
    const c = P.c; c.save(); c.translate(x, y); c.rotate(ang || 0); c.fillStyle = cor;
    c.beginPath(); c.moveTo(-30 * s, 0); c.quadraticCurveTo(-26 * s, -8 * s, -22 * s, -30 * s); c.quadraticCurveTo(-20 * s, -56 * s, 0, -58 * s); c.quadraticCurveTo(20 * s, -56 * s, 22 * s, -30 * s); c.quadraticCurveTo(26 * s, -8 * s, 30 * s, 0); c.closePath(); c.fill();
    c.fillRect(-5 * s, -66 * s, 10 * s, 9 * s);
    c.restore();
  },
  /* a Torre do Último Sino: ossos empilhados até as nuvens */
  torreOssos(P, x, yb, yt, larg) {
    const F = FUNDOS, c = P.c, N = P.N, off = P.rnd() * 9;
    const osso = F.mix(F.mix(P.cor(0.22), [205, 196, 182], 0.22), P.cH, 0.1), escuro = F.mul(osso, 0.55);
    const tSino = P.vort ? F.lim((yb - P.vort.y) / (yb - yt), 0.35, 0.88) : 0.82;
    const w = t => larg * (t < 0.08 ? 0.75 - t * 3.2 : 0.5 - t * 0.42) * (1 + (N.r(t * 16 + off, 2) - 0.5) * 0.3) * (Math.abs(t - tSino) < 0.05 ? 1.25 : 1);
    const corpo = new Path2D();
    corpo.moveTo(x - larg * 0.9, yb + 2);
    for (let i = 0; i <= 60; i++) { const t = i / 60; corpo.lineTo(x - w(t) + Math.sin(t * 9) * 3, yb + (yt - yb) * t); }
    for (let i = 60; i >= 0; i--) { const t = i / 60; corpo.lineTo(x + w(t) + Math.sin(t * 9 + 1) * 3, yb + (yt - yb) * t); }
    corpo.lineTo(x + larg * 0.9, yb + 2); corpo.closePath();
    const g = c.createLinearGradient(x - larg / 2, 0, x + larg / 2, 0), luzX = P.astro.x > x ? 1 : 0;
    g.addColorStop(luzX, F.css(F.mix(osso, P.astro.cor, 0.2))); g.addColorStop(1 - luzX, F.css(escuro));
    c.fillStyle = g; c.fill(corpo);
    /* ossos empilhados: traços claros e crânios */
    c.save(); c.clip(corpo);
    c.strokeStyle = F.css(F.mix(osso, [240, 235, 225], 0.3), 0.4); c.lineWidth = 1.6; c.lineCap = 'round';
    c.beginPath();
    for (let i = 0; i < 200; i++) { const t = Math.pow(P.rnd(), 0.8), yy = yb + (yt - yb) * t, ww = w(t), xx = x + P.rr(-1, 1) * ww, a = P.rr(-0.6, 0.6), l = P.rr(4, 12) * (1 - t * 0.6); c.moveTo(xx - Math.cos(a) * l, yy - Math.sin(a) * l); c.lineTo(xx + Math.cos(a) * l, yy + Math.sin(a) * l); }
    c.stroke();
    c.strokeStyle = F.css(escuro, 0.6); c.lineWidth = 1;
    c.beginPath(); for (let i = 0; i < 30; i++) { const t = P.rnd() * 0.9, yy = yb + (yt - yb) * t, ww = w(t); c.moveTo(x - ww, yy); c.quadraticCurveTo(x, yy + 4, x + ww, yy); } c.stroke();
    for (let i = 0; i < 26; i++) { const t = P.rnd() * 0.7, yy = yb + (yt - yb) * t, xx = x + P.rr(-0.8, 0.8) * w(t), r = P.rr(2, 4) * (1 - t * 0.5); c.fillStyle = F.css(F.mix(osso, [235, 230, 220], 0.35), 0.7); c.beginPath(); c.arc(xx, yy, r, 0, Math.PI * 2); c.fill(); c.fillStyle = F.css(escuro); c.fillRect(xx - r * 0.55, yy - r * 0.1, r * 0.4, r * 0.4); c.fillRect(xx + r * 0.15, yy - r * 0.1, r * 0.4, r * 0.4); }
    c.restore();
    /* o campanário aberto, com o Último Sino lá dentro */
    const sy = yb + (yt - yb) * tSino, sw = w(tSino) * 0.7;
    c.fillStyle = F.css(F.mul(P.cZ, 0.8)); c.beginPath(); c.moveTo(x - sw, sy + 22); c.lineTo(x - sw, sy - 8); c.quadraticCurveTo(x, sy - 30, x + sw, sy - 8); c.lineTo(x + sw, sy + 22); c.fill();
    F.sino(P, x, sy + 18, (sw * 1.3) / 60, F.css(F.mix(escuro, [120, 90, 60], 0.3)), 0);
    P.sinoY = sy;
  },
  /* ecos de um sino que ainda não tocou: anéis no céu */
  ecos(P, x, y) {
    const c = P.c;
    c.lineWidth = 2;
    for (let i = 1; i <= 7; i++) {
      const r = i * 70 + P.rr(-8, 8);
      c.strokeStyle = `rgba(214,200,224,${(0.11 - i * 0.012).toFixed(3)})`;
      c.beginPath(); c.ellipse(x, y, r, r * 0.6, 0, Math.PI * 0.05, Math.PI * 0.95, true); c.stroke();
    }
  },
  /* aurora verde que parece um olho (Ermo Branco) */
  aurora(P, a) {
    const F = FUNDOS, c = P.c, N = P.N, W = P.W, cx = W * P.rr(0.3, 0.62), cy = P.H * P.rr(0.17, 0.21), rx = W * P.rr(0.24, 0.3), ry = P.H * 0.1;
    /* véu largo de luz */
    F.brilho(P, cx, cy, rx * 1.2, [60, 200, 130], 0.12 * a);
    c.globalCompositeOperation = 'lighter';
    const n = 150, passo = (rx * 2) / n;
    for (const s of [-1, 1]) {
      for (let i = 0; i <= n; i++) {
        const t = i / n, ang = Math.PI * t, x = cx - rx * Math.cos(ang) + Math.sin(t * 9) * 6, y = cy + s * ry * Math.sin(ang) * (s < 0 ? 1 : 0.85);
        const ruido = N.r(t * 18, s * 7 + 30), forca = Math.pow(ruido, 1.6) * (0.4 + 0.6 * Math.sin(ang));
        if (forca < 0.05) continue;
        const alt = s < 0 ? (50 + 120 * Math.sin(ang)) * (0.5 + ruido) : ry * 1.8 * Math.sin(ang) * (0.6 + ruido * 0.4);
        const g = c.createLinearGradient(0, y - alt, 0, y + 3);
        g.addColorStop(0, 'rgba(110,90,200,0)'); g.addColorStop(0.45, `rgba(60,210,140,${(0.05 * a * forca).toFixed(3)})`); g.addColorStop(1, `rgba(150,255,200,${(0.32 * a * forca).toFixed(3)})`);
        c.fillStyle = g; c.fillRect(x, y - alt, passo + 1.6, alt + 3);
      }
    }
    /* íris */
    const g = c.createRadialGradient(cx, cy, ry * 0.25, cx, cy, ry * 0.75);
    g.addColorStop(0, `rgba(150,255,210,${(0.3 * a).toFixed(3)})`); g.addColorStop(0.6, `rgba(80,220,150,${(0.12 * a).toFixed(3)})`); g.addColorStop(1, 'rgba(60,200,140,0)');
    c.fillStyle = g; c.beginPath(); c.arc(cx, cy, ry * 0.75, 0, Math.PI * 2); c.fill();
    c.globalCompositeOperation = 'source-over';
    /* pupila: um rasgo escuro, vertical, como de bicho */
    c.fillStyle = F.css(P.cZ, 0.85 * a); c.beginPath(); c.ellipse(cx, cy, ry * 0.12, ry * 0.42, 0, 0, Math.PI * 2); c.fill();
  },
  /* raios de luz atravessando a copa */
  raios(P, n, a) {
    const F = FUNDOS, c = P.c, cor = F.mix(P.astro.cor, [255, 230, 160], 0.3);
    c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) {
      const x = P.W * P.rr(0.05, 0.95), larg = P.rr(14, 60), inc = P.rr(0.25, 0.5) * (P.astro.x > P.W / 2 ? -1 : 1), comp = P.H * 0.75;
      const g = c.createLinearGradient(0, 0, 0, comp);
      g.addColorStop(0, F.css(cor, a * P.rr(0.5, 1))); g.addColorStop(1, F.css(cor, 0));
      c.fillStyle = g;
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x + larg, 0); c.lineTo(x + larg * 2.2 - inc * comp, comp); c.lineTo(x - inc * comp, comp); c.fill();
    }
    c.globalCompositeOperation = 'source-over';
  },
  /* a copa por cima, com folhas que brilham como pele molhada */
  dossel(P) {
    const F = FUNDOS, { c, W, N } = P, cor = F.css(F.mul(P.cEsc, 0.8)), brilho = F.mix(P.cNev, P.astro.cor, 0.5), off = P.rnd() * 40;
    /* borda de baixo irregular, com lobos pendentes e rasgos por onde entra a luz */
    const borda = x => { const u = x / W; return 18 + N.fbm(u * 4 + off, 3, 4) * 70 + Math.pow(N.r(u * 11 + off, 8), 3) * 70 - Math.pow(N.r(u * 7 + off, 2), 4) * 50; };
    c.fillStyle = cor;
    c.beginPath(); c.moveTo(-4, -4);
    for (let x = 0; x <= W + 8; x += 8) c.lineTo(x, borda(x));
    c.lineTo(W + 4, -4); c.fill();
    c.beginPath();
    for (let i = 0; i < 160; i++) { const x = P.rnd() * W, y = borda(x) + P.rr(-8, 6), r = P.rr(3, 9); c.moveTo(x + r, y); c.ellipse(x, y, r, r * 0.6, P.rr(0, 3), 0, Math.PI * 2); }
    c.fill();
    c.strokeStyle = cor; c.lineWidth = 1.2; c.lineCap = 'round';
    c.beginPath();
    for (let i = 0; i < 46; i++) { const x = P.rnd() * W, y = borda(x), l = P.rr(14, 90); c.moveTo(x, y); c.quadraticCurveTo(x + P.rr(-6, 6), y + l * 0.5, x + P.rr(-8, 8), y + l); }
    c.stroke();
    /* folhas que brilham como pele molhada */
    c.fillStyle = F.css(brilho, 0.3 + 0.25 * P.luz);
    c.beginPath();
    for (let i = 0; i < 140; i++) { const x = P.rnd() * W, y = borda(x) - P.rr(0, 30); c.moveTo(x + 2.5, y); c.ellipse(x, y, P.rr(1, 2.6), P.rr(0.5, 1.2), P.rr(0, 3), 0, Math.PI * 2); }
    c.fill();
  },
  /* troncos retos e altos de floresta antiga, subindo até sumir na copa */
  troncos(P, L, n, w0, w1, cor) {
    const c = P.c; c.fillStyle = cor;
    c.beginPath();
    for (let i = 0; i < n; i++) {
      const x = P.rnd() * P.W, y = L.em(x) + 4, w = P.rr(w0, w1), inc = P.rr(-0.04, 0.04) * y;
      c.moveTo(x - w / 2, y); c.lineTo(x - w * 0.32 + inc, -10); c.lineTo(x + w * 0.32 + inc, -10); c.lineTo(x + w / 2, y);
      c.moveTo(x - w * 1.1, y + 1); c.quadraticCurveTo(x - w * 0.5, y - w * 0.6, x - w * 0.4, y - w * 1.5); c.lineTo(x + w * 0.4, y - w * 1.5); c.quadraticCurveTo(x + w * 0.5, y - w * 0.6, x + w * 1.2, y + 1);
    }
    c.fill();
  },
  /* miragem: a cidade que já não existe, de cabeça para baixo sobre o horizonte */
  miragem(P, x, y, a) {
    const F = FUNDOS, c = P.c;
    c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(1, -0.6);
    const cor = F.css(F.mix(P.cH, [255, 255, 255], 0.25));
    c.fillStyle = cor;
    for (let i = 0; i < 9; i++) {
      const xx = (i - 4) * P.rr(22, 32), w = P.rr(14, 26), h = P.rr(20, 70);
      c.fillRect(xx - w / 2, -h, w, h + 4);
      c.beginPath(); if (P.rnd() < 0.5) c.arc(xx, -h, w / 2, Math.PI, 0); else { c.moveTo(xx - 2, -h); c.lineTo(xx, -h - P.rr(20, 50)); c.lineTo(xx + 2, -h); } c.fill();
    }
    c.restore();
  },
  /* dunas: face voltada para o sol mais clara, a outra em sombra; algumas viram espelho */
  sombrearDunas(P, L, espelho) {
    const F = FUNDOS, c = P.c, dir = P.astro.x > P.W / 2 ? 1 : -1, ys = L.ys;
    const claro = F.mix(L.cor, F.mix(P.astro.cor, P.cH, 0.4), 0.35 + 0.25 * P.luz), escuro = F.mul(L.cor, 0.72);
    const ceu = F.mix(P.cM, P.cH, 0.6);
    for (let i = 1; i < ys.length - 1; i++) {
      const incl = (ys[i - 1] - ys[i + 1]) * dir, x = i * 4, y = ys[i], alt = L.y + 14 - y;
      if (alt <= 0) continue;
      if (incl > 0.15) {
        c.fillStyle = F.css(claro, Math.min(0.75, incl * 0.35)); c.fillRect(x - 2, y, 4.4, alt);
        if (espelho && P.N.r(i * 0.02, 5) > 0.55) { c.fillStyle = F.css(ceu, Math.min(0.55, incl * 0.3)); c.fillRect(x - 2, y + alt * 0.15, 4.4, alt * 0.6); }
      } else if (incl < -0.15) { c.fillStyle = F.css(escuro, Math.min(0.6, -incl * 0.3)); c.fillRect(x - 2, y, 4.4, alt); }
    }
  },
  /* rio que serpenteia do fundo do vale até perto */
  rio(P, x, y0, y1, rgb, larg = 70) {
    const F = FUNDOS, c = P.c, fase = P.rr(0, 6), amp = P.rr(30, 70), pts = [];
    for (let i = 0; i <= 30; i++) { const t = i / 30; pts.push([x + Math.sin(t * 4 + fase) * amp * t, y0 + (y1 - y0) * t, 2 + t * t * larg]); }
    const g = c.createLinearGradient(0, y0, 0, y1);
    const ceu = F.mix(P.cH, rgb, 0.45);
    g.addColorStop(0, F.css(F.mix(ceu, [255, 255, 255], 0.1))); g.addColorStop(1, F.css(F.mix(F.mul(rgb, 0.4 + P.luz * 0.4), P.cEsc, 0.4)));
    c.fillStyle = g; c.beginPath();
    pts.forEach(([px, py, w], i) => c[i ? 'lineTo' : 'moveTo'](px - w, py));
    for (let i = pts.length - 1; i >= 0; i--) c.lineTo(pts[i][0] + pts[i][2], pts[i][1]);
    c.closePath(); c.fill();
    c.strokeStyle = F.css(F.mix(ceu, [255, 255, 255], 0.3), 0.25); c.lineWidth = 1.2;
    c.beginPath(); pts.forEach(([px, py], i) => c[i ? 'lineTo' : 'moveTo'](px + 2, py)); c.stroke();
  },
  /* água (lago, mar ao fundo): gradiente, reflexo do astro e ondas lentas */
  agua(P, y0, y1, o = {}) {
    const F = FUNDOS, { c, W } = P, base = F.mul(F.rgb(P.R.mar || '#141c22'), 0.55 + 0.45 * P.luz);
    const g = c.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, F.css(F.mix(P.cH, P.cNev, 0.3))); g.addColorStop(0.1, F.css(F.mix(P.cH, base, 0.55))); g.addColorStop(0.5, F.css(base)); g.addColorStop(1, F.css(F.mix(base, P.cEsc, 0.6)));
    c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0);
    if (y1 >= P.H - 1) F.opaco(P, y0 + 2);
    /* reflexo do sol ou da lua */
    const a = P.astro, ac = F.mix(a.cor, P.cH, 0.3);
    for (let y = y0 + 1; y < y1; y += 3) {
      const t = (y - y0) / (y1 - y0), fora = Math.min(1, (y - y0) / ((P.H - y0) * 0.55));
      const alfa = a.brilho * 0.5 * (1 - fora) * (0.4 + P.N.r(y * 0.3, 1) * 0.8);
      if (alfa <= 0.02) continue;
      const w = (8 + t * 160) * P.rr(0.3, 1), x = a.x + (P.N.r(y * 0.11, 3) - 0.5) * (30 + t * 160);
      c.fillStyle = F.css(ac, alfa); c.fillRect(x - w / 2, y, w, 1.6);
    }
    /* ondas lentas, como óleo */
    const claro = F.mix(P.cH, base, 0.35), n = o.ondas || 60;
    c.lineWidth = 1;
    for (let j = 1; j < n; j++) {
      const t = Math.pow(j / n, 2), y = y0 + (y1 - y0) * t, esc = 0.15 + t * 2.2;
      c.strokeStyle = F.css(claro, (0.05 + 0.1 * (1 - t)) * (o.forca || 1));
      c.beginPath();
      for (let x = -20; x < W + 20; x += 140 * esc * P.rr(0.6, 1.4)) { const l = 60 * esc * P.rr(0.5, 1.5); c.moveTo(x, y); c.quadraticCurveTo(x + l / 2, y - 2.4 * esc, x + l, y); }
      c.stroke();
    }
  },

  /* ---------- Chão ---------- */
  chao(P, o) {
    const F = FUNDOS, { c, W, H } = P, R = P.R, cfg = Object.assign({}, P.pais.chao || {}, o || {});
    const base = R.solo ? F.mul(F.rgb(R.solo), 0.3 + 0.7 * P.luz) : P.cor(0.74);
    const topo = F.mix(base, P.cNev, 0.22);
    const duna = cfg.forma === 'duna';
    const ys = F.perfil(P, { forma: duna ? 'duna' : 'colina', y: P.chaoY + 10 + (cfg.dy || 0), amp: cfg.amp || (duna ? 26 : 14), freq: duna ? 1.6 : 2.5 });
    const g = c.createLinearGradient(0, P.chaoY - 6, 0, H);
    g.addColorStop(0, F.css(topo)); g.addColorStop(0.22, F.css(F.mix(topo, P.cEsc, 0.3))); g.addColorStop(0.6, F.css(F.mix(topo, P.cEsc, 0.72))); g.addColorStop(1, F.css(F.mul(P.cEsc, 0.7)));
    c.fillStyle = g;
    const solo = new Path2D();
    solo.moveTo(-4, H);
    for (let i = 0; i < ys.length; i++) solo.lineTo(i * 4, ys[i]);
    solo.lineTo(W + 4, H); solo.closePath();
    c.fill(solo);
    P.solo = { ys, em: F.linha(ys), topo, cor: base, y: P.chaoY + 10 };
    F.opaco(P, Math.max(...ys) + 2);
    /* manchas de terreno em perspectiva (escuras e claras, baixo contraste) */
    c.save(); c.clip(solo);
    const esc = F.texNevoa(P, F.mul(P.cEsc, 0.8)), cla = F.texNevoa(P, F.mix(topo, P.cNev, 0.3));
    for (let i = 0; i < 6; i++) {
      const t = i / 6, y = P.chaoY + 4 + t * t * (H - P.chaoY) * 0.9, alt = 10 + t * 70;
      c.globalAlpha = 0.5 - t * 0.25; c.drawImage(esc, 0, (i % 3) * 48, 256, 48, -W * 0.2 * P.rnd(), y - alt / 2, W * 1.4, alt);
      if (i < 3) { c.globalAlpha = 0.22 * (1 - t); c.drawImage(cla, 0, ((i + 1) % 3) * 48, 256, 48, -W * 0.3 * P.rnd(), y - alt * 0.3, W * 1.5, alt * 0.6); }
    }
    c.globalAlpha = 1;
    c.restore();
    if (duna) F.sombrearDunas(P, { ys, cor: base, y: P.chaoY + 60 }, false);
    if (cfg.agua) F.pocas(P);
    if (cfg.tufo) F.tufos(P, cfg.tufo);
  },
  pocas(P) {
    const F = FUNDOS, c = P.c, ceu = F.mix(P.cH, P.cM, 0.3);
    for (let i = 0; i < 7; i++) {
      const x = P.W * P.rnd(), k = Math.pow(P.rnd(), 1.5), y = P.solo.em(x) + 6 + k * 70, w = P.rr(40, 180) * (0.5 + k), h = P.rr(2.5, 6) * (0.6 + k);
      c.fillStyle = F.css(ceu, 0.22 + 0.2 * (1 - k)); c.beginPath(); c.ellipse(x, y, w, h, 0, 0, Math.PI * 2); c.fill();
    }
  },
  tufos(P, tipo) {
    const F = FUNDOS, { c, W, H } = P;
    const n = tipo === 'trigo' ? 46 : 64;
    for (let i = 0; i < n; i++) {
      const k = Math.pow(P.rnd(), 1.7), x = P.rnd() * W, y = P.solo.em(x) + 4 + k * (H - P.chaoY) * 0.85, s = 0.35 + k * 1.5;
      const cor = F.css(F.mix(P.solo.topo, P.cEsc, 0.45 + k * 0.5));
      c.fillStyle = cor; c.strokeStyle = cor; c.lineWidth = Math.max(1, s); c.lineCap = 'round';
      if (tipo === 'junco' || tipo === 'grama' || tipo === 'raiz') {
        const alt = (tipo === 'junco' ? 18 : 7) * s;
        c.beginPath(); for (let j = 0; j < 5; j++) { const xx = x + P.rr(-6, 6) * s; c.moveTo(xx, y); c.quadraticCurveTo(xx, y - alt * 0.6, xx + P.rr(-5, 5) * s, y - alt * P.rr(0.6, 1.2)); } c.stroke();
      } else if (tipo === 'trigo') {
        F.trigo(P, x - 14 * s, x + 14 * s, () => y, 16 * s, cor, 6);
      } else if (tipo === 'pedra' || tipo === 'osso') {
        c.beginPath(); c.ellipse(x, y, P.rr(3, 9) * s, P.rr(1.5, 3.5) * s, 0, Math.PI, 0); c.fill();
        if (tipo === 'osso' && P.rnd() < 0.4) { c.strokeStyle = F.css(F.mix(P.solo.topo, P.cNev, 0.4), 0.5); c.lineWidth = Math.max(1, 1.2 * s); c.beginPath(); c.moveTo(x - 6 * s, y + 2 * s); c.lineTo(x + 7 * s, y + 1 * s); c.stroke(); }
      } else if (tipo === 'neve') {
        c.fillStyle = F.css(F.mix(P.solo.topo, [255, 255, 255], 0.12), 0.35); c.beginPath(); c.ellipse(x, y, P.rr(10, 30) * s, P.rr(1.2, 2.5) * s, 0, Math.PI, 0); c.fill();
      } else if (tipo === 'areia') {
        c.strokeStyle = F.css(F.mix(P.solo.topo, P.astro.cor, 0.25), 0.18); c.beginPath(); c.moveTo(x - 30 * s, y); c.quadraticCurveTo(x, y - 3 * s, x + 30 * s, y); c.stroke();
      } else if (tipo === 'cinza') {
        if (P.rnd() < 0.35) F.brilho(P, x, y, 4 + 6 * s, [255, 100, 40], 0.28);
        c.beginPath(); c.ellipse(x, y, P.rr(4, 10) * s, P.rr(1.2, 3) * s, 0, Math.PI, 0); c.fill();
      } else if (tipo === 'cascalho') {
        c.beginPath(); for (let j = 0; j < 7; j++) { const px = x + P.rr(-14, 14) * s, py = y + P.rr(-2, 3) * s, r = P.rr(1.5, 4) * s; c.moveTo(px + r, py); c.ellipse(px, py, r, r * 0.6, 0, 0, Math.PI * 2); } c.fill();
        c.fillStyle = F.css(F.mix(P.solo.topo, P.cNev, 0.4), 0.25); c.beginPath(); c.ellipse(x - 2 * s, y - 1.5 * s, 3 * s, 1.2 * s, 0, 0, Math.PI * 2); c.fill();
      } else if (tipo === 'capim') {
        const alt = 16 * s; c.lineWidth = Math.max(0.8, s * 0.8);
        c.beginPath(); for (let j = 0; j < 9; j++) { const xx = x + P.rr(-8, 8) * s, l = alt * P.rr(0.6, 1.3), inc = P.rr(-0.2, 0.5) * l; c.moveTo(xx, y); c.quadraticCurveTo(xx + inc * 0.2, y - l * 0.6, xx + inc, y - l); } c.stroke();
      } else if (tipo === 'fungo') {
        for (let j = 0; j < 3; j++) { const px = x + P.rr(-8, 8) * s, h = P.rr(3, 8) * s, r = h * P.rr(0.5, 0.9); c.fillRect(px - 0.6 * s, y - h, 1.2 * s, h); c.beginPath(); c.ellipse(px, y - h, r, r * 0.5, 0, Math.PI, 0); c.fill(); }
      } else if (tipo === 'gelo' || tipo === 'rachado' || tipo === 'lava') {
        const lava = tipo === 'lava';
        c.strokeStyle = lava ? 'rgba(255,96,30,0.5)' : F.css(tipo === 'gelo' ? F.mix(P.solo.topo, [235, 245, 250], 0.35) : F.mul(P.solo.topo, 0.5), 0.45);
        c.lineWidth = Math.max(0.7, s * 0.7);
        if (lava) c.globalCompositeOperation = 'lighter';
        c.beginPath(); let px = x - 20 * s, py = y; c.moveTo(px, py); for (let j = 0; j < 5; j++) { px += P.rr(4, 12) * s; py += P.rr(-1.5, 1.5) * s; c.lineTo(px, py); if (P.rnd() < 0.4) { c.lineTo(px + P.rr(-3, 3) * s, py + P.rr(2, 5) * s); c.moveTo(px, py); } } c.stroke();
        c.globalCompositeOperation = 'source-over';
        if (lava && P.rnd() < 0.3) F.brilho(P, x, y, 8 + 10 * s, [255, 90, 30], 0.25);
      } else if (tipo === 'espadas') {
        if (P.rnd() < 0.45) F.espada(P, x, y, s * 0.8, cor, P.rr(-0.4, 0.4));
      }
    }
  },
  estradaChao(P) {
    /* quando o próprio bioma já desenhou o caminho (a ponte sobre o nada), a estrada é ele */
    if (P.viaFixa) { P.via = { pt: P.viaFixa }; return; }
    const F = FUNDOS, { c, W, H } = P, y0 = P.chaoY + 9;
    /* no Império de Ferro a estrada é reta e de pedra */
    const romana = P.reino && P.reino.estilo === 'romano';
    const vx = W * P.rr(0.4, 0.62), bx = W * P.rr(0.3, 0.58), curva = P.rr(-1, 1) * W * (romana ? 0.02 : 0.16), w1 = W * P.rr(0.26, 0.34);
    const pt = k => { const y = y0 + (H + 30 - y0) * k; return { x: vx + (bx - vx) * k + Math.sin(k * Math.PI) * curva, y, w: 4 + (w1 - 4) * k }; };
    P.via = { pt, romana };
    const via = F.mix(F.mul(F.rgb(P.R.via), 0.42 + 0.58 * P.luz), P.solo.topo, 0.35);
    const g = c.createLinearGradient(0, y0, 0, H);
    g.addColorStop(0, F.css(F.mix(via, P.cNev, 0.45))); g.addColorStop(0.3, F.css(via)); g.addColorStop(1, F.css(F.mix(via, P.cEsc, 0.65)));
    const leito = (larg) => { c.beginPath(); for (let i = 0; i <= 40; i++) { const p = pt(i / 40); c[i ? 'lineTo' : 'moveTo'](p.x - (p.w * larg) / 2, p.y); } for (let i = 40; i >= 0; i--) { const p = pt(i / 40); c.lineTo(p.x + (p.w * larg) / 2, p.y); } c.closePath(); c.fill(); };
    c.fillStyle = g; c.globalAlpha = 0.45; leito(1.25); c.globalAlpha = 1; leito(1);
    /* sulcos de roda */
    c.strokeStyle = F.css(P.cEsc, 0.3); c.lineWidth = 1.3;
    for (const s of [-0.2, 0.18]) { c.beginPath(); for (let i = 0; i <= 30; i++) { const p = pt(i / 30); c[i ? 'lineTo' : 'moveTo'](p.x + s * p.w, p.y); } c.stroke(); }
    if (P.pais.chao && P.pais.chao.agua) {
      for (let i = 0; i < 4; i++) { const k = P.rr(0.05, 0.5), p = pt(k); c.fillStyle = F.css(F.mix(P.cH, P.cM, 0.4), 0.25); c.beginPath(); c.ellipse(p.x + P.rr(-0.25, 0.25) * p.w, p.y, p.w * P.rr(0.08, 0.2), 1.5 + k * 6, 0, 0, Math.PI * 2); c.fill(); }
    }
    if (romana) {
      /* lajes: juntas transversais em perspectiva e meio-fio dos dois lados */
      c.strokeStyle = F.css(P.cEsc, 0.3); c.lineWidth = 1;
      c.beginPath(); for (let k = 0.02; k < 1; k += 0.012 + k * 0.05) { const p = pt(k); c.moveTo(p.x - p.w / 2, p.y); c.lineTo(p.x + p.w / 2, p.y); } c.stroke();
      c.strokeStyle = F.css(F.mix(via, P.cNev, 0.35), 0.35); c.lineWidth = 1.6;
      for (const s of [-0.5, 0.5]) { c.beginPath(); for (let i = 0; i <= 30; i++) { const p = pt(i / 30); c[i ? 'lineTo' : 'moveTo'](p.x + s * p.w, p.y); } c.stroke(); }
    }
  },
  /* o reino aparece de leve na beira da estrada */
  beiraReino(P) {
    const F = FUNDOS, rn = P.reino;
    if (!rn || !P.via || P.rRei() > 0.75) return;
    const lado = P.lado(), m = F.margem(P, P.rr(0.12, 0.24), lado, 0.06), cor = P.css(0.62 + m.s * 0.2), pano = F.css(F.mix(P.cor(0.7), [120, 60, 30], 0.3));
    if (rn.estilo === 'romano') { F.miliario(P, m.x, m.y, m.s * 1.6, cor); if (P.rRei() < 0.5) { const m2 = F.margem(P, P.rr(0.05, 0.1), -lado, 0.1); F.estandarteAguia(P, m2.x, m2.y, m2.s * 1.4, P.css(0.62), pano); } }
    else if (rn.estilo === 'egipcio') { if (rn.caos) F.cabecaFera(P, m.x, m.y, m.s * 1.1, cor); else for (const k of [0.05, 0.09, 0.14]) for (const s of [-1, 1]) { const mm = F.margem(P, k, s, 0.02); F.esfinge(P, mm.x, mm.y, mm.s * 0.6, P.css(0.62 + k), -s); } }
    else if (rn.estilo === 'indiano') { for (const k of [0.06, 0.14]) { const mm = F.margem(P, k, lado, 0.04); F.flamula(P, mm.x, mm.y, mm.s * 1.2, P.css(0.62 + k), pano); } if (rn.guerra) { const mm = F.margem(P, 0.2, -lado, 0.15); F.carro(P, mm.x, mm.y, mm.s * 1.2, P.css(0.75), true); } }
    else if (rn.estilo === 'grego') { F.oliveira(P, m.x, m.y, m.s * 1.6, cor); F.anforas(P, m.x + lado * 30 * m.s, m.y, 3, m.s * 1.2, cor); }
    else if (rn.estilo === 'chines') { const a = F.margem(P, 0.08, lado, 0.03), b = F.margem(P, 0.2, lado, 0.03); for (const q of [a, b]) { P.c.fillStyle = P.css(0.7); P.c.fillRect(q.x - 1.5 * q.s, q.y - 70 * q.s, 3 * q.s, 70 * q.s); } F.lanternas(P, a.x, b.x, Math.min(a.y - 70 * a.s, b.y - 70 * b.s), 5, (a.s + b.s) / 2 * 1.2); }
  },
  /* rochas escuras nos cantos de baixo quando a cena é vista da água */
  costaPerto(P) {
    const F = FUNDOS, { c, W, H } = P, cor = F.css(F.mul(P.cEsc, 0.75)), espuma = F.css(F.mix(P.cNev, [230, 230, 225], 0.3), 0.22);
    for (const lado of [-1, 1]) {
      if (P.rnd() < 0.3) continue;
      const x0 = lado < 0 ? -20 : W + 20, larg = W * P.rr(0.18, 0.3), alt = H * P.rr(0.18, 0.3);
      c.fillStyle = cor; c.beginPath(); c.moveTo(x0, H + 2);
      for (let i = 0; i <= 10; i++) { const t = i / 10; c.lineTo(x0 - lado * larg * t, H - alt * Math.pow(1 - t, 0.6) * P.rr(0.85, 1.1)); }
      c.lineTo(x0 - lado * larg, H + 2); c.fill();
      c.strokeStyle = espuma; c.lineWidth = 1.2; c.beginPath();
      for (let i = 0; i < 4; i++) { const y = H - alt * 0.15 * i - 6; c.moveTo(x0 - lado * larg * (0.9 + i * 0.03), y); c.quadraticCurveTo(x0 - lado * larg * 0.7, y - 4, x0 - lado * larg * 0.5, y + 2); }
      c.stroke();
    }
  },
  /* posição à beira da estrada: k de 0 (longe) a 1 (perto) */
  margem(P, k, lado, folga = 0.15) { const p = P.via.pt(k); return { x: p.x + lado * (p.w / 2 + (10 + folga * 380) * (0.15 + k)), y: p.y, s: 0.12 + k * 1.1 }; },
  /* terreno bruto (travessia sem estrada): encosta de pedras num canto, entulho no resto */
  terrenoBruto(P) {
    const F = FUNDOS, { c, W, H } = P, lado = P.lado(), cor = F.mul(P.cEsc, 0.82);
    const ys = F.perfil(P, { forma: P.reg === 'sahrim' || P.reg === 'cinzal' ? 'duna' : 'colina', y: H * 0.84, amp: H * 0.27, freq: 1.2 });
    const env = i => { const u = (i * 4) / W; return lado < 0 ? Math.max(0, 1 - u / 0.55) : Math.max(0, (u - 0.45) / 0.55); };
    for (let i = 0; i < ys.length; i++) ys[i] = H * 0.97 - (H * 0.97 - ys[i]) * Math.pow(env(i), 0.6);
    const g = c.createLinearGradient(0, H * 0.58, 0, H);
    g.addColorStop(0, F.css(F.mix(cor, P.solo.topo, 0.5))); g.addColorStop(1, F.css(F.mul(cor, 0.7)));
    c.fillStyle = g; c.beginPath(); c.moveTo(-4, H);
    for (let i = 0; i < ys.length; i++) c.lineTo(i * 4, ys[i]);
    c.lineTo(W + 4, H); c.fill();
    /* a crista pega a luz do céu: é o que separa o terreno perto do chão de trás */
    c.strokeStyle = F.css(F.mix(P.solo.topo, F.mix(P.cH, P.astro.cor, 0.3), 0.45), 0.4); c.lineWidth = 1.6;
    c.beginPath(); let fora = true;
    for (let i = 0; i < ys.length; i++) { if (ys[i] > H * 0.95) { fora = true; continue; } if (fora) { c.moveTo(i * 4, ys[i]); fora = false; } else c.lineTo(i * 4, ys[i]); }
    c.stroke();
    const em = F.linha(ys), corS = F.css(cor);
    for (let i = 0; i < 14; i++) {
      const x = lado < 0 ? P.rr(0, 0.5) * W : P.rr(0.5, 1) * W, y = em(x) + 3, r = P.rr(8, 30);
      if (y > H * 0.95) continue;
      c.fillStyle = corS; c.beginPath(); c.ellipse(x, y, r, r * P.rr(0.45, 0.75), P.rr(-0.3, 0.3), Math.PI, 0); c.fill();
      c.strokeStyle = F.css(F.mix(P.solo.topo, P.cNev, 0.3), 0.18); c.lineWidth = 1; c.beginPath(); c.ellipse(x, y, r, r * 0.6, 0, Math.PI * 1.15, Math.PI * 1.6); c.stroke();
    }
    const veg = (P.pais.chao && P.pais.chao.tufo) || 'grama';
    if (veg === 'junco') F.juncos(P, lado < 0 ? 0 : W * 0.5, lado < 0 ? W * 0.5 : W, em, 40, corS, 80);
    else if (veg === 'trigo') F.trigo(P, lado < 0 ? 0 : W * 0.5, lado < 0 ? W * 0.5 : W, em, 34, corS, 140);
    else if (veg === 'grama' || veg === 'raiz') F.juncos(P, lado < 0 ? 0 : W * 0.5, lado < 0 ? W * 0.5 : W, em, 16, corS, 90);
    else if (veg === 'espadas') F.espadas(P, em, lado < 0 ? 0 : W * 0.5, lado < 0 ? W * 0.5 : W, 10, 1.6, 0.95, 1);
    else if (veg === 'cinza') F.cristais(P, lado < 0 ? W * 0.2 : W * 0.8, em(lado < 0 ? W * 0.2 : W * 0.8) + 4, 1.4, 5);
    /* entulho espalhado no meio-plano */
    for (let i = 0; i < 10; i++) { const x = P.rnd() * W, y = P.solo.em(x) + P.rr(4, 30), r = P.rr(3, 9); c.fillStyle = F.css(F.mix(P.solo.topo, P.cEsc, 0.6)); c.beginPath(); c.ellipse(x, y, r, r * 0.5, 0, Math.PI, 0); c.fill(); }
  },

  /* ---------- Peças dos biomas ---------- */
  /* fundo em dois tempos: o de longe (comprimido na travessia de barco) e, depois, o do meio */
  lm(P, longe, meio) { longe(P.costa ? 0.5 : 1); if (P.costa) return; FUNDOS.plano(P, 'meio'); meio(); },
  cogumelos(P, yfn, x0, x1, n, s0, cor, luz) {
    const F = FUNDOS, c = P.c;
    for (let i = 0; i < n; i++) {
      const x = x0 + P.rnd() * (x1 - x0), y = yfn(x) + 2, s = s0 * P.rr(0.5, 1.3), h = 60 * s, r = h * P.rr(0.35, 0.7), inc = P.rr(-0.25, 0.25) * h, tx = x + inc, ty = y - h;
      c.fillStyle = cor;
      c.beginPath(); c.moveTo(x - r * 0.13, y + 1); c.quadraticCurveTo(x + inc * 0.3, y - h * 0.5, tx - r * 0.09, ty); c.lineTo(tx + r * 0.09, ty); c.quadraticCurveTo(x + inc * 0.3 + r * 0.1, y - h * 0.5, x + r * 0.15, y + 1); c.fill();
      c.beginPath(); c.moveTo(tx - r, ty + r * 0.15); c.quadraticCurveTo(tx - r * 0.9, ty - r * 0.75, tx, ty - r * 0.8); c.quadraticCurveTo(tx + r * 0.9, ty - r * 0.75, tx + r, ty + r * 0.15); c.quadraticCurveTo(tx, ty - r * 0.05, tx - r, ty + r * 0.15); c.fill();
      if (luz) {
        c.fillStyle = F.css(F.mix(P.cNev, [225, 230, 190], 0.4), 0.18 + 0.2 * P.acesas);
        for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(tx + P.rr(-0.6, 0.6) * r, ty - r * P.rr(0.2, 0.55), r * 0.12, r * 0.07, 0, 0, Math.PI * 2); c.fill(); }
        if (P.acesas > 0) F.brilho(P, tx, ty - r * 0.3, r * 1.4, [190, 210, 150], 0.12 * P.acesas);
      }
    }
  },
  /* redemoinho de pó subindo da estepe */
  redemoinho(P, x, y, h, rgb) {
    const c = P.c, spr = FUNDOS.bolha(P, rgb), fase = P.rnd() * 6;
    for (let i = 0; i < 34; i++) { const t = i / 34, r = 5 + t * t * h * 0.24, px = x + Math.sin(t * 8 + fase) * h * 0.05 * t + t * h * 0.12; c.globalAlpha = 0.2 * (1 - t * 0.55); c.drawImage(spr, px - r, y - t * h - r * 0.35, r * 2, r * 0.7); }
    c.globalAlpha = 1;
  },
  /* rede de rachaduras em perspectiva (leito seco, gelo, lava esfriada) */
  rachas(P, y0, y1, n, rgb, a, lava) {
    const F = FUNDOS, c = P.c;
    c.strokeStyle = F.css(rgb, a); c.lineCap = 'round'; c.lineJoin = 'round';
    if (lava) c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) {
      const t = Math.pow(P.rnd(), 1.4), esc = 0.3 + t * 1.7;
      let x = P.rnd() * P.W, y = y0 + (y1 - y0) * t;
      c.lineWidth = Math.max(0.6, esc * (lava ? 1.3 : 0.9));
      c.beginPath(); c.moveTo(x, y);
      for (let k = 0; k < 7; k++) { x += P.rr(8, 30) * esc; y += P.rr(-2.5, 2.5) * esc; c.lineTo(x, y); if (P.rnd() < 0.35) { c.lineTo(x + P.rr(-6, 6) * esc, y + P.rr(2, 7) * esc); c.moveTo(x, y); } }
      c.stroke();
    }
    c.globalCompositeOperation = 'source-over';
  },
  /* paredão de cânion ou desfiladeiro num dos lados, com estratos */
  paredao(P, lado, o = {}) {
    const F = FUNDOS, c = P.c, W = P.W, H = P.H, N = P.N, off = P.rnd() * 9;
    const larg = P.VW * (o.larg || P.rr(0.2, 0.3)), xb = lado < 0 ? P.V0 + larg : P.V0 + P.VW - larg, topo = o.topo !== undefined ? o.topo : H * P.rr(0.02, 0.12);
    const cor = o.rgb || P.cor(o.d !== undefined ? o.d : 0.6), borda = y => xb + lado * ((N.fbm(y * 0.012 + off, 3, 3) - 0.5) * larg * 0.5 - Math.pow(1 - (y - topo) / (H - topo), 2) * larg * 0.25);
    const p = new Path2D();
    p.moveTo(lado < 0 ? -4 : W + 4, H + 2); p.lineTo(lado < 0 ? -4 : W + 4, topo);
    for (let y = topo; y <= H + 2; y += 8) p.lineTo(borda(y), y);
    p.closePath();
    const g = c.createLinearGradient(0, topo, 0, H);
    g.addColorStop(0, F.css(F.mix(cor, P.cNev, 0.15))); g.addColorStop(1, F.css(F.mix(cor, P.cEsc, 0.55)));
    c.fillStyle = g; c.fill(p);
    c.save(); c.clip(p);
    for (let y = topo + P.rr(6, 18); y < H; y += P.rr(12, 30)) { c.fillStyle = F.css(P.rnd() < 0.5 ? F.mul(cor, 0.7) : F.mix(cor, P.cNev, 0.3), 0.18); c.beginPath(); c.moveTo(-4, y); for (let x = 0; x <= W; x += 40) c.lineTo(x, y + Math.sin(x * 0.01 + y) * 3); c.lineTo(W, y + P.rr(4, 10)); c.lineTo(-4, y + P.rr(4, 10)); c.fill(); }
    c.restore();
    c.strokeStyle = F.css(F.mix(cor, F.mix(P.astro.cor, P.cH, 0.4), 0.5), 0.35); c.lineWidth = 2;
    c.beginPath(); for (let y = topo; y <= H; y += 8) c[y === topo ? 'moveTo' : 'lineTo'](borda(y) - lado, y); c.stroke();
  },
  /* bétulas: troncos claros com marcas escuras */
  betulas(P, L, n, w0, w1, d) {
    const F = FUNDOS, c = P.c, claro = F.mix(F.mix(P.cor(d), [222, 218, 204], 0.42 * (0.35 + P.luz)), P.cNev, 0.25 * (1 - d)), esc = F.css(F.mul(P.cEsc, 0.9), 0.8);
    for (let i = 0; i < n; i++) {
      const x = P.rnd() * P.W, y = L.em(x) + 4, w = P.rr(w0, w1), inc = P.rr(-0.03, 0.03) * y;
      c.fillStyle = F.css(F.mul(claro, P.rr(0.85, 1.05)));
      c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w * 0.35 + inc, -10); c.lineTo(x + w * 0.35 + inc, -10); c.lineTo(x + w / 2, y); c.fill();
      c.fillStyle = esc;
      for (let k = 0; k < 10; k++) { const t = P.rnd(), yy = y - t * (y + 10), xx = x + inc * t; c.fillRect(xx - w * 0.4, yy, w * P.rr(0.3, 0.75), Math.max(1, w * 0.12)); }
      c.strokeStyle = esc; c.lineWidth = 1; c.beginPath(); for (let k = 0; k < 4; k++) { const yy = P.rr(10, 120), s = P.lado(); c.moveTo(x + inc * (1 - yy / y), yy); c.lineTo(x + inc + s * P.rr(14, 40), yy - P.rr(6, 20)); } c.stroke();
    }
  },
  /* raiz enorme fazendo arco sobre a clareira */
  arcoRaiz(P, x0, x1, y, alt, larg, cor) {
    const c = P.c, dx = x1 - x0;
    c.fillStyle = cor;
    c.beginPath(); c.moveTo(x0 - larg * 0.6, y + 2);
    c.bezierCurveTo(x0 + dx * 0.08, y - alt * 1.3, x0 + dx * 0.8, y - alt * 1.2, x1 + larg * 0.18, y + 2);
    c.lineTo(x1 - larg * 0.18, y + 2);
    c.bezierCurveTo(x0 + dx * 0.78, y - alt * 1.2 + larg * 0.5, x0 + dx * 0.12, y - alt * 1.3 + larg * 1.1, x0 + larg * 0.6, y + 2);
    c.fill();
    c.strokeStyle = cor; c.lineCap = 'round';
    for (let i = 0; i < 4; i++) { const t = P.rr(0.15, 0.85), px = x0 + dx * t, py = y - alt * 0.9 * Math.sin(Math.PI * t) - larg * 0.2; c.lineWidth = larg * P.rr(0.06, 0.14); c.beginPath(); c.moveTo(px, py); c.quadraticCurveTo(px + P.rr(-20, 20), py + alt * 0.4, px + P.rr(-30, 30), y + 2); c.stroke(); }
  },
  capim(P, yfn, x0, x1, n, h, cor) {
    const c = P.c; c.strokeStyle = cor; c.lineWidth = 1.3; c.lineCap = 'round';
    c.beginPath();
    for (let i = 0; i < n; i++) { const x = x0 + P.rnd() * (x1 - x0), y = yfn(x) + 2, l = h * P.rr(0.5, 1.2), inc = P.rr(0.1, 0.55) * l; c.moveTo(x, y); c.quadraticCurveTo(x + inc * 0.15, y - l * 0.7, x + inc, y - l); }
    c.stroke();
  },
  tendaQueimada(P, x, y, s, cor) {
    const F = FUNDOS, c = P.c;
    c.strokeStyle = cor; c.lineWidth = Math.max(1.2, 2.4 * s); c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 30 * s, y); c.lineTo(x + 4 * s, y - 46 * s); c.moveTo(x + 30 * s, y); c.lineTo(x - 4 * s, y - 46 * s); c.moveTo(x - 2 * s, y - 42 * s); c.lineTo(x + P.rr(20, 50) * s, y - P.rr(30, 44) * s); c.stroke();
    c.fillStyle = cor; c.beginPath(); c.moveTo(x - 24 * s, y - 8 * s); c.lineTo(x - 6 * s, y - 34 * s); c.lineTo(x - 2 * s, y - 20 * s); c.lineTo(x - 9 * s, y - 14 * s); c.lineTo(x - 12 * s, y - 4 * s); c.fill();
    if (P.rnd() < 0.6) { F.brilho(P, x, y - 3 * s, 18 * s, [255, 100, 35], 0.35); F.fumaca(P, x, y - 6 * s, 90 * s, F.mix(P.cNev, P.cEsc, 0.5), 0.2, 0.7, P.rr(0.3, 0.9)); }
  },
  /* rochedo de mar (pilar de pedra) com espuma no pé */
  rocha(P, x, y, w, h, cor) {
    const F = FUNDOS, c = P.c;
    c.fillStyle = cor;
    c.beginPath(); c.moveTo(x - w / 2, y + 2);
    for (let i = 0; i <= 8; i++) { const t = i / 8; c.lineTo(x - (w / 2) * (1 - t * 0.35) + P.rr(-3, 3), y - h * t); }
    c.lineTo(x + P.rr(-w * 0.1, w * 0.2), y - h - P.rr(0, h * 0.12));
    for (let i = 8; i >= 0; i--) { const t = i / 8; c.lineTo(x + (w / 2) * (1 - t * 0.35) + P.rr(-3, 3), y - h * t); }
    c.closePath(); c.fill();
    c.strokeStyle = F.css(F.mix(P.cNev, [235, 235, 230], 0.3), 0.3); c.lineWidth = 1.2;
    c.beginPath(); c.ellipse(x, y + 1, w * 0.7, Math.max(1.5, w * 0.06), 0, 0, Math.PI * 2); c.stroke();
  },
  arbustos(P, yfn, x0, x1, n, s0, cor) {
    const c = P.c; c.fillStyle = cor; c.beginPath();
    for (let i = 0; i < n; i++) { const x = x0 + P.rnd() * (x1 - x0), y = yfn(x) + 2, s = s0 * P.rr(0.5, 1.4); for (let k = 0; k < 4; k++) { const r = s * P.rr(2, 5), px = x + P.rr(-5, 5) * s, py = y - r * 0.6; c.moveTo(px + r, py); c.arc(px, py, r, Math.PI, 0); } }
    c.fill();
  },

  /* ---------- Arquitetura dos reinos (só inspiração visual; nomes próprios do jogo) ---------- */
  /* buraco em arco (para preencher com evenodd) */
  furoArco(p, x0, x1, ybase, ytopo) { const r = (x1 - x0) / 2; p.moveTo(x0, ybase); p.lineTo(x0, ytopo + r); p.arc(x0 + r, ytopo + r, r, Math.PI, 0); p.lineTo(x1, ybase); p.closePath(); },
  /* Ferro (romano): aqueduto de dois andares de arcos */
  aqueduto(P, x0, x1, y, h, cor, quebra) {
    const F = FUNDOS, c = P.c, a = h * 0.42, n = Math.max(2, Math.round((x1 - x0) / a)), aw = (x1 - x0) / n, h1 = h * 0.62, p = new Path2D();
    p.rect(x0, y - h, x1 - x0, h + 1);
    for (let i = 0; i < n; i++) { const ax = x0 + i * aw; F.furoArco(p, ax + aw * 0.2, ax + aw * 0.8, y + 1, y - h1 + aw * 0.1); }
    for (let i = 0; i < n * 2; i++) { const ax = x0 + (i * aw) / 2; F.furoArco(p, ax + aw * 0.12, ax + aw * 0.38, y - h1 - h * 0.08, y - h + h * 0.12); }
    c.fillStyle = cor;
    if (quebra) { c.save(); c.beginPath(); c.rect(x0 - 2, 0, (x1 - x0) * quebra, P.H); c.rect(x0 + (x1 - x0) * (quebra + 0.12), y - h * 0.55, (x1 - x0), h); c.clip(); c.fill(p, 'evenodd'); c.restore(); }
    else c.fill(p, 'evenodd');
  },
  arcoTriunfo(P, x, y, s, cor) {
    const F = FUNDOS, c = P.c, w = 130 * s, h = 120 * s, p = new Path2D();
    p.rect(x - w / 2, y - h, w, h + 1);
    F.furoArco(p, x - 22 * s, x + 22 * s, y + 1, y - 78 * s);
    F.furoArco(p, x - 52 * s, x - 36 * s, y + 1, y - 44 * s); F.furoArco(p, x + 36 * s, x + 52 * s, y + 1, y - 44 * s);
    c.fillStyle = cor; c.fill(p, 'evenodd');
    c.fillRect(x - w * 0.54, y - h - 4 * s, w * 1.08, 6 * s); c.fillRect(x - w * 0.42, y - h - 26 * s, w * 0.84, 22 * s);
    c.fillStyle = F.css(F.mix(P.cor(0.3), P.cNev, 0.3), 0.25); for (const dx of [-60, -30, 30, 60]) c.fillRect(x + dx * s - 2 * s, y - h + 8 * s, 4 * s, h - 10 * s);
    F.aguia(P, x, y - h - 26 * s, s * 0.5, cor);
  },
  /* colunata com frontão (templo romano no pódio ou grego nos degraus) */
  temploClassico(P, x, y, w, h, cor, o = {}) {
    const c = P.c, n = o.colunas || 6, base = o.podio ? h * 0.22 : h * 0.08, col = (w * 0.9) / n;
    c.fillStyle = cor;
    c.fillRect(x - w / 2 - 6, y - base, w + 12, base + 1);
    if (!o.podio) for (let k = 1; k < 3; k++) c.fillRect(x - w / 2 - 6 + k * 4, y - base - k * 3, w + 12 - k * 8, 3);
    const yc = y - base - (o.podio ? 0 : 6), hc = h * 0.62, ruina = o.ruina;
    for (let i = 0; i < n; i++) { if (ruina && P.rnd() < 0.3) continue; const cx = x - w * 0.45 + col * (i + 0.5), hh = ruina && P.rnd() < 0.4 ? hc * P.rr(0.3, 0.8) : hc; c.fillRect(cx - col * 0.2, yc - hh, col * 0.4, hh); c.fillRect(cx - col * 0.28, yc - hh, col * 0.56, 3); }
    if (!ruina || P.rnd() < 0.5) {
      const ye = yc - hc, wl = ruina ? w * P.rr(0.4, 0.7) : w;
      c.fillRect(x - w / 2, ye - h * 0.1, wl, h * 0.1);
      if (!ruina) { c.beginPath(); c.moveTo(x - w / 2 - 6, ye - h * 0.1); c.lineTo(x, ye - h * 0.1 - h * 0.2); c.lineTo(x + w / 2 + 6, ye - h * 0.1); c.fill(); }
    }
    if (P.acesas > 0 && !ruina) FUNDOS.brilho(P, x, yc - hc * 0.3, w * 0.4, [255, 170, 90], 0.15 * P.acesas);
  },
  anfiteatro(P, x, y, w, h, cor) {
    const F = FUNDOS, c = P.c, p = new Path2D();
    p.moveTo(x - w / 2, y + 1); p.lineTo(x - w / 2, y - h * 0.82); p.quadraticCurveTo(x, y - h * 1.12, x + w / 2, y - h * 0.82); p.lineTo(x + w / 2, y + 1); p.closePath();
    for (let fila = 0; fila < 3; fila++) {
      const yb = y - fila * h * 0.3, n = 14 - fila * 2, aw = (w * 0.94) / n;
      for (let i = 0; i < n; i++) { const ax = x - w * 0.47 + i * aw; F.furoArco(p, ax + aw * 0.22, ax + aw * 0.78, yb - h * 0.04, yb - h * 0.26); }
    }
    c.fillStyle = cor; c.fill(p, 'evenodd');
  },
  /* estandarte de águia de ferro */
  aguia(P, x, y, s, cor) {
    const c = P.c; c.fillStyle = cor; c.strokeStyle = cor;
    c.fillRect(x - 1.2 * s, y - 6 * s, 2.4 * s, 10 * s);
    c.beginPath(); c.moveTo(x, y - 6 * s); c.lineTo(x - 16 * s, y - 16 * s); c.lineTo(x - 22 * s, y - 13 * s); c.lineTo(x - 12 * s, y - 6 * s); c.lineTo(x - 4 * s, y - 4 * s); c.lineTo(x + 4 * s, y - 4 * s); c.lineTo(x + 12 * s, y - 6 * s); c.lineTo(x + 22 * s, y - 13 * s); c.lineTo(x + 16 * s, y - 16 * s); c.closePath(); c.fill();
    c.beginPath(); c.arc(x, y - 9 * s, 2.6 * s, 0, Math.PI * 2); c.fill();
  },
  estandarteAguia(P, x, y, s, cor, pano) {
    const c = P.c, h = 130 * s;
    c.fillStyle = cor; c.fillRect(x - 1.6 * s, y - h, 3.2 * s, h);
    c.fillRect(x - 16 * s, y - h + 22 * s, 32 * s, 2.4 * s);
    c.fillStyle = pano; c.beginPath(); c.moveTo(x - 14 * s, y - h + 24 * s); c.lineTo(x + 14 * s, y - h + 24 * s); c.lineTo(x + 14 * s, y - h + 52 * s); for (let k = 0; k <= 6; k++) c.lineTo(x + 14 * s - k * (28 / 6) * s, y - h + (52 + (k % 2 ? 5 : 0)) * s); c.closePath(); c.fill();
    FUNDOS.aguia(P, x, y - h, s, cor);
  },
  miliario(P, x, y, s, cor) {
    const F = FUNDOS, c = P.c; c.fillStyle = cor;
    c.fillRect(x - 7 * s, y - 34 * s, 14 * s, 34 * s); c.beginPath(); c.ellipse(x, y - 34 * s, 7 * s, 3 * s, 0, Math.PI, 0); c.fill(); c.fillRect(x - 9 * s, y - 4 * s, 18 * s, 4 * s);
    c.fillStyle = F.css(F.mix(P.cNev, [230, 225, 210], 0.3), 0.18); for (let k = 0; k < 3; k++) c.fillRect(x - 5 * s, y - (28 - k * 5) * s, 10 * s, 1.2 * s);
  },
  /* Memória (egípcio) */
  piramide(P, x, y, w, h, cor) {
    const F = FUNDOS, c = P.c, dir = P.astro.x > x ? 1 : -1, rgb = Array.isArray(cor) ? cor : null, base = rgb || P.cor(0.3);
    c.fillStyle = F.css(base); c.beginPath(); c.moveTo(x - w / 2, y + 1); c.lineTo(x, y - h); c.lineTo(x + w / 2, y + 1); c.fill();
    c.fillStyle = F.css(F.mix(base, F.mix(P.astro.cor, P.cH, 0.4), 0.25 + 0.15 * P.luz)); c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + dir * w / 2, y + 1); c.lineTo(x + dir * w * 0.08, y + 1); c.fill();
    c.strokeStyle = F.css(F.mul(base, 0.7), 0.25); c.lineWidth = 1; c.beginPath(); for (let k = 1; k < 9; k++) { const t = k / 9, yy = y - h * t, ww = (w / 2) * (1 - t); c.moveTo(x - ww, yy); c.lineTo(x + ww, yy); } c.stroke();
  },
  obelisco(P, x, y, w, h, cor) {
    const F = FUNDOS, c = P.c, dir = P.astro.x > x ? 1 : -1;
    c.fillStyle = cor; c.beginPath(); c.moveTo(x - w / 2, y + 1); c.lineTo(x - w * 0.34, y - h); c.lineTo(x, y - h - w * 0.7); c.lineTo(x + w * 0.34, y - h); c.lineTo(x + w / 2, y + 1); c.fill();
    c.strokeStyle = F.css(F.mix(P.cH, P.astro.cor, 0.4), 0.3 + 0.2 * P.luz); c.lineWidth = 1.2; c.beginPath(); c.moveTo(x + dir * w * 0.34, y - h); c.lineTo(x + dir * w / 2, y); c.moveTo(x, y - h - w * 0.7); c.lineTo(x + dir * w * 0.34, y - h); c.stroke();
  },
  /* colosso sentado sem rosto */
  colosso(P, x, y, s, cor) {
    const c = P.c; c.fillStyle = cor;
    c.fillRect(x - 34 * s, y - 70 * s, 68 * s, 71 * s);
    c.fillRect(x - 24 * s, y - 130 * s, 48 * s, 62 * s);
    c.fillRect(x - 26 * s, y - 70 * s, 20 * s, 70 * s); c.fillRect(x + 6 * s, y - 70 * s, 20 * s, 70 * s);
    c.beginPath(); c.moveTo(x - 30 * s, y - 128 * s); c.lineTo(x - 18 * s, y - 162 * s); c.quadraticCurveTo(x, y - 172 * s, x + 18 * s, y - 162 * s); c.lineTo(x + 30 * s, y - 128 * s); c.lineTo(x + 20 * s, y - 112 * s); c.lineTo(x - 20 * s, y - 112 * s); c.closePath(); c.fill();
    c.fillRect(x - 12 * s, y - 112 * s, 24 * s, 10 * s);
    c.fillStyle = FUNDOS.css(FUNDOS.mix(P.cH, P.astro.cor, 0.3), 0.14); c.beginPath(); c.ellipse(x, y - 146 * s, 10 * s, 14 * s, 0, 0, Math.PI * 2); c.fill();
  },
  pilono(P, x, y, s, cor) {
    const F = FUNDOS, c = P.c; c.fillStyle = cor;
    for (const d of [-1, 1]) { const cx = x + d * 62 * s; c.beginPath(); c.moveTo(cx - 52 * s, y + 1); c.lineTo(cx - 40 * s, y - 120 * s); c.lineTo(cx + 40 * s, y - 120 * s); c.lineTo(cx + 52 * s, y + 1); c.fill(); c.fillRect(cx - 44 * s, y - 128 * s, 88 * s, 8 * s); c.fillRect(cx - (d * 30 + 1.5) * s, y - 160 * s, 3 * s, 40 * s); }
    c.fillRect(x - 14 * s, y - 84 * s, 28 * s, 85 * s); c.fillRect(x - 18 * s, y - 90 * s, 36 * s, 6 * s);
    c.fillStyle = F.css(F.mul(P.cEsc, 0.4)); c.fillRect(x - 8 * s, y - 62 * s, 16 * s, 63 * s);
    if (P.acesas > 0) F.brilho(P, x, y - 30 * s, 40 * s, [255, 190, 110], 0.3 * P.acesas);
  },
  /* esfinge deitada: corpo de leão, patas longas para a frente, cabeça erguida com o toucado abrindo nos ombros */
  esfinge(P, x, y, s, cor, dir = 1) {
    const c = P.c, X = v => x + dir * v * s, Y = v => y - v * s;
    c.fillStyle = cor; c.beginPath();
    c.moveTo(X(-62), Y(-1)); c.quadraticCurveTo(X(-66), Y(20), X(-50), Y(25)); c.quadraticCurveTo(X(-20), Y(30), X(14), Y(28)); c.lineTo(X(24), Y(30));
    c.lineTo(X(12), Y(32)); c.lineTo(X(19), Y(58)); c.quadraticCurveTo(X(28), Y(64), X(37), Y(58)); c.lineTo(X(40), Y(52)); c.lineTo(X(39), Y(46)); c.lineTo(X(46), Y(32));
    c.lineTo(X(42), Y(26)); c.lineTo(X(44), Y(10)); c.lineTo(X(88), Y(9)); c.quadraticCurveTo(X(92), Y(4), X(90), Y(-1)); c.closePath(); c.fill();
    c.fillStyle = FUNDOS.css(FUNDOS.mix(P.cH, P.astro.cor, 0.3), 0.12); c.fillRect(Math.min(X(36), X(40)), Y(56), 4 * s, 10 * s);
  },
  /* terra vermelha do deus do caos: colunas tombadas e estátuas de cabeça de fera */
  pilaresTombados(P, x, y, s, cor) {
    const c = P.c; c.fillStyle = cor;
    for (let i = 0; i < 3; i++) { const cx = x + (i - 1) * 70 * s, h = P.rr(30, 110) * s; c.fillRect(cx - 9 * s, y - h, 18 * s, h); c.beginPath(); c.moveTo(cx - 9 * s, y - h); for (let k = 0; k <= 4; k++) c.lineTo(cx - 9 * s + k * 4.5 * s, y - h - P.rr(0, 10) * s); c.lineTo(cx + 9 * s, y - h); c.fill(); }
    c.save(); c.translate(x + 30 * s, y - 8 * s); c.rotate(P.rr(-0.12, 0.12));
    for (let k = 0; k < 5; k++) { c.fillRect(-90 * s + k * 34 * s, -8 * s, 30 * s, 16 * s); }
    c.restore();
  },
  cabecaFera(P, x, y, s, cor) {
    const c = P.c; c.fillStyle = cor;
    c.fillRect(x - 16 * s, y - 120 * s, 32 * s, 121 * s); c.fillRect(x - 24 * s, y - 120 * s, 48 * s, 18 * s);
    c.fillRect(x - 30 * s, y - 118 * s, 8 * s, 60 * s); c.fillRect(x + 22 * s, y - 118 * s, 8 * s, 60 * s);
    c.beginPath(); c.moveTo(x - 10 * s, y - 120 * s); c.lineTo(x - 8 * s, y - 140 * s); c.lineTo(x + 30 * s, y - 136 * s); c.quadraticCurveTo(x + 38 * s, y - 132 * s, x + 32 * s, y - 128 * s); c.lineTo(x + 6 * s, y - 124 * s); c.lineTo(x + 8 * s, y - 120 * s); c.fill();
    c.beginPath(); c.moveTo(x - 8 * s, y - 138 * s); c.lineTo(x - 10 * s, y - 168 * s); c.lineTo(x - 2 * s, y - 166 * s); c.lineTo(x, y - 140 * s); c.moveTo(x + 2 * s, y - 138 * s); c.lineTo(x + 2 * s, y - 170 * s); c.lineTo(x + 10 * s, y - 168 * s); c.lineTo(x + 8 * s, y - 138 * s); c.fill();
    c.fillRect(x + 30 * s, y - 170 * s, 3 * s, 170 * s);
  },
  /* Vida (indiano): templo-montanha em degraus */
  temploMontanha(P, x, y, w, h, cor) {
    const F = FUNDOS, c = P.c, n = 9;
    c.fillStyle = cor;
    c.fillRect(x - w * 0.7, y - h * 0.08, w * 1.4, h * 0.08 + 1);
    for (let k = 0; k < 4; k++) c.fillRect(x - w * 0.7 + k * w * 0.05, y - h * 0.08 - k * 4, w * 1.4 - k * w * 0.1, 4);
    const base = y - h * 0.1, alto = h * 0.85;
    c.beginPath(); c.moveTo(x - w / 2, base);
    for (let k = 0; k <= n; k++) { const t = k / n, ww = (w / 2) * Math.pow(1 - t, 0.75) * (1 + 0.08 * Math.sin(t * Math.PI)), yy = base - alto * t; c.lineTo(x - ww, yy); if (k < n) c.lineTo(x - ww * 0.94, yy - alto / n * 0.3); }
    for (let k = n; k >= 0; k--) { const t = k / n, ww = (w / 2) * Math.pow(1 - t, 0.75) * (1 + 0.08 * Math.sin(t * Math.PI)), yy = base - alto * t; if (k < n) c.lineTo(x + ww * 0.94, yy - alto / n * 0.3); c.lineTo(x + ww, yy); }
    c.closePath(); c.fill();
    c.beginPath(); c.ellipse(x, base - alto - 4, w * 0.12, w * 0.05, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(x - w * 0.04, base - alto - 6); c.quadraticCurveTo(x, base - alto - 30, x + w * 0.04, base - alto - 6); c.fill();
    c.strokeStyle = F.css(F.mix(P.cNev, P.astro.cor, 0.3), 0.18); c.lineWidth = 1;
    c.beginPath(); for (let k = 1; k < n; k++) { const t = k / n, ww = (w / 2) * Math.pow(1 - t, 0.75), yy = base - alto * t; c.moveTo(x - ww, yy); c.lineTo(x + ww, yy); } c.stroke();
    for (const d of [-1, 1]) { const sx = x + d * w * 0.62; c.fillStyle = cor; c.beginPath(); c.moveTo(sx - w * 0.12, base); for (let k = 0; k <= 5; k++) { const t = k / 5; c.lineTo(sx - w * 0.12 * (1 - t), base - h * 0.35 * t); } c.lineTo(sx + w * 0.12, base); c.fill(); }
    if (P.acesas > 0) for (let i = 0; i < 6; i++) F.janela(P, x + P.rr(-w * 0.3, w * 0.3), base - P.rr(10, alto * 0.6), 2, 3, 0.8);
  },
  /* figueira sagrada: copa larga e raízes aéreas que viram colunas */
  figueira(P, x, y, s, cor) {
    const c = P.c, w = 220 * s, h = 170 * s;
    c.fillStyle = cor; c.strokeStyle = cor; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 20 * s, y + 1); c.quadraticCurveTo(x - 14 * s, y - h * 0.5, x - 30 * s, y - h * 0.8); c.lineTo(x + 30 * s, y - h * 0.8); c.quadraticCurveTo(x + 14 * s, y - h * 0.5, x + 22 * s, y + 1); c.fill();
    c.beginPath(); for (let i = 0; i < 14; i++) { const cx = x + P.rr(-0.5, 0.5) * w, cy = y - h * P.rr(0.78, 1), r = P.rr(26, 50) * s; c.moveTo(cx + r, cy); c.ellipse(cx, cy, r, r * 0.55, 0, 0, Math.PI * 2); } c.fill();
    c.lineWidth = Math.max(1, 1.2 * s); c.beginPath();
    for (let i = 0; i < 40; i++) { const rx = x + P.rr(-0.46, 0.46) * w, ry = y - h * P.rr(0.72, 0.8); c.moveTo(rx, ry); c.lineTo(rx + P.rr(-3, 3) * s, ry + P.rr(0.2, 1) * (y - ry)); }
    c.stroke();
    c.lineWidth = 5 * s; c.beginPath(); for (let i = 0; i < 4; i++) { const rx = x + P.rr(-0.4, 0.4) * w; c.moveTo(rx, y - h * 0.75); c.lineTo(rx + P.rr(-4, 4) * s, y + 1); } c.stroke();
  },
  carro(P, x, y, s, cor, tombado) {
    const c = P.c; c.save(); c.translate(x, y); if (tombado) c.rotate(P.rr(0.5, 1.1) * P.lado());
    c.strokeStyle = cor; c.fillStyle = cor; c.lineWidth = 2.4 * s;
    c.beginPath(); c.arc(0, -16 * s, 16 * s, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 1.2 * s; c.beginPath(); for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3; c.moveTo(0, -16 * s); c.lineTo(Math.cos(a) * 16 * s, -16 * s + Math.sin(a) * 16 * s); } c.stroke();
    c.beginPath(); c.moveTo(-20 * s, -16 * s); c.lineTo(20 * s, -16 * s); c.lineTo(16 * s, -36 * s); c.lineTo(-8 * s, -34 * s); c.fill();
    c.lineWidth = 2 * s; c.beginPath(); c.moveTo(18 * s, -18 * s); c.lineTo(60 * s, -12 * s); c.stroke();
    c.restore();
  },
  /* flâmula longa de guerra: haste com tridente e uma fita que ondula e afina */
  flamula(P, x, y, s, cor, pano) {
    const c = P.c, h = 150 * s, t = P.rr(0, 6), L = P.rr(90, 130) * s, n = 12, y0 = y - h + 6 * s;
    c.fillStyle = cor; c.fillRect(x - 1.4 * s, y - h, 2.8 * s, h);
    c.strokeStyle = cor; c.lineWidth = 1.4 * s; c.beginPath();
    c.moveTo(x - 6 * s, y - h - 8 * s); c.quadraticCurveTo(x - 6 * s, y - h, x, y - h); c.quadraticCurveTo(x + 6 * s, y - h, x + 6 * s, y - h - 8 * s); c.moveTo(x, y - h); c.lineTo(x, y - h - 13 * s); c.stroke();
    const yy = u => y0 + Math.sin(u * 5 + t) * 9 * s * u + u * 26 * s;
    c.fillStyle = pano; c.beginPath(); c.moveTo(x, y0);
    for (let k = 0; k <= n; k++) { const u = k / n; c.lineTo(x + L * u, yy(u)); }
    for (let k = n; k >= 0; k--) { const u = k / n; c.lineTo(x + L * u, yy(u) + 16 * s * (1 - u) + 1.5 * s); }
    c.fill();
  },
  escadariaRio(P, x0, x1, y, cor) {
    const F = FUNDOS, c = P.c; c.fillStyle = cor;
    for (let k = 0; k < 7; k++) { const yy = y - k * 6, enc = k * 10; c.fillRect(x0 + enc, yy - 6, x1 - x0 - enc * 2, 6); }
    c.fillStyle = F.css(F.mix(P.cNev, P.astro.cor, 0.3), 0.16); for (let k = 0; k < 7; k++) c.fillRect(x0 + k * 10, y - k * 6 - 6, x1 - x0 - k * 20, 1);
    for (const d of [0.2, 0.8]) { const cx = x0 + (x1 - x0) * d, cy = y - 48; c.fillStyle = cor; c.fillRect(cx - 14, cy - 2, 2, 22); c.fillRect(cx + 12, cy - 2, 2, 22); c.beginPath(); c.moveTo(cx - 16, cy); c.arc(cx, cy, 16, Math.PI, 0); c.fill(); }
  },
  /* Véu (grego) */
  anforas(P, x, y, n, s, cor) {
    const c = P.c; c.fillStyle = cor;
    for (let i = 0; i < n; i++) { const ax = x + i * 14 * s + P.rr(-3, 3) * s, inc = P.rnd() < 0.3 ? P.rr(-1.4, 1.4) : 0; c.save(); c.translate(ax, y); c.rotate(inc); c.beginPath(); c.moveTo(-2 * s, -26 * s); c.lineTo(2 * s, -26 * s); c.quadraticCurveTo(9 * s, -16 * s, 3 * s, 0); c.lineTo(-3 * s, 0); c.quadraticCurveTo(-9 * s, -16 * s, -2 * s, -26 * s); c.fill(); c.strokeStyle = cor; c.lineWidth = 1.2 * s; c.beginPath(); c.arc(-4 * s, -22 * s, 3 * s, Math.PI * 0.5, Math.PI * 1.5); c.arc(4 * s, -22 * s, 3 * s, Math.PI * 1.5, Math.PI * 0.5); c.stroke(); c.restore(); }
  },
  oliveira(P, x, y, s, cor) {
    const c = P.c; c.fillStyle = cor; c.strokeStyle = cor; c.lineCap = 'round';
    c.lineWidth = 8 * s; c.beginPath(); c.moveTo(x, y + 1); c.bezierCurveTo(x - 14 * s, y - 20 * s, x + 16 * s, y - 34 * s, x - 4 * s, y - 52 * s); c.stroke();
    c.lineWidth = 4 * s; c.beginPath(); c.moveTo(x - 2 * s, y - 40 * s); c.quadraticCurveTo(x + 20 * s, y - 50 * s, x + 30 * s, y - 62 * s); c.moveTo(x - 4 * s, y - 50 * s); c.quadraticCurveTo(x - 24 * s, y - 56 * s, x - 30 * s, y - 66 * s); c.stroke();
    c.beginPath(); for (let i = 0; i < 9; i++) { const cx = x + P.rr(-38, 38) * s, cy = y - P.rr(56, 84) * s, r = P.rr(12, 22) * s; c.moveTo(cx + r, cy); c.ellipse(cx, cy, r, r * 0.6, 0, 0, Math.PI * 2); } c.fill();
  },
  trirreme(P, x, y, s, cor) {
    const c = P.c; c.fillStyle = cor; c.strokeStyle = cor;
    c.save(); c.translate(x, y); c.rotate(-0.28);
    c.beginPath(); c.moveTo(-90 * s, 6 * s); c.lineTo(40 * s, 2 * s); c.quadraticCurveTo(70 * s, -6 * s, 80 * s, -30 * s); c.lineTo(72 * s, -30 * s); c.quadraticCurveTo(60 * s, -14 * s, 36 * s, -12 * s); c.lineTo(-90 * s, -10 * s); c.fill();
    c.lineWidth = 2 * s; c.beginPath(); for (let k = 0; k < 9; k++) { const ox = -80 * s + k * 13 * s; c.moveTo(ox, -2 * s); c.lineTo(ox - 10 * s, 18 * s); } c.stroke();
    c.lineWidth = 3 * s; c.beginPath(); c.moveTo(-20 * s, -10 * s); c.lineTo(-26 * s, -70 * s); c.stroke();
    c.restore();
  },
  labirinto(P, x0, x1, y, cor) {
    const c = P.c; c.fillStyle = cor;
    for (let k = 0; k < 6; k++) { const yy = y + k * 5, esc = 1 + k * 0.4; for (let x = x0; x < x1; x += P.rr(30, 70) * esc) { if (P.rnd() < 0.35) continue; c.fillRect(x, yy - 6 * esc, P.rr(20, 50) * esc, 6 * esc); } }
  },
  /* Céu de Jade (chinês): pagode, portais, ponte em arco, lanternas, muralha nas cristas */
  telhadoChines(P, x, y, w, cor) {
    const c = P.c; c.fillStyle = cor;
    c.beginPath(); c.moveTo(x - w * 0.62, y - w * 0.12); c.quadraticCurveTo(x - w * 0.42, y - w * 0.02, x - w * 0.3, y - w * 0.18); c.lineTo(x, y - w * 0.34); c.lineTo(x + w * 0.3, y - w * 0.18); c.quadraticCurveTo(x + w * 0.42, y - w * 0.02, x + w * 0.62, y - w * 0.12); c.lineTo(x + w * 0.5, y); c.lineTo(x - w * 0.5, y); c.closePath(); c.fill();
  },
  pagode(P, x, y, w, h, cor, n = 5) {
    const F = FUNDOS, c = P.c, andar = h / (n + 0.6);
    c.fillStyle = cor; c.fillRect(x - w * 0.55, y - andar * 0.25, w * 1.1, andar * 0.25 + 1);
    for (let k = 0; k < n; k++) {
      const t = k / n, ww = w * (1 - t * 0.55), yb = y - andar * 0.25 - k * andar;
      c.fillStyle = cor; c.fillRect(x - ww * 0.36, yb - andar * 0.7, ww * 0.72, andar * 0.7 + 1);
      F.telhadoChines(P, x, yb - andar * 0.62, ww, cor);
      if (P.acesas > 0) { F.janela(P, x - ww * 0.1, yb - andar * 0.5, Math.max(2, ww * 0.06), Math.max(3, andar * 0.18), 0.8); for (const d of [-1, 1]) F.brilho(P, x + d * ww * 0.6, yb - andar * 0.7, 8, [255, 140, 70], 0.4 * P.acesas); }
    }
    c.fillStyle = cor; c.fillRect(x - 1.2, y - h - andar * 0.6, 2.4, andar * 0.9);
  },
  portalTraves(P, x, y, s, cor) {
    const c = P.c; c.fillStyle = cor;
    c.fillRect(x - 40 * s, y - 90 * s, 6 * s, 90 * s); c.fillRect(x + 34 * s, y - 90 * s, 6 * s, 90 * s);
    c.fillRect(x - 46 * s, y - 72 * s, 92 * s, 5 * s);
    FUNDOS.telhadoChines(P, x, y - 88 * s, 120 * s, cor);
  },
  portalLua(P, x, y, s, cor) {
    const c = P.c, p = new Path2D(), w = 160 * s, h = 90 * s;
    p.rect(x - w / 2, y - h, w, h + 1); p.moveTo(x + 34 * s, y - 40 * s); p.arc(x, y - 40 * s, 34 * s, 0, Math.PI * 2, true);
    c.fillStyle = cor; c.fill(p, 'evenodd');
    FUNDOS.telhadoChines(P, x, y - h + 4 * s, w * 1.02, cor);
  },
  ponteArco(P, x, y, w, h, cor) {
    const F = FUNDOS, c = P.c, p = new Path2D();
    p.moveTo(x - w / 2 - 30, y + 2); p.quadraticCurveTo(x, y - h * 1.9, x + w / 2 + 30, y + 2); p.lineTo(x + w / 2 + 30, y + 10); p.lineTo(x - w / 2 - 30, y + 10); p.closePath();
    p.moveTo(x - w / 2, y + 11); p.lineTo(x - w / 2, y + 2); p.ellipse(x, y + 2, w / 2, h * 0.72, 0, Math.PI, 0); p.lineTo(x + w / 2, y + 11); p.closePath();
    c.fillStyle = cor; c.fill(p, 'evenodd');
    /* guarda-corpo sobre o dorso do arco (a curva é uma quadrática: y = base - 3,8·h·t·(1 - t)) */
    c.strokeStyle = cor; c.lineWidth = 1.5;
    c.beginPath(); for (let k = 1; k < 12; k++) { const t = k / 12, xx = x - w / 2 - 30 + (w + 60) * t, yy = y + 2 - 3.8 * h * t * (1 - t) * 0.98; c.moveTo(xx, yy); c.lineTo(xx, yy - 12); } c.stroke();
    c.beginPath(); for (let k = 1; k < 12; k++) { const t = k / 12, xx = x - w / 2 - 30 + (w + 60) * t, yy = y + 2 - 3.8 * h * t * (1 - t) * 0.98 - 11; c[k === 1 ? 'moveTo' : 'lineTo'](xx, yy); } c.stroke();
    /* o reflexo fecha o círculo na água */
    c.strokeStyle = F.css(F.mul(P.cEsc, 0.7), 0.3); c.lineWidth = 7; c.beginPath(); c.ellipse(x, y + 10, w / 2 + 4, h * 0.45, 0, 0.12, Math.PI - 0.12); c.stroke();
  },
  lanternas(P, x0, x1, y, n, s) {
    const F = FUNDOS, c = P.c, cor = F.css(F.mul(P.cEsc, 0.8));
    c.strokeStyle = cor; c.lineWidth = 1; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo((x0 + x1) / 2, y + 26 * s, x1, y); c.stroke();
    for (let i = 1; i < n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, yy = y + 26 * s * 2 * t * (1 - t) * 2 * 0.5 + 6 * s; const a = Math.max(0.35, P.acesas); c.fillStyle = F.css([235, 90, 50], 0.7 * a); c.beginPath(); c.ellipse(x, yy, 4 * s, 5.5 * s, 0, 0, Math.PI * 2); c.fill(); F.brilho(P, x, yy, 14 * s, [255, 130, 70], 0.3 * a); }
  },
  muralhaCrista(P, yfn, x0, x1, cor) {
    const c = P.c; c.fillStyle = cor;
    c.beginPath(); c.moveTo(x0, yfn(x0) + 2);
    for (let x = x0; x <= x1; x += 6) c.lineTo(x, yfn(x) - 8);
    for (let x = x1; x >= x0; x -= 6) c.lineTo(x, yfn(x) + 2);
    c.fill();
    for (let x = x0; x <= x1; x += 8) c.fillRect(x, yfn(x) - 11, 4, 4);
    for (let x = x0 + 40; x < x1; x += 110) { const y = yfn(x); c.fillRect(x - 7, y - 26, 14, 24); FUNDOS.telhadoChines(P, x, y - 24, 24, cor); }
  },

  /* ---------- Reinos ---------- */
  REINOS: {
    durnhal: { id: 'ferro', n: 'Império de Ferro', estilo: 'romano' }, terra_magra: { id: 'ferro', n: 'Império de Ferro', estilo: 'romano' }, vale_putrido: { id: 'ferro', n: 'Império de Ferro', estilo: 'romano' },
    sahrim: { id: 'memoria', n: 'Império da Memória', estilo: 'egipcio' }, cinzal: { id: 'memoria', n: 'Império da Memória', estilo: 'egipcio', caos: 1 },
    aelvarin: { id: 'vida', n: 'Império da Vida', estilo: 'indiano' }, planicie_rubra: { id: 'vida', n: 'Império da Vida', estilo: 'indiano', guerra: 1 },
    mares_cinzentas: { id: 'veu', n: 'Império do Véu', estilo: 'grego' }, ermo_branco: { id: 'jade', n: 'Reino do Céu de Jade', estilo: 'chines' }
  },
  /* reino da região: usa REINOS_util.reinoDe (js/culturas_4.js) quando existir; senão, o mapa interno.
     Brumafunda e o Limiar não têm arquitetura de reino, diga o utilitário o que disser. */
  reinoDe(reg) {
    if (reg === 'brumafunda' || reg === 'limiar') return null;
    const F = FUNDOS, interno = F.REINOS[reg] || null, estilos = { ferro: 'romano', memoria: 'egipcio', vida: 'indiano', veu: 'grego', jade: 'chines' };
    try {
      if (typeof REINOS_util !== 'undefined' && REINOS_util && typeof REINOS_util.reinoDe === 'function') {
        const r = REINOS_util.reinoDe(reg);
        if (r === null || r === undefined || r === '') return interno ? Object.assign({}, interno) : null;
        const id = typeof r === 'string' ? r : r.id || r.reino || '';
        const t = FUNDOS.semAcento(typeof r === 'string' ? r : JSON.stringify(r));
        const estilo = (r && r.estilo) || estilos[id] || (/ferro/.test(t) ? 'romano' : /memoria/.test(t) ? 'egipcio' : /vida/.test(t) ? 'indiano' : /veu/.test(t) ? 'grego' : /jade/.test(t) ? 'chines' : interno && interno.estilo);
        if (estilo) return Object.assign({}, interno || {}, { id: id || (interno && interno.id), estilo, n: (r && r.n) || (interno && interno.n) });
      }
    } catch (e) { /* o utilitário de outro módulo falhou: segue o mapa interno */ }
    return interno ? Object.assign({}, interno) : null;
  },
  /* um marco do reino no horizonte (só no plano de longe, atrás do que vem depois) */
  horizonteReino(P) {
    const F = FUNDOS, rn = P.reino;
    if (!rn || P.semHorizonte) return;
    const lugar = !F.paisagens.includes(P.tipo), chance = lugar ? 0.3 : 0.6;
    if (P.rRei() > chance) return;
    const x = P.V0 + P.VW * (P.rRei() < 0.5 ? P.rr(0.08, 0.32) : P.rr(0.68, 0.92)), y = P.hz + P.rr(4, 12), cor = P.css(0.24), L = P.ultimaLonge;
    if (rn.estilo === 'romano') { if (P.rRei() < 0.6) F.aqueduto(P, x - P.rr(160, 300), x + P.rr(160, 300), y, P.rr(46, 66), cor, P.rRei() < 0.5 ? P.rr(0.4, 0.7) : 0); else F.arcoTriunfo(P, x, y, 0.5, cor); }
    else if (rn.estilo === 'egipcio') { if (rn.caos) F.pilaresTombados(P, x, y, 0.6, cor); else if (P.rRei() < 0.55) { F.piramide(P, x, y, 180, 110, P.cor(0.24)); if (P.rRei() < 0.6) F.piramide(P, x + 120, y + 2, 110, 66, P.cor(0.26)); } else F.obelisco(P, x, y, 12, 110, cor); }
    else if (rn.estilo === 'indiano') { if (rn.guerra && P.rRei() < 0.5) { for (let i = 0; i < 4; i++) F.flamula(P, x + i * 26, y, 0.4, cor, cor); } else F.temploMontanha(P, x, y, 70, 150, cor); }
    else if (rn.estilo === 'grego') { F.temploClassico(P, x, y - 6, 90, 60, cor, { colunas: 6, ruina: P.rRei() < 0.5 }); }
    else if (rn.estilo === 'chines') {
      if (L && P.rRei() < 0.6) { const x0 = P.V0 + P.VW * P.rr(0, 0.3), x1 = x0 + P.VW * P.rr(0.35, 0.6); F.muralhaCrista(P, xx => L.em(xx) + 3, x0, x1, L.corEm(L.topo + 10)); }
      else { let xt = x, yt = y; if (L) { yt = 1e9; for (let xx = P.V0; xx < P.V0 + P.VW; xx += 8) { const yy = L.em(xx); if (yy < yt) { yt = yy; xt = xx; } } } F.pagode(P, xt, yt + 4, 44, 110, L ? L.corEm(yt) : cor, 5); }
    }
    F.neblina(P, y + 4, 40, 0.5);
  },
  /* junta dois "depois" (funções pintadas após o chão) */
  juntar(a, b) {
    const fa = typeof a === 'function' ? a : null, fb = typeof b === 'function' ? b : null;
    if (!fa) return fb; if (!fb) return fa;
    return () => { fa(); fb(); };
  },
  /* cidade: o reino atrás (aqueduto, pirâmides, templos-montanha, templo na falésia) */
  cidadeReinoAtras(P) {
    const F = FUNDOS, rn = P.reino, base = P.chaoY + 8, V = x => P.V0 + P.VW * x;
    if (!rn) return;
    if (rn.estilo === 'romano') { const lado = P.rRei() < 0.5 ? -1 : 1; F.aqueduto(P, V(lado < 0 ? 0 : 0.45), V(lado < 0 ? 0.55 : 1), base - 6, P.rr(80, 100), P.css(0.46), 0); F.anfiteatro(P, V(lado < 0 ? 0.84 : 0.16), base + 2, 220, 70, P.css(0.52)); }
    else if (rn.estilo === 'egipcio' && !rn.caos) { const vidro = F.mix(P.cor(0.42), P.cH, 0.3); F.piramide(P, V(0.18), base - 4, 300, 200, vidro); F.piramide(P, V(0.84), base - 2, 240, 150, vidro); }
    else if (rn.estilo === 'indiano' && !rn.guerra) { for (const x of [0.2, 0.82]) F.temploMontanha(P, V(x), base, 120, 250, P.css(0.5)); }
    else if (rn.estilo === 'grego') { const x = V(P.rRei() < 0.5 ? 0.16 : 0.84), c = P.c; c.fillStyle = P.css(0.5); c.beginPath(); c.moveTo(x - 140, base + 14); c.lineTo(x - 110, base - 90); c.lineTo(x + 100, base - 96); c.lineTo(x + 140, base + 14); c.fill(); F.temploClassico(P, x, base - 92, 170, 110, P.css(0.5), { colunas: 6 }); }
  },
  /* cidade: o reino na frente (arco do triunfo, obeliscos, colossos, carros tombados, trirreme) */
  cidadeReinoFrente(P) {
    const F = FUNDOS, rn = P.reino, base = P.chaoY + 12, cx = P.foco || P.W / 2, cor = P.css(0.72);
    if (!rn) return null;
    if (rn.estilo === 'romano') { F.arcoTriunfo(P, cx + P.lado() * P.rr(270, 330), base + 8, 0.8, cor); for (const s of [-1, 1]) F.estandarteAguia(P, cx + s * 130, base + 10, 0.85, cor, F.css(F.mix(P.cor(0.7), [110, 35, 27], 0.4))); }
    else if (rn.estilo === 'egipcio' && rn.caos) { for (const s of [-1, 1]) F.cabecaFera(P, cx + s * P.rr(200, 260), base + 4, 1.1, cor); F.pilaresTombados(P, cx + P.rr(-120, 120), base + 10, 0.8, cor); }
    else if (rn.estilo === 'egipcio') { for (const s of [-1, 1]) F.obelisco(P, cx + s * 90, base + 4, 16, 170, cor); F.colosso(P, cx + P.lado() * 260, base + 6, 0.9, cor); }
    else if (rn.estilo === 'indiano' && rn.guerra) {
      for (let i = 0; i < 5; i++) F.flamula(P, cx + P.rr(-0.35, 0.35) * P.VW, base, P.rr(0.8, 1.1), P.css(0.66), F.css(F.mix(P.cor(0.68), [128, 50, 30], 0.3)));
      /* os carros tombados ficam no chão de cá, depois dele */
      return () => { for (let i = 0; i < 3; i++) { const d = P.rnd(); F.carro(P, cx + P.rr(-0.42, 0.42) * P.VW, P.chaoY + 22 + d * 40, 1.3 + d * 0.9, P.css(0.78 + d * 0.12), true); } };
    }
    else if (rn.estilo === 'grego') return () => { F.trirreme(P, cx + P.lado() * P.rr(220, 320), P.chaoY + 40, 1.1, P.css(0.82)); };
    return null;
  },
  /* Céu de Jade: a muralha serpenteando, pagodes, portal redondo e lanternas */
  cidadeChinesa(P) {
    const F = FUNDOS, c = P.c, base = P.chaoY + 8, cx = P.V0 + P.VW * P.rr(0.46, 0.6), neve = P.reg === 'ermo_branco';
    P.foco = cx;
    const monte = new Path2D(); monte.moveTo(cx - 520, base + 2); monte.quadraticCurveTo(cx - 200, base - 112, cx, base - 120); monte.quadraticCurveTo(cx + 220, base - 112, cx + 540, base + 2); monte.closePath();
    c.fillStyle = P.css(0.46); c.fill(monte);
    const crista = x => base - 112 * Math.max(0, 1 - Math.pow((x - cx) / 520, 2)) + Math.sin(x * 0.02) * 6;
    F.muralhaCrista(P, crista, cx - 500, cx + 500, P.css(0.5));
    F.pagode(P, cx, crista(cx) + 6, 96, 165, P.css(0.52), 7);
    for (const s of [-1, 1]) F.pagode(P, cx + s * P.rr(200, 280), crista(cx + s * 240) + 6, 60, 104, P.css(0.54), 4);
    for (let i = 0; i < 9; i++) { const x = cx + P.rr(-0.32, 0.32) * P.VW, w = P.rr(40, 70), y = base - P.rr(0, 10); c.fillStyle = P.css(0.62); c.fillRect(x - w * 0.4, y - w * 0.4, w * 0.8, w * 0.4 + 1); F.telhadoChines(P, x, y - w * 0.36, w, P.css(0.62)); F.janela(P, x - 3, y - w * 0.28, 4, 6, 0.9); }
    F.portalLua(P, cx + P.rr(-40, 40), base + 8, 0.9, P.css(0.7));
    F.lanternas(P, cx - 260, cx - 60, base - 60, 6, 1.1); F.lanternas(P, cx + 60, cx + 260, base - 64, 6, 1.1);
    if (neve) { c.strokeStyle = F.css(F.mix(F.rgb(P.R.solo || '#cccccc'), [255, 255, 255], 0.3), 0.5); c.lineWidth = 2; c.beginPath(); for (let x = cx - 500; x <= cx + 500; x += 6) c[x === cx - 500 ? 'moveTo' : 'lineTo'](x, crista(x) - 9); c.stroke(); }
  },
  temploReino(P) {
    const F = FUNDOS, rn = P.reino, base = P.chaoY + 10, cx = P.V0 + P.VW * P.rr(0.48, 0.62), cor = P.css(0.62), c = P.c;
    if (!rn) return false;
    P.foco = cx;
    if (rn.estilo === 'romano') { F.temploClassico(P, cx, base, 320, 240, cor, { colunas: 8, podio: true }); for (const s of [-1, 1]) F.estandarteAguia(P, cx + s * 210, base + 4, 0.9, P.css(0.68), F.css(F.mix(P.cor(0.7), [110, 35, 27], 0.4))); }
    else if (rn.estilo === 'egipcio') { if (rn.caos) { F.pilono(P, cx, base, 1.15, cor); F.pilaresTombados(P, cx + 160, base + 8, 0.9, P.css(0.68)); F.cabecaFera(P, cx - 230, base + 4, 1.2, P.css(0.68)); } else { F.pilono(P, cx, base, 1.25, cor); for (const s of [-1, 1]) { F.obelisco(P, cx + s * 175, base + 4, 18, 200, cor); F.colosso(P, cx + s * 290, base + 6, 0.75, P.css(0.66)); } } }
    else if (rn.estilo === 'indiano') { F.temploMontanha(P, cx, base, 200, 270, cor); if (!rn.guerra) F.figueira(P, cx + P.lado() * 300, base + 4, 1.1, P.css(0.66)); else for (let i = 0; i < 4; i++) F.flamula(P, cx + (i - 1.5) * 90, base + 6, 0.9, P.css(0.68), F.css(F.mix(P.cor(0.68), [128, 50, 30], 0.3))); }
    else if (rn.estilo === 'grego') { c.fillStyle = P.css(0.56); c.beginPath(); c.moveTo(cx - 300, base + 10); c.lineTo(cx - 240, base - 80); c.lineTo(cx + 230, base - 88); c.lineTo(cx + 300, base + 10); c.fill(); F.temploClassico(P, cx, base - 84, 280, 180, cor, { colunas: 8, ruina: P.rRei() < 0.35 }); F.anforas(P, cx + 180, base + 6, 4, 1, P.css(0.7)); }
    else if (rn.estilo === 'chines') { F.pagode(P, cx, base, 120, 250, cor, 7); F.portalTraves(P, cx + P.lado() * 210, base + 8, 1.1, P.css(0.68)); F.lanternas(P, cx - 230, cx - 50, base - 84, 5, 1.1); F.lanternas(P, cx + 50, cx + 230, base - 84, 5, 1.1); }
    else return false;
    F.corvos(P, 6, cx, P.H * 0.12, 120, 30, 1, P.css(0.85));
    return true;
  },
  santuarioReino(P) {
    const F = FUNDOS, rn = P.reino, base = P.chaoY + 12, cx = P.V0 + P.VW * P.rr(0.5, 0.62), cor = P.css(0.7), c = P.c;
    if (!rn || !['romano', 'egipcio', 'indiano', 'grego', 'chines'].includes(rn.estilo)) return false;
    P.foco = cx;
    c.save(); c.translate(cx, base); c.scale(1.4, 1.4); c.translate(-cx, -base);
    if (rn.estilo === 'romano') { c.fillStyle = cor; c.fillRect(cx - 40, base - 30, 80, 32); for (const s of [-1, 1]) c.fillRect(cx + s * 34 - 4, base - 120, 8, 92); c.fillRect(cx - 48, base - 130, 96, 12); c.beginPath(); c.moveTo(cx - 50, base - 130); c.lineTo(cx, base - 156); c.lineTo(cx + 50, base - 130); c.fill(); F.estandarteAguia(P, cx + 110, base + 2, 0.8, cor, F.css(F.mix(P.cor(0.7), [110, 35, 27], 0.4))); }
    else if (rn.estilo === 'egipcio') { if (rn.caos) { F.cabecaFera(P, cx, base, 1, cor); F.pilaresTombados(P, cx + 140, base + 6, 0.6, cor); } else { F.obelisco(P, cx - 60, base, 14, 160, cor); F.esfinge(P, cx + 70, base + 2, 1, cor, -1); } }
    else if (rn.estilo === 'indiano') { F.figueira(P, cx, base, 1, cor); F.temploMontanha(P, cx + 150, base + 2, 50, 90, cor); }
    else if (rn.estilo === 'grego') { c.fillStyle = cor; c.fillRect(cx - 60, base - 10, 120, 12); for (let i = 0; i < 6; i++) c.fillRect(cx - 50 + i * 19, base - 90, 7, 80); c.fillRect(cx - 58, base - 98, 116, 10); c.beginPath(); c.moveTo(cx - 58, base - 98); c.quadraticCurveTo(cx, base - 150, cx + 58, base - 98); c.fill(); F.anforas(P, cx + 80, base + 2, 3, 1, cor); F.oliveira(P, cx - 140, base + 2, 1.3, cor); }
    else if (rn.estilo === 'chines') { F.portalTraves(P, cx, base + 2, 1.3, cor); F.lanternas(P, cx - 80, cx + 80, base - 80, 5, 1.1); F.pagode(P, cx + 170, base, 40, 80, cor, 3); }
    c.restore();
    for (let i = 0; i < 5; i++) { const x = cx - 40 + i * 20; F.brilho(P, x, base - 6, 12, [255, 170, 80], 0.35 * (0.4 + P.acesas)); }
    return true;
  },
  marcoReino(P) {
    const F = FUNDOS, rn = P.reino, base = P.chaoY + 10, cx = P.V0 + P.VW * P.rr(0.48, 0.62), cor = P.css(0.66), c = P.c;
    if (!rn) return false;
    P.foco = cx;
    if (rn.estilo === 'romano') F.arcoTriunfo(P, cx, base + 2, 1.35, cor);
    else if (rn.estilo === 'egipcio') { if (rn.caos) { F.cabecaFera(P, cx, base + 2, 1.7, cor); F.pilaresTombados(P, cx + 220, base + 8, 1, cor); } else if (P.rRei() < 0.5) F.colosso(P, cx, base + 4, 1.4, cor); else { F.piramide(P, cx + 160, base, 320, 220, P.cor(0.5)); F.esfinge(P, cx - 120, base + 4, 1.8, cor, 1); } }
    else if (rn.estilo === 'indiano') { if (rn.guerra) { for (let i = 0; i < 6; i++) F.carro(P, cx + P.rr(-300, 300), base + P.rr(2, 16), P.rr(1, 1.5), cor, true); for (let i = 0; i < 6; i++) F.flamula(P, cx + P.rr(-300, 300), base + 4, P.rr(0.8, 1.2), cor, F.css(F.mix(P.cor(0.68), [128, 50, 30], 0.3))); } else F.figueira(P, cx, base + 2, 1.7, cor); }
    else if (rn.estilo === 'grego') { c.fillStyle = P.css(0.56); c.beginPath(); c.moveTo(cx - 260, base + 10); c.lineTo(cx - 200, base - 70); c.lineTo(cx + 190, base - 76); c.lineTo(cx + 260, base + 10); c.fill(); F.temploClassico(P, cx, base - 72, 240, 160, cor, { colunas: 7, ruina: true }); }
    else if (rn.estilo === 'chines') { c.fillStyle = P.css(0.56); c.beginPath(); c.moveTo(cx - 180, base + 10); c.lineTo(cx - 60, base - 110); c.lineTo(cx + 50, base - 118); c.lineTo(cx + 190, base + 10); c.fill(); F.pagode(P, cx, base - 112, 70, 170, cor, 5); }
    else return false;
    F.corvos(P, 6, cx, P.H * 0.12, 120, 30, 1, P.css(0.85));
    return true;
  },
  torreReino(P) {
    const F = FUNDOS, rn = P.reino, base = P.chaoY + 8, cx = P.V0 + P.VW * P.rr(0.52, 0.64), c = P.c;
    if (!rn) return false;
    P.foco = cx;
    c.fillStyle = P.css(0.58); c.beginPath(); c.moveTo(cx - 220, base + 2); c.quadraticCurveTo(cx - 80, base - 50, cx, base - 52); c.quadraticCurveTo(cx + 90, base - 50, cx + 240, base + 2); c.fill();
    const cor = P.css(0.66), y = base - 46;
    if (rn.estilo === 'romano') { F.torre(P, cx, y, 70, 210, cor, { topo: 'ameia' }); F.estandarteAguia(P, cx + 70, y + 4, 0.9, cor, F.css(F.mix(P.cor(0.7), [110, 35, 27], 0.4))); }
    else if (rn.estilo === 'egipcio') { if (rn.caos) { F.pilaresTombados(P, cx, y + 4, 1.2, cor); F.obelisco(P, cx - 120, y + 2, 22, 120, cor); } else F.obelisco(P, cx, y + 2, 30, 225, cor); }
    else if (rn.estilo === 'indiano') F.temploMontanha(P, cx, y + 4, 110, 235, cor);
    else if (rn.estilo === 'grego') F.farol(P, cx, y + 2, 1.7, cor);
    else if (rn.estilo === 'chines') F.pagode(P, cx, y + 4, 90, 235, cor, 7);
    else return false;
    F.corvos(P, 8, cx, P.H * 0.12, 120, 40, 1, P.css(0.85));
    return true;
  },

  /* ---------- Construções ---------- */
  casa(P, x, y, w, h, cor, o = {}) {
    const F = FUNDOS, c = P.c, tel = o.telhado || 'agudo';
    c.fillStyle = cor;
    if (tel === 'tenda') {
      c.beginPath(); c.moveTo(x - w * 0.1, y); c.lineTo(x + w / 2 + P.rr(-2, 2), y - h * 1.5); c.lineTo(x + w * 1.1, y); c.fill();
      c.fillRect(x + w / 2 - 0.7, y - h * 1.5 - 7, 1.4, 8);
      if (o.luz) { c.fillStyle = F.css(P.R.luzes || [236, 158, 78], 0.5 * P.acesas); c.beginPath(); c.moveTo(x + w * 0.42, y); c.lineTo(x + w / 2, y - h * 0.6); c.lineTo(x + w * 0.58, y); c.fill(); }
      return;
    }
    c.fillRect(x, y - h, w, h + 1);
    const inc = o.torto ? P.rr(-0.18, 0.18) * w : 0, cume = tel === 'baixo' ? y - h - w * 0.26 : tel === 'chines' ? y - h - w * 0.34 : y - h - w * P.rr(0.45, 0.8);
    c.beginPath();
    if (tel === 'baixo') { c.moveTo(x - w * 0.1, y - h + 1); c.lineTo(x + w / 2 + inc * 0.4, cume); c.lineTo(x + w * 1.1, y - h + 1); }
    else if (tel === 'chines') {
      const xm = x + w / 2, ww = w * 1.25, yy = y - h + 2;
      c.moveTo(xm - ww * 0.62, yy - ww * 0.12); c.quadraticCurveTo(xm - ww * 0.42, yy - ww * 0.02, xm - ww * 0.3, yy - ww * 0.18); c.lineTo(xm, yy - ww * 0.29);
      c.lineTo(xm + ww * 0.3, yy - ww * 0.18); c.quadraticCurveTo(xm + ww * 0.42, yy - ww * 0.02, xm + ww * 0.62, yy - ww * 0.12); c.lineTo(xm + ww * 0.5, yy); c.lineTo(xm - ww * 0.5, yy); c.closePath();
    }
    else if (tel === 'palha') { c.moveTo(x - w * 0.16, y - h + 2); c.quadraticCurveTo(x + w * 0.1, y - h - w * 0.72, x + w / 2 + inc, y - h - w * 0.6); c.quadraticCurveTo(x + w * 0.9, y - h - w * 0.72, x + w * 1.16, y - h + 2); }
    else if (tel === 'plano') { c.rect(x - 2, y - h - 3, w + 4, 3); }
    else if (tel === 'cupula') { c.moveTo(x, y - h); c.arc(x + w / 2, y - h, w / 2, Math.PI, 0); }
    else { c.moveTo(x - w * 0.12, y - h + 1); c.lineTo(x + w / 2 + inc, cume); c.lineTo(x + w * 1.12, y - h + 1); }
    c.fill();
    if (tel === 'chines' && P.estilo === 'neve') {
      const xm = x + w / 2, ww = w * 1.25, yy = y - h + 2;
      c.strokeStyle = F.css(F.mix(F.mul(F.rgb(P.R.solo || '#cccccc'), 0.5 + 0.6 * P.luz), [255, 255, 255], 0.15), 0.8); c.lineWidth = Math.max(1.2, w * 0.05);
      c.beginPath(); c.moveTo(xm - ww * 0.3, yy - ww * 0.18); c.lineTo(xm, yy - ww * 0.29); c.lineTo(xm + ww * 0.3, yy - ww * 0.18); c.stroke();
    }
    if (tel === 'neve') {
      c.fillStyle = F.css(F.mix(F.mul(F.rgb(P.R.solo || '#cccccc'), 0.5 + 0.6 * P.luz), [255, 255, 255], 0.15), 0.85);
      c.beginPath(); c.moveTo(x - w * 0.14, y - h + 1); c.lineTo(x + w / 2 + inc, cume - 1.5); c.lineTo(x + w * 1.14, y - h + 1); c.lineTo(x + w * 1.05, y - h + 3.5); c.lineTo(x + w / 2 + inc, cume + 3); c.lineTo(x - w * 0.05, y - h + 3.5); c.fill();
    }
    if (o.chamine && tel !== 'cupula') {
      c.fillStyle = cor; const cx = x + w * 0.7, cy = tel === 'plano' ? y - h - 2 : cume + (y - h - cume) * 0.4;
      c.fillRect(cx, cy - 7, Math.max(2, w * 0.12), 10);
      F.fumaca(P, cx + 2, cy - 8, P.rr(40, 80), F.mix(P.cNev, P.cEsc, 0.3), 0.18, 0.6, P.rr(0.2, 0.8));
    }
    if (o.luz) F.janela(P, x + w * P.rr(0.2, 0.6), y - h * P.rr(0.45, 0.75), Math.max(1.6, w * 0.1), Math.max(2.2, w * 0.13));
  },
  torre(P, x, y, w, h, cor, o = {}) {
    const F = FUNDOS, c = P.c, t = y - h;
    c.fillStyle = cor;
    if (o.topo === 'quebrada') {
      c.beginPath(); c.moveTo(x - w / 2, y + 1); c.lineTo(x - w / 2, t + h * P.rr(0, 0.15));
      for (let i = 1; i < 5; i++) c.lineTo(x - w / 2 + (w * i) / 5, t + h * P.rr(0, 0.35));
      c.lineTo(x + w / 2, t + h * P.rr(0.1, 0.4)); c.lineTo(x + w / 2, y + 1); c.fill();
      return;
    }
    c.fillRect(x - w / 2, t, w, h + 1);
    c.beginPath();
    if (o.topo === 'cone' || o.topo === 'agulha') {
      const a = o.topo === 'agulha' ? w * 3.4 : w * 1.5;
      c.moveTo(x - w * 0.62, t + 1); c.lineTo(x, t - a); c.lineTo(x + w * 0.62, t + 1); c.fill();
      if (o.topo === 'agulha') { c.fillRect(x - 0.8, t - a - 10, 1.6, 10); c.fillRect(x - 4, t - a - 7, 8, 1.6); }
      if (o.neve) { c.fillStyle = F.css(F.mix(F.rgb(P.R.solo || '#cccccc'), [255, 255, 255], 0.2), 0.6); c.beginPath(); c.moveTo(x, t - a); c.lineTo(x - w * 0.62, t + 1); c.lineTo(x - w * 0.4, t + 1); c.fill(); }
    } else if (o.topo === 'ameia') {
      const n = Math.max(3, Math.round(w / 6)), p = w / n;
      c.fillRect(x - w / 2 - 2, t - 3, w + 4, 4);
      for (let i = 0; i < n; i += 2) c.fillRect(x - w / 2 - 2 + i * p, t - 3 - p * 0.8, p, p * 0.8 + 1);
    } else if (o.topo === 'cupula') { c.moveTo(x - w / 2, t + 1); c.arc(x, t + 1, w / 2, Math.PI, 0); c.fill(); }
    else if (o.topo === 'espinho') { for (let i = 0; i < 4; i++) { const xx = x - w / 2 + (w * (i + 0.5)) / 4; c.moveTo(xx - 2, t + 1); c.lineTo(xx, t - w * 0.6); c.lineTo(xx + 2, t + 1); } c.fill(); }
    if (o.janelas !== false && P.acesas > 0) {
      const n = Math.floor(h / 26);
      for (let i = 0; i < n; i++) if (P.rnd() < 0.45) F.janela(P, x + P.rr(-w * 0.25, w * 0.12), t + 10 + i * 24 + P.rr(0, 6), Math.max(1.5, w * 0.08), Math.max(2.5, w * 0.16));
    }
  },
  muralha(P, x0, x1, y, h, cor, ruina) {
    const c = P.c; c.fillStyle = cor;
    if (!ruina) {
      c.fillRect(x0, y - h, x1 - x0, h + 2);
      for (let x = x0; x < x1 - 4; x += 9) c.fillRect(x, y - h - 5, 5, 6);
      return;
    }
    c.beginPath(); c.moveTo(x0, y + 2);
    for (let x = x0; x <= x1; x += 12) c.lineTo(x, y - h * (P.rnd() < 0.25 ? P.rr(0.1, 0.4) : P.rr(0.75, 1.05)));
    c.lineTo(x1, y + 2); c.fill();
  },
  portao(P, x, y, w, h, ruina) {
    const F = FUNDOS, c = P.c;
    c.fillStyle = F.css(F.mul(P.cEsc, 0.6));
    c.beginPath(); c.moveTo(x - w / 2, y + 1); c.lineTo(x - w / 2, y - h + w / 2); c.arc(x, y - h + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w / 2, y + 1); c.fill();
    if (!ruina && P.acesas > 0) { F.brilho(P, x - w * 0.8, y - h * 0.7, 18, [255, 150, 70], 0.4 * P.acesas); F.brilho(P, x + w * 0.8, y - h * 0.7, 18, [255, 150, 70], 0.4 * P.acesas); }
  },
  torreMenagem(P, x, y, w, h, cor, ruina) {
    const F = FUNDOS, c = P.c; c.fillStyle = cor;
    c.fillRect(x - w / 2, y - h, w, h + 1);
    for (let i = 0; i < 4; i++) F.torre(P, x - w / 2 + (w * i) / 3, y, w * 0.2, h * P.rr(1.05, 1.2), cor, { topo: ruina ? 'quebrada' : 'ameia', janelas: false });
    for (let i = 0; i < 9; i++) F.janela(P, x - w * 0.35 + P.rnd() * w * 0.7, y - h * P.rr(0.3, 0.85), 2, 5, 0.8);
  },

  /* ---------- Fogueira (acampamento) ---------- */
  fogueira(P, x, y, s) {
    const F = FUNDOS, { c, W, H } = P, forca = { noite: 1, crepusculo: 0.8, amanhecer: 0.7, dia: 0.45 }[P.hora];
    /* o resto do mundo afunda no escuro em volta do fogo */
    /* sombra em volta e clarão do fogo vão sobre os planos de baixo, sem encher o plano da frente */
    F.sobreTudo(P, cc => {
      const sombra = cc.createRadialGradient(x, y, 80 * s, x, y, W * 0.75);
      sombra.addColorStop(0, 'rgba(10,8,8,0)'); sombra.addColorStop(1, `rgba(10,8,8,${(0.25 + 0.2 * P.luz).toFixed(3)})`);
      cc.fillStyle = sombra; cc.fillRect(0, P.H * 0.3, W, H * 0.7);
      const luz = cc.createRadialGradient(x, y - 30 * s, 0, x, y - 30 * s, 420 * s);
      luz.addColorStop(0, `rgba(255,130,55,${(0.3 * forca).toFixed(3)})`); luz.addColorStop(0.4, `rgba(255,130,55,${(0.1 * forca).toFixed(3)})`); luz.addColorStop(1, 'rgba(255,130,55,0)');
      cc.fillStyle = luz; cc.fillRect(x - 420 * s, y - 450 * s, 840 * s, 840 * s);
    });
    c.save(); c.translate(x, y + 4 * s); c.scale(1, 0.28);
    const chao = c.createRadialGradient(0, 0, 0, 0, 0, 200 * s);
    chao.addColorStop(0, `rgba(255,150,70,${(0.45 * forca).toFixed(3)})`); chao.addColorStop(1, 'rgba(120,40,10,0)');
    c.globalCompositeOperation = 'lighter'; c.fillStyle = chao; c.fillRect(-200 * s, -200 * s, 400 * s, 400 * s); c.globalCompositeOperation = 'source-over';
    c.restore();
    const escuro = F.css(F.mul(P.cEsc, 0.55)), quente = [255, 140, 60];
    const iluminar = (path) => { c.save(); c.clip(path); const g = c.createRadialGradient(x, y - 20 * s, 0, x, y - 20 * s, 190 * s); g.addColorStop(0, F.css(quente, 0.5 * forca)); g.addColorStop(1, F.css(quente, 0)); c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(x - 300 * s, y - 300 * s, 600 * s, 600 * s); c.restore(); };
    /* tenda atrás, à esquerda */
    const tx = x - 120 * s, ty = y - 8 * s, tenda = new Path2D();
    tenda.moveTo(tx - 52 * s, ty); tenda.lineTo(tx - 8 * s, ty - 62 * s); tenda.lineTo(tx + 6 * s, ty - 60 * s); tenda.lineTo(tx + 48 * s, ty); tenda.closePath();
    c.fillStyle = escuro; c.fill(tenda); iluminar(tenda);
    c.fillStyle = F.css(F.mul(P.cEsc, 0.3)); c.beginPath(); c.moveTo(tx - 14 * s, ty); c.lineTo(tx - 2 * s, ty - 40 * s); c.lineTo(tx + 12 * s, ty); c.fill();
    /* lança fincada e escudo */
    c.strokeStyle = escuro; c.lineWidth = 2.2 * s; c.beginPath(); c.moveTo(x + 70 * s, y + 2 * s); c.lineTo(x + 84 * s, y - 120 * s); c.stroke();
    c.fillStyle = escuro; c.beginPath(); c.moveTo(x + 84 * s, y - 120 * s); c.lineTo(x + 88 * s, y - 136 * s); c.lineTo(x + 80 * s, y - 121 * s); c.fill();
    /* figura sentada, de costas para nós */
    const fx = x + 52 * s, fy = y + 6 * s, fig = new Path2D();
    fig.moveTo(fx - 18 * s, fy); fig.quadraticCurveTo(fx - 20 * s, fy - 30 * s, fx - 8 * s, fy - 44 * s); fig.quadraticCurveTo(fx - 2 * s, fy - 58 * s, fx + 6 * s, fy - 52 * s);
    fig.quadraticCurveTo(fx + 10 * s, fy - 40 * s, fx + 14 * s, fy - 26 * s); fig.quadraticCurveTo(fx + 20 * s, fy - 10 * s, fx + 16 * s, fy); fig.closePath();
    c.fillStyle = escuro; c.fill(fig); iluminar(fig);
    /* pedras em anel e toras */
    c.fillStyle = escuro;
    for (let i = 0; i < 9; i++) { const a = Math.PI * (i / 8), px = x + Math.cos(a) * 30 * s, py = y + 4 * s + Math.sin(a) * 6 * s; c.beginPath(); c.ellipse(px, py, 7 * s, 4.5 * s, 0, 0, Math.PI * 2); c.fill(); }
    c.save(); c.translate(x, y - 2 * s);
    for (const a of [-0.5, 0.45, 0.1]) { c.save(); c.rotate(a); c.fillRect(-24 * s, -3.5 * s, 48 * s, 7 * s); c.restore(); }
    c.restore();
    /* chamas */
    c.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 9; k++) {
      const off = P.rr(-14, 14) * s, alt = P.rr(36, 80) * s * (1 - Math.abs(off) / (30 * s) * 0.6), lw = P.rr(7, 13) * s, tip = x + off + P.rr(-10, 10) * s;
      const gr = c.createLinearGradient(0, y, 0, y - alt);
      gr.addColorStop(0, `rgba(255,236,180,${(0.85 * forca + 0.1).toFixed(3)})`); gr.addColorStop(0.35, 'rgba(255,150,55,0.6)'); gr.addColorStop(0.75, 'rgba(200,60,20,0.3)'); gr.addColorStop(1, 'rgba(120,20,10,0)');
      c.fillStyle = gr;
      c.beginPath(); c.moveTo(x + off - lw, y - 2 * s);
      c.bezierCurveTo(x + off - lw * 1.1, y - alt * 0.45, tip - lw * 0.2, y - alt * 0.7, tip, y - alt);
      c.bezierCurveTo(tip + lw * 0.3, y - alt * 0.6, x + off + lw * 1.1, y - alt * 0.4, x + off + lw, y - 2 * s);
      c.closePath(); c.fill();
    }
    F.brilho(P, x, y - 18 * s, 60 * s, [255, 200, 120], 0.5 * forca + 0.15);
    c.globalCompositeOperation = 'source-over';
    /* as faíscas são partículas ('faiscas'): o url pinta paradas, as camadas deixam para a animação */
    P.fogo = { x, y, s };
    F.fumaca(P, x + 6 * s, y - 70 * s, 260 * s, F.mix(P.cNev, [40, 34, 30], 0.6), 0.22, 1.4, P.rr(0.3, 0.9));
  },

  /* ---------- Proa de barco (travessia) ---------- */
  proa(P) {
    const F = FUNDOS, { c, W, H } = P, bx = W * P.rr(0.42, 0.58), by = H * 0.6;
    const madeira = F.mul(P.cEsc, 0.7), aro = F.mix(madeira, F.mix(P.cH, P.astro.cor, 0.3), 0.32);
    /* convés: um triângulo escuro que converge para a ponta da proa */
    const ex = W * 0.02, dx = W * 0.98, ey = H * 0.92;
    const borda = (s, recuo) => { const p = new Path2D(); p.moveTo(s < 0 ? ex - recuo : dx + recuo, ey); p.bezierCurveTo(s < 0 ? W * 0.2 : W * 0.8, H * 0.74, bx + s * W * 0.12, by + 22, bx, by); return p; };
    const casco = new Path2D();
    casco.moveTo(-10, H + 4); casco.lineTo(-10, ey); casco.lineTo(ex, ey); casco.bezierCurveTo(W * 0.2, H * 0.74, bx - W * 0.12, by + 22, bx, by);
    casco.bezierCurveTo(bx + W * 0.12, by + 22, W * 0.8, H * 0.74, dx, ey); casco.lineTo(W + 10, ey); casco.lineTo(W + 10, H + 4); casco.closePath();
    const g = c.createLinearGradient(0, by, 0, H);
    g.addColorStop(0, F.css(F.mix(madeira, P.cNev, 0.12))); g.addColorStop(1, F.css(F.mul(madeira, 0.55)));
    c.fillStyle = g; c.fill(casco);
    c.save(); c.clip(casco);
    c.strokeStyle = F.css(F.mul(madeira, 0.45), 0.7); c.lineWidth = 1.2;
    c.beginPath(); for (let i = -8; i <= 8; i++) { c.moveTo(bx, by); c.lineTo(bx + i * W * 0.08, H + 4); } c.stroke();
    c.restore();
    /* amuradas grossas com o topo pegando a luz do céu */
    for (const s of [-1, 1]) {
      c.strokeStyle = F.css(F.mul(madeira, 0.85)); c.lineWidth = 16; c.stroke(borda(s, 0));
      c.strokeStyle = F.css(aro, 0.75); c.lineWidth = 2; c.save(); c.translate(0, -8); c.stroke(borda(s, 0)); c.restore();
      for (let i = 1; i < 6; i++) { const t = i / 6, x = s < 0 ? ex + (bx - ex) * t * 0.92 : dx - (dx - bx) * t * 0.92, y = ey - (ey - by) * Math.pow(t, 0.8) - 6; c.fillStyle = F.css(F.mul(madeira, 0.85)); c.fillRect(x - 3 * (1 - t) - 1.5, y - 26 * (1 - t) - 4, 6 * (1 - t) + 3, 26 * (1 - t) + 6); }
    }
    /* roda de proa erguida e gurupés apontando para o horizonte */
    c.fillStyle = F.css(madeira);
    c.beginPath(); c.moveTo(bx - 8, by + 10); c.quadraticCurveTo(bx - 4, by - 30, bx + 6, by - 46); c.lineTo(bx + 12, by - 40); c.quadraticCurveTo(bx + 4, by - 20, bx + 8, by + 10); c.fill();
    const px = bx + W * P.rr(-0.04, 0.05), py = by - H * 0.3;
    c.strokeStyle = F.css(madeira); c.lineCap = 'round';
    c.lineWidth = 11; c.beginPath(); c.moveTo(bx + 2, by - 20); c.lineTo(px, py); c.stroke();
    c.strokeStyle = F.css(aro, 0.5); c.lineWidth = 1.5; c.beginPath(); c.moveTo(bx - 3, by - 24); c.lineTo(px - 4, py); c.stroke();
    c.strokeStyle = F.css(F.mul(madeira, 0.9), 0.9); c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(px, py); c.lineTo(bx - W * 0.34, -10); c.moveTo(px, py); c.lineTo(bx + W * 0.16, -10); c.moveTo(px - 2, py + 14); c.quadraticCurveTo(bx - 70, by - 20, ex + W * 0.1, ey - 90); c.moveTo(px - 2, py + 14); c.quadraticCurveTo(bx + 70, by - 20, dx - W * 0.1, ey - 90); c.stroke();
    /* vela da bujarrona, rasgada, presa no estai */
    if (P.rnd() < 0.25) {
      const hx = bx - W * 0.33, cx2 = bx - W * 0.1, cy2 = by - 80;
      c.fillStyle = F.css(F.mix(madeira, P.cNev, 0.14), 0.92);
      c.beginPath(); c.moveTo(px - 3, py + 3); c.lineTo(hx, -10); c.lineTo(hx + W * 0.05, -10);
      for (let i = 1; i <= 8; i++) { const t = i / 8; c.lineTo(hx + W * 0.05 + (cx2 - hx - W * 0.05) * t + (i % 2 ? 9 : -5), -10 + (cy2 + 10) * t + P.rr(-6, 6)); }
      c.closePath(); c.fill();
      c.strokeStyle = F.css(aro, 0.25); c.lineWidth = 1; c.beginPath(); c.moveTo(px - 3, py + 3); c.lineTo(hx, -10); c.stroke();
    }
    /* lanterna pendurada */
    const lx = bx + W * P.rr(0.12, 0.17), ly = by - 8;
    c.strokeStyle = F.css(madeira); c.lineWidth = 3; c.beginPath(); c.moveTo(lx + 40, H * 0.82); c.lineTo(lx + 6, ly - 34); c.lineTo(lx - 10, ly - 38); c.stroke();
    c.lineWidth = 1; c.beginPath(); c.moveTo(lx - 8, ly - 37); c.lineTo(lx - 8, ly - 16); c.stroke();
    c.fillStyle = F.css(madeira); c.fillRect(lx - 14, ly - 17, 12, 15);
    const acesa = Math.max(P.acesas, 0.3);
    F.brilho(P, lx - 8, ly - 9, 90, [255, 170, 80], 0.4 * acesa); c.fillStyle = F.css([255, 196, 120], 0.85 * acesa); c.fillRect(lx - 11, ly - 14, 6, 9);
  },

  /* ---------- Paisagens (tipos que mostram o caminho) ---------- */
  /* fundo da região + luz espalhada + névoa na linha do chão + chão */
  paisagem(P, o) {
    const F = FUNDOS;
    P.pais.fundo(P);
    F.plano(P, 'meio');
    F.halo(P);
    if (o && o.antes) o.antes();
    F.neblina(P, P.chaoY + 4, 50, 0.5 * P.nd);
    F.chao(P, o && o.chao);
    if (P.pais.sobreChao) P.pais.sobreChao(P);
    F.neblina(P, P.chaoY + 14, 40, 0.3 * P.nd);
  },
  TIPO: {
    estrada(P) {
      const F = FUNDOS;
      F.paisagem(P);
      F.estradaChao(P);
      if (P.pais.beira) P.pais.beira(P);
      F.beiraReino(P);
      F.plano(P, 'frente');
      if (P.pais.frente) P.pais.frente(P, P.lado());
      if (P.pais.ar) P.pais.ar(P);
    },
    campo(P) {
      const F = FUNDOS;
      F.paisagem(P);
      F.plano(P, 'frente');
      F.terrenoBruto(P);
      if (P.pais.frente && P.rnd() < 0.6) P.pais.frente(P, P.lado());
      if (P.pais.ar) P.pais.ar(P);
    },
    ermo(P) {
      const F = FUNDOS;
      P.vazio = true;
      F.paisagem(P);
      F.solitario(P);
      F.plano(P, 'frente');
      if (P.pais.ar) P.pais.ar(P);
    },
    mar(P) {
      const F = FUNDOS;
      P.costa = true;
      P.pais.fundo(P);
      F.plano(P, 'meio');
      F.halo(P);
      F.agua(P, P.hz, P.H, { ondas: 80, forca: 1.2 });
      if (P.pais.mar) P.pais.mar(P);
      F.plano(P, 'frente');
      if (P.rnd() < 0.72) F.proa(P);
      else {
        const lado = P.lado(), x = F.borda(P, lado) - lado * 60;
        for (let i = 0; i < 3; i++) F.dedos(P, x + i * 50 * -lado, P.H * (0.86 + i * 0.04), 3.4 - i * 0.6, P.css(1));
      }
      if (P.pais.ar) P.pais.ar(P);
    },
    acampamento(P) {
      const F = FUNDOS;
      F.paisagem(P);
      const x = P.V0 + P.VW * P.rr(0.6, 0.72);
      F.plano(P, 'frente');
      if (P.pais.frente) P.pais.frente(P, -1);
      F.fogueira(P, x, P.H * 0.66, 1.15);
      if (P.pais.ar) P.pais.ar(P);
    }
  },

  /* um único elemento no meio do nada (tipo 'ermo') */
  solitario(P) {
    const F = FUNDOS, x = P.W * (P.rnd() < 0.5 ? P.rr(0.18, 0.34) : P.rr(0.66, 0.82)), y = P.solo.em(x) + 6, cor = P.css(0.72), r = P.reg;
    if (r === 'terra_magra') F.espantalho(P, x, y, 0.55, cor);
    else if (r === 'durnhal') F.gaiola(P, x, y, 0.7, cor);
    else if (r === 'planicie_rubra') F.estandarte(P, x, y, 0.75, cor, F.css(F.mix(P.cEsc, [110, 35, 27], 0.5)));
    else if (r === 'sahrim') F.cristais(P, x, y, 1.6, 4);
    else if (r === 'cinzal') F.queimado(P, x, y, 0.9);
    else if (r === 'ermo_branco') { F.pessoa(P, x, y, 0.55, cor, 'capa'); F.pegadas(P, x, y); }
    else if (r === 'mares_cinzentas') F.pedraFurada(P, x, y, 0.9, cor);
    else if (r === 'limiar') F.pessoa(P, x, y, 0.6, P.css(0.5, 0.55), 'andando');
    else if (r === 'aelvarin') F.arvoreMorta(P, x, y, 130, cor, { grossura: 0.12, prof: 5 });
    else if (r === 'brumafunda') F.cruz(P, x, y, 1.4, cor, 0.3);
    else F.arvoreMorta(P, x, y, 110, cor, { prof: 6 });
    F.corvos(P, 3, x, P.H * 0.3, 60, 20, 0.9, P.css(0.85));
  },
  pegadas(P, x, y) {
    const F = FUNDOS, c = P.c; c.fillStyle = F.css(F.mul(P.solo.topo, 0.55), 0.6);
    const vx = P.W * P.rr(0.3, 0.7);
    for (let i = 0; i < 14; i++) { const t = i / 14, px = x + (vx - x) * t + (i % 2 ? 4 : -4) * (1 + t * 3), py = y + 6 + t * t * 160; c.beginPath(); c.ellipse(px, py, 1.6 + t * 4, 0.8 + t * 2, 0, 0, Math.PI * 2); c.fill(); }
  },

  /* ---------- Lugares (chegada) ---------- */
  lugar(P, tipo) {
    const F = FUNDOS;
    P.vazio = ['caverna', 'ponte', 'poco', 'moinho', 'torre', 'santuario'].includes(tipo);
    P.pais.fundo(P);
    F.plano(P, 'meio');
    F.halo(P);
    const fn = (P.pais.lugar && P.pais.lugar[tipo]) || F.LUGAR[tipo] || F.LUGAR.marco;
    const depois = fn(P);
    F.neblina(P, P.chaoY + 4, 46, 0.45 * P.nd);
    if (P.semChao) { P.solo = { ys: null, em: () => P.chaoY + 20, topo: P.cor(0.7), cor: P.cor(0.7), y: P.chaoY + 20 }; F.agua(P, P.chaoY + 18, P.H, { ondas: 40 }); F.costaPerto(P); }
    else { F.chao(P); if (P.pais.sobreChao) P.pais.sobreChao(P); }
    if (typeof depois === 'function') depois();
    const lado = (P.foco || P.W / 2) > P.W / 2 ? -1 : 1;
    F.plano(P, 'frente');
    if (P.pais.frente && !P.semFrente) P.pais.frente(P, lado);
    if (P.pais.ar) P.pais.ar(P);
  },

  LUGAR: {
    cidade(P) {
      const F = FUNDOS, e = P.estilo, rn = P.reino;
      if (rn && rn.estilo === 'chines' && P.sub !== 'ruina') return F.cidadeChinesa(P);
      if (e !== 'osso') F.cidadeReinoAtras(P);
      let r;
      if (e === 'ferro') r = F.cidadeFerro(P);
      else if (e === 'seiva') r = F.cidadeSeiva(P);
      else if (e === 'vidro') r = F.cidadeVidro(P);
      else if (e === 'coral') r = F.cidadeCoral(P);
      else if (e === 'brasa') r = F.cidadeBrasa(P);
      else if (e === 'osso') return F.cidadeOsso(P);
      else if (e === 'lona' && P.sub !== 'ruina') r = F.cidadeLona(P);
      else r = F.cidadeMuralha(P);
      return F.juntar(r, F.cidadeReinoFrente(P));
    },
    vila(P) { return FUNDOS.povoado(P, { n: [6, 9], muro: true }); },
    aldeia(P) { return FUNDOS.povoado(P, { n: [3, 5], pobre: true }); },
    templo(P) {
      const F = FUNDOS, e = P.estilo;
      if (e === 'osso') return F.cidadeOsso(P);
      /* o templo do reino; Ferro às vezes guarda a abadia velha, Sahrim às vezes o templo na duna */
      const rn = P.reino, chance = !rn ? 0 : rn.estilo === 'romano' ? 0.6 : rn.estilo === 'egipcio' && !rn.caos ? 0.65 : 1;
      if (rn && P.rRei() < chance && F.temploReino(P)) return;
      if (e === 'vidro') return F.temploDuna(P);
      return F.abadia(P);
    },
    santuario(P) { const F = FUNDOS; if (P.reino && P.rRei() < 0.6 && F.santuarioReino(P)) return; return F.santuario(P); },
    marco(P) { const F = FUNDOS; if (P.reino && !P.local && P.rRei() < 0.5 && F.marcoReino(P)) return; return F.marco(P); },
    masmorra(P) { return FUNDOS.masmorra(P); },
    caverna(P) { return FUNDOS.caverna(P, {}); },
    cemiterio(P) { return FUNDOS.cemiterio(P); },
    campo_batalha(P) { return FUNDOS.batalha(P); },
    torre(P) { const F = FUNDOS; if (P.reino && P.estilo !== 'osso' && P.rRei() < 0.6 && F.torreReino(P)) return; return F.torreSo(P); },
    ponte(P) { return FUNDOS.ponte(P); },
    forca(P) {
      const F = FUNDOS, x = P.W * P.rr(0.52, 0.64), y = P.chaoY + 14, quatro = P.local === 'encruzilhada' || P.rnd() < 0.35;
      P.foco = x;
      F.forcaGrande(P, quatro ? x : x - 110, y, P.rr(1.6, 1.85), P.css(0.74), quatro ? 4 : 1);
      F.corvos(P, 9, x, P.H * 0.12, 140, 30, 1.2, P.css(0.85));
    },
    poco(P) { return FUNDOS.poco(P); },
    moinho(P) {
      const F = FUNDOS, x = P.W * P.rr(0.55, 0.68), y = P.chaoY + 10;
      P.foco = x;
      F.moinho(P, x, y, P.rr(1.2, 1.5), P.css(0.72));
      F.corvos(P, 9, x + 20, P.H * 0.18, 140, 40, 1, P.css(0.85));
    }
  },

  cidadeMuralha(P) {
    const F = FUNDOS, { W } = P, e = P.estilo, ruina = P.sub === 'ruina';
    const base = P.chaoY + 8, cx = W * P.rr(0.48, 0.62), larg = W * P.rr(0.4, 0.5), x0 = cx - larg / 2, x1 = cx + larg / 2;
    P.foco = cx;
    const atras = P.css(0.5), meio = P.css(0.6), frente = P.css(0.7);
    const tel = e === 'palha' ? 'palha' : e === 'neve' ? 'neve' : 'agudo';
    for (let x = x0 + 6; x < x1 - 20; x += P.rr(14, 26)) F.casa(P, x, base - 22, P.rr(14, 24), P.rr(18, 34), atras, { telhado: tel, torto: ruina || e === 'pedra', luz: !ruina && P.rnd() < 0.4, chamine: !ruina && P.rnd() < 0.2 });
    const tx = cx + P.rr(-0.18, 0.18) * larg;
    if (e === 'palha' || P.sub === 'fortaleza') F.torreMenagem(P, tx, base - 18, P.rr(90, 130), P.rr(110, 150), meio, ruina);
    else {
      F.torre(P, tx, base - 20, P.rr(26, 34), P.rr(150, 200), meio, { topo: ruina ? 'quebrada' : 'agulha' });
      F.torre(P, tx + P.rr(46, 80) * P.lado(), base - 20, P.rr(18, 24), P.rr(90, 120), meio, { topo: ruina ? 'quebrada' : 'cone', neve: e === 'neve' });
    }
    if (e === 'lazareto') F.estacas(P, x0, x1, () => base, 40, frente, { passo: 9, cabecas: 0.06 });
    else F.muralha(P, x0, x1, base, P.rr(30, 40), frente, ruina);
    const nt = 3 + Math.floor(P.rnd() * 3);
    for (let i = 0; i <= nt; i++) F.torre(P, x0 + (i * larg) / nt + P.rr(-8, 8), base, P.rr(20, 28), P.rr(58, 90), frente, { topo: ruina ? 'quebrada' : P.rnd() < 0.55 ? 'cone' : 'ameia', neve: e === 'neve' });
    F.portao(P, cx + P.rr(-0.12, 0.12) * larg, base, 24, 30, ruina);
    if (!ruina) for (let i = 0; i < 3; i++) F.fumaca(P, x0 + P.rnd() * larg, base - P.rr(40, 70), P.rr(70, 130), F.mix(P.cNev, P.cEsc, 0.4), 0.2, 0.9, P.rr(0.3, 1));
    else F.corvos(P, 8, cx, P.H * 0.2, 160, 40, 1, P.css(0.85));
    if (e === 'lazareto' && !ruina) for (let i = 0; i < 2; i++) { const x = x0 + P.rnd() * larg; F.brilho(P, x, base - 10, 26, [230, 110, 40], 0.4); F.fumaca(P, x, base - 10, 180, F.mix(P.cNev, [40, 38, 24], 0.5), 0.3, 1.2, 0.6); }
  },
  /* Ferrumgard: cidade-fortaleza escavada na montanha, com a avenida das cem forcas */
  cidadeFerro(P) {
    const F = FUNDOS, { c, W } = P, base = P.chaoY + 8, cx = W * P.rr(0.5, 0.6);
    P.foco = cx;
    const monte = P.css(0.5), muro = P.css(0.62), frente = P.css(0.72), pico = base - P.rr(250, 290);
    c.fillStyle = monte;
    c.beginPath(); c.moveTo(cx - 440, base + 2);
    for (let i = 0; i <= 20; i++) { const t = i / 20, x = cx - 440 + t * 880, alt = Math.pow(Math.sin(t * Math.PI), 0.8); c.lineTo(x, base - (base - pico) * alt + P.rr(-14, 14) * alt - (i % 3 === 0 ? 10 : 0)); }
    c.lineTo(cx + 440, base + 2); c.fill();
    /* terraços talhados, cada um com sua fileira de seteiras */
    for (let i = 0; i < 5; i++) {
      const y = base - 40 - i * 40, w = 340 - i * 56;
      c.fillStyle = muro; c.fillRect(cx - w / 2, y - 22, w, 24);
      c.fillStyle = F.css(F.mul(P.cEsc, 0.7));
      for (let x = cx - w / 2 + 8; x < cx + w / 2 - 6; x += 16) c.fillRect(x, y - 18, 3, 14);
      for (let x = cx - w / 2 + 10; x < cx + w / 2 - 8; x += 16) if (P.rnd() < 0.5) F.janela(P, x, y - 15, 2, 7, 0.9);
    }
    for (const s of [-1, 1]) F.torre(P, cx + s * P.rr(150, 200), base, 34, P.rr(110, 150), frente, { topo: 'espinho' });
    F.muralha(P, cx - 230, cx + 230, base, 44, frente, false);
    F.portao(P, cx, base, 40, 52, false);
    for (let i = 0; i < 3; i++) { const x = cx + P.rr(-200, 200), y = base - P.rr(120, 220); F.brilho(P, x, y, 30, [255, 120, 50], 0.4); F.fumaca(P, x, y, 220, F.mix(P.cEsc, [50, 46, 46], 0.4), 0.45, 1.8, P.rr(0.4, 1)); }
    return () => {
      for (let k = 0.04; k < 0.34; k += 0.06) {
        for (const s of [-1, 1]) F.forca(P, cx + s * (36 + k * 520), base + 8 + k * 150, 0.2 + k * 0.9, P.css(0.78 + k * 0.4), { dir: -s });
      }
    };
  },
  /* Coração-de-Seiva: a cidade dentro de uma árvore do tamanho de uma montanha */
  cidadeSeiva(P) {
    const F = FUNDOS, { c, W } = P, base = P.chaoY + 10, cx = W * P.rr(0.54, 0.64), larg = P.rr(210, 250);
    P.foco = cx;
    const cor = P.css(0.55);
    F.arvoreGigante(P, cx, base, larg, cor, { topo: -10 });
    c.strokeStyle = cor; c.lineCap = 'round';
    for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { c.lineWidth = P.rr(16, 30); c.beginPath(); c.moveTo(cx + s * larg * 0.3, P.rr(60, 140)); c.quadraticCurveTo(cx + s * P.rr(260, 380), P.rr(10, 80), cx + s * P.rr(500, 700), P.rr(-40, 40)); c.stroke(); }
    const ouro = P.R.luzes;
    c.globalCompositeOperation = 'lighter';
    c.strokeStyle = F.css(ouro, 0.25 + 0.35 * P.acesas); c.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) { const x = cx + P.rr(-0.3, 0.3) * larg; c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x + P.rr(-20, 20), base * 0.4, x + P.rr(-30, 30), base * 0.7, x + P.rr(-40, 40), base); c.stroke(); }
    c.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 26; i++) { const t = i / 26, y = base - 20 - t * (base - 40), x = cx + Math.sin(t * 13) * larg * 0.32; F.janela(P, x, y, 3, 4, 0.9); if (P.hora === 'dia') F.brilho(P, x, y, 6, ouro, 0.2); }
    c.strokeStyle = cor; c.lineWidth = 2;
    for (let i = 0; i < 3; i++) { const y = P.rr(110, 230), s = P.lado(); c.beginPath(); c.moveTo(cx + s * larg * 0.35, y); c.quadraticCurveTo(cx + s * larg * 0.9, y + 26, cx + s * larg * 1.5, y - 10); c.stroke(); }
    F.raios(P, 4, 0.06);
  },
  /* Cidade dos Mil Espelhos: vidro e prata, cúpulas e agulhas que devolvem o céu */
  cidadeVidro(P) {
    const F = FUNDOS, { c, W } = P, base = P.chaoY + 8, cx = W * P.rr(0.48, 0.62), larg = W * 0.46;
    P.foco = cx;
    const corpo = F.mix(P.cor(0.5), P.cH, 0.3), luz = F.mix(P.astro.cor, [255, 255, 255], 0.4), dir = P.astro.x > cx ? 1 : -1;
    const predios = [];
    for (let i = 0; i < 16; i++) predios.push({ x: cx + P.rr(-0.5, 0.5) * larg, w: P.rr(16, 46), h: P.rr(40, 150), t: P.rnd() < 0.4 ? 'cupula' : P.rnd() < 0.5 ? 'agulha' : 'plano' });
    predios.sort((a, b) => b.h - a.h);
    for (const p of predios) {
      const g = c.createLinearGradient(0, base - p.h - 60, 0, base);
      g.addColorStop(0, F.css(F.mix(corpo, P.cM, 0.4))); g.addColorStop(0.5, F.css(F.mix(corpo, P.cH, 0.3))); g.addColorStop(1, F.css(F.mix(corpo, P.cEsc, 0.5)));
      c.fillStyle = g;
      c.fillRect(p.x - p.w / 2, base - p.h, p.w, p.h + 2);
      c.beginPath();
      if (p.t === 'cupula') { c.moveTo(p.x - p.w / 2, base - p.h); c.arc(p.x, base - p.h, p.w / 2, Math.PI, 0); }
      else if (p.t === 'agulha') { c.moveTo(p.x - p.w * 0.3, base - p.h); c.lineTo(p.x, base - p.h - p.w * 2.6); c.lineTo(p.x + p.w * 0.3, base - p.h); }
      c.fill();
      c.strokeStyle = F.css(luz, 0.35 + 0.25 * P.luz); c.lineWidth = 1.2;
      const ex = p.x + dir * p.w / 2;
      c.beginPath(); c.moveTo(ex, base - p.h); c.lineTo(ex, base - 4); c.stroke();
      for (let k = 0; k < 4; k++) if (P.rnd() < 0.5) F.janela(P, p.x + P.rr(-p.w * 0.3, p.w * 0.2), base - p.h + 14 + k * 22, 2.5, 4, 0.7);
    }
    for (let i = 0; i < 7; i++) { const p = predios[Math.floor(P.rnd() * predios.length)]; F.cintila(P, p.x + dir * p.w / 2, base - p.h * P.rr(0.6, 1), P.rr(8, 16), 0.5 + 0.4 * P.luz); }
    F.muralha(P, cx - larg * 0.55, cx + larg * 0.55, base, 18, P.css(0.68), false);
  },
  /* Palácio Afogado: coral negro meio submerso */
  cidadeCoral(P) {
    const F = FUNDOS, { c, W } = P, base = P.chaoY + 20, cx = W * P.rr(0.5, 0.62), cor = P.css(0.6), N = P.N;
    P.foco = cx;
    /* torres orgânicas de coral negro: contorno em bolhas empilhadas, pontas em dedos */
    const torre = (x, w, h) => {
      c.beginPath(); c.moveTo(x - w / 2, base + 4);
      for (let i = 0; i <= 16; i++) { const t = i / 16; c.lineTo(x - (w / 2) * (1 - t * 0.6) * (1 + (N.r(t * 9, x) - 0.5) * 0.5), base - h * t); }
      for (let i = 16; i >= 0; i--) { const t = i / 16; c.lineTo(x + (w / 2) * (1 - t * 0.6) * (1 + (N.r(t * 9, x + 3) - 0.5) * 0.5), base - h * t); }
      c.fill();
      c.lineCap = 'round'; c.strokeStyle = cor;
      for (let k = 0; k < 3; k++) { c.lineWidth = w * 0.14; c.beginPath(); c.moveTo(x + (k - 1) * w * 0.15, base - h + 4); c.quadraticCurveTo(x + (k - 1) * w * 0.3, base - h - w * 0.4, x + (k - 1) * w * 0.4, base - h - w * P.rr(0.5, 0.9)); c.stroke(); }
    };
    c.fillStyle = cor;
    c.beginPath(); c.moveTo(cx - 280, base + 4); c.quadraticCurveTo(cx - 200, base - 50, cx, base - 56); c.quadraticCurveTo(cx + 200, base - 50, cx + 280, base + 4); c.fill();
    const torres = [[0, 70, 230], [-120, 46, 150], [120, 50, 170], [-200, 34, 100], [210, 36, 110], [-60, 30, 120], [64, 32, 130]];
    for (const [dx, w, h] of torres) { c.fillStyle = cor; torre(cx + dx + P.rr(-10, 10), w, h * P.rr(0.85, 1.1)); }
    c.fillStyle = F.css(F.mul(P.cEsc, 0.6));
    for (let i = -2; i <= 2; i++) { const x = cx + i * 52; c.beginPath(); c.moveTo(x - 12, base + 4); c.lineTo(x - 12, base - 26); c.arc(x, base - 26, 12, Math.PI, 0); c.lineTo(x + 12, base + 4); c.fill(); }
    for (let i = 0; i < 14; i++) { const x = cx + P.rr(-200, 200), y = base - P.rr(40, 170); c.fillStyle = F.css([110, 190, 170], 0.25 + 0.5 * P.acesas); c.fillRect(x, y, 2, 3); F.brilho(P, x + 1, y + 1, 10, [90, 170, 160], 0.15 + 0.2 * P.acesas); }
  },
  /* Qal-Vitra: a cidade que queima há trezentos anos */
  cidadeBrasa(P) {
    const F = FUNDOS, { c, W } = P, base = P.chaoY + 8, cx = W * P.rr(0.48, 0.62), larg = W * 0.5;
    P.foco = cx;
    const cor = P.css(0.62);
    for (let i = 0; i < 14; i++) {
      const x = cx + P.rr(-0.5, 0.5) * larg, w = P.rr(18, 50), h = P.rr(40, 160);
      F.torre(P, x, base, w, h, cor, { topo: P.rnd() < 0.7 ? 'quebrada' : 'cupula', janelas: false });
      for (let k = 0; k < 3; k++) { const jx = x + P.rr(-w * 0.3, w * 0.2), jy = base - h * P.rr(0.2, 0.7); c.fillStyle = 'rgba(255,120,40,0.75)'; c.fillRect(jx, jy, 3, 5); F.brilho(P, jx, jy, 14, [255, 110, 40], 0.35); }
    }
    for (let i = 0; i < 5; i++) { const x = cx + P.rr(-0.45, 0.45) * larg, y = base - P.rr(40, 140); F.brilho(P, x, y, P.rr(30, 60), [255, 100, 30], 0.45); F.fumaca(P, x, y, P.rr(180, 300), F.mix(P.cEsc, [50, 34, 30], 0.5), 0.45, 1.8, P.rr(0.3, 1)); }
    F.brilho(P, cx, base, larg * 0.6, [255, 90, 30], 0.25);
  },
  /* o Limiar: a torre já está no fundo; aqui, costelas e arcos de osso ao pé dela */
  cidadeOsso(P) {
    const F = FUNDOS, c = P.c, base = P.chaoY + 8, cx = P.vort ? P.vort.x : P.W / 2, cor = P.css(0.6);
    P.foco = cx;
    c.strokeStyle = cor; c.lineCap = 'round';
    for (let i = 0; i < 18; i++) {
      const x = cx + (i - 9) * P.rr(26, 36), h = P.rr(50, 120) * (1 - Math.abs(i - 9) / 14), s = x < cx ? 1 : -1;
      c.lineWidth = P.rr(3, 6); c.beginPath(); c.moveTo(x, base + 2); c.quadraticCurveTo(x - s * 6, base - h * 0.7, x + s * h * 0.35, base - h); c.stroke();
    }
    F.tumulos(P, () => base, cx - 300, cx + 300, 12, 0.8);
  },
  /* Acampamento Rubro: cidade de lona e lama */
  cidadeLona(P) {
    const F = FUNDOS, base = P.chaoY + 8, cx = P.W * P.rr(0.48, 0.62);
    P.foco = cx;
    const pano = F.css(F.mix(P.cEsc, [110, 35, 27], 0.45));
    for (let i = 0; i < 18; i++) { const x = cx + P.rr(-0.25, 0.25) * P.W, d = P.rnd(); F.casa(P, x, base - 6 + d * 10, P.rr(24, 46), P.rr(14, 24), P.css(0.52 + d * 0.2), { telhado: 'tenda', luz: P.rnd() < 0.5 }); }
    F.estacas(P, cx - P.W * 0.3, cx + P.W * 0.3, () => base + 8, 26, P.css(0.72), { passo: 8, cabecas: 0.05 });
    for (let i = 0; i < 4; i++) F.estandarte(P, cx + P.rr(-0.25, 0.25) * P.W, base, P.rr(0.7, 1), P.css(0.7), pano);
    for (let i = 0; i < 3; i++) { const x = cx + P.rr(-0.2, 0.2) * P.W; F.brilho(P, x, base - 4, 30, [255, 130, 60], 0.35 * (P.acesas + 0.3)); F.fumaca(P, x, base - 4, 160, F.mix(P.cNev, P.cEsc, 0.4), 0.25, 1, 0.6); }
  },
  /* vila e aldeia */
  povoado(P, o) {
    const F = FUNDOS, { c, W } = P, e = P.estilo, base = P.chaoY + 8, cu = P.cultura;
    const cx = W * P.rr(0.42, 0.62), n = o.n[0] + Math.floor(P.rnd() * (o.n[1] - o.n[0] + 1));
    P.foco = cx;
    let tel = { palha: 'palha', neve: 'neve', lona: 'tenda', vidro: 'cupula', brasa: 'plano', seiva: 'palha' }[e] || 'agudo';
    if (cu.palha) tel = 'palha'; else if (cu.cupula) tel = 'cupula'; else if (cu.tenda) tel = 'tenda';
    /* o reino muda o telhado: telha baixa romana, terraço egípcio e grego, beiral curvo do Céu de Jade */
    const rn = P.reino, telRei = rn && { romano: 'baixo', egipcio: 'plano', grego: 'plano', chines: 'chines' }[rn.estilo];
    const telDe = () => {
      if (!telRei || tel === 'tenda') return tel;
      if (telRei === 'chines') return 'chines';
      const u = P.rRei();
      if (rn.estilo === 'grego') return u < 0.3 ? 'cupula' : 'plano';
      return u < 0.7 || tel === 'agudo' || tel === 'neve' ? telRei : tel;
    };
    /* em bioma de água (charco, vau, lodaçal, brejo, oásis) a vila fica sobre palafitas, com a água na frente */
    const agua = !P.semChao && (P.sub === 'porto' || !!(P.bioma && P.bioma.agua) || (P.reg === 'brumafunda' && o.pobre && P.rnd() < 0.5));
    const palafita = agua || cu.palafita || (P.semChao && P.rnd() < 0.5);
    if (P.pais.povoadoAtras) P.pais.povoadoAtras(P, cx, base);
    const casas = [], esp = W * (o.pobre ? 0.32 : 0.46);
    for (let i = 0; i < n; i++) casas.push({ x: cx + ((i + 0.5) / n - 0.5) * esp + P.rr(-18, 18), p: P.rnd() });
    casas.sort((a, b) => a.p - b.p);
    const pal = palafita ? 22 : 0;
    for (const k of casas) {
      const d = 0.52 + k.p * 0.2, w = (o.pobre ? 38 : 46) + P.rnd() * 34, h = w * P.rr(0.5, 0.72), y = base - 6 + k.p * 12 - pal, cor = P.css(d);
      if (palafita) { c.fillStyle = cor; for (let s = 0; s < 4; s++) c.fillRect(k.x - w / 2 + (s * w) / 3 - 1, y - 1, 2.6, pal + 30); }
      const tk = telDe();
      F.casa(P, k.x - w / 2, y, w, h, cor, { telhado: tk, torto: o.pobre || e === 'pedra', luz: P.reg !== 'limiar' && P.rnd() < 0.7, chamine: tk !== 'tenda' && tk !== 'cupula' && tk !== 'chines' && P.rnd() < 0.55 });
    }
    F.povoadoReino(P, cx, base, esp, o, palafita);
    if (o.muro && !palafita) {
      if (e === 'lazareto' || e === 'lona' || e === 'ferro') F.estacas(P, cx - esp * 0.6, cx + esp * 0.6, () => base + 8, 30, P.css(0.74), { passo: 8, cabecas: 0.05 });
      else { const cor = P.css(0.74); c.fillStyle = cor; c.fillRect(cx - esp * 0.6, base + 2, esp * 1.2, 2.5); for (let x = cx - esp * 0.6; x < cx + esp * 0.6; x += 10) c.fillRect(x, base - 10, 2.4, 14); }
    }
    if (P.pais.povoado) P.pais.povoado(P, cx, base, o);
    if (!agua) return null;
    return () => {
      F.agua(P, base + 4, base + 60, { ondas: 16, forca: 0.6 });
      c.strokeStyle = P.css(0.82); c.lineWidth = 3;
      c.beginPath(); for (let i = 0; i < 7; i++) { const x = cx + P.rr(-0.32, 0.32) * W; c.moveTo(x, base + 30 + P.rr(0, 20)); c.lineTo(x + P.rr(-3, 3), base - P.rr(10, 40)); } c.stroke();
      if (P.sub === 'porto') { c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 3; i++) { const x = cx + P.rr(-0.3, 0.3) * W; c.moveTo(x, base + 10); c.lineTo(x, base - P.rr(90, 140)); c.moveTo(x - 20, base - 80); c.lineTo(x + 20, base - 80); } c.stroke(); }
    };
  },
  /* o reino na vila: marco miliário e águia, obelisco e palmeiras, figueira ou flâmulas, oliveiras e ânforas, lanternas */
  povoadoReino(P, cx, base, esp, o, palafita) {
    const F = FUNDOS, rn = P.reino, cor = P.css(0.72), e1 = cx - esp * 0.62, e2 = cx + esp * 0.62, lado = P.rRei() < 0.5 ? -1 : 1, xb = lado < 0 ? e1 : e2;
    if (!rn) return;
    const pano = F.css(F.mix(P.cor(0.62), rn.estilo === 'romano' ? [110, 35, 27] : [128, 50, 30], 0.32));
    if (rn.estilo === 'romano') { F.miliario(P, xb, base + 10, 1.2, cor); if (!o.pobre) F.estandarteAguia(P, cx + P.rr(-0.2, 0.2) * esp, base - 6, 0.7, P.css(0.64), pano); }
    else if (rn.estilo === 'egipcio') {
      if (rn.caos) { F.cabecaFera(P, xb, base + 8, 0.6, cor); if (!o.pobre) F.pilaresTombados(P, cx - lado * esp * 0.55, base + 8, 0.45, cor); }
      else { for (let i = 0; i < 2; i++) F.palmeira(P, xb + lado * i * 40, base + 4, P.rr(110, 150), P.css(0.66)); if (!o.pobre) F.obelisco(P, cx - lado * esp * 0.58, base + 4, 12, 130, P.css(0.62)); }
    }
    else if (rn.estilo === 'indiano') {
      if (rn.guerra) for (let i = 0; i < (o.pobre ? 2 : 4); i++) F.flamula(P, cx + P.rr(-0.55, 0.55) * esp, base + 6, P.rr(0.55, 0.8), cor, pano);
      else { F.figueira(P, xb + lado * 40, base + 8, o.pobre ? 0.7 : 0.9, P.css(0.66)); if (!o.pobre) F.temploMontanha(P, cx - lado * esp * 0.5, base + 2, 44, 90, P.css(0.6)); }
    }
    else if (rn.estilo === 'grego') { F.oliveira(P, xb, base + 8, 1.4, P.css(0.68)); F.anforas(P, cx - lado * esp * 0.45, base + 8, o.pobre ? 3 : 5, 1, cor); }
    else if (rn.estilo === 'chines') { F.lanternas(P, cx - esp * 0.45, cx + esp * 0.05, base - 54, 6, 1); F.lanternas(P, cx + esp * 0.05, cx + esp * 0.45, base - 50, 5, 1); if (!o.pobre && !palafita) F.portalTraves(P, xb, base + 10, 0.8, cor); }
  },
  abadia(P) {
    const F = FUNDOS, { c, W } = P, base = P.chaoY + 8, cx = W * P.rr(0.5, 0.64), ruina = P.rnd() < 0.5 || P.sub === 'ruina', e = P.estilo;
    P.foco = cx;
    const cor = P.css(0.62), luzA = P.acesas * 0.7;
    const nave = 190, alt = 70, tx = cx - nave / 2 - 16;
    c.fillStyle = cor;
    c.fillRect(cx - nave / 2, base - alt, nave, alt + 2);
    for (let i = 0; i < 5; i++) { const x = cx - nave / 2 + 12 + i * 40; c.fillRect(x - 4, base - alt + 8, 8, alt - 6); }
    c.beginPath();
    if (e === 'neve') { for (let k = 0; k < 3; k++) { const y = base - alt - k * 26, w = nave * (1 - k * 0.22); c.moveTo(cx - w / 2 - 8, y + 2); c.lineTo(cx, y - 30); c.lineTo(cx + w / 2 + 8, y + 2); } }
    else if (ruina) { c.moveTo(cx - nave / 2 - 6, base - alt + 1); c.lineTo(cx - nave * 0.1, base - alt - 60); c.lineTo(cx + nave * 0.02, base - alt - 30); c.lineTo(cx + nave * 0.06, base - alt - 10); c.lineTo(cx + nave * 0.06, base - alt + 1); }
    else { c.moveTo(cx - nave / 2 - 6, base - alt + 1); c.lineTo(cx, base - alt - 66); c.lineTo(cx + nave / 2 + 6, base - alt + 1); }
    c.fill();
    if (ruina) { c.strokeStyle = cor; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 5; i++) { const x = cx + nave * 0.1 + i * 18; c.moveTo(x, base - alt); c.lineTo(x - 26, base - alt - 46 + i * 6); } c.stroke(); }
    for (let i = 0; i < 4; i++) { const x = cx - nave / 2 + 30 + i * 40, y = base - alt + 16; c.fillStyle = luzA > 0 ? F.css(P.R.luzes || [236, 158, 78], 0.55 * luzA) : F.css(F.mul(P.cEsc, 0.6)); c.beginPath(); c.moveTo(x - 5, y + 30); c.lineTo(x - 5, y + 8); c.quadraticCurveTo(x, y - 4, x + 5, y + 8); c.lineTo(x + 5, y + 30); c.fill(); }
    F.torre(P, tx, base, 40, P.rr(170, 210), cor, { topo: ruina ? 'quebrada' : e === 'ferro' ? 'espinho' : 'agulha', janelas: false, neve: e === 'neve' });
    if (!ruina) { c.fillStyle = F.css(F.mul(P.cEsc, 0.6)); c.fillRect(tx - 8, base - 160, 16, 24); }
    c.fillStyle = cor; c.beginPath(); c.moveTo(cx + nave / 2, base - alt + 4); c.arc(cx + nave / 2, base - alt / 2 + 6, alt / 2 + 6, -Math.PI / 2, Math.PI / 2); c.fill();
    F.tumulos(P, () => base + 6, cx - 240, cx + 260, 14, 0.7);
    F.corvos(P, 7, tx, P.H * 0.14, 110, 30, 1, P.css(0.85));
  },
  /* templo escavado numa duna petrificada (Sahrim) */
  temploDuna(P) {
    const F = FUNDOS, { c, W } = P, base = P.chaoY + 8, cx = W * P.rr(0.5, 0.62);
    P.foco = cx;
    const duna = P.cor(0.55), fachada = P.css(0.64), luz = F.mix(P.astro.cor, P.cH, 0.4), s = P.lado();
    /* duna petrificada: encosta longa de um lado, face de deslizamento íngreme do outro */
    const crx = cx + s * 150, cry = base - 250;
    c.fillStyle = F.css(duna); c.beginPath(); c.moveTo(cx - s * 520, base + 2); c.bezierCurveTo(cx - s * 300, base - 30, cx - s * 40, cry + 40, crx, cry); c.bezierCurveTo(crx + s * 40, cry + 30, crx + s * 120, base - 90, crx + s * 260, base + 2); c.fill();
    c.fillStyle = F.css(F.mul(duna, 0.7), 0.7); c.beginPath(); c.moveTo(crx, cry); c.bezierCurveTo(crx + s * 40, cry + 30, crx + s * 120, base - 90, crx + s * 260, base + 2); c.lineTo(crx - s * 30, base + 2); c.quadraticCurveTo(crx + s * 10, base - 120, crx, cry); c.fill();
    c.strokeStyle = F.css(F.mix(duna, luz, 0.6), 0.5); c.lineWidth = 1.5; c.beginPath(); c.moveTo(cx - s * 300, base - 50); c.bezierCurveTo(cx - s * 200, base - 80, cx - s * 40, cry + 40, crx, cry); c.stroke();
    c.fillStyle = fachada; c.fillRect(cx - 130, base - 150, 260, 152);
    c.beginPath(); c.moveTo(cx - 144, base - 150); c.lineTo(cx, base - 196); c.lineTo(cx + 144, base - 150); c.fill();
    for (let i = 0; i < 6; i++) { const x = cx - 110 + i * 44; c.fillStyle = F.css(F.mul(P.cEsc, 0.7)); c.fillRect(x + 10, base - 138, 18, 138); c.fillStyle = F.css(luz, 0.25 + 0.2 * P.luz); c.fillRect(x + 8, base - 138, 2, 138); }
    c.fillStyle = F.css(F.mul(P.cEsc, 0.4)); c.beginPath(); c.moveTo(cx - 22, base + 2); c.lineTo(cx - 22, base - 70); c.arc(cx, base - 70, 22, Math.PI, 0); c.lineTo(cx + 22, base + 2); c.fill();
    F.brilho(P, cx, base - 40, 40, [255, 220, 150], 0.25 * (P.acesas + 0.2));
    F.cintila(P, cx + 130, base - 150, 12, 0.6);
  },
  santuario(P) {
    const F = FUNDOS, { c, W } = P, base = P.chaoY + 12, cx = W * P.rr(0.5, 0.64), cor = P.css(0.7), r = P.reg;
    P.foco = cx;
    for (let i = 0; i < 7; i++) { const a = (i / 6) * Math.PI, x = cx + Math.cos(a) * 190, y = base + Math.sin(a) * -6 + 2, h = P.rr(36, 70); c.fillStyle = P.css(0.6 + Math.sin(a) * 0.1); c.beginPath(); c.moveTo(x - 9, y); c.lineTo(x - 7, y - h); c.quadraticCurveTo(x, y - h - 8, x + 7, y - h); c.lineTo(x + 9, y); c.fill(); }
    c.save(); c.translate(cx, base); c.scale(1.45, 1.45); c.translate(-cx, -base);
    c.fillStyle = cor;
    if (r === 'sahrim') { c.fillRect(cx - 40, base - 60, 80, 62); c.beginPath(); c.moveTo(cx - 40, base - 60); c.arc(cx, base - 60, 40, Math.PI, 0); c.fill(); }
    else if (r === 'ermo_branco') { for (let k = 0; k < 6; k++) { c.beginPath(); c.ellipse(cx, base - 8 - k * 14, 30 - k * 4, 8, 0, 0, Math.PI * 2); c.fill(); } c.strokeStyle = cor; c.lineWidth = 3; c.beginPath(); for (const s of [-1, 1]) { c.moveTo(cx, base - 84); c.lineTo(cx + s * 26, base - 120); c.moveTo(cx + s * 14, base - 102); c.lineTo(cx + s * 30, base - 100); } c.stroke(); }
    else if (r === 'limiar') { c.fillRect(cx - 44, base - 120, 6, 122); c.fillRect(cx + 38, base - 120, 6, 122); c.fillRect(cx - 50, base - 124, 100, 8); }
    else if (r === 'mares_cinzentas') { F.pedraFurada(P, cx, base, 1.6, cor); }
    else if (r === 'aelvarin') { F.arvoreMorta(P, cx, base, 220, cor, { grossura: 0.1 }); c.strokeStyle = F.css(F.mix(P.cEsc, [180, 160, 90], 0.4), 0.7); c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 10; i++) { const x = cx + P.rr(-80, 80), y = base - P.rr(110, 180); c.moveTo(x, y); c.lineTo(x + P.rr(-4, 4), y + P.rr(20, 40)); } c.stroke(); }
    else {
      c.fillRect(cx - 4, base - 96, 8, 98);
      c.fillRect(cx - 22, base - 120, 44, 30);
      c.beginPath(); c.moveTo(cx - 30, base - 120); c.lineTo(cx, base - 150); c.lineTo(cx + 30, base - 120); c.fill();
      c.fillStyle = F.css(F.mul(P.cEsc, 0.5)); c.fillRect(cx - 14, base - 114, 28, 20);
    }
    c.fillStyle = cor; c.fillRect(cx - 50, base - 26, 100, 28);
    for (let i = 0; i < 6; i++) { const x = cx - 40 + i * 16; c.fillStyle = F.css([240, 210, 160], 0.8); c.fillRect(x, base - 34, 2, 6); F.brilho(P, x + 1, base - 36, 14, [255, 170, 80], 0.4 * (0.4 + P.acesas)); }
    if (r !== 'limiar' && r !== 'sahrim') for (let i = 0; i < 4; i++) { c.fillStyle = P.css(0.85); c.beginPath(); c.arc(cx - 70 + i * 46, base + 4, 5, Math.PI, 0); c.fill(); }
    c.restore();
  },
  marco(P) {
    const F = FUNDOS, { c, W } = P, base = P.chaoY + 10, cx = W * P.rr(0.5, 0.64), r = P.reg;
    P.foco = cx;
    const v = { moinho_corvos: 'moinho', encruzilhada: 'forca', aldeia_criancas: 'varal', ponte_partida: 'ponte', cratera: 'cratera', monte_juramento: 'monte', fossas: 'fossas', lago_hrimvald: 'lago', bosque_enforcados: 'enforcados' }[P.local]
      || { brumafunda: P.rnd() < 0.5 ? 'moinho' : 'forca', vale_putrido: 'fossas', terra_magra: 'varal', cinzal: 'vulcao', sahrim: 'cabeca', durnhal: 'monte', aelvarin: 'enforcados', planicie_rubra: 'ponte', ermo_branco: 'lago', mares_cinzentas: 'farol', limiar: 'cratera' }[r] || 'menir';
    if (v === 'moinho') return F.LUGAR.moinho(P);
    if (v === 'forca') { F.forcaGrande(P, cx, base, 1.2, P.css(0.74), 4); F.corvos(P, 8, cx, P.H * 0.15, 130, 30, 1, P.css(0.85)); return; }
    if (v === 'ponte') return F.ponte(P, true);
    if (v === 'vulcao') { F.vulcao(P, cx, base - 6, 520, 230, P.cor(0.5)); return; }
    if (v === 'cabeca') { F.cabeca(P, cx, base, 1.5, P.css(0.62)); return; }
    if (v === 'monte') {
      c.fillStyle = P.css(0.56); c.beginPath(); c.moveTo(cx - 90, base + 2); c.lineTo(cx - 70, base - 240); c.lineTo(cx - 54, base - 262); c.lineTo(cx + 50, base - 266); c.lineTo(cx + 72, base - 236); c.lineTo(cx + 96, base + 2); c.fill();
      c.strokeStyle = F.css(F.mul(P.cEsc, 0.7), 0.5); c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 6; i++) { const x = cx - 60 + i * 24; c.moveTo(x, base - 250); c.lineTo(x + P.rr(-4, 4), base); } c.stroke();
      F.brilho(P, cx, base - 272, 70, [255, 120, 50], 0.6); F.fumaca(P, cx, base - 270, 230, F.mix(P.cEsc, [60, 50, 46], 0.5), 0.5, 1.8, P.rr(0.3, 0.8));
      return;
    }
    if (v === 'enforcados') { const g = F.arvoreMorta(P, cx, base, 300, P.css(0.68), { prof: 7, grossura: 0.09 }); F.pendurar(P, g, 5, P.css(0.68)); return; }
    if (v === 'fossas') {
      for (let i = 0; i < 4; i++) { const x = cx + (i - 1.5) * 120 + P.rr(-20, 20), y = base + P.rr(0, 16); c.fillStyle = F.css(F.mix(P.cNev, [230, 230, 210], 0.35), 0.45); c.beginPath(); c.ellipse(x, y, 60, 9, 0, 0, Math.PI * 2); c.fill(); c.fillStyle = F.css(P.cEsc, 0.6); c.beginPath(); c.ellipse(x, y + 1, 40, 4, 0, 0, Math.PI * 2); c.fill(); }
      F.estacas(P, cx - 300, cx + 300, () => base - 6, 34, P.css(0.68), { passo: 9, cabecas: 0.1 });
      F.fumaca(P, cx + P.rr(-200, 200), base - 4, 200, F.mix(P.cNev, [40, 38, 24], 0.5), 0.3, 1.4, 0.6);
      return;
    }
    if (v === 'varal') {
      F.povoado(P, { n: [3, 4], pobre: true });
      c.strokeStyle = P.css(0.72); c.lineWidth = 1.2; c.beginPath(); c.moveTo(cx - 140, base - 34); c.quadraticCurveTo(cx, base - 20, cx + 140, base - 34); c.stroke();
      c.fillStyle = P.css(0.72); c.fillRect(cx - 142, base - 36, 3, 40); c.fillRect(cx + 139, base - 36, 3, 40);
      for (let i = 0; i < 9; i++) { const t = (i + 0.5) / 9, x = cx - 140 + t * 280, y = base - 34 + Math.sin(t * Math.PI) * 13; c.fillStyle = F.css(F.mix(P.cor(0.6), P.cNev, 0.4)); c.fillRect(x - 4, y, 8, P.rr(7, 11)); }
      return;
    }
    if (v === 'cratera') {
      c.fillStyle = F.css(F.mul(P.cEsc, 0.7)); c.beginPath(); c.ellipse(cx, base + 8, 300, 34, 0, 0, Math.PI * 2); c.fill();
      F.brilho(P, cx, base + 8, 220, [180, 40, 40], 0.22);
      c.strokeStyle = P.css(0.62); c.lineWidth = 4; c.beginPath(); c.ellipse(cx, base + 6, 302, 36, 0, Math.PI, 0); c.stroke();
      return;
    }
    if (v === 'lago') {
      c.fillStyle = F.css(F.mix(P.cH, [220, 235, 240], 0.3), 0.35); c.beginPath(); c.ellipse(cx, base + 10, 360, 26, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = F.css(P.cEsc, 0.35); c.lineWidth = 1; c.beginPath(); for (let i = 0; i < 12; i++) { const x = cx + P.rr(-300, 300); c.moveTo(x, base + P.rr(-6, 14)); c.lineTo(x + P.rr(-50, 50), base + P.rr(-6, 20)); } c.stroke();
      c.fillStyle = F.css(F.mix(P.cH, [255, 255, 255], 0.3), 0.08); for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(cx + P.rr(-280, 280), base + P.rr(0, 16), 4, 5.5, 0, 0, Math.PI * 2); c.fill(); }
      F.torre(P, cx + P.rr(-200, 200), base - 4, 26, 110, P.css(0.6), { topo: 'quebrada' });
      return;
    }
    if (v === 'farol') {
      c.fillStyle = P.css(0.6); c.beginPath(); c.moveTo(cx - 160, base + 6); c.quadraticCurveTo(cx - 90, base - 60, cx - 10, base - 66); c.quadraticCurveTo(cx + 80, base - 70, cx + 160, base + 6); c.fill();
      F.farol(P, cx, base - 64, 1.2, P.css(0.62));
      return;
    }
    c.fillStyle = P.css(0.66);
    for (let i = 0; i < 3; i++) { const x = cx + (i - 1) * 70, h = P.rr(90, 150); c.beginPath(); c.moveTo(x - 16, base + 2); c.lineTo(x - 12, base - h); c.lineTo(x + 6, base - h - 10); c.lineTo(x + 15, base + 2); c.fill(); }
  },
  masmorra(P) {
    const F = FUNDOS, r = P.reg, v = { brumafunda: 'cripta', vale_putrido: 'cripta', durnhal: 'mina', ermo_branco: 'gelo', mares_cinzentas: 'gruta', sahrim: 'portal', aelvarin: 'raiz', cinzal: 'brasa', limiar: 'osso', planicie_rubra: 'tumulo', terra_magra: 'salao' }[r];
    if (v === 'cripta') return F.cripta(P);
    if (v === 'portal') return F.temploDuna(P);
    if (v === 'osso') return F.cidadeOsso(P);
    if (v === 'salao') {
      const { c, W } = P, base = P.chaoY + 10, cx = W * P.rr(0.5, 0.62), cor = P.css(0.66);
      P.foco = cx;
      c.fillStyle = cor; c.fillRect(cx - 220, base - 70, 440, 72);
      c.beginPath(); c.moveTo(cx - 236, base - 68); c.lineTo(cx - 180, base - 130); c.lineTo(cx + 180, base - 130); c.lineTo(cx + 236, base - 68); c.fill();
      for (let i = 0; i < 9; i++) F.janela(P, cx - 190 + i * 46, base - 48, 8, 16, 1.2);
      F.brilho(P, cx, base - 40, 200, [255, 170, 90], 0.12 + 0.2 * P.acesas);
      for (let i = 0; i < 3; i++) F.fumaca(P, cx + P.rr(-160, 160), base - 128, 120, F.mix(P.cNev, P.cEsc, 0.3), 0.22, 0.9, 0.5);
      return;
    }
    return F.caverna(P, { v });
  },
  /* boca de caverna num rochedo (ou gelo, gruta, mina, raízes, túmulo) */
  caverna(P, o) {
    const F = FUNDOS, { c, W } = P, base = P.chaoY + 12, cx = W * P.rr(0.52, 0.64), v = o.v || '';
    P.foco = cx;
    const rocha = v === 'gelo' ? F.mix(P.cor(0.55), [190, 210, 225], 0.25) : P.cor(0.6), N = P.N, off = P.rnd() * 20;
    const larg = P.rr(520, 640), alt = P.rr(200, 250), alto = P.lado();
    /* rochedo assimétrico: um lado em penhasco, cristas quebradas por ruído */
    /* rampa longa até o topo e depois um paredão quase vertical (a boca fica embaixo do paredão) */
    const perfilRocha = t => { const s = alto > 0 ? t : 1 - t; const env = (s < 0.7 ? Math.pow(s / 0.7, 0.9) : Math.pow(Math.max(0, (1 - s) / 0.3), 0.22)) * Math.min(1, t * 12, (1 - t) * 12); let r = 0, a = 1, f = 3; for (let k = 0; k < 4; k++) { r += a * (1 - Math.abs(N.r(t * f + off, k * 5) * 2 - 1)); a *= 0.5; f *= 2.2; } return env * (0.7 + r * 0.35); };
    const rochaPath = new Path2D();
    rochaPath.moveTo(cx - larg / 2, base + 2);
    for (let i = 0; i <= 48; i++) { const t = i / 48; rochaPath.lineTo(cx - larg / 2 + t * larg, base - perfilRocha(t) * alt); }
    rochaPath.lineTo(cx + larg / 2, base + 2); rochaPath.closePath();
    const gr = c.createLinearGradient(0, base - alt, 0, base);
    gr.addColorStop(0, F.css(rocha)); gr.addColorStop(1, F.css(F.mix(rocha, P.cNev, 0.25)));
    c.fillStyle = gr; c.fill(rochaPath);
    c.save(); c.clip(rochaPath);
    const lado = P.astro.x > cx ? 1 : -1, luzR = F.mix(rocha, F.mix(P.astro.cor, P.cH, 0.5), 0.35);
    c.strokeStyle = F.css(luzR, 0.35); c.lineWidth = 2;
    c.beginPath(); for (let i = 0; i < 22; i++) { const x = cx + P.rr(-0.45, 0.45) * larg, y = base - P.rr(10, alt); c.moveTo(x, y); c.lineTo(x + lado * P.rr(10, 40), y + P.rr(20, 60)); } c.stroke();
    c.fillStyle = F.css(F.mul(rocha, 0.6), 0.5);
    for (let i = 0; i < 6; i++) { const x = cx + P.rr(-0.4, 0.4) * larg; c.beginPath(); c.moveTo(x, base - alt); c.lineTo(x + P.rr(10, 30), base); c.lineTo(x - P.rr(0, 20), base); c.fill(); }
    c.restore();
    const bx = cx + alto * larg * P.rr(0.2, 0.26), bw = P.rr(64, 86), bh = P.rr(84, 110);
    if (v === 'mina') { c.fillStyle = F.css(F.mul(P.cEsc, 0.8)); c.fillRect(bx - bw / 2 - 8, base - bh - 8, bw + 16, 9); c.fillRect(bx - bw / 2 - 8, base - bh - 4, 8, bh + 6); c.fillRect(bx + bw / 2, base - bh - 4, 8, bh + 6); }
    const boca = new Path2D();
    boca.moveTo(bx - bw / 2, base + 2); boca.quadraticCurveTo(bx - bw * 0.6, base - bh * 0.9, bx, base - bh); boca.quadraticCurveTo(bx + bw * 0.6, base - bh * 0.9, bx + bw / 2, base + 2); boca.closePath();
    const g = c.createLinearGradient(0, base - bh, 0, base);
    const fundoBoca = v === 'gelo' ? [40, 70, 90] : v === 'brasa' ? [90, 30, 10] : [10, 8, 8];
    g.addColorStop(0, F.css(F.mul(P.cEsc, 0.25))); g.addColorStop(1, F.css(fundoBoca));
    c.fillStyle = g; c.fill(boca);
    if (v === 'brasa') F.brilho(P, bx, base - 20, 90, [255, 100, 30], 0.45);
    if (v === 'gelo') { c.strokeStyle = F.css([220, 235, 245], 0.5); c.lineWidth = 1.5; c.beginPath(); for (let i = 0; i < 9; i++) { const x = bx - bw * 0.45 + (i * bw * 0.9) / 8; c.moveTo(x, base - bh * 0.92 + Math.abs(i - 4) * 6); c.lineTo(x + 1, base - bh * 0.92 + Math.abs(i - 4) * 6 + P.rr(8, 22)); } c.stroke(); }
    if (v === 'raiz') { c.strokeStyle = P.css(0.7); c.lineCap = 'round'; for (let i = 0; i < 6; i++) { c.lineWidth = P.rr(5, 12); c.beginPath(); c.moveTo(bx + P.rr(-bw, bw), base - alt * P.rr(0.6, 1)); c.quadraticCurveTo(bx + P.rr(-bw, bw) * 1.5, base - bh * 0.5, bx + P.rr(-1.6, 1.6) * bw, base + 4); c.stroke(); } }
    if (v === 'gruta') F.agua(P, base - 4, base + 30, { ondas: 10, forca: 0.6 });
    if (v === 'tumulo') F.espadas(P, () => base - 4, cx - larg / 2, cx + larg / 2, 26, 1, 0.62, 0.72);
    if (v !== 'gelo' && v !== 'gruta' && P.acesas > 0) for (const s of [-1, 1]) { const tx = bx + s * (bw / 2 + 12); c.fillStyle = F.css(F.mul(P.cEsc, 0.6)); c.fillRect(tx - 1.5, base - 52, 3, 54); F.brilho(P, tx, base - 56, 34, [255, 150, 60], 0.5 * P.acesas); c.fillStyle = 'rgba(255,200,120,0.9)'; c.fillRect(tx - 2, base - 60, 4, 6); }
    c.fillStyle = F.css(F.mix(rocha, P.cEsc, 0.4));
    for (let i = 0; i < 10; i++) { const x = cx + P.rr(-0.5, 0.5) * larg, r = P.rr(6, 18); c.beginPath(); c.ellipse(x, base + 4, r, r * 0.55, 0, Math.PI, 0); c.fill(); }
  },
  /* capela afundada no barro, com a porta da cripta */
  cripta(P) {
    const F = FUNDOS, { c, W } = P, base = P.chaoY + 10, cx = W * P.rr(0.52, 0.64), cor = P.css(0.64);
    P.foco = cx;
    c.save(); c.translate(cx, base); c.rotate(P.rr(-0.1, 0.1));
    c.fillStyle = cor; c.fillRect(-110, -80, 220, 84);
    c.beginPath(); c.moveTo(-122, -78); c.lineTo(0, -150); c.lineTo(122, -78); c.fill();
    c.fillRect(-20, -186, 40, 40); c.beginPath(); c.moveTo(-26, -184); c.lineTo(0, -230); c.lineTo(26, -184); c.fill();
    c.fillRect(-1.5, -252, 3, 24); c.fillRect(-9, -244, 18, 3);
    c.fillStyle = F.css(F.mul(P.cEsc, 0.3)); c.beginPath(); c.moveTo(-20, 4); c.lineTo(-20, -40); c.quadraticCurveTo(0, -66, 20, -40); c.lineTo(20, 4); c.fill();
    c.restore();
    F.brilho(P, cx, base - 20, 40, [200, 230, 190], 0.12 + 0.15 * P.acesas);
    F.tumulos(P, () => base + 4, cx - 280, cx + 280, 20, 0.75);
    F.corvos(P, 6, cx, P.H * 0.16, 100, 26, 1, P.css(0.85));
  },
  cemiterio(P) {
    const F = FUNDOS, { c, W } = P, base = P.chaoY + 12, cx = W * P.rr(0.46, 0.6), cor = P.css(0.72), e = P.estilo;
    P.foco = cx;
    const mx = cx + P.rr(120, 200) * P.lado();
    c.fillStyle = P.css(0.6);
    if (e === 'vidro' || e === 'brasa') { c.fillRect(mx - 40, base - 70, 80, 72); c.beginPath(); c.moveTo(mx - 40, base - 70); c.arc(mx, base - 70, 40, Math.PI, 0); c.fill(); }
    else { c.fillRect(mx - 34, base - 64, 68, 66); c.beginPath(); c.moveTo(mx - 42, base - 62); c.lineTo(mx, base - 112); c.lineTo(mx + 42, base - 62); c.fill(); c.fillRect(mx - 1.5, base - 132, 3, 22); c.fillRect(mx - 8, base - 124, 16, 3); }
    c.fillStyle = F.css(F.mul(P.cEsc, 0.4)); c.fillRect(mx - 10, base - 34, 20, 36);
    for (let fila = 0; fila < 3; fila++) F.tumulos(P, () => base - 4 + fila * 8, cx - 330 + fila * 20, cx + 330 - fila * 20, 18, 0.9 + fila * 0.25);
    c.fillStyle = cor; c.fillRect(cx - 360, base + 24, 720, 2);
    for (let x = cx - 360; x < cx + 360; x += 10) { c.fillRect(x, base + 4, 2, 22); c.beginPath(); c.moveTo(x - 2, base + 5); c.lineTo(x + 1, base - 1); c.lineTo(x + 4, base + 5); c.fill(); }
    const g = F.arvoreMorta(P, cx - P.rr(220, 300) * Math.sign(mx - cx), base + 4, P.rr(200, 260), P.css(0.68), {});
    if (P.rnd() < 0.4) F.pendurar(P, g, 1, P.css(0.68));
    F.corvos(P, 9, cx, P.H * 0.16, 160, 30, 1, P.css(0.85));
  },
  batalha(P) {
    const F = FUNDOS, { W } = P, base = P.chaoY + 10, cx = W * 0.5, pano = F.css(F.mix(P.cor(0.7), [110, 35, 27], 0.32));
    P.foco = W * P.rr(0.4, 0.6);
    F.espadas(P, () => base, 0, W, 130, 1.1, 0.6, 0.78);
    for (let i = 0; i < 6; i++) F.estandarte(P, P.rr(0.05, 0.95) * W, base + P.rr(0, 8), P.rr(0.6, 1), P.css(0.7), pano);
    /* lanças quebradas e escudos caídos */
    const c = P.c; c.strokeStyle = P.css(0.72); c.lineWidth = 2; c.lineCap = 'round';
    c.beginPath(); for (let i = 0; i < 16; i++) { const x = P.rnd() * W, a = P.rr(-1.1, 1.1), l = P.rr(30, 80); c.moveTo(x, base + 4); c.lineTo(x + Math.sin(a) * l, base + 4 - Math.cos(a) * l); } c.stroke();
    c.fillStyle = P.css(0.74); for (let i = 0; i < 8; i++) { c.beginPath(); c.ellipse(P.rnd() * W, base + P.rr(0, 6), P.rr(7, 11), P.rr(3, 9), P.rr(-0.6, 0.6), 0, Math.PI * 2); c.fill(); }
    for (let i = 0; i < 4; i++) { const x = P.rr(0.05, 0.95) * W; F.brilho(P, x, base - 6, 26, [255, 110, 40], 0.35); F.fumaca(P, x, base - 6, P.rr(160, 260), F.mix(P.cNev, P.cEsc, 0.5), 0.35, 1.5, P.rr(0.4, 1)); }
    F.abutres(P, 7, cx, P.H * 0.16, 260, 1.1, P.css(0.85));
    return () => { const c = P.c; c.fillStyle = P.css(0.86); for (let i = 0; i < 9; i++) { const x = P.rnd() * W, y = P.solo.em(x) + P.rr(6, 30); c.beginPath(); c.ellipse(x, y, P.rr(14, 30), P.rr(3, 6), P.rr(-0.2, 0.2), Math.PI, 0); c.fill(); } };
  },
  torreSo(P) {
    const F = FUNDOS, { c, W } = P, base = P.chaoY + 8, cx = W * P.rr(0.52, 0.66), e = P.estilo;
    P.foco = cx;
    c.fillStyle = P.css(0.58); c.beginPath(); c.moveTo(cx - 220, base + 2); c.quadraticCurveTo(cx - 80, base - 50, cx, base - 52); c.quadraticCurveTo(cx + 90, base - 50, cx + 240, base + 2); c.fill();
    if (e === 'osso') { F.torreOssos(P, cx, base - 40, P.H * 0.1, 90); return; }
    if (e === 'vidro') { F.cristais(P, cx, base - 40, 4, 5); return; }
    const ruina = P.sub === 'ruina' || P.local === 'torre_norte' || P.rnd() < 0.45;
    F.torre(P, cx, base - 46, 56, P.rr(200, 240), P.css(0.66), { topo: ruina ? 'quebrada' : e === 'ferro' ? 'espinho' : 'ameia', neve: e === 'neve' });
    F.torre(P, cx + 40, base - 46, 30, P.rr(90, 120), P.css(0.66), { topo: ruina ? 'quebrada' : 'cone', neve: e === 'neve' });
    if (e === 'ferro') F.gaiola(P, cx - 110, base - 30, 0.7, P.css(0.68));
    F.corvos(P, 10, cx, P.H * 0.14, 120, 40, 1, P.css(0.85));
  },
  ponte(P, marco) {
    const F = FUNDOS, { c, W } = P, base = P.chaoY + 6, cor = P.css(0.66), quebrada = marco || P.local === 'ponte_partida' || P.reg === 'planicie_rubra' || P.rnd() < 0.3;
    P.foco = W / 2;
    const corRio = P.reg === 'planicie_rubra' ? [150, 34, 26] : P.reg === 'vale_putrido' ? [80, 120, 60] : P.reg === 'ermo_branco' ? [190, 205, 215] : F.rgb(P.R.mar || '#1a2329');
    F.corvos(P, 6, W * 0.5, P.H * 0.15, 160, 30, 1, P.css(0.85));
    return () => {
      /* o rio corta o meio-plano; a ponte fica dentro dele */
      const y0 = base - 4, y1 = base + 74;
      const g = c.createLinearGradient(0, y0, 0, y1);
      g.addColorStop(0, F.css(F.mix(P.cH, corRio, 0.5))); g.addColorStop(1, F.css(F.mix(F.mul(corRio, 0.35 + 0.4 * P.luz), P.cEsc, 0.5)));
      c.fillStyle = g; c.beginPath(); c.moveTo(0, y0 + 6); c.quadraticCurveTo(W * 0.5, y0 - 6, W, y0 + 4); c.lineTo(W, y1); c.quadraticCurveTo(W * 0.5, y1 + 10, 0, y1); c.fill();
      c.strokeStyle = F.css(F.mix(P.cH, [255, 255, 255], 0.2), 0.12); c.lineWidth = 1;
      c.beginPath(); for (let i = 0; i < 22; i++) { const x = P.rnd() * W, y = y0 + 8 + P.rnd() * (y1 - y0 - 12), l = P.rr(20, 70); c.moveTo(x, y); c.lineTo(x + l, y); } c.stroke();
      const rn = P.reino, est = rn && rn.estilo;
      /* Céu de Jade: uma só ponte em arco alto, o arco fechando o círculo no reflexo */
      if (est === 'chines' && !marco) {
        const px = W * P.rr(0.46, 0.56); P.foco = px;
        F.ponteArco(P, px, base + 8, 300, 120, cor);
        F.lanternas(P, px - 210, px - 60, base - 70, 4, 1); F.lanternas(P, px + 60, px + 210, base - 70, 4, 1);
        for (const s of [-1, 1]) F.portalTraves(P, px + s * 250, base + 10, 0.7, cor);
        return;
      }
      /* Vida: a escadaria sagrada desce ao rio na margem de lá */
      if (est === 'indiano') { const ex = W * (P.rRei() < 0.5 ? 0.12 : 0.6); F.escadariaRio(P, ex, ex + W * 0.28, y0 + 10, P.css(0.62)); F.temploMontanha(P, ex + W * 0.14, y0 - 32, 60, 120, P.css(0.58)); }
      const x0 = W * 0.04, x1 = W * 0.96, topo = base - 110, n = 4, vao = (x1 - x0) / n, meio = 1 + Math.floor(P.rnd() * 2);
      c.fillStyle = cor;
      for (let i = 0; i < n; i++) {
        if (quebrada && i === meio) continue;
        const a = x0 + i * vao;
        c.beginPath(); c.moveTo(a, topo); c.lineTo(a + vao, topo); c.lineTo(a + vao, y1 - 10);
        c.lineTo(a + vao - 18, y1 - 10); c.lineTo(a + vao - 18, base + 6); c.arc(a + vao / 2, base + 6, vao / 2 - 18, 0, Math.PI, true); c.lineTo(a + 18, y1 - 10); c.lineTo(a, y1 - 10); c.fill();
        c.fillRect(a, topo - 14, vao, 5);
        for (let x = a + 4; x < a + vao - 4; x += 16) c.fillRect(x, topo - 14, 4, 14);
      }
      if (quebrada) {
        const a = x0 + meio * vao;
        c.beginPath(); c.moveTo(a, topo - 14); c.lineTo(a + 26, topo + 6); c.lineTo(a + 10, topo + 44); c.lineTo(a, topo + 60); c.fill();
        c.beginPath(); c.moveTo(a + vao, topo - 14); c.lineTo(a + vao - 34, topo + 2); c.lineTo(a + vao - 14, topo + 50); c.lineTo(a + vao, topo + 64); c.fill();
        c.fillRect(a - 34, topo - 30, 24, 3); c.fillRect(a - 32, topo - 30, 2.5, 16); c.fillRect(a - 14, topo - 30, 2.5, 16);
        F.pessoa(P, a - 44, topo - 14, 0.36, cor, 'capa');
        c.fillStyle = F.css(F.mul(P.cEsc, 0.8)); for (let i = 0; i < 5; i++) { c.beginPath(); c.ellipse(a + vao / 2 + P.rr(-60, 60), y1 - P.rr(14, 30), P.rr(8, 18), P.rr(3, 6), 0, Math.PI, 0); c.fill(); }
      }
      /* Ferro: as águias guardam as cabeceiras; Memória: esfinges */
      if (est === 'romano') for (const xx of [x0 + vao * 0.3, x1 - vao * 0.3]) F.estandarteAguia(P, xx, topo - 14, 0.75, cor, F.css(F.mix(P.cor(0.7), [110, 35, 27], 0.4)));
      else if (est === 'egipcio' && !rn.caos) { F.esfinge(P, x0 + vao * 0.4, topo - 13, 0.7, cor, 1); F.esfinge(P, x1 - vao * 0.4, topo - 13, 0.7, cor, -1); }
      else if (est === 'egipcio') F.cabecaFera(P, x0 + vao * 0.5, topo - 13, 0.55, cor);
    };
  },
  poco(P) {
    const F = FUNDOS, { c, W } = P, base = P.chaoY + 22, cx = W * P.rr(0.52, 0.64), cor = P.css(0.78);
    P.foco = cx;
    if (P.reg === 'sahrim') for (let i = 0; i < 3; i++) F.palmeira(P, cx + P.rr(-200, 200), base - 4, P.rr(110, 160), P.css(0.68));
    else F.arvoreMorta(P, cx - P.rr(190, 260), base - 2, P.rr(220, 280), P.css(0.68), {});
    c.save(); c.translate(cx, base); c.scale(1.55, 1.55); c.translate(-cx, -base);
    c.fillStyle = cor;
    c.beginPath(); c.ellipse(cx, base - 34, 46, 10, 0, 0, Math.PI * 2); c.fill();
    c.fillRect(cx - 46, base - 34, 92, 36);
    c.fillRect(cx - 40, base - 120, 5, 88); c.fillRect(cx + 35, base - 120, 5, 88);
    c.beginPath(); c.moveTo(cx - 56, base - 112); c.lineTo(cx, base - 148); c.lineTo(cx + 56, base - 112); c.lineTo(cx + 48, base - 108); c.lineTo(cx, base - 136); c.lineTo(cx - 48, base - 108); c.fill();
    c.fillRect(cx - 38, base - 104, 76, 3);
    c.strokeStyle = cor; c.lineWidth = 1; c.beginPath(); c.moveTo(cx + 6, base - 103); c.lineTo(cx + 6, base - 66); c.stroke();
    c.fillRect(cx, base - 66, 12, 10);
    c.strokeStyle = F.css(F.mix(P.solo ? P.solo.topo : P.cNev, P.cNev, 0.4), 0.2); c.lineWidth = 1.2; c.beginPath(); c.ellipse(cx, base - 34, 46, 10, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
    FUNDOS.ave(P, cx - 10, base - 152, 1.4, 0.15, cor);
    c.restore();
    F.corvos(P, 4, cx, P.H * 0.14, 100, 30, 1, P.css(0.85));
  },
  palmeira(P, x, y, h, cor) {
    const c = P.c, inc = P.rr(-0.25, 0.25) * h, tx = x + inc, ty = y - h;
    c.strokeStyle = cor; c.lineCap = 'round'; c.lineWidth = Math.max(2, h * 0.04);
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + inc * 0.2, y - h * 0.6, tx, ty); c.stroke();
    c.lineWidth = Math.max(1.5, h * 0.022);
    for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * 0.42, l = h * P.rr(0.32, 0.46); c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + Math.cos(a) * l * 0.6, ty + Math.sin(a) * l * 0.6 - 6, tx + Math.cos(a) * l, ty + Math.sin(a) * l + l * 0.35); c.stroke(); }
  },

  /* ---------- Regiões ---------- */
  PAIS: {
    /* Brumafunda: pântano de névoa baixa, cemitérios transbordando, corvos e chuva morna */
    brumafunda: {
      chao: { tufo: 'junco', agua: 1 },
      fundo(P) {
        const F = FUNDOS, W = P.W, k = P.costa ? 0.5 : 1;
        const L1 = F.camada(P, { forma: 'colina', y: P.costa ? P.hz + 1 : P.hz - 4, amp: 50 * k, freq: 2.2, d: 0.16 });
        F.sobre(P, L1, P.costa ? 7 : 14, 0, W, (x, y) => F.arvoreMorta(P, x, y + 3, P.rr(16, 30) * (P.costa ? 0.7 : 1), L1.corEm(y), { prof: 4 }));
        F.neblina(P, L1.y - 6, 70, 0.85);
        if (P.costa) return;
        F.plano(P, 'meio');
        const L2 = F.camada(P, { forma: 'colina', y: P.hz + 24, amp: 22, freq: 4.5, d: 0.4 });
        if (!P.vazio) { const cx = P.rr(0.06, 0.62) * W; F.tumulos(P, L2, cx, cx + W * P.rr(0.18, 0.3), 18, 0.42); }
        F.sobre(P, L2, 3, 0, W, (x, y) => F.arvoreMorta(P, x, y + 3, P.rr(46, 78), L2.corEm(y), {}));
        F.juncos(P, 0, W, x => L2.em(x) + 8, 12, L2.css, 120);
        F.neblina(P, P.hz + 30, 90, 1);
      },
      beira(P) {
        const F = FUNDOS;
        for (const k of [0.03, 0.08, 0.13, 0.2, 0.26]) { const m = F.margem(P, k, P.lado(), P.rr(0.02, 0.2)), cor = P.css(0.6 + k); if (P.rnd() < 0.6) F.cruz(P, m.x, m.y, m.s * 1.7, cor, P.rr(-0.4, 0.4)); else F.lapide(P, m.x, m.y, m.s * 1.5, cor, P.rr(-0.25, 0.25)); }
        if (P.rnd() < 0.55) { const m = F.margem(P, 0.06, P.lado(), 0.35); F.forca(P, m.x, m.y, m.s * 1.9, P.css(0.62)); }
      },
      frente(P, lado) {
        const F = FUNDOS, x = F.borda(P, lado);
        const g = F.arvoreMorta(P, x, P.H * 0.98, P.rr(300, 380), P.css(1), { prof: 7, grossura: 0.075, inclina: -lado * P.rr(0.05, 0.2) });
        if (P.rnd() < 0.5) F.pendurar(P, g, 1, P.css(1));
      },
      ar(P) {
        const F = FUNDOS;
        F.corvos(P, 6 + Math.floor(P.rnd() * 9), P.W * P.rr(0.25, 0.75), P.H * P.rr(0.12, 0.26), 170, 40, 1.1, P.css(0.9));
        F.neblina(P, P.H * 0.66, 90, 0.42);
      }
    },

    /* Vale Pútrido: rio verde, valas de cal, estacas do Império e fogueiras de corpos */
    vale_putrido: {
      chao: { tufo: 'grama' },
      fundo(P) {
        const F = FUNDOS, W = P.W, k = P.costa ? 0.5 : 1, vc = P.rr(0.38, 0.62);
        const L1 = F.camada(P, { forma: 'serra', y: P.costa ? P.hz + 1 : P.hz - 10, amp: 84 * k, freq: 1.6, d: 0.14, pot: 1.2 });
        for (let i = 0; i < (P.vazio ? 1 : 3); i++) { const x = W * P.rr(0.08, 0.92), y = L1.em(x) + 4; F.brilho(P, x, y, 28, [230, 110, 40], 0.35); F.fumaca(P, x, y, P.rr(150, 230), F.mix(P.cNev, [40, 38, 24], 0.5), 0.34, 1.3, P.rr(0.3, 1)); }
        F.neblina(P, L1.y, 60, 0.75, F.mix(P.cNev, [130, 140, 60], 0.25));
        if (P.costa) return;
        F.plano(P, 'meio');
        const L2 = F.camada(P, { forma: 'colina', y: P.hz + 28, amp: 120, freq: 3, d: 0.36, env: u => Math.pow(Math.abs(u - vc) / 0.5, 1.7) * 2.6 });
        F.rio(P, vc * W, L2.em(vc * W) + 2, P.chaoY + 24, [80, 120, 60]);
        const lado = P.lado();
        if (!P.vazio) {
          const xa = vc * W + lado * W * 0.1, xb = vc * W + lado * W * 0.48;
          F.estacas(P, Math.min(xa, xb), Math.max(xa, xb), x => L2.em(x), 10, L2.corEm(L2.topo + 20), { passo: 5, cabecas: 0.08 });
          for (let i = 0; i < 3; i++) { const x = vc * W - lado * W * P.rr(0.12, 0.4), y = L2.em(x) + 6; const c = P.c; c.fillStyle = F.css(F.mix(P.cNev, [232, 232, 214], 0.35), 0.5); c.beginPath(); c.ellipse(x, y, P.rr(20, 40), 4, -lado * 0.15, 0, Math.PI * 2); c.fill(); }
        }
        F.neblina(P, P.hz + 36, 80, 0.85, F.mix(P.cNev, [120, 130, 60], 0.3));
      },
      beira(P) {
        const F = FUNDOS, c = P.c;
        for (const k of [0.04, 0.1, 0.18]) { const m = F.margem(P, k, P.lado(), 0.1); F.estacas(P, m.x - 30 * m.s, m.x + 30 * m.s, () => m.y, 40 * m.s, P.css(0.62 + k), { passo: 8 * m.s + 2, cabecas: 0.25 }); }
        const m = F.margem(P, 0.14, P.lado(), 0.05), s = m.s * 1.6, cor = P.css(0.72);
        c.fillStyle = cor; c.fillRect(m.x - 22 * s, m.y - 18 * s, 44 * s, 12 * s);
        c.strokeStyle = cor; c.lineWidth = 2 * s; c.beginPath(); c.arc(m.x - 12 * s, m.y - 5 * s, 6 * s, 0, Math.PI * 2); c.stroke();
        c.lineWidth = 1.8 * s; c.beginPath(); for (let i = 0; i < 6; i++) { const x = m.x + P.rr(-18, 18) * s; c.moveTo(x, m.y - 18 * s); c.lineTo(x + P.rr(-6, 6) * s, m.y - P.rr(26, 34) * s); } c.stroke();
      },
      frente(P, lado) { const F = FUNDOS, x = F.borda(P, lado) - lado * 20; F.estacas(P, x - 60, x + 70, () => P.H * 0.96, 230, P.css(1), { passo: 22, cabecas: 0.3 }); },
      ar(P) {
        const F = FUNDOS;
        F.corvos(P, 4, P.W * P.rr(0.3, 0.7), P.H * 0.2, 120, 30, 1, P.css(0.9));
        F.neblina(P, P.H * 0.64, 80, 0.3, F.mix(P.cNev, [120, 130, 60], 0.3));
      }
    },

    /* Terra Magra: trigo cinzento que não amadurece, espantalhos de gente, céu amarelo e baixo */
    terra_magra: {
      chao: { tufo: 'trigo' },
      fundo(P) {
        const F = FUNDOS, W = P.W, k = P.costa ? 0.5 : 1;
        const L1 = F.camada(P, { forma: 'plano', y: P.costa ? P.hz + 1 : P.hz, amp: 16 * k, freq: 2, d: 0.18 });
        if (!P.vazio) { const x = W * (P.rnd() < 0.5 ? P.rr(0.08, 0.3) : P.rr(0.7, 0.92)); F.torreMenagem(P, x, L1.em(x) + 3, 70 * k, 46 * k, L1.corEm(L1.topo), false); }
        F.sobre(P, L1, 6, 0, W, (x, y) => F.arvoreMorta(P, x, y + 2, P.rr(14, 26), L1.corEm(y), { prof: 4 }));
        if (!P.vazio && P.rnd() < 0.6) { const x = W * P.rr(0.1, 0.9); F.moinho(P, x, L1.em(x) + 2, 0.3, L1.corEm(L1.topo)); }
        F.neblina(P, L1.y - 2, 40, 0.6);
        if (P.costa) return;
        F.plano(P, 'meio');
        const L2 = F.camada(P, { forma: 'plano', y: P.hz + 20, amp: 9, freq: 3, d: 0.42 });
        F.trigo(P, 0, W, x => L2.em(x) + 3, 10, L2.css, 1100);
        if (!P.vazio) { const n = 2 + Math.floor(P.rnd() * 3); for (let i = 0; i < n; i++) { const x = W * P.rr(0.06, 0.94); F.espantalho(P, x, L2.em(x) + 8, P.rr(0.3, 0.48), L2.css); F.corvos(P, 2, x, L2.em(x) - 50, 20, 8, 0.6, L2.css); } }
        F.neblina(P, P.hz + 26, 46, 0.45);
      },
      beira(P) {
        const F = FUNDOS, c = P.c;
        const m = F.margem(P, P.rr(0.1, 0.2), P.lado(), 0.2);
        F.espantalho(P, m.x, m.y, m.s * 1.3, P.css(0.75));
        const d = F.margem(P, P.rr(0.06, 0.14), 0, 0), s = d.s * 1.3, cor = P.css(0.8);
        c.strokeStyle = cor; c.fillStyle = cor; c.lineWidth = 1.6 * s; c.lineCap = 'round';
        const x = d.x + P.rr(-0.1, 0.1) * P.via.pt(0.1).w, y = d.y;
        c.beginPath(); c.ellipse(x, y - 13 * s, 9 * s, 3.2 * s, 0, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.moveTo(x - 7 * s, y - 12 * s); c.lineTo(x - 8 * s, y); c.moveTo(x - 4 * s, y - 12 * s); c.lineTo(x - 3 * s, y); c.moveTo(x + 6 * s, y - 12 * s); c.lineTo(x + 7 * s, y); c.moveTo(x + 4 * s, y - 12 * s); c.lineTo(x + 3 * s, y); c.moveTo(x + 8 * s, y - 15 * s); c.lineTo(x + 13 * s, y - 19 * s); c.moveTo(x - 9 * s, y - 14 * s); c.lineTo(x - 13 * s, y - 10 * s); c.stroke();
        c.beginPath(); c.ellipse(x + 14 * s, y - 20 * s, 3.4 * s, 2.4 * s, 0.3, 0, Math.PI * 2); c.fill();
      },
      frente(P, lado) {
        const F = FUNDOS, x = F.borda(P, lado);
        F.trigo(P, x - 120, x + 120, () => P.H * 0.98, 120, P.css(1), 70);
        if (P.rnd() < 0.5) F.espantalho(P, x + lado * -30, P.H * 0.96, P.rr(1.9, 2.3), P.css(1));
      },
      ar(P) {
        const F = FUNDOS;
        F.corvos(P, 5, P.W * P.rr(0.3, 0.7), P.H * 0.18, 160, 30, 1, P.css(0.9));
      }
    },

    /* Cinzal: cinza caindo como neve morna, dunas negras, vulcões e vidro derretido */
    cinzal: {
      chao: { tufo: 'cinza' },
      ceu(P) {
        const F = FUNDOS, c = P.c, g = c.createLinearGradient(0, P.hz - 130, 0, P.hz + 10);
        g.addColorStop(0, 'rgba(200,70,20,0)'); g.addColorStop(1, `rgba(220,90,30,${(0.25 + 0.25 * (1 - P.luz)).toFixed(3)})`);
        c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(0, P.hz - 130, P.W, 140); c.globalCompositeOperation = 'source-over';
        void F;
      },
      fundo(P) {
        const F = FUNDOS, W = P.W, k = P.costa ? 0.55 : 1;
        const nv = P.vazio ? 1 : 1 + Math.floor(P.rnd() * 2);
        for (let i = 0; i < nv; i++) { const x = W * (i ? P.rr(0.6, 0.9) : P.rr(0.12, 0.5)); F.vulcao(P, x, P.hz - 2, P.rr(300, 440) * k, P.rr(130, 190) * k, F.mix(P.cor(0.2), [12, 8, 7], 0.45)); }
        const negro = d => F.mix(P.cor(d), [8, 5, 4], 0.45);
        const L1 = F.camada(P, { forma: 'duna', y: P.costa ? P.hz + 1 : P.hz + 2, amp: 40 * k, freq: 2.4, d: 0.22, rgb: negro(0.22), nevoa: 0.25 });
        if (!P.vazio && !P.costa) for (let i = 0; i < 6; i++) { const x = W * P.rr(0.05, 0.95), y = L1.em(x) + 3, h = P.rr(20, 60); F.torre(P, x, y, P.rr(8, 18), h, L1.css, { topo: 'quebrada', janelas: false }); F.brilho(P, x, y - h * 0.5, 24, [255, 100, 30], 0.3); }
        F.neblina(P, L1.y - 4, 50, 0.5, F.mix(P.cNev, [200, 80, 30], 0.2));
        if (P.costa) return;
        F.plano(P, 'meio');
        const L2 = F.camada(P, { forma: 'duna', y: P.hz + 24, amp: 28, freq: 3.5, d: 0.5, rgb: negro(0.5), nevoa: 0.2 });
        for (let i = 0; i < 4; i++) { const x = W * P.rr(0.05, 0.95); F.cristais(P, x, L2.em(x) + 4, 0.5, 3); }
        F.neblina(P, P.hz + 30, 60, 0.5, F.mix(P.cNev, [200, 80, 30], 0.2));
      },
      beira(P) {
        const F = FUNDOS;
        for (const k of [0.05, 0.12]) { const m = F.margem(P, k, P.lado(), 0.15); F.queimado(P, m.x, m.y, m.s * 1.5); }
        for (const k of [0.08, 0.18, 0.26]) { const m = F.margem(P, k, P.lado(), 0.25); F.cristais(P, m.x, m.y, m.s * 1.4, 3); }
      },
      frente(P, lado) {
        const F = FUNDOS, x = F.borda(P, lado);
        if (P.rnd() < 0.55) F.queimado(P, x, P.H * 0.97, P.rr(4.2, 5));
        else { const g = F.arvoreMorta(P, x, P.H * 0.98, P.rr(240, 320), P.css(1), { prof: 5, grossura: 0.09 }); void g; F.brilho(P, x, P.H * 0.8, 50, [255, 90, 30], 0.2); }
      },
      ar(P) { void P; }
    },

    /* Sahrim: deserto de areia e vidro, dunas polidas até virar espelho, sol como prego branco */
    sahrim: {
      chao: { tufo: 'areia' },
      fundo(P) {
        const F = FUNDOS, W = P.W, k = P.costa ? 0.5 : 1;
        if (P.hora !== 'noite') F.miragem(P, W * P.rr(0.25, 0.75), P.hz - 34, 0.12);
        const L1 = F.camada(P, { forma: 'duna', y: P.costa ? P.hz + 1 : P.hz - 2, amp: 60 * k, freq: 1.8, d: 0.12, nevoa: 0.2 });
        F.sombrearDunas(P, L1, false);
        if (!P.vazio) { const x = W * P.rr(0.1, 0.9), y = L1.em(x) + 4, c = P.c; c.fillStyle = F.css(F.mix(L1.cor, P.cNev, 0.4)); c.beginPath(); c.moveTo(x - 6, y); c.lineTo(x - 4, y - 70 * k); c.lineTo(x, y - 78 * k); c.lineTo(x + 4, y - 70 * k); c.lineTo(x + 6, y); c.fill(); }
        F.neblina(P, L1.y + 4, 40, 0.35);
        if (P.costa) return;
        F.plano(P, 'meio');
        const L2 = F.camada(P, { forma: 'duna', y: P.hz + 14, amp: 44, freq: 2.6, d: 0.3, nevoa: 0.15 });
        F.sombrearDunas(P, L2, true);
        const L3 = F.camada(P, { forma: 'duna', y: P.hz + 32, amp: 24, freq: 3.4, d: 0.5, nevoa: 0.12 });
        F.sombrearDunas(P, L3, true);
        if (!P.vazio) for (let i = 0; i < 3; i++) { const x = W * P.rr(0.05, 0.95); F.cristais(P, x, L3.em(x) + 4, 0.9, 4); }
        for (let i = 0; i < 4; i++) { const x = W * P.rr(0.05, 0.95); F.cintila(P, x, L2.em(x) + P.rr(4, 14), P.rr(5, 10), 0.4 + 0.4 * P.luz); }
      },
      beira(P) {
        const F = FUNDOS, c = P.c;
        for (const k of [0.05, 0.11, 0.18, 0.26]) { const m = F.margem(P, k, P.lado(), 0.08), s = m.s * 1.4; c.fillStyle = P.css(0.66 + k); c.beginPath(); c.moveTo(m.x - 6 * s, m.y); c.lineTo(m.x - 3 * s, m.y - 16 * s); c.lineTo(m.x + 3 * s, m.y - 18 * s); c.lineTo(m.x + 6 * s, m.y); c.fill(); }
        const m = F.margem(P, 0.15, P.lado(), 0.3); F.cristais(P, m.x, m.y, m.s * 1.6, 4);
      },
      frente(P, lado) {
        const F = FUNDOS, x = F.borda(P, lado) - lado * 30;
        if (P.rnd() < 0.55) F.cabeca(P, x, P.H * 0.97, P.rr(1.9, 2.4), P.css(0.96));
        else F.cristais(P, x, P.H * 0.97, 5, 6);
      },
      ar(P) {
        const F = FUNDOS;
        if (P.hora === 'dia') F.brilho(P, P.astro.x, P.astro.y, 120, [255, 255, 245], 0.35);
      }
    },

    /* Durnhal: montanhas de ferro, cidades de forca, gaiolas nos postes, fumaça de forja */
    durnhal: {
      chao: { tufo: 'pedra' },
      fundo(P) {
        const F = FUNDOS, W = P.W, k = P.costa ? 0.55 : 1;
        const L1 = F.camada(P, { forma: 'serra', y: P.costa ? P.hz + 1 : P.hz - 12, amp: 190 * k, freq: 2.3, d: 0.14, pot: 1.45, borda: 0.3 });
        for (let i = 0; i < (P.vazio ? 1 : 3); i++) { const x = W * P.rr(0.08, 0.92), y = L1.em(x) + P.rr(20, 60); F.brilho(P, x, y, 30, [255, 120, 50], 0.4); F.fumaca(P, x, y, P.rr(200, 300), F.mix(P.cEsc, [50, 46, 46], 0.4), 0.42, 2, P.rr(0.5, 1.2)); }
        if (!P.vazio && !P.costa) { const x = W * P.rr(0.15, 0.85), y = L1.em(x) + 30, c = P.c; c.fillStyle = L1.corEm(y); c.fillRect(x - 40, y - 30, 80, 34); for (let i = 0; i < 8; i++) F.janela(P, x - 34 + i * 9, y - 22 + (i % 2) * 10, 2, 4, 0.8); }
        F.neblina(P, L1.y + 6, 70, 0.7);
        if (P.costa) return;
        F.plano(P, 'meio');
        const L2 = F.camada(P, { forma: 'serra', y: P.hz + 20, amp: 72, freq: 2.6, d: 0.38 });
        if (!P.vazio) { const x0 = W * P.rr(0.05, 0.55); for (let i = 0; i < 6; i++) { const x = x0 + i * P.rr(26, 40), y = L2.em(x) + 3; F.forca(P, x, y, 0.28, L2.corEm(y)); } }
        F.neblina(P, P.hz + 30, 70, 0.75);
      },
      beira(P) {
        const F = FUNDOS;
        for (const k of [0.05, 0.12, 0.2, 0.28]) { const lado = P.rnd() < 0.5 ? -1 : 1, m = F.margem(P, k, lado, 0.05); F.gaiola(P, m.x, m.y, m.s * 1.5, P.css(0.62 + k)); }
      },
      frente(P, lado) {
        const F = FUNDOS, x = F.borda(P, lado) + lado * 10;
        F.gaiola(P, x - (lado > 0 ? 110 : 0), P.H * 0.99, 3.3, P.css(1));
      },
      ar(P) { FUNDOS.corvos(P, 5 + Math.floor(P.rnd() * 6), P.W * P.rr(0.3, 0.7), P.H * 0.2, 160, 40, 1, P.css(0.9)); }
    },

    /* Aelvarin: floresta antiga e bela demais, raios de luz, gente crescida dentro das árvores */
    aelvarin: {
      chao: { tufo: 'raiz' },
      fundo(P) {
        const F = FUNDOS, W = P.W, k = P.costa ? 0.5 : 1;
        if (P.costa) {
          const L0 = F.camada(P, { forma: 'colina', y: P.hz + 1, amp: 34, freq: 2, d: 0.2 });
          for (let i = 0; i < 40; i++) { const x = P.rnd() * W, y = L0.em(x) + 4; F.copa(P, x, y, P.rr(40, 90), L0.corEm(y - 30)); }
          F.neblina(P, L0.y, 60, 0.7);
          return;
        }
        const L1 = F.camada(P, { forma: 'colina', y: P.hz - 8, amp: 24, freq: 2, d: 0.16 });
        F.troncos(P, L1, 70, 4, 12, L1.corEm(L1.topo + 30));
        F.neblina(P, P.hz - 30, 140, 0.6);
        F.raios(P, 7, 0.05 + 0.04 * P.luz);
        F.plano(P, 'meio');
        const L2 = F.camada(P, { forma: 'colina', y: P.hz + 16, amp: 18, freq: 3, d: 0.36 });
        F.troncos(P, L2, 26, 12, 30, L2.corEm(L2.topo + 40));
        F.neblina(P, P.hz + 10, 100, 0.65);
        const L3 = F.camada(P, { forma: 'colina', y: P.hz + 30, amp: 14, freq: 3, d: 0.5 });
        const n = P.vazio ? 1 : 2;
        for (let i = 0; i < n; i++) { const x = W * (i ? P.rr(0.62, 0.86) : P.rr(0.14, 0.38)), y = L3.em(x) + 10; F.arvoreGigante(P, x, y, P.rr(80, 120), L3.css, { topo: -20, corpos: P.vazio ? 0 : 2 }); }
        F.raios(P, 3, 0.05);
        F.neblina(P, P.hz + 34, 80, 0.8);
      },
      beira(P) {
        const F = FUNDOS, c = P.c;
        for (let i = 0; i < 3; i++) { const k = P.rr(0.08, 0.4), p = P.via.pt(k); c.strokeStyle = P.css(0.75 + k * 0.3); c.lineWidth = 2 + k * 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(p.x - p.w * 0.7, p.y); c.quadraticCurveTo(p.x, p.y - 4 - k * 10, p.x + p.w * 0.7, p.y + 2); c.stroke(); }
        for (let i = 0; i < 4; i++) { const x = P.W * P.rr(0.15, 0.85); F.corpo(P, x, 0, P.rr(0.6, 1.1), P.css(0.75), P.rr(-0.04, 0.04)); }
      },
      frente(P, lado) {
        const F = FUNDOS, x = F.borda(P, lado);
        F.arvoreGigante(P, x, P.H * 1.02, P.rr(150, 190), P.css(1), { topo: -20, corpos: 2 });
      },
      ar(P) { FUNDOS.dossel(P); }
    },

    /* Planície Rubra: terra vermelha, espadas fincadas até onde a vista alcança, abutres */
    planicie_rubra: {
      chao: { tufo: 'espadas' },
      fundo(P) {
        const F = FUNDOS, W = P.W, k = P.costa ? 0.5 : 1, c = P.c;
        const L1 = F.camada(P, { forma: 'plano', y: P.costa ? P.hz + 1 : P.hz, amp: 14 * k, freq: 2, d: 0.18 });
        if (!P.vazio) for (const s of [0, 1]) {
          const x0 = W * (s ? P.rr(0.6, 0.75) : P.rr(0.05, 0.2)), x1 = x0 + W * P.rr(0.15, 0.25);
          c.strokeStyle = L1.css; c.lineWidth = 1.2; c.beginPath();
          for (let x = x0; x < x1; x += P.rr(2, 5)) { const y = L1.em(x) + 2, h = P.rr(14, 30) * k; c.moveTo(x, y); c.lineTo(x + P.rr(-2, 2), y - h); }
          c.stroke();
          for (let i = 0; i < 3; i++) { const x = x0 + P.rnd() * (x1 - x0); F.estandarte(P, x, L1.em(x) + 2, 0.28 * k, L1.css, L1.css); }
        }
        for (let i = 0; i < (P.vazio ? 1 : 4); i++) { const x = W * P.rr(0.05, 0.95), y = L1.em(x); F.fumaca(P, x, y, P.rr(140, 240), F.mix(P.cNev, P.cEsc, 0.45), 0.32, 1.5, P.rr(0.3, 1)); }
        F.neblina(P, L1.y, 50, 0.6);
        if (P.costa) return;
        F.plano(P, 'meio');
        const L2 = F.camada(P, { forma: 'plano', y: P.hz + 18, amp: 12, freq: 3, d: 0.42 });
        if (!P.vazio) { F.espadas(P, x => L2.em(x) + 2, 0, W, 160, 0.55, 0.42, 0.55); for (let i = 0; i < 4; i++) { const x = W * P.rr(0.05, 0.95); F.estandarte(P, x, L2.em(x) + 4, P.rr(0.45, 0.6), L2.css, F.css(F.mix(L2.cor, [110, 35, 27], 0.4))); } }
        F.neblina(P, P.hz + 26, 50, 0.5);
      },
      beira(P) {
        const F = FUNDOS;
        for (let i = 0; i < 10; i++) { const k = P.rr(0.03, 0.3), m = F.margem(P, k, P.lado(), P.rr(0, 0.3)); F.espada(P, m.x, m.y, m.s * 1.5, P.css(0.62 + k), P.rr(-0.4, 0.4)); }
        const m = F.margem(P, 0.16, P.lado(), 0.2); F.estandarte(P, m.x, m.y, m.s * 1.4, P.css(0.76), F.css(F.mix(P.cEsc, [110, 35, 27], 0.5)));
      },
      frente(P, lado) {
        const F = FUNDOS, x = F.borda(P, lado);
        F.estandarte(P, x, P.H * 0.98, P.rr(2.8, 3.4), P.css(1), F.css(F.mix(F.mul(P.cEsc, 0.8), [110, 35, 27], 0.55)));
        F.espadas(P, () => P.H * 0.96, x - 120, x + 120, 6, 3.2, 0.95, 1);
      },
      ar(P) { FUNDOS.abutres(P, 5 + Math.floor(P.rnd() * 4), P.W * P.rr(0.3, 0.7), P.H * 0.17, 230, 1.15, P.css(0.9)); }
    },

    /* Ermo Branco: inverno que não termina, neve sem som, a aurora verde que parece um olho */
    ermo_branco: {
      chao: { tufo: 'neve' },
      ceu(P) { const a = { noite: 1, crepusculo: 0.55, amanhecer: 0.35, dia: 0 }[P.hora]; if (a > 0) FUNDOS.aurora(P, a); },
      fundo(P) {
        const F = FUNDOS, W = P.W, k = P.costa ? 0.55 : 1, c = P.c;
        const L1 = F.camada(P, { forma: 'serra', y: P.costa ? P.hz + 1 : P.hz - 8, amp: 150 * k, freq: 1.5, d: 0.12, pot: 1.25 });
        const neve = F.mix(F.mul(F.rgb(P.R.solo), 0.6 + 0.8 * P.luz), [255, 255, 255], 0.2);
        c.save(); c.beginPath(); c.moveTo(0, P.H); for (let i = 0; i < L1.ys.length; i++) c.lineTo(i * 4, L1.ys[i]); c.lineTo(W, P.H); c.clip();
        const g = c.createLinearGradient(0, L1.topo, 0, L1.topo + 110 * k);
        g.addColorStop(0, F.css(neve, 0.55)); g.addColorStop(1, F.css(neve, 0));
        c.fillStyle = g; c.fillRect(0, L1.topo, W, 110 * k);
        c.restore();
        if (!P.vazio && !P.costa && P.rnd() < 0.5) { const x = W * P.rr(0.1, 0.9); F.torre(P, x, L1.em(x) + 30, 14, 50, L1.corEm(L1.em(x)), { topo: 'quebrada' }); }
        F.neblina(P, L1.y + 4, 70, 0.75);
        if (P.costa) return;
        F.plano(P, 'meio');
        const L2 = F.camada(P, { forma: 'colina', y: P.hz + 16, amp: 28, freq: 3, d: 0.38 });
        const nv = F.css(F.mix(neve, L2.cor, 0.35), 0.8);
        for (let i = 0; i < 70; i++) { const x = P.rnd() * W, y = L2.em(x) + 4; F.pinheiro(P, x, y, P.rr(30, 70), L2.corEm(y - 20), nv); }
        F.neblina(P, P.hz + 26, 70, 0.7);
      },
      beira(P) {
        const F = FUNDOS, c = P.c, m = F.margem(P, 0.04, P.lado(), 0.3), cor = F.css(F.mul(P.solo.topo, 0.55), 0.55);
        c.fillStyle = cor;
        for (let i = 0; i < 16; i++) { const k = 0.05 + i * 0.02, p = P.via.pt(k), x = m.x + (p.x - m.x) * (i / 16) * 0.6 + (i % 2 ? 3 : -3) * (1 + k * 6); c.beginPath(); c.ellipse(x, p.y + 2, 1.5 + k * 9, 0.7 + k * 3, 0, 0, Math.PI * 2); c.fill(); }
        for (const k of [0.07, 0.16, 0.25]) { const mm = F.margem(P, k, P.lado(), 0.2); F.pinheiro(P, mm.x, mm.y, 110 * mm.s, P.css(0.7 + k), F.css(F.mix(P.solo.topo, [255, 255, 255], 0.3), 0.8)); }
      },
      frente(P, lado) {
        const F = FUNDOS, x = F.borda(P, lado);
        F.pinheiro(P, x, P.H * 1.02, P.rr(380, 460), P.css(1), F.css(F.mix(F.mul(F.rgb(P.R.solo), 0.4 + 0.7 * P.luz), [255, 255, 255], 0.2), 0.7));
      },
      ar(P) { void P; }
    },

    /* Marés Cinzentas: mar cinzento e lento como óleo, recifes de dedos, farol que nunca acende */
    mares_cinzentas: {
      chao: { tufo: 'pedra' },
      /* cidade, vila, gruta e farol são vistos da água */
      prep(P) { if (['cidade', 'vila', 'aldeia', 'masmorra', 'caverna', 'marco'].includes(P.tipo)) P.semChao = true; },
      povoadoAtras(P, cx, base) {
        const c = P.c; c.fillStyle = P.css(0.62);
        c.beginPath(); c.moveTo(cx - P.W * 0.36, base + 14); c.quadraticCurveTo(cx - P.W * 0.2, base - 30, cx, base - 34); c.quadraticCurveTo(cx + P.W * 0.22, base - 30, cx + P.W * 0.36, base + 14); c.fill();
        if (P.rnd() < 0.7) FUNDOS.farol(P, cx + P.W * P.rr(0.14, 0.24) * P.lado(), base - 26, 0.9, P.css(0.6));
      },
      fundo(P) {
        const F = FUNDOS, W = P.W, c = P.c;
        const ilhas = [];
        for (let i = 0; i < (P.vazio ? 2 : 4); i++) ilhas.push([W * P.rr(0.05, 0.95), P.rr(60, 200), P.rr(10, 34)]);
        for (const [x, w, h] of ilhas) { c.fillStyle = P.css(0.18); c.beginPath(); c.moveTo(x - w / 2, P.hz + 1); c.quadraticCurveTo(x - w * 0.2, P.hz - h, x, P.hz - h * 1.1); c.quadraticCurveTo(x + w * 0.3, P.hz - h * 0.9, x + w / 2, P.hz + 1); c.fill(); }
        F.chuvaLonge(P);
        if (P.costa) return;
        F.plano(P, 'meio');
        F.agua(P, P.hz, P.chaoY + 30, { ondas: 50 });
        for (let i = 0; i < (P.vazio ? 2 : 5); i++) F.dedos(P, W * P.rr(0.05, 0.95), P.hz + P.rr(8, 30), P.rr(0.5, 0.9), P.css(0.4));
        if (!P.vazio && P.tipo === 'estrada') {
          const lado = P.lado(), x0 = lado < 0 ? 0 : W * 0.7, x1 = lado < 0 ? W * 0.3 : W;
          const c = P.c;
          c.fillStyle = P.css(0.5); c.beginPath(); c.moveTo(x0, P.chaoY + 20);
          for (let x = x0; x <= x1; x += 20) { const t = (x - x0) / (x1 - x0), e = lado < 0 ? 1 - t : t; c.lineTo(x, P.hz + 20 - e * 60 + P.rr(-3, 3)); }
          c.lineTo(x1, P.chaoY + 20); c.fill();
          const fx = lado < 0 ? x0 + W * 0.08 : x1 - W * 0.08; F.farol(P, fx, P.hz - 30, 0.75, P.css(0.5));
        }
        F.neblina(P, P.hz + 10, 50, 0.6);
      },
      mar(P) {
        const F = FUNDOS, W = P.W;
        for (let i = 0; i < 5; i++) { const t = P.rnd(); F.dedos(P, W * P.rr(0.05, 0.95), P.hz + 6 + t * 50, 0.4 + t * 1.2, P.css(0.35 + t * 0.4)); }
        if (P.rnd() < 0.5) { const x = W * P.rr(0.15, 0.85), y = P.hz + P.rr(30, 60), c = P.c; c.fillStyle = F.css(F.mix(P.cNev, [230, 225, 215], 0.4), 0.7); for (let i = 0; i < 5; i++) { c.beginPath(); c.ellipse(x - 6 + i * 3, y - 6 - (i === 2 ? 3 : 0), 1, 4 + (i === 2 ? 1.5 : 0), (i - 2) * 0.15, 0, Math.PI * 2); c.fill(); } c.fillRect(x - 7, y - 4, 13, 5); }
        if (P.rnd() < 0.4) { const x = W * P.rr(0.1, 0.9); F.farol(P, x, P.hz - 6, 0.45, P.css(0.25)); }
      },
      beira(P) {
        const F = FUNDOS;
        for (const k of [0.05, 0.12, 0.2]) { const m = F.margem(P, k, P.lado(), 0.15); F.pedraFurada(P, m.x, m.y, m.s * 1.3, P.css(0.65 + k)); }
        const c = P.c, m = F.margem(P, 0.1, P.lado(), 0.4), s = m.s * 1.6;
        c.strokeStyle = P.css(0.72); c.lineWidth = 2 * s; c.beginPath(); c.moveTo(m.x - 20 * s, m.y); c.lineTo(m.x - 20 * s, m.y - 50 * s); c.moveTo(m.x + 20 * s, m.y); c.lineTo(m.x + 20 * s, m.y - 46 * s); c.stroke();
        c.lineWidth = 0.7; c.beginPath(); for (let i = 0; i < 7; i++) { c.moveTo(m.x - 20 * s, m.y - (50 - i * 6) * s); c.quadraticCurveTo(m.x, m.y - (40 - i * 6) * s, m.x + 20 * s, m.y - (46 - i * 6) * s); } for (let i = 0; i < 6; i++) { c.moveTo(m.x - 18 * s + i * 7 * s, m.y - 48 * s); c.lineTo(m.x - 16 * s + i * 7 * s, m.y - 12 * s); } c.stroke();
      },
      frente(P, lado) { const F = FUNDOS, x = F.borda(P, lado) - lado * 40; F.pedraFurada(P, x, P.H * 0.98, P.rr(3.2, 4), P.css(1)); },
      ar(P) { const F = FUNDOS; F.corvos(P, 4, P.W * P.rr(0.2, 0.8), P.H * 0.2, 200, 40, 1.2, F.css(F.mix(P.cor(0.8), P.cNev, 0.3))); }
    },

    /* O Limiar: a cratera, a torre de ossos até as nuvens, cores que desbotam, chão como ferida */
    limiar: {
      prep(P) { P.vort = { x: P.W * P.rr(0.4, 0.6), y: P.H * P.rr(0.13, 0.17) }; if (P.astro.x > P.W * 0.3 && Math.abs(P.astro.x - P.vort.x) < P.W * 0.16) P.astro.x = P.vort.x + P.W * 0.24 * (P.astro.x > P.vort.x ? 1 : -1); },
      chao: { tufo: 'osso' },
      fundo(P) {
        const F = FUNDOS, W = P.W, k = P.costa ? 0.55 : 1, c = P.c, tx = P.vort.x;
        const yb = P.costa ? P.hz + 2 : P.hz - 8, yt = -30;
        F.ecos(P, tx, P.vort.y);
        /* o chão não obedece: pedras e ossos flutuando em volta da torre */
        const cor = P.cor(0.26);
        for (let i = 0; i < 18; i++) {
          const x = tx + P.rr(-0.4, 0.4) * W, y = P.H * P.rr(0.06, 0.4), r = P.rr(3, 13) * k;
          c.fillStyle = F.css(cor); c.beginPath(); c.moveTo(x - r, y); c.lineTo(x - r * 0.4, y - r * 0.7); c.lineTo(x + r * 0.8, y - r * 0.4); c.lineTo(x + r, y + r * 0.2); c.lineTo(x - r * 0.2, y + r * 0.9); c.fill();
          c.strokeStyle = F.css(F.mix(cor, P.cNev, 0.5), 0.3); c.lineWidth = 1; c.beginPath(); c.moveTo(x - r * 0.6, y + r * 1.4); c.lineTo(x - r * 0.6, y + r * 1.4 + r * 2); c.stroke();
        }
        const L1 = F.camada(P, { forma: 'colina', y: P.costa ? P.hz + 1 : P.hz - 4, amp: 34 * k, freq: 1.3, d: 0.2 });
        F.torreOssos(P, tx, L1.em(tx) + 4, yt, P.costa ? 80 : 120);
        F.neblina(P, L1.y, 70, 0.75);
        if (P.costa) return;
        F.plano(P, 'meio');
        const L2 = F.camada(P, { forma: 'colina', y: P.hz + 22, amp: 16, freq: 2.2, d: 0.42 });
        const fant = F.css(F.mix(P.cNev, [230, 225, 235], 0.35), 0.24);
        if (!P.vazio) for (let i = 0; i < 9; i++) { const x = W * P.rr(0.05, 0.95); F.pessoa(P, x, L2.em(x) + 4, P.rr(0.3, 0.46), fant, 'andando'); }
        F.neblina(P, P.hz + 30, 70, 0.7);
      },
      beira(P) { const F = FUNDOS; for (const k of [0.06, 0.14, 0.22]) { const m = F.margem(P, k, P.lado(), 0.2); F.pessoa(P, m.x, m.y, m.s * 1.3, F.css(F.mix(P.cNev, [230, 225, 235], 0.3), 0.18), 'andando'); } },
      frente(P, lado) {
        const F = FUNDOS, x = F.borda(P, lado) - lado * 60;
        if (P.rnd() < 0.5) F.sino(P, x, P.H * 0.99, P.rr(2.6, 3.2), P.css(1), lado * P.rr(0.5, 0.9));
        else { const c = P.c; c.strokeStyle = P.css(1); c.lineCap = 'round'; for (let i = 0; i < 7; i++) { c.lineWidth = P.rr(8, 14); c.beginPath(); c.moveTo(x + (i - 3) * 30, P.H); c.quadraticCurveTo(x + (i - 3) * 22 - lado * 40, P.H * 0.7, x + (i - 3) * 12 - lado * 90, P.H * P.rr(0.45, 0.6)); c.stroke(); } }
      },
      ar(P) { void P; },
      /* depois do desbotamento: só a ferida do chão e a borda do sino guardam cor */
      depois(P) {
        const F = FUNDOS, atual = P.c;
        /* fendas finas, quentes como ferida, no chão do meio-plano */
        if (P.planos) P.c = P.planos.meio;
        const c = P.c;
        c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; c.lineJoin = 'round';
        const fendas = [];
        for (let i = 0; i < 6; i++) { let x = P.W * P.rr(0.08, 0.92), y = P.chaoY + P.rr(8, 30); const pts = [[x, y]]; for (let k = 0; k < 6; k++) { x += P.rr(-30, 30); y += P.rr(0.5, 4); pts.push([x, y]); } fendas.push(pts); }
        for (const [w, a] of [[5, 0.05], [1.1, 0.28]]) {
          c.strokeStyle = `rgba(150,28,24,${a})`; c.lineWidth = w; c.beginPath();
          for (const pts of fendas) { c.moveTo(pts[0][0], pts[0][1]); for (let k = 1; k < pts.length - 1; k++) c.quadraticCurveTo(pts[k][0], pts[k][1], (pts[k][0] + pts[k + 1][0]) / 2, (pts[k][1] + pts[k + 1][1]) / 2); }
          c.stroke();
        }
        c.globalCompositeOperation = 'source-over';
        if (P.planos) P.c = P.planos.longe;
        if (P.sinoY) F.brilho(P, P.vort.x, P.sinoY + 8, 70, [190, 50, 40], 0.22);
        P.c = atual;
      }
    },

    /* região desconhecida: colinas cinzentas, árvores mortas */
    _neutra: {
      chao: { tufo: 'grama' },
      fundo(P) {
        const F = FUNDOS, W = P.W, k = P.costa ? 0.5 : 1;
        const L1 = F.camada(P, { forma: 'colina', y: P.costa ? P.hz + 1 : P.hz - 4, amp: 60 * k, freq: 2, d: 0.16 });
        F.neblina(P, L1.y, 60, 0.6);
        if (P.costa) return;
        F.plano(P, 'meio');
        const L2 = F.camada(P, { forma: 'colina', y: P.hz + 20, amp: 28, freq: 3.5, d: 0.42 });
        F.sobre(P, L2, 4, 0, W, (x, y) => F.arvoreMorta(P, x, y + 3, P.rr(40, 70), L2.corEm(y), {}));
        F.neblina(P, P.hz + 28, 60, 0.6);
      },
      frente(P, lado) { const F = FUNDOS; F.arvoreMorta(P, F.borda(P, lado), P.H * 0.98, P.rr(260, 320), P.css(1), { prof: 6, grossura: 0.07 }); },
      ar(P) { FUNDOS.corvos(P, 5, P.W * 0.5, P.H * 0.2, 200, 40, 1, P.css(0.9)); }
    }
  },

  /* ---------- Biomas: ambientes dentro de cada região ----------
     Cada bioma pode trocar o fundo (longe e meio), o chão, a beira da estrada, a moldura da frente, o ar,
     a paleta (R) e a partícula. O que ele não troca vem da região. Sem `fundo`, o bioma usa o fundo da região.
     chaves: pedaços de palavra (sem acento) procurados no nome e na descrição do local ou no resumo da
     comarca; marcos: tipos de marco de COMARCAS que puxam este bioma. */
  BIOMAS: {
    brumafunda: [
      { id: 'charco', n: 'Charco de juncos', chaves: ['junco', 'charco', 'palafita', 'brejo', 'pantano', 'alagad', 'lagoa', ' ra ', 'sapo'], marcos: ['pantano', 'lago'], agua: true,
        chao: { tufo: 'junco', agua: 1, amp: 8 },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            const L1 = F.camada(P, { forma: 'plano', y: P.costa ? P.hz + 1 : P.hz - 2, amp: 16 * k, freq: 2, d: 0.16 });
            F.sobre(P, L1, 8, 0, W, (x, y) => F.arvoreMorta(P, x, y + 2, P.rr(14, 26) * k, L1.corEm(y), { prof: 4 }));
            F.neblina(P, L1.y - 4, 60, 0.9);
          }, () => {
            F.agua(P, P.hz + 2, P.chaoY + 34, { ondas: 26, forca: 0.6 });
            for (let i = 0; i < 10; i++) { const x = W * P.rr(0.02, 0.98), y = P.hz + P.rr(5, 42), w = P.rr(40, 170), t = (y - P.hz) / 50; F.juncos(P, x - w / 2, x + w / 2, () => y, P.rr(14, 30) * (0.6 + t), P.css(0.4 + t * 0.25), Math.round(w * 0.7)); }
            for (let i = 0; i < 3; i++) { const x = W * P.rr(0.05, 0.95), y = P.hz + P.rr(10, 36); F.arvoreMorta(P, x, y, P.rr(60, 110), P.css(0.45 + (y - P.hz) / 150), {}); }
            F.neblina(P, P.hz + 16, 70, 1);
          });
        },
        frente(P, lado) { const F = FUNDOS, x = F.borda(P, lado); F.juncos(P, x - 150, x + 150, () => P.H * 0.97, 150, P.css(1), 170); if (P.rnd() < 0.5) F.arvoreMorta(P, x - lado * 70, P.H * 0.98, 260, P.css(1), { prof: 6 }); } },
      { id: 'turfeira', n: 'Turfeira de lápides', chaves: ['lapide', 'cova', 'cemiterio', 'tumul', 'turfa', 'enterr', 'sepult', 'campa', 'vala'], marcos: ['ruina_antiga'] },
      { id: 'pinhal', n: 'Pinhal na névoa', chaves: ['pinh', 'pinheir', 'bosque', 'mata', 'floresta', 'resina', 'lenha'], marcos: ['floresta'], chao: { tufo: 'grama', agua: 0 },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            const L1 = F.camada(P, { forma: 'colina', y: P.costa ? P.hz + 1 : P.hz - 6, amp: 46 * k, freq: 2.4, d: 0.15 });
            for (let i = 0; i < (P.costa ? 40 : 80); i++) { const x = P.rnd() * W, y = L1.em(x) + 4; F.pinheiro(P, x, y, P.rr(30, 64) * k, L1.corEm(y - 20)); }
            F.neblina(P, L1.y - 8, 90, 0.9);
          }, () => {
            const L2 = F.camada(P, { forma: 'colina', y: P.hz + 18, amp: 24, freq: 3, d: 0.38 });
            for (let i = 0; i < 46; i++) { const x = P.rnd() * W, y = L2.em(x) + 6; F.pinheiro(P, x, y, P.rr(70, 140), L2.corEm(y - 40)); }
            F.neblina(P, P.hz + 30, 100, 1);
          });
        },
        frente(P, lado) { FUNDOS.pinheiro(P, FUNDOS.borda(P, lado), P.H * 1.02, P.rr(400, 480), P.css(1)); } },
      { id: 'vau', n: 'Vau de pedras', chaves: ['vau', 'rio', 'ribeir', 'corrego', 'margem', 'travessia', 'agua corrente'], marcos: ['rio'], agua: true, chao: { tufo: 'junco', agua: 0 },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            const L1 = F.camada(P, { forma: 'colina', y: P.costa ? P.hz + 1 : P.hz - 4, amp: 44 * k, freq: 2, d: 0.16 });
            F.sobre(P, L1, 10, 0, W, (x, y) => F.arvoreMorta(P, x, y + 2, P.rr(16, 30) * k, L1.corEm(y), { prof: 4 }));
            F.neblina(P, L1.y - 4, 70, 0.8);
          }, () => {
            const L2 = F.camada(P, { forma: 'colina', y: P.hz + 14, amp: 18, freq: 3, d: 0.36 });
            F.sobre(P, L2, 4, 0, W, (x, y) => F.arvoreMorta(P, x, y + 2, P.rr(50, 80), L2.corEm(y), {}));
            const y0 = P.hz + 20, y1 = P.chaoY + 28, c = P.c, xa = W * P.rr(0.3, 0.7);
            F.agua(P, y0, y1, { ondas: 20, forca: 0.8 });
            c.fillStyle = P.css(0.62);
            for (let i = 0; i < 14; i++) { const t = i / 13, y = y0 + 4 + (y1 - y0 - 6) * t, x = xa + Math.sin(t * 3) * 40 + (t - 0.5) * 60, r = 4 + t * 12; c.beginPath(); c.ellipse(x, y, r, r * 0.42, 0, Math.PI, 0); c.fill(); }
            F.juncos(P, 0, W, () => y0 + 2, 16, P.css(0.45), 140);
            F.neblina(P, y0 + 8, 50, 0.7);
          });
        } },
      { id: 'outeiro', n: 'Outeiro seco', chaves: ['outeir', 'colina', 'seco', 'forca', 'encruzilhada', 'serra', 'pico', 'lombada'], marcos: ['serra', 'pico', 'vale'], R: { nd: 0.75 }, chao: { tufo: 'capim', agua: 0 },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            F.camada(P, { forma: 'colina', y: P.costa ? P.hz + 1 : P.hz - 8, amp: 84 * k, freq: 2.6, d: 0.16, pot: 1.2 });
            F.neblina(P, P.hz + 6, 80, 0.85);
          }, () => {
            const L2 = F.camada(P, { forma: 'colina', y: P.hz + 18, amp: 70, freq: 1.8, d: 0.4, pot: 1.3 }), c = P.c;
            let xt = P.V0, yt = 1e9;
            for (let x = P.V0; x < P.V0 + P.VW; x += 8) { const y = L2.em(x); if (y < yt) { yt = y; xt = x; } }
            c.fillStyle = L2.css;
            if (!P.vazio) for (let i = 0; i < 5; i++) { const x = xt + (i - 2) * P.rr(16, 26), y = L2.em(x) + 3, h = P.rr(18, 40); c.beginPath(); c.moveTo(x - 5, y); c.lineTo(x - 4, y - h); c.lineTo(x + 3, y - h - 4); c.lineTo(x + 5, y); c.fill(); }
            F.capim(P, x => L2.em(x), 0, W, 260, 12, L2.css);
            const xa = xt + P.rr(60, 140) * P.lado(); F.arvoreMorta(P, xa, L2.em(xa) + 3, P.rr(70, 110), L2.css, {});
            F.neblina(P, P.chaoY + 6, 60, 0.6);
          });
        } }
    ],
    vale_putrido: [
      { id: 'lodacal', n: 'Lodaçal', chaves: ['lodo', 'lama', 'lodac', 'atoleiro', 'pantano', 'brejo', 'poca'], marcos: ['pantano', 'lago'], agua: true, R: { mar: '#2b3419' }, chao: { tufo: 'junco', agua: 1, amp: 8 },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            const L1 = F.camada(P, { forma: 'serra', y: P.costa ? P.hz + 1 : P.hz - 6, amp: 60 * k, freq: 1.6, d: 0.14 });
            for (let i = 0; i < 2; i++) { const x = W * P.rr(0.1, 0.9), y = L1.em(x) + 4; F.brilho(P, x, y, 26, [230, 110, 40], 0.3); F.fumaca(P, x, y, P.rr(150, 220), F.mix(P.cNev, [40, 38, 24], 0.5), 0.32, 1.3, P.rr(0.3, 1)); }
            F.neblina(P, L1.y, 60, 0.8, F.mix(P.cNev, [130, 140, 60], 0.3));
          }, () => {
            F.camada(P, { forma: 'plano', y: P.hz + 12, amp: 8, freq: 3, d: 0.36 });
            F.agua(P, P.hz + 10, P.chaoY + 32, { ondas: 12, forca: 0.5 });
            const c = P.c;
            c.fillStyle = P.css(0.5);
            for (let i = 0; i < 12; i++) { const x = W * P.rnd(), y = P.hz + P.rr(14, 46), r = P.rr(8, 26) * (0.5 + (y - P.hz) / 60); c.beginPath(); c.ellipse(x, y, r, r * 0.3, 0, Math.PI, 0); c.fill(); }
            F.juncos(P, 0, W, () => P.hz + P.rr(12, 40), 18, P.css(0.48), 120);
            F.neblina(P, P.hz + 24, 80, 0.95, F.mix(P.cNev, [120, 130, 60], 0.35));
          });
        } },
      { id: 'floresta_morta', n: 'Floresta morta', chaves: ['floresta', 'arvore', 'galho', 'mata', 'tronco', 'bosque'], marcos: ['floresta'], chao: { tufo: 'raiz' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            const L1 = F.camada(P, { forma: 'colina', y: P.costa ? P.hz + 1 : P.hz - 6, amp: 34 * k, freq: 2.2, d: 0.16 });
            F.sobre(P, L1, P.costa ? 16 : 34, 0, W, (x, y) => F.arvoreMorta(P, x, y + 3, P.rr(30, 60) * k, L1.corEm(y - 10), { prof: 5 }));
            F.neblina(P, L1.y - 10, 90, 0.8, F.mix(P.cNev, [130, 140, 60], 0.25));
          }, () => {
            const L2 = F.camada(P, { forma: 'colina', y: P.hz + 18, amp: 22, freq: 3, d: 0.4 });
            F.sobre(P, L2, 9, 0, W, (x, y) => F.arvoreMorta(P, x, y + 4, P.rr(130, 210), L2.corEm(y - 30), { prof: 6, grossura: 0.07 }));
            F.neblina(P, P.hz + 30, 90, 0.9, F.mix(P.cNev, [120, 130, 60], 0.3));
          });
        },
        frente(P, lado) { FUNDOS.arvoreMorta(P, FUNDOS.borda(P, lado), P.H * 0.98, P.rr(320, 400), P.css(1), { prof: 7, grossura: 0.08, inclina: -lado * 0.15 }); } },
      { id: 'fungos', n: 'Campos de fungo', chaves: ['fungo', 'cogumel', 'mofo', 'bolor', 'esporo'], marcos: [], particulas: 'motes', chao: { tufo: 'fungo' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            const L1 = F.camada(P, { forma: 'colina', y: P.costa ? P.hz + 1 : P.hz - 4, amp: 40 * k, freq: 2, d: 0.16 });
            F.cogumelos(P, x => L1.em(x), 0, W, P.costa ? 10 : 22, 0.5 * k, L1.corEm(L1.topo + 10), false);
            F.neblina(P, L1.y, 70, 0.8, F.mix(P.cNev, [150, 160, 110], 0.3));
          }, () => {
            const L2 = F.camada(P, { forma: 'colina', y: P.hz + 16, amp: 18, freq: 3, d: 0.4 });
            F.cogumelos(P, x => L2.em(x), 0, W, 9, 2.1, L2.css, true);
            F.cogumelos(P, x => L2.em(x) + 4, 0, W, 30, 0.6, L2.css, true);
            F.neblina(P, P.hz + 30, 70, 0.8, F.mix(P.cNev, [150, 160, 110], 0.3));
          });
        },
        frente(P, lado) { const F = FUNDOS, x = F.borda(P, lado); F.cogumelos(P, () => P.H * 0.98, x - 60, x + 60, 3, 4.4, P.css(1), true); } },
      { id: 'lazaretos', n: 'Encosta de lazaretos', chaves: ['lazaret', 'febre', 'peste', 'quarentena', 'estaca', 'cal ', 'hospital', 'doente', 'vala'], marcos: ['vale', 'rio', 'serra'] }
    ],
    terra_magra: [
      { id: 'trigal', n: 'Trigal seco', chaves: ['trigo', 'seara', 'espantalho', 'colheita', 'grao', 'campo', 'restolho', 'celeiro'], marcos: [] },
      { id: 'estepe', n: 'Estepe de pó', chaves: ['po ', 'poeira', 'estepe', 'vento seco', 'deserto', 'nada cresce', 'fome'], marcos: ['deserto'], particulas: 'poeira', R: { nd: 0.5, solo: '#4a3d27' }, chao: { tufo: 'capim' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            F.camada(P, { forma: 'plano', y: P.costa ? P.hz + 1 : P.hz, amp: 8 * k, freq: 2, d: 0.2 });
            F.neblina(P, P.hz - 10, 90, 0.7, F.mix(P.cNev, [190, 160, 110], 0.3));
          }, () => {
            const L2 = F.camada(P, { forma: 'plano', y: P.hz + 14, amp: 6, freq: 3, d: 0.42 });
            F.arbustos(P, x => L2.em(x), 0, W, 26, 1, L2.css);
            const po = F.mix(F.mix(P.cH, P.cNev, 0.5), [200, 170, 120], 0.3);
            for (let i = 0; i < (P.vazio ? 1 : 3); i++) { const x = W * P.rr(0.12, 0.88); F.redemoinho(P, x, L2.em(x) + 2, P.rr(200, 320), po); F.redemoinho(P, x + 6, L2.em(x) + 2, P.rr(160, 260), po); }
            /* cortina de pó rasante cobrindo o horizonte */
            F.neblina(P, P.hz + 4, 110, 1.1, po);
            F.neblina(P, P.hz + 26, 60, 0.7, po);
          });
        },
        frente(P, lado) { const F = FUNDOS, x = F.borda(P, lado); F.arbustos(P, () => P.H * 0.97, x - 90, x + 90, 7, 7, P.css(1)); F.capim(P, () => P.H * 0.98, x - 120, x + 120, 40, 60, P.css(1)); } },
      { id: 'colinas', n: 'Colinas de pedra com moinhos', chaves: ['moinho', 'moenda', 'pedra', 'colina', 'outeiro', 'serra', 'pico'], marcos: ['serra', 'pico'], chao: { tufo: 'pedra' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            const L1 = F.camada(P, { forma: 'colina', y: P.costa ? P.hz + 1 : P.hz - 6, amp: 110 * k, freq: 2.4, d: 0.16, pot: 1.2 });
            /* moinhos nos topos das colinas */
            const topos = []; for (let i = 2; i < L1.ys.length - 2; i++) if (L1.ys[i] < L1.ys[i - 2] && L1.ys[i] <= L1.ys[i + 2]) topos.push(i * 4);
            if (!P.vazio) for (const x of topos.slice(0, 4)) F.moinho(P, x, L1.em(x) + 2, 0.42 * k, L1.corEm(L1.topo));
            F.neblina(P, L1.y, 60, 0.6);
          }, () => {
            const L2 = F.camada(P, { forma: 'colina', y: P.hz + 22, amp: 90, freq: 1.8, d: 0.4, pot: 1.3 }), c = P.c;
            c.fillStyle = L2.css;
            for (let i = 0; i < 26; i++) { const x = W * P.rnd(), y = L2.em(x) + 3, r = P.rr(8, 26); c.beginPath(); c.ellipse(x, y, r, r * 0.62, P.rr(-0.3, 0.3), Math.PI, 0); c.fill(); }
            c.strokeStyle = F.css(F.mix(L2.cor, F.mix(P.astro.cor, P.cH, 0.4), 0.4), 0.3); c.lineWidth = 1.5; c.beginPath(); for (let i = 0; i < L2.ys.length; i++) c[i ? 'lineTo' : 'moveTo'](i * 4, L2.ys[i]); c.stroke();
            if (!P.vazio) { let xt = P.V0 + P.VW / 2, yt = 1e9; for (let x = P.V0; x < P.V0 + P.VW; x += 8) { const y = L2.em(x); if (y < yt) { yt = y; xt = x; } } F.moinho(P, xt, yt + 4, 0.95, L2.css); }
            F.neblina(P, P.hz + 28, 50, 0.45);
          });
        } },
      { id: 'leito', n: 'Leito de rio seco', chaves: ['rio seco', 'leito', 'secou', 'sede', 'poco', 'rio'], marcos: ['rio', 'vale'], chao: { tufo: 'rachado' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            const L1 = F.camada(P, { forma: 'plano', y: P.costa ? P.hz + 1 : P.hz, amp: 18 * k, freq: 2, d: 0.18 });
            F.sobre(P, L1, 7, 0, W, (x, y) => F.arvoreMorta(P, x, y + 2, P.rr(14, 28) * k, L1.corEm(y), { prof: 4 }));
            F.neblina(P, L1.y - 2, 40, 0.5);
          }, () => {
            const L2 = F.camada(P, { forma: 'plano', y: P.hz + 14, amp: 10, freq: 3, d: 0.4 });
            F.sobre(P, L2, 5, 0, W, (xx, y) => F.arvoreMorta(P, xx, y + 3, P.rr(60, 100), L2.corEm(y), {}));
            F.neblina(P, P.hz + 24, 40, 0.4);
            P.leitoX = W * P.rr(0.3, 0.7);
          });
        },
        /* o leito atravessa o chão até perto: barro claro rachado, com barrancos escuros */
        sobreChao(P) {
          /* serpenteia (não converge reto como estrada), sem reflexo de céu: barro rachado entre barrancos escuros */
          const F = FUNDOS, c = P.c, x = P.leitoX || P.W / 2, y0 = P.chaoY + 8, y1 = P.H + 20, fase = P.rr(0, 6), pts = [];
          const barro = F.mix(F.mul(F.rgb(P.R.solo), 0.45 + 0.5 * P.luz), [150, 132, 100], 0.15);
          for (let i = 0; i <= 40; i++) { const t = i / 40, e = t * t; pts.push([x + Math.sin(t * 6.5 + fase) * (14 + 200 * e) + Math.sin(t * 2.1 + fase * 2) * 50 * e, y0 + (y1 - y0) * t, 3 + e * 230 + Math.sin(t * 11 + fase) * 10 * e]); }
          const faixa = k => { const p = new Path2D(); pts.forEach(([px, py, w], i) => p[i ? 'lineTo' : 'moveTo'](px - w * k, py)); for (let i = pts.length - 1; i >= 0; i--) p.lineTo(pts[i][0] + pts[i][2] * k, pts[i][1]); p.closePath(); return p; };
          c.fillStyle = F.css(F.mul(P.cEsc, 0.75), 0.75); c.fill(faixa(1.14));
          const leito = faixa(1), g = c.createLinearGradient(0, y0, 0, y1);
          g.addColorStop(0, F.css(F.mix(barro, P.cNev, 0.3))); g.addColorStop(0.5, F.css(barro)); g.addColorStop(1, F.css(F.mix(barro, P.cEsc, 0.5)));
          c.fillStyle = g; c.fill(leito);
          c.save(); c.clip(leito);
          F.rachas(P, y0 + 4, P.H, 70, F.mul(P.cEsc, 0.7), 0.6, false);
          c.restore();
          /* seixos e ossos de peixe no barro */
          c.fillStyle = F.css(F.mix(barro, [230, 225, 210], 0.35), 0.55);
          for (let i = 0; i < 10; i++) { const t = P.rr(0.08, 0.7), q = pts[Math.round(t * 40)], xx = q[0] + P.rr(-0.8, 0.8) * q[2], y = q[1]; c.beginPath(); c.ellipse(xx, y, 2 + t * 10, 1 + t * 3.5, P.rr(-0.4, 0.4), 0, Math.PI * 2); c.fill(); }
        } }
    ],
    cinzal: [
      { id: 'lava', n: 'Campo de lava esfriada', chaves: ['lava', 'basalto', 'pedra negra', 'esfri', 'rocha'], marcos: ['deserto', 'serra'], R: { solo: '#140e0c' }, chao: { tufo: 'lava', amp: 10 },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            F.vulcao(P, W * P.rr(0.2, 0.8), P.hz - 2, P.rr(300, 420) * k, P.rr(120, 170) * k, F.mix(P.cor(0.2), [12, 8, 7], 0.45));
            F.camada(P, { forma: 'plano', y: P.costa ? P.hz + 1 : P.hz + 2, amp: 12 * k, freq: 3, d: 0.25, rgb: F.mix(P.cor(0.25), [8, 5, 4], 0.5), nevoa: 0.2 });
          }, () => {
            const L2 = F.camada(P, { forma: 'plano', y: P.hz + 14, amp: 8, freq: 4, d: 0.5, rgb: F.mix(P.cor(0.5), [8, 5, 4], 0.5), nevoa: 0.15 });
            F.rachas(P, L2.y - 4, P.chaoY + 24, 40, [255, 96, 30], 0.55, true);
            for (let i = 0; i < 4; i++) { const x = W * P.rr(0.05, 0.95), y = L2.em(x) + 4; F.brilho(P, x, y, 20, [255, 90, 30], 0.35); F.fumaca(P, x, y, P.rr(80, 160), F.mix(P.cNev, [90, 80, 74], 0.3), 0.3, 0.8, P.rr(0.2, 0.8)); }
          });
        } },
      { id: 'chuva_cinza', n: 'Chuva de cinza', chaves: ['cinza', 'duna', 'catador', 'brasa', 'queima'], marcos: [], R: { nd: 1.05, cob: 0.85 } },
      { id: 'ruinas', n: 'Ruínas queimadas', chaves: ['ruina', 'cidade', 'muro', 'palacio', 'rua', 'estatua', 'queimad'], marcos: ['ruina_antiga'], chao: { tufo: 'cinza' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            F.camada(P, { forma: 'duna', y: P.costa ? P.hz + 1 : P.hz + 2, amp: 34 * k, freq: 2.4, d: 0.22, rgb: F.mix(P.cor(0.22), [8, 5, 4], 0.45), nevoa: 0.25 });
            F.neblina(P, P.hz - 2, 50, 0.5, F.mix(P.cNev, [200, 80, 30], 0.2));
          }, () => {
            const cor = P.css(0.5), base = P.hz + 30;
            if (!P.vazio) for (let i = 0; i < 12; i++) { const x = W * P.rr(0.03, 0.97), w = P.rr(20, 60), h = P.rr(40, 130); F.torre(P, x, base + P.rr(0, 10), w, h, cor, { topo: 'quebrada', janelas: false }); if (P.rnd() < 0.6) { F.brilho(P, x, base - h * 0.4, 30, [255, 100, 30], 0.35); } }
            if (!P.vazio) for (let i = 0; i < 3; i++) { const x = W * P.rr(0.1, 0.9); F.fumaca(P, x, base - 40, P.rr(160, 260), F.mix(P.cEsc, [50, 34, 30], 0.5), 0.42, 1.6, P.rr(0.3, 1)); }
            F.camada(P, { forma: 'duna', y: P.hz + 34, amp: 16, freq: 3, d: 0.55, rgb: F.mix(P.cor(0.55), [8, 5, 4], 0.45), nevoa: 0.15 });
          });
        } },
      { id: 'cratera', n: 'Cratera fumegante', chaves: ['cratera', 'fumega', 'vapor', 'boca', 'enxofre', 'vulc'], marcos: ['pico'], chao: { tufo: 'cinza' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            F.camada(P, { forma: 'duna', y: P.costa ? P.hz + 1 : P.hz + 2, amp: 30 * k, freq: 2.2, d: 0.22, rgb: F.mix(P.cor(0.22), [8, 5, 4], 0.45), nevoa: 0.25 });
          }, () => {
            const c = P.c, cx = W * P.rr(0.35, 0.65), cy = P.hz + 26, rx = P.rr(260, 360);
            F.brilho(P, cx, cy, rx * 0.8, [255, 90, 30], 0.35);
            c.fillStyle = F.css(F.mix(P.cor(0.45), [10, 6, 5], 0.4));
            c.beginPath(); c.moveTo(cx - rx * 1.3, cy + 30); c.quadraticCurveTo(cx - rx, cy - 40, cx - rx * 0.55, cy - 6); c.lineTo(cx + rx * 0.55, cy - 8); c.quadraticCurveTo(cx + rx, cy - 44, cx + rx * 1.3, cy + 30); c.fill();
            c.fillStyle = 'rgba(255,110,40,0.35)'; c.beginPath(); c.ellipse(cx, cy - 6, rx * 0.55, 6, 0, 0, Math.PI * 2); c.fill();
            for (let i = 0; i < 5; i++) { const x = cx + P.rr(-0.45, 0.45) * rx; F.fumaca(P, x, cy - 8, P.rr(180, 280), F.mix(P.cNev, [170, 160, 150], 0.4), 0.3, 1.8, P.rr(0.1, 0.6)); }
          });
        } }
    ],
    sahrim: [
      { id: 'dunas', n: 'Dunas', chaves: ['duna', 'areia', 'deserto', 'espelho', 'reflexo'], marcos: ['deserto'] },
      { id: 'vidro', n: 'Planície de vidro', chaves: ['vidro', 'espelho', 'polid', 'cristal', 'labirinto'], marcos: [], particulas: 'areia', R: { mar: '#8c8576', solo: '#6c6656' }, chao: { tufo: 'gelo' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            const L1 = F.camada(P, { forma: 'duna', y: P.costa ? P.hz + 1 : P.hz - 2, amp: 34 * k, freq: 1.8, d: 0.12, nevoa: 0.2 });
            F.sombrearDunas(P, L1, true);
          }, () => {
            F.agua(P, P.hz + 2, P.chaoY + 36, { ondas: 4, forca: 0.3 });
            F.rachas(P, P.hz + 6, P.chaoY + 26, 30, F.mix(P.cH, [255, 255, 255], 0.4), 0.3, false);
            if (!P.vazio) for (let i = 0; i < 6; i++) { const x = W * P.rr(0.05, 0.95), y = P.hz + P.rr(6, 40); F.cristais(P, x, y, 0.4 + (y - P.hz) / 50, 3); }
            for (let i = 0; i < 5; i++) F.cintila(P, W * P.rr(0.05, 0.95), P.hz + P.rr(4, 44), P.rr(10, 26), 0.5 + 0.4 * P.luz);
          });
        } },
      { id: 'oasis', n: 'Oásis', chaves: ['oasis', 'poco', 'palmeira', 'agua', 'fonte'], marcos: ['lago', 'rio'], agua: true, chao: { tufo: 'areia' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            const L1 = F.camada(P, { forma: 'duna', y: P.costa ? P.hz + 1 : P.hz - 2, amp: 50 * k, freq: 1.8, d: 0.12, nevoa: 0.2 });
            F.sombrearDunas(P, L1, false);
          }, () => {
            const cx = W * P.rr(0.35, 0.65), y = P.hz + 22, c = P.c;
            F.camada(P, { forma: 'duna', y: P.hz + 18, amp: 24, freq: 2.6, d: 0.32, nevoa: 0.12 });
            c.save(); c.beginPath(); c.ellipse(cx, y + 8, W * 0.22, 16, 0, 0, Math.PI * 2); c.clip(); F.agua(P, y - 10, y + 26, { ondas: 8, forca: 0.6 }); c.restore();
            F.juncos(P, cx - W * 0.22, cx + W * 0.22, () => y - 4 + P.rr(0, 18), 16, P.css(0.45), 90);
            for (let i = 0; i < 9; i++) { const x = cx + P.rr(-0.26, 0.26) * W; F.palmeira(P, x, y + P.rr(-6, 14), P.rr(80, 150), P.css(0.48)); }
          });
        },
        frente(P, lado) { FUNDOS.palmeira(P, FUNDOS.borda(P, lado), P.H * 0.99, P.rr(330, 400), P.css(1)); } },
      { id: 'canion', n: 'Cânion de arenito', chaves: ['canion', 'garganta', 'paredao', 'arenito', 'rocha', 'escavad', 'tumul', 'necropole'], marcos: ['desfiladeiro', 'serra', 'vale'], R: { solo: '#6e4c32' }, chao: { tufo: 'pedra' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            F.camada(P, { forma: 'mesa', y: P.costa ? P.hz + 1 : P.hz, amp: 70 * k, freq: 2.2, d: 0.16, nevoa: 0.25, rgb: F.mix(P.cor(0.16), [150, 90, 60], 0.18) });
            F.neblina(P, P.hz, 40, 0.4);
          }, () => {
            F.camada(P, { forma: 'mesa', y: P.hz + 20, amp: 40, freq: 3, d: 0.38, nevoa: 0.2, rgb: F.mix(P.cor(0.38), [150, 90, 60], 0.18) });
            const tinto = F.mix(P.cor(0.6), [140, 80, 50], 0.22);
            F.paredao(P, -1, { rgb: tinto, larg: P.rr(0.18, 0.26) });
            F.paredao(P, 1, { rgb: F.mul(tinto, 0.85), larg: P.rr(0.16, 0.24) });
          });
        } }
    ],
    durnhal: [
      { id: 'montanha', n: 'Montanha e minas', chaves: ['mina', 'galeria', 'montanha', 'forja', 'condenad', 'escav'], marcos: ['serra', 'pico'] },
      { id: 'planalto', n: 'Planalto de ferro', chaves: ['planalto', 'ferrugem', 'chapada', 'ferro', 'marca', 'correntes'], marcos: ['deserto'], R: { solo: '#2e2420' }, chao: { tufo: 'pedra' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            F.camada(P, { forma: 'mesa', y: P.costa ? P.hz + 1 : P.hz - 4, amp: 80 * k, freq: 2, d: 0.14, rgb: F.mix(P.cor(0.14), [110, 70, 50], 0.12) });
            F.neblina(P, P.hz - 4, 60, 0.6);
          }, () => {
            const L2 = F.camada(P, { forma: 'plano', y: P.hz + 14, amp: 10, freq: 3, d: 0.4, rgb: F.mix(P.cor(0.4), [110, 60, 40], 0.18) }), c = P.c;
            c.fillStyle = L2.css;
            if (!P.vazio) for (let i = 0; i < 7; i++) { const x = W * P.rr(0.05, 0.95), y = L2.em(x) + 3, h = P.rr(30, 80); c.fillRect(x - 3, y - h, 6, h); c.fillRect(x - 5, y - h - 3, 10, 4); }
            if (!P.vazio) for (let i = 0; i < 3; i++) { const x = W * P.rr(0.1, 0.9); F.gaiola(P, x, L2.em(x) + 3, 0.45, L2.css); }
            F.neblina(P, P.hz + 22, 50, 0.5);
          });
        } },
      { id: 'desfiladeiro', n: 'Desfiladeiro', chaves: ['desfiladeiro', 'garganta', 'passo', 'fenda', 'abismo', 'grilhao'], marcos: ['desfiladeiro', 'vale'], chao: { tufo: 'pedra' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            F.camada(P, { forma: 'serra', y: P.costa ? P.hz + 1 : P.hz - 6, amp: 130 * k, freq: 2.2, d: 0.14, pot: 1.4, borda: 0.3 });
            F.neblina(P, P.hz, 70, 0.7);
          }, () => {
            F.paredao(P, -1, { d: 0.55, larg: P.rr(0.3, 0.38), topo: -10 });
            F.paredao(P, 1, { d: 0.62, larg: P.rr(0.28, 0.36), topo: -10 });
            if (!P.vazio && P.rnd() < 0.7) { const c = P.c, y = P.H * P.rr(0.14, 0.24); c.strokeStyle = P.css(0.6); c.lineWidth = 2; c.beginPath(); c.moveTo(P.V0 + P.VW * 0.28, y); c.quadraticCurveTo(P.W / 2, y + 40, P.V0 + P.VW * 0.72, y); c.stroke(); c.lineWidth = 1; c.beginPath(); for (let i = 1; i < 30; i++) { const t = i / 30, x = P.V0 + P.VW * (0.28 + 0.44 * t), yy = y + 4 * 40 * t * (1 - t) * 0.5 * 2; c.moveTo(x, yy); c.lineTo(x, yy + 8); } c.stroke(); }
            F.neblina(P, P.hz + 30, 80, 0.7);
          });
        } },
      { id: 'coniferas', n: 'Bosque de coníferas', chaves: ['pinh', 'bosque', 'floresta', 'conifera', 'lenha', 'mata', 'abeto'], marcos: ['floresta', 'rio'], chao: { tufo: 'grama' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            F.camada(P, { forma: 'serra', y: P.costa ? P.hz + 1 : P.hz - 10, amp: 150 * k, freq: 2, d: 0.12, pot: 1.4, borda: 0.25 });
            const L1 = F.camada(P, { forma: 'colina', y: P.costa ? P.hz + 1 : P.hz, amp: 40 * k, freq: 2.6, d: 0.24 });
            for (let i = 0; i < 70; i++) { const x = P.rnd() * W, y = L1.em(x) + 4; F.pinheiro(P, x, y, P.rr(24, 50) * k, L1.corEm(y - 16)); }
            F.neblina(P, L1.y, 60, 0.7);
          }, () => {
            const L2 = F.camada(P, { forma: 'colina', y: P.hz + 20, amp: 34, freq: 3, d: 0.42 });
            for (let i = 0; i < 44; i++) { const x = P.rnd() * W, y = L2.em(x) + 6; F.pinheiro(P, x, y, P.rr(80, 150), L2.corEm(y - 40)); }
            F.neblina(P, P.hz + 34, 70, 0.7);
          });
        },
        frente(P, lado) { FUNDOS.pinheiro(P, FUNDOS.borda(P, lado), P.H * 1.02, P.rr(420, 490), P.css(1)); } }
    ],
    aelvarin: [
      { id: 'dossel', n: 'Floresta profunda de dossel', chaves: ['dossel', 'floresta', 'enforcad', 'arvore', 'seiva', 'raiz'], marcos: ['floresta'] },
      { id: 'clareira', n: 'Clareira de raízes enormes', chaves: ['clareira', 'raiz', 'machado', 'aldeia', 'dizimo', 'roca'], marcos: ['vale'], particulas: null, chao: { tufo: 'raiz' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            const L1 = F.camada(P, { forma: 'colina', y: P.costa ? P.hz + 1 : P.hz - 8, amp: 30 * k, freq: 2, d: 0.18 });
            for (let i = 0; i < (P.costa ? 30 : 50); i++) { const x = P.rnd() * W, y = L1.em(x) + 4; F.copa(P, x, y, P.rr(70, 130) * k, L1.corEm(y - 30)); }
            F.neblina(P, L1.y, 70, 0.7);
          }, () => {
            F.raios(P, 4, 0.08 + 0.04 * P.luz);
            const L2 = F.camada(P, { forma: 'plano', y: P.hz + 22, amp: 8, freq: 2, d: 0.42 });
            for (let i = 0; i < 3; i++) { const a = W * P.rr(0.05, 0.6), b = a + W * P.rr(0.25, 0.45); F.arcoRaiz(P, a, b, L2.em(a) + 6, P.rr(80, 150), P.rr(26, 44), P.css(0.48 + i * 0.06)); }
            F.capim(P, x => L2.em(x), 0, W, 200, 10, L2.css);
            F.neblina(P, P.hz + 30, 60, 0.6);
          });
        },
        ar(P) { void P; },
        frente(P, lado) { FUNDOS.arvoreGigante(P, FUNDOS.borda(P, lado), P.H * 1.02, P.rr(150, 190), P.css(1), { topo: -20, corpos: 0 }); } },
      { id: 'brejo_seiva', n: 'Brejo de seiva', chaves: ['seiva', 'ambar', 'resina', 'brejo', 'doce', 'mel'], marcos: ['pantano', 'lago', 'rio'], agua: true, R: { mar: '#5a4418' }, chao: { tufo: 'raiz', agua: 1 },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            const L1 = F.camada(P, { forma: 'colina', y: P.costa ? P.hz + 1 : P.hz - 8, amp: 22 * k, freq: 2, d: 0.16 });
            F.troncos(P, L1, P.costa ? 30 : 60, 4, 12, L1.corEm(L1.topo + 30));
            F.neblina(P, P.hz - 20, 120, 0.6, F.mix(P.cNev, [210, 180, 90], 0.3));
          }, () => {
            F.agua(P, P.hz + 8, P.chaoY + 34, { ondas: 10, forca: 0.5 });
            for (let i = 0; i < 6; i++) F.brilho(P, W * P.rnd(), P.hz + P.rr(12, 40), P.rr(30, 70), [240, 180, 70], 0.18);
            const L2 = { em: () => P.hz + 14 };
            F.troncos(P, L2, 16, 14, 34, P.css(0.45));
            F.juncos(P, 0, W, () => P.hz + P.rr(10, 40), 18, P.css(0.5), 100);
            F.neblina(P, P.hz + 26, 70, 0.7, F.mix(P.cNev, [210, 180, 90], 0.35));
          });
        } },
      { id: 'betulas', n: 'Bosque de bétulas', chaves: ['betula', 'claro', 'branco', 'orla', 'gaivota', 'cobre'], marcos: ['costa', 'rio'], particulas: null, chao: { tufo: 'grama' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            const L1 = F.camada(P, { forma: 'colina', y: P.costa ? P.hz + 1 : P.hz - 6, amp: 26 * k, freq: 2, d: 0.18 });
            F.betulas(P, L1, P.costa ? 30 : 60, 3, 8, 0.2);
            F.neblina(P, P.hz - 30, 130, 0.5);
          }, () => {
            const L2 = F.camada(P, { forma: 'colina', y: P.hz + 18, amp: 16, freq: 3, d: 0.4 });
            F.betulas(P, L2, 22, 10, 24, 0.45);
            F.capim(P, x => L2.em(x), 0, W, 160, 10, L2.css);
            F.neblina(P, P.hz + 30, 70, 0.6);
          });
        },
        ar(P) { void P; },
        frente(P, lado) { const F = FUNDOS, x = F.borda(P, lado); F.betulas(P, { em: () => P.H * 1.02 }, 1, 60, 70, 0.9); void x; } }
    ],
    planicie_rubra: [
      { id: 'estepe_rubra', n: 'Estepe vermelha', chaves: ['estepe', 'planicie', 'vermelh', 'sangue', 'tregua'], marcos: ['deserto'], chao: { tufo: 'capim' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            F.camada(P, { forma: 'plano', y: P.costa ? P.hz + 1 : P.hz, amp: 10 * k, freq: 2, d: 0.18 });
            for (let i = 0; i < 2; i++) F.fumaca(P, W * P.rr(0.05, 0.95), P.hz, P.rr(140, 220), F.mix(P.cNev, P.cEsc, 0.45), 0.3, 1.5, P.rr(0.3, 1));
            F.neblina(P, P.hz, 50, 0.6);
          }, () => {
            const L2 = F.camada(P, { forma: 'plano', y: P.hz + 16, amp: 8, freq: 3, d: 0.42 });
            F.capim(P, x => L2.em(x), 0, W, 320, 9, L2.css);
            /* a terra vermelha à mostra, em manchas, até o horizonte */
            const c = P.c; c.fillStyle = F.css(F.mix(L2.cor, [150, 40, 28], 0.35), 0.5);
            for (let i = 0; i < 14; i++) { const y = P.hz + P.rr(16, 46), t = (y - P.hz) / 46; c.beginPath(); c.ellipse(W * P.rnd(), y, P.rr(40, 140) * (0.4 + t), 2 + t * 5, 0, 0, Math.PI * 2); c.fill(); }
            if (!P.vazio) { const x = W * P.rr(0.15, 0.85); F.estandarte(P, x, L2.em(x) + 4, 0.5, L2.css, F.css(F.mix(L2.cor, [110, 35, 27], 0.4))); }
            F.neblina(P, P.hz + 24, 50, 0.5);
          });
        } },
      { id: 'batalha', n: 'Campo de batalha antigo', chaves: ['espada', 'batalha', 'linha de frente', 'trincheira', 'soldado', 'guerra', 'despojo'], marcos: ['ruina_antiga'] },
      { id: 'capim', n: 'Colinas de capim alto', chaves: ['capim', 'colina', 'pasto', 'margem', 'rio vermelho'], marcos: ['serra', 'vale', 'rio'], particulas: 'poeira', chao: { tufo: 'capim' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            const L1 = F.camada(P, { forma: 'colina', y: P.costa ? P.hz + 1 : P.hz - 4, amp: 70 * k, freq: 2.2, d: 0.16 });
            F.capim(P, x => L1.em(x), 0, W, 400, 10 * k, L1.css);
            F.neblina(P, L1.y, 50, 0.5);
          }, () => {
            const L2 = F.camada(P, { forma: 'colina', y: P.hz + 26, amp: 80, freq: 1.9, d: 0.4, pot: 1.2 });
            F.capim(P, x => L2.em(x), 0, W, 1100, 30, L2.css);
            /* pontas do capim pegando a luz baixa */
            F.capim(P, x => L2.em(x) - 6, 0, W, 260, 26, F.css(F.mix(L2.cor, F.mix(P.astro.cor, P.cH, 0.4), 0.45), 0.5));
            F.neblina(P, P.hz + 34, 50, 0.4);
          });
        },
        frente(P, lado) { const F = FUNDOS, x = F.borda(P, lado); F.capim(P, () => P.H * 0.99, x - 200, x + 200, 160, 190, P.css(1)); } },
      { id: 'queimados', n: 'Acampamentos queimados', chaves: ['acampamento', 'lona', 'tenda', 'queimad', 'mercenario', 'carroca'], marcos: [], particulas: 'brasas', chao: { tufo: 'cinza' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            F.camada(P, { forma: 'plano', y: P.costa ? P.hz + 1 : P.hz, amp: 12 * k, freq: 2, d: 0.18 });
            for (let i = 0; i < 3; i++) F.fumaca(P, W * P.rr(0.05, 0.95), P.hz, P.rr(160, 260), F.mix(P.cNev, P.cEsc, 0.5), 0.35, 1.6, P.rr(0.3, 1));
            F.neblina(P, P.hz, 50, 0.5);
          }, () => {
            const L2 = F.camada(P, { forma: 'plano', y: P.hz + 16, amp: 8, freq: 3, d: 0.42 });
            const L3 = F.camada(P, { forma: 'plano', y: P.hz + 34, amp: 6, freq: 3, d: 0.55 });
            if (!P.vazio) {
              for (let i = 0; i < 8; i++) { const x = W * P.rr(0.04, 0.96); F.tendaQueimada(P, x, L2.em(x) + 4, P.rr(0.8, 1.3), L2.css); }
              for (let i = 0; i < 5; i++) { const x = W * P.rr(0.04, 0.96); F.tendaQueimada(P, x, L3.em(x) + 4, P.rr(1.8, 2.6), L3.css); }
              F.estacas(P, W * P.rr(0.05, 0.3), W * P.rr(0.6, 0.95), x => L3.em(x) + 4, 18, L3.css, { passo: 12 });
            }
            F.neblina(P, P.hz + 26, 50, 0.45);
          });
        } }
    ],
    ermo_branco: [
      { id: 'tundra', n: 'Tundra', chaves: ['tundra', 'campo', 'degredo', 'planicie', 'vento', 'pegada'], marcos: ['deserto', 'vale'], chao: { tufo: 'neve' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            F.camada(P, { forma: 'serra', y: P.costa ? P.hz + 1 : P.hz - 2, amp: 60 * k, freq: 2.2, d: 0.12, pot: 1.2 });
            F.neblina(P, P.hz, 60, 0.7);
          }, () => {
            const L2 = F.camada(P, { forma: 'plano', y: P.hz + 14, amp: 6, freq: 3, d: 0.38 });
            F.arbustos(P, x => L2.em(x) + P.rr(0, 30), 0, W, 40, 0.8, P.css(0.5));
            const c = P.c; c.fillStyle = P.css(0.55);
            for (let i = 0; i < 10; i++) { const x = W * P.rnd(), y = L2.em(x) + P.rr(4, 30), r = P.rr(4, 12); c.beginPath(); c.ellipse(x, y, r, r * 0.5, 0, Math.PI, 0); c.fill(); }
            F.neblina(P, P.hz + 20, 50, 0.6);
          });
        } },
      { id: 'geleira', n: 'Geleira', chaves: ['geleira', 'gelo', 'fenda', 'glaciar', 'azul'], marcos: ['geleira', 'pico'], particulas: 'neve', chao: { tufo: 'gelo' },
        fundo(P) {
          const F = FUNDOS, W = P.W, gelo = d => F.mix(P.cor(d), F.mul([205, 225, 240], 0.35 + 0.65 * P.luz), 0.55 - d * 0.25);
          F.lm(P, k => {
            F.camada(P, { forma: 'serra', y: P.costa ? P.hz + 1 : P.hz - 10, amp: 150 * k, freq: 1.8, d: 0.12, pot: 1.3, rgb: gelo(0.12) });
            F.neblina(P, P.hz, 70, 0.7);
          }, () => {
            const c = P.c;
            /* paredões de gelo em degraus: faces claras de frente, sombra azul nas quinas, fendas escuras */
            for (const [y, amp, d] of [[P.hz + 20, 110, 0.32], [P.hz + 40, 70, 0.5]]) {
              const L = F.camada(P, { forma: 'gelo', y, amp, freq: 2.4, d, rgb: gelo(d), nevoa: 0.15 });
              c.fillStyle = F.css([30, 60, 90], 0.25);
              for (let i = 1; i < L.ys.length; i++) if (L.ys[i] - L.ys[i - 1] > 3) c.fillRect(i * 4, L.ys[i - 1], P.rr(10, 26), y + 10 - L.ys[i - 1]);
              c.strokeStyle = F.css(F.mix(gelo(d), [255, 255, 255], 0.5), 0.5); c.lineWidth = 1.5;
              c.beginPath(); for (let i = 0; i < L.ys.length; i++) c[i ? 'lineTo' : 'moveTo'](i * 4, L.ys[i]); c.stroke();
              c.strokeStyle = F.css([30, 55, 85], 0.45); c.lineWidth = 2;
              c.beginPath(); for (let i = 0; i < 10; i++) { const x = W * P.rnd(), yy = L.em(x) + P.rr(8, 30); c.moveTo(x, yy); c.lineTo(x + P.rr(-6, 6), yy + P.rr(16, 40)); } c.stroke();
            }
            F.neblina(P, P.hz + 40, 60, 0.6);
          });
        } },
      { id: 'pinhal_nevado', n: 'Pinhal nevado', chaves: ['pinh', 'floresta', 'bosque', 'lenha', 'fogo', 'aldeia'], marcos: ['floresta'] },
      { id: 'lago_congelado', n: 'Lago congelado', chaves: ['lago', 'congelad', 'rosto', 'gelo fino', 'margem'], marcos: ['lago', 'costa', 'rio'], chao: { tufo: 'gelo' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.lm(P, k => {
            F.camada(P, { forma: 'serra', y: P.costa ? P.hz + 1 : P.hz - 8, amp: 110 * k, freq: 1.8, d: 0.12, pot: 1.3 });
            const L1 = F.camada(P, { forma: 'colina', y: P.costa ? P.hz + 1 : P.hz, amp: 22 * k, freq: 3, d: 0.26 });
            const nv = F.css(F.mix(F.mul(F.rgb(P.R.solo), 0.6 + 0.8 * P.luz), [255, 255, 255], 0.2), 0.7);
            for (let i = 0; i < 60; i++) { const x = P.rnd() * W, y = L1.em(x) + 4; F.pinheiro(P, x, y, P.rr(20, 44) * k, L1.corEm(y - 12), nv); }
          }, () => {
            const y0 = P.hz + 10, y1 = P.chaoY + 30, c = P.c;
            const g = c.createLinearGradient(0, y0, 0, y1);
            g.addColorStop(0, F.css(F.mix(P.cH, [230, 240, 245], 0.3))); g.addColorStop(1, F.css(F.mix(F.mul(F.rgb(P.R.solo), 0.4 + 0.5 * P.luz), P.cEsc, 0.3)));
            c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0);
            F.rachas(P, y0 + 2, y1, 34, F.mix(P.cEsc, [20, 30, 40], 0.5), 0.45, false);
            F.juncos(P, 0, W, () => y0 + P.rr(0, 8), 12, P.css(0.4), 90);
            F.neblina(P, y0 + 6, 40, 0.5);
          });
        } }
    ],
    mares_cinzentas: [
      { id: 'rochedo', n: 'Costa de rochedo', chaves: ['rochedo', 'penhasco', 'falesia', 'costa', 'escarpa', 'gruta'], marcos: ['costa', 'serra'], chao: { tufo: 'pedra' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.PAIS.mares_cinzentas.fundo(P);
          if (P.costa) return;
          const lado = P.lado(), c = P.c;
          F.paredao(P, lado, { d: 0.42, larg: P.rr(0.3, 0.4), topo: P.H * P.rr(0.04, 0.14) });
          for (let i = 0; i < 5; i++) { const x = P.V0 + P.VW * (lado < 0 ? P.rr(0.34, 0.66) : P.rr(0.34, 0.66)), y = P.hz + P.rr(8, 40), h = P.rr(70, 180) * (0.6 + (y - P.hz) / 60); F.rocha(P, x, y, h * 0.32, h, P.css(0.38 + (y - P.hz) / 150)); }
          /* arrebentação: espuma batendo no pé do paredão */
          c.strokeStyle = F.css(F.mix(P.cNev, [235, 235, 230], 0.4), 0.3); c.lineWidth = 1.5;
          c.beginPath(); for (let i = 0; i < 26; i++) { const y = P.hz + P.rr(8, 50), x = lado < 0 ? P.V0 + P.VW * P.rr(0.25, 0.42) : P.V0 + P.VW * P.rr(0.58, 0.75), l = P.rr(20, 70); c.moveTo(x, y); c.quadraticCurveTo(x + l / 2, y - 3, x + l, y); } c.stroke();
          void W;
        } },
      { id: 'ilhota', n: 'Ilhota com farol', chaves: ['farol', 'ilha', 'ilhota', 'sino', 'pescador'], marcos: ['lago'],
        fundo(P) {
          const F = FUNDOS;
          F.PAIS.mares_cinzentas.fundo(P);
          if (P.costa || P.semChao) return;
          const x = P.V0 + P.VW * P.rr(0.25, 0.75), y = P.hz + 18, c = P.c;
          c.fillStyle = P.css(0.42); c.beginPath(); c.moveTo(x - 120, y + 4); c.quadraticCurveTo(x - 50, y - 26, x, y - 30); c.quadraticCurveTo(x + 60, y - 24, x + 130, y + 4); c.fill();
          F.farol(P, x + P.rr(-30, 30), y - 26, 0.8, P.css(0.42));
        } },
      { id: 'recife', n: 'Recife de coral', chaves: ['recife', 'coral', 'dedo', 'afogad', 'naufrag'], marcos: [], chao: { tufo: 'pedra' },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.PAIS.mares_cinzentas.fundo(P);
          if (P.costa) return;
          const c = P.c; c.fillStyle = F.css(F.mix(P.cH, [190, 205, 200], 0.35), 0.16);
          for (let i = 0; i < 10; i++) { c.beginPath(); c.ellipse(W * P.rnd(), P.hz + P.rr(8, 44), P.rr(60, 180), P.rr(3, 7), 0, 0, Math.PI * 2); c.fill(); }
          for (let i = 0; i < 22; i++) { const t = Math.pow(P.rnd(), 0.7); F.dedos(P, W * P.rnd(), P.hz + 6 + t * 44, 0.5 + t * 1.8, P.css(0.32 + t * 0.32)); }
        } },
      { id: 'cascalho', n: 'Praia de cascalho', chaves: ['praia', 'cascalho', 'pedra furada', 'seixo', 'areal', 'rede'], marcos: ['costa'], R: { solo: '#45484a' }, chao: { tufo: 'cascalho', amp: 6 },
        /* a beira molhada: faixa de seixos claros, espuma e redes secando */
        sobreChao(P) {
          const F = FUNDOS, c = P.c, W = P.W, y0 = P.solo.y;
          c.fillStyle = F.css(F.mix(P.solo.topo, P.cH, 0.3), 0.35);
          c.beginPath(); for (let i = 0; i < 600; i++) { const t = Math.pow(P.rnd(), 2), y = y0 + 4 + t * 70, x = P.rnd() * W, r = 0.8 + t * 3.5; c.moveTo(x + r, y); c.ellipse(x, y, r, r * 0.55, 0, 0, Math.PI * 2); } c.fill();
          c.strokeStyle = F.css(F.mix(P.cNev, [235, 235, 230], 0.4), 0.35); c.lineWidth = 1.3;
          c.beginPath(); for (let k = 0; k < 3; k++) { const y = y0 - 2 + k * 5; c.moveTo(0, y); for (let x = 0; x <= W; x += 30) c.lineTo(x, y + Math.sin(x * 0.02 + k) * 2); } c.stroke();
          if (!P.vazio) for (let i = 0; i < 2; i++) { const x = W * P.rr(0.1, 0.9), y = y0 + P.rr(8, 20); c.strokeStyle = P.css(0.8); c.lineWidth = 2; c.beginPath(); c.moveTo(x - 30, y); c.lineTo(x - 30, y - 40); c.moveTo(x + 30, y); c.lineTo(x + 30, y - 38); c.stroke(); c.lineWidth = 0.7; c.beginPath(); for (let k = 0; k < 6; k++) { c.moveTo(x - 30, y - 38 + k * 6); c.quadraticCurveTo(x, y - 30 + k * 6, x + 30, y - 36 + k * 6); } c.stroke(); }
        } }
    ],
    limiar: [
      { id: 'vazio', n: 'Vazio de osso', chaves: ['cratera', 'osso', 'torre', 'sino', 'ferida'], marcos: [] },
      { id: 'ponte_nada', n: 'Ponte sobre o nada', chaves: ['ponte', 'abismo', 'nada', 'borda'], marcos: ['desfiladeiro'], chao: { tufo: 'osso', dy: 70 },
        fundo(P) {
          const F = FUNDOS, W = P.W;
          F.PAIS.limiar.fundo(P);
          if (P.costa) return;
          const c = P.c, y0 = P.hz + 26, y1 = P.H;
          const g = c.createLinearGradient(0, y0, 0, y1);
          g.addColorStop(0, F.css(P.cNev, 0.9)); g.addColorStop(0.4, F.css(F.mix(P.cNev, P.cEsc, 0.6))); g.addColorStop(1, F.css(F.mul(P.cEsc, 0.4)));
          c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0);
          F.neblina(P, y0 + 30, 80, 0.8);
          /* a ponte: uma faixa de ossos que some em direção à torre */
          const vx = P.vort.x, bx = P.V0 + P.VW * P.rr(0.4, 0.6), pt = k => ({ x: vx + (bx - vx) * k, y: y0 - 6 + (P.H + 30 - y0) * k, w: 6 + 300 * k });
          P.viaFixa = pt;
          c.fillStyle = P.css(0.6);
          c.beginPath(); for (let i = 0; i <= 30; i++) { const p = pt(i / 30); c[i ? 'lineTo' : 'moveTo'](p.x - p.w / 2, p.y); } for (let i = 30; i >= 0; i--) { const p = pt(i / 30); c.lineTo(p.x + p.w / 2, p.y); } c.fill();
          c.strokeStyle = P.css(0.62); c.lineCap = 'round';
          for (let i = 1; i < 18; i++) { const k = Math.pow(i / 18, 1.3), p = pt(k); c.lineWidth = 1 + k * 5; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(p.x + s * p.w / 2, p.y); c.quadraticCurveTo(p.x + s * p.w * 0.62, p.y - 12 - k * 50, p.x + s * p.w * 0.4, p.y - 16 - k * 80); c.stroke(); } }
        } }
    ],
    _neutra: [{ id: 'campos', n: 'Campos', chaves: [], marcos: [] }]
  },
  /* FUNDOS.biomas: reg -> [{ id, n }] */
  get biomas() {
    const out = {};
    for (const [r, l] of Object.entries(FUNDOS.BIOMAS)) if (r[0] !== '_') out[r] = l.map(b => ({ id: b.id, n: b.n }));
    return out;
  },
  biomaDef(reg, id) { const l = FUNDOS.BIOMAS[reg] || FUNDOS.BIOMAS._neutra; return l.find(b => b.id === id) || l[0]; },
  /* o bioma de um pedido: explícito, ou pelo local, pela comarca, pelo ruído de x,y ou pela semente */
  biomaDe(o) {
    try {
      const F = FUNDOS, pedida = o && typeof o.reg === 'string' ? o.reg : '';
      return F.escolherBioma(F.REG[pedida] && pedida[0] !== '_' ? pedida : '_neutra', o || {});
    } catch (e) { return 'campos'; }
  },
  semAcento(s) { return (' ' + String(s || '') + ' ').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' '); },
  /* bioma com mais chaves no texto; chave com espaço na ponta (' ra ', 'po ') só vale como palavra inteira */
  porTexto(lista, texto) {
    const F = FUNDOS, t = F.semAcento(texto);
    let melhor = null, nota = 0;
    for (const b of lista) {
      let n = 0;
      for (const k of b.chaves || []) {
        const kk = F.semAcento(k).trim();
        if (!kk) continue;
        const alvo = k[0] === ' ' || k[k.length - 1] === ' ' ? ' ' + kk + ' ' : kk;
        for (let i = t.indexOf(alvo); i >= 0; i = t.indexOf(alvo, i + 1)) n++;
      }
      if (n > nota) { nota = n; melhor = b.id; }
    }
    return melhor;
  },
  escolherBioma(reg, o) {
    const F = FUNDOS, lista = F.BIOMAS[reg] || F.BIOMAS._neutra, num = v => (typeof v === 'number' && isFinite(v) ? v : null);
    if (lista.length === 1) return lista[0].id;
    if (typeof o.bioma === 'string' && lista.some(b => b.id === o.bioma)) return o.bioma;
    const L = typeof LOCAIS !== 'undefined' && LOCAIS && typeof o.local === 'string' ? LOCAIS[o.local] : null;
    let x = num(o.x), y = num(o.y);
    if (L) {
      const id = F.porTexto(lista, [L.n, L.desc, L.tipo, L.mas && L.mas.tema, L.mas && L.mas.n].join(' '));
      if (id) return id;
      if (x === null && num(L.x) !== null) { x = L.x; y = L.y; }
    }
    const C = typeof COMARCAS !== 'undefined' && COMARCAS && typeof o.comarca === 'string' ? COMARCAS[o.comarca] : null;
    if (C && (!C.reg || C.reg === reg)) {
      const marcos = Array.isArray(C.marcos) ? C.marcos.filter(m => m && typeof m.tipo === 'string') : [];
      if (x !== null && y !== null) {
        let perto = null, d = 0.045 * 0.045;
        for (const m of marcos) if (num(m.x) !== null && num(m.y) !== null) { const dd = (m.x - x) ** 2 + (m.y - y) ** 2; if (dd < d) { d = dd; perto = m; } }
        if (perto) { const b = lista.find(bb => (bb.marcos || []).includes(perto.tipo)); if (b) return b.id; }
      }
      const id = F.porTexto(lista, [C.n, C.resumo, ...marcos.map(m => m.tipo + ' ' + (m.n || ''))].join(' '));
      if (id) return id;
    }
    if (x !== null && y !== null) {
      /* células de Voronoi de ~7% do mapa: pontos vizinhos ficam no mesmo bioma, sem trocar a cada passo */
      const h = F.hashTexto('bioma:' + reg) | 0, Nx = F.ruidos(h), Ny = F.ruidos(h + 1), Nb = F.ruidos(h + 2), tam = 0.07;
      const gx = Math.floor(x / tam), gy = Math.floor(y / tam);
      let dmin = Infinity, esc = 0;
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const cx = gx + i, cy = gy + j, px = (cx + Nx.h(cx, cy)) * tam, py = (cy + Ny.h(cx, cy)) * tam, dd = (px - x) ** 2 + (py - y) ** 2; if (dd < dmin) { dmin = dd; esc = Math.floor(Nb.h(cx, cy) * lista.length); } }
      return lista[Math.min(lista.length - 1, esc)].id;
    }
    return lista[F.hashTexto(reg + '|' + (o.semente === undefined || o.semente === null ? '' : String(o.semente))) % lista.length].id;
  },

  /* ======================= Estratos: peças comuns ======================= */
  /* projeção de um ponto de fuga só: (X, Y) no plano da boca, z de profundidade (1 = a boca, maior = mais fundo) */
  fuga(P, vx, vy) { P.vx = vx; P.vy = vy; return (X, Y, z) => [vx + (X - vx) / z, vy + (Y - vy) / z]; },
  poli(p, pts) { p.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) p.lineTo(pts[i][0], pts[i][1]); p.closePath(); },
  /* a abertura (túnel, porta, arcada) na forma do reino: volta perfeita (Ferro), trapézio (Memória),
     arco lobado (Vida), lintel reto (Véu), lintel com mísulas (Jade) e ogiva (a Marca e o resto) */
  formaReino(kr) { return { romano: 'arco', egipcio: 'trapezio', indiano: 'lobado', grego: 'reto', chines: 'misula' }[kr] || 'ogiva'; },
  secao(forma, xa, xb, yt, yf, ins) {
    ins = ins || 0; xa += ins; xb -= ins; yt += ins;
    const pts = [[xa, yf]], w = xb - xa, xm = (xa + xb) / 2, r = w / 2;
    if (forma === 'arco' || forma === 'lobado') {
      const cy = yt + r; pts.push([xa, cy]);
      if (forma === 'arco') for (let k = 1; k < 16; k++) { const a = Math.PI + (k / 16) * Math.PI; pts.push([xm + Math.cos(a) * r, cy + Math.sin(a) * r]); }
      else for (let l = 0; l < 5; l++) { const am = Math.PI + ((l + 0.5) / 5) * Math.PI, lx = xm + Math.cos(am) * r * 0.86, ly = cy + Math.sin(am) * r * 0.86, rl = r * 0.3; for (let k = 0; k <= 4; k++) { const a = am - Math.PI / 2 + (k / 4) * Math.PI; pts.push([lx + Math.cos(a) * rl, ly + Math.sin(a) * rl]); } }
      pts.push([xb, cy]);
    } else if (forma === 'ogiva') {
      const ys = yt + w * 0.5; pts.push([xa, ys]);
      for (let k = 1; k <= 8; k++) { const t = k / 8, u = 1 - t; pts.push([u * u * xa + 2 * u * t * xa + t * t * xm, u * u * ys + 2 * u * t * (yt + w * 0.08) + t * t * yt]); }
      for (let k = 7; k >= 1; k--) { const t = k / 8, u = 1 - t; pts.push([2 * xm - (u * u * xa + 2 * u * t * xa + t * t * xm), u * u * ys + 2 * u * t * (yt + w * 0.08) + t * t * yt]); }
      pts.push([xb, ys]);
    } else if (forma === 'trapezio') { pts.push([xa + w * 0.07, yt], [xb - w * 0.07, yt]); }
    else if (forma === 'misula') { const m = w * 0.08; pts.push([xa, yt + m * 1.6], [xa + m * 0.6, yt + m], [xa + m, yt + m * 0.3], [xa + m * 1.4, yt], [xb - m * 1.4, yt], [xb - m, yt + m * 0.3], [xb - m * 0.6, yt + m], [xb, yt + m * 1.6]); }
    else pts.push([xa, yt], [xb, yt]);
    pts.push([xb, yf]);
    return pts;
  },
  /* plano pela profundidade (as coisas mais perto andam mais na paralaxe) */
  planoZ(P, z) { FUNDOS.plano(P, z > 2.7 ? 'longe' : z > 1.3 ? 'meio' : 'frente'); },
  /* chama de tocha (ou de vela, com s pequeno) e o halo */
  tocha(P, x, y, s, rgb) {
    const F = FUNDOS, c = P.c, cor = rgb || [255, 150, 70];
    F.brilho(P, x, y - 6 * s, 90 * s, cor, 0.32);
    c.fillStyle = F.css(F.mul(P.cEsc, 0.6)); c.fillRect(x - 1.6 * s, y - 2 * s, 3.2 * s, 14 * s);
    c.fillStyle = F.css(F.mix(cor, [255, 240, 200], 0.4), 0.95); c.beginPath(); c.moveTo(x - 4 * s, y - 2 * s); c.quadraticCurveTo(x - 4 * s, y - 10 * s, x + P.rr(-1, 1) * s, y - 17 * s); c.quadraticCurveTo(x + 4 * s, y - 10 * s, x + 4 * s, y - 2 * s); c.closePath(); c.fill();
    F.brilho(P, x, y - 8 * s, 18 * s, [255, 220, 160], 0.6);
  },
  vela(P, x, y, s) {
    const F = FUNDOS, c = P.c;
    c.fillStyle = F.css(F.mix(P.cNev, [220, 210, 190], 0.5), 0.8); c.fillRect(x - 1.2 * s, y - 8 * s, 2.4 * s, 8 * s);
    c.fillStyle = 'rgba(255,214,150,0.95)'; c.beginPath(); c.ellipse(x, y - 10 * s, 1.1 * s, 2.4 * s, 0, 0, Math.PI * 2); c.fill();
    F.brilho(P, x, y - 10 * s, 16 * s, [255, 170, 90], 0.35);
  },
  /* feixe de luz caindo (poço de luz, janela alta): trapézio que se abre, somado */
  feixe(P, x0, y0, w0, x1, y1, w1, rgb, a) {
    const F = FUNDOS, c = P.c, g = c.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, F.css(rgb, a)); g.addColorStop(0.7, F.css(rgb, a * 0.35)); g.addColorStop(1, F.css(rgb, 0));
    c.globalCompositeOperation = 'lighter'; c.fillStyle = g;
    c.beginPath(); c.moveTo(x0 - w0 / 2, y0); c.lineTo(x0 + w0 / 2, y0); c.lineTo(x1 + w1 / 2, y1); c.lineTo(x1 - w1 / 2, y1); c.closePath(); c.fill();
    c.globalCompositeOperation = 'source-over';
  },
  /* caveira pequena de frente (nichos, ossuário) */
  caveira(P, x, y, s, cor) {
    const c = P.c; c.fillStyle = cor;
    c.beginPath(); c.ellipse(x, y, 4 * s, 4.4 * s, 0, 0, Math.PI * 2); c.fill(); c.fillRect(x - 2.4 * s, y + 2.5 * s, 4.8 * s, 2.6 * s);
    c.fillStyle = 'rgba(8,6,6,0.85)'; c.beginPath(); c.ellipse(x - 1.6 * s, y + 0.4 * s, 1.2 * s, 1.4 * s, 0, 0, Math.PI * 2); c.ellipse(x + 1.6 * s, y + 0.4 * s, 1.2 * s, 1.4 * s, 0, 0, Math.PI * 2); c.fill();
  },
  /* água parada no chão: escura, com o reflexo das luzes em traços verticais e ondinhas */
  aguaParada(P, y0, y1, luzes, rgb) {
    const F = FUNDOS, c = P.c, W = P.W, base = rgb || F.mix(P.cEsc, [30, 40, 44], 0.5);
    const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, F.css(F.mul(base, 1.3))); g.addColorStop(1, F.css(F.mul(base, 0.5)));
    c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0);
    c.globalCompositeOperation = 'lighter';
    for (const l of luzes || []) for (let k = 0; k < 9; k++) { const t = k / 9, y = l.y + (y1 - l.y) * t * 0.9 + 4, w = (l.r || 14) * (1 - t * 0.5) * P.rr(0.5, 1.2); c.fillStyle = F.css(l.rgb, (l.a || 0.4) * (1 - t)); c.fillRect(l.x - w / 2 + P.rr(-3, 3), y, w, 1.6 + t * 2); }
    c.globalCompositeOperation = 'source-over';
    c.strokeStyle = F.css(F.mix(base, P.cNev, 0.5), 0.25); c.lineWidth = 1; c.beginPath();
    for (let i = 0; i < 40; i++) { const t = Math.pow(P.rnd(), 1.6), y = y0 + (y1 - y0) * t, x = P.rnd() * W, l = 6 + t * 50; c.moveTo(x, y); c.lineTo(x + l, y); }
    c.stroke();
  },
  /* túnel em perspectiva, do fundo para a boca: fundo, faixas de parede entre as costelas (cor pela
     profundidade e pelas luzes), chão e enfeites. Paredes e chão no plano do céu (opaco); costelas e
     coisas nos planos de longe, meio e frente, pela profundidade.
     o = { forma, larg, yt, yf, z0, zf, dz, cor, corChao, amb, queda, luzes: [{ z, lado, rgb, k }], luzFundo,
           fundo(P, g), chao(P, i, za, zb, g, b), faixa(P, i, za, zb, g, b), costela(i, z) -> bool, ins }
     g = { pr, xa, xb, cx, vy, L(z), tinge(rgb, b, z), yt, yf, secZ(z), escuro } */
  tunel(P, o) {
    const F = FUNDOS, H = P.H, cx = P.V0 + P.VW * (0.5 + (o.dx !== undefined ? o.dx : P.rr(-0.07, 0.07))), vy = H * (o.vy || 0.42);
    const pr = F.fuga(P, cx, vy), xa = cx - o.larg / 2, xb = cx + o.larg / 2;
    const forma = o.forma, rocha = forma === 'rocha', N = P.N;
    const sec = forma === 'rocha' ? F.secao('arco', xa, xb, o.yt, o.yf) : F.secao(forma, xa, xb, o.yt, o.yf);
    /* na rocha a seção respira com a profundidade (ruído no raio) */
    const secZ = z => {
      if (!rocha) return sec.map(([X, Y]) => pr(X, Y, z));
      return sec.map(([X, Y], i) => { const k = 1 + (N.fbm(i * 0.32 + 3.1, z * 0.8, 2) - 0.5) * 0.7, X2 = cx + (X - cx) * k, Y2 = Y === o.yf ? Y + (N.r(i, z * 2) - 0.5) * 40 : vy + (Y - vy) * k; return pr(X2, Y2, z); });
    };
    const zs = []; for (let z = o.zf; z > o.z0 + 1e-6; z -= o.dz) zs.push(z); zs.push(o.z0);
    const luzes = o.luzes || [];
    /* luz: pouca na boca (a nossa tocha fica atrás de quem olha), mais no meio, sumindo no fundo; mais as fontes */
    const L = z => { let b = (o.amb || 0.5) * (0.55 + 0.45 * Math.min(1, (z - o.z0) / 1.1)) * Math.exp(-Math.max(0, z - 1.8) * (o.queda || 0.35)); for (const l of luzes) b += (l.k || 0.8) * 0.6 * Math.exp(-Math.abs(z - l.z) * 2.2); if (o.luzFundo) b += 0.6 * Math.exp(-(o.zf - z) * 1.4); return Math.min(1.2, b); };
    const escuro = F.mul(P.cEsc, 0.35), cor = o.cor, corChao = o.corChao || F.mul(o.cor, 0.8);
    /* a cor da luz tinge na medida do que ela ilumina (não clareia o que está no escuro) */
    const tinge = (rgb, b, z) => { let t = F.mix(escuro, rgb, Math.min(1, b)); for (const l of luzes) { const w = Math.exp(-Math.abs(z - l.z) * 1.6); t = F.mix(t, F.mul(l.rgb, Math.min(1, b) * 0.8), 0.25 * w); } return t; };
    const g = { pr, xa, xb, cx, vy, L, tinge, yt: o.yt, yf: o.yf, secZ, escuro, zs };
    /* 1. tudo escuro, depois o fundo dentro da abertura mais funda */
    const c = P.c; c.fillStyle = F.css(escuro); c.fillRect(0, 0, P.W, H);
    const fundo = new Path2D(); F.poli(fundo, secZ(o.zf));
    c.save(); c.clip(fundo); if (o.fundo) o.fundo(P, g); else { c.fillStyle = F.css(F.mul(escuro, 0.5)); c.fillRect(0, 0, P.W, H); } c.restore();
    /* 2. faixas de parede e chão, do fundo para a boca */
    for (let i = 0; i < zs.length - 1; i++) {
      const za = zs[i], zb = zs[i + 1], b = L((za + zb) / 2), pa = secZ(za), pb = secZ(zb);
      const p = new Path2D(); F.poli(p, pb); F.poli(p, pa);
      c.fillStyle = F.css(tinge(rocha ? F.mul(cor, 0.92 + N.r(i * 0.6, 4.2) * 0.16) : cor, b, za)); c.fill(p, 'evenodd');
      /* manchas de umidade e de pedra (só dentro da faixa) */
      c.save(); c.clip(p, 'evenodd');
      for (let k = 0; k < (rocha ? 7 : 2); k++) { const j = Math.floor(P.rnd() * pa.length), a = pa[j], q = pb[j], t = P.rnd(), x = a[0] + (q[0] - a[0]) * t, y = a[1] + (q[1] - a[1]) * t, r = P.rr(10, rocha ? 40 : 22) / za; c.fillStyle = F.css(P.rnd() < 0.6 ? F.mul(escuro, 0.8) : tinge(F.mul(cor, 1.25), b, za), rocha ? P.rr(0.12, 0.3) : P.rr(0.06, 0.14)); c.beginPath(); c.ellipse(x, y, r * 1.8, r, P.rr(-1, 1), 0, Math.PI * 2); c.fill(); }
      c.restore();
      /* juntas e fiadas convergindo para o fundo (na rocha, rachas) */
      c.strokeStyle = F.css(F.mul(tinge(cor, b, za), 0.6), 0.55); c.lineWidth = Math.max(0.6, 1.6 / za);
      c.beginPath();
      if (!rocha) { for (const Y of o.fiadas || []) for (const X of [xa, xb]) { const a = pr(X, Y, za), q = pr(X, Y, zb); c.moveTo(a[0], a[1]); c.lineTo(q[0], q[1]); } c.moveTo(pa[0][0], pa[0][1]); for (let k = 1; k < pa.length; k++) c.lineTo(pa[k][0], pa[k][1]); }
      else for (let k = 0; k < 3; k++) { const j = Math.floor(P.rnd() * (pa.length - 1)), a = pa[j], q = pb[j]; c.moveTo(a[0], a[1]); c.lineTo((a[0] + q[0]) / 2 + P.rr(-8, 8) / za, (a[1] + q[1]) / 2 + P.rr(-8, 8) / za); }
      c.stroke();
      if (o.chao) o.chao(P, i, za, zb, g, b); else {
        const q2 = [pr(xa, o.yf, za), pr(xb, o.yf, za), pr(xb, o.yf, zb), pr(xa, o.yf, zb)], pc = new Path2D(); F.poli(pc, q2);
        c.fillStyle = F.css(tinge(corChao, b * 0.85, za)); c.fill(pc);
        c.strokeStyle = F.css(F.mul(tinge(corChao, b, za), 0.55), 0.45); c.lineWidth = Math.max(0.5, 1.2 / za); c.beginPath();
        if (i % 2 === 0) { const k0 = P.rr(0.1, 0.4), k1 = k0 + P.rr(0.2, 0.5), a = pr(xa + (xb - xa) * k0, o.yf, zb), q = pr(xa + (xb - xa) * k1, o.yf, zb); c.moveTo(a[0], a[1]); c.lineTo(q[0], q[1]); }
        for (let k = 0; k < 2; k++) { const X = xa + (xb - xa) * P.rr(0.15, 0.85), a = pr(X, o.yf, za), q = pr(X + P.rr(-20, 20), o.yf, zb); c.moveTo(a[0], a[1]); c.lineTo(q[0], q[1]); }
        c.stroke();
      }
    }
    /* poças de luz quente (ou fria) nas paredes e no chão perto de cada fonte */
    for (const l of luzes) {
      const X = l.lado < 0 ? xa + 30 : l.lado > 0 ? xb - 30 : cx, a = pr(X, (o.yt + o.yf) * 0.55, l.z), f = pr(X * 0.5 + cx * 0.5, o.yf, l.z);
      F.brilho(P, a[0], a[1], 330 / l.z, l.rgb, 0.3 * (l.k || 0.8)); F.brilho(P, f[0], f[1], 260 / l.z, l.rgb, 0.16 * (l.k || 0.8));
    }
    /* o escuro fecha a borda do quadro (o fundo do corredor e as luzes ficam no centro) */
    const vg = c.createRadialGradient(cx, vy, 60, cx, vy, P.VW * 0.75);
    vg.addColorStop(0, F.css(escuro, 0)); vg.addColorStop(0.55, F.css(escuro, 0.15)); vg.addColorStop(1, F.css(escuro, 0.6));
    c.fillStyle = vg; c.fillRect(0, 0, P.W, H);
    /* 3. costelas e enfeites, do fundo para a boca, cada um no seu plano */
    const ins = o.ins || 0;
    for (let i = 0; i < zs.length - 1; i++) {
      const za = zs[i], zb = zs[i + 1];
      F.planoZ(P, za);
      if (o.costela && o.costela(i, za) && !rocha) {
        const fora = F.secao(forma, xa - ins, xb + ins, o.yt - ins, o.yf), dentro = F.secao(forma, xa, xb, o.yt, o.yf).slice(1, -1).reverse();
        const pts = fora.concat(dentro.length ? [[xb, o.yf], ...dentro, [xa, o.yf]] : []).map(([X, Y]) => pr(X, Y, za));
        const p = new Path2D(); F.poli(p, pts);
        const bb = L(za) * 1.15; P.c.fillStyle = F.css(tinge(o.corCostela || cor, bb, za)); P.c.fill(p);
        P.c.strokeStyle = F.css(F.mix(tinge(o.corCostela || cor, bb, za), [255, 200, 140], 0.25), 0.35); P.c.lineWidth = Math.max(0.6, 1.4 / za); P.c.stroke(p);
      }
      if (o.faixa) o.faixa(P, i, za, zb, g, L((za + zb) / 2));
    }
    g.zs = zs;
    return g;
  },

  /* coluna de frente no estilo do reino: papiro (Memória), entalhada com mísula (Vida), laca vermelha com
     consolos (Jade), clássica de caneluras (Véu, Ferro) e feixe de colunelos (o resto); um filete de luz de um lado */
  pilar(P, x, yb, w, h, kr, rgb, luz) {
    const F = FUNDOS, c = P.c, cor = F.css(kr === 'chines' ? F.mix(rgb, [120, 30, 24], 0.55) : rgb), yt = yb - h;
    c.fillStyle = cor;
    if (kr === 'egipcio') { c.beginPath(); c.moveTo(x - w * 0.5, yb); c.quadraticCurveTo(x - w * 0.58, yb - h * 0.5, x - w * 0.42, yt + h * 0.16); c.lineTo(x - w * 0.95, yt + 4); c.lineTo(x + w * 0.95, yt + 4); c.lineTo(x + w * 0.42, yt + h * 0.16); c.quadraticCurveTo(x + w * 0.58, yb - h * 0.5, x + w * 0.5, yb); c.fill(); c.fillRect(x - w * 0.7, yt, w * 1.4, 6); }
    else if (kr === 'indiano') { c.fillRect(x - w * 0.62, yb - h * 0.1, w * 1.24, h * 0.1); c.fillRect(x - w * 0.4, yt + h * 0.12, w * 0.8, h * 0.8); for (let k = 0; k < 4; k++) c.fillRect(x - w * 0.52, yt + h * (0.25 + k * 0.17), w * 1.04, h * 0.03); c.beginPath(); c.moveTo(x - w * 0.4, yt + h * 0.14); c.lineTo(x - w * 1.1, yt); c.lineTo(x + w * 1.1, yt); c.lineTo(x + w * 0.4, yt + h * 0.14); c.fill(); }
    else if (kr === 'chines') { c.fillRect(x - w * 0.4, yt + h * 0.08, w * 0.8, h * 0.92); c.fillStyle = F.css(F.mul(rgb, 0.6)); c.fillRect(x - w * 0.55, yb - h * 0.05, w * 1.1, h * 0.05); for (let k = 0; k < 3; k++) c.fillRect(x - w * (0.5 + k * 0.25), yt + h * 0.08 - k * h * 0.03, w * (1 + k * 0.5), h * 0.03); }
    else if (kr === 'grego' || kr === 'romano') { c.fillRect(x - w * 0.62, yb - h * 0.05, w * 1.24, h * 0.05); c.fillRect(x - w * 0.42, yt + h * 0.07, w * 0.84, h * 0.88); c.fillRect(x - w * 0.62, yt, w * 1.24, h * 0.04); c.beginPath(); c.moveTo(x - w * 0.42, yt + h * 0.07); c.quadraticCurveTo(x, yt + h * 0.02, x + w * 0.42, yt + h * 0.07); c.lineTo(x + w * 0.62, yt + h * 0.04); c.lineTo(x - w * 0.62, yt + h * 0.04); c.fill();
      c.strokeStyle = F.css(F.mul(rgb, 0.7), 0.6); c.lineWidth = Math.max(0.5, w * 0.03); c.beginPath(); for (let k = -2; k <= 2; k++) { c.moveTo(x + k * w * 0.16, yt + h * 0.08); c.lineTo(x + k * w * 0.16, yb - h * 0.05); } c.stroke(); }
    else { for (const d of [-0.3, 0, 0.3]) c.fillRect(x + d * w - w * 0.16, yt + h * 0.05, w * 0.32, h * 0.95); c.fillRect(x - w * 0.6, yt, w * 1.2, h * 0.05); c.fillRect(x - w * 0.55, yb - h * 0.04, w * 1.1, h * 0.04); }
    if (luz) { c.strokeStyle = F.css(luz, 0.35); c.lineWidth = Math.max(0.6, w * 0.06); c.beginPath(); c.moveTo(x + w * 0.36, yt + h * 0.1); c.lineTo(x + w * 0.36, yb - h * 0.06); c.stroke(); }
  },
  /* janela da parede do fundo com o céu da hora (ou a noite com a lua) */
  janelaCeu(P, x0, y0, x1, y1, forma) {
    const F = FUNDOS, c = P.c, p = new Path2D(); F.poli(p, F.secao(forma, x0, x1, y0, y1));
    c.save(); c.clip(p);
    const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, F.css(P.cZ)); g.addColorStop(1, F.css(F.mix(P.cH, P.astro.cor, 0.2)));
    c.fillStyle = g; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    if (P.hora === 'noite') F.disco(P, x0 + (x1 - x0) * 0.7, y0 + (y1 - y0) * 0.35, Math.min(14, (x1 - x0) * 0.12), true);
    c.restore();
    c.strokeStyle = F.css(F.mul(P.cEsc, 0.5)); c.lineWidth = Math.max(1.5, (x1 - x0) * 0.05); c.beginPath(); c.moveTo((x0 + x1) / 2, y0); c.lineTo((x0 + x1) / 2, y1); c.moveTo(x0, (y0 + y1) * 0.55); c.lineTo(x1, (y0 + y1) * 0.55); c.stroke();
    return F.mix(P.cH, P.astro.cor, 0.3);
  },
  /* lareira acesa (taverna, salão, oficina) */
  lareira(P, x, yb, s, pedra) {
    const F = FUNDOS, c = P.c, fogo = [255, 140, 60];
    c.fillStyle = F.css(pedra); c.fillRect(x - 70 * s, yb - 110 * s, 140 * s, 110 * s); c.fillRect(x - 84 * s, yb - 122 * s, 168 * s, 14 * s);
    c.fillStyle = F.css(F.mul(P.cEsc, 0.4)); c.beginPath(); c.moveTo(x - 48 * s, yb); c.lineTo(x - 48 * s, yb - 64 * s); c.quadraticCurveTo(x, yb - 86 * s, x + 48 * s, yb - 64 * s); c.lineTo(x + 48 * s, yb); c.fill();
    F.brilho(P, x, yb - 20 * s, 300 * s, fogo, 0.45); F.brilho(P, x, yb - 14 * s, 60 * s, [255, 210, 140], 0.8);
    c.fillStyle = 'rgba(255,180,90,0.9)'; for (let k = 0; k < 5; k++) { const fx = x + (k - 2) * 12 * s; c.beginPath(); c.moveTo(fx - 7 * s, yb - 6 * s); c.quadraticCurveTo(fx - 4 * s, yb - 30 * s, fx + P.rr(-3, 3) * s, yb - P.rr(36, 56) * s); c.quadraticCurveTo(fx + 5 * s, yb - 24 * s, fx + 7 * s, yb - 6 * s); c.fill(); }
    P.fogo = { x, y: yb - 10 * s, s: s * 0.6 };
  },
  /* mesa com banco, caneca e vela (y = pés da mesa) */
  mesa(P, x, y, s, cor, vela) {
    const F = FUNDOS, c = P.c; c.fillStyle = cor;
    c.beginPath(); c.moveTo(x - 70 * s, y - 40 * s); c.lineTo(x + 70 * s, y - 40 * s); c.lineTo(x + 80 * s, y - 32 * s); c.lineTo(x - 80 * s, y - 32 * s); c.fill();
    c.fillRect(x - 66 * s, y - 32 * s, 6 * s, 32 * s); c.fillRect(x + 60 * s, y - 32 * s, 6 * s, 32 * s);
    c.fillRect(x - 74 * s, y - 18 * s, 148 * s, 5 * s); c.fillRect(x - 70 * s, y - 13 * s, 4 * s, 13 * s); c.fillRect(x + 66 * s, y - 13 * s, 4 * s, 13 * s);
    c.fillRect(x - 30 * s, y - 50 * s, 9 * s, 10 * s); c.fillRect(x + 18 * s, y - 48 * s, 8 * s, 8 * s);
    if (vela) F.vela(P, x, y - 40 * s, s * 2);
  },
  barril(P, x, y, s, cor) {
    const F = FUNDOS, c = P.c; c.fillStyle = cor;
    c.beginPath(); c.moveTo(x - 22 * s, y); c.quadraticCurveTo(x - 30 * s, y - 30 * s, x - 22 * s, y - 60 * s); c.lineTo(x + 22 * s, y - 60 * s); c.quadraticCurveTo(x + 30 * s, y - 30 * s, x + 22 * s, y); c.fill();
    c.strokeStyle = F.css(F.mul(P.cEsc, 0.5), 0.7); c.lineWidth = 2 * s; c.beginPath(); for (const k of [0.15, 0.85]) { c.moveTo(x - 25 * s, y - 60 * s * k); c.lineTo(x + 25 * s, y - 60 * s * k); } c.stroke();
  },
  /* sarcófago de tampa com figura deitada */
  sarcofago(P, x, y, s, cor) {
    const c = P.c; c.fillStyle = cor;
    c.fillRect(x - 70 * s, y - 34 * s, 140 * s, 34 * s); c.fillRect(x - 76 * s, y - 40 * s, 152 * s, 7 * s);
    c.beginPath(); c.ellipse(x - 50 * s, y - 46 * s, 9 * s, 7 * s, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(x + 4 * s, y - 44 * s, 46 * s, 6 * s, 0, 0, Math.PI * 2); c.fill();
  },

  /* ======================= Os estratos ======================= */
  ESTRATO: {
    subsolo(P) { const F = FUNDOS; (F.SUBSOLO[P.variante] || F.SUBSOLO.masmorra)(P); F.bocaSubsolo(P); },
    interior(P) { const F = FUNDOS; (F.INTERIOR[P.variante] || F.INTERIOR.taverna)(P); },
    bairro(P) { FUNDOS.rua(P); },
    abismo(P) { FUNDOS.abismo(P); },
    ceu(P) { FUNDOS.ceuAlto(P); },
    alto(P) { FUNDOS.altoTopo(P); }
  },
  /* ---------- Céu: acima do lugar ----------
     o horizonte desce (estamos no alto); embaixo, o mar de nuvens com rasgos por onde se vê o lugar;
     em cima, o céu do reino (cosmologia de REINOS[id].cosmologia): a Abóbada rebitada sobre a Coluna (Ferro),
     a barca do sol no lápis-lazúli (Memória), a copa da árvore do mundo e as nuvens-elefante (Vida), o Mar de Cima
     e o monte de mármore (Véu), as ilhas-palácio, as pontes de jade e o dragão de nuvem (Jade); corvos e névoa
     sem estrelas na Marca; o vazio no Limiar */
  ceuAlto(P) {
    const F = FUNDOS, c = P.c, H = P.H, v = P.variante, kr = P.kr, bruma = P.reg === 'brumafunda', lim = P.reg === 'limiar';
    P.hz = Math.round(H * 0.6);
    F.ceu(P);
    if (kr === 'egipcio' && v === 'mitico') { const g = c.createLinearGradient(0, 0, 0, P.hz); g.addColorStop(0, F.css(P.reino.caos ? [60, 14, 12] : [14, 26, 74], 0.85)); g.addColorStop(1, F.css(P.reino.caos ? [150, 50, 30] : [40, 70, 140], 0.35)); c.fillStyle = g; c.fillRect(0, 0, P.W, P.hz); for (let k = 0; k < 160; k++) { c.fillStyle = `rgba(240,200,110,${P.rr(0.2, 0.8).toFixed(2)})`; c.fillRect(P.rnd() * P.W, Math.pow(P.rnd(), 1.3) * P.hz * 0.9, 1.6, 1.6); } }
    if (!bruma) F.estrelas(P);
    if (P.pais.ceu) P.pais.ceu(P);
    F.astro(P);
    /* as nuvens altas só no terço de cima (o resto é o mar de nuvens): buffer menor, bem mais rápido */
    const hz0 = P.hz; P.hz = Math.round(H * 0.46); F.nuvens(P); P.hz = hz0;
    if (bruma) for (let k = 0; k < 3; k++) F.neblina(P, H * P.rr(0.15, 0.5), 120, 0.7);
    F.plano(P, 'longe');
    const mito = v === 'mitico' ? (kr || (bruma ? 'bruma' : lim ? 'limiar' : '')) : (bruma ? 'bruma' : lim ? 'limiar' : '');
    if (F.CEU_MITO[mito]) F.CEU_MITO[mito](P);
    F.terraDeCima(P);
    F.plano(P, 'meio');
    if (!lim) F.marNuvens(P, v === 'mitico' ? 0.5 : 0.34);
    else { const g = c.createLinearGradient(0, P.hz, 0, H); g.addColorStop(0, 'rgba(20,14,24,0.4)'); g.addColorStop(1, 'rgba(6,4,8,0.95)'); c.fillStyle = g; c.fillRect(0, P.hz, P.W, H - P.hz); F.brilho(P, P.vort ? P.vort.x : P.W / 2, H * 0.9, P.VW * 0.3, [120, 40, 50], 0.25); }
    /* aves de rapina perto, planando de asa aberta (corvos na Marca) */
    F.plano(P, 'frente');
    const cor = F.css(F.mix(P.cEsc, P.cNev, 0.15));
    if (bruma) F.corvos(P, 70, P.W / 2, H * 0.4, P.VW * 0.6, H * 0.35, 1.6, cor);
    else if (!lim) for (let k = 0; k < 3; k++) F.abutre(P, P.V0 + P.VW * P.rr(0.1, 0.9), H * P.rr(0.25, 0.7), P.rr(2.2, k === 0 ? 6 : 3.4), P.rr(-0.25, 0.25), cor);
    const sp = F.bolha(P, F.mix(P.cNev, [235, 235, 235], 0.3));
    for (let k = 0; k < 6; k++) { const x = P.V0 + P.VW * P.rnd(), y = H * P.rr(0.85, 1.05), r = P.rr(120, 260); c.globalAlpha = 0.18; c.drawImage(sp, x - r * 1.6, y - r * 0.5, r * 3.2, r); }
    c.globalAlpha = 1;
  },
  /* o lugar visto de muito alto: campos, rio, o povoado em miniatura (ou o mar, a duna, a neve) */
  terraDeCima(P) {
    const F = FUNDOS, c = P.c, H = P.H, W = P.W, hz = P.hz, reg = P.reg, solo = F.rgb(P.R.solo || '#2a2a2a'), luz = 0.35 + P.luz * 0.5;
    const base = reg === 'mares_cinzentas' ? F.rgb(P.R.mar || '#1c262d') : reg === 'ermo_branco' ? [150, 160, 170] : reg === 'sahrim' ? [150, 126, 86] : solo;
    const g = c.createLinearGradient(0, hz, 0, H); g.addColorStop(0, F.css(F.mix(F.mul(base, luz), P.cH, 0.6))); g.addColorStop(1, F.css(F.mul(base, luz * 0.8)));
    c.fillStyle = g; c.fillRect(0, hz - 2, W, H - hz + 2);
    /* retalhos de campo ou ondas de duna, em fiadas cada vez mais largas */
    for (let r = 0; r < 18; r++) {
      const t = r / 18, y = hz + (H - hz) * Math.pow(t, 1.5), h = 2 + t * 26;
      for (let x = -20; x < W; ) { const w = (30 + P.rnd() * 60) * (0.4 + t * 2.4), k = P.rr(0.75, 1.2); c.fillStyle = F.css(F.mix(F.mul(base, luz * k), P.cH, 0.55 * (1 - t)), 0.7); if (reg === 'sahrim') { c.beginPath(); c.ellipse(x + w / 2, y + h / 2, w / 2, h * 0.4, 0, Math.PI, 0); c.fill(); } else if (reg !== 'mares_cinzentas') c.fillRect(x, y, w - 2, h); x += w; }
    }
    if (reg === 'aelvarin') for (let k = 0; k < 220; k++) { const t = Math.pow(P.rnd(), 0.8), y = hz + (H - hz) * t, r = 2 + t * 18; c.fillStyle = F.css(F.mul([40, 70, 40], luz * P.rr(0.6, 1.1)), 0.8); c.beginPath(); c.arc(P.rnd() * W, y, r, 0, Math.PI * 2); c.fill(); }
    if (reg === 'mares_cinzentas') for (let k = 0; k < 7; k++) { const t = P.rnd(), y = hz + (H - hz) * t, w = (30 + P.rnd() * 80) * (0.4 + t * 2); c.fillStyle = F.css(F.mul(solo, luz)); c.beginPath(); c.ellipse(P.rnd() * W, y, w, w * 0.22, 0, 0, Math.PI * 2); c.fill(); }
    if (reg === 'cinzal') { c.globalCompositeOperation = 'lighter'; c.strokeStyle = 'rgba(255,90,30,0.35)'; c.lineWidth = 1.4; c.beginPath(); for (let k = 0; k < 8; k++) { let x = P.rnd() * W, y = hz + P.rr(10, H - hz); c.moveTo(x, y); for (let j = 0; j < 5; j++) { x += P.rr(-40, 40); y += P.rr(-6, 10); c.lineTo(x, y); } } c.stroke(); c.globalCompositeOperation = 'source-over'; }
    /* o rio serpenteando, com o brilho do céu */
    if (reg !== 'mares_cinzentas' && reg !== 'sahrim') { c.strokeStyle = F.css(F.mix(P.cH, [230, 230, 230], 0.2), 0.5); c.lineCap = 'round'; c.beginPath(); let x = P.V0 + P.VW * P.rr(0.2, 0.8); c.moveTo(x, hz); for (let k = 1; k <= 12; k++) { const t = k / 12, y = hz + (H - hz) * Math.pow(t, 1.5); x += Math.sin(k * 1.7 + P.rnd()) * 40 * (0.3 + t * 2); c.lineWidth = 1 + t * 9; c.lineTo(x, y); } c.stroke(); }
    /* o lugar lá embaixo */
    const povo = ['cidade', 'vila', 'aldeia', 'templo', 'acampamento'].includes(P.tipo);
    if (povo) {
      const x = P.V0 + P.VW * P.rr(0.35, 0.65), y = hz + (H - hz) * 0.42, n = P.tipo === 'cidade' ? 140 : P.tipo === 'templo' ? 20 : 40, rx = P.tipo === 'cidade' ? 170 : 80;
      if (P.tipo === 'cidade') { c.strokeStyle = F.css(F.mul(solo, luz * 0.6)); c.lineWidth = 3; c.beginPath(); c.ellipse(x, y, rx * 1.05, rx * 0.32, 0, 0, Math.PI * 2); c.stroke(); }
      for (let k = 0; k < n; k++) { const a = P.rnd() * Math.PI * 2, r = Math.sqrt(P.rnd()), px = x + Math.cos(a) * r * rx, py = y + Math.sin(a) * r * rx * 0.3, s = 0.8 + (py - hz) / (H - hz) * 2; c.fillStyle = F.css(F.mul(P.kr === 'romano' ? [120, 60, 44] : P.kr === 'egipcio' || P.kr === 'grego' ? [170, 160, 140] : [70, 62, 56], luz)); c.fillRect(px, py, 4 * s, 3 * s); c.fillStyle = F.css(F.mul(P.cEsc, 0.7)); c.fillRect(px, py + 3 * s, 4 * s, 1.2 * s); if (P.acesas > 0 && P.rnd() < 0.3) { c.fillStyle = 'rgba(255,180,90,0.8)'; c.fillRect(px + s, py + s, 1.5, 1.5); } }
      if (P.tipo === 'templo' || P.tipo === 'cidade') { c.fillStyle = F.css(F.mul([150, 140, 120], luz)); c.fillRect(x - 10, y - 8, 20, 10); }
      F.fumaca(P, x, y, 80, F.mix(P.cNev, P.cEsc, 0.3), 0.18, 0.5, 0.4);
    }
    F.neblina(P, hz + 6, 30, 0.6);
  },
  /* mar de nuvens visto de cima: fiadas de tufos (sombra embaixo, luz em cima), com rasgos pelo ruído */
  marNuvens(P, cob) {
    const F = FUNDOS, c = P.c, H = P.H, W = P.W, hz = P.hz, N = P.N, tint = F.rgb(P.R.nuv || '#555555');
    const luz = F.mix(F.mix(F.rgb(P.Hr.nuvL), P.astro.cor, 0.3), tint, 0.25), sombra = F.mix(F.rgb(P.Hr.nuvE), tint, 0.3);
    const sL = F.bolha(P, luz), sS = F.bolha(P, sombra), sB = F.bolha(P, F.mix(luz, [255, 250, 240], 0.35));
    /* os tufos vão num buffer de metade do tamanho, ampliado com suavização: nuvem não precisa de nitidez,
       e pintar centenas de sprites grandes e translúcidos direto no plano é o que mais pesa */
    const k3 = 2, y0 = hz - 80, bw = Math.ceil(W / k3), bh = Math.ceil((H - y0) / k3), cv = F.reusar('_marNuv', bw, bh), b = cv.getContext('2d');
    b.setTransform(1, 0, 0, 1, 0, 0); b.globalAlpha = 1; b.globalCompositeOperation = 'source-over'; b.clearRect(0, 0, bw, bh);
    for (let r = 0; r < 24; r++) {
      const t = r / 23, y = hz - 4 + (H - hz + 80) * Math.pow(t, 1.5), s = 0.25 + t * 2.6, passo = 54 * s;
      for (let x = -passo; x < W + passo; x += passo * P.rr(0.6, 1.1)) {
        if (N.fbm(x / 260 + 3, y / 90 + 7, 3) > cob + 0.15) continue;
        const rr = P.rr(36, 64) * s / k3, bx = x / k3, by = (y - y0) / k3;
        b.globalAlpha = 0.95; b.drawImage(sS, bx - rr, by - rr * 0.45, rr * 2, rr * 1.15);
        b.globalAlpha = 0.8; b.drawImage(sL, bx - rr * 0.8, by - rr * 0.9, rr * 1.6, rr * 1.0);
        b.globalAlpha = 0.5; b.drawImage(sB, bx - rr * 0.45 + (P.astro.x - x) * 0.0006 * rr, by - rr * 0.95, rr * 0.9, rr * 0.5);
      }
    }
    b.globalAlpha = 1;
    c.imageSmoothingEnabled = true; c.drawImage(cv, 0, y0, bw * k3, bh * k3);
  },
  CEU_MITO: {
    /* Ferro: a Abóbada de ferro rebitada de estrelas, apoiada na Coluna (o Monte Juramento), e o Senado em cima */
    romano(P) {
      const F = FUNDOS, c = P.c, cx = P.V0 + P.VW * 0.5, cy = P.H * 1.25, rx = P.VW * 0.82, ry = P.H * 1.18, ferro = F.mix([40, 42, 48], P.cZ, 0.3);
      const p = new Path2D(); p.ellipse(cx, cy, rx, ry, 0, Math.PI * 1.03, Math.PI * 1.97); p.ellipse(cx, cy, rx * 0.9, ry * 0.86, 0, Math.PI * 1.97, Math.PI * 1.03, true); p.closePath();
      c.fillStyle = F.css(ferro, 0.92); c.fill(p);
      c.strokeStyle = F.css(F.mix(ferro, P.astro.cor, 0.3), 0.5); c.lineWidth = 2; c.beginPath(); for (let k = 1; k < 18; k++) { const a = Math.PI * (1.03 + 0.94 * k / 18); c.moveTo(cx + Math.cos(a) * rx * 0.9, cy + Math.sin(a) * ry * 0.86); c.lineTo(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry); } c.stroke();
      for (const f of [0.92, 0.96, 0.99]) for (let a = Math.PI * 1.04; a < Math.PI * 1.96; a += 0.022) { const x = cx + Math.cos(a) * rx * f, y = cy + Math.sin(a) * ry * (f - 0.02); c.fillStyle = 'rgba(235,230,215,0.85)'; c.fillRect(x - 1, y - 1, 2.2, 2.2); if (P.rnd() < 0.05) F.brilho(P, x, y, 8, [230, 225, 210], 0.4); }
      /* um rebite caindo: promessa quebrada */
      const a0 = Math.PI * P.rr(1.2, 1.8), fx = cx + Math.cos(a0) * rx * 0.88, fy = cy + Math.sin(a0) * ry * 0.84; c.strokeStyle = 'rgba(240,230,210,0.6)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx - 60, fy + 90); c.stroke();
      /* a Coluna: o monte talhado em coluna, subindo do mar de nuvens até a Abóbada, e o Senado em cima */
      const sd = P.lado(), x = cx + sd * P.VW * P.rr(0.26, 0.32), topo = cy - ry * 0.86 * Math.sqrt(Math.max(0, 1 - ((x - cx) / (rx * 0.9)) ** 2));
      F.pilar(P, x, P.H * 0.8, 110, P.H * 0.8 - topo, 'romano', F.mix(F.mul(ferro, 1.6), P.cH, 0.25), F.mix(P.astro.cor, P.cH, 0.4));
      for (let k = 0; k < 11; k++) { const a = Math.PI * (k / 10), sx = x + Math.cos(a) * 46, sy = topo + 24 - Math.sin(a) * 10; c.fillStyle = F.css(F.mul(ferro, 0.6)); c.fillRect(sx - 3, sy - 10, 6, 10); c.fillRect(sx - 3, sy - 14, 2, 4); }
    },
    /* Memória: o céu de lápis-lazúli (já pintado), o avesso da bolha de vidro e a barca do sol */
    egipcio(P) {
      const F = FUNDOS, c = P.c, cx = P.V0 + P.VW * 0.5;
      c.strokeStyle = 'rgba(200,220,255,0.12)'; c.lineWidth = 3; c.beginPath(); c.ellipse(cx, P.H * 1.4, P.VW * 0.9, P.H * 1.3, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
      c.strokeStyle = 'rgba(230,240,255,0.08)'; c.lineWidth = 14; c.beginPath(); c.ellipse(cx, P.H * 1.4, P.VW * 0.86, P.H * 1.26, 0, Math.PI * 1.3, Math.PI * 1.45); c.stroke();
      const x = P.V0 + P.VW * P.rr(0.3, 0.7), y = P.H * P.rr(0.2, 0.3), s = P.rr(1.4, 1.9), ouro = [240, 190, 90], escura = F.css([30, 26, 40]);
      F.brilho(P, x, y - 40 * s, 170 * s, ouro, 0.4);
      c.fillStyle = escura; c.beginPath(); c.moveTo(x - 110 * s, y - 30 * s); c.quadraticCurveTo(x - 90 * s, y + 6 * s, x, y + 8 * s); c.quadraticCurveTo(x + 90 * s, y + 6 * s, x + 110 * s, y - 36 * s); c.quadraticCurveTo(x + 80 * s, y - 6 * s, x, y - 4 * s); c.quadraticCurveTo(x - 80 * s, y - 4 * s, x - 110 * s, y - 30 * s); c.fill();
      c.fillRect(x - 20 * s, y - 22 * s, 40 * s, 18 * s);
      c.fillStyle = F.css(ouro, 0.95); c.beginPath(); c.arc(x, y - 44 * s, 18 * s, 0, Math.PI * 2); c.fill();
      c.strokeStyle = escura; c.lineWidth = 1.5 * s; c.beginPath(); for (let k = 0; k < 6; k++) { const ox = x - 70 * s + k * 22 * s; c.moveTo(ox, y - 2 * s); c.lineTo(ox - 14 * s, y + 26 * s); } c.stroke();
      for (let k = 0; k < 4; k++) F.pessoa(P, x - 56 * s + k * 26 * s, y - 4 * s, 0.32 * s, escura, 'capa');
      if (P.reino.caos) { c.fillStyle = 'rgba(255,200,120,0.7)'; for (let k = 0; k < 30; k++) c.fillRect(x + P.rr(-60, 60) * s, y + P.rr(10, 140) * s, 2, 2); }
    },
    /* Vida: a copa da árvore do mundo em sete andares, nuvens-elefante e palácios de nuvem */
    indiano(P) {
      const F = FUNDOS, c = P.c, guerra = P.reino.guerra, cor = F.css(F.mix(P.cEsc, [20, 30, 18], 0.4));
      c.strokeStyle = cor; c.lineCap = 'round';
      for (let k = 0; k < 6; k++) { const x0 = P.V0 + P.VW * P.rr(-0.1, 1.1); c.lineWidth = P.rr(14, 34); c.beginPath(); c.moveTo(x0, -20); c.bezierCurveTo(x0 + P.rr(-200, 200), P.H * 0.05, x0 + P.rr(-300, 300), P.H * 0.12, x0 + P.rr(-400, 400), P.H * P.rr(0.02, 0.16)); c.stroke(); }
      for (let a = 0; a < 7; a++) { c.fillStyle = F.css(F.mix(P.cEsc, [30, 50, 28], 0.3), 0.6 - a * 0.06); for (let k = 0; k < 18; k++) { const x = P.rnd() * P.W, y = a * 12 + P.rr(-10, 20), r = P.rr(30, 80); c.beginPath(); c.ellipse(x, y, r, r * 0.45, 0, 0, Math.PI * 2); c.fill(); } }
      for (let k = 0; k < 6; k++) F.feixe(P, P.V0 + P.VW * P.rnd(), 60, 20, P.V0 + P.VW * P.rnd(), P.hz, 120, [240, 210, 120], 0.08);
      /* nuvens-elefante sobre o mar de nuvens */
      const luz = F.mix(F.rgb(P.Hr.nuvL), P.astro.cor, 0.35), sombra = F.mix(F.rgb(P.Hr.nuvE), P.cNev, 0.3);
      for (let e = 0; e < 2; e++) {
        const dir = e === 0 ? 1 : -1, x = P.V0 + P.VW * (e === 0 ? P.rr(0.15, 0.35) : P.rr(0.62, 0.82)), y = P.hz - P.rr(30, 60), s = P.rr(1, 1.4);
        const L = F.css(luz, 0.85), S = F.css(sombra, 0.85);
        c.fillStyle = S; for (const [dx, dy, r] of [[0, 0, 70], [-50, 10, 50], [50, 6, 55], [dir * 90, -26, 40]]) { c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); c.fill(); }
        for (const d of [-40, -14, 20, 46]) c.fillRect(x + d * s - 9 * s, y + 30 * s, 18 * s, 40 * s);
        c.strokeStyle = S; c.lineWidth = 16 * s; c.beginPath(); c.moveTo(x + dir * 110 * s, y - 20 * s); c.quadraticCurveTo(x + dir * 140 * s, y + 30 * s, x + dir * 118 * s, y + 60 * s); c.stroke();
        c.fillStyle = L; for (const [dx, dy, r] of [[0, -22, 54], [-46, -8, 36], [48, -14, 40], [dir * 92, -42, 28]]) { c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); c.fill(); }
        c.strokeStyle = F.css([240, 235, 220], 0.8); c.lineWidth = 3 * s; c.beginPath(); c.moveTo(x + dir * 100 * s, y - 6 * s); c.quadraticCurveTo(x + dir * 126 * s, y + 4 * s, x + dir * 134 * s, y - 14 * s); c.stroke();
        if (guerra) F.flamula(P, x - dir * 20 * s, y - 64 * s, 0.4 * s, S, F.css([150, 40, 30]));
      }
      /* palácios de nuvem com pináculos dourados */
      const px = P.V0 + P.VW * P.rr(0.42, 0.58), py = P.hz - 20; c.fillStyle = F.css(luz, 0.6); for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(px + (k - 2) * 34, py - k % 2 * 20, 40, 0, Math.PI * 2); c.fill(); }
      F.temploMontanha(P, px, py - 40, 60, 120, F.css(F.mix([220, 180, 90], luz, 0.3), 0.85));
      for (const d of [-90, 90]) F.temploMontanha(P, px + d, py - 20, 36, 70, F.css(F.mix([220, 180, 90], luz, 0.4), 0.7));
      if (guerra) { c.fillStyle = 'rgba(160,40,30,0.18)'; c.fillRect(0, 0, P.W, P.hz); }
    },
    /* Véu: o Mar de Cima (o céu é um mar visto por baixo, e a chuva é a espuma) e o monte de mármore entre as nuvens */
    grego(P) {
      const F = FUNDOS, c = P.c, y1 = P.H * 0.17, mar = F.mix([30, 46, 60], P.cZ, 0.4);
      const g = c.createLinearGradient(0, 0, 0, y1); g.addColorStop(0, F.css(F.mul(mar, 0.7))); g.addColorStop(1, F.css(F.mix(mar, P.cNev, 0.3)));
      c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.lineTo(P.W, 0); c.lineTo(P.W, y1); for (let x = P.W; x >= 0; x -= 20) c.lineTo(x, y1 + Math.sin(x * 0.02) * 6 + P.rr(-2, 2)); c.closePath(); c.fill();
      c.strokeStyle = F.css(F.mix(P.cNev, [230, 235, 240], 0.4), 0.3); c.lineWidth = 1; c.beginPath(); for (let k = 0; k < 40; k++) { const y = Math.pow(P.rnd(), 0.8) * y1, x = P.rnd() * P.W, l = P.rr(20, 80); c.moveTo(x, y); c.quadraticCurveTo(x + l / 2, y + 3, x + l, y); } c.stroke();
      c.strokeStyle = F.css([235, 240, 245], 0.45); c.lineWidth = 3; c.beginPath(); for (let x = 0; x <= P.W; x += 20) c[x ? 'lineTo' : 'moveTo'](x, y1 + Math.sin(x * 0.02) * 6 + 2); c.stroke();
      c.strokeStyle = F.css([210, 220, 230], 0.18); c.lineWidth = 1; c.beginPath(); for (let k = 0; k < 120; k++) { const x = P.rnd() * P.W, y = y1 + P.rr(0, P.hz - y1); c.moveTo(x, y); c.lineTo(x - 2, y + P.rr(8, 18)); } c.stroke();
      /* o monte de mármore com os templos em terraços */
      const x = P.V0 + P.VW * (P.rnd() < 0.5 ? P.rr(0.22, 0.34) : P.rr(0.66, 0.78)), yb = P.hz + 30, marmore = F.mix([190, 190, 184], P.cH, 0.35);
      c.fillStyle = F.css(F.mul(marmore, 0.8)); c.beginPath(); c.moveTo(x - 220, yb); c.lineTo(x - 90, yb - 190); c.lineTo(x - 30, yb - 230); c.lineTo(x + 40, yb - 220); c.lineTo(x + 110, yb - 160); c.lineTo(x + 230, yb); c.fill();
      for (const [dx, dy, w] of [[-60, -170, 90], [10, -222, 70], [80, -150, 80]]) F.temploClassico(P, x + dx, yb + dy, w, w * 0.62, F.css(marmore), { colunas: 6 });
      F.brilho(P, x, yb - 200, 160, F.mix(P.astro.cor, [255, 250, 240], 0.4), 0.2);
    },
    /* Jade: o céu redondo de nove terraços, ilhas-palácio flutuando, pontes de jade e o dragão de nuvem */
    chines(P) {
      const F = FUNDOS, c = P.c, jade = [96, 170, 130], cx = P.V0 + P.VW * 0.5;
      c.strokeStyle = F.css(jade, 0.1); c.lineWidth = 2; for (let k = 0; k < 9; k++) { c.beginPath(); c.ellipse(cx, P.H * 0.05, P.VW * (0.2 + k * 0.05), P.H * (0.06 + k * 0.012), 0, 0, Math.PI); c.stroke(); }
      const ilhas = [];
      for (let k = 0; k < 4; k++) {
        const x = P.V0 + P.VW * (0.14 + k * 0.24 + P.rr(-0.04, 0.04)), y = P.H * P.rr(0.18, 0.42), w = P.rr(70, 120), rocha = F.css(F.mix(P.cEsc, P.cNev, 0.25));
        c.fillStyle = rocha; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x - w * 0.4, y + w * 0.6, x, y + w * 1.1); c.quadraticCurveTo(x + w * 0.4, y + w * 0.5, x + w, y); c.closePath(); c.fill();
        c.strokeStyle = rocha; c.lineWidth = 1.2; c.beginPath(); for (let j = 0; j < 6; j++) { const rx = x + P.rr(-w * 0.6, w * 0.6); c.moveTo(rx, y + w * 0.3); c.lineTo(rx + P.rr(-6, 6), y + w * P.rr(0.6, 1.3)); } c.stroke();
        F.pagode(P, x, y + 2, w * 0.6, w * 1.3, F.css(F.mix(P.cEsc, [90, 40, 30], 0.3)), 3);
        ilhas.push([x, y]);
      }
      c.strokeStyle = F.css(jade, 0.85); c.lineWidth = 5; c.beginPath(); for (let k = 0; k < ilhas.length - 1; k++) { const [x0, y0] = ilhas[k], [x1, y1] = ilhas[k + 1]; c.moveTo(x0 + 40, y0); c.quadraticCurveTo((x0 + x1) / 2, Math.min(y0, y1) - 60, x1 - 40, y1); } c.stroke();
      /* o dragão de nuvem: corpo de tufos ao longo de uma onda, cristas, cabeça de chifres */
      const luz = F.mix(F.rgb(P.Hr.nuvL), P.astro.cor, 0.3), sp = F.bolha(P, luz), y0 = P.H * P.rr(0.12, 0.2), fase = P.rr(0, 6);
      for (let k = 0; k < 60; k++) { const t = k / 59, x = P.V0 + P.VW * (0.05 + t * 0.9), y = y0 + Math.sin(t * 9 + fase) * 40, r = 26 * (0.4 + Math.sin(t * Math.PI) * 0.8); c.globalAlpha = 0.55; c.drawImage(sp, x - r, y - r, r * 2, r * 2); if (k % 4 === 0) { c.globalAlpha = 0.5; c.fillStyle = F.css(luz); c.beginPath(); c.moveTo(x - 6, y - r * 0.6); c.lineTo(x, y - r * 1.3); c.lineTo(x + 6, y - r * 0.6); c.fill(); } }
      c.globalAlpha = 1;
      const hx = P.V0 + P.VW * 0.95, hy = y0 + Math.sin(9 + fase) * 40; c.fillStyle = F.css(luz, 0.7); c.beginPath(); c.ellipse(hx, hy, 34, 20, 0, 0, Math.PI * 2); c.fill(); c.strokeStyle = F.css(luz, 0.7); c.lineWidth = 3; c.beginPath(); c.moveTo(hx - 10, hy - 16); c.quadraticCurveTo(hx - 20, hy - 46, hx - 40, hy - 50); c.moveTo(hx + 4, hy - 18); c.quadraticCurveTo(hx, hy - 50, hx - 16, hy - 60); c.moveTo(hx + 30, hy + 4); c.quadraticCurveTo(hx + 60, hy + 20, hx + 70, hy + 50); c.stroke();
      c.fillStyle = 'rgba(255,200,120,0.85)'; c.beginPath(); c.arc(hx + 12, hy - 4, 3, 0, Math.PI * 2); c.fill();
    },
    /* a Marca: sem estrelas, névoa e corvos (os corvos vêm no plano da frente) */
    bruma(P) { const F = FUNDOS; F.corvos(P, 60, P.W / 2, P.H * 0.3, P.VW * 0.6, P.H * 0.25, 0.9, F.css(F.mix(P.cEsc, P.cNev, 0.4))); for (let k = 0; k < 3; k++) F.forca(P, P.V0 + P.VW * P.rr(0.1, 0.9), P.hz + P.rr(10, 40), 0.3, P.css(0.4)); },
    /* o Limiar: o vazio; pedras e ossos boiando, e o alto da torre de ossos lá embaixo */
    limiar(P) {
      const F = FUNDOS, c = P.c; c.fillStyle = 'rgba(6,4,8,0.55)'; c.fillRect(0, 0, P.W, P.H);
      for (let k = 0; k < 30; k++) { const x = P.rnd() * P.W, y = P.H * P.rr(0.05, 0.7), r = P.rr(2, 12); c.fillStyle = F.css(P.cor(0.3)); c.beginPath(); c.moveTo(x - r, y); c.lineTo(x, y - r * 0.8); c.lineTo(x + r, y + r * 0.2); c.lineTo(x - r * 0.2, y + r); c.fill(); }
      F.torreOssos(P, P.vort ? P.vort.x : P.W / 2, P.H, P.H * 0.55, 60);
    }
  },
  /* ---------- Alto: o topo da torre, do campanário, da muralha ou do telhado ----------
     o céu e a região até o horizonte (com o marco do reino), o lugar visto de cima e, perto, as ameias,
     o sino ou o beiral do reino */
  altoTopo(P) {
    const F = FUNDOS, c = P.c, H = P.H, v = P.variante;
    F.ceu(P); F.estrelas(P); if (P.pais.ceu) P.pais.ceu(P); F.astro(P); F.nuvens(P);
    F.plano(P, 'longe');
    P.vazio = true;
    if (P.pais.fundo) P.pais.fundo(P);
    F.plano(P, 'meio');
    F.halo(P);
    F.telhadosDeCima(P);
    F.plano(P, 'frente');
    (F.ALTO[v] || F.ALTO.torre)(P);
  },
  /* os telhados do lugar vistos do alto, fiada por fiada até perto */
  telhadosDeCima(P) {
    const F = FUNDOS, c = P.c, H = P.H, W = P.W, kr = P.kr, y0 = P.chaoY - 6, y1 = H * 0.98, luz = 0.25 + P.luz * 0.45;
    const povo = !['estrada', 'campo', 'ermo', 'mar', 'marco', 'caverna', 'forca', 'campo_batalha', 'ponte'].includes(P.tipo);
    const g = c.createLinearGradient(0, y0, 0, H); g.addColorStop(0, F.css(F.mix(F.mul(F.rgb(P.R.solo || '#2a2a2a'), luz), P.cNev, 0.4))); g.addColorStop(1, F.css(F.mul(F.rgb(P.R.solo || '#2a2a2a'), luz * 0.7)));
    c.fillStyle = g; c.fillRect(0, y0, W, H - y0);
    F.opaco(P, y0);
    if (!povo) { F.neblina(P, y0 + 10, 40, 0.5); return; }
    const telha = { romano: [130, 62, 44], egipcio: [170, 150, 116], grego: [170, 168, 160], chines: [60, 56, 58], indiano: [140, 100, 70] }[kr] || [70, 64, 60];
    for (let r = 0; r < 14; r++) {
      const t = r / 13, y = y0 + (y1 - y0) * Math.pow(t, 1.35), s = 0.35 + t * 2.4, passo = 70 * s;
      for (let x = -passo + P.rnd() * passo; x < W + passo; x += passo * P.rr(0.8, 1.3)) {
        if (P.rnd() < 0.14) continue;
        const w = passo * P.rr(0.6, 0.9), h = 20 * s, k = luz * P.rr(0.8, 1.15), cor = F.css(F.mix(F.mul(telha, k), P.cNev, 0.35 * (1 - t)));
        c.fillStyle = cor;
        if (kr === 'egipcio' || kr === 'grego') { c.fillRect(x, y - h * 0.4, w, h * 0.6); c.fillStyle = F.css(F.mul(telha, k * 0.6)); c.fillRect(x, y + h * 0.2, w, h * 0.5); if (kr === 'grego' && P.rnd() < 0.15) { c.fillStyle = F.css(F.mul([70, 90, 120], k + 0.2)); c.beginPath(); c.arc(x + w / 2, y - h * 0.4, w * 0.22, Math.PI, 0); c.fill(); } }
        else if (kr === 'chines') F.telhadoChines(P, x + w / 2, y + h * 0.4, w, cor);
        else if (kr === 'indiano' && P.rnd() < 0.2) { c.beginPath(); c.arc(x + w / 2, y, w * 0.3, Math.PI, 0); c.fill(); c.fillRect(x + w * 0.2, y, w * 0.6, h * 0.6); }
        else { c.beginPath(); c.moveTo(x, y + h * 0.5); c.lineTo(x + w * 0.5, y - h * (kr === 'romano' ? 0.35 : 0.9)); c.lineTo(x + w, y + h * 0.5); c.fill(); c.fillStyle = F.css(F.mul(telha, k * 0.55)); c.fillRect(x, y + h * 0.5, w, h * 0.5); }
        if (P.acesas > 0 && P.rnd() < 0.18) { c.fillStyle = F.css(P.R.luzes || [236, 158, 78], 0.8); c.fillRect(x + w * 0.3, y + h * 0.6, 2 * s, 2 * s); F.brilho(P, x + w * 0.3, y + h * 0.7, 10 * s, P.R.luzes || [236, 158, 78], 0.3); }
        if (P.rnd() < 0.04) F.fumaca(P, x + w / 2, y - h, 60 * s, F.mix(P.cNev, P.cEsc, 0.3), 0.14, 0.4 * s, 0.4);
      }
    }
    F.neblina(P, y0 + 14, 40, 0.5);
  },
  ALTO: {
    /* a muralha: ameias no estilo do reino, um estandarte e o vigia */
    muralha(P) {
      const F = FUNDOS, c = P.c, kr = P.kr, H = P.H, m = F.materialDe(P), cor = F.css(F.mix(F.mul(m.pedra, 0.2 + P.luz * 0.2), P.cEsc, 0.5)), topo = H * 0.8, alt = H * 0.13;
      c.fillStyle = cor; c.fillRect(0, topo, P.W, H - topo);
      for (let x = P.V0 - 40; x < P.V0 + P.VW + 40; x += 130) {
        c.beginPath();
        if (kr === 'chines') { c.rect(x, topo - alt * 0.6, 70, alt * 0.6); }
        else if (kr === 'egipcio') { c.moveTo(x, topo); c.lineTo(x, topo - alt * 0.6); c.arc(x + 35, topo - alt * 0.6, 35, Math.PI, 0); c.lineTo(x + 70, topo); }
        else if (kr === 'indiano') { c.moveTo(x, topo); c.lineTo(x, topo - alt * 0.5); c.quadraticCurveTo(x + 10, topo - alt * 1.1, x + 35, topo - alt * 1.2); c.quadraticCurveTo(x + 60, topo - alt * 1.1, x + 70, topo - alt * 0.5); c.lineTo(x + 70, topo); }
        else c.rect(x, topo - alt, 70, alt);
        c.fill();
        if (!kr || kr === 'romano') { c.fillStyle = F.css(F.mul(P.cEsc, 0.4)); c.fillRect(x + 32, topo - alt * 0.75, 6, alt * 0.5); c.fillStyle = cor; }
      }
      c.strokeStyle = F.css(F.mix(F.mul(m.pedra, 0.4 + P.luz * 0.3), P.astro.cor, 0.2), 0.35); c.lineWidth = 2; c.beginPath(); c.moveTo(0, topo); c.lineTo(P.W, topo); c.stroke();
      if (kr === 'chines') { const x = P.V0 + P.VW * (P.rnd() < 0.5 ? 0.08 : 0.92); c.fillStyle = cor; c.fillRect(x - 60, topo - 150, 120, 150); F.telhadoChines(P, x, topo - 146, 200, cor); F.telhadoChines(P, x, topo - 200, 150, cor); }
      const sd = P.lado(), bx = P.V0 + P.VW * (sd < 0 ? 0.16 : 0.84);
      if (kr === 'romano') F.estandarteAguia(P, bx, topo, 1.6, cor, F.css(F.mul(m.pano, 0.5 + P.luz * 0.4)));
      else if (kr === 'indiano') F.flamula(P, bx, topo, 1.4, cor, F.css(F.mul(m.pano, 0.5 + P.luz * 0.4)));
      else F.estandarte(P, bx, topo, 1.6, cor, F.css(F.mul(m.pano, 0.5 + P.luz * 0.4)));
      const gx = bx - sd * 140; F.pessoa(P, gx, topo + 4, 2.4, cor, 'capa'); c.fillStyle = cor; c.fillRect(gx + 14, topo - 190, 3, 194);
    },
    /* o topo da torre: parapeito em curva, braseiro aceso e o marco do reino na quina */
    torre(P) {
      const F = FUNDOS, c = P.c, kr = P.kr, H = P.H, m = F.materialDe(P), cor = F.css(F.mix(F.mul(m.pedra, 0.2 + P.luz * 0.2), P.cEsc, 0.5)), cx = P.V0 + P.VW * 0.5;
      c.fillStyle = cor; c.beginPath(); c.moveTo(-10, H); c.lineTo(-10, H * 0.82); c.quadraticCurveTo(cx, H * 0.7, P.W + 10, H * 0.82); c.lineTo(P.W + 10, H); c.fill();
      for (let k = -6; k <= 6; k++) { const t = k / 6, x = cx + t * P.VW * 0.62, y = H * 0.76 + t * t * H * 0.08, w = 60 - Math.abs(t) * 10; if (kr === 'egipcio' || kr === 'grego') continue; c.fillRect(x - w / 2, y - 50, w, 52); }
      const sd = P.lado(), bx = P.V0 + P.VW * (sd < 0 ? 0.18 : 0.82), by = H * 0.8;
      c.fillStyle = cor; c.beginPath(); c.moveTo(bx - 30, by); c.lineTo(bx + 30, by); c.lineTo(bx + 18, by + 40); c.lineTo(bx - 18, by + 40); c.fill();
      F.brilho(P, bx, by - 10, 200, [255, 140, 60], 0.5); c.fillStyle = 'rgba(255,170,80,0.9)'; for (let k = 0; k < 5; k++) { const fx = bx + (k - 2) * 9; c.beginPath(); c.moveTo(fx - 6, by); c.quadraticCurveTo(fx, by - P.rr(30, 60), fx + 6, by); c.fill(); }
      P.fogo = { x: bx, y: by - 10, s: 0.8 };
      if (kr === 'chines') F.telhadoChines(P, P.V0 + P.VW * (sd < 0 ? 0.92 : 0.08), 40, 520, cor);
      else if (kr === 'romano') F.aguia(P, P.V0 + P.VW * (sd < 0 ? 0.9 : 0.1), H * 0.74, 2.4, cor);
      else if (kr === 'egipcio') F.obelisco(P, P.V0 + P.VW * (sd < 0 ? 0.92 : 0.08), H * 0.84, 40, 360, cor);
    },
    /* o campanário: a abertura no estilo do reino emoldurando a vista, e o sino (ou o gongo) pendurado */
    campanario(P) {
      const F = FUNDOS, c = P.c, kr = P.kr, H = P.H, m = F.materialDe(P), cor = F.css(F.mix(F.mul(m.pedra, 0.18 + P.luz * 0.18), P.cEsc, 0.55)), cx = P.V0 + P.VW * 0.5;
      const p = new Path2D(); p.rect(-10, -10, P.W + 20, H + 20); F.poli(p, F.secao(F.formaReino(kr), P.V0 + P.VW * 0.22, P.V0 + P.VW * 0.78, H * 0.03, H * 0.86));
      c.fillStyle = cor; c.fill(p, 'evenodd');
      c.fillRect(0, H * 0.86, P.W, H * 0.14);
      /* colunelos e a borda da abertura pegando a luz de fora */
      c.strokeStyle = F.css(F.mix(F.mul(m.pedra, 0.3 + P.luz * 0.3), P.astro.cor, 0.25), 0.45); c.lineWidth = 3; c.stroke(new Path2D((() => { const q = new Path2D(); F.poli(q, F.secao(F.formaReino(kr), P.V0 + P.VW * 0.22, P.V0 + P.VW * 0.78, H * 0.03, H * 0.86)); return q; })()));
      const bronze = F.mix([96, 74, 44], P.astro.cor, 0.15 * P.luz), by = H * 0.08, s = 1.6;
      const bg = c.createLinearGradient(cx - 50 * s, 0, cx + 50 * s, 0); bg.addColorStop(0, F.css(F.mul(bronze, 0.25 + P.luz * 0.2))); bg.addColorStop(0.65, F.css(F.mul(bronze, 0.45 + P.luz * 0.45))); bg.addColorStop(1, F.css(F.mul(bronze, 0.2 + P.luz * 0.15)));
      const bcor = bg;
      c.strokeStyle = cor; c.lineWidth = 14; c.beginPath(); c.moveTo(cx - 200, by); c.lineTo(cx + 200, by); c.stroke();
      c.fillStyle = bcor;
      if (kr === 'egipcio') { c.beginPath(); c.arc(cx, by + 120, 70, 0, Math.PI * 2); c.fill(); c.strokeStyle = F.css(F.mix(bronze, [255, 220, 150], 0.4), 0.4); c.lineWidth = 3; c.beginPath(); c.arc(cx, by + 120, 50, 0, Math.PI * 2); c.stroke(); c.strokeStyle = cor; c.lineWidth = 3; c.beginPath(); c.moveTo(cx, by); c.lineTo(cx, by + 50); c.stroke(); }
      else if (kr === 'chines') { const q = 1.05; c.beginPath(); c.moveTo(cx - 30 * q, by + 24 * q); c.quadraticCurveTo(cx - 34 * q, by + 80 * q, cx - 44 * q, by + 122 * q); c.lineTo(cx + 44 * q, by + 122 * q); c.quadraticCurveTo(cx + 34 * q, by + 80 * q, cx + 30 * q, by + 24 * q); c.quadraticCurveTo(cx, by + 10 * q, cx - 30 * q, by + 24 * q); c.fill(); c.fillRect(cx - 6 * q, by, 12 * q, 18 * q); c.fillStyle = F.css(F.mul(bronze, 0.22)); for (let k = 0; k < 3; k++) for (let j = 0; j < 4; j++) c.fillRect(cx - 24 * q + j * 14 * q, by + 34 * q + k * 14 * q, 5 * q, 5 * q); c.fillRect(cx - 42 * q, by + 104 * q, 84 * q, 3 * q); c.strokeStyle = cor; c.lineWidth = 16; c.beginPath(); c.moveTo(cx + 140, by + 150); c.lineTo(cx + 260, by + 150); c.stroke(); F.telhadoChines(P, cx, by - 4, P.VW * 0.9, cor); }
      else if (kr === 'indiano') { for (let k = -2; k <= 2; k++) { const x = cx + k * 70, h = 40 + (2 - Math.abs(k)) * 20; c.fillStyle = bcor; c.beginPath(); c.moveTo(x, by + h - 30); c.quadraticCurveTo(x - 22, by + h - 20, x - 24, by + h + 22); c.lineTo(x + 24, by + h + 22); c.quadraticCurveTo(x + 22, by + h - 20, x, by + h - 30); c.fill(); c.strokeStyle = cor; c.lineWidth = 2; c.beginPath(); c.moveTo(x, by); c.lineTo(x, by + h - 30); c.stroke(); } }
      else { c.beginPath(); c.moveTo(cx - 20 * s, by + 10 * s); c.quadraticCurveTo(cx - 34 * s, by + 40 * s, cx - 36 * s, by + 80 * s); c.lineTo(cx - 52 * s, by + 96 * s); c.lineTo(cx + 52 * s, by + 96 * s); c.lineTo(cx + 36 * s, by + 80 * s); c.quadraticCurveTo(cx + 34 * s, by + 40 * s, cx + 20 * s, by + 10 * s); c.closePath(); c.fill(); c.fillRect(cx - 8 * s, by - 2 * s, 16 * s, 14 * s); c.strokeStyle = F.css(F.mix(bronze, P.astro.cor, 0.5), 0.35); c.lineWidth = 3; c.beginPath(); c.moveTo(cx + 26 * s, by + 30 * s); c.quadraticCurveTo(cx + 36 * s, by + 70 * s, cx + 44 * s, by + 92 * s); c.stroke(); c.strokeStyle = cor; c.lineWidth = 2; c.beginPath(); c.moveTo(cx + 6, by + 96 * s); c.lineTo(cx + 30, H * 0.86); c.stroke(); }
    },
    /* o telhado: telhas no estilo do reino, chaminé fumegando, um gato (ou uma gárgula) na cumeeira */
    telhado(P) {
      const F = FUNDOS, c = P.c, kr = P.kr, H = P.H, m = F.materialDe(P), telha = { romano: [120, 56, 40], chines: [50, 46, 50] }[kr] || F.mix(m.pedra, [60, 50, 44], 0.4), cor = F.mix(F.mul(telha, 0.2 + P.luz * 0.25), P.cEsc, 0.4);
      const y0 = H * 0.8, plano = kr === 'egipcio' || kr === 'grego';
      c.fillStyle = F.css(cor); c.fillRect(0, y0, P.W, H - y0);
      if (plano) {
        c.fillStyle = F.css(F.mul(cor, 1.3)); c.fillRect(0, y0 - 24, P.W, 26);
        for (let k = 0; k < 4; k++) F.anforas(P, P.V0 + P.VW * P.rr(0.1, 0.9), y0 - 22, 2, 2.2, F.css(F.mul(cor, 0.8)));
        if (kr === 'egipcio') { const x = P.V0 + P.VW * P.rr(0.1, 0.3); c.fillStyle = F.css(F.mul([150, 60, 40], 0.3 + P.luz * 0.4)); c.beginPath(); c.moveTo(x, y0 - 110); c.lineTo(x + 260, y0 - 120); c.lineTo(x + 250, y0 - 80); c.lineTo(x + 10, y0 - 76); c.fill(); c.fillStyle = F.css(cor); c.fillRect(x, y0 - 110, 5, 90); c.fillRect(x + 248, y0 - 118, 5, 96); }
      } else {
        c.strokeStyle = F.css(F.mul(cor, 0.6)); c.lineWidth = 2; c.beginPath(); for (let k = 0; k < 6; k++) { const y = y0 + k * 18; for (let x = (k % 2) * 20; x < P.W; x += 40) { c.moveTo(x, y + 14); c.quadraticCurveTo(x + 20, y - 2, x + 40, y + 14); } } c.stroke();
        c.fillStyle = F.css(F.mul(cor, 1.2)); c.fillRect(0, y0 - 8, P.W, 10);
        if (kr === 'chines') { const x = P.V0 + P.VW * (P.rnd() < 0.5 ? 0.08 : 0.92); c.fillStyle = F.css(cor); c.beginPath(); c.moveTo(x - 140, y0 - 4); c.quadraticCurveTo(x - 40, y0 - 10, x, y0 - 70); c.lineTo(x + 10, y0 - 60); c.quadraticCurveTo(x - 20, y0 + 4, x + 140, y0 + 2); c.fill(); for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(x - 30 - k * 26, y0 - 18 + k * 3, 7, 9, 0, 0, Math.PI * 2); c.fill(); } }
      }
      const sd = P.lado(), chx = P.V0 + P.VW * (sd < 0 ? 0.2 : 0.8);
      if (!plano && kr !== 'chines') { c.fillStyle = F.css(F.mul(cor, 0.9)); c.fillRect(chx - 30, y0 - 120, 60, 124); c.fillRect(chx - 36, y0 - 128, 72, 10); F.fumaca(P, chx, y0 - 130, 260, F.mix(P.cNev, P.cEsc, 0.3), 0.3, 1.2, 0.5); }
      if (kr === 'indiano') { const x = P.V0 + P.VW * (sd < 0 ? 0.85 : 0.15); c.fillStyle = F.css(F.mul(cor, 1.1)); for (const d of [-40, 40]) c.fillRect(x + d - 5, y0 - 120, 10, 120); c.beginPath(); c.arc(x, y0 - 120, 56, Math.PI, 0); c.fill(); c.fillRect(x - 2, y0 - 200, 4, 26); }
      /* o gato na cumeeira (ou a gárgula, na Marca) */
      const gx = P.V0 + P.VW * (sd < 0 ? 0.7 : 0.3), gy = y0 - (plano ? 24 : 8), gc = F.css(F.mul(P.cEsc, 0.6));
      c.fillStyle = gc; c.beginPath(); c.ellipse(gx, gy - 16, 20, 15, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(gx + 18, gy - 34, 9, 8, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.moveTo(gx + 12, gy - 40); c.lineTo(gx + 14, gy - 50); c.lineTo(gx + 18, gy - 41); c.moveTo(gx + 20, gy - 41); c.lineTo(gx + 25, gy - 50); c.lineTo(gx + 26, gy - 38); c.fill();
      c.strokeStyle = gc; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(gx - 18, gy - 8); c.quadraticCurveTo(gx - 44, gy - 4, gx - 40, gy - 34); c.stroke();
    }
  },
  /* a cidade secreta debaixo da região (REINOS_BAIXO, de js/culturas_4.js, se existir; senão, o mapa interno):
     id, nome, cor da luz e a partícula do ar. A luz sai de cidades[*].ambiente.luz quando há texto. */
  BAIXO_REG: { durnhal: 'antro', terra_magra: 'antro', vale_putrido: 'antro', sahrim: 'natrao', cinzal: 'natrao', aelvarin: 'kundavar', planicie_rubra: 'kundavar', mares_cinzentas: 'catabase', ermo_branco: 'lanterna', brumafunda: 'cova', limiar: 'semdata' },
  BAIXO_LUZ: { antro: [255, 160, 80], natrao: [255, 200, 120], kundavar: [110, 170, 255], catabase: [110, 225, 190], lanterna: [255, 120, 70], cova: [160, 190, 255], semdata: [230, 80, 50] },
  cidadeBaixo(reg) {
    const F = FUNDOS; let id = F.BAIXO_REG[reg] || null, n = '', txt = '';
    try {
      if (typeof REINOS_BAIXO !== 'undefined' && REINOS_BAIXO && REINOS_BAIXO.cidades) {
        const l = Object.values(REINOS_BAIXO.cidades).filter(cc => cc && Array.isArray(cc.regioes) && cc.regioes.includes(reg));
        if (l.length) { const cc = l[0]; if (F.BAIXO_LUZ[cc.id]) id = cc.id; n = cc.n || ''; txt = F.semAcento([cc.desc, cc.ambiente && cc.ambiente.luz].filter(x => typeof x === 'string').join(' ')); }
      }
    } catch (e) { /* sem o Compêndio: o mapa interno */ }
    if (!id) id = 'cova';
    let luz = F.BAIXO_LUZ[id];
    if (txt) { if (/fung|alga|joia/.test(txt) && id !== 'lanterna') luz = F.mix(luz, [110, 200, 230], 0.3); if (/fogo-fatuo|fogo fatuo/.test(txt)) luz = F.mix(luz, [160, 190, 255], 0.3); }
    return { id, n, luz, part: id === 'kundavar' || id === 'catabase' || id === 'lanterna' ? 'esporos' : 'fogofatuo' };
  },
  /* o que cada cidade secreta tem de seu (desenhado sobre a caverna comum) */
  BAIXO: {
    /* o Antro: catacumbas de nichos, ruas que são trilhos de vagonete, grutas pintadas de estrelas, forja vazando pelas fendas */
    antro(P, a) {
      const F = FUNDOS, c = P.c;
      c.fillStyle = 'rgba(240,200,110,0.55)'; for (let k = 0; k < 60; k++) { const x = P.rnd() * P.W, y = a.teto(x) - P.rr(10, 80); if (y > 4) c.fillRect(x, y, 2, 2); }
      c.globalCompositeOperation = 'lighter'; c.strokeStyle = 'rgba(255,120,40,0.35)'; c.lineWidth = 2; c.beginPath(); for (let k = 0; k < 5; k++) { let x = P.rnd() * P.W, y = a.teto(x) - 20; c.moveTo(x, y); for (let j = 0; j < 4; j++) { x += P.rr(-20, 20); y -= P.rr(8, 20); c.lineTo(x, y); } } c.stroke(); c.globalCompositeOperation = 'source-over';
      a.trilhos = true;
    },
    /* Natrão: túmulos-capela de portas falsas pintadas, vasos de vidro até o teto, um raio de sol passado de espelho em espelho */
    natrao(P, a) {
      const F = FUNDOS, c = P.c, x0 = a.cx + P.rr(-200, 200);
      F.feixe(P, x0, -10, 10, x0 + 160, P.H * 0.46, 26, [255, 230, 170], 0.5);
      for (const [x, y] of [[x0 + 160, P.H * 0.46], [x0 - 120, P.H * 0.36]]) { c.fillStyle = 'rgba(255,235,190,0.85)'; c.beginPath(); c.ellipse(x, y, 7, 10, 0.3, 0, Math.PI * 2); c.fill(); F.brilho(P, x, y, 60, [255, 220, 150], 0.5); }
      F.feixe(P, x0 + 160, P.H * 0.46, 8, x0 - 120, P.H * 0.36, 8, [255, 230, 170], 0.35);
      a.fachada = 'portafalsa';
    },
    /* Kundavar: raízes ocas que descem do teto, lago escuro com flores que brilham, serpentes de muitas cabeças nas paredes */
    kundavar(P, a) {
      const F = FUNDOS, c = P.c;
      for (let k = 0; k < 4; k++) { const x = P.V0 + P.VW * P.rr(0.28, 0.72), w = P.rr(26, 60), cor = F.css(F.mix(F.mul(a.rocha, 1.2), [60, 50, 34], 0.5)); c.strokeStyle = cor; c.lineCap = 'round'; c.lineWidth = w; c.beginPath(); c.moveTo(x, a.teto(x) - 10); c.bezierCurveTo(x + P.rr(-80, 80), P.H * 0.25, x + P.rr(-80, 80), P.H * 0.4, x + P.rr(-40, 40), P.H * 0.64); c.stroke(); for (let j = 0; j < 3; j++) { const y = P.H * P.rr(0.2, 0.5); c.fillStyle = F.css(a.luz, 0.6); c.beginPath(); c.ellipse(x, y, w * 0.18, w * 0.26, 0, 0, Math.PI * 2); c.fill(); F.brilho(P, x, y, w, a.luz, 0.3); } }
      a.lago = [110, 170, 255];
      a.fachada = 'serpente';
    },
    /* Catábase: salões de coral branco, colunas dos templos afogados saindo da água, o teatro onde a maré sobe */
    catabase(P, a) {
      const F = FUNDOS, c = P.c, cor = F.css(F.mix(F.mul(a.rocha, 1.4), [180, 190, 185], 0.25));
      for (let k = 0; k < 7; k++) { const x = P.V0 + P.VW * P.rr(0.3, 0.7), h = P.rr(60, 160), y = P.H * 0.64; c.fillStyle = cor; c.fillRect(x - 9, y - h, 18, h); c.fillRect(x - 13, y - h - 7, 26, 7); }
      const tx = a.cx, ty = P.H * 0.66; c.strokeStyle = cor; c.lineWidth = 3; c.beginPath(); for (let k = 0; k < 6; k++) { c.moveTo(tx - 60 - k * 26, ty + k * 4); c.quadraticCurveTo(tx, ty - 20 + k * 6, tx + 60 + k * 26, ty + k * 4); } c.stroke();
      a.lago = [80, 190, 170];
    },
    /* Lanterna Funda: gelo azul, pavilhões de telhado curvo esculpidos no gelo, pontes de nove voltas, lanternas de papel */
    lanterna(P, a) {
      const F = FUNDOS, c = P.c, gelo = F.css([150, 190, 215], 0.6);
      F.brilho(P, a.cx, 20, P.VW * 0.4, [120, 230, 170], 0.18);
      for (let k = 0; k < 4; k++) { const x = P.V0 + P.VW * P.rr(0.3, 0.7), y = P.H * P.rr(0.44, 0.56), w = P.rr(50, 90); c.fillStyle = gelo; c.fillRect(x - w * 0.35, y - w * 0.4, w * 0.7, w * 0.4); F.telhadoChines(P, x, y - w * 0.38, w, gelo); F.brilho(P, x, y - w * 0.2, 30, [255, 140, 80], 0.5); }
      const y = P.H * 0.5; c.strokeStyle = gelo; c.lineWidth = 3; c.beginPath(); let x = P.V0 + P.VW * 0.3; c.moveTo(x, y); for (let k = 0; k < 9; k++) { x += P.VW * 0.045; c.lineTo(x, y + (k % 2 ? -12 : 12)); } c.stroke();
      F.lanternas(P, P.V0 + P.VW * 0.25, P.V0 + P.VW * 0.75, P.H * 0.3, 11, 1.3);
      a.fachada = 'gelo';
    },
    /* a Cova dos Mil Pregos: turfa e osso escorados com tábuas de caixão, passarelas sobre água, a capela afundada */
    cova(P, a) {
      const F = FUNDOS, c = P.c, cor = F.css(F.mix(F.mul(a.rocha, 1.2), [70, 56, 40], 0.5)), x = a.cx + P.rr(-120, 120), y = P.H * 0.66;
      c.save(); c.translate(x, y); c.rotate(P.rr(-0.18, 0.18)); c.fillStyle = cor; c.fillRect(-60, -70, 120, 70); c.beginPath(); c.moveTo(-66, -70); c.lineTo(0, -120); c.lineTo(66, -70); c.fill(); c.fillRect(-6, -170, 12, 54); c.fillStyle = F.css(a.luz, 0.6); c.fillRect(-8, -54, 16, 26); c.restore();
      F.brilho(P, x, y - 40, 80, a.luz, 0.35);
      c.strokeStyle = cor; c.lineWidth = 4; c.beginPath(); for (let k = 0; k < 3; k++) { const yy = P.H * (0.6 + k * 0.03); c.moveTo(P.V0 + P.VW * 0.25, yy); c.lineTo(P.V0 + P.VW * 0.75, yy + P.rr(-6, 6)); } c.stroke();
      for (let k = 0; k < 8; k++) { const bx = P.V0 + P.VW * P.rr(0.3, 0.7), by = P.H * P.rr(0.5, 0.62); c.fillStyle = 'rgba(180,205,255,0.7)'; c.fillRect(bx - 2, by - 6, 4, 7); F.brilho(P, bx, by - 3, 16, a.luz, 0.5); }
      a.lago = [40, 50, 44];
      a.fachada = 'prego';
    },
    /* Sem-Data: casas de cabeça para baixo, o chão delas é o teto, panelas no fogo e ninguém dentro; o chão quente */
    semdata(P, a) {
      const F = FUNDOS, c = P.c, cor = F.css(F.mix(F.mul(a.rocha, 1.3), [120, 110, 100], 0.2));
      for (let k = 0; k < 9; k++) { const x = P.V0 + P.VW * P.rr(0.25, 0.75), y = a.teto(x) - 4, w = P.rr(40, 80); F.invertido(P, y, () => { F.casa(P, x - w / 2, y, w, w * 0.6, cor, { telhado: 'agudo' }); }); const jx = x + P.rr(-10, 10), jy = y + w * 0.3; c.fillStyle = 'rgba(255,140,70,0.8)'; c.fillRect(jx - 3, jy, 6, 6); F.brilho(P, jx, jy + 3, 24, [255, 140, 70], 0.4); }
      F.brilho(P, a.cx, P.H, P.VW * 0.5, [200, 60, 40], 0.35);
    }
  },
  /* desenha fn de cabeça para baixo, pendurado na linha y (a arquitetura do reino pervertida no teto da caverna) */
  invertido(P, y, fn) { const c = P.c; c.save(); c.translate(0, 2 * y); c.scale(1, -1); fn(); c.restore(); },
  /* ---------- Abismo: as cidades secretas do Mundo de Baixo ----------
     caverna imensa; cidade esculpida nas paredes; templos aos deuses apagados; a arquitetura do reino
     pendurada de cabeça para baixo no teto; luz fria de fungo ou de fogo-fátuo; escadarias que descem
     para a névoa; e lá embaixo, quase invisível, uma curva de escamas douradas */
  abismo(P) {
    const F = FUNDOS, c = P.c, W = P.W, H = P.H, v = P.variante, kr = P.kr;
    const cb = F.cidadeBaixo(P.reg), fria = cb.luz, lim = P.reg === 'limiar';
    const rocha = F.mix(F.rgb(P.R.chao || '#100e0d'), [40, 44, 50], 0.5), cx = P.V0 + P.VW * (0.5 + P.rr(-0.06, 0.06));
    /* céu da caverna: escuro, com o brilho frio da névoa lá no meio */
    let gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, F.css(F.mul(rocha, 0.4))); gr.addColorStop(0.55, F.css(F.mix(F.mul(rocha, 0.8), fria, 0.18))); gr.addColorStop(1, F.css(F.mul(rocha, 0.3)));
    c.fillStyle = gr; c.fillRect(0, 0, W, H);
    F.brilho(P, cx, H * 0.6, P.VW * 0.5, fria, 0.16, true);
    /* a parede do fundo, longe: massas de rocha com nichos acesos */
    const fundo = F.camada(P, { forma: 'serra', y: H * 0.52, amp: 160, freq: 2.2, d: 0.2, rgb: F.mix(F.mul(rocha, 1.2), fria, 0.12), nevoa: 0.3, borda: 0.12 });
    for (let k = 0; k < 40; k++) { const x = P.rnd() * W, y = fundo.em(x) + P.rr(10, 140); if (y > H * 0.62) continue; c.fillStyle = F.css(fria, P.rr(0.2, 0.6)); c.fillRect(x, y, 2, 3); }
    F.neblina(P, H * 0.58, 120, 0.35, F.mix(fria, P.cNev, 0.5));
    F.plano(P, 'longe');
    /* o teto: estalactites imensas e, pendurada nele, a arquitetura do reino virada */
    const ys = F.perfil(P, { forma: 'serra', y: -10, amp: -150, freq: 3, pot: 1.4 }), teto = F.linha(ys);
    const corTeto = F.mul(rocha, 0.7);
    c.fillStyle = F.css(corTeto); c.beginPath(); c.moveTo(0, -2); for (let i = 0; i < ys.length; i++) c.lineTo(i * 4, ys[i]); c.lineTo(W, -2); c.closePath(); c.fill();
    for (let k = 0; k < 14; k++) { const x = P.rnd() * W, y0 = teto(x) - 4, w = P.rr(14, 60), h = P.rr(40, 160); c.beginPath(); c.moveTo(x - w / 2, y0); c.quadraticCurveTo(x - w * 0.15, y0 + h * 0.6, x, y0 + h); c.quadraticCurveTo(x + w * 0.15, y0 + h * 0.6, x + w / 2, y0); c.fill(); }
    const pend = F.css(F.mix(corTeto, fria, 0.1)), ancora = x => teto(x) - 6;
    for (let k = 0; k < 2; k++) {
      const x = P.V0 + P.VW * (k === 0 ? P.rr(0.15, 0.35) : P.rr(0.65, 0.85)), y = ancora(x);
      F.invertido(P, y, () => {
        if (kr === 'egipcio') { F.piramide(P, x, y, 260, 170, F.mix(F.mul(corTeto, 0.8), fria, 0.05)); for (let j = 0; j < 5; j++) FUNDOS.janela(P, x + P.rr(-50, 50), y - P.rr(20, 120), 3, 5, 1); }
        else if (kr === 'chines') F.pagode(P, x, y, 90, 220, pend, 5);
        else if (kr === 'indiano') F.temploMontanha(P, x, y, 120, 220, pend);
        else if (kr === 'romano') F.aqueduto(P, x - 220, x + 220, y, 90, pend, 0.6);
        else if (kr === 'grego') F.temploClassico(P, x, y, 220, 150, pend, { colunas: 6, ruina: true });
        else if (lim) F.torreOssos(P, x, y, y - 200, 50);
        else { F.torre(P, x, y, 40, 190, pend, { topo: 'agulha', janelas: false }); F.torre(P, x + 70, y, 28, 130, pend, { topo: 'agulha', janelas: false }); }
      });
      for (let j = 0; j < 4; j++) F.brilho(P, x + P.rr(-60, 60), y + P.rr(40, 160), 14, fria, 0.5);
    }
    /* a cidade secreta desta região, com o que ela tem de seu */
    const a = { cx, rocha, teto, luz: fria };
    if (F.BAIXO[cb.id]) F.BAIXO[cb.id](P, a);
    /* as paredes dos dois lados, com a cidade esculpida em terraços */
    F.plano(P, 'meio');
    /* o lago de baixo (Kundavar, Catábase, a Cova), com o que brilha nele, por trás das paredes */
    if (a.lago) {
      const y0 = H * 0.63; F.aguaParada(P, y0, H * 0.84, [{ x: cx, y: y0, rgb: fria, r: 80, a: 0.25 }], F.mul(a.lago, 0.25));
      c.globalCompositeOperation = 'lighter'; for (let k = 0; k < 40; k++) { const x = P.V0 + P.VW * P.rr(0.2, 0.8), y = y0 + P.rr(4, H * 0.18); c.fillStyle = F.css(a.lago, 0.6); c.beginPath(); c.arc(x, y, P.rr(1, 2.6), 0, Math.PI * 2); c.fill(); } c.globalCompositeOperation = 'source-over';
    }
    const terr = v === 'cidade' ? 6 : 4;
    for (const sd of [-1, 1]) {
      const x0 = sd < 0 ? 0 : W, borda = P.V0 + P.VW * (sd < 0 ? P.rr(0.2, 0.3) : P.rr(0.7, 0.8)), corR = a.fachada === 'gelo' ? F.mix(F.mul(rocha, 0.9), [110, 150, 180], 0.45) : F.mix(F.mul(rocha, 0.8), fria, 0.05);
      const pts = [[x0, 0]]; for (let y = 0; y <= H; y += 20) pts.push([borda + sd * (Math.sin(y * 0.02 + sd) * 30 + P.rr(-8, 8)) - sd * (y / H) * 40, y]); pts.push([x0, H]);
      const p = new Path2D(); F.poli(p, pts); c.fillStyle = F.css(corR); c.fill(p);
      c.strokeStyle = F.css(fria, 0.25); c.lineWidth = 1.4; c.beginPath(); c.moveTo(pts[1][0], pts[1][1]); for (let i = 2; i < pts.length - 1; i++) c.lineTo(pts[i][0], pts[i][1]); c.stroke();
      c.save(); c.clip(p);
      for (let t = 0; t < terr; t++) {
        const y = 90 + t * (H * 0.62 / terr), xb = borda + sd * 10;
        /* a fachada do terraço: portas no estilo do reino, colunas, janelas de luz fria */
        c.fillStyle = F.css(F.mix(corR, fria, 0.3)); c.fillRect(Math.min(x0, xb), y + 52, Math.abs(xb - x0), 4); c.fillStyle = F.css(F.mix(corR, fria, 0.18)); c.fillRect(Math.min(x0, xb), y - 10, Math.abs(xb - x0), 4);
        for (let k = 0; k < 7; k++) {
          const x = xb + sd * (34 + k * 58), w = 30, aberta = new Path2D(); F.poli(aberta, F.secao(F.formaReino(kr), x - w / 2, x + w / 2, y, y + 52));
          c.fillStyle = F.css(F.mul(rocha, 0.35)); c.fill(aberta);
          if (a.fachada === 'portafalsa') { c.strokeStyle = F.css(k % 2 ? [150, 70, 46] : [60, 100, 120], 0.7); c.lineWidth = 2; c.strokeRect(x - w / 2 - 4, y - 4, w + 8, 60); }
          else if (a.fachada === 'serpente' && k % 3 === 0) { c.strokeStyle = F.css(F.mix(corR, fria, 0.3), 0.8); c.lineWidth = 3; c.beginPath(); for (let h = 0; h < 5; h++) { c.moveTo(x - 20 + h * 10, y + 54); c.quadraticCurveTo(x - 30 + h * 10, y + 20, x - 18 + h * 10, y - 10); } c.stroke(); }
          else if (a.fachada === 'prego') { c.fillStyle = 'rgba(190,190,200,0.45)'; for (let h = 0; h < 6; h++) c.fillRect(x - 20 + P.rr(0, 40), y + P.rr(-8, 56), 1.5, 1.5); }
          if (P.rnd() < 0.4) { c.fillStyle = F.css(fria, 0.72); c.fill(aberta); F.brilho(P, x, y + 30, 50, fria, 0.3); }
          c.fillStyle = F.css(F.mix(corR, fria, 0.16)); c.fillRect(x + w / 2 + 6, y - 6, 8, 58);
        }
        /* escada em zigue-zague para o terraço de baixo */
        c.strokeStyle = F.css(F.mul(corR, 1.4)); c.lineWidth = 2; c.beginPath(); const sx = xb + sd * (60 + (t % 2) * 140); for (let k = 0; k < 8; k++) { const xx = sx + sd * k * 9, yy = y + 56 + k * 6; c.moveTo(xx, yy); c.lineTo(xx + sd * 9, yy); c.lineTo(xx + sd * 9, yy + 6); } c.stroke();
      }
      c.restore();
    }
    /* pontes de pedra atravessando o abismo, com gente minúscula e lanternas */
    for (let k = 0; k < (v === 'cidade' ? 3 : 1); k++) {
      const y = H * P.rr(0.22, 0.48), x0 = P.V0 + P.VW * 0.22, x1 = P.V0 + P.VW * 0.78, cor = F.css(F.mix(F.mul(rocha, 0.9), fria, 0.08));
      c.fillStyle = cor; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo((x0 + x1) / 2, y - 20, x1, y); c.lineTo(x1, y + 8); c.quadraticCurveTo((x0 + x1) / 2, y - 6, x0, y + 8); c.fill();
      c.beginPath(); c.moveTo(x0 + 60, y + 6); c.quadraticCurveTo((x0 + x1) / 2, y + 80, x1 - 60, y + 6); c.lineTo(x1 - 70, y + 6); c.quadraticCurveTo((x0 + x1) / 2, y + 66, x0 + 70, y + 6); c.fill();
      for (let j = 0; j < 4; j++) { const t = P.rr(0.15, 0.85), x = x0 + (x1 - x0) * t; F.pessoa(P, x, y - 14 * Math.sin(t * Math.PI) + 2, 0.32, cor, 'capa'); }
      for (let j = 1; j < 5; j++) { const t = j / 5, x = x0 + (x1 - x0) * t; F.brilho(P, x, y - 14 * Math.sin(t * Math.PI) - 8, 16, fria, 0.6); }
    }
    /* o templo ao deus apagado: estátua colossal sem rosto, porta escura aos pés */
    if (v === 'templo') {
      const x = cx, yb = H * 0.62, cor = F.css(F.mix(F.mul(rocha, 1.3), fria, 0.1)), s = 2.2;
      c.fillStyle = cor; c.fillRect(x - 40 * s, yb - 70 * s, 80 * s, 70 * s); c.fillRect(x - 28 * s, yb - 150 * s, 56 * s, 82 * s);
      c.beginPath(); c.ellipse(x, yb - 166 * s, 18 * s, 22 * s, 0, 0, Math.PI * 2); c.fill();
      c.fillRect(x - 46 * s, yb - 150 * s, 16 * s, 80 * s); c.fillRect(x + 30 * s, yb - 150 * s, 16 * s, 80 * s);
      if (kr === 'egipcio') { c.beginPath(); c.moveTo(x - 24 * s, yb - 170 * s); c.lineTo(x - 34 * s, yb - 130 * s); c.lineTo(x + 34 * s, yb - 130 * s); c.lineTo(x + 24 * s, yb - 170 * s); c.fill(); }
      else if (kr === 'chines' || kr === 'indiano') { c.beginPath(); c.moveTo(x - 20 * s, yb - 180 * s); c.lineTo(x, yb - 214 * s); c.lineTo(x + 20 * s, yb - 180 * s); c.fill(); }
      else if (kr === 'romano') { c.fillRect(x - 22 * s, yb - 188 * s, 44 * s, 8 * s); }
      /* o rosto raspado: uma mancha lisa e mais clara */
      c.fillStyle = F.css(F.mix(F.mul(rocha, 1.6), fria, 0.25), 0.6); c.beginPath(); c.ellipse(x, yb - 166 * s, 12 * s, 15 * s, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = F.css(F.mul(rocha, 0.2)); c.beginPath(); c.moveTo(x - 16 * s, yb); c.lineTo(x - 16 * s, yb - 36 * s); c.arc(x, yb - 36 * s, 16 * s, Math.PI, 0); c.lineTo(x + 16 * s, yb); c.fill();
      for (const sd of [-1, 1]) { F.brilho(P, x + sd * 70 * s, yb - 8 * s, 60, fria, 0.5); c.fillStyle = cor; c.fillRect(x + sd * 70 * s - 6, yb - 8 * s, 12, 8 * s); }
      for (let k = 0; k < 9; k++) F.pessoa(P, x + P.rr(-120, 120) * s * 0.6, yb + P.rr(2, 10), P.rr(0.4, 0.55), F.css(F.mul(rocha, 0.5)), P.rnd() < 0.3 ? 'bracos' : 'capa');
    }
    /* lá no fundo da névoa: uma curva de escamas douradas que mal se deixa ver */
    {
      const y = H * 0.8, x0 = cx - P.VW * 0.35, x1 = cx + P.VW * 0.35;
      const bz = (t, a, b, d, e) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * d + t ** 3 * e;
      c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = 'rgba(200,150,60,0.05)'; c.lineWidth = 50; c.beginPath(); c.moveTo(x0, y + 30); c.bezierCurveTo(x0 + P.VW * 0.2, y - 60, x1 - P.VW * 0.25, y + 70, x1, y - 10); c.stroke();
      /* fileiras de escamas: arquinhos ao longo do dorso */
      c.lineWidth = 1.2;
      for (let fila = 0; fila < 3; fila++) for (let k = 0; k < 40; k++) {
        const t = (k + (fila % 2) * 0.5) / 40, x = bz(t, x0, x0 + P.VW * 0.2, x1 - P.VW * 0.25, x1), yy = bz(t, y + 30, y - 60, y + 70, y - 10) - 14 + fila * 12;
        c.strokeStyle = `rgba(230,180,80,${(0.1 * Math.sin(t * Math.PI)).toFixed(3)})`; c.beginPath(); c.arc(x, yy, 7, 0.2, Math.PI - 0.2); c.stroke();
      }
      c.restore();
    }
    F.neblina(P, H * 0.74, 140, 0.45, F.mix(fria, P.cNev, 0.6));
    /* a escadaria sem fim, descendo da beira de cá para a névoa */
    F.plano(P, 'frente');
    const ne = v === 'escadaria' ? 3 : 1;
    for (let e = 0; e < ne; e++) {
      const x0 = cx + (e - (ne - 1) / 2) * P.VW * 0.28 + P.rr(-40, 40), y0 = H * 1.02, dirx = P.rr(-0.5, 0.5), passos = 26, cor = F.mix(F.mul(rocha, 1.4), fria, 0.1);
      for (let k = 0; k < passos; k++) {
        const t = k / passos, z = 1 + t * 7, x = x0 + dirx * t * 300 + Math.sin(t * 5 + e) * 60 * t, y = y0 - (1 - 1 / z) * H * 0.42, w = 220 / z, h = 26 / z;
        c.fillStyle = F.css(F.mix(F.mul(cor, 1 - t * 0.5), fria, t * 0.3)); c.fillRect(x - w / 2, y - h, w, h);
        c.fillStyle = F.css(F.mul(cor, 0.6 - t * 0.3)); c.fillRect(x - w / 2, y, w, h * 0.6);
        if (k % 6 === 3) F.brilho(P, x - w * 0.6, y - h * 2, 40 / z, fria, 0.5);
      }
    }
    /* no Antro as ruas são trilhos de vagonete: dois trilhos descem para a cidade */
    if (a.trilhos) { c.strokeStyle = F.css(F.mix(F.mul(rocha, 1.6), fria, 0.3)); c.lineWidth = 3; c.beginPath(); for (const d of [-1, 1]) { c.moveTo(cx + d * 150, H + 4); c.quadraticCurveTo(cx + d * 70, H * 0.8, cx + d * 8, H * 0.64); } c.stroke(); c.lineWidth = 6; c.beginPath(); for (let k = 0; k < 9; k++) { const t = k / 9, y = H + 4 - t * H * 0.36, w = 170 * (1 - t * 0.9); c.moveTo(cx - w, y); c.lineTo(cx + w, y); } c.strokeStyle = F.css(F.mul(rocha, 0.9)); c.stroke(); }
    /* a beira de pedra perto, cogumelos de luz fria, um vulto encapuzado olhando para baixo */
    const sd = P.lado(), bx = sd < 0 ? P.V0 : P.V0 + P.VW;
    c.fillStyle = F.css(F.mul(rocha, 0.5)); c.beginPath(); c.moveTo(bx - sd * 10, H); c.lineTo(bx - sd * 10, H * 0.7); c.quadraticCurveTo(bx + sd * -P.VW * 0.18, H * 0.66, bx - sd * P.VW * 0.3, H * 0.86); c.lineTo(bx - sd * P.VW * 0.34, H); c.fill();
    const vx = bx - sd * P.VW * 0.2, vyp = H * 0.73;
    F.pessoa(P, vx, vyp, 1.6, F.css(F.mul(rocha, 0.3)), 'capa');
    for (let k = 0; k < 7; k++) { const x = bx - sd * P.rr(20, P.VW * 0.3), y = H * P.rr(0.74, 0.92), s = P.rr(0.6, 1.4); c.fillStyle = F.css(F.mix(F.mul(rocha, 0.6), fria, 0.4)); c.fillRect(x - 1.5 * s, y - 14 * s, 3 * s, 14 * s); c.fillStyle = F.css(fria, 0.8); c.beginPath(); c.ellipse(x, y - 14 * s, 10 * s, 4 * s, 0, Math.PI, 0); c.fill(); F.brilho(P, x, y - 14 * s, 40 * s, fria, 0.35); }
    for (let k = 0; k < 8; k++) { const x = P.V0 + P.VW * P.rnd(), w = P.rr(20, 70), h = P.rr(60, 200); c.fillStyle = F.css(F.mul(rocha, 0.35)); c.beginPath(); c.moveTo(x - w / 2, -2); c.quadraticCurveTo(x - w * 0.15, h * 0.6, x, h); c.quadraticCurveTo(x + w * 0.15, h * 0.6, x + w / 2, -2); c.fill(); }
  },
  /* ---------- Bairro: vista de rua em perspectiva ----------
     céu de sempre no alto; a rua de pedra convergindo; fachadas dos dois lados no estilo do reino
     (do fundo para perto, cada prédio no plano da sua profundidade) e, no fim da rua, o marco do bairro */
  rua(P) {
    const F = FUNDOS, v = P.variante, kr = P.kr, m = F.materialDe(P), W = P.W, H = P.H;
    const larga = v === 'nobre' ? 520 : v === 'cortico' ? 230 : v === 'porto' || v === 'execucao' ? 420 : 360;
    const cx = P.V0 + P.VW * (0.5 + P.rr(-0.05, 0.05)), vy = Math.round(H * 0.44);
    P.hz = vy + 10;
    F.ceu(P); F.estrelas(P); if (P.pais.ceu) P.pais.ceu(P); F.astro(P); F.nuvens(P);
    const pr = F.fuga(P, cx, vy), xa = cx - larga, xb = cx + larga, yf = 600, zf = v === 'porto' || v === 'execucao' ? 4.2 : 6.5;
    const sol = P.astro.x > cx ? -1 : 1, luz = P.luz;
    /* o chão da rua: pedras em fiadas e poças (no cortiço, lama) */
    const c = P.c, chao = v === 'cortico' ? F.mix(F.rgb(P.R.solo || '#2a2622'), [60, 46, 32], 0.5) : F.mix(F.rgb(P.R.via || '#2d2a26'), m.pedra, 0.3);
    const fim = pr(cx, yf, zf)[1];
    let gr = c.createLinearGradient(0, fim, 0, H); gr.addColorStop(0, F.css(F.mix(F.mul(chao, 0.6 + luz * 0.5), P.cNev, 0.4))); gr.addColorStop(1, F.css(F.mul(chao, 0.35 + luz * 0.3)));
    c.fillStyle = gr; c.fillRect(0, fim - 1, W, H - fim + 1);
    c.strokeStyle = F.css(F.mul(chao, 0.3), 0.5); c.lineWidth = 1; c.beginPath();
    for (let z = zf; z > 0.6; z /= 1.12) { const a = pr(xa - 400, yf, z), e = pr(xb + 400, yf, z); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); }
    for (let k = -6; k <= 6; k++) { const a = pr(cx + k * larga / 5, yf, zf), e = pr(cx + k * larga / 5, yf, 0.6); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); }
    c.stroke();
    for (let k = 0; k < (v === 'cortico' ? 7 : 4); k++) { const z = P.rr(0.8, 3), p = pr(cx + P.rr(-0.8, 0.8) * larga, yf, z); c.fillStyle = F.css(F.mix(P.cH, P.cNev, 0.4), 0.18); c.beginPath(); c.ellipse(p[0], p[1], 120 / z, 9 / z, 0, 0, Math.PI * 2); c.fill(); }
    const g = { pr, xa, xb, cx, vy, yf, zf, larga, sol, m, kr };
    /* o fim da rua (atrás dos prédios mais fundos) */
    F.plano(P, 'longe');
    (F.FIMRUA[v] || F.FIMRUA.portao)(P, g);
    /* os prédios, do fundo para perto */
    const lados = [-1, 1], filas = { '-1': [], '1': [] };
    for (const sd of lados) { let z = v === 'porto' ? 3.2 : zf; while (z > 0.55) { const dz = P.rr(0.32, 0.6) * Math.max(0.6, z * 0.5); filas[sd].push([z, Math.max(0.5, z - dz)]); z -= dz; } }
    const todos = []; for (const sd of lados) for (const [z0, z1] of filas[sd]) todos.push({ sd, z0, z1 });
    todos.sort((a, b) => b.z0 - a.z0);
    for (const b of todos) { F.planoZ(P, b.z0); F.predio(P, g, b.sd, b.z0, b.z1); }
    /* gente na rua e o resto do bairro */
    F.plano(P, 'meio');
    const nGente = { mercado: 14, cortico: 7, templos: 8, execucao: 6, porto: 6, nobre: 4, portao: 5 }[v] || 5;
    for (let k = 0; k < nGente; k++) { const z = P.rr(1.4, zf * 0.8), p = pr(cx + P.rr(-0.75, 0.75) * larga, yf, z); F.pessoa(P, p[0], p[1], 2.4 / z, F.css(F.mix(P.cEsc, P.cNev, 0.2 / z)), P.rnd() < 0.5 ? 'andando' : 'capa'); }
    if (F.RUA[v]) F.RUA[v](P, g);
    F.plano(P, 'frente');
    /* moldura de perto: a quina de um prédio de um lado e uma placa ou lampião do outro */
    const sd = P.lado(), xq = sd < 0 ? P.V0 + P.VW * P.rr(0.02, 0.07) : P.V0 + P.VW * P.rr(0.93, 0.98);
    c.fillStyle = F.css(F.mul(P.cEsc, 0.7)); c.fillRect(sd < 0 ? 0 : xq, 0, sd < 0 ? xq : W - xq, H);
    const ql = sd < 0 ? xq : xq; c.fillStyle = F.css(F.mix(F.mul(m.pedra, 0.25 + luz * 0.2), P.cEsc, 0.4)); c.fillRect(ql - (sd < 0 ? 10 : 0), 0, 10, H);
    const lx = sd < 0 ? P.V0 + P.VW * 0.86 : P.V0 + P.VW * 0.14, ly = H * 0.3;
    c.strokeStyle = F.css(F.mul(P.cEsc, 0.8)); c.lineWidth = 3; c.beginPath(); c.moveTo(lx + sd * 60, ly - 30); c.lineTo(lx, ly - 30); c.lineTo(lx, ly); c.stroke();
    if (kr === 'chines') { c.fillStyle = F.css([200, 60, 44], 0.85); c.beginPath(); c.ellipse(lx, ly + 16, 12, 16, 0, 0, Math.PI * 2); c.fill(); F.brilho(P, lx, ly + 16, 90, [255, 120, 70], 0.4 * Math.max(0.4, P.acesas)); }
    else { c.fillStyle = F.css(F.mul(P.cEsc, 0.8)); c.fillRect(lx - 34, ly, 68, 40); if (P.acesas > 0) { c.fillStyle = 'rgba(255,190,110,0.8)'; c.fillRect(lx - 6, ly + 44, 12, 16); F.brilho(P, lx, ly + 52, 120, [255, 160, 80], 0.4 * P.acesas); } }
  },
  /* um prédio na fachada da rua (lado sd, de z0 a z1), no estilo do reino */
  predio(P, g, sd, z0, z1) {
    const F = FUNDOS, c = P.c, kr = g.kr, m = g.m, v = P.variante, X = sd < 0 ? g.xa : g.xb, pr = g.pr;
    const alto = v === 'nobre' ? P.rr(330, 480) : v === 'cortico' ? P.rr(380, 520) : P.rr(220, 400), topo = g.yf - alto;
    /* luz: a fachada virada para o sol fica mais clara; longe, a névoa come a cor */
    const virada = sd === g.sol ? 0.18 : -0.1, zm = (z0 + z1) / 2, k = F.lim(0.18 + P.luz * 0.36 + virada * P.luz, 0.1, 0.6), nev = F.lim((zm - 1) / 6, 0, 0.6);
    const parede = { egipcio: [170, 150, 116], grego: [160, 158, 150], chines: [96, 74, 62], indiano: [140, 104, 74] }[kr] || (kr === 'romano' ? [110, 104, 98] : F.mix(m.pedra, [90, 70, 52], 0.3));
    const corP = F.mix(F.mul(parede, k), P.cNev, nev), css = F.css(corP);
    const inc = v === 'cortico' ? 0.08 : 0, Xt = X - sd * alto * inc;
    const q = [pr(X, g.yf, z0), pr(X, g.yf, z1), pr(Xt, topo, z1), pr(Xt, topo, z0)], p = new Path2D(); F.poli(p, q);
    c.fillStyle = css; c.fill(p);
    /* frente do prédio voltada para quem olha (a espessura na quina de perto) */
    const fz = [pr(X, g.yf, z1), pr(X + sd * 120, g.yf, z1), pr(Xt + sd * 120, topo, z1), pr(Xt, topo, z1)], pf = new Path2D(); F.poli(pf, fz);
    c.fillStyle = F.css(F.mul(corP, 0.6)); c.fill(pf);
    /* fiadas de pedra (cornija entre andares) */
    c.strokeStyle = F.css(F.mul(corP, 0.7), 0.8); c.lineWidth = Math.max(0.6, 3 / zm); c.beginPath();
    for (let Y = g.yf - 95; Y > topo + 20; Y -= 95) { const xw = X - sd * (g.yf - Y) * inc, a = pr(xw, Y, z0), e = pr(xw, Y, z1); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); }
    c.stroke();
    /* janelas e portas na fachada: arco redondo (Ferro), ogiva (a Marca), pequenas e altas (Memória), treliça larga (Jade) */
    const andares = Math.max(1, Math.floor(alto / 95)), cols = Math.max(1, Math.round((z0 - z1) / zm * 4));
    const vidro = F.css(F.mul(P.cEsc, 0.55)), aceso = P.acesas > 0, arco = kr === 'romano' || kr === 'indiano' ? 'r' : !kr ? 'o' : '';
    const hJ = kr === 'egipcio' ? 22 : kr === 'chines' ? 30 : 38, fr = kr === 'chines' ? [0.12, 0.88] : [0.32, 0.68];
    for (let a = 0; a < andares; a++) for (let j = 0; j < cols; j++) {
      const ya = g.yf - 112 - a * 95 + (kr === 'egipcio' ? -20 : 0), yb = ya - hJ, za = z0 - (z0 - z1) * (j + fr[0]) / cols, zb = z0 - (z0 - z1) * (j + fr[1]) / cols;
      if (a === 0) {
        /* térreo: porta (ou arcada de loja em Ferro e no Véu) */
        if (j % 2 === 0 || kr === 'romano' || kr === 'grego') { const pts = [pr(X, g.yf, za), pr(X, g.yf, zb)]; const ht = kr === 'romano' || kr === 'grego' ? 80 : 70; for (let t = 0; t <= 6; t++) { const zz = zb + (za - zb) * t / 6; pts.push(pr(X, g.yf - ht - (arco || kr === 'grego' ? Math.sin(Math.PI * t / 6) * 18 : 0), zz)); } const pd = new Path2D(); F.poli(pd, pts); c.fillStyle = F.css(F.mul(P.cEsc, 0.45)); c.fill(pd); }
        continue;
      }
      if (P.rnd() < 0.3) continue;
      const xw = X - sd * (g.yf - ya) * inc, pts = [pr(xw, ya, za), pr(xw, ya, zb)];
      for (let t = 0; t <= 6; t++) { const zz = zb + (za - zb) * t / 6, u = Math.sin(Math.PI * t / 6); pts.push(pr(xw, yb - (arco === 'r' ? u * 12 : arco === 'o' ? (t === 3 ? 16 : u * 8) : 0), zz)); }
      const pw = new Path2D(); F.poli(pw, pts);
      const luzOn = aceso && zm > 0.9 && P.rnd() < 0.4 * P.acesas + 0.08;
      c.fillStyle = luzOn ? F.css(P.R.luzes || [236, 158, 78], 0.75) : vidro; c.fill(pw);
      if (luzOn) { const cc = pr(xw, (ya + yb) / 2, (za + zb) / 2); F.brilho(P, cc[0], cc[1], 40 / zm, P.R.luzes || [236, 158, 78], 0.22); }
      if (kr === 'chines') { c.strokeStyle = F.css([120, 40, 30], 0.8); c.lineWidth = Math.max(0.5, 1.4 / zm); c.stroke(pw); }
      /* postigos de madeira abertos */
      if (!kr || kr === 'romano') { const sh = [pr(xw, ya, za), pr(xw - sd * 14, ya, za + 0.03), pr(xw - sd * 14, yb, za + 0.03), pr(xw, yb, za)], ps = new Path2D(); F.poli(ps, sh); c.fillStyle = F.css(F.mul(g.m.madeira, 0.25 + P.luz * 0.3)); c.fill(ps); }
      if (kr === 'indiano' && a > 0 && j % 2 === 0) { /* balcão de treliça saliente */ const bb = [pr(xw - sd * 40, ya + 10, za + 0.02), pr(xw - sd * 40, ya + 10, zb - 0.02), pr(xw - sd * 40, yb - 10, zb - 0.02), pr(xw - sd * 40, yb - 10, za + 0.02)], pb = new Path2D(); F.poli(pb, bb); c.fillStyle = F.css(F.mul(corP, 0.85)); c.fill(pb); }
      if (kr === 'chines' && j === 0 && zm > 0.95 && P.rnd() < 0.55) { const l = pr(xw - sd * 30, yb - 6, za), s = 0.9 / zm; c.fillStyle = F.css([200, 60, 44], 0.8); c.beginPath(); c.ellipse(l[0], l[1], 7 * s, 9 * s, 0, 0, Math.PI * 2); c.fill(); if (P.acesas > 0) F.brilho(P, l[0], l[1], 40 * s, [255, 120, 70], 0.35 * P.acesas); }
    }
    /* a cumeeira de cada reino: beiral curvo (Jade), terraço com parapeito (Memória, Véu), telha baixa (Ferro),
       cúpula e pináculo (Vida), empena de enxaimel (o resto) */
    c.fillStyle = F.css(F.mul(corP, 0.6));
    if (kr === 'chines') { const b = [pr(Xt + sd * 30, topo + 10, z0 + 0.05), pr(Xt + sd * 30, topo + 10, z1 - 0.05), pr(Xt - sd * 80, topo - 40, z1 - 0.1), pr(Xt - sd * 80, topo - 40, z0 + 0.1)], pb = new Path2D(); F.poli(pb, b); c.fillStyle = F.css(F.mix(F.mul(corP, 0.5), [60, 30, 26], 0.4)); c.fill(pb); }
    else if (kr === 'egipcio' || kr === 'grego') {
      const b = [pr(Xt, topo, z0), pr(Xt, topo, z1), pr(Xt, topo - 22, z1), pr(Xt, topo - 22, z0)], pb = new Path2D(); F.poli(pb, b); c.fill(pb);
      if (kr === 'egipcio') {
        /* faixa pintada sob o parapeito e toldos de pano sobre as portas */
        const fx = [pr(Xt, topo + 8, z0), pr(Xt, topo + 8, z1), pr(Xt, topo + 26, z1), pr(Xt, topo + 26, z0)], pfx = new Path2D(); F.poli(pfx, fx); c.fillStyle = F.css(F.mul(P.rnd() < 0.5 ? [60, 90, 110] : [150, 100, 40], k + 0.1)); c.fill(pfx);
        if (P.rnd() < 0.6) { const zt = z0 - (z0 - z1) * 0.3, zu = z0 - (z0 - z1) * 0.7, t = [pr(X, g.yf - 92, zt), pr(X, g.yf - 92, zu), pr(X - sd * 70, g.yf - 64, zu), pr(X - sd * 70, g.yf - 64, zt)], pt = new Path2D(); F.poli(pt, t); c.fillStyle = F.css(F.mul(P.rnd() < 0.5 ? [150, 60, 40] : [190, 170, 120], k + 0.15)); c.fill(pt); }
      }
    }
    else if (kr === 'indiano') { const t = pr(Xt, topo, (z0 + z1) / 2), s = 1.6 / zm; c.beginPath(); c.moveTo(t[0] - 30 * s, t[1]); c.quadraticCurveTo(t[0], t[1] - 50 * s, t[0] + 30 * s, t[1]); c.fill(); c.fillRect(t[0] - 1.5 * s, t[1] - 62 * s, 3 * s, 16 * s); }
    else if (kr === 'romano') { const b = [pr(Xt - sd * 26, topo + 4, z0), pr(Xt - sd * 26, topo + 4, z1), pr(Xt + sd * 40, topo - 20, z1), pr(Xt + sd * 40, topo - 20, z0)], pb = new Path2D(); F.poli(pb, b); c.fillStyle = F.css(F.mix(F.mul(corP, 0.7), [120, 52, 36], 0.4)); c.fill(pb); }
    else {
      const a = pr(Xt, topo, z0), e = pr(Xt, topo, z1), t = pr(Xt, topo - (z0 - z1) * 180, (z0 + z1) / 2);
      c.fillStyle = css; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(t[0], t[1]); c.lineTo(e[0], e[1]); c.fill();
      c.strokeStyle = F.css(F.mul(corP, 0.45), 0.9); c.lineWidth = Math.max(1, 5 / zm); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(t[0], t[1]); c.lineTo(e[0], e[1]);
      for (let j = 1; j < 3; j++) { const zz = z0 - (z0 - z1) * j / 3, b0 = pr(X, g.yf, zz), b1 = pr(Xt, topo, zz); c.moveTo(b0[0], b0[1]); c.lineTo(b1[0], b1[1]); }
      const m0 = pr(X, g.yf - alto * 0.5, z0), m1 = pr(X, g.yf - alto * 0.5, z1); c.moveTo(m0[0], m0[1]); c.lineTo(m1[0], m1[1]); c.stroke();
    }
  },
  /* o fim de cada rua (plano de longe): porto com mastros, praça da forca, templo, portão, palácio */
  FIMRUA: {
    porto(P, g) {
      const F = FUNDOS, c = P.c, hz = g.pr(g.cx, g.yf, g.zf)[1];
      F.agua(P, hz - 4, hz + 120, { ondas: 40 });
      for (let k = 0; k < 6; k++) { const x = g.cx + P.rr(-420, 420), y = hz + P.rr(0, 14), s = P.rr(0.6, 1.1), cor = P.css(0.5 + (y - hz) / 60); c.fillStyle = cor; c.beginPath(); c.moveTo(x - 60 * s, y - 8 * s); c.lineTo(x + 60 * s, y - 8 * s); c.lineTo(x + 46 * s, y + 6 * s); c.lineTo(x - 50 * s, y + 6 * s); c.fill(); c.fillRect(x - 1.5 * s, y - 150 * s, 3 * s, 142 * s); c.strokeStyle = cor; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y - 150 * s); c.lineTo(x + 50 * s, y - 10 * s); c.moveTo(x, y - 150 * s); c.lineTo(x - 54 * s, y - 10 * s); c.moveTo(x - 30 * s, y - 110 * s); c.lineTo(x + 30 * s, y - 110 * s); c.stroke(); }
      if (P.kr === 'grego') F.trirreme(P, g.cx + P.rr(-200, 200), hz + 20, 0.9, P.css(0.62));
      const gx = g.cx + P.lado() * P.rr(160, 300); c.strokeStyle = P.css(0.6); c.lineWidth = 6; c.beginPath(); c.moveTo(gx, hz + 10); c.lineTo(gx, hz - 120); c.lineTo(gx + 90, hz - 140); c.stroke(); c.lineWidth = 1; c.beginPath(); c.moveTo(gx + 86, hz - 138); c.lineTo(gx + 86, hz - 60); c.stroke();
      if (P.kr === 'veu' || P.reg === 'mares_cinzentas') F.farol(P, g.cx + P.rr(-500, 500), hz - 2, 0.6, P.css(0.4));
      F.corvos(P, 7, g.cx, hz - 160, 300, 40, 1, P.css(0.7));
    },
    mercado(P, g) { FUNDOS.FIMRUA.templos(P, g, true); },
    cortico(P, g) { const F = FUNDOS, p = g.pr(g.cx, g.yf, g.zf); F.fumaca(P, p[0] + P.rr(-60, 60), p[1] - 80, 220, F.mix(P.cNev, P.cEsc, 0.3), 0.3, 1.4, 0.4); F.torre(P, p[0] + P.rr(-60, 60), p[1], 40, 220, P.css(0.4), { topo: P.kr === 'chines' ? 'cone' : 'agulha' }); },
    nobre(P, g) {
      const F = FUNDOS, kr = P.kr, p = g.pr(g.cx, g.yf, g.zf), cor = P.css(0.45);
      if (kr === 'romano' || kr === 'grego') F.temploClassico(P, p[0], p[1], 300, 230, cor, { colunas: 8, podio: kr === 'romano' });
      else if (kr === 'egipcio') { F.pilono(P, p[0], p[1], 1, cor); for (const s of [-1, 1]) F.obelisco(P, p[0] + s * 150, p[1], 14, 170, cor); }
      else if (kr === 'indiano') F.temploMontanha(P, p[0], p[1], 180, 260, cor);
      else if (kr === 'chines') { F.muralha(P, p[0] - 260, p[0] + 260, p[1], 60, cor, false); F.pagode(P, p[0], p[1] - 56, 160, 200, cor, 3); }
      else F.torreMenagem(P, p[0], p[1], 220, 220, cor, false);
    },
    templos(P, g, feira) {
      const F = FUNDOS, kr = P.kr, p = g.pr(g.cx, g.yf, g.zf), cor = P.css(0.42);
      if (kr === 'romano') F.temploClassico(P, p[0], p[1], 240, 200, cor, { colunas: 6, podio: true });
      else if (kr === 'grego') F.temploClassico(P, p[0], p[1], 260, 190, cor, { colunas: 6 });
      else if (kr === 'egipcio') { F.pilono(P, p[0], p[1], 0.9, cor); }
      else if (kr === 'indiano') F.temploMontanha(P, p[0], p[1], 170, 280, cor);
      else if (kr === 'chines') F.pagode(P, p[0], p[1], 90, 260, cor, 7);
      else { F.torre(P, p[0] - 60, p[1], 44, 260, cor, { topo: 'agulha' }); F.torre(P, p[0] + 60, p[1], 44, 240, cor, { topo: 'agulha' }); F.casa(P, p[0] - 60, p[1], 120, 120, cor, {}); }
      if (!feira) for (let k = 0; k < 3; k++) F.fumaca(P, p[0] + P.rr(-120, 120), p[1] - 20, 200, F.mix(P.cNev, [200, 190, 170], 0.3), 0.18, 1, 0.3);
    },
    execucao(P, g) {
      const F = FUNDOS, kr = P.kr, p = g.pr(g.cx, g.yf, g.zf), cor = P.css(0.6);
      /* a praça: o cadafalso no meio e a multidão em volta */
      c0: {
        if (kr === 'egipcio' && !(P.reino && P.reino.caos)) { const c = P.c; c.fillStyle = cor; c.fillRect(p[0] - 70, p[1] - 220, 140, 220); c.fillStyle = F.css(F.mix(P.cH, P.astro.cor, 0.4), 0.7); c.beginPath(); c.ellipse(p[0], p[1] - 130, 56, 80, 0, 0, Math.PI * 2); c.fill(); c.strokeStyle = cor; c.lineWidth = 4; c.beginPath(); c.moveTo(p[0] - 60, p[1] - 30); c.lineTo(p[0] + 60, p[1] - 30); c.moveTo(p[0], p[1] - 30); c.lineTo(p[0], p[1] - 4); c.stroke(); break c0; }
        if (kr === 'indiano') { F.estacas(P, p[0] - 60, p[0] + 60, () => p[1], 40, cor, { passo: 10 }); F.brilho(P, p[0], p[1] - 30, 160, [255, 120, 50], 0.5); F.fumaca(P, p[0], p[1] - 40, 260, F.mix(P.cEsc, [60, 50, 46], 0.4), 0.5, 1.6, 0.4); F.pessoa(P, p[0], p[1] - 30, 0.9, cor, 'bracos'); break c0; }
        const c = P.c; c.fillStyle = cor; c.fillRect(p[0] - 110, p[1] - 40, 220, 40); F.forcaGrande(P, p[0], p[1] - 38, 0.9, cor, kr === 'romano' || !kr ? 4 : 1);
      }
      for (let k = 0; k < 60; k++) { const a = P.rnd() * Math.PI, r = P.rr(130, 330), x = p[0] + Math.cos(a) * r * 1.4, y = p[1] + Math.sin(a) * r * 0.12 + 6; F.pessoa(P, x, y, P.rr(0.5, 0.7), P.css(0.75), P.rnd() < 0.1 ? 'bracos' : 'capa'); }
      F.corvos(P, 10, p[0], p[1] - 220, 200, 40, 1, P.css(0.8));
    },
    portao(P, g) {
      const F = FUNDOS, kr = P.kr, p = g.pr(g.cx, g.yf, g.zf), cor = P.css(0.5), c = P.c;
      F.muralha(P, p[0] - 700, p[0] + 700, p[1], 110, cor, false);
      if (kr === 'romano') { for (const s of [-1, 1]) F.torre(P, p[0] + s * 120, p[1], 80, 220, cor, { topo: 'ameia' }); F.arcoTriunfo(P, p[0], p[1], 1.1, cor); }
      else if (kr === 'egipcio') F.pilono(P, p[0], p[1], 1.2, cor);
      else if (kr === 'indiano') F.temploMontanha(P, p[0], p[1], 190, 300, cor);
      else if (kr === 'chines') { c.fillStyle = cor; c.fillRect(p[0] - 160, p[1] - 150, 320, 150); F.pagode(P, p[0], p[1] - 150, 230, 140, cor, 2); }
      else { for (const s of [-1, 1]) F.torre(P, p[0] + s * 110, p[1], 70, 210, cor, { topo: kr === 'grego' ? 'ameia' : 'cone' }); c.fillStyle = cor; c.fillRect(p[0] - 80, p[1] - 140, 160, 140); }
      c.fillStyle = F.css(F.mul(P.cEsc, 0.5)); c.beginPath(); c.moveTo(p[0] - 36, p[1]); c.lineTo(p[0] - 36, p[1] - 60); c.arc(p[0], p[1] - 60, 36, Math.PI, 0); c.lineTo(p[0] + 36, p[1]); c.fill();
      c.strokeStyle = F.css(F.mul(P.cEsc, 0.8)); c.lineWidth = 2; c.beginPath(); for (let k = -3; k <= 3; k++) { c.moveTo(p[0] + k * 10, p[1] - 90); c.lineTo(p[0] + k * 10, p[1] - 30); } c.stroke();
      if (P.acesas > 0) for (const s of [-1, 1]) F.tocha(P, p[0] + s * 56, p[1] - 70, 1, [255, 150, 70]);
    }
  },
  /* o que cada bairro tem na rua */
  RUA: {
    mercado(P, g) {
      const F = FUNDOS, c = P.c, toldos = [[130, 50, 40], [150, 120, 60], [70, 90, 80], g.m.pano];
      for (const sd of [-1, 1]) for (let z = 4.5; z > 1.2; z /= 1.45) {
        const p = g.pr(sd < 0 ? g.xa + 110 : g.xb - 110, g.yf, z), s = 1 / z, cor = toldos[Math.floor(P.rnd() * toldos.length)], k = 0.35 + P.luz * 0.5;
        c.fillStyle = F.css(F.mul(g.m.madeira, k)); c.fillRect(p[0] - 110 * s, p[1] - 80 * s, 220 * s, 80 * s);
        c.fillStyle = F.css(F.mul(cor, k)); c.beginPath(); c.moveTo(p[0] - 120 * s, p[1] - 220 * s); c.lineTo(p[0] + 120 * s, p[1] - 220 * s); c.lineTo(p[0] + 140 * s + sd * 60 * s, p[1] - 160 * s); c.lineTo(p[0] - 140 * s + sd * 60 * s, p[1] - 160 * s); c.fill();
        for (let j = 0; j < 5; j++) { c.fillStyle = F.css(F.mul(toldos[(j + 1) % toldos.length], k)); c.beginPath(); c.ellipse(p[0] - 80 * s + j * 40 * s, p[1] - 84 * s, 14 * s, 9 * s, 0, Math.PI, 0); c.fill(); }
      }
    },
    cortico(P, g) {
      const F = FUNDOS, c = P.c;
      /* varais de roupa de um lado ao outro */
      for (let z = 4; z > 1.1; z /= 1.5) { const a = g.pr(g.xa, P.rr(200, 320), z), e = g.pr(g.xb, P.rr(200, 320), z); c.strokeStyle = F.css(F.mul(P.cEsc, 0.8)); c.lineWidth = 1; c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo((a[0] + e[0]) / 2, Math.max(a[1], e[1]) + 30 / z, e[0], e[1]); c.stroke(); for (let k = 1; k < 8; k++) { const t = k / 8, x = a[0] + (e[0] - a[0]) * t, y = a[1] + (e[1] - a[1]) * t + Math.sin(t * Math.PI) * 30 / z; c.fillStyle = F.css(F.mix(P.cNev, [150, 130, 110], 0.4), 0.7); c.fillRect(x - 6 / z * 2, y, 12 / z * 2, P.rr(14, 30) / z * 2); } }
      for (let k = 0; k < 10; k++) { const z = P.rr(1, 3), p = g.pr(g.cx + P.rr(-0.9, 0.9) * g.larga, g.yf, z); c.fillStyle = F.css(F.mul(P.cEsc, 0.7)); c.fillRect(p[0], p[1] - 2, 6 / z, 2 / z * 2); }
    },
    nobre(P, g) {
      const F = FUNDOS, c = P.c;
      /* estátuas nos pedestais e lampiões ao longo da rua */
      for (const sd of [-1, 1]) for (let z = 5; z > 1.2; z /= 1.6) {
        const p = g.pr(sd < 0 ? g.xa + 80 : g.xb - 80, g.yf, z), s = 2.2 / z, cor = F.css(F.mix(F.mul(g.m.pedra, 0.3 + P.luz * 0.4), P.cNev, F.lim(z / 10, 0, 0.5)));
        c.fillStyle = cor; c.fillRect(p[0] - 16 * s, p[1] - 30 * s, 32 * s, 30 * s); F.pessoa(P, p[0], p[1] - 30 * s, s * 1.1, cor, P.kr === 'romano' ? 'bracos' : 'capa');
        const l = g.pr(sd < 0 ? g.xa + 160 : g.xb - 160, g.yf, z * 0.85), s2 = 2.2 / (z * 0.85); c.fillStyle = F.css(F.mul(P.cEsc, 0.8)); c.fillRect(l[0] - 2 * s2, l[1] - 90 * s2, 4 * s2, 90 * s2); if (P.acesas > 0) { c.fillStyle = 'rgba(255,200,120,0.85)'; c.fillRect(l[0] - 5 * s2, l[1] - 100 * s2, 10 * s2, 12 * s2); F.brilho(P, l[0], l[1] - 94 * s2, 70 * s2, [255, 170, 90], 0.4 * P.acesas); }
      }
    },
    templos(P, g) {
      const F = FUNDOS;
      for (const sd of [-1, 1]) for (let z = 4; z > 1.4; z /= 1.7) { const p = g.pr(sd < 0 ? g.xa + 70 : g.xb - 70, g.yf, z), s = 2 / z; FUNDOS.vela(P, p[0], p[1], s * 1.6); FUNDOS.vela(P, p[0] + 10 * s, p[1], s * 1.4); F.fumaca(P, p[0], p[1] - 20 * s, 120 * s, F.mix(P.cNev, [200, 190, 170], 0.3), 0.15, 0.5, 0.2); }
      if (P.kr === 'chines') F.lanternas(P, g.pr(g.xa, 180, 2)[0], g.pr(g.xb, 180, 2)[0], g.pr(g.cx, 180, 2)[1], 9, 1.2);
    },
    porto(P, g) {
      const F = FUNDOS, c = P.c;
      for (let k = 0; k < 6; k++) { const z = P.rr(1.1, 3), p = g.pr(g.cx + P.rr(-0.9, 0.9) * g.larga, g.yf, z), s = 2 / z; c.fillStyle = F.css(F.mul(g.m.madeira, 0.3 + P.luz * 0.3)); c.fillRect(p[0] - 24 * s, p[1] - 36 * s, 48 * s, 36 * s); if (P.rnd() < 0.5) c.fillRect(p[0] - 14 * s, p[1] - 60 * s, 30 * s, 24 * s); }
      const q = g.pr(g.cx, g.yf, 3.2); c.fillStyle = F.css(F.mul(P.cEsc, 0.8)); c.fillRect(0, q[1] - 3, P.W, 6);
    },
    execucao(P, g) { const F = FUNDOS; for (let k = 0; k < 4; k++) { const z = P.rr(1.3, 3), p = g.pr(g.cx + P.rr(-0.6, 0.6) * g.larga, g.yf, z); F.pessoa(P, p[0], p[1], 2.4 / z, F.css(F.mul(P.cEsc, 0.9)), 'bracos'); } },
    portao(P, g) { const F = FUNDOS; for (const sd of [-1, 1]) { const p = g.pr(g.cx + sd * 120, g.yf, 3), s = 2.4 / 3; F.pessoa(P, p[0], p[1], s, F.css(F.mul(P.cEsc, 0.9)), 'capa'); P.c.fillStyle = F.css(F.mul(P.cEsc, 0.9)); P.c.fillRect(p[0] + 8 * s, p[1] - 90 * s, 2 * s, 90 * s); } }
  },
  /* madeira, pedra e mármore de cada reino */
  materialDe(P) {
    const F = FUNDOS, kr = P.kr;
    const pedra = { romano: [92, 90, 92], egipcio: [168, 140, 98], indiano: [120, 96, 70], grego: [150, 148, 140], chines: [104, 84, 70] }[kr] || F.mix(F.rgb(P.R.solo || '#2a2622'), [100, 90, 80], 0.5);
    const madeira = { chines: [96, 40, 30], egipcio: [110, 82, 52], indiano: [92, 64, 40] }[kr] || [84, 60, 40];
    const pano = (P.mito.cores[2] || P.mito.cores[0]) || { romano: [120, 36, 28], egipcio: [184, 134, 46], indiano: [160, 70, 30], grego: [70, 90, 110], chines: [170, 40, 30] }[kr] || [70, 40, 34];
    return { pedra, madeira, pano };
  },
  INTERIOR: {
    /* salão do palácio ou da fortaleza: colunatas, tapete até o estrado, trono, estandartes, janelas altas e braseiros */
    salao(P) {
      const F = FUNDOS, kr = P.kr, m = F.materialDe(P), brasa = [255, 150, 70], dia = P.hora === 'dia' || P.hora === 'amanhecer';
      let luzJ = [200, 200, 190];
      const luzes = [{ z: 1.6, lado: -1, rgb: brasa, k: 0.7 }, { z: 1.6, lado: 1, rgb: brasa, k: 0.7 }, { z: 3.8, lado: 0, rgb: dia ? luzJ : brasa, k: 0.6 }];
      F.tunel(P, {
        forma: F.formaReino(kr), larg: 1500, yt: -120, yf: 600, z0: 0.62, zf: 4.4, dz: 0.38, cor: m.pedra, amb: 0.38, queda: 0.25, luzes, dx: 0, ins: 30, costela: i => i % 3 === 2, fiadas: [440],
        fundo(P, g) {
          const F = FUNDOS, c = P.c, z = 4.4; c.fillStyle = F.css(g.tinge(m.pedra, 0.55, z)); c.fillRect(0, 0, P.W, P.H);
          const a = g.pr(g.cx - 140, 100, z), e = g.pr(g.cx + 140, 330, z); luzJ = F.janelaCeu(P, a[0], a[1], e[0], e[1], F.formaReino(kr));
          F.feixe(P, (a[0] + e[0]) / 2, e[1], e[0] - a[0], g.cx, g.pr(g.cx, 600, 2)[1], 360, luzJ, dia ? 0.22 : 0.08);
          /* estrado e trono */
          const d = g.pr(g.cx, 600, z), s = 1 / z * 2.2; c.fillStyle = F.css(g.tinge(m.pedra, 0.8, z)); for (let k = 0; k < 3; k++) c.fillRect(d[0] - (90 - k * 14) * s, d[1] - (k + 1) * 8 * s, (180 - k * 28) * s, 8 * s);
          const t = [d[0], d[1] - 24 * s]; c.fillStyle = F.css(F.mul(m.madeira, 0.7)); c.fillRect(t[0] - 22 * s, t[1] - 90 * s, 44 * s, 90 * s); c.fillRect(t[0] - 30 * s, t[1] - 36 * s, 60 * s, 8 * s);
          if (kr === 'chines') F.telhadoChines(P, t[0], t[1] - 92 * s, 70 * s, F.css(F.mul(m.madeira, 0.7)));
          else if (kr === 'romano') F.aguia(P, t[0], t[1] - 92 * s, s * 0.9, F.css(F.mul(m.madeira, 0.7)));
          else if (kr === 'egipcio') { c.fillStyle = 'rgba(220,180,90,0.7)'; c.beginPath(); c.arc(t[0], t[1] - 104 * s, 12 * s, 0, Math.PI * 2); c.fill(); }
          for (const sd of [-1, 1]) { const b = g.pr(g.cx + sd * 230, 600, z); F.estandarte(P, b[0], b[1], s * 1.1, F.css(F.mul(m.madeira, 0.6)), F.css(g.tinge(m.pano, 0.9, z))); }
        },
        chao(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c, q = [g.pr(g.xa, 600, za), g.pr(g.xb, 600, za), g.pr(g.xb, 600, zb), g.pr(g.xa, 600, zb)], p = new Path2D(); F.poli(p, q);
          c.fillStyle = F.css(g.tinge(F.mul(m.pedra, 0.75), b * 0.8, za)); c.fill(p);
          const t = [g.pr(g.cx - 120, 600, za), g.pr(g.cx + 120, 600, za), g.pr(g.cx + 120, 600, zb), g.pr(g.cx - 120, 600, zb)], pt = new Path2D(); F.poli(pt, t);
          c.fillStyle = F.css(g.tinge(m.pano, b * 0.7, za)); c.fill(pt);
          if (i % 2 === 0) { c.strokeStyle = F.css(F.mul(g.tinge(m.pedra, b, za), 0.6), 0.5); c.lineWidth = Math.max(0.5, 1.2 / za); c.beginPath(); c.moveTo(q[0][0], q[0][1]); c.lineTo(q[1][0], q[1][1]); c.stroke(); }
        },
        faixa(P, i, za, zb, g, b) {
          const F = FUNDOS, z = za, s = 1 / z;
          if (i % 2 === 0) for (const X of [g.cx - 420, g.cx + 420]) { const pb = g.pr(X, 600, z), pt = g.pr(X, 40, z); F.pilar(P, pb[0], pb[1], 60 * s, pb[1] - pt[1], kr, g.tinge(m.pedra, b * 1.05, z), F.mix(luzJ, brasa, 0.5)); }
          for (const l of luzes) if (l.lado && l.z <= za && l.z > zb) { const p = g.pr(l.lado < 0 ? g.cx - 560 : g.cx + 560, 600, l.z), s2 = 1.8 / l.z, c = P.c; c.fillStyle = F.css(F.mul(m.madeira, 0.5)); c.fillRect(p[0] - 4 * s2, p[1] - 60 * s2, 8 * s2, 60 * s2); c.beginPath(); c.moveTo(p[0] - 20 * s2, p[1] - 70 * s2); c.lineTo(p[0] + 20 * s2, p[1] - 70 * s2); c.lineTo(p[0] + 12 * s2, p[1] - 58 * s2); c.lineTo(p[0] - 12 * s2, p[1] - 58 * s2); c.fill(); F.tocha(P, p[0], p[1] - 68 * s2, s2 * 1.6, brasa); }
        }
      });
    },
    /* nave do templo: colunas em fila, altar e a imagem do deus no fundo, feixes das janelas altas, velas e incenso */
    nave(P) {
      const F = FUNDOS, kr = P.kr, m = F.materialDe(P), vela = [255, 170, 90], caiu = P.reg === 'limiar';
      let luzJ = [200, 200, 190];
      const luzes = [{ z: 3.6, lado: 0, rgb: vela, k: 0.8 }, { z: 2.2, lado: 0, rgb: luzJ, k: 0.4 }];
      F.tunel(P, {
        forma: F.formaReino(kr), larg: 1300, yt: -200, yf: 600, z0: 0.62, zf: 4.8, dz: 0.38, cor: m.pedra, amb: 0.32, queda: 0.25, luzes, dx: 0, ins: 26, costela: i => i % 2 === 1, fiadas: [480],
        fundo(P, g) {
          const F = FUNDOS, c = P.c, z = 4.8, s = 2.2 / z; c.fillStyle = F.css(g.tinge(m.pedra, 0.5, z)); c.fillRect(0, 0, P.W, P.H);
          const a = g.pr(g.cx - 70, -40, z), e = g.pr(g.cx + 70, 250, z); luzJ = F.janelaCeu(P, a[0], a[1], e[0], e[1], F.formaReino(kr));
          F.feixe(P, (a[0] + e[0]) / 2, e[1], e[0] - a[0], g.cx - 60, g.pr(g.cx, 600, 1.8)[1], 280, luzJ, 0.2);
          /* altar e a imagem: sem rosto em Ferro (o nicho vazio), disco solar na Memória, muitos braços na Vida, sentada em Jade */
          const d = g.pr(g.cx, 600, z), cor = F.css(F.mul(g.tinge(m.pedra, 0.9, z), 0.7));
          c.fillStyle = cor; c.fillRect(d[0] - 50 * s, d[1] - 36 * s, 100 * s, 36 * s);
          const y = d[1] - 36 * s; c.fillStyle = cor;
          if (kr === 'chines') { c.beginPath(); c.ellipse(d[0], y - 30 * s, 34 * s, 30 * s, 0, Math.PI, 0); c.fill(); c.beginPath(); c.ellipse(d[0], y - 74 * s, 14 * s, 16 * s, 0, 0, Math.PI * 2); c.fill(); c.fillRect(d[0] - 22 * s, y - 60 * s, 44 * s, 30 * s); }
          else if (kr === 'indiano') { c.fillRect(d[0] - 12 * s, y - 90 * s, 24 * s, 90 * s); c.beginPath(); c.ellipse(d[0], y - 100 * s, 10 * s, 12 * s, 0, 0, Math.PI * 2); c.fill(); c.strokeStyle = cor; c.lineWidth = 5 * s; c.lineCap = 'round'; c.beginPath(); for (let k = 0; k < 4; k++) for (const sd of [-1, 1]) { const ay = y - (78 - k * 12) * s; c.moveTo(d[0] + sd * 10 * s, ay); c.lineTo(d[0] + sd * (34 + k * 4) * s, ay - (18 - k * 8) * s); } c.stroke(); }
          else if (kr === 'egipcio') { c.fillRect(d[0] - 14 * s, y - 100 * s, 28 * s, 100 * s); c.beginPath(); c.moveTo(d[0] - 18 * s, y - 100 * s); c.lineTo(d[0] - 8 * s, y - 128 * s); c.lineTo(d[0] + 8 * s, y - 128 * s); c.lineTo(d[0] + 18 * s, y - 100 * s); c.fill(); F.brilho(P, d[0], y - 150 * s, 40 * s, [240, 190, 90], 0.5); c.fillStyle = 'rgba(240,200,110,0.85)'; c.beginPath(); c.arc(d[0], y - 150 * s, 14 * s, 0, Math.PI * 2); c.fill(); }
          else if (kr === 'romano') { for (let k = -2; k <= 2; k++) { const nx = d[0] + k * 34 * s; c.fillStyle = F.css(F.mul(P.cEsc, 0.5)); c.beginPath(); c.moveTo(nx - 12 * s, y); c.lineTo(nx - 12 * s, y - 70 * s); c.arc(nx, y - 70 * s, 12 * s, Math.PI, 0); c.lineTo(nx + 12 * s, y); c.fill(); if (k !== 1) { c.fillStyle = cor; c.fillRect(nx - 5 * s, y - 64 * s, 10 * s, 60 * s); c.beginPath(); c.arc(nx, y - 68 * s, 5 * s, 0, Math.PI * 2); c.fill(); } } }
          else { c.fillRect(d[0] - 16 * s, y - 110 * s, 32 * s, 110 * s); c.beginPath(); c.ellipse(d[0], y - 118 * s, 11 * s, 13 * s, 0, 0, Math.PI * 2); c.fill(); if (!kr) { c.fillRect(d[0] - 3 * s, y - 190 * s, 6 * s, 60 * s); c.fillRect(d[0] - 22 * s, y - 172 * s, 44 * s, 6 * s); } }
          for (let k = 0; k < 7; k++) F.vela(P, d[0] + (k - 3) * 14 * s, d[1] - 36 * s, s * 1.3);
          if (caiu) F.brilho(P, d[0], y - 60 * s, 80 * s, [160, 40, 40], 0.3);
        },
        faixa(P, i, za, zb, g, b) {
          const F = FUNDOS, z = za, s = 1 / z, c = P.c;
          if (i % 2 === 0) for (const X of [g.cx - 360, g.cx + 360]) { const pb = g.pr(X, 600, z), pt = g.pr(X, -40, z); F.pilar(P, pb[0], pb[1], 56 * s, pb[1] - pt[1], kr, g.tinge(m.pedra, b * 1.05, z), luzJ); }
          /* bancos e fiéis de capa */
          if (i % 2 === 1 && i > 1) for (const sd of [-1, 1]) { const p = g.pr(g.cx + sd * 170, 600, z); c.fillStyle = F.css(g.tinge(m.madeira, b * 0.8, z)); c.fillRect(p[0] - 110 * s, p[1] - 34 * s, 220 * s, 12 * s); if (P.rnd() < 0.5) F.pessoa(P, p[0] + P.rr(-60, 60) * s, p[1] - 10 * s, 2.2 * s, F.css(F.mul(g.escuro, 0.8)), 'capa'); }
          if (i === 2) { const p = g.pr(g.cx + 120, 600, z); c.strokeStyle = F.css(F.mul(m.madeira, 0.5)); c.lineWidth = 2 * s; c.beginPath(); c.moveTo(p[0], p[1] - 140 * s); c.lineTo(p[0], p[1]); c.stroke(); F.fumaca(P, p[0], p[1] - 140 * s, 260 * s, F.mix(P.cNev, [200, 190, 180], 0.4), 0.12, 0.6, 0.1); }
        }
      });
    },
    /* taverna: vigas baixas, lareira na parede, mesas, barris, o balcão no fundo, lamparinas penduradas */
    taverna(P) {
      const F = FUNDOS, kr = P.kr, m = F.materialDe(P), fogo = [255, 140, 60], lamp = [255, 180, 100], lado = P.lado();
      const luzes = [{ z: 1.9, lado, rgb: fogo, k: 1 }, { z: 3.2, lado: 0, rgb: lamp, k: 0.6 }];
      const madeira = m.madeira, parede = kr === 'egipcio' ? [150, 120, 84] : kr === 'grego' ? [130, 126, 118] : F.mix(m.pedra, madeira, 0.35);
      F.tunel(P, {
        forma: kr === 'chines' ? 'misula' : kr === 'egipcio' ? 'trapezio' : 'reto', larg: 1700, yt: 40, yf: 600, z0: 0.62, zf: 3.8, dz: 0.32, cor: parede, corChao: F.mul(madeira, 0.9), amb: 0.32, queda: 0.3, luzes, dx: P.rr(-0.05, 0.05),
        fundo(P, g) {
          const F = FUNDOS, c = P.c, z = 3.8, s = 2.2 / z; c.fillStyle = F.css(g.tinge(parede, 0.55, z)); c.fillRect(0, 0, P.W, P.H);
          /* o balcão, as prateleiras de jarros e garrafas, e uma janelinha */
          const a = g.pr(g.cx - 300, 600, z), e = g.pr(g.cx + 300, 470, z); c.fillStyle = F.css(g.tinge(F.mul(madeira, 0.8), 0.7, z)); c.fillRect(a[0], e[1], e[0] - a[0], a[1] - e[1]);
          for (const Y of [330, 400]) { const p = g.pr(g.cx - 260, Y, z), q = g.pr(g.cx + 260, Y, z); c.fillStyle = F.css(g.tinge(madeira, 0.6, z)); c.fillRect(p[0], p[1], q[0] - p[0], 3 * s); for (let k = 0; k < 14; k++) { const x = p[0] + (q[0] - p[0]) * (k + 0.5) / 14, h = P.rr(10, 20) * s; c.fillStyle = F.css(g.tinge(P.rnd() < 0.5 ? [90, 110, 80] : [130, 90, 60], 0.8, z)); c.fillRect(x - 3 * s, p[1] - h, 6 * s, h); } }
          const j0 = g.pr(g.cx + 380, 200, z), j1 = g.pr(g.cx + 500, 330, z); F.janelaCeu(P, j0[0], j0[1], j1[0], j1[1], 'reto');
          F.pessoa(P, g.pr(g.cx - 80, 600, z)[0], e[1] + 2, s * 1.6, F.css(F.mul(g.escuro, 0.8)), 'capa');
          if (kr === 'chines') F.lanternas(P, g.pr(g.cx - 400, 120, z)[0], g.pr(g.cx + 400, 120, z)[0], g.pr(g.cx, 120, z)[1], 7, s * 1.4);
        },
        faixa(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c, z = za, s = 1 / z;
          /* vigas do teto */
          if (i % 2 === 0) { const a = g.pr(g.xa, 40, z), e = g.pr(g.xb, 40, z); c.fillStyle = F.css(g.tinge(F.mul(madeira, 0.7), b, z)); c.fillRect(a[0], a[1], e[0] - a[0], 34 * s); for (const X of [g.xa + 30, g.xb - 30]) { const p = g.pr(X, 600, z); c.fillRect(p[0] - 14 * s, a[1], 28 * s, p[1] - a[1]); } }
          for (const l of luzes) if (l.z <= za && l.z > zb) {
            if (l.lado) { const p = g.pr(l.lado < 0 ? g.xa + 2 : g.xb - 2, 600, l.z), s2 = 1.7 / l.z; F.lareira(P, p[0] + (l.lado < 0 ? 60 : -60) * s2, p[1], s2, g.tinge(F.mul(m.pedra, 0.55), 0.7, l.z)); }
            else { const p = g.pr(g.cx, 150, l.z), s2 = 1.8 / l.z; c.strokeStyle = F.css(F.mul(g.escuro, 0.8)); c.lineWidth = 1.2 * s2; c.beginPath(); c.moveTo(p[0], g.pr(g.cx, 40, l.z)[1]); c.lineTo(p[0], p[1]); c.stroke(); c.fillStyle = 'rgba(255,200,120,0.9)'; c.fillRect(p[0] - 5 * s2, p[1], 10 * s2, 14 * s2); F.brilho(P, p[0], p[1] + 7 * s2, 140 * s2, l.rgb, 0.35); }
          }
          /* mesas, bancos e gente */
          if (i % 2 === 1) { const sd = i % 4 === 1 ? -1 : 1, p = g.pr(g.cx + sd * P.rr(160, 300), 600, (za + zb) / 2), s3 = 2.1 / ((za + zb) / 2), cor = F.css(g.tinge(madeira, b * 0.9, za)); F.mesa(P, p[0], p[1], s3, cor, true); if (P.rnd() < 0.7) F.pessoa(P, p[0] + P.rr(-60, 60) * s3, p[1], s3 * 1.1, F.css(F.mul(g.escuro, 0.9)), 'capa'); }
          if (i === 1 || i === 6) { const sd = i === 1 ? lado * -1 : lado, p = g.pr(sd < 0 ? g.xa + 90 : g.xb - 90, 600, z), cor = F.css(g.tinge(F.mul(madeira, 1.1), b, z)); F.barril(P, p[0], p[1], 1.8 * s, cor); F.barril(P, p[0] + sd * -50 * s, p[1], 1.8 * s, cor); F.barril(P, p[0] + sd * -25 * s, p[1] - 106 * s, 1.8 * s, cor); }
        }
      });
    },
    /* mercado coberto: tesouras do telhado, bancas de toldo dos dois lados, cestos, gente */
    mercado(P) {
      const F = FUNDOS, kr = P.kr, m = F.materialDe(P), dia = [210, 205, 190], lamp = [255, 170, 90];
      const luzes = [{ z: 2.4, lado: 0, rgb: P.acesas > 0.5 ? lamp : dia, k: 0.6 }];
      const toldos = [[130, 50, 40], [150, 120, 60], [70, 90, 80], [120, 80, 50], m.pano];
      F.tunel(P, {
        forma: kr === 'chines' ? 'misula' : kr === 'grego' || kr === 'egipcio' ? 'reto' : 'arco', larg: 1900, yt: -160, yf: 600, z0: 0.62, zf: 5, dz: 0.4, cor: m.pedra, amb: 0.45, queda: 0.25, luzes, dx: 0, ins: 22, costela: () => true,
        fundo(P, g) { const F = FUNDOS, c = P.c, z = 5; c.fillStyle = F.css(g.tinge(m.pedra, 0.5, z)); c.fillRect(0, 0, P.W, P.H); const a = g.pr(g.cx - 220, 0, z), e = g.pr(g.cx + 220, 600, z); F.janelaCeu(P, a[0], a[1], e[0], e[1], F.formaReino(kr)); F.feixe(P, g.cx, e[1] - 100, 200, g.cx, P.H, 500, dia, 0.12); },
        faixa(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c, z = (za + zb) / 2, s = 1 / z;
          for (const sd of [-1, 1]) {
            if ((i + (sd > 0 ? 1 : 0)) % 2) continue;
            const X = g.cx + sd * 560, p = g.pr(X, 600, z), cor = toldos[(i + (sd > 0 ? 2 : 0)) % toldos.length], toldo = F.css(g.tinge(cor, b * 1.1, z));
            /* balcão, mercadoria e o toldo listrado inclinado para a rua */
            c.fillStyle = F.css(g.tinge(m.madeira, b, z)); c.fillRect(p[0] - 120 * s, p[1] - 90 * s, 240 * s, 90 * s);
            for (let k = 0; k < 6; k++) { c.fillStyle = F.css(g.tinge(toldos[(k + i) % toldos.length], b * 0.9, z)); c.beginPath(); c.ellipse(p[0] - 100 * s + k * 40 * s, p[1] - 96 * s, 16 * s, 10 * s, 0, Math.PI, 0); c.fill(); }
            c.fillStyle = toldo; c.beginPath(); c.moveTo(p[0] - 130 * s, p[1] - 230 * s); c.lineTo(p[0] + 130 * s, p[1] - 230 * s); c.lineTo(p[0] + 150 * s - sd * 40 * s, p[1] - 170 * s); c.lineTo(p[0] - 150 * s - sd * 40 * s, p[1] - 170 * s); c.fill();
            c.fillStyle = F.css(F.mul(g.tinge(cor, b, z), 0.6)); for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(p[0] - 130 * s + k * 52 * s, p[1] - 230 * s); c.lineTo(p[0] - 104 * s + k * 52 * s, p[1] - 230 * s); c.lineTo(p[0] - 110 * s + k * 60 * s - sd * 40 * s, p[1] - 170 * s); c.lineTo(p[0] - 140 * s + k * 60 * s - sd * 40 * s, p[1] - 170 * s); c.fill(); }
            c.fillStyle = F.css(g.tinge(m.madeira, b * 0.8, z)); c.fillRect(p[0] - 128 * s, p[1] - 230 * s, 5 * s, 230 * s); c.fillRect(p[0] + 123 * s, p[1] - 230 * s, 5 * s, 230 * s);
            c.strokeStyle = F.css(F.mul(g.escuro, 0.9)); c.lineWidth = Math.max(0.6, s); c.beginPath(); for (let k = 0; k < 4; k++) { const x = p[0] - 90 * s + k * 60 * s; c.moveTo(x, p[1] - 170 * s); c.lineTo(x, p[1] - 140 * s); } c.stroke();
            for (let k = 0; k < 4; k++) { c.fillStyle = F.css(g.tinge([120, 70, 50], b, z)); c.beginPath(); c.ellipse(p[0] - 90 * s + k * 60 * s, p[1] - 134 * s, 5 * s, 9 * s, 0, 0, Math.PI * 2); c.fill(); }
          }
          if (i % 2 === 0 && P.rnd() < 0.85) for (let k = 0; k < 2; k++) { const p = g.pr(g.cx + P.rr(-300, 300), 600, z); F.pessoa(P, p[0], p[1], 2.2 * s, F.css(F.mul(g.escuro, 0.9)), P.rnd() < 0.5 ? 'andando' : 'capa'); }
        }
      });
    },
    /* biblioteca (ou arquivo): estantes dos dois lados, escada, mesa de leitura com velas; frascos no arquivo da Memória, rolos em Jade */
    biblioteca(P) {
      const F = FUNDOS, kr = P.kr, m = F.materialDe(P), vela = [255, 170, 90];
      const luzes = [{ z: 1.8, lado: 0, rgb: vela, k: 0.8 }, { z: 3.6, lado: 0, rgb: vela, k: 0.45 }];
      const capas = [[110, 40, 32], [60, 70, 50], [120, 96, 60], [50, 50, 70], [90, 60, 40]];
      F.tunel(P, {
        forma: F.formaReino(kr), larg: 1300, yt: -60, yf: 600, z0: 0.62, zf: 4.6, dz: 0.34, cor: F.mix(m.pedra, m.madeira, 0.4), corChao: F.mul(m.madeira, 0.8), amb: 0.3, queda: 0.3, luzes, dx: 0, ins: 20, costela: i => i % 4 === 3,
        fundo(P, g) { const F = FUNDOS, c = P.c, z = 4.6; c.fillStyle = F.css(g.tinge(F.mix(m.pedra, m.madeira, 0.4), 0.5, z)); c.fillRect(0, 0, P.W, P.H); const a = g.pr(g.cx - 90, 60, z), e = g.pr(g.cx + 90, 340, z); const lj = F.janelaCeu(P, a[0], a[1], e[0], e[1], F.formaReino(kr)); F.feixe(P, g.cx, e[1], e[0] - a[0], g.cx - 40, P.H * 0.95, 300, lj, 0.12); },
        faixa(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c, zm = (za + zb) / 2;
          for (const X of [g.xa, g.xb]) {
            /* estante na parede: prateleiras e lombadas (frascos, rolos) */
            for (let Y = 120; Y < 600; Y += 60) {
              const a = g.pr(X, Y, za), e = g.pr(X, Y, zb); c.strokeStyle = F.css(g.tinge(m.madeira, b, za)); c.lineWidth = Math.max(1, 4 / za); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); c.stroke();
              const n = 7;
              for (let k = 0; k < n; k++) { if (P.rnd() < 0.12) continue; const z0 = za - (za - zb) * k / n, z1 = za - (za - zb) * (k + 0.8) / n, h = P.rr(34, 52); const q = [g.pr(X, Y, z0), g.pr(X, Y, z1), g.pr(X, Y - h, z1), g.pr(X, Y - h, z0)], p = new Path2D(); F.poli(p, q); c.fillStyle = F.css(g.tinge(kr === 'egipcio' ? [150, 160, 150] : capas[(k + i) % capas.length], b * 0.9, z0), kr === 'egipcio' ? 0.6 : 1); c.fill(p); }
            }
          }
          for (const l of luzes) if (l.z <= za && l.z > zb) {
            const p = g.pr(g.cx, 600, l.z), s = 2 / l.z; c.fillStyle = F.css(g.tinge(m.madeira, 1, l.z)); c.fillRect(p[0] - 90 * s, p[1] - 52 * s, 180 * s, 8 * s); c.fillRect(p[0] - 80 * s, p[1] - 44 * s, 8 * s, 44 * s); c.fillRect(p[0] + 72 * s, p[1] - 44 * s, 8 * s, 44 * s);
            c.fillStyle = 'rgba(220,210,180,0.7)'; c.beginPath(); c.moveTo(p[0] - 30 * s, p[1] - 54 * s); c.lineTo(p[0], p[1] - 58 * s); c.lineTo(p[0] + 30 * s, p[1] - 54 * s); c.lineTo(p[0], p[1] - 52 * s); c.fill();
            for (const d of [-60, 50]) F.vela(P, p[0] + d * s, p[1] - 52 * s, s * 1.4);
            if (l.z < 2.5) F.pessoa(P, p[0] - 110 * s, p[1], s * 2, F.css(F.mul(g.escuro, 0.8)), 'capa');
          }
          if (i === 3) { const X = g.xa + 70, a = g.pr(X, 600, zm), e = g.pr(X + 40, 60, zm), s = 1 / zm; c.strokeStyle = F.css(g.tinge(m.madeira, b, zm)); c.lineWidth = 6 * s; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); c.moveTo(a[0] + 60 * s, a[1]); c.lineTo(e[0] + 60 * s, e[1]); for (let k = 1; k < 12; k++) { const t = k / 12; c.moveTo(a[0] + (e[0] - a[0]) * t, a[1] + (e[1] - a[1]) * t); c.lineTo(a[0] + (e[0] - a[0]) * t + 60 * s, a[1] + (e[1] - a[1]) * t); } c.stroke(); }
        }
      });
    },
    /* oficina: forja acesa, bigorna, ferramentas na parede, bancada, correntes; em Ferro, máscaras de ferro penduradas */
    oficina(P) {
      const F = FUNDOS, kr = P.kr, m = F.materialDe(P), fogo = [255, 130, 50], lado = P.lado();
      const luzes = [{ z: 2.2, lado, rgb: fogo, k: 1.1 }];
      F.tunel(P, {
        forma: kr === 'chines' ? 'misula' : 'reto', larg: 1500, yt: 0, yf: 600, z0: 0.62, zf: 3.6, dz: 0.3, cor: F.mix(m.pedra, [60, 50, 44], 0.4), corChao: [50, 44, 40], amb: 0.25, queda: 0.3, luzes, dx: P.rr(-0.05, 0.05),
        fundo(P, g) { const F = FUNDOS, c = P.c, z = 3.6, s = 2 / z; c.fillStyle = F.css(g.tinge(F.mix(m.pedra, [60, 50, 44], 0.4), 0.45, z)); c.fillRect(0, 0, P.W, P.H); for (let k = 0; k < 9; k++) { const p = g.pr(g.cx - 320 + k * 80, 240, z); c.strokeStyle = F.css(F.mul(g.escuro, 0.7)); c.lineWidth = 3 * s; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0], p[1] + P.rr(50, 90) * s); c.stroke(); if (kr === 'romano' && k % 2 === 0) { c.fillStyle = F.css(g.tinge([90, 90, 94], 0.9, z)); c.beginPath(); c.ellipse(p[0], p[1] + 110 * s, 12 * s, 16 * s, 0, 0, Math.PI * 2); c.fill(); c.fillStyle = F.css(F.mul(g.escuro, 0.5)); c.fillRect(p[0] - 7 * s, p[1] + 106 * s, 5 * s, 2 * s); c.fillRect(p[0] + 2 * s, p[1] + 106 * s, 5 * s, 2 * s); } } },
        faixa(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c, z = za, s = 1 / z;
          for (const l of luzes) if (l.z <= za && l.z > zb) {
            const p = g.pr(l.lado < 0 ? g.xa + 160 : g.xb - 160, 600, l.z), s2 = 1.8 / l.z;
            c.fillStyle = F.css(g.tinge(m.pedra, 0.9, l.z)); c.fillRect(p[0] - 90 * s2, p[1] - 80 * s2, 180 * s2, 80 * s2); c.beginPath(); c.moveTo(p[0] - 70 * s2, p[1] - 80 * s2); c.lineTo(p[0] - 20 * s2, p[1] - 300 * s2); c.lineTo(p[0] + 20 * s2, p[1] - 300 * s2); c.lineTo(p[0] + 70 * s2, p[1] - 80 * s2); c.fill();
            F.brilho(P, p[0], p[1] - 84 * s2, 260 * s2, l.rgb, 0.5); F.brilho(P, p[0], p[1] - 84 * s2, 50 * s2, [255, 220, 150], 0.8);
            P.fogo = { x: p[0], y: p[1] - 80 * s2, s: s2 * 0.8 };
            /* bigorna e o ferreiro */
            const a = g.pr(g.cx + l.lado * -40, 600, l.z - 0.4), s3 = 1.8 / (l.z - 0.4); c.fillStyle = F.css(F.mul(g.escuro, 0.6)); c.fillRect(a[0] - 16 * s3, a[1] - 40 * s3, 32 * s3, 40 * s3); c.beginPath(); c.moveTo(a[0] - 50 * s3, a[1] - 52 * s3); c.lineTo(a[0] + 40 * s3, a[1] - 52 * s3); c.quadraticCurveTo(a[0] + 54 * s3, a[1] - 48 * s3, a[0] + 60 * s3, a[1] - 40 * s3); c.lineTo(a[0] - 34 * s3, a[1] - 40 * s3); c.fill();
            F.pessoa(P, a[0] - 70 * s3 * l.lado, a[1], s3 * 1.7, F.css(F.mul(g.escuro, 0.7)), 'bracos');
          }
          if (i % 3 === 0) for (const X of [g.xa, g.xb]) for (let k = 0; k < 3; k++) { const p = g.pr(X, 260 + k * 20, za - (za - zb) * (k / 3)); c.strokeStyle = F.css(g.tinge([70, 66, 64], b * 1.2, z)); c.lineWidth = 3 * s; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0], p[1] + P.rr(60, 110) * s); c.stroke(); }
          if (i === 4) { const p = g.pr(lado < 0 ? g.xb - 200 : g.xa + 200, 600, z), cor = F.css(g.tinge(m.madeira, b, z)); c.fillStyle = cor; c.fillRect(p[0] - 140 * s, p[1] - 70 * s, 280 * s, 12 * s); c.fillRect(p[0] - 130 * s, p[1] - 58 * s, 10 * s, 58 * s); c.fillRect(p[0] + 120 * s, p[1] - 58 * s, 10 * s, 58 * s); }
        }
      });
    },
    /* porão: abóbada baixa de tijolo, barris deitados, caixas, a escada descendo da porta com luz */
    porao(P) {
      const F = FUNDOS, m = F.materialDe(P), lamp = [255, 170, 90], dia = [190, 190, 180];
      const luzes = [{ z: 1.4, lado: -1, rgb: dia, k: 0.6 }, { z: 3, lado: 1, rgb: lamp, k: 0.6 }];
      const g = F.tunel(P, {
        forma: 'arco', larg: 1300, yt: 120, yf: 600, z0: 0.62, zf: 4.5, dz: 0.35, cor: F.mix(m.pedra, [104, 70, 52], 0.4), amb: 0.25, queda: 0.35, luzes, ins: 20, costela: i => i % 2 === 0, fiadas: [450, 520],
        faixa(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c, z = za, s = 1 / z;
          if (i % 2 === 1) for (const sd of [-1, 1]) { const p = g.pr(sd < 0 ? g.xa + 100 : g.xb - 100, 600, z), cor = F.css(g.tinge([90, 64, 42], b, z)); for (let k = 0; k < 2; k++) { c.fillStyle = cor; c.beginPath(); c.ellipse(p[0] - sd * k * 70 * s, p[1] - 40 * s, 34 * s, 40 * s, 0, 0, Math.PI * 2); c.fill(); c.strokeStyle = F.css(F.mul(g.escuro, 0.6)); c.lineWidth = 2 * s; c.beginPath(); c.ellipse(p[0] - sd * k * 70 * s, p[1] - 40 * s, 22 * s, 28 * s, 0, 0, Math.PI * 2); c.stroke(); } }
          if (i === 2) { const p = g.pr(g.cx + 60, 600, z), cor = F.css(g.tinge(m.madeira, b, z)); c.fillStyle = cor; c.fillRect(p[0] - 60 * s, p[1] - 70 * s, 70 * s, 70 * s); c.fillRect(p[0] + 20 * s, p[1] - 50 * s, 50 * s, 50 * s); c.fillRect(p[0] - 40 * s, p[1] - 120 * s, 50 * s, 50 * s); }
          for (const l of luzes) if (l.z <= za && l.z > zb && l.lado > 0) { const p = g.pr(g.xb - 6, 400, l.z); F.tocha(P, p[0], p[1], 2 / l.z, l.rgb); }
        }
      });
      /* escada de pedra descendo da porta do alto, com a luz de fora */
      F.plano(P, 'meio'); const c = P.c, top = g.pr(g.xa + 40, 140, 1.4), s = 1 / 1.4;
      c.fillStyle = F.css(F.mix(P.cH, [230, 225, 210], 0.3), 0.6); c.fillRect(top[0], top[1], 100 * s, 120 * s); F.feixe(P, top[0] + 50 * s, top[1] + 60 * s, 100 * s, top[0] + 200 * s, P.H * 0.92, 300 * s, dia, 0.16);
      c.fillStyle = F.css(F.mul(F.mix(m.pedra, [104, 70, 52], 0.4), 0.45)); for (let k = 0; k < 9; k++) { const y = top[1] + 120 * s + k * 26 * s; c.fillRect(top[0] - 20 * s + k * 26 * s, y, 130 * s, 10 * s); }
    },
    /* cripta: sarcófagos em fila, nichos de caveiras nas paredes, velas e a efígie no fundo */
    cripta(P) {
      const F = FUNDOS, kr = P.kr, m = F.materialDe(P), vela = [255, 170, 90], osso = [200, 190, 170];
      const luzes = [{ z: 2, lado: 0, rgb: vela, k: 0.7 }, { z: 4, lado: 0, rgb: vela, k: 0.4 }];
      F.tunel(P, {
        forma: F.formaReino(kr), larg: 1200, yt: 40, yf: 600, z0: 0.62, zf: 5, dz: 0.36, cor: F.pedraDe(P), amb: 0.22, queda: 0.3, luzes, dx: 0, ins: 24, costela: i => i % 2 === 0, fiadas: [420, 500],
        fundo(P, g) { const F = FUNDOS, c = P.c, z = 5, s = 2 / z; c.fillStyle = F.css(g.tinge(F.pedraDe(P), 0.4, z)); c.fillRect(0, 0, P.W, P.H); const p = g.pr(g.cx, 600, z); c.fillStyle = F.css(g.tinge(F.pedraDe(P), 0.7, z)); c.fillRect(p[0] - 14 * s, p[1] - 130 * s, 28 * s, 130 * s); c.beginPath(); c.ellipse(p[0], p[1] - 142 * s, 11 * s, 13 * s, 0, 0, Math.PI * 2); c.fill(); for (let k = 0; k < 5; k++) F.vela(P, p[0] + (k - 2) * 16 * s, p[1] - 4 * s, s * 1.2); },
        faixa(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c, z = (za + zb) / 2, s = 1 / z;
          for (const X of [g.xa, g.xb]) for (const Y of [440, 520]) { const q = [g.pr(X, Y - 36, za - 0.04), g.pr(X, Y - 36, zb + 0.04), g.pr(X, Y, zb + 0.04), g.pr(X, Y, za - 0.04)], p = new Path2D(); F.poli(p, q); c.fillStyle = F.css(F.mix(g.escuro, g.tinge(F.pedraDe(P), b, z), 0.25)); c.fill(p); const mm = g.pr(X + (X < g.cx ? 8 : -8), Y - 14, z); F.caveira(P, mm[0], mm[1], 2.2 * s, F.css(g.tinge(osso, b * 0.7, z))); }
          if (i % 2 === 1) for (const sd of [-1, 1]) { const p = g.pr(g.cx + sd * 260, 600, z); F.sarcofago(P, p[0], p[1], 1.8 * s, F.css(g.tinge(m.pedra, b * 1.05, z))); if (sd > 0) F.vela(P, p[0] - 140 * s, p[1] - 2 * s, 2 * s); }
        }
      });
    }
  },
  /* pedra do lugar, puxada para o cinza quente da tocha */
  pedraDe(P, k) { const F = FUNDOS; return F.mix(F.rgb(P.R.solo || '#2a2622'), k || [118, 104, 90], 0.45); },
  /* moldura de perto do subsolo: pingos de cal no alto, teia nos cantos */
  bocaSubsolo(P) {
    const F = FUNDOS, c = P.c, v = P.variante;
    F.plano(P, 'frente');
    if (v === 'gelo' || v === 'gruta') {
      /* estalactites (de gelo, translúcidas) na borda de cima */
      const gelo = v === 'gelo';
      c.fillStyle = gelo ? F.css([150, 190, 215], 0.55) : P.css(1);
      for (let i = 0; i < 16; i++) { const x = P.V0 + P.VW * P.rr(0, 1), w = P.rr(10, 34), h = P.rr(30, gelo ? 150 : 110); c.beginPath(); c.moveTo(x - w / 2, -2); c.quadraticCurveTo(x - w * 0.2, h * 0.5, x + P.rr(-3, 3), h); c.quadraticCurveTo(x + w * 0.2, h * 0.5, x + w / 2, -2); c.fill(); }
      if (gelo) { c.strokeStyle = 'rgba(220,240,255,0.35)'; c.lineWidth = 1; c.beginPath(); for (let i = 0; i < 10; i++) { const x = P.V0 + P.VW * P.rr(0, 1); c.moveTo(x, 0); c.lineTo(x + P.rr(-2, 2), P.rr(20, 90)); } c.stroke(); }
    } else if (v !== 'cisterna' && v !== 'raizes') {
      c.strokeStyle = F.css(F.mix(P.cNev, [200, 200, 200], 0.3), 0.16); c.lineWidth = 0.8;
      for (const lado of [-1, 1]) { const x0 = lado < 0 ? P.V0 : P.V0 + P.VW; c.beginPath(); for (let k = 0; k < 7; k++) { const a = (k / 6) * Math.PI / 2, r = P.rr(90, 140); c.moveTo(x0, 0); c.lineTo(x0 - lado * Math.cos(a) * r, Math.sin(a) * r); } for (let rr = 26; rr < 130; rr += 22) { c.moveTo(x0, rr); for (let k = 1; k <= 6; k++) { const a = (k / 6) * Math.PI / 2; c.lineTo(x0 - lado * Math.cos(a) * rr * 1.1, Math.sin(a) * rr * 1.1); } } c.stroke(); }
    }
  },
  SUBSOLO: {
    /* catacumba: corredor de nichos (caveiras; jarros em Jade e na Memória; figuras na Vida) */
    catacumba(P) {
      const F = FUNDOS, kr = P.kr, tocha = [255, 150, 70], osso = F.mix([206, 194, 170], P.cEsc, 0.25);
      const oque = kr === 'chines' || kr === 'egipcio' ? 'jarro' : kr === 'indiano' ? 'figura' : 'caveira';
      const luzes = [{ z: 1.5, lado: -1, rgb: tocha, k: 0.9 }, { z: 3.4, lado: 1, rgb: tocha, k: 0.65 }, { z: 5.8, lado: -1, rgb: tocha, k: 0.45 }];
      F.tunel(P, {
        forma: F.formaReino(kr), larg: 720, yt: 10, yf: 600, z0: 0.62, zf: 7.6, dz: 0.5, cor: F.pedraDe(P), amb: 0.2, queda: 0.32, luzes, ins: 24, fiadas: [372, 432, 492, 552], costela: i => i % 2 === 1,
        faixa(P, i, za, zb, g, b) {
          const c = P.c, zm = (za + zb) / 2, s = 2.3 / zm, d = (za - zb) * 0.12;
          for (const X of [g.xa, g.xb]) for (const [Y1, Y2] of [[392, 428], [452, 488], [512, 548]]) {
            const q = [g.pr(X, Y1, za - d), g.pr(X, Y1, zb + d), g.pr(X, Y2, zb + d), g.pr(X, Y2, za - d)], p = new Path2D(); FUNDOS.poli(p, q);
            c.fillStyle = FUNDOS.css(FUNDOS.mix(g.escuro, g.tinge(FUNDOS.pedraDe(P), b, zm), 0.28)); c.fill(p);
            const m = g.pr(X + (X < g.cx ? 6 : -6), (Y1 + Y2) / 2 + 6, zm), cor = FUNDOS.css(g.tinge(osso, b * 0.75, zm));
            if (P.rnd() < 0.2) continue;
            if (oque === 'caveira') { FUNDOS.caveira(P, m[0], m[1] - 2 * s, s, cor); if (P.rnd() < 0.5) FUNDOS.caveira(P, m[0] + (X < g.cx ? -5 : 5) * s, m[1] - 1 * s, s * 0.9, cor); }
            else if (oque === 'jarro') { c.fillStyle = cor; c.beginPath(); c.ellipse(m[0], m[1] - 3 * s, 3.4 * s, 4.6 * s, 0, 0, Math.PI * 2); c.fill(); c.fillRect(m[0] - 1.6 * s, m[1] - 9.6 * s, 3.2 * s, 2.2 * s); }
            else { c.fillStyle = cor; c.beginPath(); c.ellipse(m[0], m[1] - 7 * s, 1.8 * s, 2 * s, 0, 0, Math.PI * 2); c.moveTo(m[0] - 3 * s, m[1] + 1 * s); c.lineTo(m[0], m[1] - 5 * s); c.lineTo(m[0] + 3 * s, m[1] + 1 * s); c.fill(); }
          }
          for (const l of luzes) if (l.z <= za && l.z > zb) { const X = l.lado < 0 ? g.xa + 4 : g.xb - 4, p = g.pr(X, 330, l.z); FUNDOS.tocha(P, p[0], p[1], 2.2 / l.z, l.rgb); }
        },
        fundo(P, g) { const c = P.c; c.fillStyle = FUNDOS.css(FUNDOS.mul(g.escuro, 0.4)); c.fillRect(0, 0, P.W, P.H); const p = g.pr(g.cx, 380, 7.6); FUNDOS.brilho(P, p[0], p[1], 40, [255, 140, 60], 0.18); }
      });
    },
    /* ossuário: paredes inteiras de caveiras e tíbias, lustre de ossos com velas e o altar de ossos no fundo */
    ossuario(P) {
      const F = FUNDOS, kr = P.kr, vela = [255, 170, 90], osso = F.mix([214, 200, 172], P.cEsc, 0.2);
      const luzes = [{ z: 2.4, lado: 0, rgb: vela, k: 0.8 }, { z: 5.2, lado: 0, rgb: vela, k: 0.6 }];
      const g = F.tunel(P, {
        forma: F.formaReino(kr), larg: 820, yt: 0, yf: 600, z0: 0.62, zf: 6.2, dz: 0.4, cor: F.mix(F.pedraDe(P), osso, 0.35), amb: 0.34, queda: 0.3, luzes, ins: 30, costela: () => true, corCostela: osso,
        faixa(P, i, za, zb, g, b) {
          const zm = (za + zb) / 2, s = 2.1 / zm, cor = FUNDOS.css(g.tinge(osso, b, zm));
          for (const X of [g.xa, g.xb]) for (let Y = 330; Y < 590; Y += 22) { const p = g.pr(X + (X < g.cx ? 3 : -3), Y, zm); FUNDOS.caveira(P, p[0], p[1], s, cor); }
          const c = P.c; c.strokeStyle = cor; c.lineWidth = Math.max(1, 2.4 / zm); c.lineCap = 'round'; c.beginPath();
          for (const X of [g.xa, g.xb]) for (const Y of [320, 590]) { const a = g.pr(X, Y, za), q = g.pr(X, Y, zb); c.moveTo(a[0], a[1]); c.lineTo(q[0], q[1]); }
          c.stroke();
        },
        fundo(P, g) {
          const c = P.c, F = FUNDOS; c.fillStyle = F.css(F.mul(g.escuro, 0.5)); c.fillRect(0, 0, P.W, P.H);
          const p = g.pr(g.cx, 520, 6.2), s = 1 / 6.2 * 3;
          c.fillStyle = F.css(g.tinge(osso, 0.6, 6.2)); c.beginPath(); c.moveTo(p[0] - 60 * s, p[1]); c.lineTo(p[0] - 40 * s, p[1] - 90 * s); c.lineTo(p[0] + 40 * s, p[1] - 90 * s); c.lineTo(p[0] + 60 * s, p[1]); c.fill();
          for (let k = 0; k < 9; k++) F.caveira(P, p[0] + (k - 4) * 12 * s, p[1] - 70 * s + Math.abs(k - 4) * 6 * s, s * 1.4, F.css(g.tinge(osso, 0.9, 6)));
          for (let k = 0; k < 5; k++) F.vela(P, p[0] + (k - 2) * 16 * s, p[1] - 92 * s, s * 1.5);
        }
      });
      /* lustre de ossos pendurado no meio do corredor */
      F.plano(P, 'meio');
      const z = 2.4, top = g.pr(g.cx, 0, z), p = g.pr(g.cx, 200, z), s = 2.4 / z, c = P.c, cor = F.css(F.mix(osso, P.cEsc, 0.3));
      c.strokeStyle = cor; c.lineWidth = 1.4 * s; c.beginPath(); c.moveTo(top[0], top[1]); c.lineTo(p[0], p[1]); c.stroke();
      c.lineWidth = 2 * s; c.beginPath(); c.ellipse(p[0], p[1], 40 * s, 8 * s, 0, 0, Math.PI * 2); c.stroke();
      for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2, x = p[0] + Math.cos(a) * 40 * s, y = p[1] + Math.sin(a) * 8 * s; F.caveira(P, x, y + 5 * s, s * 0.9, cor); if (k % 2 === 0) F.vela(P, x, y - 2 * s, s * 0.9); }
    },
    /* esgoto: abóbada de tijolo, canal no meio, calçadas, grelhas com luz caindo na água */
    esgoto(P) {
      const F = FUNDOS, kr = P.kr, tocha = [255, 150, 70], dia = [190, 200, 205];
      const tijolo = F.mix(F.pedraDe(P), [104, 70, 52], 0.35), luzes = [{ z: 1.8, lado: 1, rgb: tocha, k: 0.8 }, { z: 4.2, lado: 0, rgb: dia, k: 0.6 }];
      const forma = kr === 'egipcio' || kr === 'grego' ? 'reto' : kr === 'chines' ? 'misula' : 'arco';
      const g = F.tunel(P, {
        forma, larg: 1100, yt: -40, yf: 600, z0: 0.62, zf: 8, dz: 0.5, cor: tijolo, amb: 0.3, queda: 0.3, luzes, ins: 30, fiadas: [560], costela: i => i % 2 === 0,
        chao(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c, pr = g.pr, ca = g.xa + (g.xb - g.xa) * 0.25, cb = g.xb - (g.xb - g.xa) * 0.25;
          const calc = (x0, x1, cor) => { const q = [pr(x0, 600, za), pr(x1, 600, za), pr(x1, 600, zb), pr(x0, 600, zb)], p = new Path2D(); F.poli(p, q); c.fillStyle = F.css(cor); c.fill(p); };
          calc(g.xa, ca, g.tinge(F.mul(tijolo, 0.9), b * 0.8, za)); calc(cb, g.xb, g.tinge(F.mul(tijolo, 0.9), b * 0.8, za));
          const q = [pr(ca, 630, za), pr(cb, 630, za), pr(cb, 630, zb), pr(ca, 630, zb)], p = new Path2D(); F.poli(p, q);
          c.fillStyle = F.css(g.tinge([34, 40, 32], b * 0.6, za)); c.fill(p);
          c.strokeStyle = F.css(g.tinge([120, 130, 110], b, za), 0.3); c.lineWidth = 1; c.beginPath(); for (let k = 0; k < 3; k++) { const X = ca + (cb - ca) * P.rnd(), a = pr(X, 630, za), e = pr(X + 30, 630, za); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); } c.stroke();
          for (const X of [ca, cb]) { const a = pr(X, 600, za), e = pr(X, 600, zb), a2 = pr(X, 630, za); c.strokeStyle = F.css(g.tinge(tijolo, b * 1.1, za), 0.8); c.lineWidth = Math.max(1, 3 / za); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); c.stroke(); c.fillStyle = F.css(F.mul(g.escuro, 0.8)); c.fillRect(Math.min(a[0], a2[0]), a[1], Math.abs(a2[0] - a[0]) + 1, a2[1] - a[1]); }
        },
        faixa(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c;
          /* bocas de cano escorrendo para o canal */
          if (i % 3 === 1) for (const X of [g.xa, g.xb]) { const zm = (za + zb) / 2, p = g.pr(X, 520, zm), s = 2.4 / zm; c.fillStyle = F.css(F.mul(g.escuro, 0.5)); c.beginPath(); c.ellipse(p[0], p[1], 6 * s, 8 * s, 0, 0, Math.PI * 2); c.fill(); c.strokeStyle = F.css([120, 140, 120], 0.35); c.lineWidth = 2 * s; c.beginPath(); c.moveTo(p[0], p[1] + 6 * s); c.quadraticCurveTo(p[0] + (X < g.cx ? 14 : -14) * s, p[1] + 16 * s, p[0] + (X < g.cx ? 18 : -18) * s, p[1] + 34 * s); c.stroke(); }
          for (const l of luzes) if (l.z <= za && l.z > zb) {
            if (l.lado) { const X = l.lado < 0 ? g.xa + 4 : g.xb - 4, p = g.pr(X, 380, l.z); F.tocha(P, p[0], p[1], 2.2 / l.z, l.rgb); }
            else { const t = g.pr(g.cx, g.yt + 20, l.z), f = g.pr(g.cx, 630, l.z), s = 2.4 / l.z; c.fillStyle = 'rgba(210,220,225,0.55)'; c.fillRect(t[0] - 26 * s, t[1] - 3 * s, 52 * s, 6 * s); c.strokeStyle = F.css(F.mul(g.escuro, 0.6)); c.lineWidth = 2 * s; c.beginPath(); for (let k = -2; k <= 2; k++) { c.moveTo(t[0] + k * 10 * s, t[1] - 3 * s); c.lineTo(t[0] + k * 10 * s, t[1] + 3 * s); } c.stroke(); F.feixe(P, t[0], t[1], 50 * s, f[0], f[1], 130 * s, l.rgb, 0.16); }
          }
        }
      });
      F.plano(P, 'frente');
      const f = g.pr(g.cx, 630, 0.9); F.aguaParada(P, f[1] - 4, P.H, [{ x: g.pr(g.cx, 0, 4.2)[0], y: f[1], rgb: dia, r: 40, a: 0.2 }], [26, 32, 26]);
    },
    /* mina: rocha bruta escorada de madeira, trilhos, vagonete, lanterna; lá no fundo, um brilho de ouro que não devia estar ali */
    mina(P) {
      const F = FUNDOS, lamp = [255, 170, 80], rocha = F.mix(F.pedraDe(P), [80, 74, 70], 0.3), madeira = [92, 66, 42];
      const luzes = [{ z: 1.6, lado: 0, rgb: lamp, k: 0.9 }, { z: 4.5, lado: 0, rgb: lamp, k: 0.5 }];
      const g = F.tunel(P, {
        forma: 'rocha', larg: 820, yt: 40, yf: 600, z0: 0.62, zf: 9, dz: 0.45, cor: rocha, amb: 0.28, queda: 0.35, luzes,
        fundo(P, g) { const F = FUNDOS, c = P.c; c.fillStyle = F.css(F.mul(g.escuro, 0.4)); c.fillRect(0, 0, P.W, P.H); const p = g.pr(g.cx, 420, 9); F.brilho(P, p[0], p[1], 50, [230, 180, 60], 0.22); c.fillStyle = 'rgba(255,214,110,0.7)'; c.beginPath(); c.ellipse(p[0], p[1], 6, 1.6, 0, 0, Math.PI * 2); c.fill(); },
        chao(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c, pr = g.pr, q = [pr(g.xa, 600, za), pr(g.xb, 600, za), pr(g.xb, 600, zb), pr(g.xa, 600, zb)], p = new Path2D(); F.poli(p, q);
          c.fillStyle = F.css(g.tinge(F.mul(rocha, 0.8), b * 0.8, za)); c.fill(p);
          /* dormentes e trilhos */
          const zm = (za + zb) / 2; c.fillStyle = F.css(g.tinge(madeira, b * 0.8, zm)); const d0 = pr(g.cx - 150, 600, zm), d1 = pr(g.cx + 150, 600, zm); c.fillRect(d0[0], d0[1] - 3 / zm, d1[0] - d0[0], 7 / zm);
          c.strokeStyle = F.css(g.tinge([150, 140, 130], b * 1.2, za)); c.lineWidth = Math.max(1, 3 / za); c.beginPath(); for (const X of [g.cx - 110, g.cx + 110]) { const a = pr(X, 598, za), e = pr(X, 598, zb); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); } c.stroke();
        },
        faixa(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c;
          /* veios de minério que brilham na luz */
          for (let k = 0; k < 2; k++) { const X = P.rnd() < 0.5 ? g.xa + 20 : g.xb - 20, p = g.pr(X, P.rr(200, 540), (za + zb) / 2); F.cintila(P, p[0], p[1], 5 / za, 0.25 * b); }
          if (i % 2 === 0) {
            /* escora: dois esteios e a viga, que vira silhueta de perto */
            const z = za, cor = F.css(g.tinge(madeira, b * 1.1, z)), s = 1 / z;
            const e0 = g.pr(g.xa + 60, 600, z), e1 = g.pr(g.xa + 90, 120, z), d0 = g.pr(g.xb - 60, 600, z), d1 = g.pr(g.xb - 90, 120, z);
            c.strokeStyle = cor; c.lineCap = 'butt'; c.lineWidth = 36 * s; c.beginPath(); c.moveTo(e0[0], e0[1]); c.lineTo(e1[0], e1[1]); c.moveTo(d0[0], d0[1]); c.lineTo(d1[0], d1[1]); c.stroke();
            c.lineWidth = 40 * s; c.beginPath(); c.moveTo(e1[0] - 20 * s, e1[1]); c.lineTo(d1[0] + 20 * s, d1[1]); c.stroke();
            c.lineWidth = 18 * s; c.beginPath(); c.moveTo(e1[0], e1[1] + 60 * s); c.lineTo(e1[0] + 60 * s, e1[1]); c.moveTo(d1[0], d1[1] + 60 * s); c.lineTo(d1[0] - 60 * s, d1[1]); c.stroke();
            for (const l of luzes) if (Math.abs(l.z - z) < 0.3) { const p = g.pr(g.cx + 80, 170, z); c.strokeStyle = cor; c.lineWidth = 2 * s; c.beginPath(); c.moveTo(p[0], p[1] - 50 * s); c.lineTo(p[0], p[1]); c.stroke(); c.fillStyle = F.css(F.mul(g.escuro, 0.6)); c.fillRect(p[0] - 9 * s, p[1], 18 * s, 26 * s); c.fillStyle = 'rgba(255,200,120,0.9)'; c.fillRect(p[0] - 6 * s, p[1] + 4 * s, 12 * s, 18 * s); F.brilho(P, p[0], p[1] + 12 * s, 160 * s, l.rgb, 0.35); }
          }
          if (i === Math.floor(g.zs.length * 0.62)) {
            /* o vagonete de minério nos trilhos */
            const z = za, p = g.pr(g.cx, 598, z), s = 1.6 / z, cor = F.css(g.tinge([70, 62, 58], b * 1.1, z));
            c.fillStyle = cor; c.beginPath(); c.moveTo(p[0] - 80 * s, p[1] - 70 * s); c.lineTo(p[0] + 80 * s, p[1] - 70 * s); c.lineTo(p[0] + 66 * s, p[1] - 16 * s); c.lineTo(p[0] - 66 * s, p[1] - 16 * s); c.fill();
            c.fillStyle = F.css(g.tinge([96, 86, 70], b * 1.3, z)); c.beginPath(); c.moveTo(p[0] - 74 * s, p[1] - 70 * s); c.quadraticCurveTo(p[0], p[1] - 104 * s, p[0] + 74 * s, p[1] - 70 * s); c.fill();
            c.fillStyle = F.css(F.mul(g.escuro, 0.7)); for (const d of [-46, 46]) { c.beginPath(); c.arc(p[0] + d * s, p[1] - 12 * s, 13 * s, 0, Math.PI * 2); c.fill(); }
          }
        }
      });
      F.plano(P, 'frente'); const c = P.c;
      c.strokeStyle = P.css(1); c.lineWidth = 3; c.beginPath(); const x = g.pr(g.xa + 40, 0, 0.7)[0]; for (let k = 0; k < 14; k++) { const y = k * 14; c.moveTo(x, y); c.ellipse(x, y + 7, 3, 7, 0, 0, Math.PI * 2); } c.stroke();
    },
    /* cisterna: floresta de colunas saindo da água, abóbadas, feixes dos poços de luz */
    cisterna(P) {
      const F = FUNDOS, kr = P.kr, luz = [200, 210, 200], tocha = [255, 150, 70], pedra = F.pedraDe(P, [130, 120, 104]);
      const luzes = [{ z: 2.6, lado: 0, rgb: luz, k: 0.6 }, { z: 1.4, lado: 1, rgb: tocha, k: 0.6 }];
      const g = F.tunel(P, {
        forma: 'reto', larg: 2000, yt: 40, yf: 620, z0: 0.62, zf: 7, dz: 0.55, cor: F.mul(pedra, 0.8), amb: 0.3, queda: 0.32, luzes, dx: 0,
        chao(P, i, za, zb, g) { void i; void za; void zb; void g; },
        faixa(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c, z = za, s = 1 / z;
          if (i === 0) { const f = g.pr(g.cx, 620, 7); F.aguaParada(P, f[1], P.H, [], F.mix(P.cEsc, [30, 38, 36], 0.4)); }
          /* uma fileira de colunas por faixa, com as abóbadas por cima */
          const cor = F.css(g.tinge(pedra, b, z));
          for (let k = -4; k <= 4; k++) {
            const X = g.cx + k * 240, base = g.pr(X, 620, z), topo = g.pr(X, 140, z), w = 44 * s;
            if (base[0] < -100 || base[0] > P.W + 100) continue;
            c.fillStyle = cor;
            if (kr === 'egipcio') { c.beginPath(); c.moveTo(base[0] - w * 0.5, base[1]); c.lineTo(base[0] - w * 0.42, topo[1] + 40 * s); c.lineTo(base[0] - w, topo[1]); c.lineTo(base[0] + w, topo[1]); c.lineTo(base[0] + w * 0.42, topo[1] + 40 * s); c.lineTo(base[0] + w * 0.5, base[1]); c.fill(); }
            else { c.fillRect(base[0] - w / 2, topo[1], w, base[1] - topo[1]); c.fillRect(base[0] - w * 0.75, topo[1], w * 1.5, 16 * s); }
            c.strokeStyle = F.css(F.mix(g.tinge(pedra, b * 1.3, z), luz, 0.3), 0.3); c.lineWidth = Math.max(0.6, 2 * s); c.beginPath(); c.moveTo(base[0] + w * 0.35, base[1]); c.lineTo(base[0] + w * 0.35, topo[1]); c.stroke();
            /* reflexo na água */
            c.fillStyle = F.css(g.tinge(pedra, b * 0.6, z), 0.35); c.fillRect(base[0] - w / 2, base[1], w, Math.min(P.H - base[1], (base[1] - topo[1]) * 0.5));
            if (k < 4) { const q = g.pr(X + 240, 140, z), m = g.pr(X + 120, 40, z); c.strokeStyle = cor; c.lineWidth = 22 * s; c.beginPath(); c.moveTo(topo[0], topo[1] + 8 * s); c.quadraticCurveTo(m[0], m[1], q[0], q[1] + 8 * s); c.stroke(); }
          }
          for (const l of luzes) if (l.z <= za && l.z > zb) {
            if (l.lado) { const p = g.pr(g.cx + 360, 420, l.z); F.tocha(P, p[0], p[1], 2 / l.z, l.rgb); }
            else { const t = g.pr(g.cx - 120, 40, l.z), f = g.pr(g.cx - 160, 620, l.z); F.feixe(P, t[0], t[1], 60 * s, f[0], f[1], 160 * s, l.rgb, 0.2); F.brilho(P, f[0], f[1], 120 * s, l.rgb, 0.2); }
          }
        }
      });
      void g;
    },
    /* câmara funerária pintada: registros de figuras em procissão, teto de estrelas, sarcófago, jarros de cabeça de bicho */
    camara(P) {
      const F = FUNDOS, kr = P.kr, caos = P.reino && P.reino.caos, tocha = [255, 150, 70], ocre = caos ? [150, 60, 40] : [176, 132, 72];
      const pintas = caos ? [[150, 50, 36], [60, 40, 36], [190, 120, 60]] : [[180, 70, 46], [60, 100, 120], [200, 160, 80], [40, 36, 34]];
      const luzes = [{ z: 1.3, lado: -1, rgb: tocha, k: 1 }, { z: 2.6, lado: 1, rgb: tocha, k: 0.6 }];
      const g = F.tunel(P, {
        forma: kr === 'egipcio' || !kr ? 'trapezio' : F.formaReino(kr), larg: 1300, yt: -10, yf: 600, z0: 0.62, zf: 3.6, dz: 0.3, cor: F.mix(F.pedraDe(P), ocre, 0.5), amb: 0.42, queda: 0.3, luzes, fiadas: [120, 600],
        fundo(P, g) {
          const F = FUNDOS, c = P.c; c.fillStyle = F.css(g.tinge(F.mix(F.pedraDe(P), ocre, 0.5), 0.5, 3.6)); c.fillRect(0, 0, P.W, P.H);
          /* a porta falsa pintada no fundo */
          const a = g.pr(g.cx - 120, 600, 3.6), b = g.pr(g.cx + 120, 160, 3.6); c.fillStyle = F.css(F.mul(g.escuro, 0.7)); c.fillRect(a[0], b[1], b[0] - a[0], a[1] - b[1]);
          c.strokeStyle = F.css(g.tinge(ocre, 0.7, 3.6)); c.lineWidth = 3; c.strokeRect(a[0] - 6, b[1] - 6, b[0] - a[0] + 12, a[1] - b[1] + 6);
          const o = g.pr(g.cx, 260, 3.6); c.strokeStyle = F.css(g.tinge(pintas[1], 0.9, 3.6)); c.lineWidth = 2; c.beginPath(); c.ellipse(o[0], o[1], 16, 8, 0, 0, Math.PI * 2); c.stroke(); c.fillStyle = c.strokeStyle; c.beginPath(); c.arc(o[0], o[1], 4, 0, Math.PI * 2); c.fill();
        },
        faixa(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c, zm = (za + zb) / 2;
          /* dois registros de figuras pintadas de perfil em cada parede */
          for (const X of [g.xa, g.xb]) for (const Y of [300, 470]) {
            const n = 2, s = 2.2 / zm;
            for (let k = 0; k < n; k++) {
              const z = za - (za - zb) * (k + 0.5) / n, p = g.pr(X, Y, z), cor = F.css(g.tinge(pintas[(i + k) % pintas.length], b * 1.1, z), 0.85);
              c.fillStyle = cor; c.beginPath(); c.ellipse(p[0], p[1] - 26 * s, 3 * s, 3.4 * s, 0, 0, Math.PI * 2); c.fill();
              if (caos && k === 0) { c.beginPath(); c.moveTo(p[0] - 2 * s, p[1] - 28 * s); c.lineTo(p[0] - 3 * s, p[1] - 38 * s); c.lineTo(p[0] + 1 * s, p[1] - 29 * s); c.moveTo(p[0] + 2 * s, p[1] - 28 * s); c.lineTo(p[0] + 4 * s, p[1] - 38 * s); c.lineTo(p[0] + 3 * s, p[1] - 28 * s); c.fill(); }
              c.fillRect(p[0] - 2.5 * s, p[1] - 22 * s, 5 * s, 12 * s); c.beginPath(); c.moveTo(p[0] - 3 * s, p[1] - 10 * s); c.lineTo(p[0] + 3 * s, p[1] - 10 * s); c.lineTo(p[0] + 5 * s, p[1] + 12 * s); c.lineTo(p[0] - 5 * s, p[1] + 12 * s); c.fill();
              c.fillRect(p[0] + (X < g.cx ? -1 : -8) * s, p[1] - 19 * s, 9 * s, 1.6 * s);
            }
            /* faixa de sinais em cima de cada registro */
            const a = g.pr(X, Y - 50, za), e = g.pr(X, Y - 50, zb); c.strokeStyle = F.css(g.tinge([40, 34, 30], b, za), 0.6); c.setLineDash([2, 3]); c.lineWidth = Math.max(1, 3 / za); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); c.stroke(); c.setLineDash([]);
          }
          /* teto de estrelas sobre azul */
          if (i % 2 === 0) { c.fillStyle = 'rgba(240,210,120,0.55)'; for (let k = 0; k < 6; k++) { const p = g.pr(g.xa + (g.xb - g.xa) * P.rnd(), -10, (za + zb) / 2); c.fillRect(p[0], p[1], 2, 2); } }
          for (const l of luzes) if (l.z <= za && l.z > zb) { const p = g.pr(l.lado < 0 ? g.xa + 4 : g.xb - 4, 380, l.z); F.tocha(P, p[0], p[1], 2 / l.z, l.rgb); }
          if (i === 3) {
            /* o sarcófago em forma de corpo e os jarros de cabeça de bicho */
            const z = za, p = g.pr(g.cx, 600, z), s = 1.6 / z, cor = F.css(g.tinge(caos ? [90, 50, 40] : [150, 120, 70], b * 1.2, z));
            c.fillStyle = cor; c.beginPath(); c.moveTo(p[0] - 130 * s, p[1]); c.lineTo(p[0] - 120 * s, p[1] - 60 * s); c.lineTo(p[0] + 120 * s, p[1] - 60 * s); c.lineTo(p[0] + 130 * s, p[1]); c.fill();
            c.fillStyle = F.css(g.tinge(caos ? [110, 60, 44] : [190, 150, 80], b * 1.3, z)); c.beginPath(); c.ellipse(p[0], p[1] - 66 * s, 110 * s, 14 * s, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(p[0] - 90 * s, p[1] - 72 * s, 16 * s, 12 * s, 0, 0, Math.PI * 2); c.fill();
            for (let k = 0; k < 4; k++) { const x = p[0] + (k < 2 ? -1 : 1) * (170 + (k % 2) * 34) * s; c.fillStyle = cor; c.beginPath(); c.ellipse(x, p[1] - 18 * s, 11 * s, 18 * s, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(x, p[1] - 40 * s, 7 * s, 6 * s, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.moveTo(x - 6 * s, p[1] - 44 * s); c.lineTo(x - 4 * s, p[1] - 54 * s); c.lineTo(x - 1 * s, p[1] - 45 * s); c.fill(); }
          }
          if (caos && i % 4 === 2) { const p = g.pr(g.cx + P.rr(-300, 300), 600, za), s = 1.4 / za; c.fillStyle = P.css(0.9); c.beginPath(); c.moveTo(p[0] - 50 * s, p[1]); c.lineTo(p[0] - 30 * s, p[1] - 34 * s); c.lineTo(p[0] + 40 * s, p[1] - 22 * s); c.lineTo(p[0] + 56 * s, p[1]); c.fill(); }
        }
      });
      void g;
    },
    /* raízes e cavernas de seiva: raízes descendo do teto, veios de seiva que brilham, jarras de vaga-lume nos degraus */
    raizes(P) {
      const F = FUNDOS, seiva = [220, 200, 110], verde = [150, 200, 120], terra = F.mix(F.pedraDe(P), [70, 60, 40], 0.4);
      const luzes = [{ z: 2, lado: 0, rgb: seiva, k: 0.5 }, { z: 4.4, lado: 0, rgb: verde, k: 0.5 }];
      const g = F.tunel(P, {
        forma: 'rocha', larg: 1200, yt: -20, yf: 610, z0: 0.62, zf: 7, dz: 0.45, cor: terra, amb: 0.3, queda: 0.35, luzes, luzFundo: 1,
        fundo(P, g) { const F = FUNDOS, c = P.c, p = g.pr(g.cx, 330, 7); c.fillStyle = F.css(F.mix(g.escuro, verde, 0.25)); c.fillRect(0, 0, P.W, P.H); F.brilho(P, p[0], p[1], 120, verde, 0.3); },
        faixa(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c, z = za, s = 1 / z, cor = F.css(g.tinge([60, 50, 34], b, z));
          c.strokeStyle = cor; c.lineCap = 'round';
          for (let k = 0; k < 3; k++) { const X = g.cx + P.rr(-560, 560), t = g.pr(X, -40, z), e = g.pr(X + P.rr(-160, 160), P.rr(300, 620), z); c.lineWidth = P.rr(10, 34) * s; c.beginPath(); c.moveTo(t[0], t[1]); c.bezierCurveTo(t[0] + P.rr(-60, 60) * s, (t[1] + e[1]) / 2, e[0] + P.rr(-80, 80) * s, (t[1] + e[1]) / 2, e[0], e[1]); c.stroke(); c.lineWidth = Math.max(0.6, 2 * s); c.beginPath(); for (let f = 0; f < 4; f++) { const y = t[1] + (e[1] - t[1]) * P.rnd(); c.moveTo(e[0] + (t[0] - e[0]) * 0.5, y); c.lineTo(e[0] + (t[0] - e[0]) * 0.5 + P.rr(-30, 30) * s, y + P.rr(20, 60) * s); } c.stroke(); }
          /* seiva brilhando nos veios */
          c.globalCompositeOperation = 'lighter'; c.strokeStyle = F.css(seiva, 0.35 * b); c.lineWidth = Math.max(0.8, 2.2 * s); c.beginPath();
          for (let k = 0; k < 2; k++) { const X = P.rnd() < 0.5 ? g.xa + 30 : g.xb - 30, a = g.pr(X, P.rr(100, 400), za), e = g.pr(X, P.rr(300, 600), zb); c.moveTo(a[0], a[1]); c.quadraticCurveTo((a[0] + e[0]) / 2 + P.rr(-20, 20) * s, (a[1] + e[1]) / 2, e[0], e[1]); }
          c.stroke(); c.globalCompositeOperation = 'source-over';
          /* degraus de raiz com jarras de vaga-lume */
          if (i % 2 === 1) for (const lado of [-1, 1]) { const X = lado < 0 ? g.xa + 120 : g.xb - 120, p = g.pr(X, 520, z); c.fillStyle = cor; c.fillRect(p[0] - 50 * s, p[1], 100 * s, 14 * s); c.fillStyle = 'rgba(230,240,160,0.55)'; c.beginPath(); c.ellipse(p[0], p[1] - 9 * s, 6 * s, 9 * s, 0, 0, Math.PI * 2); c.fill(); F.brilho(P, p[0], p[1] - 9 * s, 50 * s, [220, 240, 140], 0.4); }
        }
      });
      void g;
    },
    /* gruta marinha: a boca aberta para o mar lá no fundo, água entrando, rocha molhada; no Véu, colunas afogadas */
    gruta(P) {
      const F = FUNDOS, mar = [130, 160, 170], rocha = F.mix(F.pedraDe(P), [60, 70, 74], 0.4);
      const luzes = [{ z: 3.2, lado: 0, rgb: mar, k: 0.5 }];
      const g = F.tunel(P, {
        forma: 'rocha', larg: 1500, yt: -60, yf: 640, z0: 0.62, zf: 3.4, dz: 0.3, cor: rocha, amb: 0.3, queda: 0.25, luzes, luzFundo: 1, vy: 0.46,
        fundo(P, g) {
          const F = FUNDOS, c = P.c, hz = g.pr(g.cx, 440, 3.4)[1];
          const gr = c.createLinearGradient(0, 0, 0, hz); gr.addColorStop(0, F.css(F.mix(P.cM, mar, 0.4))); gr.addColorStop(1, F.css(F.mix(P.cH, [220, 225, 225], 0.3)));
          c.fillStyle = gr; c.fillRect(0, 0, P.W, hz);
          c.fillStyle = F.css(F.mix(P.cM, mar, 0.3)); c.fillRect(0, hz, P.W, P.H - hz);
          F.brilho(P, g.cx, hz - 10, 220, [230, 235, 230], 0.25);
          c.fillStyle = P.css(0.2); c.beginPath(); c.moveTo(g.cx + 60, hz); c.quadraticCurveTo(g.cx + 120, hz - 50, g.cx + 160, hz - 56); c.lineTo(g.cx + 200, hz); c.fill();
        },
        chao(P, i, za, zb, g, b) { void i; void za; void zb; void g; void b; },
        faixa(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c;
          if (i === 0) { const f = g.pr(g.cx, 640, 3.4); F.aguaParada(P, f[1], P.H, [{ x: g.cx, y: f[1], rgb: [220, 230, 230], r: 120, a: 0.25 }], F.mix(P.cEsc, mar, 0.25)); c.strokeStyle = 'rgba(220,230,235,0.25)'; c.lineWidth = 1.4; c.beginPath(); for (let k = 0; k < 6; k++) { const y = f[1] + 10 + k * 24, w = 140 + k * 90; c.moveTo(g.cx - w, y); c.quadraticCurveTo(g.cx, y + 6, g.cx + w, y); } c.stroke(); }
          if (P.kr === 'grego' && i % 3 === 1) for (const lado of [-1, 1]) { const z = za, s = 1 / z, p = g.pr(g.cx + lado * 420, 640, z), cor = F.css(g.tinge([120, 124, 120], b, z)); c.fillStyle = cor; const h = P.rr(200, 420) * s; c.fillRect(p[0] - 22 * s, p[1] - h, 44 * s, h); c.fillRect(p[0] - 30 * s, p[1] - h - 12 * s, 60 * s, 12 * s); c.strokeStyle = F.css(F.mul(g.tinge([120, 124, 120], b, z), 0.7)); c.lineWidth = Math.max(0.6, 2 * s); c.beginPath(); for (let f = -1; f <= 1; f++) { c.moveTo(p[0] + f * 12 * s, p[1]); c.lineTo(p[0] + f * 12 * s, p[1] - h); } c.stroke(); }
        }
      });
      void g;
    },
    /* gelo: paredes azuis translúcidas, gente presa no gelo, luz fria; no Céu de Jade, lanternas vermelhas nas câmaras */
    gelo(P) {
      const F = FUNDOS, frio = [150, 200, 230], gelo = [96, 130, 150];
      const luzes = [{ z: 2.4, lado: 0, rgb: frio, k: 0.6 }, { z: 5, lado: 0, rgb: frio, k: 0.4 }];
      const g = F.tunel(P, {
        forma: 'rocha', larg: 1100, yt: -20, yf: 610, z0: 0.62, zf: 7, dz: 0.45, cor: gelo, corChao: [120, 150, 165], amb: 0.45, queda: 0.25, luzes, luzFundo: 1,
        fundo(P, g) { const F = FUNDOS, c = P.c, p = g.pr(g.cx, 330, 7); c.fillStyle = F.css(F.mix(g.escuro, frio, 0.35)); c.fillRect(0, 0, P.W, P.H); F.brilho(P, p[0], p[1], 160, [190, 225, 245], 0.4); },
        faixa(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c, z = (za + zb) / 2, s = 1 / z;
          c.globalCompositeOperation = 'lighter'; c.strokeStyle = F.css([200, 230, 250], 0.12 * b + 0.05); c.lineWidth = Math.max(0.6, 1.4 * s); c.beginPath();
          for (let k = 0; k < 4; k++) { const X = P.rnd() < 0.5 ? g.xa + 10 : g.xb - 10, a = g.pr(X, P.rr(0, 600), za), e = g.pr(X, P.rr(0, 600), zb); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); }
          c.stroke(); c.globalCompositeOperation = 'source-over';
          /* alguém preso no gelo, visto através dele */
          if (i % 3 === 1) { const lado = P.lado(), p = g.pr(lado < 0 ? g.xa + 40 : g.xb - 40, 560, z); FUNDOS.pessoa(P, p[0], p[1], 3.2 * s, F.css(F.mix(F.mul(g.escuro, 0.8), frio, 0.2), 0.55), P.rnd() < 0.5 ? 'bracos' : 'capa'); }
          if (P.kr === 'chines' && i % 4 === 2) { const p = g.pr(g.cx + P.rr(-300, 300), 150, z); c.strokeStyle = F.css(F.mul(g.escuro, 0.7)); c.lineWidth = 1; c.beginPath(); c.moveTo(p[0], p[1] - 60 * s); c.lineTo(p[0], p[1]); c.stroke(); c.fillStyle = 'rgba(210,70,50,0.85)'; c.beginPath(); c.ellipse(p[0], p[1] + 10 * s, 9 * s, 12 * s, 0, 0, Math.PI * 2); c.fill(); F.brilho(P, p[0], p[1] + 10 * s, 70 * s, [255, 120, 70], 0.4); }
        }
      });
      void g;
    },
    /* masmorra: celas de grade dos dois lados, correntes, tocha, poças, a porta de ferro no fundo */
    masmorra(P) {
      const F = FUNDOS, kr = P.kr, tocha = [255, 150, 70], ferro = [52, 50, 52];
      const luzes = [{ z: 1.7, lado: 1, rgb: tocha, k: 0.9 }, { z: 4.4, lado: -1, rgb: tocha, k: 0.55 }];
      const g = F.tunel(P, {
        forma: F.formaReino(kr), larg: 900, yt: -10, yf: 600, z0: 0.62, zf: 7, dz: 0.5, cor: F.pedraDe(P), amb: 0.2, queda: 0.33, luzes, ins: 24, fiadas: [380, 440, 500, 560], costela: i => i % 3 === 0,
        fundo(P, g) {
          const F = FUNDOS, c = P.c; c.fillStyle = F.css(F.mul(g.escuro, 0.5)); c.fillRect(0, 0, P.W, P.H);
          const a = g.pr(g.cx - 160, 600, 7), e = g.pr(g.cx + 160, 220, 7); c.fillStyle = F.css(F.mix(F.mul(g.escuro, 1.4), ferro, 0.4)); c.fillRect(a[0], e[1], e[0] - a[0], a[1] - e[1]);
          c.fillStyle = 'rgba(255,160,80,0.75)'; const jw = (e[0] - a[0]) * 0.3; c.fillRect((a[0] + e[0]) / 2 - jw / 2, e[1] + 10, jw, 8); F.brilho(P, (a[0] + e[0]) / 2, e[1] + 14, 30, tocha, 0.3);
        },
        faixa(P, i, za, zb, g, b) {
          const F = FUNDOS, c = P.c;
          if (i % 2 === 1) for (const X of [g.xa, g.xb]) {
            /* a cela: abertura escura na parede e a grade de ferro */
            const q = [g.pr(X, 330, za), g.pr(X, 330, zb), g.pr(X, 600, zb), g.pr(X, 600, za)], p = new Path2D(); F.poli(p, q);
            c.fillStyle = F.css(F.mul(g.escuro, 0.45)); c.fill(p);
            c.strokeStyle = F.css(g.tinge(ferro, b * 1.4, za)); c.lineWidth = Math.max(1, 5 / za); c.beginPath();
            for (let k = 0; k <= 6; k++) { const z = za - (za - zb) * k / 6, t = g.pr(X, 330, z), e = g.pr(X, 600, z); c.moveTo(t[0], t[1]); c.lineTo(e[0], e[1]); }
            for (const Y of [350, 470]) { const t = g.pr(X, Y, za), e = g.pr(X, Y, zb); c.moveTo(t[0], t[1]); c.lineTo(e[0], e[1]); }
            c.stroke();
            if (P.rnd() < 0.5) { const m = g.pr(X + (X < g.cx ? -30 : 30), 600, (za + zb) / 2); F.pessoa(P, m[0], m[1], 2.4 / za, F.css(F.mul(g.escuro, 0.7), 0.85), 'capa'); }
          }
          if (i % 2 === 0 && i > 2) { const X = P.rnd() < 0.5 ? g.xa : g.xb, a = g.pr(X, 380, za), s = 2 / za; c.strokeStyle = F.css(g.tinge(ferro, b * 1.4, za)); c.lineWidth = 1.6 * s; c.beginPath(); for (let k = 0; k < 9; k++) { c.moveTo(a[0], a[1] + k * 7 * s); c.ellipse(a[0], a[1] + k * 7 * s + 3.5 * s, 2 * s, 3.5 * s, 0, 0, Math.PI * 2); } c.stroke(); c.beginPath(); c.arc(a[0], a[1] + 70 * s, 6 * s, 0, Math.PI); c.stroke(); }
          for (const l of luzes) if (l.z <= za && l.z > zb) { const p = g.pr(l.lado < 0 ? g.xa + 4 : g.xb - 4, 340, l.z); F.tocha(P, p[0], p[1], 2.2 / l.z, l.rgb); }
        }
      });
      F.plano(P, 'frente');
      for (let k = 0; k < 4; k++) { const p = g.pr(g.cx + P.rr(-300, 300), 600, P.rr(1, 3)), s = 1 / 1.5; P.c.fillStyle = F.css(F.mix(P.cEsc, [80, 70, 60], 0.3), 0.5); P.c.beginPath(); P.c.ellipse(p[0], p[1] + 4, P.rr(30, 80) * s, P.rr(4, 9) * s, 0, 0, Math.PI * 2); P.c.fill(); }
    }
  },

  chuva(P, a) {
    const c = P.c; c.strokeStyle = FUNDOS.css(FUNDOS.mix(P.cNev, [255, 255, 255], 0.2), a); c.lineWidth = 1;
    c.beginPath();
    for (let i = 0; i < 380; i++) { const x = P.rnd() * (P.W + 100), y = P.rnd() * P.H * 0.8, l = P.rr(10, 24); c.moveTo(x, y); c.lineTo(x - l * 0.25, y + l); }
    c.stroke();
  },
  /* cortinas de chuva no horizonte, descendo das nuvens */
  chuvaLonge(P) {
    const F = FUNDOS, c = P.c;
    for (let i = 0; i < 3; i++) {
      const x = P.W * P.rr(0.05, 0.9), w = P.rr(80, 220), g = c.createLinearGradient(0, P.H * 0.22, 0, P.hz);
      g.addColorStop(0, F.css(P.cNev, 0)); g.addColorStop(0.5, F.css(P.cNev, 0.16)); g.addColorStop(1, F.css(P.cNev, 0.05));
      c.fillStyle = g; c.beginPath(); c.moveTo(x, P.H * 0.22); c.lineTo(x + w, P.H * 0.22); c.lineTo(x + w - 30, P.hz); c.lineTo(x - 30, P.hz); c.fill();
    }
  },
  particulas(P, tipo, n) {
    const F = FUNDOS, c = P.c, { W, H } = P;
    if (tipo === 'brasa' || tipo === 'luz') c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) {
      let y = Math.pow(P.rnd(), 1.3) * H;
      if (y > H * 0.6 && P.rnd() < 0.7) y = P.rnd() * H * 0.6;
      const x = P.rnd() * W, perto = P.rnd();
      if (tipo === 'cinza') { const r = 0.7 + perto * perto * 2.4; c.fillStyle = F.css(F.mix(P.cNev, [190, 180, 170], 0.4), 0.25 + perto * 0.4); c.beginPath(); c.ellipse(x, y, r, r * 0.7, P.rnd() * 3, 0, Math.PI * 2); c.fill(); }
      else if (tipo === 'neve') { const r = 0.7 + perto * perto * 2.8; c.fillStyle = `rgba(240,244,248,${(0.3 + perto * 0.5).toFixed(3)})`; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }
      else if (tipo === 'brasa') { if (y > H * 0.75) continue; c.fillStyle = `rgba(255,${Math.floor(90 + P.rnd() * 80)},30,${(0.4 + perto * 0.5).toFixed(3)})`; c.fillRect(x, y, 1 + perto * 1.5, 1 + perto * 1.5); }
      else if (tipo === 'luz') { if (y < H * 0.15) continue; const r = 1 + perto * 1.8; F.brilho(P, x, y, r * 5, P.R.luzes || [220, 230, 140], 0.25 + perto * 0.25); c.globalCompositeOperation = 'lighter'; }
      else if (tipo === 'memoria') { const mx = P.vort ? P.vort.x + (x - W / 2) * Math.pow(P.rnd(), 0.6) : x, r = 0.8 + perto * 1.4; c.fillStyle = `rgba(228,222,238,${(0.12 + perto * 0.3).toFixed(3)})`; c.beginPath(); c.arc(mx, y, r, 0, Math.PI * 2); c.fill(); if (perto > 0.8) F.brilho(P, mx, y, r * 6, [220, 214, 236], 0.12); }
    }
    c.globalCompositeOperation = 'source-over';
  },

  /* ---------- Acabamento: metade de baixo calma, vinheta, desbotamento, grão de pintura ---------- */
  /* Feito plano a plano e só sobre o que cada um já tem pintado (source-atop): como o céu é opaco,
     empilhar os planos assim dá exatamente o mesmo que escurecer o quadro inteiro, e os planos
     continuam recortados (PNG leve, paralaxe sem sombra solta). */
  acabamento(P) {
    const F = FUNDOS, { W, H } = P, planos = P.planos ? F.PLANOS.map(k => P.planos[k]) : [P.c];
    /* o que o chão do meio já cobre no plano de longe não precisa existir (PNG bem mais leve) */
    if (P.planos && P.opacoY && P.opacoY < H) P.planos.longe.clearRect(0, P.opacoY + 2, W, H);
    for (const c of planos) {
      c.globalCompositeOperation = 'source-atop';
      let g = c.createLinearGradient(0, H * 0.46, 0, H);
      g.addColorStop(0, 'rgba(18,16,16,0)'); g.addColorStop(0.45, 'rgba(18,16,16,0.3)'); g.addColorStop(1, 'rgba(18,16,16,0.72)');
      c.fillStyle = g; c.fillRect(0, H * 0.46, W, H * 0.54);
      g = c.createRadialGradient(W * 0.5, H * 0.36, H * 0.4, W * 0.5, H * 0.42, P.VW * 0.74);
      g.addColorStop(0, 'rgba(10,8,8,0)'); g.addColorStop(1, 'rgba(10,8,8,0.55)');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.globalCompositeOperation = 'source-over';
    }
    /* o Limiar desbota: tira a cor de cada plano e devolve o recorte (alfa) original */
    if (P.R.sat !== undefined && P.R.sat < 1) {
      const tmp = F.reusar('_sat', W, H), tc = tmp.getContext('2d');
      for (const c of planos) {
        tc.globalCompositeOperation = 'copy'; tc.drawImage(c.canvas, 0, 0); tc.globalCompositeOperation = 'source-over';
        c.globalCompositeOperation = 'saturation'; c.globalAlpha = 1 - P.R.sat; c.fillStyle = '#808080'; c.fillRect(0, 0, W, H);
        c.globalAlpha = 1; c.globalCompositeOperation = 'destination-in'; c.drawImage(tmp, 0, 0); c.globalCompositeOperation = 'source-over';
      }
    }
    if (P.pais.depois && P.estrato === 'superficie') P.pais.depois(P);
    /* grão de tela e pincel só no céu (opaco): nos planos recortados ele só pesaria no PNG */
    const ceu = planos[0], pad = ceu.createPattern(F.grao(), 'repeat');
    if (pad) { ceu.globalCompositeOperation = 'overlay'; ceu.globalAlpha = 0.42; ceu.fillStyle = pad; ceu.fillRect(0, 0, W, H); ceu.globalAlpha = 1; ceu.globalCompositeOperation = 'source-over'; }
  },
  /* marca a altura a partir da qual o plano do meio cobre tudo (o de longe pode ser apagado dali para baixo) */
  opaco(P, y) { if (P.plano === 'meio' && isFinite(y)) P.opacoY = Math.min(P.opacoY || P.H, Math.ceil(y)); },
  /* pinta sobre os planos já desenhados por baixo do atual, só onde há pintura (source-atop) */
  sobreTudo(P, fn) {
    const F = FUNDOS, alvos = P.planos ? F.PLANOS.slice(0, F.PLANOS.indexOf(P.plano)).map(k => P.planos[k]) : [P.c];
    for (const cc of alvos) { cc.globalCompositeOperation = 'source-atop'; fn(cc); cc.globalCompositeOperation = 'source-over'; }
  },
  /* partículas paradas, só no url (nas camadas quem anima é o jogo) */
  particulasParadas(P, tipo) {
    const F = FUNDOS, c = P.c, W = P.W, H = P.H;
    if (tipo === 'cinza') { F.particulas(P, 'cinza', 360); F.particulas(P, 'brasa', 60); }
    else if (tipo === 'neve') F.particulas(P, 'neve', 340);
    else if (tipo === 'chuva') F.chuva(P, 0.1);
    else if (tipo === 'brasas') F.particulas(P, 'brasa', 90);
    else if (tipo === 'vagalumes') F.particulas(P, 'luz', 70);
    else if (tipo === 'motes') F.particulas(P, 'memoria', 90);
    else if (tipo === 'moscas') {
      c.fillStyle = F.css(P.cEsc, 0.8);
      for (let e = 0; e < 4; e++) { const x = W * P.rr(0.1, 0.9), y = H * P.rr(0.2, 0.45); for (let i = 0; i < 26; i++) c.fillRect(x + P.rr(-30, 30) * P.rnd(), y + P.rr(-18, 18) * P.rnd(), 1.6, 1.6); }
    } else if (tipo === 'poeira' || tipo === 'areia') {
      const areia = tipo === 'areia';
      c.strokeStyle = F.css(F.mix(P.cNev, areia ? P.astro.cor : P.cH, areia ? 0.3 : 0.4), areia ? 0.18 : 0.35); c.lineWidth = 1; c.lineCap = 'round';
      c.beginPath();
      for (let i = 0; i < (areia ? 90 : 70); i++) { const x = P.rnd() * W, y = H * (areia ? P.rr(0.3, 0.6) : P.rr(0.15, 0.6)), l = areia ? P.rr(20, 60) : P.rr(5, 12); c.moveTo(x, y); c.quadraticCurveTo(x + l / 2, y - (areia ? 2 : 0), x + l, y + P.rr(-2, 2)); }
      c.stroke();
    } else if (tipo === 'gotas') {
      /* gotas caindo do teto, finas, e o brilho de uma ou outra perto da luz */
      c.strokeStyle = F.css(F.mix(P.cNev, [200, 215, 225], 0.5), 0.32); c.lineWidth = 1; c.beginPath();
      for (let i = 0; i < 70; i++) { const x = P.rnd() * W, y = P.rnd() * H * 0.85, l = 3 + P.rnd() * 9; c.moveTo(x, y); c.lineTo(x, y + l); }
      c.stroke();
      for (let i = 0; i < 10; i++) F.brilho(P, P.rnd() * W, P.rr(0.1, 0.7) * H, 5, [200, 220, 235], 0.25);
    } else if (tipo === 'esporos') {
      c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 140; i++) { const x = P.rnd() * W, y = Math.pow(P.rnd(), 0.8) * H * 0.85, perto = P.rnd(), r = 0.6 + perto * perto * 1.8; c.fillStyle = F.css([140, 230, 200], 0.15 + perto * 0.45); c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }
      c.globalCompositeOperation = 'source-over';
    } else if (tipo === 'fogofatuo') {
      for (let i = 0; i < 16; i++) { const x = P.rnd() * W, y = P.rr(0.18, 0.72) * H, r = P.rr(3, 7); F.brilho(P, x, y, r * 7, [150, 190, 255], 0.3); F.brilho(P, x, y, r * 1.6, [225, 240, 255], 0.75); }
    } else if (tipo === 'vento') {
      c.strokeStyle = F.css(F.mix(P.cNev, [235, 235, 240], 0.4), 0.16); c.lineWidth = 1.2; c.lineCap = 'round'; c.beginPath();
      for (let i = 0; i < 34; i++) { const x = P.rnd() * W, y = H * P.rr(0.05, 0.6), l = P.rr(80, 220), b = P.rr(-6, 6); c.moveTo(x, y); c.bezierCurveTo(x + l * 0.3, y - b, x + l * 0.7, y + b, x + l, y - b * 0.5); }
      c.stroke();
    } else if (tipo === 'faiscas' && P.fogo) {
      const { x, y, s } = P.fogo;
      c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
      for (let k = 0; k < 120; k++) {
        const t = Math.pow(P.rnd(), 0.9), yy = y - 30 * s - t * (y - 40), xx = x + P.rr(-0.5, 0.5) * (16 + t * 280) * s + Math.sin(t * 9 + k) * 26 * t;
        const a = (1 - t) * 0.9 * (0.4 + P.rnd() * 0.6);
        c.strokeStyle = `rgba(255,${Math.floor(140 + P.rnd() * 90)},70,${a.toFixed(3)})`; c.lineWidth = 0.8 + (1 - t) * 1.4;
        c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + P.rr(-2, 2), yy + 2 + (1 - t) * 5); c.stroke();
      }
      c.globalCompositeOperation = 'source-over';
    }
  },
  /* textura de tela e pincel, contínua nas emendas (gerada uma vez só) */
  grao() {
    const F = FUNDOS;
    if (F._grao) return F._grao;
    const w = 256, cv = F.tela(w, w), c = cv.getContext('2d'), img = c.createImageData(w, w), d = img.data, rnd = F.gerador(20240613);
    const periodico = (gx, gy) => {
      const v = new Float32Array(gx * gy); for (let i = 0; i < v.length; i++) v[i] = rnd();
      return (x, y) => {
        const fx = (x / w) * gx, fy = (y / w) * gy, xi = Math.floor(fx), yi = Math.floor(fy), u = fx - xi, t = fy - yi, su = u * u * (3 - 2 * u), st = t * t * (3 - 2 * t);
        const x0 = xi % gx, x1 = (xi + 1) % gx, y0 = yi % gy, y1 = (yi + 1) % gy;
        const a = v[y0 * gx + x0], b = v[y0 * gx + x1], cc = v[y1 * gx + x0], dd = v[y1 * gx + x1];
        return a + (b - a) * su + (cc - a) * st + (a - b - cc + dd) * su * st;
      };
    };
    const traco = periodico(6, 48), traco2 = periodico(16, 96), mancha = periodico(4, 4);
    for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) {
      const v = 128 + (rnd() - 0.5) * 34 + (traco(x, y) - 0.5) * 40 + (traco2(x, y) - 0.5) * 22 + (mancha(x, y) - 0.5) * 26;
      const i = (y * w + x) * 4; d[i] = d[i + 1] = d[i + 2] = Math.max(0, Math.min(255, v)); d[i + 3] = 255;
    }
    c.putImageData(img, 0, 0);
    return (F._grao = cv);
  }
};
