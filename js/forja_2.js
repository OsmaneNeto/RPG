/* Crônicas de Vaelmor — a tela da FORJA e da COLETA (a lógica fica em js/forja.js e js/materiais.js).
   Na tela do lugar entra uma seção "Ofícios" (embrulho de UI.htmlLocal, sem editar js/ui.js): a forja, os
   especialistas que estão ali e a coleta do lugar, quando houver.
   A janela da forja: quem forja e como (forja do lugar, com a ajuda de um especialista, por encomenda ou no campo), o
   tipo (todas as armas do SRD, armaduras, escudo, cajados e focos, ferramentas), os materiais (metal com quantidade,
   pedra, runa e coisa mística), o resultado calculado com o custo, os dias e a chance de cada teste, o nome, a
   descrição e a IMAGEM OBRIGATÓRIA. Sem imagem, o botão "Forjar" fica bloqueado, com o motivo escrito.
   A imagem: PNG, JPEG ou WebP; o cabeçalho do arquivo é conferido, a imagem é decodificada pelo navegador, reduzida no
   canvas para 512 px e até ~200 KB e conferida de novo pelos bytes (FORJA.validarImagem). Com o editor de recorte
   (RECORTE.abrir, js/recorte.js, de outro módulo) a imagem passa por ele antes.
   O rascunho mora em UI.forja (interface, fora do save); a ação forja_forjar chama FORJA.criar(rascunho, imagem). */
'use strict';

