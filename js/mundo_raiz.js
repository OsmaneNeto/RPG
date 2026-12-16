/* Crônicas de Vaelmor — RAIZ DE COMPOSIÇÃO do motor de ambientes (docs/MUNDO.md §2).
   É o único lugar que conhece todos os lados: liga a porta de dados do núcleo (AMB) aos globais reais do
   mundo (LOCAIS, REGIOES, COMARCAS, REINOS, REINOS_util, CULTURAS, REINOS_BAIXO, BEST), a porta de estado ao
   G.amb, registra as fontes, os estratos e as regras (js/mundo_fontes.js) e liga os adaptadores
   (js/mundo_adapt.js). Carrega por último (tools/ordem.js, AMB_COMPOSICAO). Não tem regra de negócio. */
'use strict';

const AMB_RAIZ = (() => {
  /* a comarca de um ponto é a de centro mais perto, na mesma região (como em js/comarcas.js e js/ermos.js) */
  const memoComarca = new Map();
  function comarcaDe(x, y, reg) {
    if (typeof COMARCAS === 'undefined' || typeof x !== 'number' || typeof y !== 'number') return null;
    const k = `${reg}|${x}|${y}`;
    if (memoComarca.has(k)) return memoComarca.get(k);
    let melhor = null, d0 = Infinity;
    for (const [id, c] of Object.entries(COMARCAS)) {
      if (!c || c.reg !== reg || !Array.isArray(c.centro)) continue;
      const d = (c.centro[0] - x) ** 2 + (c.centro[1] - y) ** 2;
      if (d < d0) { d0 = d; melhor = id; }
    }
    if (memoComarca.size > 4000) memoComarca.clear();
    memoComarca.set(k, melhor);
    return melhor;
  }

  /* porta de dados (docs/MUNDO.md §3.1); baixo e monstro são extensões opcionais (ADR 0006) */
  const dados = {
    lugar: id => (typeof LOCAIS !== 'undefined' && Object.prototype.hasOwnProperty.call(LOCAIS, id) ? LOCAIS[id] : null),
    lugares: () => (typeof LOCAIS !== 'undefined' ? Object.keys(LOCAIS) : []),
    regiao: id => (typeof REGIOES !== 'undefined' && Object.prototype.hasOwnProperty.call(REGIOES, id) ? REGIOES[id] : null),
    regioes: () => (typeof REGIOES !== 'undefined' ? Object.keys(REGIOES) : []),
    comarca: id => (typeof COMARCAS !== 'undefined' && Object.prototype.hasOwnProperty.call(COMARCAS, id) ? COMARCAS[id] : null),
    comarcas: () => (typeof COMARCAS !== 'undefined' ? Object.keys(COMARCAS) : []),
    comarcaDe,
    reinoDeRegiao: reg => (typeof REINOS_util !== 'undefined' ? REINOS_util.reinoDe(reg) : null),
    reino: id => (typeof REINOS !== 'undefined' && Object.prototype.hasOwnProperty.call(REINOS, id) ? REINOS[id] : null),
    reinos: () => (typeof REINOS !== 'undefined' ? Object.keys(REINOS) : []),
    cultura: reg => (typeof CULTURAS !== 'undefined' && CULTURAS[reg]) || null,
    baixo: () => (typeof REINOS_BAIXO !== 'undefined' ? REINOS_BAIXO : { cidades: {}, sociedades: [] }),
    cidadeBaixoDe: id => (typeof REINOS_util !== 'undefined' && typeof REINOS_util.cidadeDe === 'function' ? REINOS_util.cidadeDe(id) || null : null),
    monstro: id => (typeof BEST !== 'undefined' && Object.prototype.hasOwnProperty.call(BEST, id) ? BEST[id] : null),
    loja: id => (typeof LOJAS !== 'undefined' && LOJAS[id]) || null
  };

  /* porta de estado: o G.amb da partida. Com o adaptador de save, é ele quem cria e migra o G.amb;
     sem ele (testes de dados), uma leitura simples */
  const estado = typeof AMB_ADAPT !== 'undefined' ? AMB_ADAPT.estado : {
    obter: () => (typeof G !== 'undefined' && G ? G.amb || null : null),
    dia: () => (typeof G !== 'undefined' && G ? G.dia || 0 : 0)
  };
  /* semente da partida: a dos ermos (mesma crônica, mesmo mundo), ou o id da crônica */
  const semente = () => (typeof G !== 'undefined' && G ? (G.ermos && G.ermos.semente) || AMB.ids.hash(G.id || G.nome || '') : 0);

  const problemas = [];
  const tenta = (rot, fn) => { try { return fn(); } catch (e) { problemas.push(`${rot}: ${e.message}`); return null; } };

  tenta('configurar', () => AMB.configurar({ dados, estado, semente }));
  if (typeof AMB_FONTES !== 'undefined') {
    for (const [nome, def] of Object.entries(AMB_FONTES.estratos)) tenta(`estrato ${nome}`, () => AMB.estrato(nome, def));
    tenta('fonte gerada', () => AMB.fonte(AMB_FONTES.gerada));
    for (const [nome, fn] of Object.entries(AMB_FONTES.regras)) tenta(`regra ${nome}`, () => AMB.regra(nome, fn));
  }
  if (typeof AMB_ADAPT !== 'undefined') tenta('adaptadores', () => AMB_ADAPT.ligar());
  /* os nomes das sociedades do Mundo de Baixo nas mensagens de reputação (soc_<id>), uma vez, com C já pronto */
  if (typeof REINOS_util !== 'undefined' && typeof REINOS_util.registrarSociedades === 'function') tenta('sociedades', () => REINOS_util.registrarSociedades());

  return { dados, estado, problemas };
})();
