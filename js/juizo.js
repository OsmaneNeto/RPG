/* Crônicas de Vaelmor — O JUÍZO: o fim da campanha pelo caminho do Seraphim (prefixo jz_).
   Partes: juizo.js (a regra do juízo por herói, as pinturas, os sons, a música e os ganchos de tela) e
   juizo_2.js (as cenas). Carrega depois do motor, da UI, da Guia, dos Mártires e do Seraphim (MODULOS em
   tools/ordem.js); o validador lê as duas partes como conteúdo (ORDEM.CONTEUDO_MODULOS).

   O caminho (pedido do usuário, 15/12/2026). Vencendo, perdendo ou ajoelhando no Púlpito (js/chefes.js: vencido,
   caidos e foge_caidos, foge_joelhos), tudo leva ao Retorno; o "recua" continua como estava.
     jz_retorno   ele volta na mesma hora, maior: o mal da humanidade sobe de todos os reinos até ele, e ele
                  prepara o golpe que faria do mundo o seu alimento eterno
     jz_trombeta  o céu se rasga de ponta a ponta e a trombeta soa para toda a existência: as capitais, os lugares
                  que o grupo conheceu (com o céu, a torre, o subsolo e o abismo de cada um), as cidades secretas;
                  os mortos se levantam
     jz_leao      o Leão ruge e combate o dragão, a antiga serpente (Ap 12,9), e o destrói (Ap 20,10); as três
                  cabeças caem, os filhos caem com o pai; o Leão é também o Cordeiro, ferido e sereno (Ap 5,5-6)
     jz_juizo     todo ser passa diante dele; o juízo é um olhar, sem sentença (Mt 25,31-46), e é POR HERÓI
     ser_epilogo  (js/chefes.js) o mundo velho acaba e se revela o céu novo e a terra nova (Ap 21,1-5; Is 11,6)
                  e daí C.final('ser_final_triunfo')

   A REGRA DO JUÍZO (JUIZO.veredito(h)), a mesma para vivos e mortos do grupo:
     1. Quem se ajoelhou diante do Seraphim no fim (o dom jz_dobrado, dado em foge_joelhos) se dobrou: desvia o
        rosto e vai para a esquerda, sem exceção.
     2. Quem chega com trevas até 5 (Íntegro, Marcado, Manchado, o começo do Sombrio) manteve a fé: vai para a
        direita. Lutar até o fim é o que o grupo fez no Púlpito (venceu ou caiu lutando); os mortos da estrada
        lutaram até a própria morte.
     3. Quem chega com trevas 6 ou mais (o que A Que Devora chama de "meu faz tempo") só passa se houver
        arrependimento registrado na campanha: a queda antiga que voltou atrás, pico de trevas menos as trevas de
        agora >= 2 (as penitências, perdões e restituições do jogo tiram trevas). Sem isso, desvia.
     O pico de cada herói é o maior entre o que este módulo viu (h.jzPico, anotado a cada desenho de tela), o
     que o diário guarda ("afundou nas trevas (n)") e as trevas de agora. O juízo é selado uma vez (JUIZO.selar,
     flag jz_selado) e não muda mais; cada herói guarda o seu em h.jz.

   Símbolo cristão explícito e reverente só aqui, no epílogo. O Leão não tem nome além de "o Leão" (o Leão da
   tribo de Judá, Ap 5,5) e fala pouco. Nenhuma criança vai para a esquerda; a escuridão é sóbria, sem sangue.
   O Seraphim nunca é desenhado: aqui ele é a capa do vídeo dele (IMAGEM.capaVideo / PALCO.VIDEOS.serafim) e,
   com o jogo aberto pelo jogar.bat, o próprio vídeo, pelo portal do palco (js/palco.js).
   Pinturas e sons: assets/fim/, créditos em docs/CREDITOS_FIM.md. */
'use strict';
C.arquivo('juizo');

/* a marca de quem se ajoelhou diante do Seraphim no fim (dada por js/chefes.js, em foge_joelhos) */
C.efeito('jz_dobrado', { n: 'Joelhos Dobrados', d: 'Ajoelhou-se diante do Seraphim, no fim. Não dá força nenhuma: é só a marca do que foi escolhido.' });

