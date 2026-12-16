/* Crônicas de Vaelmor — liga os dados 3D (js/dados3d.js) às rolagens do jogo.
   As rolagens feitas durante uma ação (combate, teste de cena) são guardadas e tocadas em seguida, em lances:
   o d20 de um ataque é um lance; o dano que vem depois, do mesmo autor, é outro. O registro do combate
   mostra cada linha quando os dados dela assentam. */
'use strict';

const LANCES = {
  fila: [], cap: 0,
  ligado: () => typeof DADOS3D !== 'undefined' && DADOS3D.modo !== 'desligado',
  autor() {
    if (G && G.combate && CB.st && CB.atual) { const a = CB.atual(); if (a) return { quem: CB.eHeroi(a) ? 'heroi' : 'inimigo', id: a.id || a.uid }; }
    return { quem: 'heroi', id: G && G.cena ? G.cena.ator : null };
  },
  registrar(dados, info) {
    if (!LANCES.cap || !LANCES.ligado() || !dados.length) return;
    const a = LANCES.autor();
    LANCES.fila.push({ dados, info: info || {}, log: G && G.combate ? G.combate.log.length : null, quem: a.quem, ator: a.id });
  },
  /* quantas linhas do registro já podem aparecer (as que vieram antes do primeiro lance ainda não tocado) */
  limite() {
    if (LANCES.fila.length && G && G.combate) return LANCES.fila[0].log;
    return LANCES.lim;
  },
  lim: null,
  revelar(ate) {
    LANCES.lim = ate;
    if (typeof document === 'undefined' || !document.querySelector || !G || !G.combate) return;
    const el = document.querySelector('.cb-log');
    if (el && CBUI.htmlLog) { el.innerHTML = CBUI.htmlLog(G.combate); el.scrollTop = el.scrollHeight; }
  },
  tocar() {
    if (!LANCES.fila.length) return;
    const fila = LANCES.fila.splice(0);
    if (!LANCES.ligado()) { LANCES.lim = null; return; }
    const lances = [];
    for (const t of fila) {
      const d20 = t.dados.every(d => d.f === 20);
      const ult = lances[lances.length - 1];
      if (!d20 && ult && !ult.d20 && ult.ator === t.ator) { ult.dados.push(...t.dados); continue; }
      lances.push({ d20, dados: t.dados.slice(), quem: t.quem, ator: t.ator, log: t.log, legenda: t.info.legenda || null, info: t.info });
    }
    const st = G && G.combate;
    const fim = st ? st.log.length : null;
    lances.forEach((l, i) => {
      const ate = i + 1 < lances.length ? lances[i + 1].log : fim;
      let legenda = l.legenda;
      if (!legenda && st && l.log != null) {
        const linhas = st.log.slice(l.log, ate == null ? undefined : Math.max(l.log + 1, ate)).map(x => x.t).filter(x => x && !/^— Rodada/.test(x));
        legenda = linhas.slice(0, 2).join(' ');
      }
      const escolhido = l.d20 ? (l.dados.find(d => !d.apagado) || l.dados[0]) : null;
      if (!legenda) legenda = l.d20 ? `d20: ${escolhido.v}` : `${l.dados.map(d => d.v).join(' + ')} = ${l.dados.reduce((s, d) => s + d.v, 0)}`;
      DADOS3D.lancar({
        dados: l.dados.slice(0, 40).map(d => ({ f: d.f, v: d.v, tom: d.tom || (d.f === 20 ? 'osso' : 'sangue'), apagado: !!d.apagado })),
        legenda,
        destaque: escolhido && escolhido.v === 20 ? 'crit' : escolhido && escolhido.v === 1 ? 'falha' : null,
        quem: l.quem,
        depois: () => LANCES.revelar(ate)
      });
    });
    DADOS3D.aoEsvaziar(() => { LANCES.lim = null; if (G && G.combate) LANCES.revelar(null); });
  },
  /* embrulha uma função: o que ela rolar vira lance, tocado quando ela termina */
  capturar(fn) {
    return function (...a) {
      LANCES.cap++;
      let r;
      try { r = fn.apply(this, a); }
      finally { LANCES.cap--; if (!LANCES.cap) { try { LANCES.tocar(); } catch (e) { console.error(e); LANCES.fila = []; LANCES.lim = null; } } }
      return r;
    };
  }
};

/* rolagens do motor: U.rolar (dados de dano, cura...) e rolarD20 (ataques, testes, salvaguardas) */
(function () {
  const rolar = U.rolar;
  U.rolar = function (expr, opts) {
    const r = rolar.call(U, expr, opts || {});
    if (LANCES.cap && !(opts && opts.mudo) && r.dados && r.dados.length) {
      const m = String(r.texto).match(/d(\d+)/);
      const f = m ? +m[1] : 6;
      LANCES.registrar(r.dados.map(v => ({ f, v })), {});
    }
    return r;
  };
  const d20 = rolarD20;
  rolarD20 = function (vant, desv, sortudo) {
    const r = d20(vant, desv, sortudo);
    if (LANCES.cap) {
      const esc = r.dados.indexOf(r.v);
      LANCES.registrar(r.dados.map((v, i) => ({ f: 20, v, tom: 'osso', apagado: r.dados.length > 1 && i !== esc })), {});
    }
    return r;
  };
  /* teste de herói numa cena: a legenda é o próprio resultado */
  const teste = testeHeroi;
  testeHeroi = function (h, te) {
    const r = teste(h, te);
    const ult = LANCES.fila[LANCES.fila.length - 1];
    if (ult && ult.dados.every(d => d.f === 20) && !ult.info.legenda) ult.info.legenda = `${h.nome} · ${r.texto}${te.cd ? (r.ok ? ' · sucesso' : ' · falha') : ''}`;
    return r;
  };
  BATALHA.executar = LANCES.capturar(BATALHA.executar);
  BATALHA.iniciar = LANCES.capturar(BATALHA.iniciar);
  CENA.resolverTeste = LANCES.capturar(CENA.resolverTeste);
  if (typeof LOJA !== 'undefined' && LOJA.pechinchar) LOJA.pechinchar = LANCES.capturar(LOJA.pechinchar);
})();

Object.assign(ACOES2, {
  dados_modo() {
    if (typeof DADOS3D === 'undefined') return;
    const ordem = ['completo', 'herois', 'desligado'];
    DADOS3D.modo = ordem[(ordem.indexOf(DADOS3D.modo) + 1) % ordem.length];
    UI.toast({ completo: 'Dados na tela: todas as rolagens.', herois: 'Dados na tela: só as dos heróis.', desligado: 'Dados na tela: desligados.' }[DADOS3D.modo]);
    UI.modais = []; UI.menu();
  }
});
