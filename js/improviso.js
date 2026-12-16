/* Crônicas de Vaelmor — IMPROVISO: o jeito como uma mesa de verdade decide.

   De onde vem (pesquisa em mesas filmadas, nacionais e de fora; detalhes em docs/IMPROVISO.md):
   - Jogadores decidem de quatro jeitos: direto ("eu ataco", "eu pergunto"), absurdo para fazer a mesa rir
     (o concurso de mergulho com magia, o vaso que não esconde ninguém, a cadeira examinada até a alma),
     genial (usar o lugar, o item, o costume, o segredo da pessoa) e ousado (pular do penhasco virando peixe).
   - O mestre bom responde a cada um de um jeito: "sim, e" para quem constrói em cima da cena; vantagem e
     inspiração para a ideia boa; "regra do legal" para o absurdo que tira dado alto; "sim, mas" (avança com
     custo) quando a ideia boa erra por pouco; consequência de verdade para a aposta que dá errado; e a
     história vence os dados quando a ação é trivial.
   - O mundo lembra: proezas e vexames viram boato de taverna, cumprimento torto de quem estava lá e alcunha.

   Este módulo não troca o LIVRE (js/dialogo.js): ele o envolve. Lê o tom da jogada, ajusta a rolagem,
   narra o resultado, recompensa ou cobra, e guarda a memória em G.improviso (JSON puro).
   Também leva a ação livre para fora das cenas (tela do lugar, masmorra) e para o combate (js/improviso_2.js).
   Regras fixas: nunca dá vitória de luta nem pula chefe; crueldade segue custando trevas; crianças e
   violência sexual ficam fora (o LIVRE.classificar já bloqueia); toda tela tem pelo menos duas saídas. */
'use strict';