const JZ_PASTA = 'assets/fim/';
/* as pinturas do fim, grandes, como fundo da cena (o AMBIENTE mostra com zoom lento e a linha de crédito) */
const JZ_PINTURAS = {
  grande_dia: { arq: 'martin_grande_dia_ira.jpg', autor: 'John Martin', obra: 'O Grande Dia da Sua Ira', ano: 'c. 1851-1853', acervo: 'Tate, Londres', licenca: 'Domínio público', pagina: 'https://commons.wikimedia.org/wiki/File:John_Martin_-_The_Great_Day_of_His_Wrath_-_Google_Art_Project.jpg', foco: [0.5, 0.4], part: 'cinza' },
  trombetas: { arq: 'durer_sete_trombetas.jpg', autor: 'Albrecht Dürer', obra: 'Os Sete Anjos com as Trombetas (Apocalipse)', ano: '1498', acervo: 'National Gallery of Art, Washington', licenca: 'CC0', pagina: 'https://commons.wikimedia.org/wiki/File:Albrecht_D%C3%BCrer,_The_Seven_Angels_with_the_Trumpets,_1498,_NGA_142355.jpg', foco: [0.5, 0.32], part: 'motes' },
  juizo_martin: { arq: 'martin_juizo_final.jpg', autor: 'John Martin', obra: 'O Juízo Final', ano: '1853', acervo: 'Tate, Londres', licenca: 'Domínio público', pagina: 'https://commons.wikimedia.org/wiki/File:John_Martin_-_The_Last_Judgement_-_Google_Art_Project.jpg', foco: [0.32, 0.6], part: 'motes' },
  majestades: { arq: 'gerome_duas_majestades.jpg', autor: 'Jean-Léon Gérôme', obra: 'As Duas Majestades', ano: '1883', acervo: 'Milwaukee Art Museum', licenca: 'Domínio público', pagina: 'https://commons.wikimedia.org/wiki/File:G%C3%A9r%C3%B4me,_Jean-L%C3%A9on;_The_Two_Majesties_(Les_Deux_Majest%C3%A9s);_1883.jpg', foco: [0.72, 0.62], part: 'areia' },
  cordeiro: { arq: 'vaneyck_cordeiro_mistico.jpg', autor: 'Hubert e Jan van Eyck', obra: 'A Adoração do Cordeiro Místico (Retábulo de Gante)', ano: 'c. 1430-1432', acervo: 'Catedral de São Bavão, Gante', licenca: 'Domínio público', pagina: 'https://commons.wikimedia.org/wiki/File:Ghent_Altarpiece_-_Adoration_of_the_Mystic_Lamb.jpg', foco: [0.5, 0.5], part: 'motes' },
  angelico: { arq: 'angelico_juizo_final.jpg', autor: 'Fra Angelico', obra: 'O Juízo Final', ano: 'c. 1431', acervo: 'Museu de San Marco, Florença', licenca: 'Domínio público', pagina: 'https://commons.wikimedia.org/wiki/File:Fra_Angelico_-_Last_Judgement_-_WGA00467.jpg', foco: [0.5, 0.35], part: 'motes' },
  angelico_direita: { arq: 'angelico_juizo_final.jpg', autor: 'Fra Angelico', obra: 'O Juízo Final', ano: 'c. 1431', acervo: 'Museu de San Marco, Florença', licenca: 'Domínio público', pagina: 'https://commons.wikimedia.org/wiki/File:Fra_Angelico_-_Last_Judgement_-_WGA00467.jpg', foco: [0.18, 0.62], part: 'motes' },
  sexto_selo: { arq: 'durer_sexto_selo.jpg', autor: 'Albrecht Dürer', obra: 'A Abertura do Quinto e do Sexto Selo (Apocalipse)', ano: '1498', acervo: 'National Gallery of Art, Washington', licenca: 'CC0', pagina: 'https://commons.wikimedia.org/wiki/File:Albrecht_D%C3%BCrer,_The_Opening_of_the_Fifth_and_Sixth_Seal,_1498,_NGA_142353.jpg', foco: [0.5, 0.22], part: 'cinza' },
  planicies: { arq: 'martin_planicies_ceu.jpg', autor: 'John Martin', obra: 'As Planícies do Céu', ano: '1851-1853', acervo: 'Tate, Londres', licenca: 'Domínio público', pagina: 'https://commons.wikimedia.org/wiki/File:John_Martin_-_The_Plains_of_Heaven_-_Google_Art_Project.jpg', foco: [0.5, 0.5], part: null },
  reino_pacifico: { arq: 'hicks_reino_pacifico.jpg', autor: 'Edward Hicks', obra: 'O Reino Pacífico', ano: 'c. 1834', acervo: 'National Gallery of Art, Washington', licenca: 'CC0', pagina: 'https://commons.wikimedia.org/wiki/File:Edward_Hicks,_Peaceable_Kingdom,_c._1834,_NGA_59908.jpg', foco: [0.32, 0.55], part: null }
};
/* os sons de uma vez só (HTMLAudioElement, com o volume e o mudo da TRILHA). arq null: ainda sem gravação livre */
const JZ_SONS = {
  shofar: { arq: null, obra: 'sopro de shofar', autor: '', licenca: '', pagina: '', ganho: 1 },
  rugido: { arq: 'leao_rugido.ogg', obra: 'O rugido de um leão (Lion raring-sound1TamilNadu178)', autor: 'த*உழவன் (Wikimedia Commons)', licenca: 'Domínio público', pagina: 'https://commons.wikimedia.org/wiki/File:Lion_raring-sound1TamilNadu178.ogg', ganho: 1 }
};
/* onde cada som toca: ao entrar no nó */
const JZ_SOM_NO = { 'jz_trombeta.ini': 'shofar', 'jz_leao.ini': 'rugido' };
/* a música de cada momento (TRILHA.momento, de js/trilha_4.js) */
const JZ_MOMENTOS = { jz_retorno: 'epilogo_retorno', jz_trombeta: 'epilogo_trombeta', jz_leao: 'epilogo_leao', jz_juizo: 'epilogo_juizo', 'ser_epilogo.ini': 'epilogo_juizo', 'ser_epilogo.luz': 'epilogo_mundo_novo' };
/* trevas até este número passam sem precisar de arrependimento */
const JZ_LIMITE = 5;
/* nenhum retrato por cima da pintura (o Seraphim sem desenho devolve vazio: só a pintura fica) */
const JZ_SEM_RETRATO = [{ monstro: 'ser_canta' }];