const FORJA_UI = {
  ABA_MAT: [['metal', 'Metal principal'], ['pedra', 'Pedra rara'], ['runa', 'Runa'], ['mistico', 'Coisa mística']],
  /* ---------- o rascunho ---------- */
  r() { return UI.forja || null; },
  novo(esp) {
    const g = H.grupo().filter(h => h.local === G.local);
    const melhor = g.slice().sort((a, b) => (FORJA.proficiente(b) - FORJA.proficiente(a)) || (H.mod(b, 'for') - H.mod(a, 'for')))[0] || g[0];
    const r = { hid: melhor ? melhor.id : null, modo: 'forja', esp: null, grupo: 'marciais', tipo: 'espada_longa', metal: null, qMetal: 0, pedra: null, runa: null, qRuna: 1, runaModo: 'dano', mistico: null, qMistico: 1, nome: '', desc: '', img: null };
    const modos = melhor ? FORJA.modos(melhor) : [];
    const m = esp ? modos.find(x => x.modo === 'ajuda' && x.esp === esp) : modos.find(x => x.ok);
    if (m) { r.modo = m.modo; r.esp = m.esp || null; }
    const metais = FORJA_UI.temos('metal', melhor);
    r.metal = metais.length ? metais.sort((a, b) => SRD.itens[b[0]].mat.grau - SRD.itens[a[0]].mat.grau)[0][0] : null;
    FORJA_UI.ajustarQtd(r);
    return r;
  },
  /* materiais de um grupo que quem está junto do herói tem: [[id, quantidade]] */
  temos(g, h) {
    if (!h) return [];
    return MATERIAIS.doGrupo(g).map(id => [id, FORJA.qtdJuntos(h, id)]).filter(([, q]) => q > 0);
  },
  ajustarQtd(r) {
    const t = r.tipo && FORJA.tipo(r.tipo);
    const h = H.porId(r.hid);
    const tem = r.metal && h ? FORJA.qtdJuntos(h, r.metal) : 0;
    const massa = t ? t.massa : 1;
    r.qMetal = U.clamp(r.qMetal || massa, massa, Math.max(massa, Math.min(tem, massa + FORJA.CFG.EXTRA_MAX)));
  },
  previa() { const r = FORJA_UI.r(); return r ? FORJA.previa(r, r.img) : null; },

  /* ---------- abrir ---------- */
  abrir(esp) {
    if (!G || G.combate || G.cena) { UI.toast('Agora não.', 'mau'); return; }
    if (!UI.forja || (esp && UI.forja.esp !== esp) || !H.porId(UI.forja.hid) || H.porId(UI.forja.hid).local !== G.local) UI.forja = FORJA_UI.novo(esp);
    FORJA_UI.css();
    UI.modal({ t: 'A forja', k: 'largo forja-modal', forja: 1, html: () => FORJA_UI.html() });
  },

  /* ---------- a janela ---------- */
  esc: s => U.esc(s == null ? '' : s),
  po: po => BOLSO.texto(BOLSO.pc(po)),
  html() {
    const r = FORJA_UI.r();
    if (!r) return '';
    const pr = FORJA_UI.previa();
    const h = H.porId(r.hid);
    return `<div class="fj">
      <div class="fj-col">
        ${FORJA_UI.htmlQuem(r, h)}
        ${FORJA_UI.htmlTipo(r)}
        ${FORJA_UI.htmlMateriais(r, h)}
      </div>
      <div class="fj-col fj-lado">
        ${FORJA_UI.htmlResultado(r, pr)}
        ${FORJA_UI.htmlNome(r)}
        ${FORJA_UI.htmlImagem(r, pr)}
        ${FORJA_UI.htmlBotao(pr)}
      </div></div>`;
  },
  htmlQuem(r, h) {
    const g = H.grupo().filter(x => x.local === G.local);
    const abas = g.map(x => `<button class="sec ${x.id === r.hid ? 'on' : ''}" data-a="forja_heroi" data-v="${x.id}">${FORJA_UI.esc(x.nome)}${FORJA.proficiente(x) ? ' <small>· ferreiro</small>' : ''}</button>`).join('');
    const modos = h ? FORJA.modos(h) : [];
    const ops = modos.map(m => {
      const v = m.modo + (m.esp ? ':' + m.esp : '');
      const on = r.modo === m.modo && (r.esp || null) === (m.esp || null);
      const e = m.esp && FORJA.ESP[m.esp];
      const desc = m.modo === 'forja' ? `${FORJA.CFG.ALUGUEL} po por dia de forja; ${FORJA_UI.esc(h ? h.nome : '')} faz o teste com +${FORJA.CFG.FORJA_BONUS}`
        : m.modo === 'ajuda' ? `${e.papel}; vantagem no teste de ${e.area === 'runa' || e.area === 'mistico' ? 'Arcanismo' : 'forja'} · ${FORJA_UI.po(e.diaria)} por dia`
          : m.modo === 'encomenda' ? `${FORJA_UI.esc(e.n.split(' ')[0])} faz sozinh${e.desc.includes('mulher') ? 'a' : 'o'} (bônus +${e.bonus} no que é do ofício dele) · ${FORJA_UI.po(e.diaria * FORJA.CFG.ENCOMENDA)} por dia`
            : m.ok ? 'sem forja: o metal rende um grau abaixo e leva o dobro dos dias' : m.motivo;
      return `<button class="op${on ? ' on' : ''}" data-a="forja_modo" data-v="${FORJA_UI.esc(v)}" ${m.ok ? '' : 'disabled'}><b>${FORJA_UI.esc(m.rot)}</b><span>${desc}</span></button>`;
    }).join('');
    const esps = FORJA.especialistasAqui();
    const retratos = esps.length && typeof IMAGEM !== 'undefined' ? `<div class="fj-esp">${esps.map(id => { const e = FORJA.ESP[id]; let fig = ''; try { fig = IMAGEM.html({ pnj: id }, 'm'); } catch (x) { fig = ''; } return `<div class="fj-esp-um">${fig}<div><b>${FORJA_UI.esc(e.n)}</b><span class="mini">${FORJA_UI.esc(e.papel)}</span><p class="mini">${FORJA_UI.esc(e.desc)}</p>${e.ensina && h && !FORJA.proficiente(h) ? `<button class="mini-btn sec" data-a="forja_aprender" data-v="${id}">${FORJA_UI.esc(h.nome.split(' ')[0])} aprende o ofício (${FORJA.CFG.APRENDER.dias} dias, ${FORJA.CFG.APRENDER.po} po)</button>` : ''}</div></div>`; }).join('')}</div>` : '';
    return `<section class="fj-sec"><h4>Quem forja e como</h4><div class="bol-abas">${abas}</div>${retratos}<div class="escolha-heroi fj-modos">${ops}</div>
      ${h && !FORJA.proficiente(h) ? `<p class="mini">${FORJA_UI.esc(h.nome)} não tem o ofício: faz o teste sem a proficiência. Anões, gnomos e soldados de Durnhal sabem; os outros aprendem com um mestre que ensine.</p>` : ''}</section>`;
  },
  htmlTipo(r) {
    const tipos = FORJA.tipos();
    const chips = FORJA.GRUPOS.map(([g, n]) => `<button class="bib-chip${r.grupo === g ? ' on' : ''}" data-a="forja_grupo" data-v="${g}">${n}</button>`).join('');
    const lista = tipos.filter(t => t.grupo === r.grupo).map(t => `<button class="fj-tipo${r.tipo === t.id ? ' on' : ''}" data-a="forja_tipo" data-v="${t.id}" title="${FORJA_UI.esc(MOCHILA.descItem(t.id))}">${typeof ITENS_IMG !== 'undefined' ? ITENS_IMG.html(t.id, 'p') : ''}<span>${FORJA_UI.esc(t.n)}<small>${t.massa} de metal</small></span></button>`).join('');
    return `<section class="fj-sec"><h4>O tipo <small>${tipos.length} à escolha</small></h4><div class="bib-filtros fj-chips">${chips}</div><div class="fj-tipos">${lista}</div></section>`;
  },
  htmlMateriais(r, h) {
    const t = r.tipo && FORJA.tipo(r.tipo);
    const arma = t && t.cat === 'arma';
    const blocos = FORJA_UI.ABA_MAT.map(([g, n]) => {
      const temos = FORJA_UI.temos(g, h);
      const sel = g === 'metal' ? r.metal : r[g];
      const um = ([id, q]) => {
        const m = MATERIAIS.DEF[id];
        return `<button class="fj-mat${sel === id ? ' on' : ''}" data-a="forja_mat" data-v="${g}:${id}" data-item="${id}">${typeof ITENS_IMG !== 'undefined' ? ITENS_IMG.html(id, 'p') : ''}<span><b>${FORJA_UI.esc(m.n)}</b><small>${MATERIAIS.RAR_N[m.rar]} · tem ${q} · ${FORJA_UI.esc(MATERIAIS.efeitoTexto(id, arma) || 'nada neste tipo')}${m.sombrio ? ' · <i class="fj-trevas">sombrio</i>' : ''}</small></span></button>`;
      };
      let corpo = temos.length ? temos.map(um).join('') : `<p class="mini">${g === 'metal' ? 'Ninguém aqui tem metal. Lingotes de ferro e barras de aço se compram nas lojas e no ferreiro; o resto vem dos monstros e das minas.' : `Ninguém aqui tem ${n.toLowerCase()}.`}</p>`;
      if (g !== 'metal' && temos.length) corpo = `<button class="fj-mat${!sel ? ' on' : ''}" data-a="forja_mat" data-v="${g}:"><span><b>Nenhuma</b><small>sem ${n.toLowerCase()}</small></span></button>` + corpo;
      let qtd = '';
      if (g === 'metal' && r.metal && t) qtd = FORJA_UI.htmlQtd('metal', r.qMetal, `${t.massa} é o que ${t.n.toLowerCase()} pede; cada um a mais, +1 no teste (até +${FORJA.CFG.EXTRA_MAX})`);
      if (g === 'runa' && r.runa) qtd = FORJA_UI.htmlQtd('runa', r.qRuna, 'uma runa: dano 1d4; duas: 1d6 (do 5º nível) ou resistência') + (arma ? `<div class="bol-abas fj-runa"><button class="sec ${r.runaModo !== 'res' ? 'on' : ''}" data-a="forja_runa_modo" data-v="dano">Dano no golpe</button><button class="sec ${r.runaModo === 'res' ? 'on' : ''}" data-a="forja_runa_modo" data-v="res">Resistência para quem a leva</button></div>` : '');
      if (g === 'mistico' && r.mistico) qtd = FORJA_UI.htmlQtd('mistico', r.qMistico, 'dois do mesmo: o dano extra vira 1d6 (do 5º nível)');
      return `<div class="fj-matg"><h5>${n}${g === 'metal' ? ' <small>obrigatório</small>' : ' <small>opcional</small>'}</h5><div class="fj-mats">${corpo}</div>${qtd}</div>`;
    }).join('');
    return `<section class="fj-sec"><h4>Os materiais <small>de quem está aqui</small></h4>${blocos}</section>`;
  },
  htmlQtd(g, q, nota) {
    return `<div class="fj-qtd"><button class="mini-btn sec" data-a="forja_qtd" data-v="${g}:-1" aria-label="Menos">−</button><b>${q}</b><button class="mini-btn sec" data-a="forja_qtd" data-v="${g}:1" aria-label="Mais">+</button><span class="mini">${FORJA_UI.esc(nota)}</span></div>`;
  },
  /* o que o item faz, com os números (a tela da forja é de quem decide o que fazer) */
  linhas(c) {
    const d = c.def, t = c.tipo, out = [];
    const dano = x => (SRD.dano[x] || x);
    if (t.cat === 'arma') {
      const b = t.base;
      out.push(`${b.d}${b.dv ? '/' + b.dv : ''}${d.bonus ? ' + ' + d.bonus : ''} ${dano(b.t)}${d.bonus ? `; +${d.bonus} no ataque` : ''}${d.atkF ? '; obra fina: +1 no ataque' : ''}`);
      if (d.prata) out.push('prateada: fere como arma mágica');
    }
    if (t.cat === 'armadura') out.push(`CA ${d.ca}${d.tipo === 'leve' ? ' + DES' : d.tipo === 'media' ? ' + DES (máx. 2)' : ''}${d.forMin ? ` · Força ${d.forMin}` : ''}${d.furt ? ' · desvantagem em Furtividade' : ' · sem barulho'}`);
    if (t.cat === 'escudo') out.push(`+${d.ca} na CA`);
    if (t.cat === 'foco') out.push(d.cdMagia ? `+${d.cdMagia} no ataque e na CD das magias` : 'foco comum para conjurar');
    if (t.cat === 'ferramenta') out.push(d.ferrB ? `+${d.ferrB} no teste do ofício` : 'ferramenta comum');
    if (d.x) out.push(`+${d.x.d} ${dano(d.x.t)} em cada golpe`);
    if (d.xVs) out.push(`+${d.xVs.d} ${dano(d.xVs.t)} contra ${MATERIAIS.TIPO_N[d.xVs.tipo] || d.xVs.tipo}`);
    if (d.caVs) out.push(`+1 na CA contra ${MATERIAIS.TIPO_N[d.caVs.tipo] || d.caVs.tipo}`);
    if (d.res) out.push(`resistência a ${d.res.map(dano).join(' e ')}`);
    if (d.vantPer) out.push(`vantagem em ${d.vantPer.map(p => SRD.pericias[p].n).join(', ')}`);
    if (d.luz) out.push('brilha como uma tocha');
    return out;
  },
  htmlResultado(r, pr) {
    const c = pr && pr.calc;
    if (!c || !c.def) return `<section class="fj-sec fj-res"><h4>O resultado</h4><p class="mini">${FORJA_UI.esc((c && c.erros && c.erros[0]) || 'Escolham o tipo e o metal.')}</p></section>`;
    const cu = pr.custo;
    const testes = pr.testes || {};
    const tl = (rot, t) => (t ? `<li>${rot}: ${FORJA_UI.esc(t.quem)} ${U.sinal(t.bonus)}${t.vant ? ' com vantagem' : ''} contra CD ${t.cd} · <b>${Math.round(FORJA.chance(t) * 100)}%</b></li>` : '');
    const nome = (r.nome || c.tipo.n) + (c.bonus ? ` +${c.bonus}` : c.fino && c.tipo.cat !== 'ferramenta' ? ' (obra fina)' : '');
    return `<section class="fj-sec fj-res">
      <h4>O resultado <small>calculado, não sorteado</small></h4>
      <div class="fj-res-cab">${typeof ITENS_IMG !== 'undefined' ? ITENS_IMG.html(c.tipo.id, 'p') : ''}<div><b>${FORJA_UI.esc(nome)}</b><span class="mini">${FORJA_UI.esc(c.tipo.n)} · ${FORJA.RAR_N[c.raridade]} · poder ${String(c.poder).replace('.', ',')} de ${c.teto.poder} (nível ${pr.nv})</span></div></div>
      <ul class="fj-linhas">${FORJA_UI.linhas(c).map(x => `<li>${FORJA_UI.esc(x)}</li>`).join('')}</ul>
      ${c.avisos.length ? `<p class="bol-aviso">${c.avisos.map(FORJA_UI.esc).join(' ')}</p>` : ''}
      ${c.sombrio ? `<p class="bol-aviso fj-trevas">Material sombrio: quem fica com o item ganha trevas +${Math.min(2, c.sombrio)}.</p>` : ''}
      <dl class="fj-conta">
        <dt>Tempo</dt><dd>${c.dias} dia${c.dias > 1 ? 's' : ''} de trabalho</dd>
        <dt>Material</dt><dd>${FORJA_UI.esc(MATERIAIS.textoBens(c.mats))} (vale ${FORJA_UI.po(c.valorMat)})</dd>
        ${cu ? `<dt>Ouro</dt><dd>${FORJA_UI.po(cu.ouro)}${cu.ouro ? ` <small>(${[cu.aluguel ? `forja ${FORJA_UI.po(cu.aluguel)}` : '', cu.especialista ? `mestre ${FORJA_UI.po(cu.especialista)}` : '', cu.oficio ? `ofício ${FORJA_UI.po(cu.oficio)}` : ''].filter(Boolean).join(' · ')})</small>` : ''}</dd>
        <dt>Na loja</dt><dd>um item assim valeria ${FORJA_UI.po(c.valor)}; a forja nunca sai por menos que ${FORJA_UI.po(cu.piso)}</dd>` : ''}
      </dl>
      <ul class="fj-testes">${tl('Forja', testes.metal)}${tl('Runa e mística (Arcanismo)', testes.runa)}</ul>
      <p class="mini">Falhar gasta metade do material e não cria o item; o ofício não é cobrado.</p>
    </section>`;
  },
  htmlNome(r) {
    return `<section class="fj-sec"><h4>O nome</h4>
      <label class="largo">Nome do item <small>(até ${FORJA.CFG.NOME_MAX} letras)</small><input id="forja_nome" maxlength="${FORJA.CFG.NOME_MAX}" value="${FORJA_UI.esc(r.nome)}" placeholder="“Mordida de Inverno”" autocomplete="off"></label>
      <label class="largo">Descrição <small>(opcional, até ${FORJA.CFG.DESC_MAX})</small><textarea id="forja_desc" maxlength="${FORJA.CFG.DESC_MAX}" rows="2" placeholder="De onde veio o metal, para quem foi feita, o que ela já viu.">${FORJA_UI.esc(r.desc)}</textarea></label></section>`;
  },
  htmlImagem(r) {
    const tem = !!r.img;
    return `<section class="fj-sec fj-img${tem ? '' : ' falta'}"><h4>A imagem <small>obrigatória</small></h4>
      <div class="img-heroi"><div class="img-moldura fj-moldura">${tem ? `<img src="${FORJA_UI.esc(r.img)}" alt="Imagem do item">` : '<span>sem imagem</span>'}</div>
      <div><label class="botao-arquivo">${tem ? 'Trocar a imagem' : 'Enviar a imagem do item'}<input type="file" accept="image/png,image/jpeg,image/webp" data-forja-img="1"></label>
      ${tem ? '<button class="sec" data-a="forja_img_tirar">Tirar a imagem</button>' : ''}
      <p class="mini">PNG, JPEG ou WebP. Um desenho, uma foto de miniatura, uma gravura que vocês tenham o direito de usar. A imagem é reduzida para ${FORJA.CFG.IMG_LADO} px e até ${Math.round(FORJA.CFG.IMG_MAX / 1024)} KB e fica só neste save.</p></div></div></section>`;
  },
  htmlBotao(pr) {
    const ok = pr && pr.ok;
    const motivos = pr ? pr.erros : ['Escolham o que forjar.'];
    return `<div class="fj-fim"><p class="fj-motivo" aria-live="polite">${ok ? '' : FORJA_UI.esc(motivos[0] || '')}${!ok && motivos.length > 1 ? ` <small>(e mais ${motivos.length - 1})</small>` : ''}</p>
      <div class="botoes"><button data-a="forja_forjar" ${ok ? '' : 'disabled'} title="${FORJA_UI.esc(ok ? 'Forjar' : motivos.join(' '))}">Forjar</button><button class="sec" data-a="fechar_modal">Fechar a forja</button></div>
      ${!ok && motivos.length > 1 ? `<details class="mini"><summary>Tudo o que falta</summary><ul>${motivos.map(m => `<li>${FORJA_UI.esc(m)}</li>`).join('')}</ul></details>` : ''}</div>`;
  },
  /* sem redesenhar (o campo de texto não perde o foco): só o motivo e o botão */
  atualizarBotao() {
    if (typeof document === 'undefined' || !document.querySelector) return;
    const pr = FORJA_UI.previa();
    const b = document.querySelector('[data-a="forja_forjar"]'), m = document.querySelector('.fj-motivo');
    if (b) { b.disabled = !(pr && pr.ok); b.title = pr && pr.ok ? 'Forjar' : (pr ? pr.erros.join(' ') : ''); }
    if (m) m.textContent = pr && pr.ok ? '' : ((pr && pr.erros[0]) || '');
  },

  /* ---------- a imagem ---------- */
  TIPOS: ['image/png', 'image/jpeg', 'image/webp'],
  /* o cabeçalho do arquivo original, antes de decodificar */
  cabecalhoOk(url) {
    const m = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]{16,})/.exec(String(url || ''));
    if (!m) return false;
    let bin = '';
    try { bin = atob(m[2].slice(0, 40).replace(/=+$/, '').slice(0, 36)); } catch (e) { return false; }
    const b = i => bin.charCodeAt(i) & 255;
    if (m[1] === 'png') return b(0) === 0x89 && bin.slice(1, 4) === 'PNG';
    if (m[1] === 'jpeg') return b(0) === 0xff && b(1) === 0xd8 && b(2) === 0xff;
    return bin.slice(0, 4) === 'RIFF' && bin.slice(8, 12) === 'WEBP';
  },
  /* reduz no canvas: quadrado de até 512 px, a imagem inteira sobre o fundo escuro, até ~200 KB */
  reduzir(img) {
    const CF = FORJA.CFG;
    for (const lado of [CF.IMG_LADO, 384, 256]) {
      const cv = document.createElement('canvas'); cv.width = lado; cv.height = lado;
      const c = cv.getContext('2d');
      c.fillStyle = '#0f0d0c'; c.fillRect(0, 0, lado, lado);
      const k = Math.min(lado / img.width, lado / img.height);
      const w = img.width * k, hh = img.height * k;
      c.drawImage(img, (lado - w) / 2, (lado - hh) / 2, w, hh);
      for (const q of [0.88, 0.8, 0.7, 0.6, 0.5]) {
        let url = cv.toDataURL('image/webp', q);
        if (!/^data:image\/webp/.test(url)) url = cv.toDataURL('image/jpeg', q);
        if (FORJA.validarImagem(url).ok) return url;
      }
    }
    return null;
  },
  ler(arq) {
    if (!arq) return;
    if (!FORJA_UI.TIPOS.includes(arq.type)) { UI.toast('A imagem precisa ser PNG, JPEG ou WebP.', 'mau'); return; }
    if (arq.size > 15 * 1024 * 1024) { UI.toast('Arquivo grande demais (até 15 MB antes de reduzir).', 'mau'); return; }
    if (typeof RECORTE !== 'undefined' && RECORTE && typeof RECORTE.abrir === 'function') {
      try { RECORTE.abrir({ arquivo: arq, larg: FORJA.CFG.IMG_LADO, alt: FORJA.CFG.IMG_LADO, titulo: 'Imagem do item', fundoCor: '#0f0d0c', maxBytes: FORJA.CFG.IMG_MAX - 4096 }, url => FORJA_UI.receber(url, true)); return; } catch (e) { console.error(e); }
    }
    const fr = new FileReader();
    fr.onload = () => {
      const orig = String(fr.result || '');
      if (!FORJA_UI.cabecalhoOk(orig)) { UI.toast('O arquivo não é a imagem que diz ser.', 'mau'); return; }
      const img = new Image();
      img.onload = () => { const url = FORJA_UI.reduzir(img); if (url) FORJA_UI.receber(url); else UI.toast('Não consegui reduzir essa imagem a um tamanho que caiba no save.', 'mau'); };
      img.onerror = () => UI.toast('Não consegui abrir essa imagem.', 'mau');
      img.src = orig;
    };
    fr.onerror = () => UI.toast('Não consegui ler o arquivo.', 'mau');
    fr.readAsDataURL(arq);
  },
  /* o que volta do editor de recorte pode vir maior: passa pelo canvas de novo antes de conferir */
  receber(url, doRecorte) {
    const r = FORJA_UI.r();
    if (!r) return;
    let v = FORJA.validarImagem(url);
    if (!v.ok && doRecorte && typeof Image !== 'undefined' && /^data:image\/(png|jpeg|webp);base64,/.test(String(url || ''))) {
      const img = new Image();
      img.onload = () => { const u = FORJA_UI.reduzir(img); if (u) FORJA_UI.receber(u); else UI.toast(v.erro, 'mau'); };
      img.onerror = () => UI.toast(v.erro, 'mau');
      img.src = url;
      return;
    }
    if (!v.ok) { UI.toast(v.erro, 'mau'); return; }
    r.img = url;
    UI.render();
  },

  /* ---------- o resultado ---------- */
  resultado(res) {
    const r = FORJA_UI.r();
    if (res.ok) {
      const id = res.id, it = SRD.itens[id];
      const h = H.porId(r.hid);
      UI.modais = UI.modais.filter(m => !m.forja);
      UI.forja = null;
      UI.modal({ t: 'A peça saiu', k: 'largo', html: () => `<div class="fj-pronto">${typeof ITENS_IMG !== 'undefined' ? ITENS_IMG.html(id, 'g') : ''}
        <div><h2 class="bib-nome">${FORJA_UI.esc(it ? it.n : '')}</h2><p>${FORJA_UI.esc(res.texto)}</p>
        <ul class="fj-testes">${res.testes.map(t => `<li>${FORJA_UI.esc(t.texto)}</li>`).join('')}</ul>
        ${res.sombrio ? `<p class="bol-aviso fj-trevas">O material sombrio cobrou: ${FORJA_UI.esc(h ? h.nome : '')} está com trevas ${h ? h.trevas : ''}.</p>` : ''}
        <p class="mini">Fica na mochila de ${FORJA_UI.esc(h ? h.nome : '')}. Vendido, vale o material, com desconto.</p>
        <div class="botoes">${h && it && ['arma', 'armadura', 'escudo', 'acessorio'].includes(it.k) ? `<button data-a="forja_equipar" data-v="${h.id}:${id}">Equipar agora</button>` : ''}<button class="sec" data-a="biblioteca_item" data-v="${id}">Ver na Biblioteca</button><button class="sec" data-a="fechar_modal">Guardar e seguir</button></div></div></div>` });
      return;
    }
    if (res.falhou) {
      UI.modal({ t: 'A peça não saiu', html: () => `<p>${FORJA_UI.esc(res.texto)}</p><div class="botoes"><button data-a="fechar_modal">Voltar à forja</button><button class="sec" data-a="forja_sair">Desistir por hoje</button></div>` });
      return;
    }
    UI.toast(res.erro || 'Não deu.', 'mau');
    UI.render();
  },

  /* ---------- a coleta ---------- */
  coleta: null,
  abrirColeta() {
    const c = MATERIAIS.coletaAqui();
    if (!c) return;
    if (G.combate || G.cena) { UI.toast('Agora não.', 'mau'); return; }
    const g = H.grupo().filter(h => h.local === G.local && h.pv > 0);
    FORJA_UI.coleta = { quem: Object.fromEntries(g.map(h => [h.id, 1])), jeito: Object.fromEntries(g.map(h => [h.id, FORJA_UI.melhorJeito(h, c)])) };
    FORJA_UI.css();
    UI.modal({ t: c.t, k: 'largo', coleta: 1, html: () => FORJA_UI.htmlColeta() });
  },
  melhorJeito(h, c) {
    const js = MATERIAIS.JEITOS[c.tipo] || [];
    let best = 0, v = -99;
    js.forEach((j, i) => { const b = H.periciaBonus(h, j[0]) + (j[2] && MATERIAIS.ferramentaBonus(h, j[2]).vant ? 4 : 0); if (b > v) { v = b; best = i; } });
    return best;
  },
  htmlColeta() {
    const c = MATERIAIS.coletaAqui(), st = FORJA_UI.coleta;
    if (!c || !st) return '';
    const g = H.grupo().filter(h => h.local === G.local && h.pv > 0);
    const js = MATERIAIS.JEITOS[c.tipo] || [];
    const achados = c.l.filter(x => MATERIAIS.DEF[x[0]]).map(([id, cd, q]) => `<li data-item="${id}">${typeof ITENS_IMG !== 'undefined' ? ITENS_IMG.html(id, 'p') : ''}<span><b>${FORJA_UI.esc(SRD.itens[id].n)}</b> <small>CD ${cd} · ${q === '1' ? 'um' : q}</small></span></li>`).join('');
    const linhas = g.map(h => {
      const vai = !!st.quem[h.id];
      return `<div class="fj-col-h"><b>${FORJA_UI.esc(h.nome)}</b>
        <div class="bol-abas"><button class="sec ${vai ? 'on' : ''}" data-a="coleta_quem" data-v="${h.id}:1">Trabalha</button><button class="sec ${vai ? '' : 'on'}" data-a="coleta_quem" data-v="${h.id}:0">Fica de guarda</button></div>
        ${vai ? `<div class="bol-abas">${js.map((j, i) => { const fe = j[2] ? MATERIAIS.ferramentaBonus(h, j[2]) : { vant: false, b: 0 }; return `<button class="sec ${st.jeito[h.id] === i ? 'on' : ''}" data-a="coleta_jeito" data-v="${h.id}:${i}">${FORJA_UI.esc(j[1])} <small>${SRD.pericias[j[0]].n} ${U.sinal(H.periciaBonus(h, j[0]) + fe.b)}${fe.vant ? ', com vantagem' : ''}</small></button>`; }).join('')}</div>` : ''}</div>`;
    }).join('');
    const hoje = MATERIAIS.coletouHoje();
    return `<p>${FORJA_UI.esc(c.txt)}</p>
      <div class="duas-col"><div><h4 class="bol-sec">O que dá para achar</h4><ul class="lista-itens fj-achados">${achados}</ul>
      <p class="mini">Cada um que trabalha faz um teste; quanto maior o resultado, mais raro o achado. Meio dia de trabalho, uma vez por dia neste lugar. Um 1 natural machuca.</p></div>
      <div><h4 class="bol-sec">Quem trabalha</h4>${linhas}</div></div>
      <div class="botoes"><button data-a="coleta_ok" ${hoje || !Object.values(st.quem).some(Boolean) ? 'disabled' : ''}>${hoje ? 'Já reviraram hoje' : 'Começar (meio dia)'}</button><button class="sec" data-a="fechar_modal">Deixar para outro dia</button></div>`;
  },
  resultadoColeta(r) {
    UI.modais = UI.modais.filter(m => !m.coleta);
    if (r.erro) { UI.toast(r.erro, 'mau'); UI.render(); return; }
    const primeiro = (r.res.find(x => x.achado) || {}).achado;
    UI.modal({ t: 'Ao fim do dia', html: () => `<p>${FORJA_UI.esc(r.c.txt)}</p><ul class="lista-itens">${r.res.map(x => `<li${x.achado ? ` data-item="${x.achado.id}"` : ''}><div class="bol-it">${x.achado && typeof ITENS_IMG !== 'undefined' ? ITENS_IMG.html(x.achado.id, 'p') : ''}<div><b>${FORJA_UI.esc(x.h.nome)}</b><span>${FORJA_UI.esc(x.r.texto)}${x.bonus ? ` + ${x.bonus} da ferramenta` : ''}: ${x.achado ? FORJA_UI.esc(`achou ${x.achado.q > 1 ? x.achado.q + '× ' : ''}${SRD.itens[x.achado.id].n}`) : x.ferido ? `a pedra cedeu: −${x.ferido} PV` : 'nada que preste'}</span></div></div></li>`).join('')}</ul>
      <div class="botoes"><button data-a="fechar_modal">Guardar e seguir</button>${primeiro ? `<button class="sec" data-a="biblioteca_item" data-v="${primeiro.id}">Ver o achado na Biblioteca</button>` : ''}${FORJA.forjaAqui() ? '<button class="sec" data-a="forja_abrir">Levar à forja</button>' : ''}</div>` });
  },

  /* ---------- a seção "Ofícios" na tela do lugar ---------- */
  htmlLocal() {
    if (!G || !LOCAIS[G.local]) return '';
    const g = H.grupo();
    const btn = (a, v, t, d, extra) => `<button class="acao" data-a="${a}" data-v="${FORJA_UI.esc(v || '')}" ${extra || ''}><b>${t}</b>${d ? `<span>${d}</span>` : ''}</button>`;
    const sv = [];
    const campo = g.some(h => FORJA.proficiente(h) && FORJA.temFerramentas(h));
    if (FORJA.forjaAqui()) sv.push(btn('forja_abrir', '', 'A forja', 'Armas, armaduras, escudos, focos e ferramentas com o que vocês juntaram'));
    else if (campo) sv.push(btn('forja_abrir', '', 'Forjar no campo', 'Com as Ferramentas de Ferreiro: sem forja, o item sai pior'));
    for (const id of FORJA.especialistasAqui()) { const e = FORJA.ESP[id]; sv.push(btn('forja_abrir', id, FORJA_UI.esc(e.n), FORJA_UI.esc(e.papel))); }
    const c = MATERIAIS.coletaAqui();
    if (c) sv.push(MATERIAIS.coletouHoje() ? `<div class="acao bloq"><b>${FORJA_UI.esc(c.t)}</b><span>Já reviraram hoje. Amanhã o veio descansa.</span></div>` : btn('coleta_abrir', '', FORJA_UI.esc(c.t), 'Teste de perícia · meio dia · uma vez por dia'));
    return sv.length ? `<h3>Ofícios</h3><div class="acoes">${sv.join('')}</div>` : '';
  },
  instalar() {
    if (FORJA_UI._instalado || typeof UI === 'undefined') return;
    FORJA_UI._instalado = true;
    if (UI.htmlLocal) {
      const h0 = UI.htmlLocal;
      UI.htmlLocal = function () {
        const html = h0.apply(this, arguments);
        let extra = '';
        try { extra = FORJA_UI.htmlLocal(); } catch (e) { console.error(e); }
        if (!extra || typeof html !== 'string' || !html.includes('<section class="local')) return html;
        return html.includes('<h3>No caminho</h3>') ? html.replace('<h3>No caminho</h3>', `${extra}<h3>No caminho</h3>`) : html.replace(/<\/section>\s*$/, `${extra}</section>`);
      };
    }
    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('input', ev => {
        const el = ev.target, r = FORJA_UI.r();
        if (!el || !r) return;
        if (el.id === 'forja_nome') { r.nome = FORJA.texto(el.value, FORJA.CFG.NOME_MAX); FORJA_UI.atualizarBotao(); }
        if (el.id === 'forja_desc') { r.desc = String(el.value || '').slice(0, FORJA.CFG.DESC_MAX); }
      });
      document.addEventListener('change', ev => {
        const el = ev.target;
        if (!el || !el.dataset || el.dataset.forjaImg === undefined) return;
        ev.stopPropagation();
        FORJA_UI.ler(el.files && el.files[0]);
      }, true);
    }
  },
  css() {
    if (FORJA_UI._css || typeof document === 'undefined' || !document.createElement || !document.head) return;
    FORJA_UI._css = 1;
    if (typeof BOLSOUI !== 'undefined') BOLSOUI.css();
    if (typeof BIBLIOTECA !== 'undefined' && BIBLIOTECA.css) BIBLIOTECA.css();
    const s = document.createElement('style');
    s.textContent = `
.modal.forja-modal{width:min(1320px,100%)}
.fj{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(320px,1fr);gap:16px}
@media (max-width:900px){.fj{grid-template-columns:1fr}}
.fj-sec{border:1px solid var(--linha,#3a312a);border-radius:3px;padding:.6em .8em;margin:0 0 12px;background:#141110}
.fj-sec h4{margin:.1em 0 .5em;font-family:var(--f-sc,serif);letter-spacing:.04em}
.fj-sec h4 small,.fj-sec h5 small{font-family:var(--f-ui,sans-serif);text-transform:none;letter-spacing:0;color:var(--osso3,#8a7f70);font-weight:400;font-size:.8rem;margin-left:.4em}
.fj-sec h5{margin:.6em 0 .35em;font-size:.95rem;color:var(--latao,#c9a25f)}
.fj-modos .op.on,.fj-tipo.on,.fj-mat.on{border-color:var(--latao,#c9a25f);box-shadow:0 0 0 1px var(--latao,#c9a25f) inset;background:#1f1913}
.fj-chips{margin:0 0 8px;display:flex;flex-wrap:wrap;gap:.35em}
.fj-tipos{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}
.fj-tipo,.fj-mat{display:flex;align-items:center;gap:.5em;text-align:left;padding:4px 6px;background:#15110f;border:1px solid #2c2520;border-radius:3px;color:var(--osso,#e6dccb)}
.fj-tipo span,.fj-mat span{display:grid;min-width:0}
.fj-tipo small,.fj-mat small{color:var(--osso3,#8a7f70);font-size:.76rem;line-height:1.2}
.fj-mats{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px}
.fj-qtd{display:flex;align-items:center;gap:.5em;margin:.4em 0}
.fj-qtd b{min-width:1.5em;text-align:center}
.fj-runa{margin-top:.3em}
.fj-trevas{color:#c9a0a0;font-style:normal}
.fj-res-cab{display:flex;gap:.6em;align-items:center;margin-bottom:.4em}
.fj-res-cab div{display:grid}
.fj-linhas,.fj-testes{margin:.3em 0 .6em;padding-left:1.1em;line-height:1.45}
.fj-conta{display:grid;grid-template-columns:max-content 1fr;gap:.25em .8em;margin:.5em 0;font-size:.92rem}
.fj-conta dt{font-family:var(--f-sc,serif);color:var(--osso3,#8a7f70)}
.fj-conta dd{margin:0}
.fj-img.falta{border-color:var(--sangue,#6e231b)}
.fj-moldura{width:120px;height:120px;flex:0 0 120px}
.fj-motivo{color:#d9a59a;min-height:1.2em;margin:.2em 0 .5em}
.fj-esp{display:grid;gap:8px;margin:6px 0 8px}
.fj-esp-um{display:flex;gap:10px;align-items:flex-start}
.fj-esp-um .retrato img{width:96px;height:120px;object-fit:cover}
.fj-esp-um > div{display:grid;gap:2px}
.fj-pronto{display:grid;grid-template-columns:minmax(0,420px) 1fr;gap:18px;align-items:start}
@media (max-width:760px){.fj-pronto{grid-template-columns:1fr}}
.fj-col-h{border-bottom:1px solid #2c2520;padding:.4em 0}
.fj-achados li{display:flex;gap:.5em;align-items:center}
`;
    document.head.appendChild(s);
  }
};

