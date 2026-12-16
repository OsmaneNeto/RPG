/* Crônicas de Vaelmor — NÚCLEO DE AMBIENTES (AMB): domínio e portas do mundo como árvore de ambientes.
   Contrato: docs/MUNDO.md (modelo, portas, esquema, estado) e docs/adr/0001 a 0006.

   O que é: todo lugar visitável é um Ambiente (Composite, ADR 0001), identificado por caminho (ADR 0004):
     mundo · reino:<id> · reg:<id> · com:<id> · lug:<id> · lug:<id>/b:<bairro> · lug:<id>/<estrato>[/<estrato>]
   O ambiente pronto sai do merge das fontes por prioridade (ADR 0003): a autoral (AMB.registrar, 100) por cima
   da gerada (10). Os estratos verticais são estratégias numa tabela de despacho (ADR 0002).

   Regras desta camada (tools/teste_arquitetura_mundo.js confere):
     - não conhece a UI, o estado global do jogo, o navegador nem os dados do mundo: tudo chega pelas portas
       (AMB.configurar), verificadas por forma (duck typing) na hora de ligar;
     - devolve especificações (texto, spec de fundo, contexto de música, pontos no DSL de cena), nunca HTML;
     - um id desconhecido nunca derruba nada: o resolvedor devolve o ancestral mais próximo que exista.

   API (detalhe de cada função no próprio código):
     ids:        AMB.ids.valido(id) · AMB.ids.ler(id) · AMB.ids.lugar(lugId) · AMB.pai(id) · AMB.caminho(id)
     registro:   AMB.registrar(id, def) · AMB.registrarMuitos(mapa|lista) · AMB.fonte(def) · AMB.estrato(nome, def)
                 AMB.regra(nome, fn) · AMB.configurar({ dados, estado, semente })
     consulta:   AMB.resolver(id) · AMB.existe(id) · AMB.filhos(id) · AMB.vizinhos(id) · AMB.navegacao(id)
                 AMB.reinoDe(id) · AMB.lugarDe(id) · AMB.estratos() · AMB.estratoDef(nome) · AMB.dados()
     validação:  AMB.validarDef(id, def) · AMB.validar() · AMB.cobertura() · AMB.erros
     estado:     AMB.aqui() · AMB.mover(id) · AMB.visitado(id) · AMB.ouvir(evento, fn) · AMB.contexto()
     manutenção: AMB.renovar() (o mundo mudou: ermos gerados, save carregado) · AMB.versao */
'use strict';

