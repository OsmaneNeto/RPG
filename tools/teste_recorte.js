/* Teste do recorte manual de fundo (js/recorte.js): os algoritmos da máscara e a ligação com a imagem do herói.
   Uso: node tools/teste_recorte.js */
'use strict';
const { carregarJogo } = require('./sonda.js');

let ok = 0, falhas = 0;
const certo = (c, msg) => { if (c) ok++; else { falhas++; console.log('FALHA: ' + msg); } };

const { ev } = carregarJogo();
const R = ev('typeof RECORTE === "undefined" ? null : RECORTE');
certo(R && typeof R.abrir === 'function', 'RECORTE existe no jogo carregado');
if (!R) { console.log(`${ok} ok, ${falhas} falhas`); process.exit(1); }
const A = R._algo;

/* imagem de teste 40x30: fundo azul-acinzentado com ruído leve, um "herói" vermelho no meio (x 12..27, y 6..29),
   e uma mancha da mesma cor do fundo isolada dentro do herói (x 18..20, y 14..16) */
const W = 40, H = 30, px = new Uint8ClampedArray(W * H * 4);
const pinta = (x, y, r, g, b) => { const k = (y * W + x) * 4; px[k] = r; px[k + 1] = g; px[k + 2] = b; px[k + 3] = 255; };
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const n = ((x * 7 + y * 13) % 9) - 4; pinta(x, y, 70 + n, 90 + n, 110 + n); }
for (let y = 6; y < H; y++) for (let x = 12; x < 28; x++) pinta(x, y, 170, 40, 35);
for (let y = 14; y < 17; y++) for (let x = 18; x < 21; x++) pinta(x, y, 70, 90, 110);
const conta = s => { let n = 0; for (let i = 0; i < s.length; i++) if (s[i]) n++; return n; };
const heroi = (16 * 24) - 9, fundo = W * H - 16 * 24;

/* varinha contígua: pega o fundo todo (com ruído) e nada do herói nem a mancha presa dentro dele */
let sel = A.varinha(px, W, H, 1, 1, 20, true);
certo(conta(sel) === fundo, `varinha contígua pega só o fundo (${conta(sel)} de ${fundo})`);
certo(!sel[15 * W + 19], 'varinha contígua não atravessa o herói até a mancha de dentro');
certo(!sel[10 * W + 15], 'varinha não pega o herói');
/* sem "só o que encosta": a mancha de mesma cor também sai */
sel = A.varinha(px, W, H, 1, 1, 20, false);
certo(sel[15 * W + 19] === 1 && conta(sel) === fundo + 9, 'varinha global pega a mancha da mesma cor');
/* tolerância baixa demais: o ruído do fundo segura a varinha */
sel = A.varinha(px, W, H, 1, 1, 0, true);
certo(conta(sel) < fundo, 'tolerância zero não engole o fundo ruidoso inteiro');
/* tolerância alta demais: come o herói (é o aviso da dica) */
sel = A.varinha(px, W, H, 1, 1, 100, true);
certo(conta(sel) === W * H, 'tolerância máxima pega tudo');
certo(conta(A.varinha(px, W, H, -3, 5, 20, true)) === 0 && conta(A.varinha(px, W, H, 40, 5, 20, true)) === 0, 'clique fora da imagem não pega nada');

/* laço: quadrado 10..20 pega 100 pixels; triângulo pega a metade; menos de 3 pontos não pega nada */
certo(conta(A.poligono([[10, 10], [20, 10], [20, 20], [10, 20]], W, H)) === 100, 'laço quadrado 10x10 = 100 pixels');
const tri = conta(A.poligono([[0, 0], [20, 0], [0, 20]], W, H));
certo(tri >= 190 && tri <= 210, `laço triangular perto de 200 pixels (${tri})`);
certo(conta(A.poligono([[1, 1], [9, 9]], W, H)) === 0, 'laço de 2 pontos não pega nada');
const fora = conta(A.poligono([[-5, -5], [50, -5], [50, 50], [-5, 50]], W, H));
certo(fora === W * H, 'laço que passa da borda pega a imagem inteira, sem estourar');

/* pincel: grava o valor dentro do raio e devolve a caixa mexida dentro da imagem */
const m = new Uint8Array(W * H).fill(255);
const cx = A.pincel(m, W, H, 0, 0, 4, 0);
certo(cx[0] === 0 && cx[1] === 0 && cx[2] <= 4 && cx[3] <= 4, 'pincel no canto não sai da imagem');
certo(m[0] === 0 && m[1 * W + 1] === 0 && m[10 * W + 10] === 255, 'pincel apaga só perto do centro');
A.pincel(m, W, H, 0, 0, 4, 255);
certo(conta(m.map(v => v === 255 ? 0 : 1)) === 0, 'pincel de volta devolve tudo');

