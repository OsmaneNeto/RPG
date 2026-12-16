/* Crônicas de Vaelmor — FONTES E POLÍTICAS do motor de ambientes (docs/MUNDO.md §2 e §3).
   Só define dados e funções puras; quem registra no núcleo é a raiz (js/mundo_raiz.js).
   Lê o mundo SÓ pela porta de dados do núcleo (base.dados / AMB.dados()), nunca pelos globais (ADR 0006):
   assim a mesma fonte roda no jogo e no teste com um mundo falso.

     AMB_FONTES.estratos   tabela de estratégias (ceu, alto, superficie, interior, subsolo, abismo): ADR 0002
     AMB_FONTES.gerada     a fonte gerada (prioridade 10): ADR 0003
     AMB_FONTES.regras     políticas de validação (história, bestiário, obras, símbolos, crianças, flags)
     AMB_FONTES.politica   o filtro de texto que a geração e as regras usam */
'use strict';

const AMB_FONTES = (() => {
  /* ======================================================================
     Política de conteúdo (limites do jogo), usada na geração e na validação
     ====================================================================== */
  /* nomes de obras existentes (o tools/validar.js tem a lista-mestra; o teste confere que esta a contém) */
  const PROIBIDOS = ['Guts', 'Griffith', 'Casca', 'Zodd', 'God Hand', 'Godhand', 'Mão de Deus', 'Behelit', 'Bando do Falcão', 'Apóstolo', 'Marca do Sacrifício', 'Matadragões', 'Mata-Dragões', 'Cavaleiro da Caveira', 'Femto', 'Forgotten Realms', 'Waterdeep', 'Drizzt', 'Beholder', 'Mind Flayer', 'Devorador de Mentes', 'Vecna', 'Faerûn', 'Baldur',
    /* espelho dos termos que o juízo do fim acrescentou em tools/validar.js */
    'Aslam', 'Aslan', 'Nárnia', 'Narnia', 'Tash', 'Calormen', 'Terra das Sombras'];
  /* símbolos cristãos explícitos: só no epílogo do Serafim (ambiente com tags: ['epilogo']) */
  const CRISTAO = /(^|[^\p{L}])(cruz|cruzes|crucifix\p{L}*|crucificad\p{L}*|cristo|cristão|cristã|cristãos|cristãs|igreja|igrejas|jesus|bíblia|evangelh\p{L}*|santo graal|cálice sagrado|missa|missas)(?![\p{L}])/iu;
  /* criança nunca é alvo nem mártir, e só morre fora de cena: frase que junta as duas coisas é recusada */
  const CRIANCA = /(criança|crianças|menino|menina|meninos|meninas|bebê|bebês|recém-nascid\p{L}*|filho pequeno|filha pequena)/iu;
  const MORTE = /(sortead\p{L}*|tributo|morr\p{L}*|mort[ao]s?\b|matar|mata\b|matou|afog\p{L}*|amarrad\p{L}* a uma pedra|sacrific\p{L}*|degol\p{L}*|enforcad\p{L}*|queimad\p{L}*|devorad\p{L}*|sangrad\p{L}*|cadáver\p{L}*|entregue ao mar|entregue à água)/iu;
  const obra = s => PROIBIDOS.find(p => s.includes(p)) || null;
  /* o motivo de um texto não poder entrar, ou '' se pode */
  function motivo(s) {
    if (typeof s !== 'string' || !s) return '';
    const o = obra(s); if (o) return `nome de obra existente "${o}"`;
    const c = CRISTAO.exec(s); if (c) return `símbolo cristão fora do epílogo "${c[2]}"`;
    /* frase a frase: a criança e a morte na mesma frase */
    if (s.split(/(?<=[.!?;])\s+/).some(f => CRIANCA.test(f) && MORTE.test(f))) return 'criança junto de morte ou sacrifício (só fora de cena, nunca como alvo)';
    return '';
  }
  const memoMotivo = new Map();
  const aceita = s => { if (typeof s !== 'string' || !s) return true; let m = memoMotivo.get(s); if (m === undefined) { m = motivo(s); if (memoMotivo.size > 20000) memoMotivo.clear(); memoMotivo.set(s, m); } return !m; };
  /* todos os textos de uma definição, com o caminho de cada um */
  function textos(v, cam = '', out = []) {
    if (typeof v === 'string') out.push([cam, v]);
    else if (Array.isArray(v)) v.forEach((x, i) => textos(x, `${cam}[${i}]`, out));
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) textos(x, cam ? `${cam}.${k}` : k, out);
    return out;
  }
  /* nomes herdados do mapa (o nome do lugar, da estalagem) não são texto do motor: saem da conta */
  const escapa = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const memoRe = new Map();
  const reHerdados = herdados => { const hs = (herdados || []).filter(Boolean).sort((a, b) => b.length - a.length); if (!hs.length) return null; const k = hs.join('\u0001'); let re = memoRe.get(k); if (!re) { re = new RegExp(hs.map(escapa).join('|'), 'gi'); if (memoRe.size > 3000) memoRe.clear(); memoRe.set(k, re); } return re; };
  const semHerdados = (s, herdados) => { const re = reHerdados(herdados); return re ? s.replace(re, ' ') : s; };
  /* campos que não são texto de jogador */
  const TECNICOS = new Set(['id', 'acao', 'loja', 'cena', 'ir', 'estrato', 'variante', 'musica', 'luz', 'sociedade', 'per', 'atr', 'sv', 'flag', 'limpa', 'soma', 'item', 'tira', 'rep', 'descobre', 't_', 'reg', 'tipo', 'local', 'comarca', 'semente', 'capital', 'k', 'dano', 'cura', 'cond']);
  const NEUTRO = 'Nada que se possa contar em voz alta.';
  /* tira do que foi gerado as frases que a política recusa; o resto fica */
  function higiene(v, herdados, chave) {
    if (typeof v === 'string') {
      if (TECNICOS.has(chave) || aceita(v) || aceita(semHerdados(v, herdados))) return v;
      const boas = v.split(/(?<=[.!?])\s+/).filter(f => aceita(semHerdados(f, herdados)));
      return boas.length ? boas.join(' ') : chave === 'n' || chave === 'chamada' || chave === 't' ? v.replace(CRISTAO, '$1marco') : NEUTRO;
    }
    if (Array.isArray(v)) return v.map(x => higiene(x, herdados, chave)).filter(x => x !== NEUTRO || chave === 'pontos');
    if (v && typeof v === 'object') { const o = {}; for (const [k, x] of Object.entries(v)) o[k] = chave === 'fx' || chave === 'teste' || chave === 'fundo' ? x : higiene(x, herdados, k); return o; }
    return v;
  }
  const politica = { PROIBIDOS, CRISTAO, motivo, aceita, textos, higiene, semHerdados };

  /* ======================================================================
     Tabela de tipos de lugar: que estratos cada um tem (ADR 0002; SRP: "tem ou não" separado de "como é")
     ====================================================================== */
  /* tipo efetivo: capital vale como cidade grande */
  const tipoDe = L => (L ? (L.capital ? 'capital' : L.tipo || 'vila') : null);
  /* alto: torre, campanário, muralha, telhado */
  const ALTO = { capital: 'campanario', cidade: 'campanario', palacio: 'torre', fortaleza: 'muralha', templo: 'campanario', porto: 'torre', torre: 'torre', moinho: 'telhado', vila: 'campanario', ruina: 'torre', aldeia: 'telhado', marco: 'torre' };
  /* interior: salão, nave, taverna, biblioteca, oficina, cripta */
  const INTERIOR = { capital: 'salao', cidade: 'taverna', palacio: 'salao', fortaleza: 'salao', templo: 'nave', porto: 'taverna', vila: 'taverna', aldeia: 'taverna', moinho: 'oficina', santuario: 'nave', torre: 'biblioteca', acampamento: 'taverna' };
  /* subsolo: todo lugar tem um embaixo; a variante diz qual */
  const SUBSOLO = { capital: 'esgoto', cidade: 'esgoto', palacio: 'masmorra', fortaleza: 'masmorra', templo: 'cripta', porto: 'cisterna', vila: 'catacumba', aldeia: 'porao', masmorra: 'catacumba', marco: 'gruta', ruina: 'camara', santuario: 'cripta', cemiterio: 'ossuario', campo_batalha: 'ossuario', caverna: 'gruta', torre: 'masmorra', ponte: 'cisterna', forca: 'ossuario', poco: 'cisterna', moinho: 'porao', acampamento: 'gruta' };
  /* bairros: só cidade e capital (o porto, se houver cais) */
  const BAIRROS = { capital: ['mercado', 'templos', 'nobre', 'cortico', 'execucao', 'portao'], cidade: ['mercado', 'templos', 'nobre', 'cortico', 'portao'] };
  /* estratos de cada tipo de bairro (o céu é o da cidade) */
  const BAIRRO_ESTRATOS = { mercado: ['alto', 'interior', 'subsolo'], templos: ['alto', 'interior', 'subsolo'], nobre: ['alto', 'interior', 'subsolo'], cortico: ['alto', 'interior', 'subsolo'], execucao: ['alto', 'subsolo'], portao: ['alto', 'subsolo'], porto: ['alto', 'interior', 'subsolo'] };
  const temCais = L => !!L && ((L.serv || []).includes('porto') || L.tipo === 'porto' || L.reg === 'mares_cinzentas');
  /* cidade do Mundo de Baixo que tem entrada neste lugar (REINOS_BAIXO.cidades[x].entradas[].local) */
  function cidadeBaixo(dados, lugId) {
    /* a porta pode trazer o atalho do Compêndio (REINOS_util.cidadeDe); senão, procura nas entradas */
    if (dados && typeof dados.cidadeBaixoDe === 'function') return dados.cidadeBaixoDe(lugId) || null;
    const B = dados && typeof dados.baixo === 'function' ? dados.baixo() : null;
    const cs = B && B.cidades ? B.cidades : {};
    for (const c of Object.values(cs)) for (const e of c.entradas || []) if ((e && e.local) === lugId || e === lugId) return c;
    return null;
  }
  const noBairro = info => !!(info && info.bairro);
  const doBairro = (info, nome) => noBairro(info) && (BAIRRO_ESTRATOS[info.bairro] || ['alto', 'subsolo']).includes(nome);

  const ger = nome => (lugar, info, rng) => (GERAR[nome] ? GERAR[nome](lugar, info, rng) : null);
  const estratos = {
    ceu: { n: 'Céu', ordem: 3, verbo: 'Olhar o céu', cabe: (L, info) => !!L && !noBairro(info), gerar: ger('ceu') },
    alto: { n: 'Alto', ordem: 2, verbo: 'Subir', cabe: (L, info) => (noBairro(info) ? doBairro(info, 'alto') : !!ALTO[tipoDe(L)]), gerar: ger('alto') },
    superficie: { n: 'Superfície', ordem: 0, verbo: 'Voltar', cabe: () => false, gerar: () => ({}) },
    interior: { n: 'Interior', ordem: 0, eixo: 'h', verbo: 'Entrar', cabe: (L, info) => (noBairro(info) ? doBairro(info, 'interior') : !!INTERIOR[tipoDe(L)] || (L && (L.serv || []).includes('taverna'))), gerar: ger('interior') },
    subsolo: { n: 'Subsolo', ordem: -1, verbo: 'Descer', cabe: (L, info) => (noBairro(info) ? doBairro(info, 'subsolo') : !!L), gerar: ger('subsolo') },
    abismo: { n: 'Abismo', ordem: -2, dentro: 'subsolo', oculto: true, verbo: 'Descer mais', cabe: (L, info) => !!L && !noBairro(info) && (!!cidadeBaixo(info.dados, info.lugarId) || ['capital', 'cidade', 'palacio'].includes(tipoDe(L)) || L.reg === 'limiar'), gerar: ger('abismo') }
  };

  /* ======================================================================
     Geração (preenchida abaixo): uma função por estrato e por nível
     ====================================================================== */
  const GERAR = {};

  /* ======================================================================
     Regras de validação (AMB.regra): recebem (id, def, ctx) e devolvem erros
     ====================================================================== */
  const regras = {
    /* cidade, vila e capital escritas à mão contam a sua história */
    historia: (id, def, ctx) => {
      const p = AMB.ids.ler(id);
      if (!p || p.tipo !== 'lug' || !ctx.lugar) return [];
      const t = tipoDe(ctx.lugar);
      return ['cidade', 'vila', 'capital'].includes(t) && !def.historia ? [`${t} autoral sem historia (fundacao, ferida, agora, segredo, quem)`] : [];
    },
    /* monstros de encontro e de luta existem no bestiário */
    bestiario: (id, def, ctx) => {
      const d = ctx.dados;
      if (!d || typeof d.monstro !== 'function') return [];
      const ids = [...(def.encontros || []).flatMap(e => (e.g || []).map(g => g[0])), ...(def.pontos || []).flatMap(pt => (pt.luta && pt.luta.inim ? pt.luta.inim.map(g => g[0]) : []))];
      return ids.filter(m => !d.monstro(m)).map(m => `monstro "${m}" não existe em BEST`);
    },
    /* nenhum nome de obra existente, nenhum símbolo cristão fora do epílogo, criança nunca como alvo */
    texto: (id, def) => {
      const epilogo = Array.isArray(def.tags) && def.tags.includes('epilogo');
      return textos(def).map(([cam, s]) => [cam, motivo(s)]).filter(([, m]) => m && !(epilogo && m.startsWith('símbolo cristão'))).map(([cam, m]) => `${cam}: ${m}`);
    },
    /* flags escritas por ambiente usam o prefixo amb_ */
    flags: (id, def) => {
      const fxs = (def.pontos || []).flatMap(pt => [...(pt.fx || []), ...((pt.ok && pt.ok.fx) || []), ...((pt.falha && pt.falha.fx) || [])]);
      return fxs.flatMap(f => ['flag', 'limpa', 'soma'].filter(k => f && f[k] !== undefined && !String(f[k]).startsWith('amb_')).map(k => `flag "${f[k]}" sem o prefixo amb_`));
    },
    /* sociedade citada existe no Mundo de Baixo */
    sociedade: (id, def, ctx) => {
      if (!def.sociedade || !ctx.dados || typeof ctx.dados.baixo !== 'function') return [];
      const S = ctx.dados.baixo().sociedades;
      const lista = Array.isArray(S) ? S : S ? Object.values(S) : [];
      return lista.some(s => s && s.id === def.sociedade) ? [] : [`sociedade "${def.sociedade}" não existe em REINOS_BAIXO.sociedades`];
    },
    /* nunca uma opção só: o ambiente escrito à mão com pontos tem pelo menos dois */
    opcoes: (id, def) => (Array.isArray(def.pontos) && def.pontos.length === 1 && def.substitui && def.substitui.includes('pontos') ? ['um ponto só com substitui: ["pontos"] (nunca uma opção só)'] : [])
  };

  const NIVEL = {};
  /* ======================================================================
     Geração: utilitários de texto e de escolha
     ====================================================================== */
  const limpa = s => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
  const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : s);
  const minusc = s => (s ? s[0].toLowerCase() + s.slice(1) : s);
  const frase = s => { s = cap(limpa(s)); return s && !/[.!?…"”)]$/.test(s) ? s + '.' : s; };
  const nomeDe = x => (typeof x === 'string' ? x : x && typeof x === 'object' ? x.n || x.nome || '' : '');
  /* '"Juro." (a saudação de Ferrumgard...)' -> { fala: 'Juro.', nota: 'a saudação de Ferrumgard...' } */
  function fala(s) {
    const m = /^\s*"([^"]+)"\s*(?:\((.*)\))?\s*$/.exec(String(s || ''));
    return m ? { fala: m[1], nota: m[2] || '' } : { fala: limpa(s), nota: '' };
  }
  /* primeiras frases de um texto longo */
  const frases = s => limpa(s).split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÀÇ"“])/).filter(Boolean);
  const primeiras = (s, n) => frases(s).slice(0, n).join(' ');
  /* só o que a política aceita, sem vazio, sem repetir */
  /* as listas dos dados são sempre as mesmas: filtradas uma vez só */
  const memoBons = new WeakMap();
  const bons = lista => { if (Array.isArray(lista)) { let b = memoBons.get(lista); if (!b) { b = bons0(lista); memoBons.set(lista, b); } return b; } return bons0(lista); };
  const bons0 = lista => [...new Set((Array.isArray(lista) ? lista : lista ? [lista] : []).map(x => (typeof x === 'string' ? x.trim() : x)).filter(x => (typeof x === 'string' ? x && aceita(x) : x && aceita(JSON.stringify(x)))))];
  /* nome próprio que esbarra na política (a "Igreja" de uma sociedade) vira um nome neutro */
  const suave = s => limpa(s).replace(/\bIgrejas?\b/g, 'Assembleia').replace(/\bigrejas?\b/g, 'assembleia');
  const memoBaralho = new Map();
  const embaralha = (lista, sem) => { const k = `${sem}|${lista.length}|${lista[0]}|${lista[lista.length - 1]}`; let b = memoBaralho.get(k); if (b) return b; const r = AMB.gerador(AMB.ids.hash(sem)); b = lista.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } if (memoBaralho.size > 5000) memoBaralho.clear(); memoBaralho.set(k, b); return b; };
  /* "de" + artigo: do, da, dos, das (ou de, sem artigo) */
  const deNome = n => { const m = /^(O|A|Os|As) (.*)$/.exec(n); return m ? `${{ O: 'do', A: 'da', Os: 'dos', As: 'das' }[m[1]]} ${m[2]}` : `de ${n}`; };
  /* "em" + artigo: na, no, nas, nos (ou em, sem artigo) */
  const emArtigo = n => { const m = /^(O|A|Os|As) (.*)$/.exec(n); return m ? `${{ O: 'no', A: 'na', Os: 'nos', As: 'nas' }[m[1]]} ${m[2]}` : `em ${n}`; };
  const pk = (rng, a) => (a && a.length ? a[Math.floor(rng() * a.length)] : null);

  /* Vizinhos não repetem: cada lugar sabe a sua posição entre os irmãos da comarca, e cada "canal" de texto
     (céu, taverna, catacumba...) tem um baralho próprio da comarca. Dois lugares vizinhos pegam cartas seguidas. */
  const posicoes = new Map();
  function posicao(base) {
    const k = base.lugarId || base.id;
    if (posicoes.has(k)) return posicoes.get(k);
    let i = 0;
    try { const p = AMB.pai(`lug:${base.lugarId}`); const irmaos = p ? AMB.filhos(p) : []; i = Math.max(0, irmaos.indexOf(`lug:${base.lugarId}`)); } catch (e) { i = 0; }
    if (posicoes.size > 3000) posicoes.clear();
    posicoes.set(k, i);
    return i;
  }
  function carta(base, canal, lista, k = 0) {
    const l = bons(lista);
    if (!l.length) return null;
    const b = embaralha(l, `${base.comarcaId || base.reg || 'mundo'}|${canal}`);
    return b[(posicao(base) + k + (base.bairro ? AMB.ids.hash(base.bairro) : 0)) % b.length];
  }
  function cartas(base, canal, lista, n) { const out = []; for (let k = 0; out.length < n && k < n * 3; k++) { const c = carta(base, canal, lista, k); if (c && !out.includes(c)) out.push(c); } return out; }

  /* ======================================================================
     O que cada ambiente sabe do seu mundo (sempre pela porta de dados)
     ====================================================================== */
  const reinoId = base => (base.reinoId && base.reinoId !== AMB.SEM_REINO ? base.reinoId : null);
  const cultura = base => base.cultura || {};
  const comarca = base => base.comarca || {};
  const regiaoN = base => (base.regiao ? base.regiao.n : '');
  const nvDe = base => ((base.regiao && base.regiao.nv) || [1, 3])[0];
  const cdDe = (base, d = 0) => Math.min(20, 10 + Math.ceil(nvDe(base) / 2) + d);
  const povo = base => limpa((comarca(base).povo || cultura(base).povo || 'a gente daqui').split('(')[0]);
  /* deuses do reino (ou nenhum, nas terras sem reino) */
  const deuses = base => (base.reino && Array.isArray(base.reino.deuses) ? base.reino.deuses : []);
  const deusDoCeu = base => deuses(base).find(d => /céu|sol|estrela|abóbada/.test(d.dominio || '')) || deuses(base).find(d => d.chefe) || null;
  const lojaDoReino = { ferro: 'ferro', vida: 'seiva', memoria: 'espelhos', veu: 'farol' };
  const faccaoDoReino = { ferro: 'ferro', vida: 'vida', memoria: 'memoria', veu: 'veu' };
  const cidadeDoBaixo = base => cidadeBaixo(base.dados, base.lugarId);
  const sociedadeDe = (base, id) => { const B = base.dados && typeof base.dados.baixo === 'function' ? base.dados.baixo() : null; const S = B && B.sociedades; if (!S) return null; return Array.isArray(S) ? S.find(s => s.id === id) || null : S[id] || null; };
  const existeMonstro = (base, m) => !base.dados || typeof base.dados.monstro !== 'function' || !!base.dados.monstro(m);
  const encontrosDaRegiao = base => ((base.regiao && base.regiao.enc) || []).filter(e => e && Array.isArray(e.g) && e.g.every(g => existeMonstro(base, g[0]))).map(e => Object.assign({ p: e.p || 1, g: e.g }, e.se ? { se: e.se } : {}, e.nv ? { nv: e.nv } : {}));
  /* o lugar mais perto que não seja este nem esteja oculto (para o "avistar" do alto) */
  const memoPerto = new Map();
  function maisPerto(base, raio) {
    const d = base.dados, L = base.lugar;
    if (!d || !L) return null;
    const kp = `${AMB.versao}|${base.lugarId}|${raio}`;
    if (memoPerto.has(kp)) return memoPerto.get(kp);
    const r = maisPerto0(base, raio, d, L);
    if (memoPerto.size > 3000) memoPerto.clear();
    memoPerto.set(kp, r);
    return r;
  }
  function maisPerto0(base, raio, d, L) {
    let melhor = null, d0 = raio * raio;
    for (const id of d.lugares()) {
      if (id === base.lugarId) continue;
      const q = d.lugar(id);
      if (!q || q.oculta || typeof q.x !== 'number' || !aceita(q.n || '')) continue;
      const dd = (q.x - L.x) ** 2 + (q.y - L.y) ** 2;
      if (dd < d0 && dd > 0) { d0 = dd; melhor = id; }
    }
    return melhor;
  }
  const rumo = (a, b) => { const dx = b.x - a.x, dy = b.y - a.y; const ns = dy < -0.01 ? 'norte' : dy > 0.01 ? 'sul' : ''; const lo = dx > 0.01 ? 'leste' : dx < -0.01 ? 'oeste' : ''; return ns && lo ? { norteleste: 'nordeste', norteoeste: 'noroeste', sulleste: 'sudeste', suloeste: 'sudoeste' }[ns + lo] : ns || lo || 'perto'; };
  function marcoVisivel(base) {
    const L = base.lugar, ms = (comarca(base).marcos || []).filter(m => m && typeof m.x === 'number' && aceita(m.n || '') && aceita(m.desc || ''));
    if (!L || !ms.length) return null;
    return ms.map(m => ({ m, d: Math.hypot(m.x - L.x, m.y - L.y) })).sort((a, b) => a.d - b.d)[posicao(base) % Math.min(2, ms.length)].m;
  }

  /* ======================================================================
     Os céus dos reinos (Compêndio, "A cosmologia vertical", parte de jogador)
     ====================================================================== */
  const CEUS = {
    ferro: {
      n: 'A Abóbada Rebitada',
      desc: ['O céu de Ferro não é céu: é a Abóbada, uma panela de ferro emborcada sobre o mundo e rebitada de estrelas que não piscam. No horizonte, a coluna do Monte Juramento sobe até tocar a borda, e os velhos dizem que é nela que tudo se apoia.',
        'A fumaça das forjas passa por baixo dos rebites como gado por baixo de uma ponte. As estrelas de Ferro não se movem a noite inteira, alinhadas como cláusulas, e quem dorme ao relento acorda com a sensação de ter assinado alguma coisa.'],
      astros: ['a Balança de Dívio, sete rebites tortos que pesam para o lado dos pobres', 'o Prego do Ano, uma estrela só, vermelha, que os ferreiros juram ter crescido', 'a Loba de Hastor, de dentes à mostra sobre o norte', 'o Martelo Coxo, que aparece nas noites de forja acesa'],
      pressagios: ['Um rebite se solta: uma estrela risca o céu sem barulho, e alguém perto de vocês murmura que é dívida cobrada.', 'Por um instante a Abóbada range como uma porta de cela, e todos os cães do lugar se calam ao mesmo tempo.', 'A lua sobe marcada, como se alguém tivesse encostado nela um ferro em brasa.']
    },
    memoria: {
      n: 'O Avesso do Espelho',
      desc: ['O céu de Sahrim é o avesso de um espelho: liso, pálido, sem fundo, e o sol é um prego branco cravado no meio. À noite as estrelas aparecem invertidas, como reflexos de outras que ninguém vê.',
        'Não há nuvens no céu da Memória, só o brilho do vidro das dunas devolvido para cima. Quem olha muito tempo vê, por trás do azul, o contorno de uma moldura.'],
      astros: ['o Olho Aberto, que não fecha nem de dia', 'a Pena, três estrelas finas que caem devagar pelo ano', 'o Frasco Vazio, uma mancha escura onde deveria haver estrelas', 'a Porta Falsa, quatro pontos que formam um batente sem porta'],
      pressagios: ['No poente, a Serpente de Ouro abre a boca no horizonte e engole o sol inteiro; o povo bate nas panelas para que ela devolva amanhã.', 'Uma estrela some e volta no lugar de outra, e um velho do lugar esquece, de repente, o nome da própria mãe.', 'O céu fica espelhado por um momento, e vocês veem, lá em cima e de cabeça para baixo, uma cidade que já não existe.']
    },
    vida: {
      n: 'A Copa do Mundo',
      desc: ['Em Aelvarin o céu é copa: os sete andares de folhagem da árvore do mundo, de onde a luz desce verde e lenta. As estrelas são frutos que amadurecem no escuro, e de vez em quando um cai.',
        'Lá no alto, onde nenhum pássaro chega, os galhos da árvore do mundo se cruzam como as nervuras de uma folha contra o sol. O vento lá de cima cheira a seiva e a flor passada.'],
      astros: ['a Roda de Oito Raios, que gira uma volta por estação', 'a Foice Curta, baixa no horizonte na época do Dízimo', 'o Gavião-Rei, de asas abertas sobre a floresta', 'a Gota Dourada, que pinga devagar do galho mais alto'],
      pressagios: ['Um fruto-estrela cai do céu e apaga no meio do caminho, e o cheiro doce de fruta podre chega antes do vento.', 'As folhas lá de cima se fecham por um instante e o dia escurece, como uma pálpebra.', 'Um pássaro canta com voz de gente, do alto da copa, um nome que ninguém daqui conhece.']
    },
    veu: {
      n: 'O Mar de Cima',
      desc: ['Nas Marés o céu é outro mar, de cabeça para baixo: a espuma dele é a chuva, e as estrelas são lanternas de barco dos que se afogaram lá em cima. Nas noites calmas dá para ouvir os remos.',
        'O céu cinzento das ilhas pesa como água. As nuvens andam em ondas lentas, e os pescadores leem nelas a maré de baixo e a de cima.'],
      astros: ['a Pedra Furada, com uma corda de estrelas passando pelo furo', 'a Rede de Metra, larga e cheia nas noites de pesca boa', 'a Romã Aberta, sete estrelas vermelhas no outono', 'o Remo Quebrado, que aponta para a margem que não se vê'],
      pressagios: ['Chove só de um lado da rua, e os velhos dizem que lá em cima alguém virou o balde.', 'Uma lanterna do céu desce devagar até o mar e apaga sem fazer espuma.', 'As nuvens param de andar, todas de uma vez, como um barco que lança âncora.']
    },
    jade: {
      n: 'Os Nove Terraços',
      desc: ['O céu do Ermo Branco sobe em nove terraços de jade, um acima do outro, como os degraus da montanha. No último, dizem os mandarins, há um trono vazio, e a aurora verde é a luz das lanternas da corte de cima.',
        'O frio deixa o céu tão limpo que os terraços quase se veem: faixas de verde-claro, de verde-escuro e de branco, empilhadas até onde o olho dói.'],
      astros: ['o Trono Vazio, um quadrado de estrelas sem nada no meio', 'o Selo Vermelho, que só aparece nos dias de tribunal', 'a Tartaruga dos Cantos, quatro estrelas nos quatro cantos do céu', 'o Dragão Enrolado, que dorme em volta da estrela do norte'],
      pressagios: ['A aurora verde se abre como um olho, olha para baixo e se fecha.', 'Uma estrela do quarto terraço desce para o quinto, e um escriba do lugar anota a hora com a mão tremendo.', 'A neve para de cair no ar, suspensa, e só volta a cair quando alguém fala.']
    },
    marca: {
      n: 'O Céu da Marca',
      desc: ['Sobre Brumafunda os quatro céus dos impérios se encontram mal, como quatro telhados que ninguém emendou: a borda de ferro ao leste, o brilho de espelho ao sul, a copa ao oeste e, ao longe, o mar de cima. A névoa cobre a costura.',
        'A névoa sobe até onde o céu começa e não deixa claro qual dos dois é qual. As estrelas aparecem borradas, como lidas através de um pano molhado.'],
      astros: ['a Forca de Quatro Braços, uma cruzeta de estrelas que cada império chama por outro nome', 'o Prego, uma estrela fria que os coveiros usam para achar o norte', 'a Lápide, retângulo baixo e escuro sobre o pântano', 'o Corvo de Uma Asa'],
      pressagios: ['Um fogo-fátuo sobe do brejo até perder-se na névoa, e ninguém sabe dizer se virou estrela.', 'Por um instante o céu fica dourado demais para o lado do centro do mundo, e quem está no alto ouve um canto de três vozes. Os brumeiros fecham as janelas.', 'Uma estrela cai e os coveiros contam os túmulos novos, por costume.']
    },
    limiar: {
      n: 'O Céu Sem Cor',
      desc: ['Sobre o Limiar o céu desbota a cada passo: primeiro perde o azul, depois a luz, depois a vontade de ser olhado. No centro, acima da Torre, não há estrelas, só um furo do tamanho de um sino.',
        'O céu do Limiar não tem hora. É sempre o fim de uma tarde que já durou demais, e as nuvens passam sem sombra.'],
      astros: ['nenhuma estrela que tenha nome', 'o Furo, onde as outras estrelas não chegam', 'uma estrela que só se vê de canto de olho'],
      pressagios: ['Vocês ouvem o eco de um sino que ainda não tocou.', 'Por um instante, ninguém do grupo lembra a cor do céu de casa.', 'O céu pisca. Não as estrelas: o céu.']
    }
  };
  const ceuDe = base => CEUS[reinoId(base) || (base.reg === 'limiar' ? 'limiar' : 'marca')];

  /* ======================================================================
     Bancos de frase por estrato (o tom do jogo: dark fantasy brutal e medieval, calor humano nas tavernas)
     ====================================================================== */
  const ALTO_TXT = {
    campanario: ['A escada do campanário tem degraus gastos no meio como dentes velhos, e o sino, lá no alto, guarda o frio da noite. Dali {lugar} cabe inteira na palma da mão.', 'Corda podre, madeira que range e um sino de bronze rachado que ninguém tem dinheiro para fundir de novo. O sineiro deixou a sua caneca no parapeito.'],
    torre: ['O topo da torre é uma roda de pedra sem parapeito, onde o vento empurra como mão. As ameias guardam marcas de unha, de quem subiu para olhar e não quis descer.', 'Do alto da torre a terra vira mapa: estradas como cicatrizes, telhados como escamas, a fumaça das casas subindo reta até a primeira corrente de vento.'],
    muralha: ['O adarve da muralha é estreito e escorregadio de musgo e de coisa pior. As sentinelas andam de lado, como caranguejos, e cospem para fora antes de falar.', 'Pedras grandes como bois, encaixadas sem argamassa, com setas antigas ainda cravadas nas juntas. Lá embaixo, o fosso guarda o que a cidade joga fora.'],
    telhado: ['Os telhados se encostam uns nos outros como gente com frio, e dá para andar por cima deles de uma ponta à outra do lugar sem pôr o pé no chão. As chaminés soltam fumaça de turfa e de sebo.', 'Telha solta, gato magro e roupa estendida que nunca seca. Daqui de cima se ouve tudo: briga de casal, oração baixa, uma faca sendo afiada.']
  };
  const INTERIOR_TXT = {
    mercado: ['Debaixo de um telhado comprido de vigas negras, as bancas se apertam umas contra as outras, e a luz entra pelas frestas em lâminas de poeira. Aqui {povo} compra, vende, briga e faz as pazes, tudo no mesmo fôlego.'],
    taverna: ['Lá dentro o fogo é baixo e a mesa é comprida, e ninguém pergunta o nome de quem senta, só de onde vem. Cheira a {bebida}, a lã molhada e a pão de ontem esquentado na brasa.', 'Uma sala de teto baixo, enfumaçada, com mais gente do que bancos. Alguém toca uma coisa de cordas desafinada, outro canta mais alto que ela, e a dona serve sem perguntar se querem mais.'],
    nave: ['A nave é fria e alta, e a luz entra de lado por frestas estreitas como olhos meio fechados. No fundo, {deus} espera em pedra, e o chão diante dele está gasto de joelho.', 'Velas de sebo pingam sobre degraus negros de fuligem. Os fiéis falam baixo, de cabeça abaixada, e os sacerdotes falam alto, de cabeça erguida.'],
    salao: ['O salão é feito para que quem entra se sinta pequeno: colunas que somem no escuro, chão polido como espelho de água parada e, no fundo, um assento alto que ninguém olha diretamente.', 'Tapeçarias pesadas escondem as paredes e, atrás delas, escutas. Os guardas não piscam. O escrivão do salão anota quem entra, a que horas e com que cara.'],
    oficina: ['Lá dentro, engrenagens de madeira do tamanho de um homem giram devagar, e a farinha no ar faz a luz parecer neblina. O moleiro trabalha calado e conta os sacos duas vezes.'],
    biblioteca: ['O que sobrou da biblioteca cabe em três estantes tortas: livros inchados de umidade, rolos comidos pelas bordas, um atlas com metade do mundo arrancada. Alguém dormiu aqui faz pouco.'],
    porao: ['Um porão de chão batido, barris vazios e um cheiro de terra fria. Alguém riscou contas na parede, muitas, e parou no meio de uma.'],
    cripta: ['Uma cripta baixa, de nichos rasos, onde os mortos da casa dormem com o rosto para a parede. Há flores secas em todos, menos em um.']
  };
  const SUBSOLO_TXT = {
    catacumba: ['Galerias estreitas cavadas na terra mole, um nicho por morto, uma tábua por nicho. A água pinga num ritmo que parece contar, e em algum lugar mais fundo uma unha raspa pedra.', 'As catacumbas descem em degraus de barro batido. Os nomes nas tábuas foram apagados pela umidade, e os coveiros sabem cada morto pela posição, como se sabe a casa dos vizinhos.'],
    ossuario: ['Ossos arrumados por tamanho, do teto ao chão: tíbias em feixes, crânios em fileiras, os dedos numa caixa à parte. Quem arrumou tinha paciência, e talvez tenha deixado um lugar para si.', 'O ossuário é uma sala baixa de paredes feitas de gente. As órbitas olham todas para a porta, e o ar é seco como farinha.'],
    esgoto: ['O esgoto corre por um canal de pedra lisa, mais velho que a cidade em cima dele. Ratos do tamanho de gatos andam pelas bordas sem medo, e nas paredes há marcas de quem mora aqui embaixo e não quer ser achado.', 'Água preta até a canela, abóbadas que pingam, grades que dão para porões. Daqui se ouve a cidade inteira por cima, abafada, como um coração dentro do peito.'],
    mina: ['As galerias velhas descem tortas, escoradas com vigas que já cederam uma vez. Trilhos de vagonete somem na escuridão, e às vezes se ouve, muito ao longe, uma picareta que ninguém está usando.', 'Paredes negras de veio esgotado, lamparinas mortas penduradas nos ganchos e nomes de condenados riscados com prego, um embaixo do outro, até onde a luz alcança.'],
    cisterna: ['Uma cisterna de colunas afogadas até a metade, onde a água parada devolve a luz da tocha como um segundo teto. Algo se mexe no fundo, ou é só a gota que caiu.', 'A água da cisterna é escura e fria e não tem cheiro, o que é pior. As colunas têm marcas de altura de enchente, e a mais alta está acima da cabeça de vocês.'],
    camara: ['Uma câmara de pedra lavrada, mais antiga do que qualquer coisa lá em cima, com pinturas desbotadas de gente que não se parece com gente de hoje. No centro, uma laje que já foi aberta e fechada de novo.', 'A câmara tem o teto baixo e o ar parado de séculos. Há potes quebrados pelo chão e, numa parede, a impressão de uma mão pequena em ocre.'],
    raizes: ['Raízes da grossura de um homem atravessam a terra como veias, e algumas pulsam devagar quando a tocha chega perto. O chão é macio de folha podre e de coisa que foi viva faz pouco.', 'Por baixo da floresta, as raízes formam corredores e salões, e a seiva escorre pelas paredes como suor. Ouve-se um batimento lento, longe, que não é de nenhum de vocês.'],
    gruta: ['Uma gruta úmida, de pedra que brilha de sal, onde a maré entra e sai por uma fenda e o ar muda de pressão a cada onda. As paredes estão cobertas de cracas e de nomes.', 'A gruta desce em rampas lisas, e o eco devolve cada passo duas vezes. No fundo, uma poça grande demais para ser poça.'],
    gelo: ['Debaixo da neve, o gelo velho faz salões azuis onde a luz da tocha entra e não sai. Dentro das paredes, coisas paradas: um peixe, uma bota, um rosto.', 'Corredores de gelo tão limpo que dá para ver as próprias pegadas embaixo dos pés, e as de outros, mais antigas, indo para o outro lado.'],
    masmorra: ['Celas de grade enferrujada, uma corrente presa a cada parede e um ralo no meio do chão. Quem construiu pensou em tudo, menos em deixar alguém sair.', 'O calabouço é úmido, baixo e cheio de ecos de coisas que não estão acontecendo agora. Os grilhões estão gastos por dentro.'],
    porao: ['O porão é de chão batido e cheira a nabo, a terra fria e a rato. Atrás dos barris, uma tábua solta leva a um buraco que ninguém da casa admite conhecer.'],
    cripta: ['A cripta fica debaixo do altar, e os degraus são tão gastos que parecem derreter. Os sacerdotes mortos dormem de mãos cruzadas sobre o peito, com moedas nos olhos.']
  };
  /* variante de subsolo por região (o chão de cada terra) */
  const SUBSOLO_REG = { durnhal: 'mina', aelvarin: 'raizes', ermo_branco: 'gelo', mares_cinzentas: 'gruta', sahrim: 'camara', cinzal: 'camara' };
  const SUBSOLO_FUNDO = { porao: 'camara', cripta: 'catacumba' };
  const SUBSOLO_N = { catacumba: 'As Catacumbas {de}', ossuario: 'O Ossuário {de}', esgoto: 'Os Esgotos {de}', mina: 'As Galerias Velhas {de}', cisterna: 'A Cisterna {de}', camara: 'A Câmara de Baixo {de}', raizes: 'Entre as Raízes {de}', gruta: 'A Gruta Debaixo {de}', gelo: 'O Gelo de Baixo {de}', masmorra: 'O Calabouço {de}', porao: 'O Porão {de}', cripta: 'A Cripta {de}' };
  const SUBSOLO_CHAMADA = { catacumba: 'Descer às catacumbas', ossuario: 'Descer ao ossuário', esgoto: 'Descer aos esgotos', mina: 'Descer às galerias velhas', cisterna: 'Descer à cisterna', camara: 'Descer à câmara de baixo', raizes: 'Descer entre as raízes', gruta: 'Descer à gruta', gelo: 'Descer ao gelo de baixo', masmorra: 'Descer ao calabouço', porao: 'Descer ao porão', cripta: 'Descer à cripta' };
  const ALTO_N = { campanario: 'O Campanário {de}', torre: 'O Alto da Torre {de}', muralha: 'A Muralha {de}', telhado: 'Os Telhados {de}' };
  /* tipos de lugar que têm alto sem ter torre de verdade */
  const ALTO_N_TIPO = { marco: ['O Ponto Mais Alto {de}', 'Subir ao ponto mais alto'], ruina: ['A Torre Caída {de}', 'Subir à torre caída'], moinho: ['As Pás do Moinho', 'Subir às pás do moinho'], porto: ['A Torre do Farol {de}', 'Subir à torre do farol'], aldeia: ['Os Telhados {de}', 'Subir aos telhados'] };
  const ALTO_CHAMADA = { campanario: 'Subir à torre do sino', torre: 'Subir ao alto da torre', muralha: 'Subir à muralha', telhado: 'Subir aos telhados' };
  /* o que mora embaixo de tudo, em cada reino (Compêndio: "mais embaixo ainda, o que ninguém desenha") */
  const FUNDO = {
    ferro: { n: 'O Que Ronca Embaixo da Montanha', desc: 'Depois do último nicho, uma escada de degraus largos demais para pé de gente desce para dentro da rocha. O ar fica quente e cheira a moeda velha. Os mineiros que desceram até aqui juram que a montanha tem barriga, e que a barriga ronca.' },
    memoria: { n: 'A Garganta da Serpente', desc: 'Abaixo das câmaras, um corredor de paredes douradas desce em espiral, liso como o interior de uma garganta. Cada passo deixa um eco que demora demais a voltar, e vocês não lembram, depois, quantas voltas deram.' },
    vida: { n: 'Onde a Raiz Toca', desc: 'As raízes descem até um vão onde a terra acaba e começa outra coisa: escamas, ou casca, ou pele, quente ao toque, que se move muito devagar. Alguém, muito tempo atrás, deixou oferendas aqui e não voltou para buscar a tigela.' },
    veu: { n: 'O Fundo do Fundo', desc: 'Abaixo da gruta, a água fica parada e morna, e o fundo não é de pedra. É de corrente: elos do tamanho de casas, cobertos de cracas, descendo para onde nenhuma tocha alcança. Às vezes a corrente estremece.' },
    jade: { n: 'O Degrau Que Falta', desc: 'Abaixo do gelo, uma escadaria de jade branco desce reta, com cada degrau numerado em letra de escriba. Falta um número na contagem, e é justamente nele que o pé de vocês hesita.' },
    marca: { n: 'A Turfa Funda', desc: 'Abaixo das covas, a turfa fica negra e macia e guarda tudo o que caiu nela: botas, rodas, ossos de bicho que não existe mais. Há pregos por toda parte, arrancados, como se alguém tivesse passado anos despregando o chão.' },
    limiar: { n: 'O Corte', desc: 'Abaixo de tudo, a pedra termina num corte limpo, como de faca, e do outro lado do corte não há escuro: há nada. O ar puxa de leve na direção dele, como quem respira devagar.' }
  };
  const fundoDe = base => FUNDO[reinoId(base) || (base.reg === 'limiar' ? 'limiar' : 'marca')];
  /* bairros por reino: o nome de cada tipo de bairro na arquitetura daquele povo */
  const BAIRRO_N = {
    ferro: { mercado: 'O Fórum dos Pesos', templos: 'O Monte dos Fiadores', nobre: 'As Casas de Placa', cortico: 'Os Sulcos', execucao: 'A Praça da Corda', portao: 'A Porta dos Registros', porto: 'O Cais Grilhão' },
    memoria: { mercado: 'O Bazar de Vidro', templos: 'A Avenida das Esfinges', nobre: 'Os Pátios Velados', cortico: 'Os Becos Sem Frasco', execucao: 'O Pátio do Esquecimento', portao: 'O Pedágio de Sal', porto: 'O Cais dos Espelhos' },
    vida: { mercado: 'O Mercado das Seivas', templos: 'O Bosque dos Brotos', nobre: 'As Copas Altas', cortico: 'As Raízes de Baixo', execucao: 'A Clareira da Colheita', portao: 'A Porta das Raízes', porto: 'O Cais dos Troncos' },
    veu: { mercado: 'A Lonja do Sal', templos: 'A Escadaria Afogada', nobre: 'As Varandas do Sal', cortico: 'As Redes Podres', execucao: 'O Cais dos Julgados', portao: 'O Portão da Maré', porto: 'O Cais Fundo' },
    jade: { mercado: 'A Feira dos Selos', templos: 'Os Terraços do Incenso', nobre: 'Os Pavilhões de Laca', cortico: 'Os Becos dos Sem-Registro', execucao: 'O Pátio dos Dez Tribunais', portao: 'A Porta dos Selos', porto: 'O Cais Gelado' },
    marca: { mercado: 'O Largo da Feira', templos: 'A Rua das Capelas', nobre: 'A Rua dos Brasões', cortico: 'O Beco da Lama', execucao: 'O Largo da Forca', portao: 'A Porta Velha', porto: 'O Cais' }
  };
  const BAIRRO_TXT = {
    mercado: ['Barracas de lona encardida, balanças de prato desigual e pregões que se atropelam. Aqui se vende de tudo o que {povo} tem e muito do que não deveria ter.', 'O mercado é um formigueiro de mãos: mãos que pesam, mãos que contam, mãos que somem dentro de bolsos alheios. Cheira a {prato}, a couro curtido e a suor.'],
    templos: ['Templos encostados uns nos outros, cada um com a sua porta, o seu incenso e o seu pedinte na escada. Os sinos dos rituais se atropelam a cada hora.', 'A rua sobe em degraus largos entre fachadas de deuses, e quanto mais alto, mais caro o perdão. Lá em cima, os sacerdotes; cá embaixo, quem paga.'],
    nobre: ['Muros altos, portões fechados, brasões lavados toda manhã. As ruas aqui são limpas demais, e os guardas olham os pés de quem passa para ver se o sapato combina com a rua.', 'Casas de pedra lavrada com janelas que não abrem para a rua. Atrás de uma delas alguém ri; atrás de outra, alguém chora; os guardas fingem não ouvir nenhuma das duas.'],
    cortico: ['Casas de tábua encostadas umas nas outras, varais atravessando a rua, crianças correndo descalças atrás de um cão. A miséria aqui é grande, e a gentileza também: ninguém passa fome sozinho.', 'Becos onde o sol só entra ao meio-dia, panelas que servem três famílias, um velho que conserta botas na porta de casa e conhece todo mundo pelo nome e pela dívida.'],
    execucao: ['A praça é grande e vazia como uma boca aberta, e no meio dela fica o patíbulo, de madeira escura e bem cuidada. Os pombos não pousam ali.', 'O chão da praça foi lavado, mas não o bastante. Em dia de sentença ela enche de gente que vende pão, aposta e assiste, e em dia comum fica só o carrasco, varrendo.'],
    portao: ['O portão é a boca por onde a cidade engole e cospe gente. Guardas, escrivães, mendigos e carroças disputam o mesmo palmo de chão, e no alto da arcada balançam as gaiolas dos que entraram sem pagar.', 'Filas de carroças, um escrivão que anota nomes num livro grosso e um poste com editos pregados por cima de editos. Quem chega aprende ali as primeiras leis da cidade, de pé.'],
    porto: ['O cais cheira a sal, a peixe aberto e a breu. Barcos batem contra os pilares, gaivotas brigam por tripa e estivadores carregam caixas sem perguntar o que tem dentro.', 'Redes estendidas, cordas grossas como braço e um pregoeiro que grita o preço do peixe do dia. Os pescadores remendam as redes com os dedos e as histórias com a boca.']
  };
  /* gente: o que querem e o que temem (para a história das cidades e vilas) */
  const QUER = ['pagar a dívida antes que o credor morra e volte para cobrar', 'ver o filho voltar da guerra inteiro, ou pelo menos voltar', 'juntar o bastante para ir embora antes do inverno', 'que a casa dela continue de pé mais uma geração', 'enterrar o pai do jeito certo, de uma vez por todas', 'ser lembrado por alguma coisa que não seja a desgraça da família', 'descobrir quem levou a irmã na noite da cheia', 'que o senhor da comarca esqueça que ele existe', 'comprar de volta a terra que o avô perdeu no jogo', 'que alguém de fora diga, em voz alta, que ele tem razão'];
  const TEME = ['que a névoa saiba o nome dele', 'que o coletor volte antes da colheita', 'que os mortos do poço comecem a falar', 'que alguém descubra o que ela enterrou no quintal', 'a próxima lua nova', 'que o vizinho seja mais esperto do que parece', 'que o sino toque à noite outra vez', 'que o filho fique igual ao pai', 'perder a voz, como a mãe perdeu', 'que ninguém venha ao enterro dele'];

  /* ======================================================================
     Pontos (sempre no DSL de opção; nunca uma opção só)
     ====================================================================== */
  const P = {
    olhar: (id, t, txt, extra) => Object.assign({ id, t, txt: frase(txt) }, extra || {}),
    teste: (id, t, te, ok, falha, extra) => Object.assign({ id, t, teste: te, ok, falha }, extra || {}),
    acao: (id, t, acao, desc, extra) => Object.assign({ id, t, acao }, desc ? { desc } : {}, extra || {}),
    loja: (id, t, loja, desc) => Object.assign({ id, t, loja }, desc ? { desc } : {}),
    descanso: id => ({ id, t: 'Parar uma hora para respirar', descanso: 'curto', desc: 'Descanso curto' })
  };
  const S = (s, base, extra = {}) => limpa(String(s).replace(/\{de\}/g, () => deNome((base.lugar && base.lugar.n) || 'lugar')).replace(/\{lugar\}/g, (base.lugar && base.lugar.n) || 'o lugar').replace(/\{povo\}/g, povo(base)).replace(/\{regiao\}/g, regiaoN(base)).replace(/\{(\w+)\}/g, (m, k) => (extra[k] !== undefined ? extra[k] : m)));
  /* o prato da comarca ou um da cultura, um por vizinho */
  const castigos = cu => Object.entries((cu && cu.castigo) || {}).map(([k, v]) => (typeof v === 'string' && v.length > 40 ? `Para ${k.replace(/_/g, ' ')}: ${minusc(v)}` : null)).filter(Boolean);
  const objetos = lista => (lista || []).filter(Boolean).map(x => (typeof x === 'object' ? x : { n: x, desc: '' })).filter(x => x.n && aceita(`${x.n} ${x.desc || ''}`));
  const pratoDe = base => { const cs = objetos([comarca(base).prato, ...(cultura(base).comidas || [])]); return cs.length ? cs[posicao(base) % cs.length] : { n: 'ensopado do dia', desc: 'Grosso, quente e sem perguntas.' }; };
  const bebidaDe = base => { const c = comarca(base); const bs = [c.bebida, ...((cultura(base).bebidas) || [])].filter(x => x && aceita(JSON.stringify(x))); return bs.length ? (typeof bs[posicao(base) % bs.length] === 'object' ? bs[posicao(base) % bs.length] : { n: bs[posicao(base) % bs.length], desc: '' }) : { n: 'aguardente', desc: '' }; };

  /* o nome do bairro como ele ficou depois do merge (o autoral pode ter dado outro), para os estratos dele */
  const nomeDoBairro = (base, L) => { if (!base.bairro) return L.n; try { return AMB.resolver(`lug:${base.lugarId}/b:${base.bairro}`).n; } catch (e) { return (BAIRRO_N[reinoId(base) || 'marca'] || {})[base.bairro] || L.n; } };

  /* ======================================================================
     Estratos: um gerador por estrato (despacho pela tabela de AMB.estrato)
     ====================================================================== */
  const fundoSpec = (base, estrato, variante, tipo) => ({ reg: base.reg, tipo: tipo || tipoFundo(base.lugar), estrato, variante, local: base.lugarId, comarca: base.comarcaId, x: base.lugar ? base.lugar.x : undefined, y: base.lugar ? base.lugar.y : undefined, semente: base.id });
  const TIPO_FUNDO = { capital: 'cidade', cidade: 'cidade', vila: 'vila', masmorra: 'masmorra', marco: 'marco', templo: 'templo', porto: 'porto', fortaleza: 'fortaleza', ruina: 'ruina', palacio: 'palacio', aldeia: 'aldeia', santuario: 'santuario', cemiterio: 'cemiterio', campo_batalha: 'campo_batalha', caverna: 'caverna', torre: 'torre', ponte: 'ponte', forca: 'forca', poco: 'poco', moinho: 'moinho', acampamento: 'acampamento' };
  const tipoFundo = L => TIPO_FUNDO[tipoDe(L)] || (L && L.ermo ? 'ermo' : 'vila');

  GERAR.ceu = (L, base, rng) => {
    const CEU = ceuDe(base);
    const deus = deusDoCeu(base);
    const cu = cultura(base);
    const astro = carta(base, 'astro', CEU.astros), astro2 = carta(base, 'astro', CEU.astros, 1);
    const pres = carta(base, 'pressagio', CEU.pressagios);
    const noite = carta(base, 'noite', cu.noite || []);
    const jura = deus ? fala(pk(rng, bons(deus.juras || [])) || '').fala : null;
    const desc = [carta(base, 'ceu', CEU.desc), astro ? `Esta noite se vê bem ${astro}.` : ''].filter(Boolean).join(' ');
    const pontos = [
      P.teste('estrelas', 'Ler as estrelas', { per: 'religiao', cd: cdDe(base) },
        { txt: frase(`${pres} Quem leu as estrelas entende, por um momento, que o céu daqui tem dono${deus ? `, e que o dono é ${deus.n}, ${deus.epiteto}` : ''}`), fx: [{ xp: 10 * Math.max(1, nvDe(base)) }] },
        { txt: 'As estrelas não dizem nada que se entenda. Só o pescoço dói, e a noite fica mais fria.' }, { uma: 1 }),
      P.olhar('esperar', 'Esperar a noite e contar o que passa', [noite, astro2 ? `Mais tarde aparece ${astro2}.` : ''].filter(Boolean).join(' ') || pres),
      deus && jura ? P.olhar('jura', `Jurar pelo céu, como se jura aqui`, `"${jura}" A frase sai da boca como se fosse de outra pessoa, e ninguém por perto ri.`) : P.olhar('rezar', 'Rezar baixo, do jeito da gente daqui', carta(base, 'fe', frases((cu.fe && (cu.fe.desc || cu.fe)) || '')) || 'Reza-se curto, de olhos abertos e de costas para a parede.')
    ];
    const variante = rng() < 0.75 ? 'mitico' : 'aereo';
    return { n: CEU.n, chamada: 'Olhar o céu', estrato: 'ceu', variante, txt: { desc, clima: bons(CEU.pressagios).slice(0, 3), sentidos: { luz: 'a luz que o céu daqui tiver para dar', som: 'o vento, e às vezes o que vem com ele' } }, pontos, musica: 'ceu', luz: 'dia', perigo: 0, fundo: fundoSpec(base, 'ceu', variante) };
  };

  GERAR.alto = (L, base, rng) => {
    const variante = base.bairro ? (['execucao', 'portao'].includes(base.bairro) ? 'muralha' : base.bairro === 'templos' ? 'campanario' : 'telhado') : ALTO[tipoDe(L)] || 'torre';
    const c = comarca(base);
    const marco = marcoVisivel(base);
    const perto = maisPerto(base, 0.09);
    const q = perto ? base.dados.lugar(perto) : null;
    const nomeLugar = nomeDoBairro(base, L);
    const desc = [S(carta(base, 'alto_' + variante, ALTO_TXT[variante]), base), marco ? `Para o ${rumo(L, marco)}, ${limpa(marco.n)}: ${minusc(primeiras(marco.desc, 1))}` : ''].filter(Boolean).join(' ');
    const pontos = [
      P.olhar('estrada', 'Vigiar a estrada', carta(base, 'estrada', [...(c.estrada || []), ...(cultura(base).estrada || [])]) || 'A estrada está vazia, o que nunca é bom sinal.'),
      q ? P.teste('longe', 'Procurar alguma coisa ao longe', { per: 'percepcao', cd: cdDe(base, -1) }, { txt: frase(`Lá longe, para o ${rumo(L, q)}, aparece ${q.n}`), fx: [{ descobre: perto }] }, { txt: 'Poeira, névoa ou só cansaço: o horizonte não mostra nada que valha a subida.' })
        : P.olhar('longe', 'Procurar alguma coisa ao longe', `Ao longe só ${regiaoN(base) || 'a terra'}, inteira, sem ninguém.`),
      variante === 'campanario' ? P.olhar('sino', 'Badalar o sino uma vez, só para ver', 'O bronze responde com uma voz rachada que se espalha pelos telhados. Lá embaixo, portas se abrem e alguém grita uma praga que vocês não entendem, mas entendem.')
        : variante === 'muralha' ? P.olhar('sentinela', 'Puxar conversa com a sentinela', `${carta(base, 'saud', cultura(base).saudacoes || []) ? fala(carta(base, 'saud', cultura(base).saudacoes)).fala : 'Boa noite.'} A sentinela responde sem tirar os olhos do campo, e depois conta, em voz baixa, ${minusc(carta(base, 'pequenas_alto', [...(c.pequenas || []), ...(cultura(base).pequenas || [])]) || 'que ninguém dorme direito desde a última cheia.')}`)
          : P.olhar('ouvir', 'Ficar quieto e ouvir o lugar de cima', carta(base, 'pequenas_alto', [...(c.pequenas || []), ...(cultura(base).pequenas || [])]) || 'Lá de baixo sobe o barulho de gente vivendo, que é quase uma música.')
    ];
    const proprio = !base.bairro && ALTO_N_TIPO[tipoDe(L)];
    return { n: S(proprio ? proprio[0] : ALTO_N[variante], { ...base, lugar: { n: nomeLugar } }), chamada: proprio ? proprio[1] : ALTO_CHAMADA[variante], estrato: 'alto', variante, txt: { desc, clima: bons((base.regiao && base.regiao.clima) || []).slice(0, 4), sentidos: { som: 'o vento nos ouvidos e, lá embaixo, o lugar', luz: 'o céu inteiro' } }, pontos, musica: 'alto', luz: 'dia', perigo: 0, fundo: fundoSpec(base, 'alto', variante) };
  };

  /* a variante efetiva: a que o autoral declarou (se a tabela a conhece), senão a do tipo do lugar ou do bairro */
  const VAR_INTERIOR = ['salao', 'nave', 'taverna', 'mercado', 'biblioteca', 'oficina', 'porao', 'cripta'];
  const VAR_SUBSOLO = ['catacumba', 'ossuario', 'esgoto', 'mina', 'cisterna', 'camara', 'raizes', 'gruta', 'gelo', 'masmorra', 'porao', 'cripta'];
  const INT_BAIRRO = { mercado: 'mercado', templos: 'nave', nobre: 'salao', cortico: 'taverna', porto: 'taverna' };
  const SUB_BAIRRO = { mercado: 'cisterna', templos: 'cripta', nobre: 'porao', cortico: 'esgoto', execucao: 'masmorra', portao: 'masmorra', porto: 'cisterna' };
  const declarada = (base, lista) => { const d = base.autoral && base.autoral.variante; return d && lista.includes(d) ? d : null; };

  /* ---------- interior: nome, chamada, sentidos, música e pontos POR VARIANTE (ids estáveis) ---------- */
  const INTERIOR_N = { nave: 'A Nave {de}', salao: 'O Salão {de}', mercado: 'O Mercado Coberto {de}', biblioteca: 'A Biblioteca {de}', oficina: 'A Oficina {de}', porao: 'O Porão {de}', cripta: 'A Cripta {de}' };
  const INTERIOR_CHAMADA = { nave: 'Entrar no templo', salao: 'Entrar no salão', mercado: 'Entrar no mercado coberto', biblioteca: 'Entrar na biblioteca', oficina: 'Entrar na oficina', porao: 'Entrar no porão', cripta: 'Entrar na cripta' };
  const INTERIOR_MUSICA = { taverna: 'taverna', nave: 'templo', salao: 'palacio', cripta: 'templo', mercado: 'cidade' };
  const INTERIOR_SENTIDOS = {
    taverna: k => ({ cheiro: `${k.bebida}, fumaça e lã molhada`, som: 'conversa, riso e uma canção mal tocada' }),
    nave: () => ({ cheiro: 'incenso barato e sebo', som: 'reza baixa e passos que ecoam demais' }),
    salao: () => ({ cheiro: 'cera de chão e medo velho', som: 'a pena do escrivão e o passo dos guardas' }),
    mercado: () => ({ cheiro: 'especiaria, couro curtido e suor', som: 'pregão, regateio e moeda' }),
    biblioteca: () => ({ cheiro: 'papel úmido e mofo', som: 'páginas e o vento numa fresta' }),
    oficina: () => ({ cheiro: 'serragem, óleo e farinha', som: 'engrenagem, martelo e uma tosse' }),
    porao: () => ({ cheiro: 'terra fria e nabo', som: 'um rato, e talvez não seja rato' }),
    cripta: () => ({ cheiro: 'cera, pó e flor seca', som: 'nenhum, e é esse o problema' })
  };
  const pequenasDe = k => [...(k.c.pequenas || []), ...(k.cu.pequenas || [])];
  const PONTOS_INTERIOR = {
    taverna: k => {
      const cancao = carta(k.base, 'cancao', (k.cu.cancoes || []).map(x => JSON.stringify(x)));
      const CANCAO = cancao ? JSON.parse(cancao) : null;
      const versos = CANCAO ? bons(CANCAO.versos).slice(0, 4).join(' / ') : '';
      const ps = [
        P.olhar('comer', `Pedir ${minusc(nomeDe(k.prato))}`, `${k.prato.desc ? primeiras(k.prato.desc, 2) : 'Vem quente, em tigela de barro.'} A dona não aceita que ninguém fique de pé para comer.`, { fx: [{ ouro: -0.2 }], desc: '2 pp' }),
        CANCAO && versos ? P.olhar('cancao', `Ouvir a canção "${CANCAO.n.split('(')[0].trim()}"`, `${versos.replace(/[,;:]?$/, '')}${/[.!?]$/.test(versos) ? '' : '.'} A mesa inteira canta o refrão, e até quem não sabe a letra bate na madeira.`)
          : P.olhar('conversa', 'Sentar na mesa comprida e escutar', carta(k.base, 'pequenas_int', pequenasDe(k)) || 'Ninguém diz nada importante, e é exatamente isso que faz bem.'),
        P.teste('dados', 'Jogar dados com os de casa', { per: 'prestidigitacao', cd: cdDe(k.base) }, { txt: 'Os dados caem do jeito certo, e quem perdeu paga a rodada rindo, que é o único jeito de perder aqui.', fx: [{ ouro: 1 }] }, { txt: 'Os dados caem do jeito deles. Vocês pagam, e ganham em troca um tapinha nas costas e um conselho que não pediram.', fx: [{ ouro: -0.5 }] }, { uma: 1 })
      ];
      if (k.serv.includes('taverna') && !k.base.bairro) ps.push(P.acao('rumores', 'Ouvir os rumores das mesas', 'rumores', 'O que se fala aqui'), P.acao('dormir', 'Pedir um quarto', 'estalagem', 'Descanso longo seguro'));
      return ps;
    },
    nave: k => {
      const ps = [
        P.olhar('rito', 'Fazer o rito, do jeito daqui', carta(k.base, 'rito', (k.base.reino && k.base.reino.ritos) || []) || carta(k.base, 'fe_nave', frases((k.cu.fe && (k.cu.fe.desc || k.cu.fe)) || '')) || 'Ajoelhar, calar e esperar que alguma coisa responda.'),
        P.olhar('ouvir', 'Ouvir o que o sacerdote diz', k.D ? `${primeiras(k.D.desc, 2)} O sacerdote fala de ${k.D.n} como quem fala de um senhor que pode entrar a qualquer momento.` : 'O sacerdote fala da morte como quem fala do tempo: vai chover, vai morrer, é preciso estar pronto.'),
        P.teste('heresia', 'Escutar o que os fiéis cochicham no fundo', { per: 'intuicao', cd: cdDe(k.base) }, { txt: frase(`Entre uma reza e outra, alguém fala baixo de uma heresia: ${minusc(nomeDe(carta(k.base, 'heresia', ((k.base.reino && k.base.reino.heresias) || []).map(h => `${h.n}: ${h.desc}`)) || 'que os deuses não respondem como antes'))}`), fx: [{ xp: 10 }] }, { txt: 'Os cochichos param quando vocês chegam perto. Um velho olha feio e volta a rezar mais alto.' }, { uma: 1 })
      ];
      if (k.serv.includes('templo') && !k.base.bairro) ps.push(P.acao('templo', 'Procurar os sacerdotes', 'templo', 'Cura, purificação e os mortos'));
      const lac = k.base.reino && k.base.reino.lacuna;
      if (lac && lac.onde && k.L.n && lac.onde.includes(k.L.n) && aceita(lac.pista)) ps.push(P.olhar('lacuna', 'Procurar o que foi apagado', lac.pista));
      return ps;
    },
    /* salão: as sentenças só onde há tribunal (capital, palácio, fortaleza); nos outros, a casa e quem manda nela */
    salao: k => {
      const sob = k.base.reino && k.base.reino.soberano;
      const f = faccaoDoReino[reinoId(k.base)];
      const tribunal = ['capital', 'palacio', 'fortaleza'].includes(tipoDe(k.L)) && !k.base.bairro;
      return [
        tribunal ? P.olhar('sentencas', 'Ouvir as sentenças do dia', frase(carta(k.base, 'castigo', castigos(k.cu)) || carta(k.base, 'leis2', k.cu.leis || []) || 'O escrivão lê as sentenças sem levantar os olhos, e cada uma termina do mesmo jeito.'))
          : P.olhar('casa', 'Olhar as paredes da casa', 'Retratos escurecidos de fumaça, um brasão lavado demais e, num canto, o lugar de um quadro que tiraram. Ninguém da casa olha para esse canto.'),
        P.teste('audiencia', tribunal ? 'Pedir audiência' : 'Pedir para falar com quem manda aqui', { per: 'persuasao', cd: cdDe(k.base, tribunal ? 3 : 1) }, { txt: frase(`Depois de horas de espera, alguém ouve o que vocês têm a dizer e anota tudo.${sob && sob.n && sob.n !== 'ninguém' && tribunal ? ` O nome de ${sob.n} é dito três vezes, sempre de cabeça baixa.` : ''}`), fx: f ? [{ rep: f, v: 1 }] : [{ xp: 15 }] }, { txt: 'Ninguém levanta os olhos do livro. "Voltem quando forem alguém."' }, { uma: 1 }),
        P.olhar('corte', tribunal ? 'Olhar a corte' : 'Olhar quem frequenta a casa', carta(k.base, 'vestes', [k.base.reino && k.base.reino.vestes, k.cu.roupas].filter(Boolean).map(s => primeiras(s, 2))) || 'Gente vestida para ser vista, olhando quem a vê.')
      ];
    },
    mercado: k => [P.loja('loja', 'Comprar e vender', (k.L.loja && !k.base.bairro) ? k.L.loja : lojaDoReino[reinoId(k.base)] || 'vila'), P.olhar('prato', `Provar ${minusc(nomeDe(k.prato))}`, k.prato.desc || 'É bom. Não perguntem do que é.', { fx: [{ ouro: -0.1 }], desc: '1 pp' })],
    biblioteca: k => [
      P.olhar('olhar', 'Correr os dedos pelas lombadas', 'Títulos que ninguém lê há gerações, um herbário com as flores ainda dentro e um livro de contas onde a última página tem só uma palavra, riscada tantas vezes que furou o papel.'),
      P.teste('procurar', 'Folhear o que restou', { per: 'historia', cd: cdDe(k.base) }, { txt: frase(carta(k.base, 'lenda_int', [...(k.c.lendas || []), ...(k.cu.lendas || [])]) || 'Entre duas páginas coladas, a história de um lugar que já não existe.'), fx: [{ xp: 15 }] }, { txt: 'As letras estão comidas pela umidade. O que sobrou diz pouco, e diz mal.' }, { uma: 1 })
    ],
    oficina: k => [
      P.olhar('olhar', 'Ver o trabalho de perto', frase(`${cap(carta(k.base, 'oficio', bons(k.cu.oficios || [])) || 'O mestre da casa')} trabalha sem levantar os olhos e explica, sem que ninguém pergunte, por que o jeito daqui é o único jeito certo`)),
      P.teste('procurar', 'Pedir para ajudar no serviço', { per: 'atletismo', cd: cdDe(k.base, -1) }, { txt: 'Uma tarde de força e de poeira. No fim, o mestre paga em moeda e num pão ainda quente.', fx: [{ ouro: 1 }] }, { txt: 'Uma mão no lugar errado, uma engrenagem que não perdoa. O mestre enfaixa o dedo de vocês rindo.', fx: [{ dano: '1d4', t: 'cont' }] }, { uma: 1 })
    ],
    porao: k => [
      P.olhar('olhar', 'Ler as contas riscadas na parede', 'Riscos de quatro em quatro, cortados por um quinto, centenas deles. Alguém contou dias aqui embaixo, e parou no meio de uma conta.'),
      P.teste('procurar', 'Mexer atrás dos barris', { per: 'investigacao', cd: cdDe(k.base) }, { txt: 'Uma tábua solta, uma lata enferrujada, moedas enroladas num pano.', fx: [{ ouro: 2 }] }, { txt: 'Só um ninho de ratos, que não gosta da visita.', fx: [{ dano: '1', t: 'perf' }] }, { uma: 1 })
    ],
    cripta: k => [
      P.olhar('olhar', 'Ler os nomes dos nichos', frase(k.cu.mortos ? primeiras(k.cu.mortos, 1) : 'Os nomes estão gastos, menos um, recente, escrito com uma letra que treme')),
      P.olhar('rito', 'Deixar uma flor seca no nicho sem flor', 'Todos os mortos da casa têm flores, menos um. Vocês deixam a de vocês ali, e o ar da cripta fica, por um momento, menos frio.')
    ]
  };
  /* o texto que acompanha a variante na descrição */
  const INTERIOR_EXTRA = { taverna: k => carta(k.base, 'estalagem', k.cu.estalagem || []), nave: k => (k.D ? primeiras(k.D.desc, 1) : ''), salao: k => carta(k.base, 'leis', k.cu.leis || []) };

  GERAR.interior = (L, base, rng) => {
    const variante = declarada(base, VAR_INTERIOR) || (base.bairro ? INT_BAIRRO[base.bairro] || 'taverna' : INTERIOR[tipoDe(L)] || 'taverna');
    const cu = cultura(base), c = comarca(base);
    const deus = carta(base, 'deus', deuses(base).map(d => JSON.stringify(d)));
    const D = deus ? JSON.parse(deus) : null;
    const prato = pratoDe(base), bebida = bebidaDe(base);
    const k = { L, base, cu, c, D, prato, serv: L.serv || [], bebida: minusc(nomeDe(bebida) || 'aguardente') };
    const desc = [S(carta(base, 'int_' + variante, INTERIOR_TXT[variante] || INTERIOR_TXT.taverna), base, { bebida: k.bebida, deus: D ? `${D.n}, ${D.epiteto}` : 'um deus sem nome' }), INTERIOR_EXTRA[variante] ? INTERIOR_EXTRA[variante](k) : ''].filter(Boolean).join(' ');
    const lugarN = nomeDoBairro(base, L);
    const n = variante === 'taverna' ? (L.estalagem && !base.bairro ? L.estalagem : `A Taverna ${deNome(lugarN)}`) : variante === 'oficina' && tipoDe(L) === 'moinho' ? 'O Moinho por Dentro' : variante === 'nave' && base.bairro ? `O Templo Maior ${deNome(L.n)}` : S(INTERIOR_N[variante], { ...base, lugar: { n: lugarN } });
    const pontos = [...PONTOS_INTERIOR[variante](k), P.descanso('pausa')];
    return { n, chamada: variante === 'taverna' ? `Entrar ${emArtigo(n)}` : INTERIOR_CHAMADA[variante], estrato: 'interior', variante,
      txt: { desc, gente: variante === 'taverna' ? frase(`Gente de ${povo(base)}: ${minusc(carta(base, 'aparencia', cu.aparencia || []) || 'cansada, desconfiada e gentil, nessa ordem')}`) : undefined, sentidos: INTERIOR_SENTIDOS[variante](k) },
      pontos, musica: INTERIOR_MUSICA[variante] || 'interior', luz: 'penumbra', perigo: 0, fundo: fundoSpec(base, 'interior', variante) };
  };

  /* ---------- subsolo: o que revirar e o terceiro ponto POR VARIANTE (ids revirar, ar e oferenda/escutar) ---------- */
  const REVIRAR = {
    catacumba: ['Revirar os nichos', 'investigacao', 'Num nicho sem tábua, alguém foi enterrado com as economias. Os mortos não reclamam, ou não reclamam ainda.', 'A mão encontra alguma coisa que se mexe. Vocês puxam o braço depressa, mas não depressa o bastante.', 'perf'],
    ossuario: ['Remexer na caixa dos dedos', 'investigacao', 'Entre falanges e unhas, três anéis que ninguém tirou. O ossuário inteiro parece olhar para a mão de quem pega.', 'Uma pilha de crânios desaba, e um deles morde, por reflexo ou por raiva.', 'perf'],
    cripta: ['Procurar entre os nichos dos sacerdotes', 'religiao', 'Debaixo da almofada de pedra de um sacerdote, uma bolsa de oferendas que nunca foi entregue.', 'O nicho estava selado por um motivo. O que sai dele é só ar, mas um ar que queima a garganta.', 'necro'],
    esgoto: ['Revirar o que a água trouxe', 'investigacao', 'Entre trapos e ossos de bicho, uma bolsa de couro inchada de água. Dentro, moedas e um dente de ouro.', 'Um rato do tamanho de um gato defende o que é dele.', 'perf'],
    mina: ['Procurar veio no entulho', 'investigacao', 'No entulho, pedaços de prata que os condenados esconderam e não voltaram para buscar.', 'Uma viga cede, e a pedra cai antes do aviso.', 'cont'],
    cisterna: ['Mergulhar o braço na água parada', 'atletismo', 'No fundo, entre lodo e moedas de desejo, uma bolsa amarrada a uma pedra, que alguém escondeu e não voltou para pegar.', 'A água é mais funda e mais fria do que parecia, e alguma coisa lá embaixo também tem braço.', 'frio'],
    camara: ['Examinar as pinturas da parede', 'historia', 'As pinturas contam, em ocre e fuligem, uma procissão que desce para debaixo da terra. No fim dela, alguém deixou uma oferenda de cobre que ainda está ali.', 'Um pedaço da parede se solta com a pintura, e com ela a poeira de séculos, direto nos olhos.', 'cont'],
    raizes: ['Procurar entre as raízes', 'natureza', 'Numa dobra de raiz, seiva endurecida em lágrimas douradas, que os boticários pagam bem.', 'A raiz aperta de volta, devagar, como quem experimenta.', 'cont'],
    gruta: ['Procurar na linha da maré', 'sobrevivencia', 'A maré deixa de tudo: uma bota, uma faca, um cofre pequeno de madeira inchada com moedas de três impérios.', 'A onda volta antes da hora e leva alguém de encontro à pedra.', 'cont'],
    gelo: ['Quebrar o gelo onde há alguma coisa presa', 'atletismo', 'O gelo cede e devolve uma bolsa, intacta como no dia em que caiu, e a mão que a segurava, que vocês deixam onde está.', 'O frio entra pelas luvas e não sai mais o dia inteiro.', 'frio'],
    masmorra: ['Revistar as celas', 'investigacao', 'Num buraco da parede de uma cela, o que um preso juntou para pagar a saída e não chegou a usar.', 'Uma grade cai do teto como uma guilhotina enferrujada.', 'cort'],
    porao: ['Mexer atrás dos barris', 'investigacao', 'Atrás dos barris, uma tábua solta e, embaixo, moedas enroladas num pano.', 'Só um ninho de ratos, que não gosta da visita.', 'perf']
  };
  /* com mortos, a oferenda; sem mortos, escutar o lugar (id escutar) */
  const TERCEIRO = {
    esgoto: ['escutar', 'Escutar a cidade por cima', 'Por cima da abóbada passa a cidade inteira: carroças, sinos, uma briga, uma criança cantando. Daqui de baixo, tudo parece longe e pequeno.'],
    mina: ['escutar', 'Escutar a picareta que ninguém usa', 'Muito longe, no fundo da galeria, uma picareta bate na pedra, para, e bate de novo. Ninguém do turno está lá.'],
    cisterna: ['escutar', 'Medir a marca da última enchente', 'A marca mais alta está acima da cabeça de vocês, e há unhadas na pedra, logo abaixo dela.'],
    raizes: ['escutar', 'Encostar a mão na raiz', 'A raiz é quente e pulsa devagar, no ritmo de um coração muito maior que qualquer bicho.'],
    gruta: ['escutar', 'Ouvir a maré respirar', 'A cada onda a gruta enche os pulmões de pedra e solta o ar pela fenda, com um som que os pescadores chamam de reza do fundo.'],
    gelo: ['escutar', 'Olhar os rostos no gelo', 'Rostos parados dentro do gelo, de olhos abertos, todos virados para a mesma direção: para cima.'],
    masmorra: ['escutar', 'Ler o que os presos riscaram', 'Nomes, dias, um desenho de casa, uma reza pela metade e, na cela do fundo, só uma palavra repetida: amanhã.'],
    porao: ['escutar', 'Bater nas tábuas do chão', 'Uma tábua soa oca. Por baixo, nada além de terra, mas alguém já bateu nessa mesma tábua antes, muitas vezes.']
  };
  const SUBSOLO_CHEIRO = { esgoto: 'merda, ferrugem e vela', raizes: 'seiva e terra podre', mina: 'pedra quebrada e óleo de lamparina', cisterna: 'água parada e limo', gruta: 'sal, alga e peixe morto', gelo: 'nada, o frio leva o cheiro', masmorra: 'palha podre e ferro' };

  GERAR.subsolo = (L, base, rng) => {
    let variante = declarada(base, VAR_SUBSOLO);
    if (!variante) {
      variante = base.bairro ? SUB_BAIRRO[base.bairro] || 'esgoto' : SUBSOLO[tipoDe(L)] || 'catacumba';
      if (!base.bairro && SUBSOLO_REG[base.reg] && ['catacumba', 'gruta', 'porao', 'camara'].includes(variante) && !L.mas) variante = SUBSOLO_REG[base.reg];
    }
    const cu = cultura(base), c = comarca(base);
    const abismoId = `${base.id}/abismo`;
    const temAbismo = !base.bairro && AMB.existe(abismoId);
    const cidade = !base.bairro ? cidadeDoBaixo(base) : null;
    const nomeLugar = nomeDoBairro(base, L);
    const mortos = ['catacumba', 'ossuario', 'cripta'].includes(variante) && cu.mortos ? primeiras(cu.mortos, 1) : '';
    const desc = [S(carta(base, 'sub_' + variante, SUBSOLO_TXT[variante] || SUBSOLO_TXT.catacumba), base), mortos].filter(Boolean).join(' ');
    const pontos = [];
    if (L.mas && !base.bairro) pontos.push(P.acao('masmorra', `Explorar: ${L.mas.n}`, 'masmorra', `Masmorra · nível ${L.mas.nv}+ · ${L.mas.salas} salas`, { k: 'mas' }));
    const R = REVIRAR[variante] || REVIRAR.catacumba;
    pontos.push(P.teste('revirar', R[0], { per: R[1], cd: cdDe(base) }, { txt: R[2], fx: [{ ouro: 3 + nvDe(base) * 2 }] }, { txt: R[3], fx: [{ dano: '1d6', t: R[4] }] }, { uma: 1 }));
    /* a corrente de ar: onde há fundo, é ela que o descobre (a flag de revelação do abismo, ADR 0010) */
    if (temAbismo) {
      const flag = AMB.revelaDe(abismoId);
      const ent = cidade ? (cidade.entradas || []).find(e => e && e.local === base.lugarId) : null;
      const pista = cidade ? 'A corrente vem de baixo, de mais fundo, e traz cheiro de gente, de fumaça e de comida.' : 'A corrente vem de baixo, de mais fundo do que qualquer cova, e é quente.';
      if (flag && flag.startsWith('amb_rev_')) pontos.push(P.teste('ar', 'Seguir a corrente de ar', { per: 'percepcao', cd: cdDe(base) }, { txt: frase(`${pista} Há uma passagem${ent && ent.como ? `, ${ent.como}` : ''}, e agora vocês sabem onde ela fica`), fx: [{ flag }] }, { txt: 'A corrente some entre as pedras antes de dizer de onde vem. Talvez outra hora, com mais calma.' }));
      else pontos.push(P.olhar('ar', 'Seguir a corrente de ar', `${pista} De onde, exatamente, ela não conta.`));
    } else pontos.push(P.olhar('ar', 'Seguir a corrente de ar', 'A corrente termina numa parede de pedra fria, onde alguém riscou uma porta a carvão. Só o desenho.'));
    const T = TERCEIRO[variante];
    pontos.push(T ? P.olhar(T[0], T[1], T[2]) : P.olhar('oferenda', 'Deixar uma oferenda aos mortos', frase(carta(base, 'rito_mortos', [c.santo && c.santo.rito, ...((base.reino && base.reino.ritos) || [])].filter(Boolean)) || 'Uma moeda, um nome dito baixo e as costas viradas para o escuro, que é como se faz.')));
    return { n: S(SUBSOLO_N[variante] || SUBSOLO_N.catacumba, { ...base, lugar: { n: nomeLugar } }), chamada: SUBSOLO_CHAMADA[variante] || 'Descer', estrato: 'subsolo', variante,
      txt: { desc, clima: ['Uma gota cai em algum lugar, e depois outra.', 'O ar muda de cheiro, como se alguém tivesse aberto uma porta lá adiante.', 'A tocha se inclina para o fundo, sozinha.'], sentidos: { cheiro: SUBSOLO_CHEIRO[variante] || 'terra fria e coisa velha', som: 'pingos, ecos e, às vezes, outra coisa', luz: 'só a que vocês trouxerem' } },
      pontos, encontros: encontrosDaRegiao(base).slice(0, 4), musica: L.mas && !base.bairro ? 'masmorra' : 'subsolo', luz: 'trevas', perigo: L.mas ? 2 : 1, fundo: fundoSpec(base, 'subsolo', SUBSOLO_FUNDO[variante] || variante) };
  };

  /* sociedades que o gerado só mostra veladas (rumor, marca, vigília): nunca o nome nem o rito; as cenas delas são de quem escreve a trama */
  const VELADAS = {
    luz_tripla: [
      ['Reparar em quem tem os olhos pintados', 'Num canto da feira, uma mulher reza de olhos fechados, e sobre as pálpebras alguém pintou dois olhos abertos. Quando percebe que vocês olham, cantarola três notas iguais, baixinho, e vai embora sem pressa.'],
      ['Seguir a cantoria que vem de uma galeria', 'Três notas, sempre as mesmas, repetidas por vozes que não se veem. Quando vocês chegam à boca da galeria, ela está vazia, e no chão há três velas acesas em fila, a do meio maior.'],
      ['Perguntar pela vigília da madrugada', 'Ninguém responde. Um velho só toca a própria pálpebra com a ponta do dedo, como quem pede silêncio, e muda de assunto para o preço do pão.']
    ]
  };
  const NOMES_VELADOS = /Luz Tripla|Três Vozes/i;

  GERAR.abismo = (L, base, rng) => {
    const cidade = cidadeDoBaixo(base);
    if (cidade) {
      const ent = (cidade.entradas || []).find(e => e && e.local === base.lugarId) || {};
      const amb = cidade.ambiente || {};
      const todas = (cidade.sociedades || []).map(id => sociedadeDe(base, id)).filter(Boolean);
      const socs = todas.filter(s => !s.provisorio && !VELADAS[s.id]);
      const velada = Object.keys(VELADAS).find(id => todas.some(s => s.id === id) || ((sociedadeDe(base, id) || {}).cidades || []).includes(cidade.id));
      const lugares = (cidade.lugares || []).filter(l => l && aceita(`${l.n} ${l.desc}`) && !NOMES_VELADOS.test(`${l.n} ${l.desc}`));
      const pontos = [];
      for (const s of cartas(base, 'soc', socs.map(s => s.id), 2).map(id => socs.find(s => s.id === id))) {
        const sinal = bons(s.sinais || [])[0];
        const ofer = bons(s.oferece || []).slice(0, 2).join(' e ');
        pontos.push(P.teste(`soc_${s.id}`, `Procurar ${suave(minusc(s.n))}`, { per: 'intuicao', cd: cdDe(base, 1) },
          { txt: [aceita(s.simbolo || '') ? frase(`O símbolo é ${minusc(s.simbolo)}`) : '', sinal ? frase(`O sinal, para quem sabe: ${sinal.replace(/[.]$/, '')}`) : '', s.lider && s.lider.n && aceita(s.lider.jeito || '') ? frase(`Quem fala pelo grupo é ${s.lider.n}, ${minusc(s.lider.jeito)}`) : '', ofer ? frase(`Oferecem ${ofer}, e cobram caro`) : ''].filter(Boolean).join(' '), fx: [{ rep: `soc_${s.id}`, v: 1 }] },
          { txt: 'Vocês fazem o sinal errado na porta errada. A conversa acaba antes de começar, e duas pessoas passam a seguir vocês de longe.' }, { uma: 1 }));
      }
      for (const l of cartas(base, 'lugbaixo', lugares.map(l => l.id), 2).map(id => lugares.find(l => l.id === id))) pontos.push(P.olhar(`lug_${l.id}`, `Ir até ${l.n}`, `${cap(l.n)}: ${l.desc}.`));
      const merc = bons(cidade.mercado || []).filter(m => !NOMES_VELADOS.test(m)).slice(0, 4);
      if (merc.length) pontos.push(P.olhar('feira', 'Andar pela feira funda', `Vende-se aqui ${merc.join(', ')}. Ninguém grita o preço; diz-se no ouvido.`));
      if (velada) { const v = carta(base, 'velada', VELADAS[velada].map(x => JSON.stringify(x))); if (v) { const [t, txt] = JSON.parse(v); pontos.push(P.olhar('velado', t, txt)); } }
      const best = ((cidade.perigo && cidade.perigo.best) || []).filter(m => existeMonstro(base, m));
      return {
        n: suave(cidade.n), chamada: ent.como ? `Descer mais, ${limpa(ent.como).split(',')[0]}` : 'Descer mais', estrato: 'abismo', variante: 'cidade',
        txt: { desc: bons(frases(cidade.desc)).slice(0, 3).join(' ') || 'Uma cidade que os mapas não desenham.', clima: bons([amb.luz && `A luz aqui é ${amb.luz}.`, amb.lei && `A lei daqui: ${amb.lei}.`]).filter(Boolean), sentidos: { luz: aceita(amb.luz || '') ? amb.luz : 'pouca, e emprestada', cheiro: aceita(amb.comida || '') ? `de ${amb.comida}` : 'de fumaça e gente', som: 'vozes baixas e negócios fechados no ouvido' }, gente: frase(`Paga-se em ${aceita(amb.moeda || '') ? amb.moeda : 'favores'}${aceita(amb.governo || '') && amb.governo ? `, e quem manda é ${amb.governo}` : ''}`) },
        acesso: { teste: { per: 'furtividade', cd: cdDe(base, 2), quem: 'grupo' }, fechado: frase(`A passagem, ${ent.como || 'aqui embaixo'}, é vigiada lá de baixo: um assobio, uma lamparina que se apaga. Quem desce sem saber os sinais desce como presa, e é melhor descer sem ser visto`) },
        pontos, encontros: best.slice(0, 4).map((m, i) => ({ p: i ? 1 : 2, g: [[m, 1 + (i % 2)]] })), sociedade: socs[0] ? socs[0].id : undefined, musica: 'abismo', luz: 'penumbra', perigo: 2, fundo: fundoSpec(base, 'abismo', 'cidade')
      };
    }
    const F = fundoDe(base);
    return {
      n: F.n, chamada: 'Descer mais, até onde a escada acaba', estrato: 'abismo', variante: rng() < 0.5 ? 'escadaria' : 'templo',
      txt: { desc: F.desc, clima: ['O calor sobe pelas solas das botas.', 'Um som de respiração, enorme e lento, que pode ser vento.', 'A chama da tocha fica pequena e azul.'], sentidos: { som: 'algo grande respirando muito longe', cheiro: 'metal velho e pedra quente', luz: 'nenhuma que venha de baixo' } },
      acesso: { teste: { per: 'atletismo', cd: cdDe(base, 2) }, fechado: 'A descida é uma parede de pedra lisa e úmida. Sem corda, sem mão firme ou sem coragem, o fundo fica para outro dia.' },
      pontos: [
        P.olhar('escutar', 'Encostar o ouvido na pedra', 'Por baixo de tudo, devagar como as estações, alguma coisa respira. Vocês ficam muito tempo sem dizer nada, e quando falam, falam baixo.'),
        P.teste('ultimo', 'Descer até o último degrau', { sv: 'sab', cd: cdDe(base, 2) }, { txt: 'No último degrau vocês param, e o escuro para junto, como um bicho que não sabe se vocês são presa. Voltar dali é a coisa mais difícil que já fizeram, e vocês voltam.', fx: [{ xp: 25 * Math.max(1, nvDe(base)) }] }, { txt: 'As pernas não obedecem. Alguém do grupo sobe de costas, sem tirar os olhos do fundo, e não dorme direito por dias.', fx: [{ cond: 'amedrontado' }] }, { uma: 1 }),
        P.olhar('marca', 'Riscar uma marca na parede', 'Há outras marcas ali: riscos, nomes, datas que não fazem sentido, uma mão pequena em fuligem. A de vocês fica junto, e é a mais funda.')
      ],
      musica: 'abismo', luz: 'trevas', perigo: 1, encontros: encontrosDaRegiao(base).slice(-2), fundo: fundoSpec(base, 'abismo', 'escadaria')
    };
  };

  /* ======================================================================
     Níveis: mundo, reino, região, comarca, lugar e bairro
     ====================================================================== */
  const MUNDO_TXT = 'Os cinco reinos discordam sobre quase tudo, mas os cinco desenham o mundo de cima para baixo: em cima, os céus dos deuses; no meio, a terra dos vivos, sem chão firme desde a noite em que tudo tremeu; embaixo, os mortos; e mais embaixo ainda, o que ninguém desenha.';
  const doisPontos = (a, b) => [a, b].filter(Boolean).length >= 2 ? [a, b].filter(Boolean) : [a || b, P.olhar('silencio', 'Ficar em silêncio um instante', 'Às vezes é o melhor que se pode fazer com um lugar.')].filter(Boolean);
  NIVEL.mundo = () => ({ n: 'Vaelmor', txt: { desc: MUNDO_TXT }, pontos: doisPontos(P.olhar('ceus', 'Lembrar os céus dos reinos', 'A abóbada de ferro rebitada de estrelas, o avesso do espelho, a copa da árvore do mundo, o mar de cima cuja espuma é a chuva, os nove terraços de jade.'), P.olhar('baixo', 'Lembrar o que se diz do fundo', 'Todos os mitos têm, no fundo, um velho dourado que veio antes dos deuses e foi posto para baixo por eles. Os povos acham que são cinco histórias diferentes.')), musica: 'viagem' });
  NIVEL.reino = (base, rng) => {
    const r = base.reino;
    if (!r) {
      return { n: 'Terras sem reino', txt: { desc: 'A Marca de Brumafunda, onde as quatro estradas dos impérios se cruzam debaixo da forca de quatro braços, e o Limiar, a cratera que todos os mapas deixam em branco. Ninguém manda aqui de verdade, e por isso sobrevive aqui o que os impérios queimam.' }, pontos: doisPontos(P.olhar('marca', 'Lembrar a lei da Marca', 'Na Marca se reza na capela que estiver mais perto e se jura pelos deuses de quem estiver passando.'), P.olhar('limiar', 'Lembrar o que se diz do Limiar', 'Os velhos dizem que ali algo foi cortado, e que o corte nunca fechou.')), musica: 'viagem', fundo: { reg: 'brumafunda', tipo: 'forca', local: 'encruzilhada', semente: base.id } };
    }
    const cap0 = r.capital && base.dados.lugar(r.capital);
    const saud = bons(r.saudacoes || []).map(s => fala(s).fala);
    const deusesV = (r.deuses || []).filter(d => d && aceita(`${d.n} ${d.epiteto} ${d.dominio}`));
    const cuCor = base.dados.cultura(r.coracao) || {};
    const leis = bons(cuCor.leis || []).slice(0, 3);
    return {
      n: r.n, chamada: `Entrar no ${r.n}`,
      txt: { desc: frase(bons(frases(r.resumo || '')).join(' ')), clima: bons(r.ditados || []).map(s => fala(s).fala), gente: saud.length ? `Saúda-se assim: "${saud[0]}"` : undefined },
      macro: { titulo: r.titulo, emblema: aceita(r.emblema || '') ? r.emblema : '', soberano: r.soberano && r.soberano.n !== 'ninguém' ? `${r.soberano.n}, ${r.soberano.titulo}` : 'o trono está vazio', saudacoes: saud, leis, deuses: deusesV.slice(0, 6).map(d => ({ n: d.n, epiteto: d.epiteto, dominio: d.dominio, chefe: !!d.chefe })), cores: r.cores || [], capital: r.capital || null, arquitetura: aceita(r.arquitetura || '') ? primeiras(r.arquitetura, 1) : '' },
      pontos: doisPontos(P.olhar('ditado', 'Lembrar um ditado daqui', fala(carta(base, 'ditado', r.ditados || []) || '').fala || 'Nada que se diga em voz alta.'), P.olhar('lenda', 'Lembrar uma lenda daqui', carta(base, 'lenda_reino', r.lendas || []))),
      musica: 'viagem',
      fundo: cap0 ? { reg: cap0.reg, tipo: 'cidade', local: r.capital, x: cap0.x, y: cap0.y, semente: base.id } : { reg: r.coracao, tipo: 'templo', semente: base.id }
    };
  };
  NIVEL.reg = base => {
    const R = base.regiao || {}, cu = cultura(base);
    return { n: R.n || base.reg, txt: { desc: bons(frases(R.desc || '')).join(' ') || R.n, clima: bons(R.clima || []) }, pontos: doisPontos(P.olhar('proverbio', 'Lembrar um provérbio daqui', fala(carta(base, 'prov', cu.proverbios || []) || '').fala), P.olhar('lenda', 'Lembrar uma lenda daqui', carta(base, 'lenda_reg', cu.lendas || []))), musica: 'viagem', fundo: { reg: base.reg, tipo: 'estrada', semente: base.id } };
  };
  NIVEL.com = base => {
    const c = comarca(base);
    return { n: c.n || base.comarcaId, txt: { desc: bons(frases(c.resumo || '')).slice(0, 3).join(' ') || c.n, clima: bons(c.estrada || []).slice(0, 4), gente: c.senhor ? frase(`Manda aqui ${c.senhor.n}, ${c.senhor.titulo}`) : undefined }, pontos: doisPontos(P.olhar('costume', 'Lembrar um costume daqui', carta(base, 'costume', c.costumes || [])), P.olhar('lenda', 'Lembrar uma lenda daqui', carta(base, 'lenda_com', c.lendas || []))), musica: 'viagem', fundo: c.centro ? { reg: c.reg, tipo: 'estrada', x: c.centro[0], y: c.centro[1], comarca: base.comarcaId, semente: base.id } : undefined };
  };
  /* a história de uma cidade, vila ou capital, montada com o que a comarca, a cultura e o reino contam */
  function historiaDe(base, rng) {
    const L = base.lugar, c = comarca(base), cu = cultura(base);
    const lendas = bons([...(c.lendas || []), ...(cu.lendas || []), ...((L.capital && base.reino && base.reino.lendas) || [])]);
    const fundacao = carta(base, 'fundacao', lendas) || frase(`${L.n} nasceu onde a estrada precisava parar`);
    const segredo = carta(base, 'segredo', lendas.filter(x => x !== fundacao)) || 'Ninguém conta o segredo do lugar para gente de fora, e é por isso que ele continua segredo.';
    const ferida = frase(bons(frases(c.conflito || ''))[0] || bons(frases((base.regiao && base.regiao.desc) || ''))[1] || 'A última cheia levou mais do que deveria');
    const agora = frase(bons([c.lei, ...(cu.leis || [])])[posicao(base) % Math.max(1, bons([c.lei, ...(cu.leis || [])]).length)] || L.desc);
    const nomes = (cu.nomes && typeof cu.nomes === 'object') ? cu.nomes : {};
    const m = bons(nomes.m || []), f = bons(nomes.f || []);
    const oficios = bons(cu.oficios || []);
    const gente = [];
    if (c.senhor && c.senhor.n && aceita(c.senhor.desc || '')) gente.push({ n: c.senhor.n, papel: c.senhor.titulo || 'senhor da comarca', quer: carta(base, 'quer_s', QUER), teme: carta(base, 'teme_s', TEME) });
    for (let k = 0; gente.length < 3 && k < 4; k++) {
      const fem = (posicao(base) + k) % 2 === 0;
      const n = carta(base, fem ? 'nome_f' : 'nome_m', fem ? f : m, k) || (fem ? 'Benta' : 'Bento');
      if (gente.some(g => g.n === n)) continue;
      gente.push({ n, papel: minusc(carta(base, 'oficio', oficios, k) || (fem ? 'estalajadeira' : 'coveiro')), quer: carta(base, 'quer', QUER, k + 1), teme: carta(base, 'teme', TEME, k + 1) });
    }
    return { fundacao: frase(fundacao), ferida, agora, segredo: frase(`Contam baixo, e só entre os de casa: ${minusc(segredo)}`), quem: gente };
  }
  NIVEL.lug = (base, rng) => {
    const L = base.lugar;
    if (!L) return null;
    const t = tipoDe(L), c = comarca(base), cu = cultura(base);
    const saud = carta(base, 'saud_lug', cu.saudacoes || []);
    const out = {
      n: L.n, txt: { desc: limpa(L.desc) || L.n, clima: bons((base.regiao && base.regiao.clima) || []) },
      pontos: [
        P.olhar('ruas', ['cidade', 'capital', 'vila', 'aldeia', 'porto'].includes(t) ? 'Andar pelas ruas sem pressa' : 'Andar em volta, sem pressa', carta(base, 'pequenas_lug', [...(c.pequenas || []), ...(cu.pequenas || [])]) || 'Nada acontece, e isso já é alguma coisa por aqui.'),
        P.olhar('conversa', `Puxar conversa com ${povo(base)}`, saud ? `"${fala(saud).fala}"${fala(saud).nota ? ` (${fala(saud).nota})` : ''} ${carta(base, 'costume_lug', c.costumes || []) || ''}` : (carta(base, 'costume_lug', c.costumes || []) || 'Respondem curto, mas respondem.'))
      ],
      musica: { capital: 'cidade', cidade: 'cidade', vila: 'cidade', aldeia: 'cidade', porto: 'cidade', templo: 'templo', santuario: 'templo', palacio: 'palacio', fortaleza: 'palacio', masmorra: 'masmorra' }[t] || 'explorar',
      fundo: { reg: L.reg, tipo: tipoFundo(L), estrato: 'superficie', local: base.lugarId, comarca: base.comarcaId, x: L.x, y: L.y, semente: base.lugarId }
    };
    if (['cidade', 'vila', 'capital'].includes(t)) out.historia = historiaDe(base, rng);
    return out;
  };
  NIVEL.bairro = (base, rng) => {
    const L = base.lugar;
    if (!L) return null;
    const kind = base.bairro, rk = reinoId(base) || 'marca';
    const cu = cultura(base), c = comarca(base);
    const n = (BAIRRO_N[rk] && BAIRRO_N[rk][kind]) || `O Bairro ${cap(kind)}`;
    const prato = pratoDe(base);
    const arq = base.reino && base.reino.arquitetura ? carta(base, 'arq', frases(base.reino.arquitetura)) : cu.arquitetura ? primeiras(cu.arquitetura, 1) : '';
    const desc = [S(carta(base, 'bairro_' + kind, BAIRRO_TXT[kind] || BAIRRO_TXT.mercado), base, { prato: minusc(nomeDe(prato)) }), arq].filter(Boolean).join(' ');
    const f = faccaoDoReino[rk];
    const serv = L.serv || [];
    const POR = {
      mercado: () => [P.loja('loja', 'Comprar e vender', L.loja || lojaDoReino[rk] || 'vila', 'Barracas, balanças e regateio'), P.teste('regatear', 'Regatear com um mascate de fora', { per: 'persuasao', cd: cdDe(base) }, { txt: 'O mascate ri, xinga a mãe de vocês com carinho e baixa o preço de uma poção até quase de graça.', fx: [{ ouro: -0.5 }, { item: 'pocao' }] }, { txt: 'O mascate ri mais alto ainda e não baixa nada. Pelo menos o riso foi de graça.' }, { uma: 1 }), P.olhar('provar', `Provar ${minusc(nomeDe(prato))}`, prato.desc || 'Quente, gordo e bom.', { fx: [{ ouro: -0.1 }], desc: '1 pp' })],
      templos: () => { const d = carta(base, 'deus_b', deuses(base).map(x => JSON.stringify(x))); const D = d ? JSON.parse(d) : null; return [P.olhar('pregacao', 'Ouvir a pregação da escadaria', D ? `${primeiras(D.desc, 1)} O pregador fala de ${D.n} com a voz rouca de quem fala o dia inteiro.` : 'O pregador fala da morte que é uma só, e da paciência dos mortos.'), P.olhar('oferenda', 'Deixar uma oferenda', carta(base, 'rito_b', (base.reino && base.reino.ritos) || []) || 'Uma moeda na tigela, um nome dito baixo.', { fx: [{ ouro: -0.1 }] }), ...(serv.includes('templo') ? [P.acao('templo', 'Procurar os sacerdotes', 'templo', 'Cura, purificação e os mortos')] : [])]; },
      nobre: () => [P.teste('audiencia', 'Bater à porta de uma casa nobre', { per: 'persuasao', cd: cdDe(base, 3) }, { txt: 'Um criado de luvas escuta, some lá dentro e volta com um recado: a casa se lembra de quem é útil.', fx: f ? [{ rep: f, v: 1 }] : [{ xp: 15 }] }, { txt: 'A porta abre uma fresta e fecha. Do outro lado, alguém ri.' }, { uma: 1 }), P.olhar('desfile', 'Ver passar o cortejo de uma casa', carta(base, 'vestes_b', [base.reino && base.reino.vestes, cu.roupas].filter(Boolean).map(s => primeiras(s, 2))) || 'Liteiras, guardas e um cheiro de perfume caro por cima do cheiro da rua.')],
      cortico: () => [P.olhar('pao', 'Dividir o pão com quem pede', 'Uma velha aceita o pão, parte em três e devolve um pedaço, porque aqui ninguém come sozinho. Depois conta, de graça, quem anda roubando quem no bairro.', { fx: [{ ouro: -0.05 }] }), P.teste('ladrao', 'Seguir um batedor de carteiras', { per: 'percepcao', cd: cdDe(base) }, { txt: 'O ladrão leva vocês sem saber até o esconderijo da quadrilha, e um deles paga para vocês esquecerem o caminho.', fx: [{ ouro: 2 }] }, { txt: 'O ladrão some num beco e, quando vocês percebem, alguém do grupo está mais leve.', fx: [{ ouro: -1 }] }, { uma: 1 }), P.olhar('ouvir', 'Escutar a conversa das janelas', carta(base, 'pequenas_b', [...(c.pequenas || []), ...(cu.pequenas || [])]) || 'Brigas, risos, uma canção de ninar desafinada.')],
      execucao: () => [P.olhar('sentenca', 'Assistir à sentença do dia', frase(carta(base, 'castigo_b', castigos(cu)) || carta(base, 'leis_b', cu.leis || []) || 'O carrasco cumpre o que mandaram, e a praça aplaude por medo de não aplaudir.')), P.olhar('fianca', 'Pagar a fiança de um condenado', 'O escrivão conta as moedas duas vezes, risca um nome e solta um homem que não acredita. Ele beija a mão de vocês e corre sem olhar para trás.', { fx: [{ ouro: -2 }, { rep: 'povo', v: 1 }], desc: '2 po', uma: 1 })],
      portao: () => [P.olhar('editos', 'Ler os editos pregados na porta', frase(bons(cu.leis || []).slice(posicao(base) % 3, posicao(base) % 3 + 2).join(' ') || 'Editos por cima de editos, alguns com a tinta ainda fresca.')), P.olhar('guarda', 'Molhar a mão do guarda para saber quem entrou', frase(`O guarda guarda a moeda e a voz. Depois conta ${minusc(carta(base, 'pequenas_p', [...(c.pequenas || []), ...(cu.pequenas || [])]) || 'que gente estranha entrou ontem e não saiu')}`), { fx: [{ ouro: -0.2 }] })],
      porto: () => [P.olhar('pescadores', 'Ouvir os pescadores remendando as redes', carta(base, 'pequenas_porto', [...(c.pequenas || []), ...(cu.pequenas || [])]) || 'Falam de peixe, de tempo e de quem não voltou.'), P.olhar('barcos', 'Ver os barcos chegarem', 'Os barcos entram com a maré, pesados de peixe e de silêncio. Um deles traz um caixão amarrado no convés, e ninguém do cais pergunta de quem é.')]
    };
    const pontos = (POR[kind] || POR.mercado)();
    if (pontos.length < 2) pontos.push(P.descanso('pausa'));
    return { n, chamada: `Andar até ${minusc(n)}`, variante: kind, txt: { desc, clima: bons((base.regiao && base.regiao.clima) || []).slice(0, 3), gente: frase(`${cap(povo(base))}: ${minusc(carta(base, 'aparencia_b', cu.aparencia || []) || 'gente de todo tipo')}`) }, pontos, musica: 'cidade', fundo: { reg: L.reg, tipo: tipoFundo(L), estrato: 'bairro', variante: kind, local: base.lugarId, comarca: base.comarcaId, x: L.x, y: L.y, semente: base.id } };
  };

  /* ======================================================================
     Fonte gerada (prioridade 10): despacho por tipo de nó
     ====================================================================== */
  const limpo = (parcial, base) => (parcial ? higiene(parcial, base.lugar ? [base.lugar.n, base.lugar.estalagem, base.lugar.desc] : []) : parcial);
  const gerada = {
    nome: 'gerada', prioridade: 10,
    de(id, base) {
      const rng = AMB.gerador(base.semente);
      if (base.tipo === 'estrato') {
        if (!base.estratoDef || !base.lugar) return null;
        return limpo(base.estratoDef.gerar(base.lugar, base, rng), base);
      }
      const f = NIVEL[base.tipo];
      return f ? limpo(f(base, rng), base) : null;
    },
    filhos(id, base) {
      if (base.tipo !== 'lug' || !base.lugar) return null;
      const t = tipoDe(base.lugar);
      const bs = (BAIRROS[t] || []).slice();
      if (bs.length && temCais(base.lugar)) bs.unshift('porto');
      return bs.map(b => `${id}/b:${b}`);
    }
  };

  return { estratos, gerada, regras, politica, GERAR, NIVEL, tabelas: { ALTO, INTERIOR, SUBSOLO, BAIRROS, BAIRRO_ESTRATOS, tipoDe, cidadeBaixo, temCais } };
})();
