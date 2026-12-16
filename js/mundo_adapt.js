/* Crônicas de Vaelmor — ADAPTADORES do motor de ambientes (docs/MUNDO.md §3.4 e §6).
   O núcleo (AMB) devolve especificações; estes adaptadores as transformam no jogo. Cada parte tem um motivo
   próprio para mudar (SRP), e nenhum outro módulo sabe como um ambiente vira tela:

     SAVE     o G.amb da partida: cria, migra save antigo (ADR 0004) e é a porta de estado do núcleo
     FUNDO    a spec de fundo do ambiente para AMBIENTE/FUNDOS, com queda para o tipo mais parecido
     SOM      o contexto musical (AMB.contexto, que a TRILHA lê) e o aviso de troca de ambiente
     PORTA    entrar num ambiente: acesso (condição, chave, teste), luz e encontro pelo perigo
     PONTOS   executar um ponto (despacho por destino: ir, cena, loja, acao, descanso, teste, luta, txt)
     TELA     a tela de lugar: o painel "Para onde" na superfície e a tela inteira dos outros estratos
     CHEGADA  a chegada a um reino (macroambiente), uma vez por visita
     ATLAS    a aba do diário: mundo, reino, região, comarca, lugar e estratos, com o visitado e o sabido

   Tudo é ligado pela raiz (js/mundo_raiz.js) com AMB_ADAPT.ligar(). */
'use strict';

