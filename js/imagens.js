/* Crônicas de Vaelmor — imagens dos personagens.
   Heróis: o jogador envia a imagem (opcional; sem ela, o herói fica sem imagem).
   Todo o resto (figurantes, PNJs, inimigos, chefes): retratos gerados por js/retratos.js, quando existir. */
'use strict';

const IMAGEM = {
  LARG: 256, ALT: 320,
  /* lê o arquivo, recorta no formato retrato e reduz (o save não pode pesar) */
  ler(arquivo, cb) {
    if (!arquivo || !/^image\//.test(arquivo.type || '')) { UI.toast('Escolha um arquivo de imagem.', 'mau'); return; }
    const fr = new FileReader();
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        const W = IMAGEM.LARG, Hh = IMAGEM.ALT;
        const cv = document.createElement('canvas'); cv.width = W; cv.height = Hh;
        const c = cv.getContext('2d');
        const esc = Math.max(W / img.width, Hh / img.height);
        const w = img.width * esc, h = img.height * esc;
        c.fillStyle = '#121010'; c.fillRect(0, 0, W, Hh);
        c.drawImage(img, (W - w) / 2, (Hh - h) / 2.6, w, h);
        let url = cv.toDataURL('image/jpeg', 0.82);
        if (url.length > 90000) url = cv.toDataURL('image/jpeg', 0.6);
        cb(url);
      };
      img.onerror = () => UI.toast('Não consegui abrir essa imagem.', 'mau');
      img.src = fr.result;
    };
    fr.readAsDataURL(arquivo);
  },
  campo(h, alvo) {
    return `<div class="img-heroi">
      <div class="img-moldura">${h.imagem ? `<img src="${h.imagem}" alt="Imagem de ${U.esc(h.nome || 'herói')}">` : '<span>sem imagem</span>'}</div>
      <div><label class="botao-arquivo">${h.imagem ? 'Trocar a imagem' : 'Enviar uma imagem do herói'}<input type="file" accept="image/*" data-img-heroi="${alvo}"></label>
      ${h.imagem ? `<button class="sec" data-a="img_remover" data-v="${alvo}">Tirar a imagem</button>` : ''}
      <p class="mini">Opcional. Um retrato, um desenho, uma foto de miniatura. Fica só neste save.</p></div>
    </div>`;
  },
  /* ---------- retratos gerados (js/retratos.js) ---------- */
  tem: () => typeof RETRATOS !== 'undefined',
  /* nomes novos que usam um retrato desenhado com outro nome */
  alias(id) { id = String(id || ''); if (id === 'serafim') return 'trisagio'; if (/^ser_(canta|ve|devora)$/.test(id)) return 'tri_' + id.slice(4); return id; },
  /* arte real do acervo (domínio público) vem antes de qualquer desenho */
  real(spec) {
    if (typeof ACERVO === 'undefined' || !spec) return null;
    try { return spec.monstro ? ACERVO.monstro(spec.monstro) : spec.pnj ? ACERVO.pnj(spec.pnj) : spec.pessoa ? ACERVO.pessoa(spec.pessoa) : null; } catch (e) { return null; }
  },
  /* o Serafim não tem retrato desenhado (pedido do usuário: "use apenas o do vídeo"); na ficha, o vídeo vivo */
  semDesenho: id => id === 'serafim' || /^ser_(canta|ve|devora)$/.test(String(id || '')),
  videoFicha(id) {
    const v = typeof PALCO !== 'undefined' && PALCO.VIDEOS ? PALCO.VIDEOS.serafim : null;
    if (!v || !IMAGEM.semDesenho(id)) return '';
    if (!PALCO.podeVideo()) return '<div class="ficha-video vazio"><p class="mini">O Serafim só aparece pelo jogo aberto no jogar.bat.</p></div>';
    const src = `https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&mute=1&loop=1&playlist=${v.yt}&controls=0&disablekb=1&modestbranding=1&playsinline=1&rel=0&iv_load_policy=3`;
    return `<div class="ficha-video"><div class="fv-janela"><iframe src="${src}" title="Serafim" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" tabindex="-1"></iframe></div><span class="mini">${U.esc(v.credito)}</span></div>`;
  },
  capaVideo(tam, classe) {
    const v = typeof PALCO !== 'undefined' && PALCO.VIDEOS ? PALCO.VIDEOS.serafim : null;
    if (!v) return '';
    const base = 'https://i.ytimg.com/vi/' + v.yt + '/';
    return `<span class="retrato ${tam || 'm'} capa-video ${classe || ''}" title="Imagem: capa do vídeo de Toolzilla (YouTube)"><img src="${base}oardefault.jpg" alt="Seraphim" loading="lazy" draggable="false"></span>`;
  },
  html(spec, tam, classe) {
    if (spec && spec.monstro && IMAGEM.semDesenho(spec.monstro)) return spec.monstro === 'serafim' ? IMAGEM.capaVideo(tam, classe) : '';
    const r = IMAGEM.real(spec);
    const src = !r ? '' : typeof r === 'string' ? r : (r.src || r.url || '');
    if (src) { const c = typeof r === 'object' ? [r.autor || (r.credito && r.credito.autor), r.titulo || r.t || (r.credito && r.credito.t)].filter(Boolean).join(', ') : ''; return `<span class="retrato real ${tam || 'm'} ${classe || ''}"><img src="${U.esc(src)}" alt="" title="${U.esc(c)}" loading="lazy" style="width:100%;height:100%;object-fit:cover"></span>`; }
    if (!IMAGEM.tem()) return '';
    if (spec && spec.monstro && !/^nec:/.test(spec.monstro)) spec = Object.assign({}, spec, { monstro: IMAGEM.alias(spec.monstro) });
    try {
      if (RETRATOS.htmlVivo) return RETRATOS.htmlVivo(spec, { tam, classe });
      const u = spec.monstro ? RETRATOS.monstro(spec.monstro, { tam }) : spec.pnj ? RETRATOS.pnj(spec.pnj, { tam }) : spec.pessoa ? RETRATOS.pessoa(spec.pessoa, { tam }) : '';
      return u ? `<span class="retrato ${tam || 'm'} ${classe || ''}"><img src="${u}" alt=""></span>` : '';
    } catch (e) { console.error(e); return ''; }
  },
  monstro: (id, tam, classe) => IMAGEM.html({ monstro: id }, tam, classe),
  /* retratos de uma cena: os que o nó pede (retratos: [...]) e os PNJs citados pelo nome no texto */
  cena(def, no, paras) {
    if (!IMAGEM.tem() || !no) return '';
    const specs = [];
    for (const r of (no.retratos || def.retratos || [])) specs.push(r);
    if (!specs.length && C.pnjs) {
      const texto = paras.join(' ');
      for (const [id, p] of Object.entries(C.pnjs)) {
        if (specs.length >= 3 || !p.n) continue;
        const nome = p.n.split(/[ ,]/)[0];
        const alvo = nome.length >= 4 ? nome : p.n;
        if (new RegExp(`(^|[^\\p{L}])${alvo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^\\p{L}]|$)`, 'u').test(texto)) specs.push({ pnj: id });
      }
    }
    if (!specs.length) return '';
    const um = s => {
      const real = s.pnj && typeof ACERVO !== 'undefined' && ACERVO.figuraPnj ? (() => { try { const f = ACERVO.figuraPnj(s.pnj); return f && (f.src || typeof f === 'string') ? (f.src || f) : ''; } catch (e) { return ''; } })() : '';
      return real ? `<span class="cena-fig"><img src="${U.esc(real)}" alt="" draggable="false"></span>` : IMAGEM.html(s, 'g', 'cena-busto');
    };
    return `<div class="cena-retratos n${Math.min(3, specs.length)}">${specs.slice(0, 3).map(um).join('')}</div>`;
  },
  /* ficha de monstro no layout clássico do livro */
  bloco(id) {
    if (IMAGEM.tem() && RETRATOS.bloco) { try { return RETRATOS.bloco(id); } catch (e) { console.error(e); } }
    const m = BEST[id];
    return m ? `<p><b>${U.esc(m.n)}</b></p><p>${U.esc(m.desc || '')}</p>` : '';
  }
};

