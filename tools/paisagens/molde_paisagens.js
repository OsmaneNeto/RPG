/* Crônicas de Vaelmor — PAISAGENS_REAIS: pinturas e gravuras de mestres em domínio público (ou CC0)
   como fundo de cada lugar, estrada, estrato e cena. O AMBIENTE mostra a imagem com zoom lento
   (Ken Burns) centrado em `foco`, névoa, partículas e o tom da hora por cima; o desenho por código
   (js/fundos.js) fica só como reserva.

   ARQUIVO GERADO por tools/paisagens/montar.py a partir de tools/paisagens/escolhas.py e deste
   molde (tools/paisagens/molde_paisagens.js). Não edite à mão: mude as escolhas e rode
   `py -3 -I tools/paisagens/montar.py`. Créditos em docs/CREDITOS_PAISAGENS.md.

     PAISAGENS_REAIS.de({ reg, tipo, estrato, variante, bioma, local, comarca, hora, semente })
       -> { src, foco: [fx, fy], credito: { autor, obra, ano, fonte, licenca }, part, nevoa, tom,
            id, nivel, chave, noite } | null
       `noite: true` marca pintura que já é noturna (luar, incêndio na noite): com hora 'noite' o
       escolhedor prefere essas entre as candidatas do mesmo nível; de dia, prefere as outras.
     PAISAGENS_REAIS.cobertura() -> contagens por região, tipo e estrato

   Prioridade da escolha: o id exato do local; (região, estrato/variante); (região, tipo);
   (reino da região, tipo); (tipo genérico); e, por fim, null. Os tipos que não têm imagem própria
   caem no parente mais próximo (ALIAS), sempre dentro do mesmo nível antes de subir de nível.
   Céu, alto, interior, subsolo e abismo só recebem pintura do próprio estrato (região, reino ou
   genérica); sem ela, null. O bairro é superfície: sem pintura própria, segue para o tipo.
   Entre várias candidatas a escolha é determinística: hash FNV-1a da semente (ou do local) com a
   chave pedida, para variar entre lugares vizinhos sem sortear nada.
   Script clássico, sem dependências: carrega no Node (vm) sem DOM. */
'use strict';

