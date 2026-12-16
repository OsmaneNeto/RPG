/* ---------- API (vem de tools/itens/api_itens_img.js) ---------- */
const ITENS_IMG = {
  dados: ACERVO_ITENS,
  _par: {},
  /* famílias por nome, para um item novo sem imagem própria herdar a de um parente parecido */
  FAMILIAS: [
    ['frasco', /frasco|garrafa|po[cç][aã]o|elixir|ampola|seiva|tributo/i], ['livro', /livro|caderno|di[aá]rio|registro|anota/i],
    ['carta', /carta|nota |p[aá]gina|ordem|confiss|atestado|perd[aã]o|clem[eê]ncia/i], ['anel', /\banel/i], ['manto', /manto|capa\b|farda/i],
    ['chave', /\bchave/i], ['pedra', /pedra|seixo|caco|lasca/i], ['corda', /corda|cord[aã]o|barbante|la[cç]o|n[oó]s\b/i],
    ['pote', /pote|jarro|urna|c[aá]lice|copo|cabaça|unguento/i], ['prego', /prego/i], ['sino', /badalo|sino/i],
    ['joia', /amuleto|broche|colar|diadema|coroa|p[eé]rola|ins[ií]gnia/i], ['luz', /lanterna|l[aâ]mpada|lume|vela/i]
  ],
  familia(n) { const f = ITENS_IMG.FAMILIAS.find(([, re]) => re.test(n || '')); return f ? f[0] : null; },
  _h(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; },
  /* parente com imagem própria: a base (arma mágica -> arma comum), depois a mesma família de nome e tipo,
     depois o mesmo tipo e categoria, depois o mesmo tipo */
  parente(id) {
    if (id in ITENS_IMG._par) return ITENS_IMG._par[id];
    const S = (typeof SRD !== 'undefined' && SRD.itens) || {}, it = S[id];
    let p = null;
    if (it) {
      if (it.base && ACERVO_ITENS[it.base]) p = it.base;
      else {
        const com = Object.keys(ACERVO_ITENS).filter(o => o !== id && S[o]);
        const fam = ITENS_IMG.familia(it.n);
        const mesmoK = com.filter(o => S[o].k === it.k);
        const porFam = fam ? mesmoK.filter(o => ITENS_IMG.familia(S[o].n) === fam) : [];
        const porFamQualquer = fam ? com.filter(o => ITENS_IMG.familia(S[o].n) === fam) : [];
        const fino = mesmoK.filter(o => (S[o].tipo || S[o].cat || '') === (it.tipo || it.cat || '') && !!S[o].magico === !!it.magico);
        const lista = [porFam, porFamQualquer, fino, mesmoK].find(l => l.length) || [];
        if (lista.length) p = lista.sort()[ITENS_IMG._h(id) % lista.length];
      }
    }
    ITENS_IMG._par[id] = p;
    return p;
  },
  /* { src, credito, fonte, licenca, de? } | null  (de: id do parente, quando a imagem é emprestada) */
  de(id) {
    if (!id) return null;
    const a = ACERVO_ITENS[id];
    if (a) return a;
    const p = ITENS_IMG.parente(id);
    return p ? Object.assign({ de: p }, ACERVO_ITENS[p]) : null;
  },
  _esc: s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  /* <img class="item-img item-img-<tam>"> (tam: 'p' miniatura de lista, 'm' cartão, 'g' ficha) ou '' */
  html(id, tam) {
    const d = ITENS_IMG.de(id);
    if (!d) return '';
    ITENS_IMG.css();
    const t = ['p', 'm', 'g'].includes(tam) ? tam : 'm';
    const S = (typeof SRD !== 'undefined' && SRD.itens) || {};
    const lado = { p: 44, m: 120, g: 560 }[t];
    return `<img class="item-img item-img-${t}" src="${ITENS_IMG._esc(d.src)}" alt="${ITENS_IMG._esc((S[id] && S[id].n) || '')}" width="${lado}" height="${lado}" loading="lazy" decoding="async" draggable="false">`;
  },
  css() {
    if (ITENS_IMG._css || typeof document === 'undefined' || !document.createElement || !document.head) return;
    ITENS_IMG._css = 1;
    const s = document.createElement('style');
    s.textContent = '.item-img{display:block;object-fit:cover;border-radius:3px;background:#0f0d0c;max-width:100%}' +
      '.item-img-p{width:44px;height:44px;flex:none}' +
      '.item-img-m{width:120px;height:120px}' +
      '.item-img-g{width:100%;max-width:560px;height:auto;aspect-ratio:1;box-shadow:0 14px 44px rgba(0,0,0,.6);border-radius:4px}';
    document.head.appendChild(s);
  }
};
