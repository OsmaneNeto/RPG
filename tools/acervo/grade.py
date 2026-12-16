# -*- coding: utf-8 -*-
"""Prévia com grade de 10% para escolher recortes: py -3 -I tools/acervo/grade.py <ref> [<ref> ...] [--larg 900]
Cada ref vira uma imagem com linhas a cada 10% (rotuladas 1..9) em vaelmor_dl/folhas/grade_<n>.jpg."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_acervo as L  # noqa: E402
import montar as M  # noqa: E402
from PIL import Image, ImageDraw, ImageFont  # noqa: E402

sys.stdout.reconfigure(encoding='utf-8')
a = [x.encode('latin-1', 'backslashreplace').decode('unicode_escape') if '\\u' in x else x for x in sys.argv[1:]]
larg = 900
if '--larg' in a:
    i = a.index('--larg')
    larg = int(a[i + 1])
    a = a[:i] + a[i + 2:]
try:
    fonte = ImageFont.truetype('arialbd.ttf', 18)
except Exception:
    fonte = ImageFont.load_default()
for n, ref in enumerate(a):
    inf = M.info_de(ref)
    it = {'tipo': 'retrato', 'ref': ref, 'crop': None, 'arq': 'x.jpg'}
    src = M.baixar_fonte(dict(it, tipo='fundo'), inf)
    im = Image.open(src).convert('RGB')
    k = larg / max(im.size)
    im = im.resize((int(im.width * k), int(im.height * k)))
    d = ImageDraw.Draw(im)
    for i in range(1, 10):
        x = im.width * i / 10
        y = im.height * i / 10
        d.line([(x, 0), (x, im.height)], fill=(255, 40, 40), width=1)
        d.line([(0, y), (im.width, y)], fill=(255, 40, 40), width=1)
        d.text((x + 2, 2), str(i), fill=(255, 255, 0), font=fonte)
        d.text((2, y + 2), str(i), fill=(255, 255, 0), font=fonte)
    out = os.path.join(L.DL, 'folhas', 'grade_%d.jpg' % n)
    im.save(out, quality=80)
    print(out, inf.get('w'), inf.get('h'), (inf.get('titulo') or '')[:80])
