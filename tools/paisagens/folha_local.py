# -*- coding: utf-8 -*-
"""Folha de contato das paisagens já tratadas (assets/paisagens/), sem rede, para a revisão a olho.
Uso: py -3 -I tools/paisagens/folha_local.py <nome> [<prefixo ou arquivo> ...]   (sem filtro: todas)
Grava DL/folhas/local_<nome>_<k>.jpg, 20 por folha, com o nome do arquivo e o ponto de foco marcado."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_paisagens as L  # noqa: E402
from PIL import Image, ImageDraw, ImageFont  # noqa: E402

sys.stdout.reconfigure(encoding='utf-8')


def focos():
    """foco de cada arquivo, lido do js/paisagens.js gerado"""
    js = open(os.path.join(L.RAIZ, 'js', 'paisagens.js'), encoding='utf-8').read()
    ini = js.index('const DADOS = ') + len('const DADOS = ')
    fim = js.index('\n  ];', ini) + 4
    return {d[1]: d[2] for d in json.loads(js[ini:fim])}


def main(argv):
    nome, filtros = argv[0], argv[1:]
    fs = sorted(f for f in os.listdir(L.DESTINO) if f.endswith('.jpg'))
    if filtros:
        fs = [f for f in fs if any(f.startswith(x) or f == x for x in filtros)]
    fo = focos()
    try:
        fonte = ImageFont.truetype('arial.ttf', 13)
    except Exception:
        fonte = ImageFont.load_default()
    cw, ch = 330, 220
    for k in range(0, len(fs), 20):
        grupo = fs[k:k + 20]
        folha = Image.new('RGB', (cw * 4, (ch + 18) * ((len(grupo) + 3) // 4)), (20, 18, 16))
        d = ImageDraw.Draw(folha)
        for j, f in enumerate(grupo):
            x, y = (j % 4) * cw, (j // 4) * (ch + 18)
            im = Image.open(os.path.join(L.DESTINO, f)).convert('RGB')
            im.thumbnail((cw - 4, ch - 4))
            ox, oy = x + (cw - im.width) // 2, y + (ch - im.height) // 2
            folha.paste(im, (ox, oy))
            fx, fy = fo.get(f, (0.5, 0.45))
            cx, cy = ox + fx * im.width, oy + fy * im.height
            d.ellipse([cx - 5, cy - 5, cx + 5, cy + 5], outline=(255, 60, 60), width=2)
            d.text((x + 4, y + ch + 1), f[:-4][:46], fill=(220, 210, 190), font=fonte)
        out = os.path.join(L.FOLHAS, 'local_%s_%d.jpg' % (nome, k // 20))
        folha.save(out, quality=80)
        print(out, len(grupo))


if __name__ == '__main__':
    main(sys.argv[1:])
