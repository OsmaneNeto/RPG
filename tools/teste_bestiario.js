#!/usr/bin/env node
/* Teste do Bestiário (js/biblioteca_2.js) e do Modo do mestre (js/mestre.js).
   Confere: a vitória registra G.vencidos[id] = { n, primeiro, onde } e a fuga e a derrota não; o jogador vê só as
   criaturas vencidas (as outras como "?" e "N criaturas ainda desconhecidas") e o HTML de jogador não traz número
   nenhum da ficha (CA, PV, ND, XP, dado) em criatura nenhuma; o que se sabe cresce na 1.ª, na 3.ª e na 5.ª vitória;
   o mestre vê todas, com a ficha inteira do SRD, onde aparecem e o saque, e os filtros; a senha do mestre vale pelo
   resumo SHA-256 com sal (nunca a senha no save) e só se apaga no mesmo computador; no espelho da mesa online o modo
   não aparece nem liga; o botão "ficha" do combate segue a regra; o Seraphim só pela capa do vídeo.
   Uso: node tools/teste_bestiario.js */
'use strict';
const crypto = require('crypto');
const { carregarJogo } = require('./sonda');

let erros = 0;
const falha = (m, l) => { erros++; console.log('FALHA ' + m + (l && l.length ? ` (${l.length}): ` + l.slice(0, 12).join(', ') + (l.length > 12 ? ' ...' : '') : '')); };
const ok = m => console.log('ok    ' + m);
const conf = (c, m, l) => (c ? ok(m) : falha(m, l));

const J = carregarJogo({ mudo: true });
if (J.avisos.some(a => /biblioteca|mestre|imagens|combate/.test(a))) falha('carga dos módulos', J.avisos.filter(a => /biblioteca|mestre|imagens|combate/.test(a)));
const ev = s => J.ev(s);
const q = s => JSON.stringify(s);
conf(ev("typeof BESTIARIO !== 'undefined' && typeof MESTRE !== 'undefined' && typeof BIBLIOTECA !== 'undefined'"), 'BESTIARIO, MESTRE e BIBLIOTECA carregam');
ev("(function () { const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()]; novoJogo(hs, { nome: 'Teste do Bestiário' }); G.dia = 4.6; })(); MESTRE.sair();");
const ids = ev('BESTIARIO.ids()');
const lugar = ev('LOCAIS[G.local].n');

/* ---------- 1. registro de vitória ---------- */
const luta = (inim, fim) => ev(`(function () { CB.iniciar({ inim: ${q(inim)}, semEscala: true, titulo: 'Teste' }); for (const m of CB.st.inim) m.pv = ${fim === 'vivos' ? 5 : 0}; ${fim === 'vitoria' ? 'CB.verificarFim();' : `CB.encerrar(${q(fim === 'vivos' ? 'fuga' : fim)});`} const r = CB.st.fim; G.combate = null; CB.st = null; return r; })()`);
conf(luta([['lobo', 2]], 'vitoria') === 'vitoria' && ev("G.vencidos.lobo && G.vencidos.lobo.n === 2"), 'vitória: os dois lobos que caíram a 0 PV contam (G.vencidos.lobo.n = 2)');
conf(ev(`G.vencidos.lobo.primeiro === 4 && G.vencidos.lobo.onde === ${q(lugar)}`), `o registro guarda o dia (4) e o lugar da primeira (${lugar})`);
luta([['esqueleto', 1]], 'fuga');
conf(!ev('G.vencidos.esqueleto'), 'fuga não conta (mesmo com o inimigo a 0 PV)');
luta([['esqueleto', 1]], 'derrota');
conf(!ev('G.vencidos.esqueleto'), 'derrota não conta');
ev("G.dia = 9.2; G.local = Object.keys(LOCAIS).find(k => k !== G.local && LOCAIS[k].n) || G.local;");
luta([['lobo', 1]], 'vitoria');
conf(ev(`G.vencidos.lobo.n === 3 && G.vencidos.lobo.primeiro === 4 && G.vencidos.lobo.onde === ${q(lugar)}`), 'a vitória seguinte soma (n = 3) e mantém o dia e o lugar da primeira');
conf(ev("CB.st === null && G.estat.vitorias === 2"), 'o registro não atrapalha o resto do fim da luta');
/* save antigo: aspectos destruídos e imperadores mortos */
ev("const vg = G.vencidos; delete G.vencidos; G.aspectos.fome = 'destruido'; const imp = Object.keys(G.imperadores)[0]; G.imperadores[imp] = 'morto';");
conf(ev("BESTIARIO.vencidos().asp_fome && BESTIARIO.vencidos().asp_fome.n === 1 && Object.values(BEST).some(m => m.tipo === 'imperador' && m.imp === Object.keys(G.imperadores)[0] && G.vencidos[Object.keys(BEST).find(k => BEST[k] === m)])"), 'save antigo: aspecto destruído e imperador morto entram como vencidos');
conf(/antes de este registro/.test(ev("BESTIARIO.registroTxt('asp_fome')")), 'o vencido de save antigo diz que foi antes do registro, sem inventar dia nem lugar');
ev("G.vencidos = { lobo: { n: 3, primeiro: 4, onde: " + q(lugar) + " }, esqueleto: { n: 1, primeiro: 6, onde: 'Campo dos Sem-Lápide' } }; G.aspectos.fome = 'vivo'; G.imperadores[Object.keys(G.imperadores)[0]] = 'reina';");