const PAISAGENS_REAIS = (() => {
  const PASTA = 'assets/paisagens/';
  /* [id, arquivo, foco, part, nevoa, tom, noite, autor, obra, ano, fonte, licenca, em, tags] */
  const DADOS = /*DADOS*/[];

  const REINO_DE = { durnhal: 'ferro', terra_magra: 'ferro', vale_putrido: 'ferro', sahrim: 'memoria', cinzal: 'memoria', aelvarin: 'vida', planicie_rubra: 'vida', mares_cinzentas: 'veu', ermo_branco: 'jade' };
  const REGIOES = ['brumafunda', 'vale_putrido', 'terra_magra', 'cinzal', 'sahrim', 'durnhal', 'aelvarin', 'planicie_rubra', 'ermo_branco', 'mares_cinzentas', 'limiar'];
  const REINOS = ['ferro', 'memoria', 'vida', 'veu', 'jade'];
  /* os tipos principais: toda região tem pelo menos uma imagem própria de cada */
  const PRINCIPAIS = ['cidade', 'vila', 'estrada', 'templo', 'fortaleza', 'ruina', 'masmorra', 'porto', 'bioma'];
  const ESTRATOS = ['ceu', 'alto', 'interior', 'subsolo', 'abismo', 'bairro'];
  /* tipo pedido -> tipos a tentar, em ordem (os nomes vêm de AMBIENTE.TIPO, FUNDOS.tipos e dos estratos) */
  const ALIAS = {
    capital: ['capital', 'cidade'], cidade: ['cidade'], palacio: ['palacio', 'fortaleza', 'cidade'],
    vila: ['vila'], aldeia: ['aldeia', 'vila'], poco: ['poco', 'vila'], moinho: ['moinho', 'campo', 'estrada'],
    estrada: ['estrada', 'campo'], campo: ['campo', 'estrada'], viagem: ['estrada'], trilha: ['estrada'],
    acampamento: ['acampamento', 'campo', 'estrada'], ponte: ['ponte', 'estrada'], forca: ['forca', 'estrada'],
    templo: ['templo'], santuario: ['santuario', 'templo'], capela: ['santuario', 'templo'], altar: ['santuario', 'templo'],
    cemiterio: ['cemiterio', 'ruina', 'templo'], fortaleza: ['fortaleza', 'torre'], torre: ['torre', 'fortaleza'],
    ruina: ['ruina'], masmorra: ['masmorra', 'caverna'], caverna: ['caverna', 'masmorra'], gruta: ['caverna', 'masmorra'],
    mina: ['masmorra', 'caverna'], porto: ['porto', 'mar'], mar: ['mar', 'porto'], barco: ['mar', 'porto'], navio: ['mar', 'porto'],
    travessia: ['mar', 'porto'], marco: ['marco', 'bioma'], ermo: ['ermo', 'bioma', 'estrada'], descampado: ['ermo', 'bioma', 'estrada'],
    campo_batalha: ['campo_batalha', 'ruina', 'campo', 'estrada'], batalha: ['campo_batalha', 'ruina', 'campo', 'estrada'], vau: ['ponte', 'estrada'],
    bioma: ['bioma']
  };
  /* tipos de paisagem aberta: o bioma da região (quando vier no pedido) vale antes do tipo */
  const ABERTOS = ['estrada', 'campo', 'ermo', 'marco', 'acampamento', 'bioma', 'descampado', 'viagem', 'trilha'];
  const APELIDO_ESTRATO = { chao: 'superficie', terra: 'superficie', fora: 'superficie', aereo: 'ceu', firmamento: 'ceu', topo: 'alto', telhado: 'alto', torre: 'alto', subterraneo: 'subsolo', porao: 'subsolo', baixo: 'abismo', mundo_de_baixo: 'abismo', profundo: 'abismo', dentro: 'interior', fechado: 'interior', rua: 'bairro', distrito: 'bairro' };
  /* variante sem imagem própria -> a variante irmã mais parecida */
  const VARIANTE_IRMA = {
    subsolo: { ossuario: 'catacumba', camara: 'catacumba', esgoto: 'cisterna', mina: 'gruta', raizes: 'gruta', gelo: 'gruta', masmorra: 'catacumba', cripta: 'catacumba', porao: 'catacumba' },
    interior: { mercado: 'salao', biblioteca: 'salao', oficina: 'taverna', porao: 'cripta', palacio: 'salao', templo: 'nave' },
    alto: { campanario: 'torre', telhado: 'muralha' },
    abismo: { templo: 'cidade' },
    ceu: {}
  };
  /* bairro sem imagem própria -> o tipo de superfície do bairro */
  const BAIRRO_TIPO = { porto: 'porto', templos: 'templo', portao: 'fortaleza', execucao: 'forca', mercado: 'cidade', nobre: 'cidade', cortico: 'cidade' };
  const NIVEL = { local: 'local', gen: 'generico' };

  /* ---------- índice: escopo -> chave -> [posição em DADOS] ---------- */
  const IMGS = DADOS.map((d, i) => ({ i, id: d[0], arquivo: d[1], foco: d[2], part: d[3], nevoa: d[4], tom: d[5], noite: !!d[6], credito: { autor: d[7], obra: d[8], ano: d[9], fonte: d[10], licenca: d[11] }, em: d[12] || [], tags: d[13] || [] }));
  const idx = {};
  const pos = (escopo, chave) => { const e = idx[escopo] || (idx[escopo] = {}); return e[chave] || (e[chave] = []); };
  for (const im of IMGS) {
    if (im.tags.includes('epilogo')) continue; /* pintura sacra: só no epílogo, nunca nas regiões */
    for (const s of im.em) {
      const k = s.indexOf(':');
      if (k < 0) continue;
      const lista = pos(s.slice(0, k), s.slice(k + 1));
      if (!lista.includes(im.i)) lista.push(im.i);
    }
  }
  /* o reino junta as próprias imagens e as das suas regiões */
  for (const rn of REINOS) {
    const regs = REGIOES.filter(r => REINO_DE[r] === rn);
    for (const r of regs) for (const [ch, l] of Object.entries(idx[r] || {})) { const alvo = pos(rn, ch); for (const i of l) if (!alvo.includes(i)) alvo.push(i); }
  }

  /* FNV-1a de 32 bits: a mesma semente dá sempre a mesma imagem */
  const hash = s => { let h = 0x811c9dc5; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; };
  const str = v => (typeof v === 'string' ? v : v === undefined || v === null ? '' : String(v));

  function saida(im, nivel, chave) {
    return { id: im.id, src: PASTA + im.arquivo, foco: im.foco.slice(), credito: Object.assign({}, im.credito), part: im.part, nevoa: im.nevoa, tom: im.tom, noite: im.noite, nivel, chave };
  }
  function tentar(escopo, chave, semente, deNoite) {
    let l = idx[escopo] && idx[escopo][chave];
    if (!l || !l.length) return null;
    /* à noite, as pinturas noturnas do mesmo nível; de dia (e no crepúsculo), as outras, se houver */
    const pref = l.filter(i => IMGS[i].noite === deNoite);
    if (pref.length) l = pref;
    const im = IMGS[l[hash(semente + '|' + escopo + '|' + chave) % l.length]];
    return saida(im, NIVEL[escopo] || (REINOS.includes(escopo) ? 'reino' : 'regiao'), escopo + ':' + chave);
  }
  /* bioma: o do pedido ou, no jogo, o que o FUNDOS calcularia para o mesmo lugar (opcional) */
  function biomaDe(p) {
    if (typeof p.bioma === 'string' && p.bioma) return p.bioma;
    try { if (typeof FUNDOS !== 'undefined' && FUNDOS && typeof FUNDOS.biomaDe === 'function') return str(FUNDOS.biomaDe(p)); } catch (e) { /* sem bioma */ }
    return '';
  }

  function de(p) {
    if (!p || typeof p !== 'object') return null;
    const reg = str(p.reg), reino = REINO_DE[reg] || '';
    const escopos = [reg, reino, 'gen'].filter(Boolean);
    const local = str(p.local);
    const semente = str(p.semente) || local || [reg, str(p.tipo), str(p.estrato), str(p.variante)].join('/');
    let est = str(p.estrato);
    est = APELIDO_ESTRATO[est] || est;
    const vari = str(p.variante);
    const deNoite = str(p.hora) === 'noite' || str(p.hora) === 'madrugada';
    let r;
    /* 1. o local exato (na superfície do lugar) */
    if (local && (!est || est === 'superficie') && (r = tentar('local', local, semente, deNoite))) return r;
    /* 2. o estrato do lugar (céu, alto, interior, subsolo, abismo, bairro) */
    if (est && est !== 'superficie' && ESTRATOS.includes(est)) {
      const irma = vari && VARIANTE_IRMA[est] && VARIANTE_IRMA[est][vari];
      const chaves = [vari ? est + ':' + vari : '', irma ? est + ':' + irma : '', est].filter(Boolean);
      if (local && (r = tentar('local', local + '/' + est, semente, deNoite))) return r;
      for (const e of escopos) for (const ch of chaves) if ((r = tentar(e, ch, semente, deNoite))) return r;
      /* céu, alto, interior, subsolo e abismo nunca caem na vista de fora do lugar: sem pintura
         do próprio estrato, null (o jogo usa o desenho de reserva). Só o bairro, que é superfície,
         segue para o tipo. */
      if (est !== 'bairro') return null;
    }
    /* 3. o tipo do lugar: região, reino e genérico, cada nível com os tipos parentes */
    let tipo = str(p.tipo) || 'estrada';
    if (est === 'bairro') tipo = BAIRRO_TIPO[vari] || 'cidade';
    const tipos = (ALIAS[tipo] || [tipo, 'bioma']).slice();
    const bio = ABERTOS.includes(tipo) ? biomaDe(p) : '';
    if (bio) tipos.unshift('bioma:' + bio);
    for (const e of escopos) for (const t of tipos) if ((r = tentar(e, t, semente, deNoite))) return r;
    return null;
  }

  function cobertura() {
    const regioes = {}, tipos = {}, estratos = {}, reinos = {}, locais = {};
    for (const [escopo, chaves] of Object.entries(idx)) {
      for (const [ch, l] of Object.entries(chaves)) {
        if (escopo === 'local') { locais[ch] = l.length; continue; }
        const base = ch.split(':')[0];
        const alvo = REGIOES.includes(escopo) ? (regioes[escopo] || (regioes[escopo] = {})) : REINOS.includes(escopo) ? (reinos[escopo] || (reinos[escopo] = {})) : (regioes._generico || (regioes._generico = {}));
        alvo[ch] = l.length;
        if (REINOS.includes(escopo)) continue; /* o reino repete as regiões: não conta duas vezes */
        (ESTRATOS.includes(base) ? estratos : tipos)[base] = ((ESTRATOS.includes(base) ? estratos : tipos)[base] || 0) + l.length;
      }
    }
    const faltam = [];
    for (const r of REGIOES) for (const t of PRINCIPAIS) if (!(idx[r] && idx[r][t] && idx[r][t].length)) faltam.push(r + '|' + t);
    const usadas = IMGS.filter(im => !im.tags.includes('epilogo')).length;
    return { total: IMGS.length, usadas, epilogo: IMGS.length - usadas, regioes, reinos, tipos, estratos, locais, faltam, principais: PRINCIPAIS.slice() };
  }

  return { de, cobertura, lista: () => IMGS.map(im => Object.assign(saida(im, 'lista', ''), { em: im.em.slice(), tags: im.tags.slice() })), PRINCIPAIS, ESTRATOS, REGIOES, REINOS, REINO_DE, ALIAS, hash };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = PAISAGENS_REAIS;