const AMB = (() => {
  /* ======================================================================
     Identidade por caminho (ADR 0004)
     ====================================================================== */
  const SEM_REINO = 'sem_reino';
  const NIVEIS = ['mundo', 'reino', 'reg', 'com', 'lug'];
  const CHAVE = /^[a-z0-9_]+$/;
  const SEGMENTO = /^(b:[a-z0-9_]+|[a-z][a-z0-9_]*)$/;

  /* lê um id e devolve as partes; null se o formato não vale (com memória: os mesmos ids voltam o tempo todo) */
  const memoLer = new Map();
  function ler(id) {
    if (typeof id !== 'string') return null;
    if (memoLer.has(id)) return memoLer.get(id);
    const p = ler0(id);
    if (memoLer.size > 8000) memoLer.clear();
    memoLer.set(id, p);
    return p;
  }
  function ler0(id) {
    if (typeof id !== 'string' || !id) return null;
    if (id === 'mundo') return { id, nivel: 'mundo', chave: null, segs: [], tipo: 'mundo', lugarId: null, bairro: null, estrato: 'superficie', base: null };
    const partes = id.split('/');
    const cab = partes[0];
    const i = cab.indexOf(':');
    if (i < 0) return null;
    const nivel = cab.slice(0, i), chave = cab.slice(i + 1);
    if (!NIVEIS.includes(nivel) || nivel === 'mundo' || !CHAVE.test(chave)) return null;
    const segs = partes.slice(1);
    if (segs.length && nivel !== 'lug') return null;
    if (segs.some(s => !SEGMENTO.test(s))) return null;
    /* um bairro só logo abaixo do lugar; estratos depois dele */
    let bairro = null, estrato = 'superficie';
    for (let k = 0; k < segs.length; k++) {
      const s = segs[k];
      if (s.startsWith('b:')) { if (k !== 0) return null; bairro = s.slice(2); }
      else estrato = s;
    }
    const ultimo = segs[segs.length - 1];
    const tipo = !segs.length ? nivel : ultimo.startsWith('b:') ? 'bairro' : 'estrato';
    const lugarId = nivel === 'lug' ? chave : null;
    const base = nivel !== 'lug' ? null : bairro ? `lug:${chave}/b:${bairro}` : `lug:${chave}`;
    return { id, nivel, chave, segs, tipo, lugarId, bairro, estrato, base };
  }
  const valido = id => !!ler(id);

  /* ======================================================================
     Portas (DIP): o núcleo só fala com elas
     ====================================================================== */
  const PORTA_DADOS = ['lugar', 'lugares', 'regiao', 'regioes', 'comarca', 'comarcas', 'comarcaDe', 'reinoDeRegiao', 'reino', 'reinos', 'cultura'];
  const PORTA_ESTADO = ['obter', 'dia'];
  const PORTA_FONTE = ['de'];
  const PORTA_ESTRATO = ['cabe', 'gerar'];
  const faltando = (obj, metodos) => metodos.filter(m => !obj || typeof obj[m] !== 'function');
  /* porta de dados vazia: o núcleo funciona (devolve só 'mundo') antes de ser ligado */
  const DADOS_VAZIO = { lugar: () => null, lugares: () => [], regiao: () => null, regioes: () => [], comarca: () => null, comarcas: () => [], comarcaDe: () => null, reinoDeRegiao: () => null, reino: () => null, reinos: () => [], cultura: () => null };
  const ESTADO_VAZIO = { obter: () => null, dia: () => 0 };

  let dados = DADOS_VAZIO, estado = ESTADO_VAZIO, sementePartida = () => 0;
  let versao = 1;
  const erros = [];
  const fontes = [];
  const estratos = new Map();
  const regras = new Map();
  const ouvintes = new Map();
  const autoral = new Map();

  const mudou = () => { versao++; cache.limpar(); memoFilhos.limpar(); indice = null; };

  /* ======================================================================
     Cache LRU com versão (ADR 0005): gerado sob demanda, nunca no save
     ====================================================================== */
  function lru(limite) {
    const m = new Map();
    return {
      ler(k) { const e = m.get(k); if (!e) return undefined; if (e.v !== versao) { m.delete(k); return undefined; } m.delete(k); m.set(k, e); return e.x; },
      por(k, x) { if (m.has(k)) m.delete(k); m.set(k, { v: versao, x }); while (m.size > limite) m.delete(m.keys().next().value); return x; },
      limpar() { m.clear(); },
      get tamanho() { return m.size; }
    };
  }
  const cache = lru(400);
  const memoFilhos = lru(600);

  /* ======================================================================
     Aleatório com semente (o mesmo id e a mesma partida dão o mesmo ambiente)
     ====================================================================== */
  const hash = s => { let h = 2166136261; s = String(s); for (let k = 0; k < s.length; k++) { h ^= s.charCodeAt(k); h = Math.imul(h, 16777619); } return h >>> 0; };
  const gerador = a => { a >>>= 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const semPartida = () => { try { return Number(sementePartida()) || 0; } catch (e) { return 0; } };

  /* ======================================================================
     Árvore: pai, reino, lugar
     ====================================================================== */
  /* a comarca de um lugar: a do próprio dado (ermos) ou a de centro mais perto (comarcaDe) */
  function comarcaDoLugar(lugarId, L) {
    L = L || dados.lugar(lugarId);
    if (!L) return null;
    if (L.comarca && dados.comarca(L.comarca)) return L.comarca;
    try { return dados.comarcaDe(L.x, L.y, L.reg) || null; } catch (e) { return null; }
  }
  const reinoDeReg = reg => { try { return dados.reinoDeRegiao(reg) || SEM_REINO; } catch (e) { return SEM_REINO; } };

  /* pai por tipo de nó (tabela de despacho; só o lugar consulta os dados) */
  const PAI = {
    mundo: () => null,
    reino: () => 'mundo',
    reg: p => `reino:${reinoDeReg(p.chave)}`,
    com: p => { const c = dados.comarca(p.chave); return c && c.reg ? `reg:${c.reg}` : 'mundo'; },
    lug: p => { const L = dados.lugar(p.chave); if (!L) return 'mundo'; const c = comarcaDoLugar(p.chave, L); return c ? `com:${c}` : `reg:${L.reg}`; },
    composto: p => p.id.slice(0, p.id.lastIndexOf('/'))
  };
  function pai(id) {
    const p = ler(id);
    if (!p) return null;
    return (p.segs.length ? PAI.composto : PAI[p.nivel])(p);
  }
  /* do mundo até o nó: ['mundo', 'reino:ferro', 'reg:durnhal', 'com:...', 'lug:...', ...] */
  function caminho(id) {
    const out = [];
    for (let x = valido(id) ? id : null, n = 0; x && n < 16; x = pai(x), n++) out.unshift(x);
    return out;
  }
  function reinoDe(id) {
    const p = ler(id);
    if (!p) return null;
    if (p.nivel === 'mundo') return null;
    if (p.nivel === 'reino') return id;
    if (p.nivel === 'reg') return `reino:${reinoDeReg(p.chave)}`;
    if (p.nivel === 'com') { const c = dados.comarca(p.chave); return c ? `reino:${reinoDeReg(c.reg)}` : null; }
    const L = dados.lugar(p.chave);
    return L ? `reino:${reinoDeReg(L.reg)}` : null;
  }
  const lugarDe = id => { const p = ler(id); return p ? p.lugarId : null; };
  /* a flag que mostra um ambiente (ADR 0010): a do acesso.revela, ou, num estrato oculto por natureza
     (o abismo), a flag de descoberta do motor, amb_rev_<lugar>_<estrato>; null quando ele não se esconde */
  function revelaDe(id) {
    const p = ler(id);
    if (!p || p.tipo !== 'estrato') { const a = p ? resolver(id) : null; return a && a.acesso && a.acesso.revela ? a.acesso.revela : null; }
    const a = resolver(id);
    if (a.acesso && a.acesso.revela) return a.acesso.revela;
    const d = estratos.get(p.estrato);
    return d && d.oculto ? `amb_rev_${p.lugarId}_${p.estrato}` : null;
  }

  /* ======================================================================
     Registro: conteúdo autoral, fontes, estratos, regras
     ====================================================================== */
  /* Esquema de um ambiente (docs/MUNDO.md §4). Cada campo: verificador estrutural -> mensagem de erro ou ''. */
  const texto = v => typeof v === 'string' && v.trim().length > 0;
  const listaDeTextos = v => Array.isArray(v) && v.length > 0 && v.every(texto);
  const DESTINOS_PONTO = ['ir', 'cena', 'loja', 'luta', 'teste', 'acao', 'dialogo', 'descanso', 'txt'];
  const CAMPOS_PONTO = ['id', 't', 'desc', 'se', 'mostrar', 'uma', 'fx', 'ok', 'falha', 'k', ...DESTINOS_PONTO];
  function erroTeste(te) {
    if (!te || typeof te !== 'object') return 'teste deve ser objeto';
    const qual = ['per', 'atr', 'sv'].filter(k => te[k]);
    if (qual.length !== 1) return 'teste precisa de exatamente um entre per, atr e sv';
    if (typeof te.cd !== 'number' || te.cd < 5 || te.cd > 30) return 'cd do teste deve ser número entre 5 e 30';
    return '';
  }
  const erroGrupo = g => (!Array.isArray(g) || !g.length || !g.every(e => Array.isArray(e) && texto(e[0]) && typeof e[1] === 'number' && e[1] > 0) ? 'g/inim deve ser lista de [monstro, quantidade]' : '');
  const erroDesfecho = (o, nome) => (o === undefined ? '' : !o || typeof o !== 'object' || !texto(o.txt) ? `${nome} deve ser { txt, fx? } com texto` : '');
  function errosPonto(p, i) {
    const o = `pontos[${i}]`;
    if (!p || typeof p !== 'object') return [`${o}: ponto deve ser objeto`];
    const es = [];
    for (const k of Object.keys(p)) if (!CAMPOS_PONTO.includes(k)) es.push(`${o}: campo desconhecido "${k}"`);
    if (!texto(p.t)) es.push(`${o}: ponto sem t`);
    if (p.id !== undefined && !CHAVE.test(String(p.id))) es.push(`${o}: id do ponto deve ser [a-z0-9_]`);
    const acoes = DESTINOS_PONTO.filter(k => p[k] !== undefined && k !== 'txt');
    if (acoes.length > 1) es.push(`${o}: um destino por ponto (achei ${acoes.join(', ')})`);
    if (!acoes.length && !texto(p.txt)) es.push(`${o}: o ponto precisa de um destino (${DESTINOS_PONTO.join(', ')})`);
    if (p.ir !== undefined && !valido(p.ir)) es.push(`${o}: ir "${p.ir}" não é id de ambiente`);
    if (p.teste !== undefined) {
      const e = erroTeste(p.teste); if (e) es.push(`${o}: ${e}`);
      if (p.ok === undefined || p.falha === undefined) es.push(`${o}: teste precisa de ok e falha`);
    }
    if (p.luta !== undefined) { if (!p.luta || typeof p.luta !== 'object') es.push(`${o}: luta deve ser objeto`); else { const e = erroGrupo(p.luta.inim); if (e) es.push(`${o}: luta: ${e}`); } }
    for (const k of ['ok', 'falha']) { const e = erroDesfecho(p[k], k); if (e) es.push(`${o}: ${e}`); }
    if (p.fx !== undefined && !Array.isArray(p.fx)) es.push(`${o}: fx deve ser lista`);
    if (p.se !== undefined && (typeof p.se !== 'object' || p.se === null)) es.push(`${o}: se deve ser objeto ou lista`);
    if (p.descanso !== undefined && !['curto', 'longo'].includes(p.descanso)) es.push(`${o}: descanso deve ser curto ou longo`);
    for (const k of ['cena', 'loja', 'acao', 'dialogo', 'desc', 'mostrar']) if (p[k] !== undefined && !texto(p[k])) es.push(`${o}: ${k} deve ser texto`);
    return es;
  }
  const ESQUEMA = {
    n: v => (texto(v) ? '' : 'n deve ser texto não vazio'),
    chamada: v => (texto(v) ? '' : 'chamada deve ser texto não vazio'),
    estrato: v => (texto(v) && CHAVE.test(v) ? '' : 'estrato deve ser nome [a-z0-9_]'),
    variante: v => (texto(v) ? '' : 'variante deve ser texto'),
    txt: v => {
      if (!v || typeof v !== 'object' || Array.isArray(v)) return 'txt deve ser objeto';
      const es = [];
      for (const k of Object.keys(v)) if (!['desc', 'clima', 'sentidos', 'gente'].includes(k)) es.push(`txt.${k} é campo desconhecido`);
      if (v.desc !== undefined && !texto(v.desc)) es.push('txt.desc vazio');
      if (v.clima !== undefined && !listaDeTextos(v.clima)) es.push('txt.clima deve ser lista de textos');
      if (v.gente !== undefined && !texto(v.gente)) es.push('txt.gente vazio');
      if (v.sentidos !== undefined) {
        if (!v.sentidos || typeof v.sentidos !== 'object') es.push('txt.sentidos deve ser objeto');
        else for (const [k, s] of Object.entries(v.sentidos)) if (!texto(s)) es.push(`txt.sentidos.${k} vazio`);
      }
      return es.join('; ');
    },
    historia: v => {
      if (!v || typeof v !== 'object') return 'historia deve ser objeto';
      const es = ['fundacao', 'ferida', 'agora', 'segredo'].filter(k => !texto(v[k])).map(k => `historia.${k} vazio`);
      if (!Array.isArray(v.quem) || !v.quem.length) es.push('historia.quem deve ser lista não vazia');
      else v.quem.forEach((q, i) => { for (const k of ['n', 'papel', 'quer', 'teme']) if (!q || !texto(q[k])) es.push(`historia.quem[${i}].${k} vazio`); });
      return es.join('; ');
    },
    acesso: v => {
      if (!v || typeof v !== 'object') return 'acesso deve ser objeto';
      const es = [];
      for (const k of Object.keys(v)) if (!['se', 'teste', 'chave', 'fechado', 'revela', 'luz'].includes(k)) es.push(`acesso.${k} é campo desconhecido`);
      if (v.teste !== undefined) { const e = erroTeste(v.teste); if (e) es.push('acesso.' + e); }
      for (const k of ['chave', 'fechado', 'revela']) if (v[k] !== undefined && !texto(v[k])) es.push(`acesso.${k} deve ser texto`);
      if (v.se !== undefined && (typeof v.se !== 'object' || v.se === null)) es.push('acesso.se deve ser objeto ou lista');
      if ((v.teste || v.chave || v.se) && !texto(v.fechado)) es.push('acesso com condição precisa de fechado (o texto de quando não dá para entrar)');
      return es.join('; ');
    },
    pontos: v => (!Array.isArray(v) ? 'pontos deve ser lista' : v.flatMap(errosPonto).join('; ')),
    encontros: v => (!Array.isArray(v) ? 'encontros deve ser lista' : v.map((e, i) => (!e || typeof e !== 'object' ? `encontros[${i}] deve ser objeto` : typeof e.p !== 'number' || e.p <= 0 ? `encontros[${i}].p deve ser número > 0` : erroGrupo(e.g) ? `encontros[${i}]: ${erroGrupo(e.g)}` : '')).filter(Boolean).join('; ')),
    sociedade: v => (texto(v) && CHAVE.test(v) ? '' : 'sociedade deve ser id [a-z0-9_]'),
    musica: v => (texto(v) && CHAVE.test(v) ? '' : 'musica deve ser nome de contexto [a-z0-9_]'),
    luz: v => (['trevas', 'penumbra', 'dia'].includes(v) ? '' : 'luz deve ser trevas, penumbra ou dia'),
    perigo: v => (Number.isInteger(v) && v >= 0 && v <= 3 ? '' : 'perigo deve ser inteiro de 0 a 3'),
    substitui: v => (Array.isArray(v) && v.every(k => k in ESQUEMA && k !== 'substitui') ? '' : 'substitui deve listar campos do esquema'),
    fundo: v => (v && typeof v === 'object' && !Array.isArray(v) ? '' : 'fundo deve ser objeto (spec de FUNDOS)'),
    filhos: v => (Array.isArray(v) && v.every(valido) ? '' : 'filhos deve ser lista de ids de ambiente'),
    tags: v => (Array.isArray(v) && v.every(texto) ? '' : 'tags deve ser lista de textos'),
    v: v => (Number.isInteger(v) && v >= 0 ? '' : 'v deve ser inteiro'),
    origem: v => (texto(v) ? '' : 'origem deve ser texto')
  };
  /* listas que o merge concatena (sem repetir id) em vez de trocar */
  const LISTAS = ['pontos', 'encontros', 'filhos'];
  /* objetos que o merge junta um nível abaixo (o txt escrito pode trazer só a desc) */
  const OBJETOS = ['txt', 'fundo'];

  /* erros estruturais de uma definição (não precisa do mundo ligado) */
  function validarDef(id, def) {
    const es = [];
    const p = ler(id);
    if (!p) es.push(`id "${id}" fora do formato (mundo, reino:x, reg:x, com:x, lug:x, lug:x/b:y, lug:x/<estrato>...)`);
    if (!def || typeof def !== 'object' || Array.isArray(def)) { es.push('a definição deve ser objeto'); return es; }
    for (const [k, v] of Object.entries(def)) {
      if (!ESQUEMA[k]) { es.push(`campo desconhecido "${k}"`); continue; }
      const e = ESQUEMA[k](v);
      if (e) es.push(e);
    }
    if (p && def.estrato !== undefined && p.tipo === 'estrato' && def.estrato !== p.estrato) es.push(`estrato "${def.estrato}" não bate com o id (${p.estrato})`);
    if (estratos.size && p && p.tipo === 'estrato') for (const s of p.segs) if (!s.startsWith('b:') && !estratos.has(s)) es.push(`estrato "${s}" não existe`);
    if (!Object.keys(def).length) es.push('definição vazia');
    return es;
  }

  /* conteúdo autoral: AMB.registrar('lug:vau_lapides/subsolo', { n, txt, pontos, ... }) -> true | false */
  function registrar(id, def) {
    const es = validarDef(id, def);
    if (es.length) { erros.push(...es.map(e => `${id}: ${e}`)); return false; }
    if (autoral.has(id)) erros.push(`${id}: registrado de novo (a última definição vale)`);
    autoral.set(id, def);
    mudou();
    return true;
  }
  /* AMB.registrarMuitos({ id: def, ... }) ou ([[id, def], ...]) -> quantos entraram */
  function registrarMuitos(m) {
    const pares = Array.isArray(m) ? m : m && typeof m === 'object' ? Object.entries(m) : [];
    let n = 0;
    for (const par of pares) if (Array.isArray(par) && registrar(par[0], par[1])) n++;
    return n;
  }

  /* a fonte autoral mora aqui, porque o conteúdo carrega antes da composição */
  const FONTE_AUTORAL = {
    nome: 'autoral', prioridade: 100,
    de: id => autoral.get(id) || null,
    filhos: id => { if (!indice) indexar(); return indice.autoral.get(id) || null; }
  };

  /* AMB.fonte({ nome, prioridade, de(id, base), filhos?(id, base) }) */
  function fonte(def) {
    const f = faltando(def, PORTA_FONTE);
    if (f.length || !texto(def.nome) || typeof def.prioridade !== 'number') throw new TypeError(`AMB.fonte: porta de fonte incompleta (${[...f, !texto(def && def.nome) ? 'nome' : '', typeof (def && def.prioridade) !== 'number' ? 'prioridade' : ''].filter(Boolean).join(', ')})`);
    const i = fontes.findIndex(x => x.nome === def.nome);
    if (i >= 0) fontes.splice(i, 1);
    fontes.push(def);
    fontes.sort((a, b) => a.prioridade - b.prioridade);
    mudou();
    return def;
  }
  fontes.push(FONTE_AUTORAL);

  /* AMB.estrato(nome, { n, ordem, eixo: 'v'|'h', dentro?, verbo, cabe(lugar, info), gerar(lugar, info, rng), v? }) */
  function estrato(nome, def) {
    const f = faltando(def, PORTA_ESTRATO);
    const es = [...f];
    if (!texto(nome) || !CHAVE.test(nome)) es.push('nome');
    if (def && typeof def.ordem !== 'number') es.push('ordem');
    if (def && !texto(def.n)) es.push('n');
    if (def && !texto(def.verbo)) es.push('verbo');
    if (def && def.eixo !== undefined && !['v', 'h'].includes(def.eixo)) es.push('eixo');
    if (def && def.oculto !== undefined && typeof def.oculto !== 'boolean') es.push('oculto');
    if (es.length) throw new TypeError(`AMB.estrato(${nome}): estratégia incompleta (${es.join(', ')})`);
    estratos.set(nome, Object.assign({ eixo: 'v', dentro: null }, def, { nome }));
    mudou();
    return estratos.get(nome);
  }

  /* AMB.regra(nome, fn(id, def, ctx) -> [erros]): políticas de validação registradas de fora (OCP) */
  function regra(nome, fn) {
    if (!texto(nome) || typeof fn !== 'function') throw new TypeError('AMB.regra(nome, fn)');
    regras.set(nome, fn);
    return nome;
  }

  /* liga as portas; recusa (TypeError) a porta incompleta e não troca nada */
  function configurar(opc = {}) {
    if (opc.dados !== undefined) { const f = faltando(opc.dados, PORTA_DADOS); if (f.length) throw new TypeError(`AMB.configurar: porta de dados incompleta (faltam ${f.join(', ')})`); }
    if (opc.estado !== undefined) { const f = faltando(opc.estado, PORTA_ESTADO); if (f.length) throw new TypeError(`AMB.configurar: porta de estado incompleta (faltam ${f.join(', ')})`); }
    if (opc.semente !== undefined && typeof opc.semente !== 'function') throw new TypeError('AMB.configurar: semente deve ser função');
    if (opc.dados) dados = opc.dados;
    if (opc.estado) estado = opc.estado;
    if (opc.semente) sementePartida = opc.semente;
    mudou();
  }

  /* ======================================================================
     Índice (lugares por comarca/região, autorais por pai): montado sob demanda
     ====================================================================== */
  let indice = null;
  function indexar() {
    const porPai = new Map();
    const poe = (m, k, v) => { const a = m.get(k); if (a) a.push(v); else m.set(k, [v]); };
    let lugs = [];
    try { lugs = dados.lugares() || []; } catch (e) { lugs = []; }
    for (const l of lugs) { const p = PAI.lug({ chave: l }); poe(porPai, p, `lug:${l}`); }
    const aut = new Map();
    for (const id of autoral.keys()) { const p = pai(id); if (p) poe(aut, p, id); }
    indice = { porPai, autoral: aut, nLugares: lugs.length };
  }
  const idx = () => {
    if (!indice) indexar();
    else { let n = 0; try { n = dados.lugares().length; } catch (e) { n = 0; } if (n !== indice.nLugares) indexar(); }
    return indice;
  };

  /* ======================================================================
     Contexto de um nó (o "base" que as fontes e os estratos recebem)
     ====================================================================== */
  function contexto(id) {
    const p = ler(id);
    const b = { id, tipo: p.tipo, nivel: p.nivel, estrato: p.estrato, estratoDef: null, bairro: p.bairro, eixoBase: p.base, lugarId: p.lugarId, lugar: null, reg: null, regiao: null, comarcaId: null, comarca: null, reinoId: null, reino: null, cultura: null, dados };
    if (p.nivel === 'lug') {
      b.lugar = dados.lugar(p.chave);
      if (b.lugar) { b.reg = b.lugar.reg; b.comarcaId = comarcaDoLugar(p.chave, b.lugar); }
    } else if (p.nivel === 'com') { b.comarcaId = p.chave; const c = dados.comarca(p.chave); b.reg = c ? c.reg : null; }
    else if (p.nivel === 'reg') b.reg = p.chave;
    else if (p.nivel === 'reino') b.reinoId = p.chave;
    if (b.reg) { b.regiao = dados.regiao(b.reg); b.cultura = dados.cultura(b.reg); b.reinoId = reinoDeReg(b.reg); }
    if (b.comarcaId) b.comarca = dados.comarca(b.comarcaId);
    if (b.reinoId && b.reinoId !== SEM_REINO) b.reino = dados.reino(b.reinoId);
    if (p.tipo === 'estrato') b.estratoDef = estratos.get(p.estrato) || null;
    b.semente = hash(`${id}#${semPartida()}${b.estratoDef && b.estratoDef.v ? '#v' + b.estratoDef.v : ''}`);
    /* o que o autoral declarou para este nó (só leitura): a fonte gerada segue a variante declarada */
    b.autoral = autoral.get(id) || null;
    return b;
  }
  const rngDe = base => gerador(base.semente);

  /* ======================================================================
     Filhos (tabela por tipo de nó) e existência
     ====================================================================== */
  /* estratos que podem nascer debaixo de um nó: os de "dentro" igual ao estrato atual (ou nenhum, na superfície) */
  function estratosFilhos(id, p) {
    const atual = p.tipo === 'estrato' ? p.estrato : null;
    const L = dados.lugar(p.lugarId);
    if (!L) return [];
    const out = [];
    let base0 = null;
    for (const [nome, d] of estratos) {
      if (nome === 'superficie' || (d.dentro || null) !== atual) continue;
      const fid = `${id}/${nome}`;
      let cabe = false;
      /* o contexto do filho é o do pai com outro id e outro estrato (cabe não usa a semente) */
      base0 = base0 || contexto(id);
      try { cabe = !!d.cabe(L, Object.assign({}, base0, { id: fid, tipo: 'estrato', estrato: nome, estratoDef: d })); } catch (e) { cabe = false; }
      if (cabe) out.push(fid);
    }
    return out;
  }
  const FILHOS = {
    mundo: () => {
      const rs = (dados.reinos() || []).map(r => `reino:${r}`);
      const regs = dados.regioes() || [];
      if (regs.some(r => reinoDeReg(r) === SEM_REINO)) rs.push(`reino:${SEM_REINO}`);
      return rs;
    },
    reino: p => (dados.regioes() || []).filter(r => reinoDeReg(r) === p.chave).map(r => `reg:${r}`),
    reg: p => [...(dados.comarcas() || []).filter(c => { const m = dados.comarca(c); return m && m.reg === p.chave; }).map(c => `com:${c}`), ...(idx().porPai.get(p.id) || [])],
    com: p => (idx().porPai.get(p.id) || []).slice(),
    lug: (p, id) => estratosFilhos(id, p),
    bairro: (p, id) => estratosFilhos(id, p),
    estrato: (p, id) => estratosFilhos(id, p)
  };
  /* só os filhos estruturais e os das fontes; sem conferir a existência do próprio nó */
  function filhosDe(id) {
    const m = memoFilhos.ler(id);
    if (m) return m;
    const p = ler(id);
    if (!p) return [];
    const vistos = new Set();
    const out = [];
    const poe = x => { if (valido(x) && !vistos.has(x) && x !== id && pai(x) === id) { vistos.add(x); out.push(x); } };
    try { FILHOS[p.tipo](p, id).forEach(poe); } catch (e) { erros.push(`filhos(${id}): ${e.message}`); }
    let base = null;
    for (const f of fontes) {
      if (typeof f.filhos !== 'function') continue;
      try { base = base || contexto(id); (f.filhos(id, base) || []).forEach(poe); } catch (e) { erros.push(`fonte ${f.nome}.filhos(${id}): ${e.message}`); }
    }
    return memoFilhos.por(id, out);
  }
  /* o nó existe? as raízes pelos dados; o resto, se o pai existe e o lista como filho */
  const EXISTE = {
    mundo: () => true,
    reino: p => (p.chave === SEM_REINO ? (dados.regioes() || []).some(r => reinoDeReg(r) === SEM_REINO) : !!dados.reino(p.chave)),
    reg: p => !!dados.regiao(p.chave),
    com: p => !!dados.comarca(p.chave),
    lug: p => !!dados.lugar(p.chave)
  };
  function existe(id) {
    const p = ler(id);
    if (!p) return false;
    if (!p.segs.length) { try { return EXISTE[p.nivel](p); } catch (e) { return false; } }
    const pp = pai(id);
    return existe(pp) && filhosDe(pp).includes(id);
  }
  const filhos = id => (existe(id) ? filhosDe(id).slice() : []);

  /* ======================================================================
     Resolver: merge das fontes por prioridade, com cache e queda graciosa
     ====================================================================== */
  const chavePonto = (x, i) => (x && x.id !== undefined ? 'id:' + x.id : typeof x === 'string' ? 's:' + x : x && x.t ? 't:' + x.t : 'i:' + i);
  function juntar(alvo, parcial) {
    if (!parcial || typeof parcial !== 'object') return alvo;
    for (const k of Array.isArray(parcial.substitui) ? parcial.substitui : []) delete alvo[k];
    for (const [k, v] of Object.entries(parcial)) {
      if (k === 'substitui' || v === undefined) continue;
      if (LISTAS.includes(k) && Array.isArray(v)) {
        const atual = Array.isArray(alvo[k]) ? alvo[k] : [];
        const ks = new Set(atual.map(chavePonto));
        const novos = v.filter((x, i) => { const c = chavePonto(x, i); if (ks.has(c)) return false; ks.add(c); return true; });
        /* o que vem da fonte mais forte vai na frente, e um ponto de mesmo id troca o mais fraco */
        const fortes = new Set(v.filter(x => x && x.id !== undefined).map(x => x.id));
        const trocados = v.filter(x => x && x.id !== undefined && atual.some(y => y && y.id === x.id));
        alvo[k] = [...novos, ...trocados, ...atual.filter(x => !(x && x.id !== undefined && fortes.has(x.id)))];
      } else if (OBJETOS.includes(k) && v && typeof v === 'object' && !Array.isArray(v) && alvo[k] && typeof alvo[k] === 'object') {
        alvo[k] = Object.assign({}, alvo[k], v);
      } else alvo[k] = v;
    }
    return alvo;
  }
  /* o ancestral mais próximo que existe (para id desconhecido, de save antigo ou de conteúdo apagado) */
  function ancestralQueExiste(id) {
    let x = id;
    if (!valido(x)) {
      /* id quebrado: aproveita o que der do começo (lug:abc/xx -> lug:abc) */
      const m = /^(reino|reg|com|lug):([a-z0-9_]+)/.exec(String(id || ''));
      x = m ? `${m[1]}:${m[2]}` : 'mundo';
    }
    for (let n = 0; x && n < 16; n++) { if (existe(x)) return x; x = pai(x) || (x === 'mundo' ? null : 'mundo'); }
    return 'mundo';
  }
  function montar(id) {
    const p = ler(id);
    const base = contexto(id);
    const amb = {};
    const usadas = [];
    for (const f of fontes) {
      let parcial = null;
      try { parcial = f.de(id, base); } catch (e) { erros.push(`fonte ${f.nome}.de(${id}): ${e.message}`); }
      if (parcial && typeof parcial === 'object') { juntar(amb, parcial); usadas.push(f.nome); }
    }
    amb.id = id;
    amb.tipo = p.tipo;
    amb.nivel = p.nivel;
    amb.estrato = p.estrato;
    amb.bairro = p.bairro;
    amb.lugar = p.lugarId;
    amb.pai = pai(id);
    amb.reino = reinoDe(id);
    amb.filhos = [...new Set([...filhosDe(id), ...(Array.isArray(amb.filhos) ? amb.filhos.filter(f => pai(f) === id) : [])])];
    amb.fontes = usadas;
    amb.autoral = autoral.has(id);
    if (!amb.n) amb.n = p.chave || 'Vaelmor';
    if (!amb.txt) amb.txt = {};
    if (!Array.isArray(amb.pontos)) amb.pontos = [];
    if (!Array.isArray(amb.encontros)) amb.encontros = [];
    if (amb.perigo === undefined) amb.perigo = 0;
    return amb;
  }
  function resolver(id) {
    const k = `${id}#${semPartida()}`;
    const c = cache.ler(k);
    if (c) return c;
    if (!existe(id)) {
      /* queda graciosa: não guarda no cache (o mundo pode crescer: os ermos nascem depois do primeiro render) */
      const alvo = ancestralQueExiste(id);
      const amb = alvo === id ? montar(id) : Object.assign({}, resolver(alvo), { queda: String(id) });
      return amb;
    }
    return cache.por(k, montar(id));
  }

  /* ======================================================================
     Eixo vertical e navegação
     ====================================================================== */
  const ordemDe = id => { const p = ler(id); if (!p) return 0; if (p.tipo !== 'estrato') return 0; const d = estratos.get(p.estrato); return d ? d.ordem : 0; };
  const vertical = id => { const p = ler(id); if (!p || !p.base) return false; if (p.tipo !== 'estrato') return true; const d = estratos.get(p.estrato); return !!d && d.eixo !== 'h'; };
  /* a coluna de um lugar ou bairro: a superfície e os estratos verticais, aninhados ou não, do mais alto ao mais baixo */
  function eixo(id) {
    const p = ler(id);
    if (!p || !p.base) return [];
    const col = [p.base];
    const fila = [p.base];
    while (fila.length) {
      const x = fila.shift();
      for (const f of filhosDe(x)) { const q = ler(f); if (q && q.tipo === 'estrato' && vertical(f) && !col.includes(f)) { col.push(f); fila.push(f); } }
    }
    return col.sort((a, b) => ordemDe(b) - ordemDe(a));
  }
  function vizinhos(id) {
    if (!vertical(id) || !existe(id)) return { acima: null, abaixo: null, eixo: existe(id) ? [id] : [] };
    const col = eixo(id);
    const o = ordemDe(id);
    const acima = col.filter(x => ordemDe(x) > o).sort((a, b) => ordemDe(a) - ordemDe(b))[0] || null;
    const abaixo = col.filter(x => ordemDe(x) < o).sort((a, b) => ordemDe(b) - ordemDe(a))[0] || null;
    return { acima, abaixo, eixo: col };
  }
  /* o que dá para fazer a partir de um ambiente, sem HTML: [{ id, rel, sentido, verbo, n, chamada }] */
  function navegacao(id) {
    if (!existe(id)) return [];
    const p = ler(id);
    const out = [];
    const ja = new Set([id]);
    const poe = (alvo, rel, sentido, verbo, comChamada) => {
      if (!alvo || ja.has(alvo)) return;
      ja.add(alvo);
      const a = resolver(alvo);
      out.push({ id: alvo, rel, sentido, verbo, n: a.n, chamada: comChamada && a.chamada ? a.chamada : null, tipo: a.tipo, estrato: a.estrato });
    };
    const natural = alvo => { const d = estratos.get(ler(alvo).estrato); return d ? (d.ordem > 0 ? 'subir' : d.ordem < 0 ? 'descer' : 'entrar') : 'entrar'; };
    const viz = vizinhos(id);
    for (const [alvo, sentido] of [[viz.acima, 'subir'], [viz.abaixo, 'descer']]) {
      if (!alvo) continue;
      const q = ler(alvo);
      if (q.tipo !== 'estrato') poe(alvo, sentido === 'subir' ? 'acima' : 'abaixo', sentido, sentido === 'subir' ? 'Subir de volta para' : 'Descer de volta para', false);
      else if (natural(alvo) === sentido) poe(alvo, sentido === 'subir' ? 'acima' : 'abaixo', sentido, estratos.get(q.estrato).verbo, true);
      else poe(alvo, sentido === 'subir' ? 'acima' : 'abaixo', sentido, sentido === 'subir' ? 'Subir para' : 'Descer para', false);
    }
    /* filhos fora do eixo (interior, bairros) e estratos que só nascem aqui */
    for (const f of filhosDe(id)) {
      const q = ler(f);
      if (q.tipo === 'bairro') poe(f, 'bairro', 'andar', 'Andar até', true);
      else if (q.tipo === 'estrato') { const d = estratos.get(q.estrato); if (d) poe(f, 'filho', natural(f), d.verbo, true); }
    }
    /* bairros vizinhos (do mesmo lugar) */
    if (p.tipo === 'bairro') for (const f of filhosDe(pai(id))) if (ler(f).tipo === 'bairro') poe(f, 'lado', 'andar', 'Andar até', true);
    /* o pai, quando ainda não apareceu: sair do interior, voltar do bairro ao centro, baixar os olhos do céu */
    const pp = pai(id);
    if (pp && p.lugarId && ler(pp).lugarId === p.lugarId) {
      const d = ordemDe(pp) - ordemDe(id);
      if (p.tipo === 'bairro') poe(pp, 'pai', 'andar', 'Voltar ao centro de', false);
      else if (!vertical(id)) poe(pp, 'pai', 'sair', 'Sair para', false);
      else poe(pp, 'pai', d > 0 ? 'subir' : d < 0 ? 'descer' : 'sair', d > 0 ? 'Subir de volta para' : d < 0 ? 'Descer de volta para' : 'Voltar para', false);
    }
    return out;
  }

  /* ======================================================================
     Validação e cobertura
     ====================================================================== */
  function validar() {
    const es = [], avs = [];
    for (const e of erros) es.push(`registro: ${e}`);
    /* a ordem vertical não pode repetir no mesmo eixo (ADR 0002) */
    const porOrdem = new Map();
    for (const [nome, d] of estratos) {
      if (d.eixo === 'h') continue;
      const k = String(d.ordem);
      if (porOrdem.has(k)) es.push(`estratos ${porOrdem.get(k)} e ${nome}: ordem ${d.ordem} repetida no mesmo eixo`);
      else porOrdem.set(k, nome);
      if (d.dentro && !estratos.has(d.dentro)) es.push(`estrato ${nome}: dentro de "${d.dentro}", que não existe`);
    }
    for (const [id, def] of autoral) {
      const p = ler(id);
      for (const e of validarDef(id, def)) es.push(`${id}: ${e}`);
      const pp = pai(id);
      if (p.lugarId && !dados.lugar(p.lugarId)) es.push(`${id}: lugar "${p.lugarId}" não existe`);
      else if (pp && !existe(pp)) es.push(`${id}: pai inexistente (${pp})`);
      else if (!existe(id)) es.push(`${id}: o pai não reconhece este filho (estrato que não cabe aqui, ou bairro de lugar sem bairros)`);
      for (const pt of def.pontos || []) if (pt && pt.ir && !existe(pt.ir)) es.push(`${id}: ponto "${pt.t}" vai para ambiente inexistente (${pt.ir})`);
      const ctxRegra = { tipo: p ? p.tipo : null, lugar: p && p.lugarId ? dados.lugar(p.lugarId) : null, autoral: true, dados };
      for (const [nome, fn] of regras) {
        try { for (const e of fn(id, def, ctxRegra) || []) es.push(`${id}: [${nome}] ${e}`); } catch (e) { avs.push(`${id}: regra ${nome} falhou (${e.message})`); }
      }
    }
    return { erros: es, avisos: avs };
  }
  /* percorre a árvore inteira (da raiz) e conta o que existe e o que tem texto autoral */
  function percorrer(fn, raiz = 'mundo') {
    const fila = [raiz];
    const vistos = new Set();
    while (fila.length) {
      const x = fila.shift();
      if (vistos.has(x)) continue;
      vistos.add(x);
      fn(x);
      for (const f of filhosDe(x)) fila.push(f);
    }
    return vistos.size;
  }
  function cobertura() {
    const r = { total: 0, autorais: autoral.size, porTipo: {}, porEstrato: {}, porReino: {}, semAutoral: [] };
    const soma = (o, k, aut) => { o[k] = o[k] || { total: 0, autoral: 0 }; o[k].total++; if (aut) o[k].autoral++; };
    percorrer(id => {
      const p = ler(id);
      const aut = autoral.has(id);
      r.total++;
      soma(r.porTipo, p.tipo, aut);
      if (p.nivel === 'lug') soma(r.porEstrato, p.tipo === 'bairro' ? 'bairro' : p.estrato, aut);
      const rn = reinoDe(id);
      if (rn) soma(r.porReino, rn.slice(6), aut);
    });
    return r;
  }

  /* ======================================================================
     Estado (porta de estado): onde o grupo está, o que já viu
     ====================================================================== */
  const st = () => { try { return estado.obter() || null; } catch (e) { return null; } };
  function aqui() {
    const s = st();
    return s && valido(s.aqui) ? s.aqui : 'mundo';
  }
  const visitado = id => { const s = st(); return !!(s && s.visitados && s.visitados[id] !== undefined); };
  function emitir(ev, dado) { for (const fn of ouvintes.get(ev) || []) { try { fn(dado); } catch (e) { erros.push(`ouvinte ${ev}: ${e.message}`); } } }
  /* AMB.ouvir('entrou' | 'reino', fn) -> função que desliga */
  function ouvir(ev, fn) {
    if (typeof fn !== 'function') throw new TypeError('AMB.ouvir(evento, fn)');
    if (!ouvintes.has(ev)) ouvintes.set(ev, []);
    ouvintes.get(ev).push(fn);
    return () => { const a = ouvintes.get(ev) || []; const i = a.indexOf(fn); if (i >= 0) a.splice(i, 1); };
  }
  /* muda onde o grupo está (sem conferir acesso: isso é da política de quem chama) */
  function mover(id) {
    const s = st();
    if (!s) return null;
    const alvo = existe(id) ? id : ancestralQueExiste(id);
    const de = valido(s.aqui) ? s.aqui : null;
    s.aqui = alvo;
    s.visitados = s.visitados || {};
    if (s.visitados[alvo] === undefined) { let d = 0; try { d = Math.floor(estado.dia() || 0); } catch (e) { d = 0; } s.visitados[alvo] = d; }
    const r0 = de ? reinoDe(de) : null, r1 = reinoDe(alvo);
    const ev = { de, para: alvo, reinoDe: r0, reinoPara: r1 };
    emitir('entrou', ev);
    if (r1 && r0 !== r1) emitir('reino', ev);
    return ev;
  }
  /* o contexto musical do ambiente atual (a TRILHA lê) */
  function contextoMusical(id) { const a = resolver(id || aqui()); return a.musica || (a.nivel === 'lug' ? 'explorar' : 'viagem'); }

  return {
    SEM_REINO,
    get versao() { return versao; },
    ids: { valido, ler, lugar: lugId => `lug:${lugId}`, hash },
    pai, caminho, reinoDe, lugarDe,
    registrar, registrarMuitos, fonte, estrato, regra, configurar,
    dados: () => dados,
    estratos: () => [...estratos.values()].sort((a, b) => b.ordem - a.ordem),
    estratoDef: nome => estratos.get(nome) || null,
    revelaDe,
    /* o contexto que as fontes recebem para um nó (para testar uma fonte isolada) */
    base: id => (valido(id) ? contexto(id) : null),
    autorais: () => [...autoral.keys()],
    resolver, existe, filhos, vizinhos, navegacao, eixo,
    validarDef, validar, cobertura, percorrer,
    erros,
    ESQUEMA: Object.keys(ESQUEMA), DESTINOS_PONTO: DESTINOS_PONTO.slice(),
    aqui, mover, visitado, ouvir, contexto: contextoMusical,
    renovar: mudou,
    estatisticas: () => ({ versao, cache: cache.tamanho, filhos: memoFilhos.tamanho, autorais: autoral.size, fontes: fontes.map(f => f.nome), estratos: [...estratos.keys()], regras: [...regras.keys()] }),
    gerador
  };
})();