/* ---------- 2. visão de jogador ---------- */
ev("BESTIARIO.st = { tipo: 'todos', nd: 'todos', reg: '', vencidos: 0, sel: null }; BIBLIOTECA.st.busca = '';");
let html = ev('BESTIARIO.corpo()');
const naLista = ids.filter(id => html.includes(`data-v="${id}"`));
conf(naLista.length === 2 && naLista.includes('lobo') && naLista.includes('esqueleto'), 'o jogador vê só as criaturas vencidas (lobo e esqueleto)', naLista);
const faltam = ids.length - 2;
conf(html.includes(`${faltam} criaturas ainda desconhecidas`) && /bib-vazio[^>]*>\?</.test(html), `as outras aparecem como "?" e "${faltam} criaturas ainda desconhecidas"`);
const vazadas = ids.filter(id => !['lobo', 'esqueleto'].includes(id) && (html.includes(`>${ev(`BEST[${q(id)}].n`)}<`)));
conf(!vazadas.length, 'nenhum nome de criatura desconhecida no HTML da lista', vazadas);
conf(!/bst_nd|bst_reg/.test(html), 'o jogador não tem filtro de ND nem de região');
conf(/assets\/acervo\//.test(html), 'os cartões usam a arte real do acervo');
/* nenhuma criatura, em nenhum nível, mostra número da ficha */
const RE_FICHA = [/\bCA\b/, /\bPV\b/, /\bND\b/, /\bXP\b/, /\bCD\b/, /\d+d\d+/, /Classe de Armadura/, /Pontos de Vida/, /Nível de Desafio/, /Saque/, /Onde aparece/, /Ao cair a/, /\d+\s*po(?!\p{L})/u, /Moedas nos corpos/];
const comNumero = [];
for (const id of ids) {
  for (const n of [1, 3, 5]) {
    ev(`G.vencidos[${q(id)}] = { n: ${n}, primeiro: 7, onde: 'Lugar de Teste' };`);
    let h = ev(`BESTIARIO.htmlJogador(${q(id)})`);
    const ruim = RE_FICHA.filter(re => re.test(h));
    /* tirando o registro de vitórias (vezes e dia) e o crédito da imagem, não sobra dígito nenhum no texto */
    const texto = h.replace(/<p class="bst-reg">[^<]*<\/p>/g, '').replace(/<p class="bib-cred">[^<]*<\/p>/g, '').replace(/<[^>]+>/g, ' ');
    if (/\d/.test(texto)) ruim.push('dígito: ' + (texto.match(/[^.]*\d[^.]*/) || [''])[0].trim().slice(0, 60));
    if (ruim.length) { comNumero.push(`${id} (${n}): ${ruim.map(String).join(' ')}`); break; }
  }
  ev(`delete G.vencidos[${q(id)}];`);
}
conf(!comNumero.length, `o HTML de jogador não traz CA, PV, ND, XP, dado, saque, fase de chefe nem onde aparece (${ids.length} criaturas, nas três etapas)`, comNumero);
ev("G.vencidos = { lobo: { n: 3, primeiro: 4, onde: " + q(lugar) + " }, esqueleto: { n: 1, primeiro: 6, onde: 'Campo dos Sem-Lápide' } };");

/* ---------- 3. o saber cresce na 1.ª, na 3.ª e na 5.ª vitória ---------- */
const alvo = ids.find(id => { const t = ev(`BESTIARIO.tracos(${q(id)})`); return t.forcas.length >= 3 && t.defesas.length && t.fraquezas.length; });
const tr = ev(`BESTIARIO.tracos(${q(alvo)})`);
const etapa = n => { ev(`G.vencidos[${q(alvo)}] = { n: ${n}, primeiro: 2, onde: 'Teste' };`); return { s: ev(`BESTIARIO.saber(${q(alvo)})`), h: ev(`BESTIARIO.htmlJogador(${q(alvo)})`) }; };
const e1 = etapa(1), e2 = etapa(2), e3 = etapa(3), e5 = etapa(5);
conf(e1.s.nivel === 1 && e1.s.forcas.length >= 1 && e1.s.forcas.length <= 2 && !e1.s.defesas && !e1.s.fraquezas && !/Como se defende|Ponto fraco/.test(e1.h) && /O que vocês sabem/.test(e1.h), `1.ª vitória (${alvo}): aparência e ${e1.s.forcas.length} força(s), sem defesas nem ponto fraco`);
conf(e2.s.nivel === 1 && /mais uma vitória/.test(e2.s.proximo), '2.ª vitória: ainda a mesma etapa, e avisa que falta uma');
conf(e3.s.nivel === 2 && e3.s.forcas.length === tr.forcas.length && e3.s.defesas.length && /Como se defende/.test(e3.h) && !/Ponto fraco/.test(e3.h), '3.ª vitória: todas as forças e as defesas (resistências e imunidades)');
conf(e5.s.nivel === 3 && e5.s.fraquezas.length && /Ponto fraco/.test(e5.h) && /tudo o que se aprende/.test(e5.s.proximo), '5.ª vitória: o ponto fraco');
conf(ev("BESTIARIO.tracos('esqueleto').fraquezas.some(t => /pancadas/.test(t)) && BESTIARIO.tracos('troll').fraquezas.some(t => /fogo ou ácido/.test(t))"), 'ponto fraco vem da vulnerabilidade (esqueleto: pancadas) ou do traço (troll: fogo ou ácido param a regeneração)');
conf(ev("BESTIARIO.tracos('lobo').forcas.includes('ataca em bando') && BESTIARIO.tracos('troll').forcas.includes('regenera as feridas') && BESTIARIO.tracos('esqueleto').defesas.includes('imune a veneno')"), 'forças em palavras de jogador ("ataca em bando", "regenera as feridas", "imune a veneno")');
const semForca = ids.filter(id => !ev(`BESTIARIO.tracos(${q(id)}).forcas.length`));
conf(!semForca.length, 'toda criatura tem ao menos uma força para a primeira vitória', semForca);
ev(`delete G.vencidos[${q(alvo)}];`);
const reg1 = ev("BESTIARIO.registroTxt('lobo')");
conf(reg1 === `Vencida 3 vezes; a primeira em ${lugar}, no dia 4.`, `"vencida N vezes, a primeira em <lugar>, no dia D" (${reg1})`);

/* ---------- 4. senha do mestre ---------- */
const vet = ['', 'abc', 'Mestre de Vaelmor ção'];
conf(vet.every(t => ev(`MESTRE.sha256(${q(t)})`) === crypto.createHash('sha256').update(t, 'utf8').digest('hex')), 'MESTRE.sha256 confere com os vetores do SHA-256 (inclusive acento)');
conf(!ev("MESTRE.criar('abc')") && !ev('MESTRE.temSenha()'), 'senha curta demais é recusada');
conf(ev("MESTRE.criar('lanterna-velha') && MESTRE.ativo()"), 'a primeira vez cria a senha e liga o modo');
const gm = ev('G.mestre');
conf(gm && /^[0-9a-f]{64}$/.test(gm.hash) && /^[0-9a-f]{32}$/.test(gm.sal) && gm.it > 1 && !ev('JSON.stringify(G)').includes('lanterna-velha'), 'G.mestre guarda só sal e resumo SHA-256 (a senha não está no save)');
conf(gm.hash === ev(`(function () { let h = MESTRE.sha256(G.mestre.sal + ':lanterna-velha'); for (let i = 0; i < G.mestre.it; i++) h = MESTRE.sha256(h + G.mestre.sal); return h; })()`), 'o resumo é o SHA-256 de sal + senha, repassado');
ev('MESTRE.sair();');
conf(!ev('MESTRE.ativo()') && !ev("MESTRE.entrar('lanterna-nova')") && !ev('MESTRE.ativo()'), 'senha errada não liga');
conf(ev("MESTRE.entrar('lanterna-velha') && MESTRE.ativo()"), 'senha certa liga (conferida pelo resumo)');
conf(!ev("MESTRE.criar('outra-senha')") && ev('G.mestre.hash') === gm.hash, 'não dá para criar outra senha por cima da que existe');
ev("const gid = G.id; G.id = 'outra-cronica';");
conf(!ev('MESTRE.ativo()'), 'trocar de crônica desliga o modo');
ev("G.id = gid; MESTRE.entrar('lanterna-velha');");
ev("const maq0 = localStorage.getItem(MESTRE.CHAVE_MAQ); localStorage.setItem(MESTRE.CHAVE_MAQ, 'outro-computador');");
conf(!ev('MESTRE.podeApagar()') && !ev('MESTRE.apagar()') && ev('MESTRE.temSenha()'), '"esqueci a senha" não apaga em outro computador');
ev('localStorage.setItem(MESTRE.CHAVE_MAQ, maq0);');
ev("UI.modais = []; ACOES2.mestre_esqueci();");
conf(/Atenção/.test(String(ev('typeof UI.modais[0].html === "function" ? UI.modais[0].html() : UI.modais[0].html'))), '"esqueci a senha" avisa antes de apagar');
conf(ev('MESTRE.podeApagar() && MESTRE.apagar() && !G.mestre && !MESTRE.ativo()'), 'no mesmo computador, "esqueci a senha" apaga a senha e desliga');
ev("MESTRE.criar('lanterna-velha'); UI.modais = [];");

/* ---------- 5. visão do mestre ---------- */
ev("BESTIARIO.st = { tipo: 'todos', nd: 'todos', reg: '', vencidos: 0, sel: null };");
html = ev('BESTIARIO.corpo()');
const faltaNoMestre = ids.filter(id => !html.includes(`data-v="${id}"`));
conf(!faltaNoMestre.length && !/ainda desconhecida/.test(html), `o mestre vê todas as ${ids.length} criaturas`, faltaNoMestre);
const fichaRuim = ids.filter(id => { const h = ev(`BESTIARIO.htmlMestre(${q(id)})`); return !/bloco-est/.test(h) || !/Classe de Armadura/.test(h) || !/Pontos de Vida/.test(h) || !/Nível de Desafio/.test(h) || !/Onde aparece/.test(h) || !/Saque/.test(h) || !/O grupo/.test(h); });
conf(!fichaRuim.length, 'a ficha do mestre traz o bloco do SRD (CA, PV, deslocamento, atributos, ND...), onde aparece, saque e o grupo', fichaRuim);
const chefeFase = ids.find(id => ev(`(BEST[${q(id)}].fases || []).length > 0 && !IMAGEM.semDesenho(${q(id)})`));
conf(chefeFase && /Ao cair a/.test(ev(`BESTIARIO.htmlMestre(${q(chefeFase)})`)), `as fases de chefe aparecem para o mestre (${chefeFase})`);
const ondeLobo = ev("BESTIARIO.onde('lobo')");
conf(ondeLobo.some(t => /^Encontros de estrada em/.test(t)) && ondeLobo.some(t => /^Cena «/.test(t)) && ev("BESTIARIO.regioes('lobo').length > 0"), 'onde aparece: tabelas de encontro das regiões e as cenas que lutam com ela (lobo)');
const semOnde = ids.filter(id => !ev(`BESTIARIO.onde(${q(id)}).length`));
console.log(`      sem lugar conhecido: ${semOnde.join(', ') || 'nenhuma'}`);
conf(/Vencida 3 vezes/.test(ev("BESTIARIO.htmlMestre('lobo')")) && /Ainda não a venceu/.test(ev("BESTIARIO.htmlMestre('ogro')")), 'o mestre vê se o grupo já venceu');
const conta = filtro => { ev(`Object.assign(BESTIARIO.st, ${q(filtro)});`); const h = ev('BESTIARIO.corpo()'); ev("BESTIARIO.st = { tipo: 'todos', nd: 'todos', reg: '', vencidos: 0, sel: null };"); return ids.filter(id => h.includes(`data-v="${id}"`)); };
const mv = conta({ tipo: 'morto-vivo' }), nd11 = conta({ nd: '11+' }), venc = conta({ vencidos: 1 });
const reg0 = ev("BESTIARIO.regioes('lobo')[0]"), porReg = conta({ reg: reg0 });
conf(mv.length && mv.every(id => ev(`BEST[${q(id)}].tipo`) === 'morto-vivo'), `filtro por tipo (${mv.length} mortos-vivos)`);
conf(nd11.length && nd11.every(id => ev(`U.ndNum(BEST[${q(id)}].nd)`) >= 11), `filtro por ND (${nd11.length} com ND 11 ou mais)`);
conf(porReg.includes('lobo') && porReg.length < ids.length && porReg.every(id => ev(`BESTIARIO.regioes(${q(id)})`).includes(reg0)), `filtro por região (${porReg.length} em ${reg0})`);
conf(venc.length === 2 && venc.includes('lobo'), 'filtro "só vencidas"');

/* ---------- 6. o botão "ficha" do combate ---------- */
const fichaCombate = id => { ev(`UI.modais = []; ACOES2.monstro_ficha(${q(id)});`); const m = ev('UI.modais[UI.modais.length - 1]'); return m ? String(ev('(function () { const m = UI.modais[UI.modais.length - 1]; return typeof m.html === "function" ? m.html() : m.html; })()')) : ''; };
let h = fichaCombate('ogro');
conf(ev('MESTRE.ativo()') && /bloco-est/.test(h) && /Classe de Armadura/.test(h) && /Pontos de Vida/.test(h), 'mestre: a ficha inteira do SRD no combate');
ev('MESTRE.sair();');
h = fichaCombate('ogro');
conf(/Vocês ainda não conhecem esta criatura/.test(h) && h.includes(ev("BEST.ogro.n")) && !/Classe de Armadura|bloco-est|\bCA\b|\bPV\b/.test(h) && /Voltar à luta/.test(h), 'jogador, criatura nunca vencida: só figura, nome e "vocês ainda não conhecem esta criatura"');
h = fichaCombate('lobo');
conf(/O que vocês sabem/.test(h) && /ataca em bando/i.test(h) && !/Classe de Armadura|bloco-est|\bCA\b|\bPV\b|\d+d\d+/.test(h), 'jogador, criatura vencida: a visão de jogador do Bestiário');

/* ---------- 7. o Seraphim só pela capa do vídeo ---------- */
if (ev("!!BEST.serafim")) {
  ev("G.vencidos.serafim = { n: 1, primeiro: 99, onde: 'Púlpito' };");
  const hs = ev("BESTIARIO.htmlJogador('serafim') + BESTIARIO.card('serafim')");
  conf(/capa-video/.test(hs) && !/assets\/acervo\/|data:image|retratos\//.test(hs), 'Seraphim: capa do vídeo, nunca desenho nem retrato do acervo');
  ev('delete G.vencidos.serafim;');
}

/* ---------- 8. o menu, o selo e o espelho da mesa online ---------- */
const menuHtml = () => { ev('UI.modais = []; UI.menu();'); return String(ev('(function () { const m = UI.modais.find(x => x.t === "Menu"); return !m ? "" : typeof m.html === "function" ? m.html() : m.html; })()')); };
const temRede = ev("typeof REDE_MESA !== 'undefined'");
ev(`globalThis.__papel = ${temRede ? 'REDE_MESA.papel' : 'undefined'}; if (typeof REDE_MESA === 'undefined') globalThis.REDE_MESA = {};`);
ev("REDE_MESA.papel = () => null;");
conf(/data-a="mestre_abrir"[^>]*>Modo do mestre</.test(menuHtml()), 'jogo local: o menu ☰ tem "Modo do mestre"');
ev("REDE_MESA.papel = () => 'anfitriao';");
conf(/data-a="mestre_abrir"/.test(menuHtml()), 'mesa online, anfitrião: o menu tem "Modo do mestre"');
ev("MESTRE.entrar('lanterna-velha');");
conf(/data-a="mestre_sair"/.test(menuHtml()), 'com o modo ligado, o menu oferece "Sair do modo do mestre"');
ev("REDE_MESA.papel = () => 'espelho';");
const mEsp = menuHtml();
conf(mEsp.includes('menu-lista') && !/mestre_/.test(mEsp) && !ev('MESTRE.ativo()') && !ev("MESTRE.entrar('lanterna-velha')") && !ev('MESTRE.ativo()'), 'no espelho da mesa online o Modo do mestre não aparece nem liga');
ev("REDE_MESA.papel = () => { throw new Error('x'); };");
conf(ev("MESTRE.papel() === null && MESTRE.permitido()"), 'REDE_MESA.papel com erro: trata como jogo local');
ev(`if (globalThis.__papel) REDE_MESA.papel = globalThis.__papel; else ${temRede ? 'delete REDE_MESA.papel' : 'delete globalThis.REDE_MESA'};`);
/* selo MESTRE na barra (DOM falso só para este pedaço) */
ev("MESTRE.entrar('lanterna-velha'); globalThis.__selo = ''; globalThis.__qs = document.querySelector; document.querySelector = s => (s === '.topo .estado' ? { querySelector: () => null, insertAdjacentHTML: (p, x) => { globalThis.__selo = x; } } : null); MESTRE.selo(); document.querySelector = globalThis.__qs;");
conf(/class="selo-mestre"[^>]*data-a="mestre_sair"[^>]*>Mestre</.test(ev('globalThis.__selo')), 'o selo discreto "MESTRE" entra na barra enquanto o modo está ligado (e desliga ao clicar)');
ev("MESTRE.sair(); globalThis.__selo = ''; document.querySelector = s => (s === '.topo .estado' ? { querySelector: () => null, insertAdjacentHTML: (p, x) => { globalThis.__selo = x; } } : null); MESTRE.selo(); document.querySelector = globalThis.__qs;");
conf(!ev('globalThis.__selo'), 'sem o modo, nada de selo');
/* a aba Bestiário dentro da Biblioteca */
ev("UI.modais = []; ACOES.bestiario('lobo');");
h = String(ev('UI.modais[0].html()'));
conf(ev('UI.modais[0].bib') && /bib-aba on[^>]*data-v="bestiario"/.test(h) && /O que vocês sabem/.test(h), 'ACOES.bestiario(id) abre a Biblioteca na aba Bestiário, já na ficha');

console.log(erros ? `\n${erros} falha(s).` : `\nOK — bestiário com ${ids.length} criaturas; registro, visão de jogador sem números, saber em 1/3/5 vitórias, mestre com senha e espelho conferidos.`);
process.exit(erros ? 1 : 0);