const AMB_ADAPT = (() => {
  const esc = s => (typeof U !== 'undefined' && U.esc ? U.esc(String(s == null ? '' : s)) : String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])));
  const minArtigo = s => String(s || '').replace(/^(O|A|Os|As) /, m => m.toLowerCase());
  const temJogo = () => typeof G !== 'undefined' && !!G;
  const ESTRATO_N = { ceu: 'o céu', alto: 'no alto', interior: 'por dentro', subsolo: 'embaixo', abismo: 'o fundo', superficie: '' };

  /* ======================================================================
     SAVE: o estado em G.amb (porta de estado do núcleo)
     ====================================================================== */
  const SAVE = {
    VERSAO: 1,
    /* garante G.amb e completa save antigo (sem G.amb: deriva de G.local) */
    garantir() {
      if (!temJogo()) return null;
      const lug = `lug:${G.local}`;
      if (!G.amb || typeof G.amb !== 'object') G.amb = { v: SAVE.VERSAO, aqui: lug, visitados: {}, abertos: {}, feitos: {} };
      const a = G.amb;
      a.v = a.v || SAVE.VERSAO;
      a.visitados = a.visitados && typeof a.visitados === 'object' ? a.visitados : {};
      a.abertos = a.abertos && typeof a.abertos === 'object' ? a.abertos : {};
      a.feitos = a.feitos && typeof a.feitos === 'object' ? a.feitos : {};
      if (!AMB.ids.valido(a.aqui)) a.aqui = lug;
      if (a.reino === undefined) a.reino = AMB.reinoDe(lug);
      return a;
    },
    /* o grupo trocou de lugar por qualquer caminho (viagem, efeito, campo): volta para a superfície do destino */
    sincronizar() {
      const a = SAVE.garantir();
      if (!a) return null;
      if (AMB.lugarDe(a.aqui) !== G.local) AMB.mover(`lug:${G.local}`);
      return a;
    },
    /* depois de novo jogo ou de abrir um save: o mundo mudou (ermos) e o estado precisa existir */
    aoAbrir() {
      AMB.renovar();
      const a = SAVE.garantir();
      if (a) { a.reino = AMB.reinoDe(`lug:${G.local}`); a.chegada = null; }
    },
    estado: { obter: () => SAVE.garantir(), dia: () => (temJogo() ? G.dia || 0 : 0) }
  };

  /* ======================================================================
     FUNDO: spec de AMBIENTE/FUNDOS, na defensiva
     ====================================================================== */
  const FUNDO = {
    /* se o FUNDOS não conhecer o estrato, cai no tipo mais parecido */
    PARECIDO: { ceu: 'estrada', alto: 'torre', subsolo: 'masmorra', abismo: 'caverna', interior: null, bairro: 'cidade' },
    spec(amb) {
      const f = Object.assign({}, amb.fundo || {});
      if (!f.reg && amb.lugar && typeof LOCAIS !== 'undefined' && LOCAIS[amb.lugar]) f.reg = LOCAIS[amb.lugar].reg;
      f.hora = typeof AMBIENTE !== 'undefined' ? AMBIENTE.hora() : 'dia';
      f.semente = f.semente || amb.id;
      const est = f.estrato;
      const conhece = typeof FUNDOS !== 'undefined' && Array.isArray(FUNDOS.estratos) && FUNDOS.estratos.includes(est);
      if (est && est !== 'superficie' && !conhece) { const t = FUNDO.PARECIDO[est]; if (t) f.tipo = t; delete f.estrato; delete f.variante; }
      return f;
    },
    html(amb, modo, conteudo) { return typeof AMBIENTE !== 'undefined' ? AMBIENTE.html(FUNDO.spec(amb), modo, conteudo) : conteudo ? `<div class="amb-sem">${conteudo}</div>` : ''; }
  };

  /* ======================================================================
     SOM: a TRILHA lê AMB.contexto(); aqui só avisamos, se ela quiser ouvir
     ====================================================================== */
  const SOM = {
    avisar() {
      if (typeof TRILHA === 'undefined') return;
      const ctx = AMB.contexto();
      for (const f of ['ambiente', 'aoAmbiente']) if (typeof TRILHA[f] === 'function') { try { TRILHA[f](ctx); } catch (e) { /* a música nunca derruba a tela */ } return; }
    }
  };

  /* ======================================================================
     PORTA: entrar num ambiente (acesso, luz e encontro)
     ====================================================================== */
  const cenaDin = (def, extra) => CENA.dinamica('_amb_' + U.uid(), def, Object.assign({ origem: 'amb' }, extra || {}));
  const fundoCena = amb => FUNDO.spec(amb);
  const PORTA = {
    /* alguém do grupo enxerga no escuro, ou conhece um truque de luz */
    temLuz() {
      const g = H.grupo();
      return g.some(h => (SRD.racas[h.raca] && SRD.racas[h.raca].visao) || (() => { try { return H.magiasDisponiveis(h).includes('luz'); } catch (e) { return false; } })() || temItem('lanterna_almas', h)
        || Object.keys(h.mochila || {}).concat(equipados(h)).some(id => SRD.itens[id] && SRD.itens[id].luz));  /* item que ilumina (luz: 1: a lanterna, o que se forja com vidro morno) */
    },
    /* move de vez (sem conferir nada) e sorteia o encontro do perigo */
    entrarJa(id, opc = {}) {
      const a = SAVE.garantir();
      if (opc.abrir) a.abertos[id] = 1;
      AMB.mover(id);
      UI._ambRelato = null;
      UI.aba = 'local';
      const amb = AMB.resolver(AMB.aqui());
      if (!opc.semEncontro && PORTA.encontro(amb)) return;
      SOM.avisar();
      UI.render();
      Salvar.gravar();
    },
    /* a política de entrada: condição, chave, teste, escuro */
    entrar(id) {
      if (!temJogo() || !AMB.existe(id)) { UI.toast('Não há caminho para lá.', 'mau'); return; }
      const a = SAVE.garantir();
      const amb = AMB.resolver(id);
      const ac = amb.acesso;
      if (ac && !a.abertos[id]) {
        if (ac.se && !cond(ac.se)) return PORTA.fechado(amb, ac.fechado);
        if (ac.chave && !temItem(ac.chave)) return PORTA.fechado(amb, ac.fechado);
        if (ac.teste) return PORTA.teste(amb);
        a.abertos[id] = 1;
      }
      if (amb.luz === 'trevas' && !PORTA.temLuz()) return PORTA.escuro(amb);
      PORTA.entrarJa(id);
    },
    fechado(amb, txt) {
      cenaDin({ t: amb.n, fundo: fundoCena(amb), nos: { ini: { txt: [txt || 'Não há como passar por aqui, por enquanto.'], op: [{ t: 'Voltar', fim: true }, { t: 'Parar uma hora e pensar no que falta', descanso: 'curto' }] } } });
    },
    teste(amb) {
      const te = amb.acesso.teste;
      cenaDin({ t: amb.n, fundo: fundoCena(amb), nos: {
        ini: { txt: [amb.acesso.fechado], op: [{ t: amb.chamada || `Tentar passar`, teste: te, ok: 'ok', falha: 'falha' }, { t: 'Deixar para outro dia', fim: true }] },
        ok: { txt: ['A passagem cede. Do outro lado, o ar é outro.'], op: [{ t: amb.chamada || 'Entrar', fx: [{ _int: 'amb_ir', id: amb.id, abrir: 1 }], fim: true }, { t: 'Voltar, agora que sabem o caminho', fx: [{ _int: 'amb_abrir', id: amb.id }], fim: true }] },
        falha: { txt: ['Não desta vez. A passagem continua onde estava, e vocês continuam do lado de cá.'], op: [{ t: 'Voltar', fim: true }, { t: 'Parar uma hora para recuperar o fôlego', descanso: 'curto' }] }
      } });
    },
    escuro(amb) {
      cenaDin({ t: amb.n, fundo: fundoCena(amb), nos: {
        ini: { txt: ['Lá embaixo está escuro como o fundo de um punho fechado, e ninguém do grupo enxerga no escuro.'], op: [
          { t: 'Acender um archote de sebo (1 pp)', fx: [{ ouro: -0.1 }, { _int: 'amb_ir', id: amb.id }], fim: true },
          { t: 'Descer tateando a parede', teste: { per: 'percepcao', cd: 12, quem: 'melhor' }, ok: 'tateou', falha: 'caiu' },
          { t: 'Voltar', fim: true }] },
        tateou: { txt: ['Mão na pedra, um passo de cada vez, vocês descem sem luz.'], op: [{ t: 'Seguir', fx: [{ _int: 'amb_ir', id: amb.id }], fim: true }, { t: 'Desistir e voltar', fim: true }] },
        caiu: { txt: ['Um degrau que não estava lá. Alguém rola até o patamar e se levanta sangrando.'], op: [{ t: 'Seguir assim mesmo', fx: [{ dano: '1d4', t: 'cont', em: 'aleatorio' }, { _int: 'amb_ir', id: amb.id }], fim: true }, { t: 'Voltar e arranjar luz', fim: true }] }
      } });
    },
    /* o perigo do ambiente: chance de encontro ao entrar (12% por ponto de perigo), do próprio ambiente ou da região */
    encontro(amb) {
      const p = amb.perigo || 0;
      if (!p || Math.random() >= p * 0.12) return false;
      const nv = typeof GER !== 'undefined' && GER.nivelGrupo ? GER.nivelGrupo() : 1;
      const lista = (amb.encontros || []).filter(e => (!e.se || cond(e.se)) && (!e.nv || (nv >= e.nv[0] && nv <= e.nv[1])) && e.g.every(g => BEST[g[0]]));
      if (!lista.length) return false;
      const tot = lista.reduce((s, e) => s + e.p, 0);
      let r = Math.random() * tot, esc0 = lista[0];
      for (const e of lista) { r -= e.p; if (r <= 0) { esc0 = e; break; } }
      const inim = esc0.g.map(g => [g[0], g[1]]);
      const desc = GER.descreverEncontro(inim);
      cenaDin({ t: amb.n, fundo: fundoCena(amb), nos: {
        ini: { txt: [`Mal vocês chegam e alguma coisa se mexe no escuro: ${desc}.`], op: [{ t: 'Lutar', luta: { inim, ok: 'venceu', fuga: 'fugiu', orcado: true } }, { t: 'Recuar em silêncio', teste: { per: 'furtividade', cd: 12, quem: 'grupo' }, ok: 'fugiu', falha: 'visto' }] },
        visto: { txt: ['Não deu. Eles vêm.'], op: [{ t: 'Lutar', luta: { inim, ok: 'venceu', orcado: true } }, { t: 'Correr de volta por onde vieram', fx: [{ dano: '1d6', t: 'cort', em: 'aleatorio' }, { _int: 'amb_voltar' }], fim: true }] },
        venceu: { txt: ['Silêncio de novo. O lugar é de vocês, por enquanto.'], op: [{ t: 'Seguir', fim: true }, { t: 'Parar uma hora para enfaixar as feridas', descanso: 'curto' }] },
        fugiu: { txt: ['Vocês recuam até a luz de cima e esperam o coração sossegar.'], op: [{ t: 'Voltar a subir', fx: [{ _int: 'amb_voltar' }], fim: true }, { t: 'Esperar e tentar de novo', fim: true }] }
      } });
      return true;
    }
  };

  /* ======================================================================
     PONTOS: o que fazer num ambiente (despacho pelo destino do ponto)
     ====================================================================== */
  /* ações da tela que um ponto pode chamar (o validador lê esta tabela) */
  const ACOES_DO_PONTO = {
    masmorra: () => MAS.entrar(), estalagem: () => SERV.estalagem(), rumores: () => SERV.rumores(), templo: () => SERV.templo(),
    quadro: () => QUADRO.abrir(), explorar: () => ESTRADA.explorar(), acampar: () => ESTRADA.acampar(), descanso_curto: () => ACOES.descanso_curto()
  };
  const chaveFeito = (amb, i, pt) => `${amb.id}#${pt.id || i}`;
  const voltar = [{ t: 'Voltar', fim: true }, { t: 'Ficar mais um pouco, em silêncio', descanso: 'curto' }];
  const PONTOS = {
    /* visível? feito? */
    estado(amb, pt, i) {
      const a = SAVE.garantir();
      if (pt.uma && a && a.feitos[chaveFeito(amb, i, pt)] !== undefined) return { oculto: true };
      if (pt.se && !cond(pt.se)) return pt.mostrar ? { bloq: pt.mostrar } : { oculto: true };
      return {};
    },
    rotulo(pt) {
      if (pt.teste) { const te = pt.teste; const n = te.per ? SRD.pericias[te.per].n : te.atr ? SRD.atr[te.atr] : `Salvaguarda de ${SRD.atr[te.sv]}`; return `${n} · CD ${te.cd}`; }
      if (pt.luta) return `Combate: ${GER.descreverEncontro(pt.luta.inim)}`;
      if (pt.loja) return (typeof LOJAS !== 'undefined' && LOJAS[pt.loja] ? LOJAS[pt.loja].n : '') + (pt.desc ? ` · ${pt.desc}` : '');
      if (pt.ir) { const d = AMB.resolver(pt.ir); return d.n; }
      return pt.desc || '';
    },
    DESTINO: {
      ir: (amb, pt) => PORTA.entrar(pt.ir),
      cena: (amb, pt) => CENA.abrir(pt.cena, { origem: 'amb' }),
      loja: (amb, pt) => LOJA.abrir(pt.loja),
      acao: (amb, pt) => (ACOES_DO_PONTO[pt.acao] ? ACOES_DO_PONTO[pt.acao]() : UI.toast('Isso não dá para fazer aqui.', 'mau')),
      descanso: (amb, pt) => (pt.descanso === 'longo' ? cenaDin({ t: amb.n, fundo: fundoCena(amb), nos: { ini: { txt: ['Vocês arrumam um canto e se preparam para passar a noite.'], op: [{ t: 'Dormir aqui', descanso: 'longo' }, { t: 'Melhor não', fim: true }] } } }) : ACOES.descanso_curto()),
      teste: (amb, pt) => cenaDin({ t: amb.n, fundo: fundoCena(amb), nos: {
        ini: { txt: [pt.desc && pt.desc.length > 30 ? pt.desc : `${pt.t}.`], op: [{ t: pt.t, teste: pt.teste, ok: 'ok', falha: 'falha' }, { t: 'Deixar para lá', fim: true }] },
        ok: { txt: [pt.ok.txt], fx: pt.ok.fx, op: voltar },
        falha: { txt: [pt.falha.txt], fx: pt.falha.fx, op: voltar }
      } }),
      luta: (amb, pt) => cenaDin({ t: amb.n, fundo: fundoCena(amb), nos: {
        ini: { txt: [pt.txt || pt.desc || `${pt.t}.`], op: [{ t: pt.t, luta: { inim: pt.luta.inim, ok: 'ok', fuga: 'fuga', orcado: !pt.luta.fixo } }, { t: 'Recuar antes que comece', fim: true }] },
        ok: { txt: [(pt.luta.ok && pt.luta.ok.txt) || 'Acabou. O silêncio volta devagar.'], fx: pt.luta.ok && pt.luta.ok.fx, op: voltar },
        fuga: { txt: ['Vocês recuam com o coração na boca.'], op: voltar }
      } }),
      /* olhar: o texto aparece na própria tela; se custa ou dá alguma coisa, passa por uma cena curta (quem paga, quem recebe) */
      txt: (amb, pt) => {
        if (pt.fx && pt.fx.length) return cenaDin({ t: amb.n, fundo: fundoCena(amb), nos: { ini: { txt: [`${pt.t}${pt.desc ? ` (${pt.desc})` : ''}?`], op: [{ t: pt.t, fx: pt.fx, ir: 'feito' }, { t: 'Deixar para lá', fim: true }] }, feito: { txt: [pt.txt], op: voltar } } });
        UI._ambRelato = { id: amb.id, t: pt.t, txt: pt.txt };
        UI.render();
      }
    },
    executar(v) {
      const [id, i0] = String(v).split('#');
      const amb = AMB.resolver(id);
      const i = +i0;
      const pt = amb.pontos[i];
      if (!pt) return;
      const st = PONTOS.estado(amb, pt, i);
      if (st.oculto || st.bloq) { UI.toast(st.bloq || 'Já foi feito.', 'mau'); return; }
      if (pt.uma) SAVE.garantir().feitos[chaveFeito(amb, i, pt)] = Math.floor(G.dia);
      const destino = AMB.DESTINOS_PONTO.find(k => k !== 'txt' && pt[k] !== undefined) || 'txt';
      PONTOS.DESTINO[destino](amb, pt);
    }
  };

  /* ======================================================================
     TELA: superfície (como hoje, mais "Para onde") e os outros estratos (tela própria)
     ====================================================================== */
  const SENTIDO_K = { subir: 'amb-sobe', descer: 'amb-desce', entrar: 'amb-entra', sair: 'amb-sai', andar: 'amb-anda' };
  /* ======================================================================
     VISTA: o que o grupo pode ver ou saber de um ambiente (ADR 0010: o que não foi descoberto não aparece)
     ====================================================================== */
  const VISTA = {
    temFlag: f => !!(temJogo() && G.flags && G.flags[f]),
    /* escondido: ele mesmo, ou um ancestral dele dentro do lugar, ainda não visitado e não revelado */
    escondido(id) {
      if (!temJogo()) return false;
      const lug = AMB.lugarDe(id);
      if (!lug) return false;
      for (const x of AMB.caminho(id)) {
        if (AMB.lugarDe(x) !== lug || x === `lug:${lug}` || AMB.visitado(x)) continue;
        const f = AMB.revelaDe(x);
        if (!f || VISTA.temFlag(f)) continue;
        /* estrato oculto por natureza (o abismo) também aparece quando a condição de acesso já vale (a flag do revela OU o se) */
        const ac = AMB.resolver(x).acesso, d = AMB.estratoDef(AMB.ids.ler(x).estrato);
        if (d && d.oculto && ac && ac.se && cond(ac.se)) continue;
        return true;
      }
      return false;
    },
    /* o nome que o grupo sabe: o do subsolo só depois de descer */
    nome(id) {
      const d = AMB.resolver(id);
      return !AMB.visitado(id) && d.tipo === 'estrato' && d.estrato === 'subsolo' ? 'o que há embaixo' : d.n;
    }
  };

  const TELA = {
    /* só os caminhos dentro do mesmo lugar (a comarca e a região se percorrem pelo mapa), e só os já revelados */
    caminhos(id) {
      const lug = AMB.lugarDe(id);
      return AMB.navegacao(id).filter(n => AMB.lugarDe(n.id) === lug && !VISTA.escondido(n.id));
    },
    rotuloCaminho(n) { return n.chamada || `${n.verbo} ${minArtigo(n.n)}`; },
    botaoCaminho(n) {
      const d = AMB.resolver(n.id);
      const visto = AMB.visitado(n.id);
      const sub = [d.luz === 'trevas' ? 'escuro' : '', d.perigo >= 2 ? 'perigoso' : '', d.acesso && !(SAVE.garantir().abertos[n.id]) ? 'é preciso achar a passagem' : '', visto ? '' : 'nunca visto'].filter(Boolean).join(' · ');
      const nome = VISTA.nome(n.id);
      return `<button class="acao amb-ir ${SENTIDO_K[n.sentido] || ''}" data-a="amb_ir" data-v="${esc(n.id)}"><b>${esc(TELA.rotuloCaminho(n))}</b><span>${esc(minArtigo(nome) === minArtigo(TELA.rotuloCaminho(n)) ? '' : nome)}${sub ? (nome ? ' · ' : '') + esc(sub) : ''}</span></button>`;
    },
    paraOnde(id) {
      const cs = TELA.caminhos(id);
      return cs.length ? `<h3>Para onde</h3><div class="acoes amb-nav">${cs.map(TELA.botaoCaminho).join('')}</div>` : '';
    },
    relato(id) {
      const r = UI._ambRelato;
      return r && r.id === id ? `<div class="amb-relato"><b>${esc(r.t)}</b><p>${esc(r.txt)}</p></div>` : '';
    },
    pontos(amb, titulo) {
      const bts = amb.pontos.map((pt, i) => [pt, i, PONTOS.estado(amb, pt, i)]).filter(([, , st]) => !st.oculto)
        .map(([pt, i, st]) => (st.bloq ? `<div class="acao bloq"><b>${esc(pt.t)}</b><span>${esc(st.bloq)}</span></div>` : `<button class="acao amb-pt${pt.teste ? ' teste' : ''}${pt.luta ? ' luta' : ''}${pt.k === 'mas' ? ' mas' : ''}" data-a="amb_ponto" data-v="${esc(amb.id)}#${i}"><b>${esc(pt.t)}</b>${PONTOS.rotulo(pt) ? `<span>${esc(PONTOS.rotulo(pt))}</span>` : ''}</button>`));
      return bts.length ? `<h3>${titulo}</h3><div class="acoes">${bts.join('')}</div>` : '';
    },
    /* na superfície: a tela de sempre, mais o relato, os pontos do lugar e o "Para onde" */
    superficie() {
      if (!temJogo()) return '';
      const a = SAVE.sincronizar();
      if (!a) return '';
      const id = `lug:${G.local}`;
      const amb = AMB.resolver(id);
      return TELA.relato(id) + TELA.pontos(amb, 'Por aqui') + TELA.paraOnde(id);
    },
    /* fora da superfície: a tela do estrato (ou null, e a superfície desenha como sempre) */
    local() {
      if (!temJogo()) return null;
      const a = SAVE.sincronizar();
      if (!a || a.aqui === `lug:${G.local}`) return null;
      const amb = AMB.resolver(a.aqui);
      if (amb.queda && amb.id === `lug:${G.local}`) { a.aqui = amb.id; return null; }
      const L = LOCAIS[G.local], R = REGIOES[L.reg];
      const clima = (amb.txt.clima && amb.txt.clima.length ? amb.txt.clima : R.clima) || [];
      const rotEst = amb.tipo === 'bairro' ? 'bairro' : ESTRATO_N[amb.estrato] || '';
      const cab = `<header class="local-cab"><p class="sobre">${esc(L.n)}${rotEst ? ' · ' + esc(rotEst) : ''}${amb.bairro && amb.tipo !== 'bairro' ? ' · ' + esc(AMB.resolver(AMB.pai(amb.id)).n) : ''}</p><h2>${esc(amb.n)}</h2>${clima.length ? `<p class="clima">${esc(U.pick(clima))}</p>` : ''}</header>`;
      const s = amb.txt.sentidos || {};
      const sentidos = ['cheiro', 'som', 'luz'].filter(k => s[k]).map(k => `<span><i>${{ cheiro: 'Cheiro', som: 'Som', luz: 'Luz' }[k]}</i> ${esc(s[k])}</span>`).join('');
      const caminho = AMB.caminho(amb.id).filter(x => AMB.lugarDe(x) === G.local).map(x => (x === amb.id ? `<b>${esc(AMB.resolver(x).n)}</b>` : `<button class="lnk" data-a="amb_ir" data-v="${esc(x)}">${esc(AMB.resolver(x).n)}</button>`)).join(' <i>›</i> ');
      let html = `<section class="local amb-tela e-${esc(amb.tipo === 'bairro' ? 'bairro' : amb.estrato)}">
        ${FUNDO.html(amb, 'banner', cab)}
        ${G.viagem ? `<div class="faixa">Em viagem para <b>${G.viagem.destino && LOCAIS[G.viagem.destino] ? LOCAIS[G.viagem.destino].n : 'o campo aberto'}</b>. <button data-a="continuar_viagem">Continuar viagem</button><button class="sec" data-a="parar_viagem">Parar aqui</button></div>` : ''}
        <nav class="amb-caminho" aria-label="Onde vocês estão">${caminho}</nav>
        <p class="desc">${esc(amb.txt.desc || '')}</p>
        ${sentidos ? `<p class="amb-sentidos">${sentidos}</p>` : ''}
        ${amb.txt.gente ? `<p class="amb-gente">${esc(amb.txt.gente)}</p>` : ''}
        ${amb.historia ? TELA.historia(amb.historia) : ''}
        ${TELA.relato(amb.id)}
        ${TELA.pontos(amb, amb.tipo === 'bairro' ? 'Pelo bairro' : 'O que fazer aqui')}
        ${TELA.paraOnde(amb.id)}`;
      const proprio = [typeof IMPROVISO !== 'undefined' && IMPROVISO.botaoLocal ? IMPROVISO.botaoLocal() : ''].filter(Boolean);
      if (proprio.length) html += `<h3>Por conta de vocês</h3><div class="acoes">${proprio.join('')}</div>`;
      html += `<h3>Daqui mesmo</h3><div class="acoes"><button class="acao" data-a="descanso_curto"><b>Descanso curto</b><span>Uma hora para enfaixar feridas e gastar dados de vida</span></button><button class="acao" data-a="amb_ir" data-v="${esc(`lug:${G.local}`)}"><b>Voltar para ${esc(L.n)}</b><span>A superfície, a estrada e o mapa</span></button></div></section>`;
      return html;
    },
    historia(h) {
      return `<details class="amb-historia"><summary>A história do lugar</summary>
        <p><i>Como começou.</i> ${esc(h.fundacao)}</p><p><i>A ferida.</i> ${esc(h.ferida)}</p><p><i>Agora.</i> ${esc(h.agora)}</p><p><i>O que se cochicha.</i> ${esc(h.segredo)}</p>
        ${(h.quem || []).length ? `<ul>${h.quem.map(q => `<li><b>${esc(q.n)}</b>, ${esc(q.papel)}: quer ${esc(q.quer)}; teme ${esc(q.teme)}.</li>`).join('')}</ul>` : ''}</details>`;
    }
  };

  /* ======================================================================
     CHEGADA: o macroambiente (reino), uma vez por visita
     ====================================================================== */
  const CHEGADA = {
    aoTrocarReino(ev) {
      const a = SAVE.garantir();
      if (!a) return;
      const r = ev.reinoPara;
      a.reino = r;
      if (r && r !== `reino:${AMB.SEM_REINO}` && !ev.silencio) a.chegada = r;
    },
    html(rid) {
      const r = AMB.resolver(rid);
      const m = r.macro || {};
      const cab = `<header class="local-cab"><p class="sobre">${esc(m.titulo || '')}</p><h2>${esc(r.n)}</h2>${m.emblema ? `<p class="clima">${esc(m.emblema)}</p>` : ''}</header>`;
      return `<div class="amb-chegada">${FUNDO.html(r, 'banner', cab)}
        <p class="desc">${esc(r.txt.desc || '')}</p>
        ${m.saudacoes && m.saudacoes.length ? `<p class="amb-saud">Aqui se diz: <q>${esc(m.saudacoes[0])}</q>${m.saudacoes[1] ? ` e <q>${esc(m.saudacoes[1])}</q>` : ''}</p>` : ''}
        <p class="mini">Quem manda: ${esc(m.soberano || '')}</p>
        ${m.leis && m.leis.length ? `<h3>As leis que todo forasteiro aprende</h3><ul class="amb-leis">${m.leis.map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
        ${m.deuses && m.deuses.length ? `<h3>Os deuses daqui</h3><div class="amb-deuses">${m.deuses.map(d => `<div class="${d.chefe ? 'chefe' : ''}"><b>${esc(d.n)}</b><span>${esc(d.epiteto)}</span><small>${esc(d.dominio)}</small></div>`).join('')}</div>` : ''}
        <div class="botoes"><button data-a="fechar_modal" data-foco>Seguir</button>${typeof ACOES !== 'undefined' && ACOES.mapa_reino ? `<button class="sec" data-a="mapa_reino" data-v="${esc(rid.slice(6))}">Conhecer o reino</button>` : ''}<button class="sec" data-a="amb_atlas" data-v="${esc(rid)}">Ver no Atlas</button></div></div>`;
    },
    /* depois do desenho: se há chegada pendente e a tela está livre, mostra */
    aposRender() {
      if (!temJogo() || UI.tela !== 'jogo' || !G.amb || !G.amb.chegada) return;
      if (G.cena || G.combate || (G.masmorra && !G.masmorra.pausa) || UI.modais.length || UI.vista() !== 'local') return;
      const rid = G.amb.chegada;
      G.amb.chegada = null;
      if (!AMB.existe(rid)) return;
      UI.modal({ t: 'Vocês cruzaram uma fronteira', k: 'largo amb-reino', html: CHEGADA.html(rid) });
    }
  };

  /* ======================================================================
     ATLAS: mundo, reino, região, comarca, lugar e estratos
     ====================================================================== */
  const ATLAS = {
    conhecido: id => !!(G.descobertos && G.descobertos[id]) || !!(LOCAIS[id] && LOCAIS[id].conhecido && !LOCAIS[id].oculta),
    estratos(lid) {
      const lug = `lug:${lid}`;
      const visitouLugar = !!(G.visitados && G.visitados[lid]) || AMB.visitado(lug) || G.local === lid;
      if (!visitouLugar) return `<p class="mini">Ainda não estiveram aqui.</p>`;
      const todos = [];
      /* visitado: aparece com o nome e abre os filhos; não visitado: só se o pai foi visto e nada o esconde, e sem descer mais */
      const desce = (x, n) => { for (const f of AMB.filhos(x)) { if (AMB.visitado(f)) { todos.push([f, n]); if (n < 4) desce(f, n + 1); } else if ((x === lug || AMB.visitado(x)) && !VISTA.escondido(f)) todos.push([f, n]); } };
      desce(lug, 0);
      const rot = { ceu: 'céu', alto: 'alto', interior: 'por dentro', subsolo: 'embaixo', abismo: 'o fundo' };
      return `<ul class="atlas-est">${todos.map(([x, n]) => { const v = AMB.visitado(x); const d = AMB.resolver(x); return `<li class="${v ? 'visto' : 'sabido'}" style="--n:${n}">${v ? '◆' : '◇'} ${esc(VISTA.nome(x))} <small>${esc(VISTA.nome(x) !== d.n ? '' : d.tipo === 'bairro' ? 'bairro' : rot[d.estrato] || '')}${v ? '' : `${VISTA.nome(x) !== d.n ? '' : ' · '}ainda não visto`}</small>${x === AMB.aqui() ? ' <em>vocês estão aqui</em>' : ''}</li>`; }).join('')}</ul>`;
    },
    lugar(lid) {
      const L = LOCAIS[lid];
      const aqui = G.local === lid;
      const visto = !!(G.visitados && G.visitados[lid]) || aqui;
      return `<details class="atlas-lug${aqui ? ' aqui' : ''}"${aqui ? ' open' : ''}><summary>${visto ? '◆' : '◇'} ${esc(L.n)} <small>${esc(L.capital ? 'capital' : L.tipo)}${aqui ? ' · vocês estão aqui' : ''}</small></summary>${ATLAS.estratos(lid)}</details>`;
    },
    html() {
      if (!temJogo()) return '';
      SAVE.sincronizar();
      const meu = AMB.caminho(`lug:${G.local}`);
      const abre = x => (meu.includes(x) || UI._atlasAberto === x ? ' open' : '');
      const reinos = AMB.filhos('mundo');
      let n = 0;
      const corpo = reinos.map(rid => {
        const r = AMB.resolver(rid);
        const regs = AMB.filhos(rid).map(gid => {
          const g = AMB.resolver(gid);
          const coms = AMB.filhos(gid).map(cid => {
            const lugs = (cid.startsWith('com:') ? AMB.filhos(cid) : [cid]).filter(x => x.startsWith('lug:')).map(x => x.slice(4)).filter(ATLAS.conhecido);
            if (!lugs.length) return '';
            n += lugs.length;
            if (!cid.startsWith('com:')) return lugs.map(ATLAS.lugar).join('');
            return `<details class="atlas-com"${abre(cid)}><summary>${esc(AMB.resolver(cid).n)} <small>${lugs.length} lugar(es)</small></summary>${lugs.map(ATLAS.lugar).join('')}</details>`;
          }).join('');
          return `<details class="atlas-reg"${abre(gid)}><summary>${esc(g.n)}</summary>${coms || '<p class="mini">Nenhum lugar conhecido ainda.</p>'}</details>`;
        }).join('');
        const m = r.macro || {};
        return `<details class="atlas-reino"${abre(rid)}><summary><b>${esc(r.n)}</b>${m.titulo ? ` <small>${esc(m.titulo)}</small>` : ''}</summary><p class="mini">${esc(r.txt.desc || '')}</p>${regs}</details>`;
      }).join('');
      return `<div class="atlas"><p class="mini">${esc(AMB.resolver('mundo').txt.desc)}</p><p class="mini">◆ visitado · ◇ sabido, ainda não visto · ${n} lugares conhecidos.</p>${corpo}</div>`;
    }
  };

  /* ======================================================================
     Estilo (o tom da tela de lugar, com as cores do jogo)
     ====================================================================== */
  const CSS = `
.amb-caminho{font-family:var(--f-sc);font-size:.85rem;color:var(--osso3);margin:.4em 0 .2em}
.amb-caminho .lnk{background:none;border:0;padding:0;color:var(--latao);font:inherit;cursor:pointer;text-decoration:underline dotted}
.amb-caminho i{font-style:normal;opacity:.6;margin:0 .25em}
.amb-sentidos{display:flex;flex-wrap:wrap;gap:.4em 1.2em;font-size:.88rem;color:var(--osso2);margin:.2em 0 .6em}
.amb-sentidos i{font-family:var(--f-sc);font-style:normal;color:var(--latao);margin-right:.25em}
.amb-gente{font-style:italic;color:var(--osso2);border-left:2px solid var(--linha);padding-left:.7em}
.amb-relato{background:#201a15;border:1px solid var(--linha);border-left:3px solid var(--latao);padding:.6em .9em;margin:.8em 0;border-radius:3px}
.amb-relato p{margin:.3em 0 0}
.acao.amb-ir{border-left:3px solid #4d5a4a}
.acao.amb-ir.amb-sobe{border-left-color:#8fa3b8}.acao.amb-ir.amb-desce{border-left-color:#7a5a3a}.acao.amb-ir.amb-entra{border-left-color:var(--latao)}.acao.amb-ir.amb-anda{border-left-color:#6b6f4a}.acao.amb-ir.amb-sai{border-left-color:var(--osso3)}
.acao.amb-pt.teste{border-left:3px solid var(--magia)}.acao.amb-pt.luta{border-left:3px solid var(--ferida)}
.amb-historia{margin:.8em 0;border:1px solid var(--linha);border-radius:3px;padding:.5em .8em;background:var(--painel)}
.amb-historia summary{cursor:pointer;font-family:var(--f-sc);color:var(--latao)}
.amb-historia i{font-family:var(--f-sc);font-style:normal;color:var(--osso3)}
.amb-tela.e-ceu .desc,.amb-tela.e-alto .desc{font-size:1.08rem}
.amb-tela.e-subsolo,.amb-tela.e-abismo{--amb-tinta:#0c0a09}
.amb-tela.e-abismo h3{color:#b88a5a}
.amb-chegada .amb-saud q{color:var(--latao)}
.amb-chegada .amb-leis{margin:.3em 0 .8em 1.1em}
.amb-deuses{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:.4em;margin-bottom:.8em}
.amb-deuses div{background:var(--painel);border:1px solid var(--linha);padding:.4em .6em;border-radius:3px;display:grid}
.amb-deuses div.chefe{border-color:var(--latao)}
.amb-deuses span{font-size:.85rem;color:var(--osso2)}.amb-deuses small{font-size:.75rem;color:var(--osso3)}
.atlas details{margin:.25em 0 .25em .6em}
.atlas summary{cursor:pointer}
.atlas-reino>summary{font-family:var(--f-titulo);font-size:1.3rem;color:var(--latao)}
.atlas-reg>summary{font-family:var(--f-sc);color:var(--osso)}
.atlas-com>summary{color:var(--osso2)}
.atlas small{color:var(--osso3);font-size:.78rem}
.atlas-lug.aqui>summary{color:var(--latao)}
.atlas-est{list-style:none;margin:.2em 0 .5em .8em;padding:0}
.atlas-est li{padding-left:calc(var(--n,0) * 1.1em);font-size:.9rem;color:var(--osso3)}
.atlas-est li.visto{color:var(--osso)}
.atlas-est em{color:var(--latao);font-style:normal;font-size:.8rem}
`;
  let estilo = false;
  function poeEstilo() {
    if (estilo || typeof document === 'undefined' || !document.createElement || !document.head) return;
    estilo = true;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  }

  /* ======================================================================
     Ligação (chamada pela raiz)
     ====================================================================== */
  let ligado = false;
  function ligar() {
    if (ligado) return;
    ligado = true;
    AMB.ouvir('reino', CHEGADA.aoTrocarReino);
    if (typeof ACOES !== 'undefined') Object.assign(ACOES, {
      amb_ir: v => PORTA.entrar(v),
      amb_ponto: v => PONTOS.executar(v),
      amb_atlas: v => { UI.modais = []; UI.aba = 'diario'; UI.abaDiario = 'atlas'; UI._atlasAberto = v; UI.render(); }
    });
    if (typeof INTERNOS !== 'undefined') Object.assign(INTERNOS, {
      /* efeitos de cena: entrar de vez (depois do teste ou da luz), marcar aberto, voltar à superfície */
      amb_ir: f => { setTimeout(() => { if (G && !G.cena && !G.combate) PORTA.entrarJa(f.id, { abrir: !!f.abrir, semEncontro: false }); else if (G) { if (f.abrir) SAVE.garantir().abertos[f.id] = 1; AMB.mover(f.id); } }, 0); return []; },
      amb_abrir: f => { SAVE.garantir().abertos[f.id] = 1; return []; },
      amb_voltar: () => { if (G) AMB.mover(`lug:${G.local}`); return []; }
    });
    /* save antigo e novo jogo: G.amb nasce derivado de G.local, e o mundo se renova (ermos) */
    if (typeof Salvar !== 'undefined' && typeof Salvar.abrir === 'function' && !Salvar.abrir._amb) {
      const abrir = Salvar.abrir;
      Salvar.abrir = function (s) { const ok = abrir.call(Salvar, s); if (ok) { try { SAVE.aoAbrir(); } catch (e) { /* nada */ } } return ok; };
      Salvar.abrir._amb = true;
    }
    if (typeof novoJogo === 'function' && !novoJogo._amb) {
      const novo = novoJogo;
      novoJogo = function () { const r = novo.apply(this, arguments); try { SAVE.aoAbrir(); } catch (e) { /* nada */ } return r; };
      novoJogo._amb = true;
    }
    if (typeof UI !== 'undefined' && Array.isArray(UI.posRender)) UI.posRender.push(() => { poeEstilo(); CHEGADA.aposRender(); });
  }

  return { ligar, estado: SAVE.estado, SAVE, FUNDO, SOM, PORTA, PONTOS, VISTA, TELA, CHEGADA, ATLAS, ACOES: ACOES_DO_PONTO, ui: { local: () => TELA.local(), superficie: () => TELA.superficie(), atlas: () => ATLAS.html() } };
})();
