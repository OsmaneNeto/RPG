# -*- coding: utf-8 -*-
"""Folha de conferência das imagens já processadas (para OLHAR o resultado).

  py -3 -I tools/acervo/ver.py <padrão glob dentro de assets/acervo> [colunas] [altura_celula] [fundo]
  ex.: py -3 -I tools/acervo/ver.py "retratos/m_*.jpg" 8 200
       py -3 -I tools/acervo/ver.py "figuras/*.png" 8 260 escuro
Grava em vaelmor_dl/folhas/ver_<n>.jpg e imprime o caminho."""
import glob
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_acervo as L  # noqa: E402
from PIL import Image, ImageDraw, ImageFont  # noqa: E402

sys.stdout.reconfigure(encoding='utf-8')
pad = sys.argv[1]
col = int(sys.argv[2]) if len(sys.argv) > 2 else 8
alt = int(sys.argv[3]) if len(sys.argv) > 3 else 200
escuro = len(sys.argv) > 4
base = os.path.join(L.RAIZ, 'assets', 'acervo')
arqs = []
for p in pad.split(','):
    arqs += sorted(glob.glob(p if os.path.isabs(p) else os.path.join(base, p)), key=os.path.getmtime)
try:
    fonte = ImageFont.truetype('arial.ttf', 12)
except Exception:
    fonte = ImageFont.load_default()
ims = []
for a in arqs:
    im = Image.open(a)
    k = alt / im.height
    ims.append((os.path.basename(a), im.resize((max(1, int(im.width * k)), alt))))
larg = max((i.width for _, i in ims), default=100)
larg = min(larg, 2 * alt + 40)
por_folha = col * max(1, 2000 // (alt + 16))
saidas = []
for n in range(0, len(ims), por_folha):
    grupo = ims[n:n + por_folha]
    lin = (len(grupo) + col - 1) // col
    folha = Image.new('RGB', (col * (larg + 6), lin * (alt + 16)), (20, 17, 16) if escuro else (60, 60, 60))
    d = ImageDraw.Draw(folha)
    for j, (nome, im) in enumerate(grupo):
        x, y = (j % col) * (larg + 6), (j // col) * (alt + 16)
        if im.mode in ('RGBA', 'LA', 'P'):
            im = im.convert('RGBA')
            folha.paste(im, (x, y), im)
        else:
            folha.paste(im.convert('RGB'), (x, y))
        d.text((x + 2, y + alt + 1), nome.split('/')[-1][:34], fill=(255, 220, 120), font=fonte)
    out = os.path.join(L.DL, 'folhas', 'ver_%d.jpg' % (n // por_folha))
    folha.save(out, quality=85)
    saidas.append(out)
print('\n'.join(saidas))