const IMPROVISO = {
  /* ---------- estado no save ---------- */
  st() {
    if (typeof G === 'undefined' || !G) return null;
    const s = G.improviso = (G.improviso && typeof G.improviso === 'object') ? G.improviso : {};
    s.proezas = Array.isArray(s.proezas) ? s.proezas : [];
    s.conta = s.conta || {}; s.obs = s.obs || {}; s.premio = s.premio || {}; s.rixa = s.rixa || {}; s.fora = s.fora || {}; s.boato = s.boato || {};
    return s;
  },

  /* ---------- texto ---------- */
  norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim(); },
  um(a) { return a && a.length ? a[Math.floor(Math.random() * a.length)] : ''; },
  cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); },
  pn(h) { return String((h && h.nome) || '').split(' ')[0] || (h && h.nome) || 'Alguém'; },
  gen(h, f) { try { return H.genero(h, f); } catch (e) { return f === 'o' ? 'o' : f; } },
  sub(t, h, x = {}) {
    const ele = IMPROVISO.gen(h, 'ele');
    return String(t)
      .replace(/%n/g, h ? h.nome : 'Alguém').replace(/%N/g, IMPROVISO.pn(h))
      .replace(/%Ele/g, IMPROVISO.cap(ele)).replace(/%ele/g, ele).replace(/%dele/g, IMPROVISO.gen(h, 'dele'))
      .replace(/%o\b/g, IMPROVISO.gen(h, 'o'))
      .replace(/%A/g, x.ali ? x.ali.nome : 'alguém').replace(/%a\b/g, x.ali ? IMPROVISO.gen(x.ali, 'o') : 'o')
      .replace(/%V/g, x.venc ? x.venc.nome : '').replace(/%P/g, x.perd ? x.perd.nome : (x.p ? x.p : ''))
      .replace(/%obj/g, x.obj || 'aquilo').replace(/%item/g, x.item || 'o que tinha à mão').replace(/%magia/g, x.magia || 'a magia')
      .replace(/%lugar/g, x.lugar || 'este lugar');
  },
  frase(lista, h, x) { return IMPROVISO.cap(IMPROVISO.sub(IMPROVISO.um(lista), h, x)); },

  /* ---------- léxico (sobre o texto normalizado, sem acento) ---------- */
  RX: {
    trivial: /\b(sent(ar|o|a)|descans(ar|o)|beb(er|o|e) (um gole|agua|cerveja|vinho|sidra|hidromel|leite|cha)|tom(ar|o) um gole|com(er|o) (a racao|um pedaco|pao|a sopa|alguma coisa)|olh(ar|o) (em volta|ao redor|o ceu|a paisagem)|cumpriment|acen(ar|o)|sorri(r|o)|cochil|espregui|amarr(ar|o) o cavalo|limp(ar|o) a (arma|espada|lamina|bota)|afi(ar|o) a|acend(er|o) (o cachimbo|um cachimbo|a fogueira|uma vela)|escrev(er|o) no diario|cont(ar|o) as moedas|cantarol|coc(ar|o) a cabeca|rez(ar|o) baixinho|respir(ar|o) fundo|esper(ar|o) um pouco)\b/,
    ambiente: /\b(telhado|telhas?|lustre|candelabro|barril|barris|carroca|sino|ponte|janela|porta|escada|viga|lama|oleo|fogo|fogueira|tocha|rio|poco|fumaca|farinha|poeira|areia|gelo|colmeia|vespas|abelhas|sombra|multidao|gado|cavalos|pedras?|rocha|alavanca|corrente|grade|portao|chamine|feno|palha|estabulo|forno|caldeirao|graxa|sebo|neblina|nevoa|lodo|correnteza|galho|tronco|raiz|raizes|cerca|muro|torre|campanario|varal|lencol|cortina|tapete|mesa|banco|barranco|despenhadeiro|vento|chuva|lua|escuro|escuridao)\b/,
    plano: /\b(enquanto|e depois|ao mesmo tempo|primeiro|em seguida|distra(ir|io|cao|ia|imos)|isca|armadilha|emboscada|disfarc|fingindo|me passar por|se passar por|plano|cobertura|desviar a atencao|chamar a atencao|atrair|fazer barulho do outro lado|contornar|pela retaguarda|por tras|cercar)\b/,
    porque: /\b(porque|pois|ja que|para que|de modo que|assim (ele|ela|eles|elas|ninguem))\b/,
    equipe: /\b(junto|juntos|juntas|com ajuda|ajuda d|segura|segurar|cobre|cobrir|dar cobertura|levanta|escada humana|pezinho|nos ombros|em dupla|em tres|todos juntos)\b/,
    obsessao: /\b(examin|investig|inspecion|analis|revist|vasculh|procur(ar|o) (em|no|na|dentro)|olh(ar|o) (de perto|bem|com cuidado|embaixo|debaixo|atras|dentro)|cheir(ar|o)|bat(er|o) n[oa]|apalp|tate(ar|o)|sacud(ir|o)|desmont(ar|o)|estud(ar|o))/,
    deNovo: /\b(de novo|outra vez|novamente|mais uma vez|denovo|ainda)\b/,
    peca: /\b(peca|pegadinha|trote|troc(ar|o) (o|a|os|as) |escond(er|o) (o|a|os|as) |pint(ar|o)|bigode|amarr(ar|o) (os cadarcos|as botas|o cabelo|a bota)|cocegas|assust(ar|o)|dar um susto|jog(ar|o) agua|empurr(ar|o) (n[oa] )?(rio|lama|lago|poca|chiqueiro|esterco|bosta|lagoa)|colo(car|co) (um |uma )?(sapo|aranha|minhoca|sal|pimenta|lesma|barata|grilo)|na bebida d|na caneca d|na bota d|no chapeu d|no cabelo d|na sopa d|rasp(ar|o) (a barba|o bigode|a sobrancelha|a cabeca)|peteleco|belisc|cutuc|imit(ar|o))/,
    briga: /\b(soc(ar|o)|dar um soco|bater n[oa]|bater em|chut(ar|o)|dar um tapa|tapa n[oa]|briga com|brigar com|luta livre|derrub(ar|o) (o|a) |dar uma rasteira|rasteira n[oa])/,
    braco: /\b(queda de braco|braco de ferro|disputa de forca|apostar corrida|corrida ate|competicao de|desafi(ar|o) (o|a) [a-z]+ (para|pra))/,
    roubo: /\b(roub(ar|o)|furt(ar|o)|surrupi|bater a carteira|pegar escondido|afan(ar|o)|tirar escondido)/,
    paz: /\b(rend(er|o)|me rendo|nos rendemos|tregua|baixar as armas|abaix(ar|o) a arma|negoci|conversar com|pedir paz|fazer as pazes|poupar|deixar ir|ofere(cer|co) (ouro|moedas|dinheiro|comida|racao))/,
    grita: /!!!/
  },
  /* sinais de absurdo: [regex, peso, motivo] */
  ABSURDO: [
    [/\b(danc|rebol|sapate(ar|io)|requebr|fazer a dancinha)/, 2, 'dança no meio de tudo'],
    [/\b(cant(ar|o|a) (uma|um|para|pro|pra|bem alto|alto)|serenata|cantoria|desafin)/, 2, 'resolve cantar'],
    [/\b(imit(ar|o|a)|fazer voz de|engross(ar|o) a voz)/, 1, 'imita alguém'],
    [/\b(mia(r|u)?|lat(ir|e|o)|uiv(ar|o)|cacarej|mug(ir|e)|zurr|grasn|relinch|coax)/, 2, 'faz barulho de bicho'],
    [/\b(peid|pum|flatul|arrot)/, 2, 'apela para o corpo'],
    [/\b(lamb(er|o|e)|cheir(ar|o) o (pe|sovaco|cabelo))/, 1, 'prova com a língua'],
    [/\b(careta|mostr(ar|o) a lingua|bananeira|cambalhota|pirueta|plantar bananeira)/, 2, 'palhaçada'],
    [/\b(abrac(ar|o) (o|a) (monstro|ogro|troll|guarda|inimigo|bandido|morto|esqueleto|lobo|urso|carrasco)|dar um beijo na (testa|bochecha|careca)|beij(ar|o) a mao d[oa] (ogro|monstro|guarda|carrasco))/, 2, 'afeto fora de hora'],
    [/\b(pedir em casamento|casar com|declar(ar|o) amor|me apaixon)/, 2, 'romance improvável'],
    [/\b(adot(ar|o)|batiz(ar|o)|dar (um )?nome (a|ao|pra|para)|chamar de (filho|filha|bichinho))/, 2, 'adota a criatura'],
    [/\b(galinha|frango|bode|cabra|pato|ganso|porco|leitao|sapo|queijo|nabo|repolho|abobora|linguica|salame|bolo|cebola)\b/, 1, 'envolve um bicho ou comida'],
    [/\b(fing(ir|o|e) (que (sou|e|somos)|ser) (uma? )?(estatua|arvore|fantasma|morto|cadaver|espantalho|rei|rainha|deus|deusa|santo|santa|bispo|monstro|um deles|cachorro|gato|planta|moita|pedra))/, 2, 'finge ser o que não é'],
    [/\b(escond(er|o)(-me| me)? (atras|dentro|debaixo|embaixo) (de|do|da) (um |uma |o |a )?(vaso|barril|cortina|moita|cadeira|balde|caixote|pilar|poste|vassoura|galinha))/, 2, 'esconde-se onde não cabe'],
    [/\b(cont(ar|o) uma piada|piada|trocadilho|charada|adivinha)/, 2, 'piada na hora errada'],
    [/\b(desafi(ar|o) .{0,30}(duelo|competicao|disputa|concurso) de (danca|canto|bebida|encarar|piscar|arroto|cuspe|poesia|insulto|xingamento|caretas|rima))/, 2, 'desafio sem sentido'],
    [/\b(ofere(cer|co|ce) .{0,20}(queijo|pao|biscoito|bolo|abraco|cha|flor|maca|cenoura|um gole) .{0,12}(monstro|dragao|ogro|troll|morto|esqueleto|inimigo|lobo|urso|fera|guarda|bandido|carrasco))/, 2, 'agrado inesperado'],
    [/\b(mont(ar|o) n[oa] (bode|porco|cabra|vaca|boi|galinha|ogro|troll|urso|lobo|javali|ganso))/, 2, 'monta no que não se monta'],
    [/\b(com(er|o) (a|o|um|uma) (vela|sabao|cogumelo|minhoca|inseto|barata|carta|mapa|pergaminho|pedra|terra|barro|lesma))/, 2, 'come o que não se come'],
    [/\b(beb(er|o) (o barril|tudo|o balde|a poca|a agua do (rio|poco|pantano|charco)))/, 1, 'bebe o que não devia'],
    [/\b(grit(ar|o) (bem alto|o mais alto|a plenos pulmoes)|berr(ar|o))/, 1, 'grita'],
    [/\b(kkk+|rsrs|haha+|hue+|kakak)\b/, 1, 'a mesa já está rindo']
  ],
  OUSADO: [
    [/\b(pul(ar|o)|salt(ar|o)|me jog(ar|o)|se jog(ar|a)|atir(ar|o)(-| )?me) .{0,25}(penhasco|precipicio|abismo|torre|telhado|muralha|ponte|janela|cachoeira|cascata|barranco|despenhadeiro|sacada|mastro|campanario|alto)/, 2, 'pula de onde não devia'],
    [/\b(atravess(ar|o)|passar?|corr(er|o)) .{0,20}(fogo|chamas|incendio|lava|brasa|gelo fino|rio caudaloso|correnteza|multidao armada|ponte podre|ponte partida)/, 2, 'atravessa o perigo'],
    [/\b(desafi(ar|o)|enfrent(ar|o)) (o |a |aquele |aquela )?(gigante|dragao|rei|rainha|imperador|imperatriz|chefe|capitao|lider|cavaleiro|campeao|monstro|troll|ogro|demonio|exercito|todos)/, 2, 'desafia quem é maior'],
    [/\b(sozinh[oa] contra|contra todos|de maos nuas|no braco|na unha|no soco|sem arma)/, 2, 'vai no peito'],
    [/\b(agarr(ar|o)|mont(ar|o)|sub(ir|o)) .{0,20}(dragao|gigante|troll|ogro|serpe|grifo|cavalo a galope|carruagem em movimento|monstro)/, 2, 'sobe no monstro'],
    [/\b(sem pensar|de uma vez|a toda velocidade|com tudo|tudo ou nada|vai ou racha|agora ou nunca)/, 1, 'tudo ou nada'],
    [/\b(vir(ar|o) (um |uma )?(peixe|passaro|morcego|rato|corvo)).{0,30}(cair|queda|pular|caindo)/, 2, 'aposta na forma']
  ],
  /* o que a ação livre escolhe quando o LIVRE não achou perícia */
  FALLBACK: [
    [/\b(danc|rebol|cant|serenata|poema|verso|piada|trocadilho|imit|atu(ar|o)|teatro|encen|toc(ar|o) (o|a|um|uma) (alaude|flauta|tambor|rabeca|viola|gaita)|mia|lat(ir|e|o)|uiv|cacarej|peid|arrot|careta|lingua)/, 'atuacao'],
    [/\b(abrac|elogi|convenc|implor|agrad(ar|o)|consol)/, 'persuasao'],
    [/\b(fing|disfarc|mentir|minto|engan|blef|se passar|me passar)/, 'enganacao'],
    [/\b(pul(ar|o)|salt(ar|o)|escal|sub(ir|o)|nad(ar|o)|carreg|levant|empurr|arromb|derrub|puxar|arrastar|forc(ar|o)|quebr(ar|o)|chut(ar|o) a porta)/, 'atletismo'],
    [/\b(equilibr|cambalhot|bananeira|pirueta|rol(ar|o)|desliz|escorreg|esquiv)/, 'acrobacia'],
    [/\b(dom(ar|o)|mont(ar|o)|amans|acalm|assobi)/, 'adestrar'],
    [/\b(rez(ar|o)|benz|or(ar|o)|prece|abencoar|exorciz)/, 'religiao'],
    [/\b(lembr|record|histori|genealog)/, 'historia'],
    [/\b(apost|jog(ar|o) (dados|cartas)|ler (a|o) (rosto|olhar))/, 'intuicao'],
    [/\b(lamb|prov(ar|o)|com(er|o)|beb(er|o))/, 'atr:con'],
    [/\b(grit(ar|o)|berr|encar(ar|o)|rosn)/, 'intimidacao'],
    [/\b(escond|esgueir|sorrateir|furtiv|sem ser vist)/, 'furtividade']
  ],
  /* o que cada jeito de pessoa escuta (DIALOGO: p.jeito) */
  JEITO: {
    ganancioso: /\b(ouro|moeda|pagar|pago|dinheiro|recompensa|lucro|negocio|parte do|porcentagem)/,
    devoto: /\b(deus|deusa|santo|santa|reza|prece|fe|bencao|templo|pecado|alma)/,
    medroso: /\b(assust|ameac|medo|perigo|morte|monstro)/,
    vaidoso: /\b(elogi|bonit|bel[oa]|famos|fama|talento|maravilh)/,
    cansado: /\b(descans|ajud|carreg|fazer por voce|deixa comigo)/,
    desconfiado: /\b(prova|jur(ar|o)|garant|testemunh|selo|carta)/
  },

  /* palavras de costume de cada região (o que só se diz lá) */
  _cultCache: {},
  costumes(reg) {
    if (IMPROVISO._cultCache[reg]) return IMPROVISO._cultCache[reg];
    const out = new Set();
    if (typeof CULTURAS === 'undefined' || !CULTURAS || !CULTURAS[reg] || typeof CULTURAS[reg] !== 'object') return (IMPROVISO._cultCache[reg] = out);
    const palavras = c => {
      const campos = ['saudacoes', 'despedidas', 'expressoes', 'juramentos', 'tabus', 'valores', 'proverbios'];
      const txt = campos.map(k => [].concat(c[k] || []).map(x => (typeof x === 'string' ? x : (x && (x.t || x.n)) || '')).join(' ')).join(' ') + ' ' + ((c.fe && c.fe.n) || '');
      return new Set(IMPROVISO.norm(txt).split(' ').filter(w => w.length >= 5));
    };
    const meu = palavras(CULTURAS[reg]);
    const outros = Object.keys(CULTURAS).filter(k => k !== reg && CULTURAS[k] && typeof CULTURAS[k] === 'object').map(k => palavras(CULTURAS[k]));
    for (const w of meu) if (outros.filter(s => s.has(w)).length <= 1 && !IMPROVISO.COMUNS.has(w)) out.add(w);
    return (IMPROVISO._cultCache[reg] = out);
  },
  COMUNS: new Set('sempre nunca quando porque outro outra outros outras mesmo mesma muito muita coisa pessoa pessoas gente nossa nosso dizer diz dizem fazer faz tempo antes depois ainda casa morto mortos morte terra agua fogo noite todos todas cada onde entre sobre contra'.split(' ')),

  /* ---------- leitura do tom da jogada ---------- */
  ler(h, cls, onde) {
    const texto = cls.texto || '';
    const n = ' ' + (cls.norm || IMPROVISO.norm(texto)) + ' ';
    const pal = n.trim().split(' ');
    const imp = { tom: 'direto', g: 0, a: 0, o: 0, motivos: [], cdMod: 0, vant: false, auto: false, item: null, itemN: '', magia: null, magiaN: '', legal: 0, onde: onde || 'cena' };
    const mot = (m) => { if (m && !imp.motivos.includes(m) && imp.motivos.length < 4) imp.motivos.push(m); };
    /* itens que o herói carrega de verdade */
    if (h && typeof mochilaDe === 'function') {
      const ids = [...Object.keys(mochilaDe(h) || {}), ...Object.values(h.eq || {})].filter(id => id && SRD.itens[id]);
      for (const id of ids) {
        const it = SRD.itens[id];
        const chave = IMPROVISO.norm(it.n).split(' ').find(w => w.length >= 4);
        if (!chave || !new RegExp(`\\b${chave}s?\\b`).test(n)) continue;
        if (['arma', 'armadura', 'escudo'].includes(it.k)) continue;
        imp.item = id; imp.itemN = it.n.toLowerCase(); imp.g += 2; mot(`usa ${imp.itemN} que tem na mochila`);
        break;
      }
    }
    /* magia conhecida usada fora do óbvio */
    if (h && H.magiasDisponiveis) {
      let ms = [];
      try { ms = H.magiasDisponiveis(h) || []; } catch (e) { ms = []; }
      for (const id of ms) {
        const m = SRD.magias[id]; if (!m) continue;
        const nm = IMPROVISO.norm(m.n);
        const p1 = nm.split(' ')[0];
        if (n.includes(' ' + nm + ' ') || (p1.length >= 6 && new RegExp(`\\b${p1}\\b`).test(n))) { imp.magia = id; imp.magiaN = m.n; imp.g += 2; mot(`usa ${m.n} de um jeito torto`); break; }
      }
    }
    const rx = IMPROVISO.RX;
    if (rx.ambiente.test(n)) { imp.g += 1; const m = n.match(rx.ambiente); mot(`aproveita ${m ? IMPROVISO.artigo(m[1]) : 'o lugar'}`); }
    const planos = (n.match(new RegExp(rx.plano.source, 'g')) || []).length;
    if (planos) { imp.g += planos >= 2 ? 2 : 1; mot('tem um plano'); }
    if (pal.length >= 8 && rx.porque.test(n)) { imp.g += 1; mot('sabe por que faz'); }
    /* conta com um colega */
    for (const o of (typeof H !== 'undefined' ? H.grupo() : [])) {
      if (!h || o.id === h.id) continue;
      const pn = IMPROVISO.norm(IMPROVISO.pn(o));
      if (pn.length >= 3 && new RegExp(`\\b${pn}\\b`).test(n) && rx.equipe.test(n)) { imp.g += 1; mot(`conta com ${IMPROVISO.pn(o)}`); break; }
    }
    /* o costume daqui */
    const L = typeof LOCAIS !== 'undefined' && G ? LOCAIS[G.local] : null;
    if (L && L.reg) { const cs = IMPROVISO.costumes(L.reg); const w = pal.find(x => cs.has(x)); if (w) { imp.g += 1; mot('usa o costume daqui'); } }
    /* lugares que o grupo conhece */
    if (G && G.descobertos) {
      for (const id of Object.keys(G.descobertos)) {
        const Lx = LOCAIS[id]; if (!Lx || id === G.local) continue;
        const nm = IMPROVISO.norm(Lx.n);
        if (nm.length >= 6 && n.includes(' ' + nm + ' ')) { imp.g += 1; mot(`lembra de ${Lx.n}`); break; }
      }
    }
    /* numa conversa: o que a pessoa quer, o que ela esconde, o jeito dela */
    const def = G && G.cena && C.cenas[G.cena.id];
    const p = def && def.dlg && def.dlg.p;
    if (p) {
      imp.p = p;
      const fazPal = x => new Set(IMPROVISO.norm(typeof DIALOGO !== 'undefined' ? DIALOGO._str(x) : String(x || '')).split(' ').filter(w => w.length >= 5 && !IMPROVISO.COMUNS.has(w)));
      const quer = fazPal(p.vontade), esconde = fazPal(p.segredo);
      if (pal.some(w => quer.has(w))) { imp.g += 2; mot('toca no que a pessoa quer'); }
      if (pal.some(w => esconde.has(w))) { imp.g += 2; mot('sabe o que a pessoa esconde'); }
      const jr = IMPROVISO.JEITO[p.jeito];
      if (jr && jr.test(n)) { imp.g += 1; mot('fala a língua de quem escuta'); }
    }
    for (const [re, peso, m] of IMPROVISO.ABSURDO) if (re.test(n)) { imp.a += peso; mot(m); }
    const letras = texto.replace(/[^A-Za-zÀ-ÿ]/g, '');
    if ((letras.length >= 8 && letras === letras.toUpperCase()) || rx.grita.test(texto)) { imp.a += 1; mot('aos berros'); }
    for (const [re, peso, m] of IMPROVISO.OUSADO) if (re.test(n)) { imp.o += peso; mot(m); }
    if (pal.length <= 3) imp.g = Math.min(imp.g, 1);
    /* o tom */
    if (imp.a >= 2 && imp.g >= 2) imp.tom = 'doido';
    else if (imp.o >= 2) imp.tom = 'ousado';
    else if (imp.a >= 2) imp.tom = 'absurdo';
    else if (imp.g >= 4) imp.tom = 'mestre';
    else if (imp.g >= 2) imp.tom = 'genial';
    else if (rx.trivial.test(n) && pal.length <= 9 && !cls.violento && !cls.cruel) imp.tom = 'trivial';
    const T = IMPROVISO.TONS[imp.tom];
    imp.cdMod = T.cd; imp.vant = T.vant || (imp.tom === 'ousado' && imp.g >= 2); imp.auto = !!T.auto; imp.legal = T.legal || 0;
    return imp;
  },
  TONS: {
    direto: { n: 'direto', cd: 0 },
    trivial: { n: 'sem rolagem', cd: 0, auto: true },
    genial: { n: 'ideia boa', cd: 0, vant: true, rot: 'vantagem' },
    mestre: { n: 'plano de mestre', cd: -2, vant: true, rot: 'vantagem, CD −2' },
    absurdo: { n: 'absurdo', cd: 2, legal: 18, rot: 'CD +2; d20 natural 18+ passa' },
    doido: { n: 'tão doido que pode dar certo', cd: 1, vant: true, legal: 16, rot: 'vantagem, CD +1; d20 natural 16+ passa' },
    ousado: { n: 'aposta', cd: 3, rot: 'CD +3; falhar dói' }
  },
  artigo(w) { w = String(w || ''); const f = /a$|as$|ade$|cao$|gem$/.test(w); const pl = /s$/.test(w); return (f ? (pl ? 'as ' : 'a ') : (pl ? 'os ' : 'o ')) + w; },
  rotuloTom(imp) { const T = IMPROVISO.TONS[imp.tom]; return T && T.rot ? ` · ${T.n} (${T.rot})` : ''; },

  /* ---------- pedidos de fora do personagem ("pula pro final", "ganho mil moedas") ----------
     Não gastam a tentativa: o mestre responde com graça e devolve a cena. A ação livre só tenta o que o
     herói pode tentar com o corpo, a cabeça e o que carrega; o rumo grande da crônica vem das escolhas. */
  RX_META: [
    [/\b(pul(ar|o|amos)|ir|vamos|avan[cç](ar|o|amos)) .{0,12}(pro|pra|para o|ao) (final|fim|epilogo|ultimo capitulo)|\b(acab(ar|a|ou)|termin(ar|a|ou)|encerr(ar|a)|zer(ar|o)) (o jogo|a historia|a cronica|tudo)|\bfim do jogo\b|\bo jogo (vai )?acab/, 'fim'],
    [/\b(venc(er|o|emos)|ganh(ar|o|amos)) (o jogo|a cronica|tudo)|\b(game over|cheat|trapac(a|ear) no jogo|modo deus|god mode|codigo secreto)\b/, 'trapaca'],
    [/\b(ganh(ar|o)|apare(ce|cer)|encontr(ar|o)|surg(e|ir)) .{0,10}(mil|milhoes|infinit|um monte de|toneladas de) (po|pecas|moedas|ouro|pocoes|xp|experiencia)/, 'riqueza'],
    [/\b(vir(ar|o)|me torn(ar|o)|sou agora) (um |uma |o |a )?(deus|deusa|imortal|invencivel|rei do mundo|dono do mundo|imperador do mundo)/, 'deus'],
    [/\b(mat(ar|o)|destru(ir|o)|derrub(ar|o)) .{0,8}(todos os (imperadores|pilares|aspectos)|o mundo inteiro|todo mundo do mundo)\b/, 'tudo'],
    [/\b(teleport|me teletransport|apare(co|cer) (em|no|na) (outro|outra|qualquer))/, 'teleporte'],
    [/\b(volt(ar|o) no tempo|desfa(z|zer) (o que|tudo)|carreg(ar|o) o save|recome(car|co) (a cena|o jogo))/, 'tempo']
  ],
  META: {
    fim: ['A crônica olha para %n por cima dos óculos que não tem. Histórias não terminam porque alguém pediu; terminam quando custam o que tinham de custar.', 'Lá longe, um sino toca uma vez e se cala, como quem diz: ainda não.', '%n anuncia o fim do mundo. O mundo, educado, finge que não ouviu e continua.'],
    trapaca: ['Os dados, se pudessem, revirariam os olhos.', 'Nenhum deus deste mundo aceita esse tipo de oferenda.'],
    riqueza: ['%n procura nos bolsos com fé. Acha um fiapo, um botão e a mesma pobreza de antes.', 'O ouro deste mundo vem de sangue, de suor ou de roubo. Nunca de um pedido.'],
    deus: ['Por um instante, %n sente o peso de uma coroa invisível. Depois percebe que é só o elmo apertado.', 'Os deuses daqui estão ocupados demais caindo para dar o lugar a alguém.'],
    tudo: ['O mundo é grande demais para caber numa frase. Comecem por uma coisa só.', 'Há quem tenha tentado acabar com tudo de uma vez. Estão enterrados de bruços, com pregos nos tornozelos.'],
    teleporte: ['%n fecha os olhos com força e deseja estar longe. Abre os olhos. Continua aqui, só que mais cans%o.', 'Distância, neste mundo, se paga com os pés.'],
    tempo: ['O que foi feito está feito. Até os mortos daqui sabem disso, e eles voltam.', 'O tempo de Vaelmor só anda para um lado, e anda mancando.']
  },
  EXPLICA_META: 'A ação livre tenta o que o herói consegue tentar com o corpo, a cabeça e o que carrega, aqui e agora. Ela pode trocar o teste da cena, evitar uma luta comum, achar pistas, moedas, atalhos e encrencas. Não pula a história, não vence luta sozinha nem pula chefe, e não cria riqueza ou poder do nada. A tentativa não foi gasta.',
  meta(h, texto) {
    const n = ' ' + IMPROVISO.norm(texto) + ' ';
    for (const [re, k] of IMPROVISO.RX_META) if (re.test(n)) return { k, t: IMPROVISO.frase(IMPROVISO.META[k], h), explica: IMPROVISO.EXPLICA_META };
    return null;
  },

  /* ---------- a rolagem (cena, fora de cena e conversa usam a mesma) ---------- */
  /* opc: { teste: true se a ação substitui um teste da cena; desv; forcada; onde } */
  rolagem(h, cls, imp, cd0, out, opc = {}) {
    const cd = U.clamp(cd0 + (imp.cdMod || 0), 5, 25);
    if (imp.auto && !opc.teste) {
      out.push({ k: 'bom', t: `Ação livre — ${h.nome}: sem rolagem (ninguém precisa de dado para isso)` });
      return { ok: true, auto: true, total: 0, d20: 0, texto: 'sem rolagem', cd };
    }
    if (imp.magia) IMPROVISO.gastarMagia(h, imp, out);
    const atr = SRD.ATR.includes(cls.atr) ? cls.atr : 'for';
    const te = cls.per && SRD.pericias[cls.per] ? { per: cls.per, cd } : { atr, cd };
    if (imp.vant) te.vant = true;
    if (opc.desv) te.desv = true;
    const r = testeHeroi(h, te);
    r.cd = cd;
    const nat = r.d20;
    if (!r.ok && imp.legal && nat >= imp.legal) { r.ok = true; r.legal = true; }
    const simMasOk = ['genial', 'mestre', 'doido', 'ousado'].includes(imp.tom) || (!opc.teste && imp.tom === 'direto');
    if (!r.ok && simMasOk && cd - r.total <= (imp.tom === 'direto' ? 1 : 2)) { r.ok = true; r.simMas = true; }
    r.crit = nat === 20; r.desastre = nat === 1 && !r.ok;
    const fim = r.ok ? (r.legal ? 'sucesso pela regra do legal' : r.simMas ? 'sucesso, mas com custo' : 'sucesso') : 'falha';
    out.push({ k: r.ok ? 'bom' : 'mau', t: `Ação livre — ${h.nome}: ${r.texto}${opc.forcada ? ' (abordagem diferente, CD +2)' : ''}${opc.desv ? ' (a marca pesa contra)' : ''}${IMPROVISO.rotuloTom(imp)}: ${fim}` });
    if (imp.motivos.length && imp.tom !== 'direto' && imp.tom !== 'trivial') out.push({ k: 'n', t: `Por quê: ${imp.motivos.slice(0, 3).join('; ')}.` });
    return r;
  },
  /* a magia usada no improviso gasta espaço (truque é de graça) */
  gastarMagia(h, imp, out) {
    const m = SRD.magias[imp.magia];
    if (!m || !m.nv) return;
    const esp = h.espacos || [];
    for (let nv = m.nv; nv <= esp.length; nv++) {
      if (esp[nv - 1] > 0) { esp[nv - 1]--; out.push({ k: 'n', t: `${h.nome} gasta um espaço de ${nv}º círculo com ${m.n}.` }); return; }
    }
    imp.g = Math.max(0, imp.g - 2); imp.vant = imp.tom !== 'genial' ? imp.vant : false;
    out.push({ k: 'mau', t: `${h.nome} não tem espaço de magia para ${m.n}: vai no improviso puro.` });
    imp.magia = null;
  },
  /* "sim, mas": o custo que vem junto com o sucesso apertado */
  complicar(h, imp, cls, out, onde) {
    const cat = IMPROVISO.cat(cls);
    if (imp.item && SRD.itens[imp.item] && Math.random() < 0.5 && tirarItem(imp.item, 1, h)) { out.push({ k: 'mau', t: `Mas ${IMPROVISO.artigo(imp.itemN)} fica para trás, perdid${/a$/.test(imp.itemN) ? 'a' : 'o'} de vez.` }); return; }
    if (cat === 'social' && onde === 'povoado' && typeof DIALOGO !== 'undefined' && G.local) { const lg = DIALOGO._lugar(G.local); lg.frio = Math.max(lg.frio || 0, G.dia + 2); out.push({ k: 'mau', t: 'Mas alguém vai lembrar disso, e não com carinho: por uns dias, o lugar fica mais frio com vocês.' }); return; }
    const v = cat === 'fisico' ? U.rolar('1d4', { mudo: 1 }).total : 1;
    IMPROVISO.ferir(h, v, out, cat === 'fisico' ? 'Mas custa o couro' : 'Mas a cabeça lateja depois');
  },
  /* dano fora de combate: nunca derruba (fica por um fio) */
  ferir(h, v, out, abre) {
    const antes = h.pv;
    h.pv = Math.max(1, h.pv - v);
    out.push({ k: 'mau', t: `${abre}: ${h.nome} perde ${antes - h.pv} PV${h.pv === 1 && antes > 1 ? ' e fica por um fio' : ''}.` });
  },
  cat(cls) {
    if (typeof LIVRE !== 'undefined' && LIVRE._cat) return LIVRE._cat(cls);
    const p = cls.per, a = cls.atr;
    if (['persuasao', 'enganacao', 'intimidacao', 'atuacao'].includes(p) || a === 'car') return 'social';
    if (['atletismo', 'acrobacia', 'furtividade', 'prestidigitacao'].includes(p) || ['for', 'des', 'con'].includes(a)) return 'fisico';
    return 'mental';
  },
  /* completa a classificação quando o LIVRE não achou perícia */
  completar(cls) {
    if (!cls || cls.bloqueio || cls.per || cls.atr) return cls;
    const n = ' ' + (cls.norm || IMPROVISO.norm(cls.texto)) + ' ';
    for (const [re, v] of IMPROVISO.FALLBACK) {
      if (!re.test(n)) continue;
      if (v.startsWith('atr:')) cls.atr = v.slice(4); else cls.per = v;
      cls._fallback = true;
      return cls;
    }
    let a = 0, o = 0;
    for (const [re, peso] of IMPROVISO.ABSURDO) if (re.test(n)) a += peso;
    for (const [re, peso] of IMPROVISO.OUSADO) if (re.test(n)) o += peso;
    if (a >= 2) { cls.per = 'atuacao'; cls._fallback = true; } else if (o >= 2) { cls.per = 'atletismo'; cls._fallback = true; }
    return cls;
  },

  /* ---------- depois da rolagem: recompensa, memória, mesa ---------- */
  depois(h, cls, imp, r, out, onde) {
    const s = IMPROVISO.st(); if (!s) return;
    const dia = Math.floor(G.dia);
    const c = s.conta[h.id] = s.conta[h.id] || {};
    const tom = imp.tom;
    const especial = !['direto', 'trivial'].includes(tom);
    if (especial) c[tom] = (c[tom] || 0) + 1;
    if (!r.ok && especial && tom !== 'genial' && tom !== 'mestre') c.vexame = (c.vexame || 0) + 1;
    if (r.ok && r.legal) c.legal = (c.legal || 0) + 1;
    /* consequência da aposta que deu errado */
    if (!r.ok && tom === 'ousado') {
      const v = U.rolar(`${1 + Math.floor((h.nivel || 1) / 4)}d6`, { mudo: 1 }).total;
      IMPROVISO.ferir(h, v, out, 'A aposta cobra');
    }
    /* "sim, mas" */
    if (r.simMas) IMPROVISO.complicar(h, imp, cls, out, onde);
    /* inspiração (vantagem no próximo teste), no máximo uma por herói por dia */
    const merece = r.ok && (especial || r.crit) && !(r.simMas && tom === 'direto');
    if (merece && s.premio[h.id] !== dia && !h.inspMesa) {
      s.premio[h.id] = dia;
      h.inspMesa = true;
      const por = { genial: 'a ideia foi boa', mestre: 'o plano foi de mestre', absurdo: 'a mesa inteira riu', doido: 'foi doido e deu certo', ousado: 'a coragem pagou', direto: 'saiu perfeito' }[tom] || 'a cena pediu';
      out.push({ k: 'bom', t: `${h.nome} ganha inspiração porque ${por}: vantagem no próximo teste.` });
    }
    /* XP de ideia: plano de mestre ou crítico em jogada especial */
    if (r.ok && (tom === 'mestre' || (r.crit && especial)) && typeof darXP === 'function') {
      const xp = 10 * Math.max(1, h.nivel || 1);
      darXP(xp, [h]);
      out.push({ k: 'bom', t: `+${xp} XP para ${h.nome} pela ideia.` });
    }
    /* memória: proeza ou vexame */
    if (especial || r.crit || r.desastre) IMPROVISO.registrarProeza(h, cls, imp, r, onde);
    IMPROVISO.alcunha(h, out);
  },
  registrarProeza(h, cls, imp, r, onde, extra = {}) {
    const s = IMPROVISO.st(); if (!s) return;
    const L = LOCAIS[G.local];
    s.proezas.push(Object.assign({ d: G.dia, h: h.id, n: h.nome, l: G.local, reg: L ? L.reg : null, tom: imp.tom, ok: !!r.ok, crit: !!r.crit, des: !!r.desastre, legal: !!r.legal, txt: String(cls.texto || '').trim().slice(0, 110), onde: onde || 'cena' }, extra));
    if (s.proezas.length > 160) s.proezas.splice(0, s.proezas.length - 160);
    const t = IMPROVISO.linhaCronica(s.proezas[s.proezas.length - 1]);
    if (t) registrar(t, 'n');
    if (typeof MESA !== 'undefined' && MESA.sistema && (r.ok || r.desastre || imp.tom === 'zoeira')) { try { MESA.sistema(`Para a crônica: ${t}`, h.id); } catch (e) { /* a mesa ainda não abriu */ } }
  },
  linhaCronica(p) {
    if (!p) return '';
    const fala = p.txt ? `«${p.txt}»` : '';
    const rot = { genial: 'teve uma ideia', mestre: 'armou um plano de mestre', absurdo: 'fez uma das suas', doido: 'tentou uma loucura', ousado: 'apostou alto', zoeira: 'pregou uma peça', obsessao: 'examinou demais', direto: 'agiu' }[p.tom] || 'agiu';
    return `${p.n} ${rot}: ${fala}${p.ok ? '' : ' (deu errado)'}${p.legal ? ' (pela regra do legal)' : ''}${p.crit ? ' (perfeito)' : ''}.`;
  },
  ALCUNHAS: [
    ['obsessao', 3, 'Olho-Fundo', 'de tanto examinar o que não tinha nada'],
    ['legal', 2, 'Sorte-de-Louco', 'porque as loucuras insistem em dar certo'],
    ['mestre', 2, 'Cabeça-de-Coruja', 'pelos planos que ninguém acha furo'],
    ['genial', 4, 'Cabeça-de-Coruja', 'pelas ideias que ninguém tinha'],
    ['doido', 3, 'Sorte-de-Louco', 'porque é doido e dá certo'],
    ['ousado', 3, 'Pé-no-Abismo', 'pelas apostas que ninguém faria'],
    ['zoeira', 3, 'Mão-de-Sapo', 'pelas peças que prega nos amigos'],
    ['absurdo', 4, 'Riso-Torto', 'porque a mesa ri antes mesmo de começar'],
    ['vexame', 4, 'Tropeço', 'pelos tombos que a estrada inteira conhece']
  ],
  alcunha(h, out) {
    if (h.alcunha) return;
    const c = (IMPROVISO.st().conta[h.id]) || {};
    for (const [k, lim, nome, porque] of IMPROVISO.ALCUNHAS) {
      if ((c[k] || 0) < lim) continue;
      h.alcunha = nome;
      const t = `Na estrada já chamam ${h.nome} de ${nome}, ${porque}.`;
      out.push({ k: 'bom', t });
      registrar(t, 'n');
      if (typeof MESA !== 'undefined' && MESA.sistema) { try { MESA.sistema(t, h.id); } catch (e) { /* nada */ } }
      return;
    }
  },

  /* ---------- narração ---------- */
  TENTATIVA: {
    genial: ['%n para um instante, olha em volta e sorri como quem achou a ponta do novelo.', '%n tem uma ideia. Pela cara, das boas.', 'Alguma coisa estala por trás dos olhos de %n. Não é medo.', '%n junta duas coisas que ninguém ali tinha pensado em juntar.', '%n fala baixo, rápido, e aponta. Todo mundo entende na hora.'],
    mestre: ['%n explica o plano em três frases curtas. Ninguém acha furo, e isso, por si só, já é assustador.', '%n desenha o plano na terra com a ponta da faca. É simples, é sujo, e funciona no desenho.', 'Há planos, e há o que %n acabou de dizer. O grupo troca um olhar: isso pode mesmo dar certo.'],
    absurdo: ['%n olha para o grupo com um brilho perigoso nos olhos.', 'Ninguém consegue segurar %n a tempo.', 'Há um silêncio curto, do tipo que vem antes das piores ideias. %n o quebra.', '%n decide que hoje é o dia. Ninguém sabe de quê.', 'Alguém do grupo ainda diz "não". Tarde demais.'],
    doido: ['É tão doido que pode dar certo, e %n aposta tudo nisso.', 'No papel, é uma péssima ideia. %n não trouxe papel.', 'O grupo abre a boca para protestar e fecha de novo: é idiota, mas tem lógica.'],
    ousado: ['%n respira fundo e não pensa duas vezes. Nem uma.', '%n mede a distância, acha curta, e vai.', '%n decide que o medo é problema de quem fica olhando.', 'Antes que alguém peça calma, %n já está no meio do caminho.'],
    trivial: ['%n faz o que qualquer um faria, sem pressa.', 'Sem cerimônia, %n simplesmente faz.']
  },
  RESULTADO: {
    genial: { ok: ['Dá certo do jeito que %n disse que daria, o que é raro e um pouco irritante.', 'Funciona. Alguém do grupo vai passar o resto do dia dizendo que teria pensado nisso também.', 'A ideia encaixa como cunha em porta velha.'], falha: ['A ideia era boa. O mundo, hoje, não estava à altura dela.', 'Quase. Faltou um palmo, ou um segundo, ou sorte.', 'O plano era bom; foi a execução que tropeçou.'] },
    mestre: { ok: ['O plano corre limpo, passo a passo, como se o mundo tivesse lido o roteiro antes.', 'Tudo acontece na ordem certa. Até o acaso parece ter sido combinado.'], falha: ['Todo plano bom tem uma peça que ninguém controla. Hoje, ela escorregou.', 'O plano era perfeito; o mundo é que não sabia a parte dele.'] },
    absurdo: { ok: ['E dá certo. Ninguém sabe explicar como, e é melhor não perguntar.', 'Contra toda lógica, funciona. Os deuses, se existem, estão rindo.', 'Funciona tão bem que fica difícil de acreditar. Mais difícil ainda vai ser contar depois.'], falha: ['Não funciona, claro. Mas ninguém ali vai esquecer a tentativa tão cedo.', 'Dá errado de um jeito tão completo que chega a ser bonito.', 'O resultado é exatamente o que todo mundo previu, menos %n.'] },
    doido: { ok: ['Era idiota. Era genial. Deu certo, e agora é lenda.', 'O mundo, pego de surpresa, simplesmente obedece.'], falha: ['Por um instante pareceu que ia dar. Só por um instante.', 'A loucura tinha lógica; faltou a sorte para acompanhar.'] },
    ousado: { ok: ['%n sai do outro lado inteir%o, sem acreditar muito.', 'É o tipo de coisa que vira canção de taverna. Ruim, mas canção.', 'Por um fio, mas o fio aguenta.'], falha: ['O chão chega antes da coragem acabar.', 'A aposta era alta e a casa ganhou.', '%n descobre, do jeito difícil, por que ninguém fazia aquilo.'] },
    trivial: { ok: ['Feito.', 'Nada de mais, e às vezes isso é tudo o que se precisa.'], falha: ['Nem isso sai direito hoje.'] },
    direto: { ok: [], falha: [] },
    crit: ['Sai melhor do que %n mesm%o esperava.', 'Por um instante, %n parece alguém de canção antiga.'],
    desastre: ['Dá errado em todas as direções ao mesmo tempo.', 'É o tipo de erro que se conta em três tavernas diferentes, cada uma com um final pior.'],
    simMas: ['Consegue, mas cobra o seu preço.', 'Dá certo, mas não de graça.'],
    legal: ['O dado diz que não, a cena diz que sim, e a cena ganha.', 'Não devia funcionar. Funciona porque seria um desperdício se não funcionasse.']
  },
  REACAO: {
    povoado: {
      riso: ['Uma velha na soleira ri até tossir.', 'Do outro lado da rua, alguém aplaude devagar, sem saber se devia.', 'Um cachorro late, indignado, para deixar registrada a opinião dele.', 'O ferreiro para o martelo no ar só para ver o fim.', 'Duas lavadeiras trocam um olhar que vai virar história antes do anoitecer.', 'Um menino sobe no muro para ver melhor, e a mãe o puxa de volta pela orelha.'],
      espanto: ['Alguém faz o sinal contra mau-olhado.', 'Um homem de avental derruba a caneca e nem percebe.', 'A rua fica em silêncio. Depois, todo mundo fala ao mesmo tempo.'],
      respeito: ['Um velho tira o chapéu, devagar.', 'Uma moça cochicha o nome de %N para a vizinha, como quem guarda para depois.', 'O taverneiro, que viu tudo da janela, anota alguma coisa num pedaço de couro.']
    },
    ermo: {
      riso: ['Um corvo grasna no galho, e soa muito como uma risada.', 'Até o vento parece parar para olhar.', 'Uma cabra, que ninguém tinha visto, encara %n com profundo desprezo.'],
      espanto: ['Os pássaros levantam voo de uma vez.', 'Alguma coisa no mato para de se mexer, como quem também ficou olhando.'],
      respeito: ['A estrada, por um instante, parece menos comprida.', 'Lá longe, um pastor que viu tudo ergue o cajado em saudação.']
    },
    masmorra: {
      riso: ['O eco devolve a cena três vezes, cada uma mais ridícula.', 'Em algum lugar mais fundo, alguma coisa ri baixinho. Não é ninguém do grupo.'],
      espanto: ['Poeira cai do teto, como se a pedra também tivesse se assustado.'],
      respeito: ['Os ossos pelo chão parecem, por um instante, menos mortos.']
    },
    conversa: {
      riso: ['%P não sabe se ri ou se chama a guarda.', '%P fica olhando, de boca aberta, por um tempo longo demais.', '%P balança a cabeça devagar, mas o canto da boca trai um sorriso.'],
      espanto: ['%P dá um passo para trás sem perceber.', '%P esquece o que ia dizer.'],
      respeito: ['%P olha para %N de outro jeito agora.', '%P assente devagar, como quem reconhece um igual.']
    }
  },
  clima(imp, r) {
    if (r.desastre || r.legal || ['absurdo', 'doido'].includes(imp.tom)) return 'riso';
    if (r.crit || imp.tom === 'ousado') return 'espanto';
    if (r.ok && ['genial', 'mestre'].includes(imp.tom)) return 'respeito';
    return null;
  },
  tentativa(h, imp) { const l = IMPROVISO.TENTATIVA[imp.tom]; return l ? IMPROVISO.frase(l, h, { item: imp.itemN, magia: imp.magiaN }) : ''; },
  /* frase(s) depois do resultado: tom + estado especial + reação do mundo */
  resultado(h, imp, r, onde) {
    const B = IMPROVISO.RESULTADO, partes = [];
    const x = { item: imp.itemN, magia: imp.magiaN, p: imp.p ? DIALOGO._pn(imp.p) : '' };
    if (r.legal) partes.push(IMPROVISO.frase(B.legal, h, x));
    else if (r.simMas) partes.push(IMPROVISO.frase(B.simMas, h, x));
    const L = (B[imp.tom] || B.direto)[r.ok ? 'ok' : 'falha'];
    if (L && L.length && !r.simMas) partes.push(IMPROVISO.frase(L, h, x));
    if (r.crit) partes.push(IMPROVISO.frase(B.crit, h, x));
    if (r.desastre) partes.push(IMPROVISO.frase(B.desastre, h, x));
    const cl = IMPROVISO.clima(imp, r);
    const ond = imp.p ? 'conversa' : (onde && IMPROVISO.REACAO[onde] ? onde : 'ermo');
    if (cl && IMPROVISO.REACAO[ond] && IMPROVISO.REACAO[ond][cl] && Math.random() < 0.8) partes.push(IMPROVISO.frase(IMPROVISO.REACAO[ond][cl], h, x));
    return partes.join(' ');
  },

  /* ---------- zoeira com um colega ---------- */
  aliadoCitado(h, n) {
    for (const o of H.grupo()) {
      if (o.id === h.id || o.pv <= 0) continue;
      const pn = IMPROVISO.norm(IMPROVISO.pn(o));
      if (pn.length >= 3 && new RegExp(`\\b${pn}\\b`).test(n)) return o;
    }
    return null;
  },
  tipoZoeira(h, cls) {
    const n = ' ' + (cls.norm || IMPROVISO.norm(cls.texto)) + ' ';
    const a = IMPROVISO.aliadoCitado(h, n);
    if (!a) return null;
    const rx = IMPROVISO.RX;
    if (rx.roubo.test(n)) return { tipo: 'roubo', a };
    if (rx.braco.test(n)) return { tipo: 'braco', a };
    if (rx.peca.test(n)) return { tipo: 'peca', a };
    if (rx.briga.test(n) || cls.violento) return { tipo: 'briga', a };
    return null;
  },
  ZOEIRA: {
    pecaOk: ['%n arma a peça com uma paciência que nunca mostrou para nada útil. %A só percebe quando já é tarde.', '%A descobre a peça do pior jeito possível, na frente de todo mundo. %n assobia, olhando para o céu.', 'A peça de %n funciona perfeitamente. %A vai lembrar disso por muito tempo.', 'Quando %A finalmente entende o que aconteceu, %n já está do outro lado, com cara de santo de altar.'],
    pecaFalha: ['%A percebe tudo no meio do caminho e só levanta uma sobrancelha. %n finge que estava procurando outra coisa.', 'A peça desaba sobre o próprio %n, que agora carrega a prova do crime no cabelo.', '%A pega %n no flagra e sorri do jeito mais ameaçador que já se viu nessa estrada.'],
    vinganca: ['E é vingança: %n devolve, com juros, a que %A tinha pregado antes.', 'A conta estava aberta desde a última. Agora fechou.'],
    briga: ['%n e %A rolam no chão como dois sacos de batata com opinião. %V levanta primeiro.', 'É uma briga feia, desajeitada e muito barulhenta. %V sai por cima; %P sai com a dignidade amassada.', 'Ninguém se machuca de verdade, a não ser o orgulho de %P. %V já está contando vantagem.'],
    braco: ['O braço de %P toca a mesa com um estalo seco. %V finge que não fez força.', 'Os dois ficam vermelhos, as veias saltam, a mesa range. No fim, %V vence, e %P exige revanche.', '%V vence por um fio de cabelo, e passa o resto do dia lembrando todo mundo disso.']
  },
  zoeira(h, z, cls, out) {
    const a = z.a, s = IMPROVISO.st(), dia = Math.floor(G.dia);
    const imp = { tom: 'zoeira', motivos: [], g: 0, a: 0, o: 0, cdMod: 0 };
    if (z.tipo === 'roubo') return { roubo: true };
    const chave = `${z.tipo}:${[h.id, a.id].sort().join(':')}:${dia}`;
    if (s.boato[chave]) { out.push({ k: 'mau', t: `${h.nome} e ${a.nome} já fizeram isso hoje. A graça acaba se repetir demais.` }); return { feito: true, nada: true }; }
    s.boato[chave] = 1;
    let r;
    if (z.tipo === 'peca') {
      const per = /\b(fal|diz|cont|grit|engan|mentir)/.test(cls.norm || '') ? 'enganacao' : 'prestidigitacao';
      const vinga = s.rixa[h.id] === a.id;
      const cd = 10 + H.periciaBonus(a, 'percepcao');
      r = testeHeroi(h, { per, cd, vant: vinga });
      out.push({ k: r.ok ? 'bom' : 'mau', t: `Zoeira — ${h.nome} contra a atenção de ${a.nome}: ${r.texto}${vinga ? ' (vingança: vantagem)' : ''}: ${r.ok ? 'a peça pega' : 'pego no ato'}` });
      out.push({ k: 'livre', t: IMPROVISO.frase(r.ok ? IMPROVISO.ZOEIRA.pecaOk : IMPROVISO.ZOEIRA.pecaFalha, h, { ali: a }) });
      if (r.ok && vinga) { out.push({ k: 'livre', t: IMPROVISO.frase(IMPROVISO.ZOEIRA.vinganca, h, { ali: a }) }); delete s.rixa[h.id]; }
      if (r.ok) s.rixa[a.id] = h.id; else s.rixa[h.id] = a.id;
    } else {
      const ra = testeHeroi(h, { per: 'atletismo', cd: 0, semInsp: true });
      const rb = testeHeroi(a, { per: 'atletismo', cd: 0, semInsp: true });
      const venc = ra.total >= rb.total ? h : a, perd = venc === h ? a : h;
      r = { ok: venc === h };
      out.push({ k: 'n', t: `${z.tipo === 'braco' ? 'Queda de braço' : 'Briga entre amigos'} — ${h.nome} ${ra.total} contra ${a.nome} ${rb.total} (Atletismo): vence ${venc.nome}` });
      out.push({ k: 'livre', t: IMPROVISO.frase(z.tipo === 'braco' ? IMPROVISO.ZOEIRA.braco : IMPROVISO.ZOEIRA.briga, h, { ali: a, venc, perd }) });
      if (z.tipo === 'briga') { const antes = perd.pv; perd.pv = Math.max(1, perd.pv - 1); if (antes !== perd.pv) out.push({ k: 'mau', t: `${perd.nome} perde 1 PV e um pouco de pose.` }); }
    }
    const c = s.conta[h.id] = s.conta[h.id] || {};
    c.zoeira = (c.zoeira || 0) + 1;
    IMPROVISO.registrarProeza(h, cls, imp, r, 'zoeira', { ali: a.nome });
    IMPROVISO.alcunha(h, out);
    return { feito: true };
  },

  /* ---------- a cadeira: examinar demais a mesma coisa ---------- */
  objeto(cls) {
    const orig = String(cls.texto || '');
    const toks = orig.split(/\s+/).map(t => t.replace(/[^\p{L}\p{N}-]/gu, '')).filter(Boolean);
    const nt = toks.map(t => IMPROVISO.norm(t));
    const pula = new Set(['o', 'a', 'os', 'as', 'um', 'uma', 'de', 'do', 'da', 'no', 'na', 'em', 'esse', 'essa', 'este', 'esta', 'aquele', 'aquela', 'mais', 'vez', 'novamente', 'outra', 'novo', 'bem', 'perto', 'cuidado', 'com', 'para', 'pra', 'dentro', 'embaixo', 'debaixo', 'atras', 'eu', 'ele', 'ela', 'de novo', 'ainda', 'tambem', 'denovo', 'que', 'tem', 'ha']);
    const i = nt.findIndex(t => IMPROVISO.RX.obsessao.test(t) || /^(examin|investig|inspecion|analis|revist|vasculh|procur|olh|cheir|bat|apalp|tate|sacud|desmont|estud)/.test(t));
    if (i < 0) return null;
    for (let j = i + 1; j < nt.length; j++) {
      if (pula.has(nt[j]) || nt[j].length < 4 || /^(examin|investig|olh|procur)/.test(nt[j])) continue;
      return { n: nt[j], t: toks[j].toLowerCase() };
    }
    return null;
  },
  obsessao(h, cls) {
    const n = ' ' + (cls.norm || IMPROVISO.norm(cls.texto)) + ' ';
    if (!IMPROVISO.RX.obsessao.test(n)) return 0;
    const ob = IMPROVISO.objeto(cls);
    if (!ob) return 0;
    const s = IMPROVISO.st();
    const escopo = G.cena ? `c:${G.cena.id}:${G.cena.no}` : `l:${G.local}:${Math.floor(G.dia)}`;
    const k = `${escopo}|${ob.n}`;
    const o = s.obs[k] = s.obs[k] || { q: 0, d: G.dia };
    o.q += IMPROVISO.RX.deNovo.test(n) ? 2 : 1;
    o.d = G.dia;
    const ks = Object.keys(s.obs);
    if (ks.length > 120) for (const x of ks) if (G.dia - s.obs[x].d > 3) delete s.obs[x];
    cls._obj = ob;
    return o.q;
  },
  SECO: ['É %obj.', 'Continua sendo %obj.', 'Depois de muito exame, a conclusão do grupo é unânime e científica: é %obj.', '%Obj não tem segredo nenhum. %Obj sabe que vocês estão olhando.', 'É %obj. Sempre foi %obj. Vai morrer %obj.', '%Obj permanece, firme e %honesto, exatamente o que parece.'],
  seco(h, cls, q, out) {
    const ob = cls._obj || { t: 'isso', n: 'isso' };
    const um = /a$|as$/.test(ob.n) ? 'uma' : 'um';
    const art = `${um} ${ob.t}`;
    const T = IMPROVISO.um(IMPROVISO.SECO).replace(/%Obj/g, IMPROVISO.cap(/a$|as$/.test(ob.n) ? 'a ' + ob.t : 'o ' + ob.t)).replace(/%obj/g, art).replace(/%honesto/g, /a$|as$/.test(ob.n) ? 'honesta' : 'honesto');
    out.push({ k: 'livre', t: `${h.nome} examina ${/a$|as$/.test(ob.n) ? 'a' : 'o'} ${ob.t} mais uma vez. ${T}` });
    const s = IMPROVISO.st();
    const c = s.conta[h.id] = s.conta[h.id] || {};
    c.obsessao = (c.obsessao || 0) + 1;
    if (q >= 4 && !s.obs['achou|' + ob.n + '|' + G.local]) {
      s.obs['achou|' + ob.n + '|' + G.local] = { q: 1, d: G.dia + 365 };
      out.push({ k: 'bom', t: `De tanto mexer, ${h.nome} acha uma moeda de cobre esquecida embaixo d${/a$|as$/.test(ob.n) ? 'a' : 'o'} ${ob.t}. A persistência foi paga: 1 pc.` });
      out.push(...aplicarEfeitos([{ ouro: 0.01, em: h.id }], { ator: h.id }));
    }
    if (q >= 5 && typeof MESA !== 'undefined' && MESA.sistema) { try { MESA.sistema(`A mesa decide, por votação, que ${art} agora é membro honorário do grupo.`, h.id); } catch (e) { /* nada */ } }
    IMPROVISO.registrarProeza(h, cls, { tom: 'obsessao' }, { ok: true }, 'obsessao', { obj: art });
    IMPROVISO.alcunha(h, out);
  },

  /* ---------- memória: boato, cumprimento torto ---------- */
  nomeLugar(id) { return (LOCAIS[id] && LOCAIS[id].n) || 'algum lugar'; },
  BOATO: {
    genial: ['Em %lugar, contam de %n, que resolveu com uma ideia só o que ninguém resolvia. Dizem que avisou, com toda a calma: %fala', 'Ainda comentam em %lugar a esperteza de %n. Quem viu repete as palavras: %fala'],
    mestre: ['Em %lugar, falam de %n como de um general sem exército. O plano, contam, começava assim: %fala'],
    absurdoOk: ['Ainda riem em %lugar do dia em que %n anunciou: %fala E o pior é que deu certo.', 'Em %lugar, juram que %n disse %fala e o mundo, sem graça, obedeceu.'],
    absurdoFalha: ['Em %lugar, quando alguém faz besteira, dizem que "fez uma de %N". Parece que %n avisou antes: %fala', 'Em %lugar, contam rindo que %n disse %fala e que até hoje ninguém sabe o que %ele esperava.'],
    ousadoOk: ['Dizem que %n fez em %lugar uma coisa que só bêbado ou santo faria: %fala E saiu inteir%o.'],
    ousadoFalha: ['Em %lugar, mostram o lugar exato onde %n tentou: %fala Tem até uma marca no chão.'],
    zoeira: ['Contam que, em %lugar, %n pregou uma peça em %ali que a estrada inteira já sabe de cor.'],
    obsessao: ['Em %lugar, apontam %obj que %n examinou por tanto tempo que o dono agora cobra para olhar.'],
    crit: ['Em %lugar falam de %n, que fez o que disse (%fala) tão bem feito que parecia ensaiado.'],
    desastre: ['Em %lugar, contam três versões do desastre de %n. Em todas, começa com %fala']
  },
  textoBoato(p) {
    const h = H.porId(p.h) || { nome: p.n, genero: 'n' };
    const B = IMPROVISO.BOATO;
    let lista = null;
    if (p.tom === 'zoeira') lista = B.zoeira;
    else if (p.tom === 'obsessao') lista = B.obsessao;
    else if (p.des) lista = B.desastre;
    else if (p.tom === 'absurdo' || p.tom === 'doido') lista = p.ok ? B.absurdoOk : B.absurdoFalha;
    else if (p.tom === 'ousado') lista = p.ok ? B.ousadoOk : B.ousadoFalha;
    else if (p.tom === 'mestre' && p.ok) lista = B.mestre;
    else if (p.tom === 'genial' && p.ok) lista = B.genial;
    else if (p.crit) lista = B.crit;
    if (!lista) return '';
    if (!p.txt && !['zoeira', 'obsessao'].includes(p.tom)) return '';
    const fala = p.txt ? `«${p.txt.replace(/[.!?…]+$/, '')}».` : '«…».';
    return IMPROVISO.cap(IMPROVISO.sub(IMPROVISO.um(lista), h, { lugar: IMPROVISO.nomeLugar(p.l) }).replace(/%fala/g, fala).replace(/%ali/g, p.ali || 'um colega').replace(/%obj/g, p.obj || 'a coisa'));
  },
  /* um boato de proeza para a taverna daqui (uma vez por dia por lugar) */
  boato(local, semGastar) {
    const s = IMPROVISO.st(); if (!s || !s.proezas.length) return '';
    const L = LOCAIS[local]; if (!L) return '';
    const chave = `b:${local}:${Math.floor(G.dia)}`;
    if (!semGastar && s.boato[chave]) return '';
    const cand = s.proezas.filter(p => G.dia - p.d >= 0.5 && G.dia - p.d <= 120 && (p.l !== local || G.dia - p.d >= 2) && (p.reg === L.reg || Math.random() < 0.35));
    const p = IMPROVISO.um(cand);
    if (!p) return '';
    const t = IMPROVISO.textoBoato(p);
    if (t && !semGastar) s.boato[chave] = 1;
    return t;
  },
  /* a pessoa da conversa lembra de algo que o grupo fez aqui */
  lembranca(p) {
    const s = IMPROVISO.st(); if (!s || !s.proezas.length || !p) return '';
    const aqui = s.proezas.filter(x => x.l === p.local && G.dia - x.d <= 40 && x.tom !== 'direto' && H.porId(x.h) && !H.porId(x.h).morto);
    const x = IMPROVISO.um(aqui);
    if (!x) return '';
    const h = H.porId(x.h), P = DIALOGO._pn(p), N = IMPROVISO.pn(h);
    const L = {
      absurdo: [`${P} reconhece ${N} e tenta, sem sucesso, não rir.`, `${P} olha para ${N} e morde o lábio: claramente estava lá naquele dia.`],
      doido: [`${P} encara ${N} com uma mistura de medo e admiração. Ouviu falar da loucura.`],
      ousado: [`${P} mede ${N} de cima a baixo, como quem confere se está tudo no lugar depois daquilo.`],
      genial: [`${P} olha para ${N} com um respeito desconfiado: já ouviu falar da ideia.`],
      mestre: [`${P} trata ${N} com um cuidado novo, de quem sabe com quem está falando.`],
      zoeira: [`${P} pergunta, baixinho, se ${N} é quem pregou aquela peça. Pelo tom, quer aprender.`],
      obsessao: [`${P} afasta discretamente da vista de ${N} qualquer objeto que possa ser examinado.`]
    }[x.tom];
    return L ? IMPROVISO.um(L) : '';
  },

  /* ---------- ação livre fora de cena: tela do lugar e masmorra ---------- */
  ondeEstou() {
    if (G.masmorra && !G.masmorra.pausa) return 'masmorra';
    const L = LOCAIS[G.local] || {};
    const povo = (L.serv || []).length > 0 || ['vila', 'cidade', 'aldeia', 'capital', 'porto'].includes(L.tipo) || (typeof DIALOGO !== 'undefined' && DIALOGO.temGente && DIALOGO.temGente(G.local));
    return povo ? 'povoado' : 'ermo';
  },
  MAX_FORA: 2,
  quemPode() {
    const s = IMPROVISO.st(); if (!s) return [];
    const k = Math.floor(G.dia * 2);
    return H.grupo().filter(h => h.pv > 0 && !(s.fora[h.id] && s.fora[h.id].k === k && s.fora[h.id].n >= IMPROVISO.MAX_FORA));
  },
  usar(h) { const s = IMPROVISO.st(), k = Math.floor(G.dia * 2); const f = s.fora[h.id]; s.fora[h.id] = f && f.k === k ? { k, n: f.n + 1 } : { k, n: 1 }; },
  disponivelFora() { return !!(G && !G.cena && !G.combate && !G.final && H.grupo().length && IMPROVISO.quemPode().length); },
  botaoLocal() {
    if (!G || G.cena || G.combate || G.final) return '';
    const pode = IMPROVISO.quemPode().length;
    return pode
      ? '<button class="acao livre-imp" data-a="imp_abrir"><b>Fazer outra coisa por aqui…</b><span>Descrevam com as próprias palavras: o lugar responde</span></button>'
      : '<div class="acao bloq"><b>Fazer outra coisa por aqui…</b><span>Todos já fizeram o bastante por agora. Descansem ou sigam viagem.</span></div>';
  },
  SUGESTOES: {
    povoado: ['subir no telhado da taverna e olhar a estrada', 'espalhar que vem tempestade para o mercador baixar o preço da lona', 'desafiar o ferreiro para uma competição de caretas', 'pular do campanário no monte de feno', 'tocar alaúde na praça e passar o chapéu', 'perguntar ao coveiro quem foi enterrado sem pregos', 'colocar um sapo na caneca de %A'],
    ermo: ['procurar rastros frescos na lama', 'seguir os corvos: onde há corvo, há coisa morta, e onde há coisa morta, há quem matou', 'ensinar a cabra perdida a seguir o grupo', 'atravessar o rio a nado com a mochila na cabeça', 'subir na árvore mais alta e olhar em volta', 'catar raízes e cogumelos para o jantar'],
    masmorra: ['bater nas paredes procurando oco', 'jogar farinha no chão para ver por onde andam as coisas que não se vê', 'cantar baixinho para os mortos continuarem dormindo', 'descer pela corrente do poço sem corda', 'examinar a cadeira do canto']
  },
  abrir() {
    if (!IMPROVISO.disponivelFora()) { UI.toast('Agora não dá para tentar outra coisa.'); return; }
    const onde = IMPROVISO.ondeEstou();
    const hs = IMPROVISO.quemPode();
    const outro = H.grupo().find(x => x.id !== hs[0].id);
    const sug = U.embaralha(IMPROVISO.SUGESTOES[onde].map(t => t.replace(/%A/g, outro ? IMPROVISO.pn(outro) : 'um colega'))).slice(0, 4);
    IMPROVISO._sug = sug;
    UI.modal({ t: onde === 'masmorra' ? 'Fazer outra coisa aqui embaixo' : 'Fazer outra coisa por aqui', k: 'livre', html: () => {
      const quem = hs.length > 1
        ? `<fieldset class="livre-herois"><legend>Quem tenta</legend>${hs.map((h, i) => `<label><input type="radio" name="imp_heroi" value="${U.esc(h.id)}"${i === 0 ? ' checked' : ''}> ${U.esc(h.nome)} <small>${U.esc(SRD.classes[h.classe].n)} ${h.nivel}</small></label>`).join('')}</fieldset>`
        : `<input type="hidden" name="imp_heroi" value="${U.esc(hs[0].id)}"><p class="mini">Quem tenta: <b>${U.esc(hs[0].nome)}</b>.</p>`;
      return `${quem}<label>O que você tenta fazer?<textarea id="imp_txt" rows="3" maxlength="240" placeholder="Escrevam do jeito que falariam na mesa" data-foco></textarea></label>
        <p class="mini">Ideias, se faltar alguma (toque para usar):</p><div class="imp-sug">${sug.map((t, i) => `<button class="chip" data-a="imp_sug" data-v="${i}">${U.esc(t)}</button>`).join('')}</div>
        <p class="mini">Ideia boa ganha vantagem; plano de mestre, também CD menor. Absurdo é mais difícil, mas dado alto passa. Aposta ousada dói se der errado. Cada herói tenta até ${IMPROVISO.MAX_FORA} coisas a cada meio dia.</p>
        <div class="botoes"><button data-a="imp_ok">Tentar</button><button class="sec" data-a="fechar_modal">Deixar para lá</button></div>`;
    } });
  },
  sugerir(i) { const t = (IMPROVISO._sug || [])[+i]; const el = typeof document !== 'undefined' && document.getElementById ? document.getElementById('imp_txt') : null; if (el && t) { el.value = t; if (el.focus) el.focus(); } },
  confirmar() {
    const doc = typeof document !== 'undefined' ? document : null;
    const el = doc && doc.querySelector ? (doc.querySelector('input[name="imp_heroi"]:checked') || doc.querySelector('input[name="imp_heroi"]')) : null;
    const tx = doc && doc.getElementById ? doc.getElementById('imp_txt') : null;
    const hid = (el && el.value) || (IMPROVISO.quemPode()[0] || {}).id;
    const texto = String((tx && tx.value) || '').trim();
    if (!texto) { UI.toast('Escrevam o que o herói tenta fazer.', 'mau'); return; }
    UI.fecharModal();
    IMPROVISO.resolverFora(hid, texto);
  },
  _pend: null,
  pedirPericia(hid, texto) {
    IMPROVISO._pend = { hid, texto };
    UI.modal({ t: 'Que perícia isso pede?', k: 'livre', html: () => `<p>Não ficou claro como resolver isso. Escolham a perícia ou o atributo que mais combina com a tentativa.</p>
      <div class="livre-pericias">${Object.entries(SRD.pericias).map(([id, p]) => `<button class="chip" data-a="imp_pericia" data-v="${id}">${U.esc(p.n)}</button>`).join('')}${SRD.ATR.map(a => `<button class="chip" data-a="imp_pericia" data-v="atr:${a}">${U.esc(SRD.atr[a])}</button>`).join('')}</div>
      <div class="botoes"><button class="sec" data-a="fechar_modal">Desistir</button></div>` });
  },
  comPericia(v) { const pd = IMPROVISO._pend; IMPROVISO._pend = null; UI.fecharModal(); if (pd) IMPROVISO.resolverFora(pd.hid, pd.texto, v); },
  classificar(texto) {
    const cls = typeof LIVRE !== 'undefined' && LIVRE.classificar ? LIVRE.classificar(texto)
      : { texto, norm: IMPROVISO.norm(texto), per: null, atr: null, inf: '', violento: /\b(mat(ar|o)|atac|esfaque|apunhal|degol|soc(ar|o)|bater|chut)/.test(IMPROVISO.norm(texto)), cruel: false, bloqueio: null };
    return IMPROVISO.completar(cls);
  },
  cdBase() {
    if (typeof LIVRE !== 'undefined' && LIVRE._cdBase) { try { return LIVRE._cdBase(); } catch (e) { /* segue */ } }
    const L = LOCAIS[G.local]; const nv0 = (REGIOES[L && L.reg] || { nv: [1] }).nv[0];
    return nv0 <= 2 ? 12 : nv0 <= 4 ? 13 : nv0 <= 6 ? 14 : 15;
  },
  resolverFora(hid, texto, perForcada) {
    if (!IMPROVISO.disponivelFora()) return { estado: 'indisponivel' };
    const h = IMPROVISO.quemPode().find(x => x.id === hid);
    if (!h) { UI.toast('Esse herói já fez o bastante por agora.', 'mau'); return { estado: 'usado' }; }
    const t = String(texto || '').replace(/\s+/g, ' ').trim().slice(0, 300);
    if (!t) return { estado: 'vazio' };
    const cls = IMPROVISO.classificar(t);
    if (cls.bloqueio) {
      UI.modal({ t: 'Não por aqui', html: `<p>${cls.bloqueio === 'sexual' ? 'A crônica não segue por esse caminho. Escolham outra coisa.' : 'A crônica não mostra isso: crianças ficam fora do alcance das lâminas de vocês. Escolham outra coisa.'}</p><div class="botoes"><button data-a="imp_abrir">Tentar outra coisa</button><button class="sec" data-a="fechar_modal">Deixar para lá</button></div>` });
      return { estado: 'bloqueado' };
    }
    const onde = IMPROVISO.ondeEstou();
    const out = [];
    const mt = IMPROVISO.meta(h, t);
    if (mt) {
      UI.modal({ t: 'A crônica responde', k: 'livre', html: `<div class="texto"><p>${U.esc(mt.t)}</p></div><p class="mini">${U.esc(mt.explica)}</p><div class="botoes"><button data-a="imp_abrir">Tentar outra coisa</button><button class="sec" data-a="fechar_modal">Deixar para lá</button></div>` });
      return { estado: 'meta' };
    }
    /* zoeira com um colega */
    const z = IMPROVISO.tipoZoeira(h, cls);
    if (z) {
      if (z.tipo === 'roubo' && typeof FURTO !== 'undefined') { IMPROVISO.usar(h); FURTO.abrir(h.id); return { estado: 'feito' }; }
      IMPROVISO.usar(h);
      IMPROVISO.zoeira(h, z, cls, out);
      return IMPROVISO.mostrar(h, cls, null, null, out, onde, 'Zoeira');
    }
    /* a cadeira */
    const q = IMPROVISO.obsessao(h, cls);
    if (q >= 3) { IMPROVISO.usar(h); IMPROVISO.seco(h, cls, q, out); return IMPROVISO.mostrar(h, cls, null, null, out, onde, 'É o que é'); }
    if (perForcada) {
      const s = String(perForcada);
      if (s.startsWith('atr:') && SRD.ATR.includes(s.slice(4))) { cls.atr = s.slice(4); cls.per = null; }
      else if (SRD.pericias[s]) { cls.per = s; cls.atr = null; }
    }
    if (!cls.per && !cls.atr) { IMPROVISO.pedirPericia(h.id, t); return { estado: 'pericia' }; }
    IMPROVISO.usar(h);
    const imp = IMPROVISO.ler(h, cls, onde);
    const linhas = [];
    const tent = IMPROVISO.tentativa(h, imp);
    linhas.push(tent || `${h.nome} tenta ${typeof LIVRE !== 'undefined' && LIVRE._acao ? LIVRE._acao(cls) : 'a sorte'}.`);
    if (q === 2 && cls._obj) linhas.push(`${h.nome} examina ${cls._obj.t} outra vez, com mais atenção do que ${cls._obj.t} merece.`);
    const marca = IMPROVISO.cat(cls) === 'social' && typeof DIALOGO !== 'undefined' && DIALOGO.marcado(h);
    const rodar = () => {
      const r = IMPROVISO.rodarFora(h, cls, imp, out, onde, marca);
      linhas.push(IMPROVISO.resultado(h, imp, r, onde) || (r.ok ? 'Dá certo.' : 'Não dá.'));
      return r;
    };
    const r = typeof LANCES !== 'undefined' && LANCES.capturar ? LANCES.capturar(rodar)() : rodar();
    return IMPROVISO.mostrar(h, cls, imp, r, out, onde, null, linhas);
  },
  rodarFora(h, cls, imp, out, onde, marca) {
    const r = IMPROVISO.rolagem(h, cls, imp, IMPROVISO.cdBase(), out, { desv: marca, onde });
    IMPROVISO.palco(h, cls, imp, r, out, onde);
    if (cls.cruel) out.push(...aplicarEfeitos([{ trevas: 1, em: h.id }], { ator: h.id }));
    IMPROVISO.depois(h, cls, imp, r, out, onde);
    return r;
  },
  /* o que acontece de fato, conforme o lugar e o tipo da tentativa */
  palco(h, cls, imp, r, out, onde) {
    const L = LOCAIS[G.local] || {};
    const reg = L.reg;
    const per = cls.per || ({ for: 'atletismo', des: 'acrobacia', con: 'con', int: 'investigacao', sab: 'percepcao', car: 'persuasao' })[cls.atr] || 'percepcao';
    const cat = IMPROVISO.cat(cls);
    const fx = [];
    const dobro = r.ok && (r.crit || imp.tom === 'ousado' || imp.tom === 'mestre');
    const val = base => (typeof DIALOGO !== 'undefined' && DIALOGO._val ? DIALOGO._val(reg, base) : base);
    const ver = raio => {
      if (typeof ERMOS === 'undefined' || L.x === undefined) return [];
      let novos = [];
      try { novos = ERMOS.revelarPerto(L.x, L.y, raio) || []; } catch (e) { novos = []; }
      if (novos.length) out.push({ k: 'bom', t: `Do alto, ou de tanto olhar, vocês notam ao longe: ${novos.slice(0, 4).map(id => (LOCAIS[id] ? LOCAIS[id].n : id)).join(', ')}${novos.length > 4 ? ' e mais' : ''}. Está no mapa.` });
      return novos;
    };
    const pista = () => { if (!G.flags._orientacao) { G.flags._orientacao = 1; out.push({ k: 'bom', t: 'Pista: +1d4 no próximo teste do grupo.' }); } };
    const cultura = chave => { try { const c = CULTURAS[reg]; const v = c && [].concat(c[chave] || []); return v && v.length ? IMPROVISO.um(v.map(x => (typeof x === 'string' ? x : x.desc || x.n || ''))).replace(/^\s+/, '') : ''; } catch (e) { return ''; } };
    if (cls.violento && onde === 'povoado') return IMPROVISO.briga(h, r, out);
    if (!r.ok) {
      if (r.auto) return;
      if (cat === 'fisico') { if (!(imp.tom === 'ousado')) IMPROVISO.ferir(h, U.rolar('1d4', { mudo: 1 }).total, out, 'O tombo cobra'); return; }
      if (cat === 'social' && onde === 'povoado' && typeof DIALOGO !== 'undefined') {
        const lg = DIALOGO._lugar(G.local); lg.frio = Math.max(lg.frio || 0, G.dia + (imp.tom === 'absurdo' ? 1 : 2));
        out.push({ k: 'mau', t: imp.tom === 'absurdo' ? 'As pessoas daqui vão rir disso por um dia inteiro. Não com vocês: de vocês.' : 'As pessoas daqui vão lembrar disso por uns dias.' });
        return;
      }
      out.push({ k: 'n', t: onde === 'masmorra' ? 'O tempo passa; a pedra continua guardando o que guarda.' : 'A tarde passa, e a tentativa não deixa nada além de cansaço.' });
      return;
    }
    if (r.auto) { if (/\b(afi|limp)/.test(cls.norm || '')) out.push({ k: 'n', t: 'A lâmina fica pronta; o espírito também.' }); return; }
    if (onde === 'masmorra') {
      if (cat === 'mental' || per === 'percepcao') { pista(); return; }
      if (cat === 'fisico') { const v = val(0.3 + Math.random() * 0.7) * (dobro ? 2 : 1); fx.push({ ouro: Math.round(v * 100) / 100, em: h.id }); }
      else { out.push({ k: 'livre', t: 'A voz ecoa pelos corredores. Lá embaixo, alguma coisa responde, e depois se cala, como quem anota.' }); pista(); }
    } else if (cat === 'social') {
      if (onde === 'povoado') {
        if (per === 'atuacao') { const pp = U.r(6) * (dobro ? 2 : 1); fx.push({ ouro: pp / 10, em: h.id }); out.push({ k: 'livre', t: 'Algumas moedas caem no chapéu, e uma delas é de verdade.' }); }
        else if (per === 'persuasao' && typeof DIALOGO !== 'undefined' && DIALOGO._desconto) { const ms = []; DIALOGO._desconto(G.local, dobro ? 20 : 10, 3, ms); out.push(...ms.map(m => (typeof m === 'string' ? { k: 'bom', t: m } : m))); if (!ms.length) out.push({ k: 'bom', t: `Os comerciantes daqui vão fazer preço melhor por uns dias (${dobro ? 20 : 10}%).` }); }
        else if (per === 'enganacao') { const v = val(0.2 + Math.random() * 0.4); fx.push({ ouro: Math.round(v * 100) / 100, em: h.id }); if (Math.random() < 0.3 && typeof DIALOGO !== 'undefined') { const lg = DIALOGO._lugar(G.local); lg.frio = Math.max(lg.frio || 0, G.dia + 2); out.push({ k: 'mau', t: 'Funcionou, mas alguém ficou com a pulga atrás da orelha.' }); } }
        else if (per === 'intimidacao') { G.flags._amizade = 1; out.push({ k: 'bom', t: 'O povo daqui abre caminho. Na próxima conversa difícil, a lembrança ajuda (vantagem no próximo teste de Carisma do grupo).' }); }
        else { G.flags._amizade = 1; out.push({ k: 'bom', t: 'Fica uma boa vontade no ar: vantagem no próximo teste de Carisma do grupo.' }); }
        const pq = cultura('pequenas'); if (pq && Math.random() < 0.5) out.push({ k: 'livre', t: `Na conversa que vem depois, alguém conta: ${pq}` });
      } else { const nv = ver(0.05); if (!nv.length) pista(); }
    } else if (cat === 'fisico') {
      if (per === 'furtividade') { pista(); if (onde === 'povoado') { const pq = cultura('pequenas') || cultura('lendas'); if (pq) out.push({ k: 'livre', t: `Escondid${IMPROVISO.gen(h, 'o')} num canto, ${h.nome} ouve uma conversa que não era para ouvir: ${pq}` }); } }
      else if (per === 'prestidigitacao' && onde === 'povoado') {
        const v = val(0.3 + Math.random() * 0.6) * (dobro ? 1.5 : 1); fx.push({ ouro: Math.round(v * 100) / 100, em: h.id });
        const s = IMPROVISO.st(); s.crimes = s.crimes || {}; s.crimes[G.local] = (s.crimes[G.local] || 0) + 1;
        if (s.crimes[G.local] >= 2 && typeof DIALOGO !== 'undefined') { const lg = DIALOGO._lugar(G.local); lg.frio = Math.max(lg.frio || 0, G.dia + 4); out.push({ k: 'mau', t: 'É a segunda bolsa que some por aqui desde que vocês chegaram. As pessoas começam a fazer contas.' }); }
      } else { const nv = ver(dobro ? 0.08 : 0.05); if (!nv.length) { const v = val(0.2 + Math.random() * 0.5); fx.push({ ouro: Math.round(v * 100) / 100, em: h.id }); } }
    } else {
      if (per === 'sobrevivencia' || per === 'natureza') { const q = U.r(3) + (dobro ? 2 : 0); fx.push({ item: 'racao', q, em: h.id }); if (Math.random() < 0.4) ver(0.04); }
      else if (per === 'medicina') { const alvo = H.grupo().filter(x => x.pv > 0).sort((a, b) => a.pv / H.pvMax(a) - b.pv / H.pvMax(b))[0] || h; out.push(...aplicarEfeitos([{ cura: dobro ? '2d4+2' : '1d4+1' }], { ator: alvo.id })); }
      else if (['historia', 'arcanismo', 'religiao'].includes(per)) { const t = cultura(per === 'religiao' ? 'fe' : 'lendas') || cultura('pequenas'); if (t) out.push({ k: 'livre', t: `${h.nome} lembra: ${t}` }); pista(); }
      else if (per === 'intuicao' && onde === 'povoado' && typeof DIALOGO !== 'undefined' && DIALOGO._desconto) { const ms = []; DIALOGO._desconto(G.local, 5, 1, ms); out.push({ k: 'bom', t: 'Dá para ver quem aqui é honesto e quem não é: preço 5% melhor hoje.' }); }
      else { const nv = per === 'percepcao' || per === 'investigacao' ? ver(dobro ? 0.07 : 0.045) : []; if (!nv.length) pista(); }
    }
    if (fx.length) out.push(...aplicarEfeitos(fx, { ator: h.id }));
  },
  /* briga na rua: agora é com o povo, e o grupo escolhe como acaba */
  briga(h, r, out) {
    const n = H.grupo().length;
    const inim = ['srd_bruto', 'bandido', 'dlg_capanga'].find(id => BEST[id]);
    const rodada = Math.max(0.1, 0.2 * n);
    out.push({ k: 'mau', t: r.ok ? `${h.nome} acerta primeiro. Isso não acaba a briga: começa.` : `${h.nome} erra, e a rua inteira viu.` });
    IMPROVISO._briga = { hid: h.id, inim, rodada, n };
    return { briga: true };
  },
  abrirBriga() {
    const b = IMPROVISO._briga; IMPROVISO._briga = null;
    if (!b) return;
    const h = H.porId(b.hid);
    const L = LOCAIS[G.local];
    const op = [];
    if (b.inim) op.push({ t: 'Encarar a briga', luta: { inim: [[b.inim, Math.max(1, Math.ceil(b.n / 2))]], ok: 'venceu', fuga: 'fugiu' } });
    op.push({ t: `Pagar uma rodada para todos e pedir desculpas (${BOLSO.texto(BOLSO.pc(b.rodada * 10))})`, se: { ouro: b.rodada * 10 }, mostrar: `custa ${BOLSO.texto(BOLSO.pc(b.rodada * 10))}`, fx: [{ ouro: -b.rodada * 10 }], ir: 'paz' });
    op.push({ t: 'Sair correndo pela viela', teste: { per: 'acrobacia', cd: 12 }, ok: 'fugiu', falha: 'pego' });
    CENA.dinamica('_imp_briga_' + U.uid(), {
      t: `Briga em ${L ? L.n : 'algum lugar'}`,
      nos: {
        ini: { txt: [`${h ? h.nome : 'Alguém'} começou, e agora meia rua quer terminar. Banquetas voam, alguém grita por um irmão, e um sujeito do tamanho de uma porta arregaça as mangas.`, 'A guarda ainda não chegou. Ainda.'], op },
        venceu: { txt: 'Quando a poeira baixa, vocês são os únicos de pé. Ganharam a briga e a fama de encrenqueiros.', op: [{ t: 'Ajudar a levantar os caídos', fx: [{ rep: 'povo', v: 0 }], fim: true }, { t: 'Sair antes que a guarda chegue', fx: [{ rep: 'povo', v: -1 }], fim: true }] },
        paz: { txt: 'Uma rodada resolve o que os punhos não resolveriam. Daqui a pouco tem gente brindando ao nome de vocês, errado, mas brindando.', op: [{ t: 'Brindar junto', fim: true }, { t: 'Aproveitar o clima e perguntar o que se fala por aqui', fx: [{ _int: 'imp_boato' }], fim: true }] },
        fugiu: { txt: 'A viela é estreita, escura e cheira a peixe, mas leva para longe. Atrás de vocês, a briga continua sem os convidados de honra.', op: [{ t: 'Rir até perder o fôlego', fim: true }, { t: 'Voltar de fininho mais tarde', fim: true }] },
        pego: { txt: 'A viela termina num muro, e o muro termina com vocês sendo alcançados. Apanham um pouco, perdem a pose e algumas moedas no tumulto.', fx: [{ dano: '1d4', t: 'cont', em: 'ator' }, { ouro: -0.5 }], op: [{ t: 'Levantar e ir embora', fim: true }, { t: 'Jurar vingança, baixinho', fim: true }] }
      }
    }, { origem: 'chegada', ator: b.hid });
  },
  /* modal de resultado da ação fora de cena: sempre com pelo menos duas saídas */
  mostrar(h, cls, imp, r, out, onde, titulo, linhas) {
    const tt = titulo || (imp ? ({ genial: 'Uma ideia', mestre: 'Um plano', absurdo: 'Uma das suas', doido: 'Uma loucura', ousado: 'Uma aposta', trivial: 'Coisa simples' })[imp.tom] || 'Ação livre' : 'Ação livre');
    const narr = (linhas || []).concat(out.filter(m => m.k === 'livre').map(m => m.t));
    const mec = out.filter(m => m.k !== 'livre');
    registrar(`${h.nome}: ${narr.join(' ')}`.slice(0, 400), 'n');
    const briga = IMPROVISO._briga;
    const podeMais = IMPROVISO.quemPode().length > 0;
    const bts = briga
      ? '<button data-a="imp_briga">Ver no que vai dar</button><button class="sec" data-a="imp_briga">Respirar fundo e encarar</button>'
      : `<button data-a="fechar_modal">Seguir</button>${podeMais ? '<button class="sec" data-a="imp_abrir">Tentar outra coisa</button>' : ''}<button class="sec" data-a="imp_mesa">Comentar na mesa</button>`;
    UI.modal({ t: tt, k: 'livre', travado: briga ? 1 : 0, html: `<div class="texto">${narr.map(p => `<p>${U.esc(p)}</p>`).join('')}</div>${mec.length ? `<ul class="msgs">${mec.map(m => `<li class="${m.k || ''}">${U.esc(m.t)}</li>`).join('')}</ul>` : ''}<div class="botoes">${bts}</div>` });
    UI.render();
    Salvar.gravar();
    return { estado: 'feito' };
  },

  /* ---------- diário: proezas e vexames ---------- */
  ROT: { genial: 'ideia', mestre: 'plano de mestre', absurdo: 'absurdo', doido: 'loucura', ousado: 'aposta', zoeira: 'zoeira', obsessao: 'a cadeira', direto: 'proeza', trivial: '' },
  htmlDiario() {
    const s = IMPROVISO.st();
    const ps = s ? s.proezas.slice().reverse().slice(0, 60) : [];
    const alc = G.herois.filter(h => h.alcunha && !h.morto);
    const conta = id => { const c = (s && s.conta[id]) || {}; return Object.entries(c).filter(([, v]) => v > 0).map(([k, v]) => `${({ vexame: 'vexames', legal: 'regra do legal' })[k] || IMPROVISO.ROT[k] || k} ${v}`).join(' · '); };
    return `${alc.length ? `<h3>Alcunhas</h3><ul class="feitas">${alc.map(h => `<li><b>${U.esc(h.nome)}</b>, ${U.esc(h.alcunha)}</li>`).join('')}</ul>` : ''}
      <h3>Placar da mesa</h3>${H.todos().length ? `<ul class="feitas">${H.todos().map(h => `<li>${U.esc(h.nome)} <small>${U.esc(conta(h.id) || 'ainda nada para contar')}</small></li>`).join('')}</ul>` : ''}
      <h3>Proezas e vexames</h3>${ps.length ? `<ol class="cronica">${ps.map(p => `<li class="${p.ok ? 'bom' : 'mau'}"><small>dia ${Math.floor(p.d)} · ${U.esc(IMPROVISO.nomeLugar(p.l))} · ${U.esc(IMPROVISO.ROT[p.tom] || '')}</small> ${U.esc(IMPROVISO.linhaCronica(p))}</li>`).join('')}</ol>` : '<p class="mini">Nada ainda. Usem "Fazer outra coisa…" nas cenas, nos lugares e nas lutas: o que for genial, absurdo ou ousado fica aqui, e o mundo vai lembrar.</p>'}`;
  },

  /* ---------- estilo ---------- */
  css: `
.acao.livre-imp { border-left: 3px dashed var(--latao); }
.imp-sug { display: flex; flex-wrap: wrap; gap: 0.35em; margin: 0.2em 0 0.8em; }
.imp-sug .chip { text-align: left; font-size: 0.85em; }
.cond.alcunha { background: transparent; border: 1px solid var(--latao); color: var(--latao); font-style: italic; }
.boato { font-style: italic; color: var(--osso2); border-left: 2px solid var(--latao); padding-left: 0.7em; }
.cb-improviso h4 { margin: 0.8em 0 0.3em; }
.cb-improviso .lista { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 0.4em; }
.cb-improviso .lista button { text-align: left; }
.cb-improviso .lista button span { display: block; font-size: 0.8em; color: var(--osso3); }
`,
  _estilo() {
    if (IMPROVISO._temEstilo || typeof document === 'undefined' || !document.createElement || !document.head) return;
    IMPROVISO._temEstilo = true;
    const st = document.createElement('style'); st.textContent = IMPROVISO.css; document.head.appendChild(st);
  }
};