const JUIZO = {
  _ultNo: null, _momento: undefined, _tocados: {},
  temJogo: () => typeof G !== 'undefined' && !!G && !!G.flags,
  flag: f => JUIZO.temJogo() && !!G.flags[f],

  /* ---------- o juízo por herói ---------- */
  picoDoLog(h) {
    let p = 0;
    if (!JUIZO.temJogo() || !h || !h.nome) return 0;
    const pre = h.nome + ' afundou nas trevas (';
    for (const l of G.log || []) {
      if (!l || l.k !== 'trevas' || typeof l.t !== 'string' || !l.t.startsWith(pre)) continue;
      const n = parseInt(l.t.slice(pre.length), 10);
      if (isFinite(n)) p = Math.max(p, n);
    }
    return p;
  },
  /* anota o pico de trevas de cada herói (chamado a cada desenho de tela e antes de julgar) */
  observar() {
    if (!JUIZO.temJogo() || !Array.isArray(G.herois)) return;
    for (const h of G.herois) if (h) h.jzPico = Math.max(h.jzPico || 0, h.trevas || 0);
  },
  veredito(h) {
    const t = h.trevas || 0;
    const pico = Math.max(t, h.jzPico || 0, JUIZO.picoDoLog(h));
    const lavou = pico - t;
    const dobrou = (h.dons || []).includes('jz_dobrado');
    let lado, motivo;
    if (dobrou) { lado = 'esquerda'; motivo = 'dobrou'; }
    else if (t <= JZ_LIMITE) { lado = 'direita'; motivo = lavou >= 2 ? 'arrependido' : t <= 2 ? 'fiel' : 'ferido'; }
    else if (lavou >= 2) { lado = 'direita'; motivo = 'arrependido'; }
    else { lado = 'esquerda'; motivo = 'escuro'; }
    return { id: h.id, nome: h.nome, lado, motivo, trevas: t, pico, lavou, dobrou, morto: !!h.morto };
  },
  /* sela o juízo uma vez: h.jz em cada herói e as flags do grupo */
  selar() {
    if (!JUIZO.temJogo() || !Array.isArray(G.herois)) return [];
    if (!G.flags.jz_selado) {
      JUIZO.observar();
      for (const h of G.herois) if (h) h.jz = JUIZO.veredito(h);
      const vs = G.herois.filter(Boolean).map(h => h.jz);
      const dir = vs.filter(v => v.lado === 'direita').length;
      G.flags.jz_selado = true;
      if (dir) G.flags.jz_passou_algum = true; else G.flags.jz_passou_nenhum = true;
      if (dir === vs.length && vs.length) G.flags.jz_passou_todos = true;
      if (dir < vs.length) G.flags.jz_desviou_algum = true;
      try { registrar(`O juízo: ${vs.map(v => `${v.nome} à ${v.lado}`).join('; ')}.`, 'final'); } catch (e) { /* sem diário */ }
    }
    return G.herois.filter(Boolean).map(h => h.jz || JUIZO.veredito(h));
  },
  julgados() { return JUIZO.selar(); },
  passaram() { return JUIZO.julgados().filter(v => v.lado === 'direita'); },
  desviaram() { return JUIZO.julgados().filter(v => v.lado !== 'direita'); },
  heroi: id => (JUIZO.temJogo() ? G.herois.find(h => h && h.id === id) : null),
  gen(id, campo) { const h = JUIZO.heroi(id); try { return h ? H.genero(h, campo) : { o: 'o', ele: 'ele', dele: 'dele' }[campo]; } catch (e) { return { o: 'o', ele: 'ele', dele: 'dele' }[campo] || ''; } },
  diaDaMorte(id) { const m = JUIZO.temJogo() ? (G.mortos || []).find(x => x && x.id === id) : null; return m && m.dia ? Math.floor(m.dia) : null; },

  /* ---------- nomes do mundo, com o artigo certo ---------- */
  _art(n) { const m = /^(O|A|Os|As)\s+(.+)$/i.exec(String(n || '')); return m ? { a: m[1].toLowerCase(), r: m[2] } : { a: '', r: String(n || '') }; },
  o(n) { const p = JUIZO._art(n); return (p.a ? p.a + ' ' : '') + p.r; },
  O(n) { const s = JUIZO.o(n); return s.charAt(0).toUpperCase() + s.slice(1); },
  em(n) { const p = JUIZO._art(n); return ({ o: 'no', a: 'na', os: 'nos', as: 'nas' }[p.a] || 'em') + ' ' + p.r; },
  de(n) { const p = JUIZO._art(n); return ({ o: 'do', a: 'da', os: 'dos', as: 'das' }[p.a] || 'de') + ' ' + p.r; },
  vb(n, um, varios) { const a = JUIZO._art(n).a; return a === 'os' || a === 'as' ? varios : um; },
  cap: s => String(s || '').charAt(0).toUpperCase() + String(s || '').slice(1),
  lista: xs => (typeof U !== 'undefined' && U.lista ? U.lista(xs) : xs.join(', ')),
  lugar: id => (typeof LOCAIS !== 'undefined' && LOCAIS[id] ? LOCAIS[id].n : ''),
  /* o nome de um ambiente (céu, alto, subsolo, abismo) dos dados do mundo, ou '' se não houver */
  amb(id) {
    try {
      if (typeof AMB === 'undefined' || !AMB.resolver || (AMB.existe && !AMB.existe(id))) return '';
      const a = AMB.resolver(id);
      return a && a.n && (!a.id || a.id === id) ? String(a.n) : '';
    } catch (e) { return ''; }
  },
  estratos(lug) { return { ceu: JUIZO.amb(`lug:${lug}/ceu`), alto: JUIZO.amb(`lug:${lug}/alto`), sub: JUIZO.amb(`lug:${lug}/subsolo`), abis: JUIZO.amb(`lug:${lug}/subsolo/abismo`) }; },

  /* ---------- pinturas: o AMBIENTE pergunta aqui antes das paisagens ---------- */
  capaUrl() { const v = typeof PALCO !== 'undefined' && PALCO.VIDEOS ? PALCO.VIDEOS.serafim : null; return v ? `https://i.ytimg.com/vi/${v.yt}/oardefault.jpg` : ''; },
  realDe(id) {
    if (id === 'capa') {
      const src = JUIZO.capaUrl();
      return src ? { real: { src, foco: [0.5, 0.5], credito: { autor: 'Toolzilla (YouTube)', obra: 'capa do vídeo do Seraphim' }, tom: 'neutro' }, particulas: 'brasas', nevoa: 0 } : null;
    }
    const P = JZ_PINTURAS[id];
    if (!P) return null;
    return { real: { src: JZ_PASTA + P.arq, foco: P.foco, credito: { autor: P.autor, obra: P.obra, ano: P.ano, fonte: P.acervo + ' · ' + P.licenca }, tom: 'neutro' }, particulas: P.part, nevoa: 0 };
  },
  /* o fundo de uma cena do fim: a pintura do nó atual (campo pintura do nó) */
  fundo(cid) {
    if (!JUIZO.temJogo() || !G.cena || G.cena.id !== cid || typeof C === 'undefined' || !C.cenas[cid]) return null;
    const no = C.cenas[cid].nos[G.cena.no];
    const id = no && no.pintura;
    return id ? { juizo: id, reg: 'limiar', tipo: 'santuario', hora: 'dia', semente: `${cid}:${G.cena.no}` } : null;
  },

  /* ---------- sons ---------- */
  shofarNaMusica() {
    try {
      if (typeof MUSICA_ACERVO === 'undefined') return false;
      const l = Array.isArray(MUSICA_ACERVO) ? MUSICA_ACERVO : MUSICA_ACERVO.lista || MUSICA_ACERVO.faixas || [];
      return l.some(it => it && it.abertura && (it.contextos || []).includes('epilogo_trombeta'));
    } catch (e) { return false; }
  },
  tocar(id) {
    const s = JZ_SONS[id];
    if (!s || !s.arq || typeof Audio === 'undefined') return false;
    if (id === 'shofar' && JUIZO.shofarNaMusica()) return false; /* a trilha já abre a trombeta com o shofar */
    const T = typeof TRILHA !== 'undefined' ? TRILHA : null;
    if (T && T.mudo) return false;
    const vol = T && isFinite(T.volume) ? T.volume : 55;
    try {
      const a = new Audio(JZ_PASTA + s.arq);
      a.volume = Math.max(0, Math.min(1, Math.pow(vol / 100, 1.2) * (s.ganho || 1)));
      const p = a.play();
      if (p && p.catch) p.catch(() => { /* o navegador recusou: sem som */ });
      return true;
    } catch (e) { return false; }
  },

  /* ---------- depois de cada desenho: música, sons, pico, vídeo e a pintura do final ---------- */
  aposRender() {
    if (!JUIZO.temJogo()) return;
    JUIZO.observar();
    const cn = G.cena;
    const final = typeof UI !== 'undefined' && UI.tela === 'final';
    /* a música do momento */
    let ctx = null;
    if (final) ctx = G.final === 'ser_final_triunfo' ? 'epilogo_mundo_novo' : null;
    else if (cn) ctx = JZ_MOMENTOS[cn.id + '.' + cn.no] || JZ_MOMENTOS[cn.id] || null;
    if (ctx !== JUIZO._momento && (ctx || JUIZO._momento)) {
      JUIZO._momento = ctx;
      if (typeof TRILHA !== 'undefined' && typeof TRILHA.momento === 'function') { try { TRILHA.momento(ctx); } catch (e) { /* sem música */ } }
    }
    /* o som de uma vez só, ao entrar no nó */
    const no = cn ? cn.id + '.' + cn.no : null;
    if (no !== JUIZO._ultNo) {
      JUIZO._ultNo = no;
      const s = no && JZ_SOM_NO[no], k = s ? `${G.id}|${no}` : '';
      if (s && !JUIZO._tocados[k]) { JUIZO._tocados[k] = 1; JUIZO.tocar(s); }
    }
    if (typeof document === 'undefined' || !document.querySelector) return;
    JUIZO._estilo();
    if (cn && cn.id === 'jz_retorno') JUIZO._video();
    if (final && G.final === 'ser_final_triunfo') JUIZO._arteFinal();
  },
  /* o Seraphim volta: com o jogo pelo jogar.bat, o vídeo dele cobre a faixa (o portal do palco, js/palco.js) */
  _video() {
    try {
      if (typeof PALCO === 'undefined' || !PALCO.podeVideo || !PALCO.podeVideo() || !PALCO.portal) return;
      const faixa = document.querySelector('section.cena > .amb.amb-faixa');
      if (!faixa || faixa.closest('.palco-host')) return;
      if (PALCO._estilo) PALCO._estilo();
      const host = document.createElement('div');
      host.className = 'palco-host jz-video';
      host.setAttribute('data-video', 'serafim');
      faixa.parentNode.insertBefore(host, faixa);
      host.appendChild(faixa);
      faixa.classList.add('amb-campo-luta');
      const v = PALCO.VIDEOS && PALCO.VIDEOS.serafim;
      if (v) faixa.insertAdjacentHTML('beforeend', `<span class="palco-cred">${U.esc(v.credito)}</span>`);
      PALCO.portal();
    } catch (e) { /* sem vídeo: fica a capa */ }
  },
  _arteFinal() {
    try {
      const m = document.querySelector('main.final');
      if (!m || m.querySelector('.jz-final-arte') || typeof AMBIENTE === 'undefined') return;
      const p = { juizo: 'reino_pacifico', reg: 'limiar', tipo: 'santuario', hora: 'dia', semente: 'jz_final' };
      m.insertAdjacentHTML('afterbegin', `<div class="jz-final-arte">${AMBIENTE.html(p, 'faixa')}</div>`);
      AMBIENTE.aposRender();
    } catch (e) { /* sem pintura no final */ }
  },
  css: `
.jz-final-arte { margin: 0 0 1.4rem; }
.jz-final-arte .amb.amb-faixa { height: clamp(300px, 56vh, 700px); }
.palco-host.jz-video .amb.amb-faixa.amb-campo-luta { height: clamp(300px, 56vh, 700px); }
`,
  _estilo() {
    if (JUIZO._temEstilo || typeof document === 'undefined' || !document.createElement || !document.head) return;
    JUIZO._temEstilo = true;
    const s = document.createElement('style'); s.textContent = JUIZO.css; document.head.appendChild(s);
  }
};