/* calendário: festas das culturas no dia da crônica (ano de 360 dias, em CULTURAS_util) */
const FESTA = {
  hoje(reg) {
    if (!reg || typeof CULTURAS_util === 'undefined' || !G) return null;
    try { return CULTURAS_util.festaDoDia(reg, Math.floor(G.dia)) || null; } catch (e) { return null; }
  },
  estacao() { try { return typeof CULTURAS_util !== 'undefined' && G ? CULTURAS_util.estacao(Math.floor(G.dia)) : null; } catch (e) { return null; } }
};

/* troca de imagem: no passo "Quem é" da criação e na ficha */
if (typeof document !== 'undefined' && document.addEventListener) {
  document.addEventListener('change', ev => {
    const el = ev.target;
    if (!el || !el.dataset || el.dataset.imgHeroi === undefined) return;
    ev.stopPropagation();
    const alvo = el.dataset.imgHeroi;
    IMAGEM.ler(el.files && el.files[0], url => {
      if (alvo === 'novo') { if (CRI.st && CRI.st.h) CRI.st.h.imagem = url; }
      else { const h = H.porId(alvo); if (h) { h.imagem = url; Salvar.gravar(); } }
      UI.render();
    });
  }, true);
}
Object.assign(ACOES2, {
  img_remover(v) {
    if (v === 'novo') { if (CRI.st && CRI.st.h) delete CRI.st.h.imagem; }
    else { const h = H.porId(v); if (h) { delete h.imagem; Salvar.gravar(); } }
    UI.render();
  },
  monstro_ficha(v) {
    const m = BEST[v]; if (!m) return;
    /* jogador vê o que o Bestiário sabe (js/biblioteca_2.js); a ficha inteira é só do Modo do mestre (js/mestre.js) */
    if (typeof BESTIARIO !== 'undefined' && BESTIARIO.fichaLuta && !(typeof MESTRE !== 'undefined' && MESTRE.ativo())) return BESTIARIO.fichaLuta(v);
    UI.modal({ t: m.n, k: 'largo', html: () => `<div class="ficha-monstro">${IMAGEM.semDesenho(v) ? IMAGEM.capaVideo('g', 'chefe ficha-capa') : IMAGEM.monstro(v, 'g', m.chefe ? 'chefe' : '')}${IMAGEM.bloco(v)}</div><div class="botoes"><button class="sec" data-a="fechar_modal">Voltar à luta</button></div>` });
  }
});