/* ---------- ganchos no LIVRE (ação livre dentro das cenas) ---------- */
(function () {
  if (typeof LIVRE === 'undefined') return;
  const L0 = {};
  for (const k of ['classificar', '_plano', '_narrarTentativa', '_narrarResultado', 'resolver', '_executar']) L0[k] = LIVRE[k];
  if (L0.classificar) LIVRE.classificar = function (texto) { return IMPROVISO.completar(L0.classificar.call(LIVRE, texto)); };
  if (L0._plano) LIVRE._plano = function (cls) { const p = L0._plano.call(LIVRE, cls); cls._plano = p; return p; };
  if (L0._narrarTentativa) LIVRE._narrarTentativa = function (h, cls) {
    const def = G && G.cena && C.cenas[G.cena.id];
    cls.imp = cls.imp || IMPROVISO.ler(h, cls, def && def.dlg ? 'conversa' : IMPROVISO.ondeEstou());
    return IMPROVISO.tentativa(h, cls.imp) || L0._narrarTentativa.call(LIVRE, h, cls);
  };
  /* a rolagem do LIVRE, com o tom da jogada (mesma linha de log) */
  LIVRE._rolar = function (h, cls, cd, out, forcada) {
    const def = G && G.cena && C.cenas[G.cena.id];
    const onde = def && def.dlg ? 'conversa' : IMPROVISO.ondeEstou();
    const imp = cls.imp = cls.imp || IMPROVISO.ler(h, cls, onde);
    const plano = cls._plano;
    const teste = !plano || plano.tipo === 'teste' || (def && def.dlg);
    const marca = IMPROVISO.cat(cls) === 'social' && typeof DIALOGO !== 'undefined' && DIALOGO.marcado(h);
    const r = IMPROVISO.rolagem(h, cls, imp, cd, out, { teste, forcada, desv: marca, onde });
    cls._r = r;
    IMPROVISO.depois(h, cls, imp, r, out, onde === 'conversa' ? 'povoado' : onde);
    return r;
  };
  if (L0._narrarResultado) LIVRE._narrarResultado = function (h, cls, ok) {
    const base = L0._narrarResultado.call(LIVRE, h, cls, ok);
    const imp = cls.imp, r = cls._r || { ok };
    if (!imp || imp.tom === 'direto' && !r.crit && !r.desastre && !r.simMas) return base;
    const def = G && G.cena && C.cenas[G.cena.id];
    const extra = IMPROVISO.resultado(h, imp, r, def && def.dlg ? 'conversa' : IMPROVISO.ondeEstou());
    return extra ? `${base} ${extra}` : base;
  };
  /* zoeira com colega e a cadeira examinada três vezes não mexem na cena */
  if (L0.resolver) LIVRE.resolver = function (hid, texto, perForcada) {
    if (!perForcada && LIVRE.disponivel && LIVRE.disponivel()) {
      const h = LIVRE._quem().find(x => x.id === hid);
      const t = String(texto || '').replace(/\s+/g, ' ').trim().slice(0, 300);
      if (h && t) {
        const mt = IMPROVISO.meta(h, t);
        if (mt) { G.cena.msgs = (G.cena.msgs || []).concat([{ k: 'livre', t: mt.t }, { k: 'n', t: mt.explica }]); UI.render(); return { estado: 'meta' }; }
        const cls = LIVRE.classificar(t);
        if (!cls.bloqueio) {
          const out = [];
          const z = IMPROVISO.tipoZoeira(h, cls);
          if (z && z.tipo === 'roubo' && typeof FURTO !== 'undefined') { LIVRE._marcar(h.id); FURTO.abrir(h.id); return { estado: 'feito' }; }
          if (z) { LIVRE._marcar(h.id); IMPROVISO.zoeira(h, z, cls, out); G.cena.msgs = (G.cena.msgs || []).concat(out); UI.render(); Salvar.gravar(); return { estado: 'feito' }; }
          const q = IMPROVISO.obsessao(h, cls);
          if (q >= 3) { LIVRE._marcar(h.id); IMPROVISO.seco(h, cls, q, out); G.cena.msgs = (G.cena.msgs || []).concat(out); UI.render(); Salvar.gravar(); return { estado: 'feito' }; }
        }
      }
    }
    return L0.resolver.call(LIVRE, hid, texto, perForcada);
  };
  /* os dados 3D também rolam na ação livre */
  if (L0._executar && typeof LANCES !== 'undefined' && LANCES.capturar) LIVRE._executar = LANCES.capturar(L0._executar);
})();

