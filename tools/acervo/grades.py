# -*- coding: utf-8 -*-
"""Várias prévias com grade de 10% numa folha só (para escolher recortes de muitas obras de uma vez):
  py -3 -I tools/acervo/grades.py <ref> <ref> ... [--alt 420] [--col 4]"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_acervo as L  # noqa: E402
import montar as M  # noqa: E402
from PIL import Image, ImageDraw, ImageFont  # noqa: E402

sys.stdout.reconfigure(encoding='utf-8')
a = sys.argv[1:]
alt, col = 420, 4
for nome in ('--alt', '--col'):
    if nome in a:
        i = a.index(nome)
        v = int(a[i + 1])
        a = a[:i] + a[i + 2:]
        if nome == '--alt':
            alt = v
        else:
            col = v
try:
    fonte = ImageFont.truetype('arialbd.ttf', 14)
except Exception:
    fonte = ImageFont.load_default()
ims = []
for ref in a:
    try:
        inf = M.info_de(ref)
        src = M.baixar_fonte({'tipo': 'retrato', 'ref': ref, 'crop': None, 'arq': 'x.jpg'}, inf)
        im = Image.open(src).convert('RGB')
    except Exception as e:
        print('erro', ref, e)
        continue
    k = alt / im.height
    im = im.resize((max(1, int(im.width * k)), alt))
    if im.width > alt * 1.6:
        k2 = alt * 1.6 / im.width
        im = im.resize((int(im.width * k2), int(im.height * k2)))
    d = ImageDraw.Draw(im)
    for i in range(1, 10):
        x, y = im.width * i / 10, im.height * i / 10
        d.line([(x, 0), (x, im.height)], fill=(255, 40, 40), width=1)
        d.line([(0, y), (im.width, y)], fill=(255, 40, 40), width=1)
        d.text((x + 2, 1), str(i), fill=(255, 255, 0), font=fonte)
        d.text((1, y + 1), str(i), fill=(255, 255, 0), font=fonte)
    ims.append((ref, im))
cw = int(alt * 1.6) + 8
lin = (len(ims) + col - 1) // col
folha = Image.new('RGB', (col * cw, lin * (alt + 20)), (30, 30, 30))
dd = ImageDraw.Draw(folha)
for j, (ref, im) in enumerate(ims):
    x, y = (j % col) * cw, (j // col) * (alt + 20)
    folha.paste(im, (x, y))
    dd.text((x + 2, y + alt + 2), ref[:40], fill=(120, 255, 120), font=fonte)
out = os.path.join(L.DL, 'folhas', 'grades.jpg')
folha.save(out, quality=82)
print(out)
