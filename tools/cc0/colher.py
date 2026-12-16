# -*- coding: utf-8 -*-
"""Colhe candidatas de um plano (tools/cc0/plano_*.py) e monta folhas de contato para conferencia.

Uso: py -3 -I tools/cc0/colher.py <modulo_plano> [grupo ...]
  - grava DL/cand/<grupo>.json com as candidatas (so licenca CC0/PDM/PD conferida no registro do item)
  - baixa miniaturas para DL/thumb/ e monta DL/folhas/<grupo>.jpg
"""
import importlib
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_cc0 as L
import fontes as F
from PIL import Image, ImageDraw, ImageFont

CAND = os.path.join(L.DL, 'cand')
os.makedirs(CAND, exist_ok=True)
Image.MAX_IMAGE_PIXELS = 400_000_000


def nome_seguro(ch):
    return re.sub(r'[^A-Za-z0-9_-]+', '_', ch)


def colher_grupo(g):
    vistos, cands = set(), []
    for b in g['buscas']:
        fonte, q = b[0], b[1]
        n = b[2] if len(b) > 2 else 10
        try:
            if fonte == 'commons_arq':
                res = F.commons_arquivos(q if isinstance(q, list) else [q])
            else:
                res = F.FONTES[fonte](q, n)
        except Exception as e:
            print('  erro', fonte, q, e)
            continue
        for c in res:
            if c['chave'] in vistos:
                continue
            vistos.add(c['chave'])
            if not c.get('licenca'):
                continue
            if c.get('w') and c.get('h') and max(c['w'], c['h']) < 500:
                continue
            c['busca'] = '%s: %s' % (fonte, q if isinstance(q, str) else 'arquivos')
            cands.append(c)
        print('   ', fonte, q if isinstance(q, str) else 'arquivos', '->', len(res), flush=True)
    # miniaturas
    for c in cands:
        dest = os.path.join(L.THUMB, nome_seguro(c['chave']) + '.img')
        c['thumb_local'] = dest
        if os.path.exists(dest) and os.path.getsize(dest) > 0:
            continue
        try:
            L.baixar(c['thumb'], dest, tentativas=2, timeout=30)
        except Exception as e:
            print('  sem miniatura', c['chave'], e)
            c['thumb_local'] = None
    return cands


def _fonte(tam):
    for f in ('C:/Windows/Fonts/arial.ttf', 'C:/Windows/Fonts/segoeui.ttf'):
        if os.path.exists(f):
            return ImageFont.truetype(f, tam)
    return ImageFont.load_default()


def folha(nome, itens, cols=6, tile=200):
    """itens: lista de (rotulo, caminho, linhas_texto)."""
    if not itens:
        return None
    f1, f2 = _fonte(13), _fonte(11)
    lab = 44
    rows = (len(itens) + cols - 1) // cols
    W, H = cols * (tile + 8) + 8, rows * (tile + lab + 8) + 8
    im = Image.new('RGB', (W, H), (40, 40, 40))
    d = ImageDraw.Draw(im)
    for i, (rot, cam, linhas) in enumerate(itens):
        x, y = 8 + (i % cols) * (tile + 8), 8 + (i // cols) * (tile + lab + 8)
        d.rectangle([x, y, x + tile, y + tile], fill=(70, 70, 70))
        if cam and os.path.exists(cam) and L.tipo_imagem(open(cam, 'rb').read(16)):
            try:
                t = Image.open(cam)
                t.load()
                t = t.convert('RGB')
                t.thumbnail((tile, tile))
                im.paste(t, (x + (tile - t.width) // 2, y + (tile - t.height) // 2))
            except Exception:
                d.text((x + 5, y + 90), 'erro img', fill=(255, 80, 80), font=f2)
        d.rectangle([x, y, x + 34, y + 18], fill=(200, 30, 30))
        d.text((x + 3, y + 2), rot, fill=(255, 255, 255), font=f1)
        for j, l in enumerate(linhas[:3]):
            d.text((x, y + tile + 2 + j * 13), l[:34], fill=(230, 230, 230), font=f2)
    out = os.path.join(L.FOLHAS, nome + '.jpg')
    im.save(out, quality=80)
    return out


def main():
    mod = importlib.import_module(sys.argv[1])
    grupos = mod.GRUPOS
    sem_commons = '--sem-commons' in sys.argv
    pedidos = [x for x in sys.argv[2:] if not x.startswith('--')]
    for g in grupos:
        if pedidos and g['g'] not in pedidos:
            continue
        if sem_commons:
            g = dict(g, g=g['g'] + '__m', buscas=[b for b in g['buscas'] if not b[0].startswith('commons')])
            if not g['buscas']:
                continue
        arq = os.path.join(CAND, g['g'] + '.json')
        print('grupo', g['g'], g['ids'])
        cands = colher_grupo(g)
        with open(arq, 'w', encoding='utf-8') as f:
            json.dump({'g': g['g'], 'ids': g['ids'], 'cands': cands}, f, ensure_ascii=False, indent=1)
        itens = []
        for i, c in enumerate(cands):
            dim = ('%dx%d' % (c['w'], c['h'])) if c.get('w') else ''
            itens.append((str(i), c.get('thumb_local'), ['%s %s %s' % (c['fonte'][:7], c['licenca'], dim), (c['autor'] or '?')[:34], c['titulo'][:34]]))
        out = folha(g['g'], itens)
        print('  %d candidatas -> %s' % (len(cands), out))


if __name__ == '__main__':
    main()
