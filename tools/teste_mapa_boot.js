/* Boot da página de teste do mapa (tools/teste_mapa.html) e gerador de dados de teste, também usado pelo
   tools/teste_mapa.js no vm. Cria um grupo, ~1.500 pontos de interesse procedurais em terra (din: 1, ermo: 1),
   um rastro fora das estradas e, se js/comarcas.js ainda não existir, COMARCAS de mentira com marcos.
   Parâmetros da página: ?n=1500&raio=0.2&z=1&cx=0.5&cy=0.5&sel=id&ponto=x,y&local=id&limiar=1&todos=1&dividir=1&comarcas=0
   (raio: só os pontos a essa distância de Vau-das-Lápides ficam descobertos, para ver a névoa) */
'use strict';
const TESTE_MAPA = {
  rnd: null,
  semente(s) { let x = s >>> 0 || 1; this.rnd = () => (x = (x * 16807) % 2147483647) / 2147483647; },
  silabas: ['mor', 'val', 'dun', 'ker', 'bra', 'sel', 'tor', 'gal', 'vin', 'rho', 'cal', 'fen', 'ost', 'lur', 'dra', 'mir', 'sar', 'tel', 'gor', 'ven', 'ast', 'quel', 'bru', 'nan', 'ilm', 'orv', 'pel', 'zan'],
  nome() { const s = this.silabas, r = this.rnd; const n = s[Math.floor(r() * s.length)] + s[Math.floor(r() * s.length)] + (r() < 0.4 ? s[Math.floor(r() * s.length)] : ''); return n[0].toUpperCase() + n.slice(1); },
  /* pontos de interesse procedurais, como o gerador do jogo vai criar */
  gerar(n, semente, raio) {
    this.semente(semente || 7);
    const r = this.rnd;
    const tipos = ['aldeia', 'aldeia', 'santuario', 'acampamento', 'cemiterio', 'campo_batalha', 'caverna', 'torre', 'ponte', 'forca', 'poco', 'moinho', 'ermo', 'ermo', 'tipo_que_ninguem_conhece'];
    const pre = { aldeia: 'Aldeia de ', santuario: 'Santuário de ', acampamento: 'Acampamento ', cemiterio: 'Cemitério de ', campo_batalha: 'Campo de ', caverna: 'Gruta de ', torre: 'Torre de ', ponte: 'Ponte de ', forca: 'Forca de ', poco: 'Poço de ', moinho: 'Moinho de ', ermo: 'Pouso de ', tipo_que_ninguem_conhece: 'Coisa de ' };
    const aberto = G.flags && G.flags.limiar_aberto;
    let feitos = 0;
    for (let i = 0; feitos < n && i < n * 30; i++) {
      const x = 0.02 + r() * 0.96, y = 0.02 + r() * 0.96;
      if (MAPA.terra(x, y) <= 0.012) continue;
      const reg = MAPA.regiao(x, y);
      if (reg === 'limiar' && !aberto) continue;
      const tipo = tipos[Math.floor(r() * tipos.length)], id = '_t' + feitos++;
      LOCAIS[id] = { n: pre[tipo] + this.nome(), reg, x: +x.toFixed(4), y: +y.toFixed(4), tipo, din: 1, ermo: 1, desc: 'Lugar de teste.' };
      /* com raio, só se descobre o que está perto de Vau-das-Lápides (para ver a névoa) */
      if (!raio || Math.hypot(x - 0.27, (y - 0.66) * 0.63) < raio) { G.descobertos[id] = 1; if (r() < 0.3) G.visitados[id] = 1; }
    }
    return feitos;
  },
  /* comarcas e marcos de mentira (5 a 7 por região), no formato que js/comarcas.js vai ter */
  comarcasFalsas() {
    this.semente(99);
    const r = this.rnd, out = {};
    const tiposM = ['rio', 'lago', 'serra', 'pico', 'floresta', 'pantano', 'vale', 'desfiladeiro', 'costa', 'ilha', 'deserto', 'geleira', 'ruina_antiga'];
    const pre = { rio: 'Rio ', lago: 'Lago ', serra: 'Serra de ', pico: 'Pico ', floresta: 'Mata de ', pantano: 'Brejo de ', vale: 'Vale de ', desfiladeiro: 'Garganta de ', costa: 'Costa de ', ilha: 'Ilha ', deserto: 'Areias de ', geleira: 'Geleira de ', ruina_antiga: 'Ruínas de ' };
    for (const [reg, pts] of Object.entries(TERRENO.sementes)) {
      const n = 5 + Math.floor(r() * 3);
      for (let k = 0; k < n; k++) {
        let cx = 0, cy = 0, ok = false;
        for (let t = 0; t < 400 && !ok; t++) { const p = pts[Math.floor(r() * pts.length)]; cx = p[0] + (r() - 0.5) * 0.16; cy = p[1] + (r() - 0.5) * 0.16; ok = MAPA.terra(cx, cy) > 0.03 && MAPA.regiao(cx, cy) === (reg === 'limiar' ? MAPA.regiao(cx, cy) : reg); }
        if (!ok) continue;
        const marcos = [];
        for (let m = 0; m < 6; m++) {
          const x = cx + (r() - 0.5) * 0.1, y = cy + (r() - 0.5) * 0.1;
          if (MAPA.terra(x, y) <= 0) continue;
          const tipo = tiposM[Math.floor(r() * tiposM.length)];
          marcos.push({ n: pre[tipo] + this.nome(), tipo, x: +x.toFixed(4), y: +y.toFixed(4), desc: 'Marco de teste.' });
        }
        out[reg + '_' + k] = { reg, n: ['Comarca de ', 'Marca de ', 'Baixada de ', ''][Math.floor(r() * 4)] + this.nome(), centro: [+cx.toFixed(4), +cy.toFixed(4)], marcos };
      }
    }
    return out;
  },
  rastro() { return [[0.27, 0.66], [0.29, 0.7], [0.33, 0.75], [0.38, 0.79], [0.44, 0.8], [0.48, 0.77]]; }
};