/* ---------- ganchos no DIALOGO: quem estava lá lembra ---------- */
(function () {
  if (typeof DIALOGO === 'undefined') return;
  const rg = DIALOGO._reacaoGrupo, fl = DIALOGO._falatorio;
  if (rg) DIALOGO._reacaoGrupo = function (p) { const b = rg.call(DIALOGO, p); if (b) return b; return Math.random() < 0.45 ? IMPROVISO.lembranca(p) : ''; };
  if (fl) DIALOGO._falatorio = function (p) { if (Math.random() < 0.25) { const t = IMPROVISO.boato(p.local, true); if (t) return t; } return fl.call(DIALOGO, p); };
})();

/* ---------- efeitos internos e ações ---------- */
if (typeof INTERNOS !== 'undefined') INTERNOS.imp_boato = () => { const t = IMPROVISO.boato(G.local, true); return t ? [{ k: 'livre', t }] : [{ k: 'n', t: 'Hoje ninguém tem nada de novo para contar sobre vocês. Ainda.' }]; };
if (typeof ACOES2 !== 'undefined') {
  Object.assign(ACOES2, {
    imp_abrir() { UI.modais = UI.modais.filter(m => m.k !== 'livre'); IMPROVISO.abrir(); },
    imp_ok() { IMPROVISO.confirmar(); },
    imp_sug(v) { IMPROVISO.sugerir(v); },
    imp_pericia(v) { IMPROVISO.comPericia(v); },
    imp_briga() { UI.fecharModal(); IMPROVISO.abrirBriga(); },
    imp_mesa() { UI.fecharModal(); if (typeof MESA !== 'undefined' && MESA.abrir) MESA.abrir(true); else UI.render(); },
    cena_pausa() { if (!G.cena || G.combate) return; G.cena.pausa = G.cena.no; G.cena.msgs = [{ k: 'n', t: 'O grupo para um pouco. Ninguém fala; cada um pesa o que vem.' }].concat(descansoCurto()); Salvar.gravar(); UI.render(); }
  });
}
if (typeof UI !== 'undefined' && Array.isArray(UI.posRender)) UI.posRender.push(() => IMPROVISO._estilo());
