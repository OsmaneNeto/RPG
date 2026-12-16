/* Confere que tudo o que foi baixado para o jogo é mídia de verdade (imagem ou áudio), pelos bytes do
   cabeçalho, e não algo disfarçado. Acusa qualquer arquivo executável, compactado, script ou de extensão
   que não seja mídia. Não apaga nada: só lista (o vigia avisa).
   Uso: node tools/checar_assets.js            (sai com código 1 se achar suspeito) */
'use strict';
const fs = require('fs'), path = require('path');
const RAIZ = path.resolve(__dirname, '..');
const PASTAS = ['assets', 'tmp_olhar'].map(p => path.join(RAIZ, p)).filter(p => fs.existsSync(p));
const MIDIA = {
  jpg: b => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  png: b => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47,
  gif: b => b.slice(0, 3).toString('latin1') === 'GIF',
  webp: b => b.slice(0, 4).toString('latin1') === 'RIFF' && b.slice(8, 12).toString('latin1') === 'WEBP',
  ogg: b => b.slice(0, 4).toString('latin1') === 'OggS',
  mp3: b => b.slice(0, 3).toString('latin1') === 'ID3' || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0),
  flac: b => b.slice(0, 4).toString('latin1') === 'fLaC',
  wav: b => b.slice(0, 4).toString('latin1') === 'RIFF' && b.slice(8, 12).toString('latin1') === 'WAVE',
};
MIDIA.jpeg = MIDIA.jpg; MIDIA.oga = MIDIA.ogg; MIDIA.opus = MIDIA.ogg;
/* arquivos de texto que as ferramentas do próprio jogo geram ao lado das mídias */
const TEXTO_OK = new Set(['json', 'md', 'txt', 'html', 'csv']);
const PERIGO = /^(exe|msi|dll|bat|cmd|ps1|vbs|js|jar|scr|com|lnk|zip|rar|7z|gz|tar|iso|whl|py|sh|hta|svg)$/i;
const assinaturaExe = b => (b[0] === 0x4d && b[1] === 0x5a) /* MZ: executável do Windows */ || (b[0] === 0x50 && b[1] === 0x4b && b[2] === 0x03 && b[3] === 0x04) /* zip */;
const suspeitos = [];
let n = 0;
function andar(dir) {
  for (const nome of fs.readdirSync(dir)) {
    const p = path.join(dir, nome), st = fs.lstatSync(p);
    if (st.isSymbolicLink()) { suspeitos.push(p + ' (atalho simbólico)'); continue; }
    if (st.isDirectory()) { if (nome !== '__pycache__') andar(p); continue; }
    n++;
    const ext = path.extname(nome).slice(1).toLowerCase();
    let b = Buffer.alloc(0);
    try { const fd = fs.openSync(p, 'r'); b = Buffer.alloc(16); fs.readSync(fd, b, 0, 16, 0); fs.closeSync(fd); } catch (e) { suspeitos.push(p + ' (não abriu)'); continue; }
    if (assinaturaExe(b)) { suspeitos.push(p + ' (cabeçalho de executável ou zip)'); continue; }
    /* tmp_olhar é rascunho das prévias: lá vivem scripts nossos (js/py/html); só executável ou compactado é suspeito */
    const rascunho = p.includes(path.sep + 'tmp_olhar' + path.sep);
    if (rascunho && /^(js|py|html|json|md|txt|css)$/.test(ext)) continue;
    if (PERIGO.test(ext)) { suspeitos.push(p + ' (extensão proibida em pasta de mídia: .' + ext + ')'); continue; }
    if (MIDIA[ext]) { if (st.size && !MIDIA[ext](b)) suspeitos.push(p + ' (diz ser .' + ext + ' mas o cabeçalho não bate)'); continue; }
    if (TEXTO_OK.has(ext)) continue;
    suspeitos.push(p + ' (tipo inesperado: .' + (ext || 'sem extensão') + ')');
  }
}
for (const d of PASTAS) andar(d);
if (suspeitos.length) { console.log('SUSPEITOS (' + suspeitos.length + ' de ' + n + '):\n' + suspeitos.slice(0, 40).join('\n')); process.exitCode = 1; }
else console.log('OK — ' + n + ' arquivos de mídia conferidos, nenhum suspeito.');