/* o AMBIENTE pergunta as pinturas do fim antes das paisagens (o resto segue igual) */
if (typeof AMBIENTE !== 'undefined' && typeof AMBIENTE.real === 'function') {
  const real0 = AMBIENTE.real;
  AMBIENTE.real = function (p) { if (p && p.juizo) { const r = JUIZO.realDe(p.juizo); if (r) return r; } return real0.apply(this, arguments); };
}
if (typeof UI !== 'undefined' && Array.isArray(UI.posRender)) UI.posRender.push(() => { try { JUIZO.aposRender(); } catch (e) { console.error(e); } });
/* a Guia não dá conselho no Juízo (ela é julgada nele) */
if (typeof GUIA !== 'undefined' && typeof GUIA.podeFalarNaCena === 'function') {
  const pode0 = GUIA.podeFalarNaCena;
  GUIA.podeFalarNaCena = function () { try { if (G && G.cena && /^jz_/.test(String(G.cena.id || ''))) return false; } catch (e) { /* segue */ } return pode0.apply(this, arguments); };
}
/* o final do Triunfo: no lugar dos epílogos do mundo velho (Pilares, Aspectos, heróis), o que o Leão viu */
if (typeof FINAL !== 'undefined' && typeof FINAL.epilogos === 'function') {
  const epi0 = FINAL.epilogos;
  FINAL.epilogos = function () {
    const h = epi0.apply(this, arguments);
    try {
      if (!G || G.final !== 'ser_final_triunfo' || typeof JUIZO_FIM === 'undefined') return h;
      /* mantém o que outros módulos acrescentaram depois dos três blocos do mundo velho */
      const resto = String(h).split(/(?=<h3>)/).filter(s => !/^<h3>(Os Pilares|A Morte|Os heróis)<\/h3>/.test(s)).join('');
      return JUIZO_FIM.epilogos() + resto;
    } catch (e) { console.error(e); return h; }
  };
}