if (typeof window !== 'undefined' && window.location && window.location.protocol) {
  (function boot() {
    const q = new URLSearchParams(location.search);
    iniciarInterface();
    novoJogo([CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()], { nome: 'Teste do mapa' });
    G.cena = null;
    if (q.get('limiar') === '1') G.flags.limiar_aberto = true;
    if (q.get('todos') === '1') for (const id of Object.keys(LOCAIS)) if (LOCAIS[id].reg !== 'limiar') G.descobertos[id] = 1;
    window.__nPontos = TESTE_MAPA.gerar(+(q.get('n') || 1500), 7, +(q.get('raio') || 0));
    if (typeof COMARCAS === 'undefined' && q.get('comarcas') !== '0') window.COMARCAS = TESTE_MAPA.comarcasFalsas();
    G.rastro = TESTE_MAPA.rastro();
    if (q.get('local') && LOCAIS[q.get('local')]) { G.local = q.get('local'); for (const h of H.grupo()) h.local = G.local; }
    if (q.get('dividir') === '1') { const h = H.todos()[2]; if (h) { h.local = 'ferrumgard'; G.grupo = G.grupo.filter(x => x !== h.id); } }
    UI.tela = 'jogo'; UI.aba = 'mapa';
    if (q.get('sel')) UI.selMapa = q.get('sel');
    if (q.get('ponto')) { const [x, y] = q.get('ponto').split(',').map(Number); UI.selPonto = { x, y }; }
    if (q.get('z')) MAPA.vista = { cx: +(q.get('cx') || 0.5), cy: +(q.get('cy') || 0.5), z: +q.get('z') };
    const t0 = performance.now();
    UI.render();
    window.__render = performance.now() - t0;
  })();
}