/* a criação ganha o campo de imagem no primeiro passo */
(function () {
  if (typeof CRI === 'undefined' || !CRI.pQuem) return;
  const orig = CRI.pQuem;
  CRI.pQuem = function (h) { return orig.call(CRI, h) + IMAGEM.campo(h, 'novo'); };
})();
/* a ficha mostra a imagem no topo (e troca, fora da prévia) */
(function () {
  if (typeof FICHA === 'undefined' || !FICHA.html) return;
  const orig = FICHA.html;
  FICHA.html = function (h, op) {
    op = op || {};
    const corpo = orig.call(FICHA, h, op);
    if (op.previa) return (h.imagem ? `<div class="img-ficha"><img src="${h.imagem}" alt=""></div>` : '') + corpo;
    return `<div class="img-ficha-area">${IMAGEM.campo(h, h.id)}</div>` + corpo;
  };
})();

/* estilo */
(function () {
  if (typeof document === 'undefined' || !document.createElement || !document.head) return;
  const s = document.createElement('style');
  s.textContent = `
.img-heroi{display:flex;gap:14px;align-items:flex-start;margin:12px 0}
.img-moldura{width:96px;height:120px;flex:0 0 96px;border:1px solid var(--latao,#c9a25f);background:#0d0b0b;display:flex;align-items:center;justify-content:center;overflow:hidden}
.img-moldura img{width:100%;height:100%;object-fit:cover}
.img-moldura span{font-size:12px;opacity:.5}
.botao-arquivo{display:inline-block;border:1px solid var(--latao,#c9a25f);padding:8px 12px;cursor:pointer;margin:0 8px 6px 0;color:var(--latao,#c9a25f)}
.botao-arquivo input{display:none}
.img-ficha img{width:120px;height:150px;object-fit:cover;border:1px solid var(--latao,#c9a25f);margin-bottom:8px}
.hm-img{width:34px;height:42px;object-fit:cover;float:left;margin:0 8px 0 0;border:1px solid rgba(201,162,95,.5)}
.cbc .hm-img{width:40px;height:50px}
.cbc .retrato{float:left;margin:0 8px 4px 0}
.cbc .retrato img{width:44px;height:55px;object-fit:cover;display:block}
.cb-chefe-retrato{display:flex;justify-content:center;margin:4px 0 10px}
.cena-retratos{display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 14px}
.cena-retratos .retrato img{width:200px;height:250px;object-fit:cover;display:block}
.cena-retratos.sobre-faixa{position:absolute;right:2%;bottom:0;z-index:5;margin:0;height:96%;display:flex;align-items:flex-end;gap:0;flex-wrap:nowrap;pointer-events:none}
.cena-retratos.sobre-faixa .retrato{height:100%;width:auto;aspect-ratio:4/5;background:none;border:0;box-shadow:none;border-radius:0;-webkit-mask-image:radial-gradient(ellipse 56% 60% at 50% 44%,#000 52%,transparent 100%);mask-image:radial-gradient(ellipse 56% 60% at 50% 44%,#000 52%,transparent 100%)}
.cena-retratos.sobre-faixa .retrato img{width:100%;height:100%;object-fit:cover}
.cena-retratos.sobre-faixa.n2 .retrato,.cena-retratos.sobre-faixa.n3 .retrato{margin-left:-6%}
.cena-retratos.sobre-faixa .cena-fig{height:100%;display:flex;align-items:flex-end}
.cena-retratos.sobre-faixa .cena-fig img{height:100%;width:auto;filter:drop-shadow(0 12px 10px rgba(0,0,0,.8));animation:fig-respira 4s ease-in-out infinite;transform-origin:50% 100%}
/* capa vertical do vídeo: o conteúdo é uma faixa 16:9 no meio (31,7% da altura); a imagem cresce até a faixa encher a caixa */
.retrato.capa-video{position:relative;overflow:hidden;background:#000}
.retrato.capa-video.p{width:64px;height:80px}.retrato.capa-video.m{width:160px;height:200px}.retrato.capa-video.g{width:320px;height:400px}
.retrato.capa-video img,.cbc .retrato.capa-video img,.ficha-monstro .retrato.capa-video img{position:absolute;left:50%;top:50%;height:316%;width:auto;max-width:none;translate:-40% -50%;object-fit:fill}
.cbc .retrato.capa-video{width:44px;height:55px}
.ficha-monstro .retrato.ficha-capa{width:300px;height:400px}
.ficha-video{width:min(340px,100%);display:grid;gap:4px}
.ficha-video .fv-janela{position:relative;width:100%;aspect-ratio:1/1;overflow:hidden;border-radius:4px;background:#000;box-shadow:0 0 30px rgba(212,170,96,.3)}
.ficha-video iframe{position:absolute;left:50%;top:50%;height:100%;aspect-ratio:9/16;width:auto;translate:-50% -50%;scale:3.3;border:0;pointer-events:none}
.ficha-video.vazio{min-height:120px;place-items:center;border:1px dashed var(--linha);padding:1em}
.ficha-monstro{display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start}
.ficha-monstro .retrato img{width:220px;height:275px;object-fit:cover;display:block}
.mon-info{float:right;min-height:0;padding:0 6px;font-size:12px;line-height:18px;margin-left:4px}
`;
  document.head.appendChild(s);
})();
/* os retratos da cena saem do quadradinho e ficam de pé dentro da paisagem da cena */
if (typeof UI !== 'undefined' && Array.isArray(UI.posRender)) UI.posRender.push(() => {
  try {
    if (typeof document === 'undefined' || !document.querySelector) return;
    const c = document.querySelector('section.cena'); if (!c) return;
    const r = c.querySelector(':scope > .cena-retratos'), a = c.querySelector(':scope > .amb.amb-faixa');
    if (r && a) { r.classList.add('sobre-faixa'); a.appendChild(r); }
  } catch (e) { /* nada */ }
});
/* estilo dos retratos vivos (os dois quadros empilhados) entra uma vez, antes do primeiro desenho */
if (typeof RETRATOS !== 'undefined' && RETRATOS.css && typeof UI !== 'undefined' && Array.isArray(UI.posRender)) { try { RETRATOS.css(); } catch (e) { /* sem DOM */ } UI.posRender.push(() => { try { RETRATOS.css(); } catch (e) { /* nada */ } }); }