Object.assign(ACOES2, {
  forja_abrir(v) { UI.modais = UI.modais.filter(m => !m.forja); FORJA_UI.abrir(v || null); },
  forja_heroi(v) { const r = FORJA_UI.r(); if (!r || !H.porId(v)) return; r.hid = v; const m = FORJA.modos(H.porId(v)).find(x => x.modo === r.modo && (x.esp || null) === (r.esp || null)); if (!m || !m.ok) { const ok = FORJA.modos(H.porId(v)).find(x => x.ok); if (ok) { r.modo = ok.modo; r.esp = ok.esp || null; } } FORJA_UI.ajustarQtd(r); UI.render(); },
  forja_modo(v) { const r = FORJA_UI.r(); if (!r) return; const [m, e] = String(v).split(':'); r.modo = m; r.esp = e || null; UI.render(); },
  forja_grupo(v) { const r = FORJA_UI.r(); if (!r) return; r.grupo = v; UI.render(); },
  forja_tipo(v) { const r = FORJA_UI.r(); if (!r || !FORJA.tipo(v)) return; r.tipo = v; r.qMetal = 0; FORJA_UI.ajustarQtd(r); if (FORJA.tipo(v).cat !== 'arma') r.runaModo = 'res'; UI.render(); },
  forja_mat(v) {
    const r = FORJA_UI.r(); if (!r) return;
    const [g, id] = String(v).split(':');
    if (g === 'metal') { if (id && MATERIAIS.DEF[id]) { r.metal = id; r.qMetal = 0; FORJA_UI.ajustarQtd(r); } }
    else if (['pedra', 'runa', 'mistico'].includes(g)) { r[g] = id && MATERIAIS.DEF[id] ? id : null; if (g === 'runa') r.qRuna = 1; if (g === 'mistico') r.qMistico = 1; }
    UI.render();
  },
  forja_qtd(v) {
    const r = FORJA_UI.r(); if (!r) return;
    const [g, d] = String(v).split(':');
    const h = H.porId(r.hid);
    if (g === 'metal') { r.qMetal = (r.qMetal || 0) + (+d || 0); FORJA_UI.ajustarQtd(r); }
    if (g === 'runa') r.qRuna = U.clamp((r.qRuna || 1) + (+d || 0), 1, Math.max(1, Math.min(2, h && r.runa ? FORJA.qtdJuntos(h, r.runa) : 1)));
    if (g === 'mistico') r.qMistico = U.clamp((r.qMistico || 1) + (+d || 0), 1, Math.max(1, Math.min(2, h && r.mistico ? FORJA.qtdJuntos(h, r.mistico) : 1)));
    UI.render();
  },
  forja_runa_modo(v) { const r = FORJA_UI.r(); if (r) { r.runaModo = v === 'res' ? 'res' : 'dano'; if (r.runaModo === 'res') r.qRuna = 2; } UI.render(); },
  forja_img_tirar() { const r = FORJA_UI.r(); if (r) r.img = null; UI.render(); },
  forja_forjar() {
    const r = FORJA_UI.r(); if (!r) return;
    const el = id => (typeof document !== 'undefined' && document.getElementById ? document.getElementById(id) : null);
    const n = el('forja_nome'), d = el('forja_desc');
    if (n && typeof n.value === 'string') r.nome = FORJA.texto(n.value, FORJA.CFG.NOME_MAX);
    if (d && typeof d.value === 'string') r.desc = String(d.value).slice(0, FORJA.CFG.DESC_MAX);
    FORJA_UI.resultado(FORJA.criar(r, r.img));
  },
  forja_equipar(v) {
    const [hid, id] = String(v).split(':');
    const h = H.porId(hid); if (!h) return;
    const e = equipar(h, id);
    UI.modais.pop();
    UI.toast(e || `${h.nome} equipa ${SRD.itens[id] ? SRD.itens[id].n : id}.`, e ? 'mau' : 'bom');
    UI.render(); Salvar.gravar();
  },
  forja_sair() { UI.modais = UI.modais.filter(m => !m.forja); UI.modais.pop(); UI.render(); },
  forja_aprender(v) {
    const r = FORJA_UI.r(); if (!r) return;
    const res = FORJA.aprender(r.hid, v);
    UI.toast(res.ok ? res.texto : res.erro, res.ok ? 'bom' : 'mau');
    UI.render();
  },
  coleta_abrir() { FORJA_UI.abrirColeta(); },
  coleta_quem(v) { const [hid, s] = String(v).split(':'); if (FORJA_UI.coleta) FORJA_UI.coleta.quem[hid] = s === '1' ? 1 : 0; UI.render(); },
  coleta_jeito(v) { const [hid, i] = String(v).split(':'); if (FORJA_UI.coleta) FORJA_UI.coleta.jeito[hid] = +i || 0; UI.render(); },
  coleta_ok() {
    const st = FORJA_UI.coleta; if (!st) return;
    const quem = Object.keys(st.quem).filter(id => st.quem[id]);
    FORJA_UI.resultadoColeta(MATERIAIS.coletar(quem, st.jeito));
  }
});

FORJA_UI.instalar();
