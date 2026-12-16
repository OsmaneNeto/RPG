# -*- coding: utf-8 -*-
"""Revisão visual das figuras de combate como no palco: cada família numa faixa, sobre uma pintura escura.

  py -3 -I tools/acervo/palco.py [saida.png] [--so monstros|todas]

Lê o registro (js/acervo.js) pelo node, compõe as figuras na altura relativa (1 = humano) com os pés
na linha do chão e grava a folha (padrão: vaelmor_dl/folhas/palco.png). Abaixo de cada figura: o nome
do arquivo e o lado para onde ela olha (e, d, f)."""
import json
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_acervo as L  # noqa: E402
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont  # noqa: E402

sys.stdout.reconfigure(encoding='utf-8')
a = [x for x in sys.argv[1:] if not x.startswith('--')]
SAIDA = a[0] if a else os.path.join(L.DL, 'folhas', 'palco.png')
JS = r"""
const fs = require('fs'), vm = require('vm'), ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(process.argv[1], 'utf8') + ';this.A = ACERVO;', ctx);
const F = ctx.A.figuras, usoM = {};
for (const [k, v] of Object.entries(F.monstros)) (usoM[v[0]] = usoM[v[0]] || []).push(k);
process.stdout.write(JSON.stringify({ familias: F.familias, olha: F.olha || {}, cor: F.cor || {}, usoM }));
"""
saida = subprocess.run(['node', '-e', JS, os.path.join(L.RAIZ, 'js', 'acervo.js')], capture_output=True, text=True, encoding='utf-8')
if saida.returncode:
    sys.exit(saida.stderr)
R = json.loads(saida.stdout)

# fundo: uma pintura escura do jogo, escurecida como no palco
cands = [os.path.join(L.RAIZ, 'assets', 'paisagens', n) for n in ('altdorfer_issus_ceu.jpg',)]
cands += [os.path.join(L.RAIZ, 'assets', 'acervo', 'obras', 'prologo_3.jpg')]
fundo_src = next((c for c in cands if os.path.exists(c)), None)

H_HUMANO = 190          # px de uma figura de altura 1
FAIXA = 2 * H_HUMANO + 70
LARG = 2600
try:
    fonte = ImageFont.truetype('arial.ttf', 13)
    fonte_t = ImageFont.truetype('arialbd.ttf', 18)
except Exception:
    fonte = fonte_t = ImageFont.load_default()

# famílias de inimigo (uma faixa cada); figura usada só por monstro próprio entra em "próprias"
vistos, faixas = set(), []
for fam in sorted(R['familias']):
    lista = [p for p in R['familias'][fam]]
    faixas.append((fam, lista))
    vistos.update(p[0] for p in lista)
proprias = sorted({(arq, None) for arq in R['usoM'] if arq not in vistos})
if proprias:
    faixas.append(('próprias (sem família)', [[arq, 1.0] for arq, _ in proprias]))

# blocos (uma família cada) empacotados em linhas; o rótulo fica sobre o início do bloco
def largura(arq, alt):
    im = Image.open(os.path.join(L.RAIZ, 'assets', 'acervo', arq))
    h = int(H_HUMANO * min(max(alt, 0.35), 2.0))
    return max(int(im.width * h / im.height), 120) + 18


linhas, linha, x = [], [], 20
for fam, lista in faixas:
    bloco = [(arq, alt, largura(arq, alt)) for arq, alt in lista]
    wb = sum(b[2] for b in bloco) + 30
    if x + wb > LARG - 10 and linha:
        linhas.append(linha)
        linha, x = [], 20
    linha.append((fam, bloco))
    x += wb
if linha:
    linhas.append(linha)

altura = FAIXA * len(linhas) + 20
folha = Image.new('RGB', (LARG, altura), (14, 12, 11))
if fundo_src:
    bg = Image.open(fundo_src).convert('RGB')
    bg = ImageEnhance.Brightness(bg).enhance(0.42).filter(ImageFilter.GaussianBlur(1.2))
    k = max(LARG / bg.width, FAIXA / bg.height)
    bg = bg.resize((int(bg.width * k) + 1, int(bg.height * k) + 1), Image.LANCZOS).crop((0, 0, LARG, FAIXA))
else:
    bg = None
dr = ImageDraw.Draw(folha)
y = 10
for linha in linhas:
    if bg:
        folha.paste(bg, (0, y))
    chao = y + FAIXA - 34
    x = 20
    for fam, bloco in linha:
        dr.text((x, y + 6), fam, fill=(230, 200, 150), font=fonte_t)
        dr.line((x, y + 30, x + sum(b[2] for b in bloco), y + 30), fill=(120, 100, 80), width=1)
        for arq, alt, wcel in bloco:
            im = Image.open(os.path.join(L.RAIZ, 'assets', 'acervo', arq)).convert('RGBA')
            h = int(H_HUMANO * min(max(alt, 0.35), 2.0))
            w = max(1, int(im.width * h / im.height))
            im = im.resize((w, h), Image.LANCZOS)
            folha.paste(im, (x, chao - h), im)
            nome = arq.split('/')[-1][:-4]
            dr.text((x, chao + 4), '%s [%s]%s' % (nome[:22], R['olha'].get(arq, '?'), ' cor' if R['cor'].get(arq) else ''), fill=(200, 190, 170), font=fonte)
            x += wcel
        x += 30
    y += FAIXA
folha.save(SAIDA, optimize=True)
print(SAIDA, folha.size)