/* aparar e borda suave */
const q = new Uint8Array(W * H); for (let y = 5; y < 25; y++) for (let x = 5; x < 35; x++) q[y * W + x] = 255;
const ap = A.aparar(q, W, H, 2);
certo(ap[7 * W + 7] === 255 && ap[6 * W + 6] === 0 && ap[5 * W + 5] === 0, 'aparar 2 encolhe 2 pixels de cada lado');
certo(A.aparar(q, W, H, 0) === q && A.borrar(q, W, H, 0) === q, 'aparar e borda suave em zero não mexem');
const bo = A.borrar(q, W, H, 2);
certo(bo[15 * W + 20] === 255 && bo[0] === 0, 'borda suave mantém o miolo e o longe');
certo(bo[15 * W + 5] > 0 && bo[15 * W + 5] < 255 && bo[15 * W + 4] > 0 && bo[15 * W + 4] < 255, 'borda suave cria meio-tom na beirada');
let monot = true; for (let x = 1; x <= 8; x++) if (bo[15 * W + x] < bo[15 * W + x - 1]) monot = false;
certo(monot, 'borda suave cresce sem degrau de fora para dentro');

/* caixa e transparência */
const c = A.caixa(q, W, H, 24);
certo(c && c.x0 === 5 && c.y0 === 5 && c.x1 === 34 && c.y1 === 24, 'caixa do que ficou visível');
certo(A.caixa(new Uint8Array(W * H), W, H, 24) === null, 'nada visível: sem caixa');
certo(A.temTransp(q) && !A.temTransp(new Uint8Array(9).fill(255)), 'detecta transparência');

/* enquadramento: recortado fica de pé com os pés na base e cabe na moldura; com fundo, cobre a moldura */
const L = 320, Al = 400, e1 = A.enquadrar(W, H, L, Al, { x0: 12, y0: 6, x1: 27, y1: 29 }, true);
const pe = e1.oy + 30 * e1.s, topo = e1.oy + 6 * e1.s, esq = e1.ox + 12 * e1.s, dir = e1.ox + 28 * e1.s;
certo(Math.abs(pe - Al * 0.985) < 0.01, 'recorte: os pés na base da moldura');
certo(topo >= 0 && esq >= 0 && dir <= L, 'recorte: cabe inteiro na moldura');
certo(Math.abs((esq + dir) / 2 - L / 2) < 0.01, 'recorte: centrado');
const e2 = A.enquadrar(W, H, L, Al, null, false);
certo(e2.ox <= 0.001 && e2.oy <= 0.001 && e2.ox + W * e2.s >= L - 0.001 && e2.oy + H * e2.s >= Al - 0.001, 'com fundo: a foto cobre a moldura inteira');
certo(A.bytesDe('data:image/png;base64,AAAA') === 3, 'conta os bytes do dataURL');

/* ligação com a imagem do herói */
certo(ev('typeof IMAGEM.lerDireto === "function" && IMAGEM.ler !== IMAGEM.lerDireto'), 'IMAGEM.ler passa pelo editor (o leitor antigo fica em IMAGEM.lerDireto)');
certo(ev('IMAGEM.recortada("data:image/webp;base64,AA") && IMAGEM.recortada("data:image/png;base64,AA") && !IMAGEM.recortada("data:image/jpeg;base64,AA") && !IMAGEM.recortada(null)'), 'IMAGEM.recortada: webp/png sim, jpeg não');
certo(ev('/tira o fundo à mão/.test(IMAGEM.campo({ nome: "X" }, "novo"))'), 'o campo de imagem avisa que dá para tirar o fundo');
/* o ambiente de teste simula um canvas: o botão aparece só com imagem, e o nome muda se ela já foi recortada */
certo(ev('!/data-rc-recortar/.test(IMAGEM.campo({ nome: "X" }, "novo"))'), 'sem imagem, nenhum botão de recortar');
certo(ev('/data-rc-recortar="novo"[^>]*>Recortar o fundo</.test(IMAGEM.campo({ nome: "X", imagem: "data:image/jpeg;base64,AA" }, "novo"))'), 'foto com fundo: botão Recortar o fundo');
certo(ev('/>Retocar o recorte</.test(IMAGEM.campo({ nome: "X", imagem: "data:image/webp;base64,AA" }, "novo"))'), 'imagem já recortada: botão Retocar o recorte');
/* a saída do editor passa na validação do save e na conferência da mesa online */
certo(ev('/^data:image\\/(png|jpeg|webp);base64,/.test("data:image/webp;base64,UklGRg==")'), 'o formato webp é aceito pelo save');

/* o editor não usa data-a (não vira intenção para o anfitrião na mesa online) e respeita o Menestrel */
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'recorte.js'), 'utf8');
certo(!/data-a=/.test(src), 'o editor não usa data-a');
certo(/z-index:25/.test(src) && /body\.com-menestrel \.rc-fundo/.test(src), 'o editor fica abaixo do Menestrel (z 30) e abre espaço para ele');
certo(!/fetch\(|XMLHttpRequest|WebSocket|sendBeacon/.test(src), 'o editor não manda nada para fora');

console.log(`${ok} ok, ${falhas} falhas`);
process.exit(falhas ? 1 : 0);
