# -*- coding: utf-8 -*-
"""Folhas de contato para escolher as imagens dos itens.

  py -3 -I tools/itens/explorar.py <nome> <busca> [<busca> ...] [--n 30] [--col 6]

busca:
  met[@dep][#t]:texto   Met Open Access (dep: número ou apelido de lib_itens.DEP; #t: só no título)
  cma:texto             Cleveland Museum of Art (CC0)
  aic:texto             Art Institute of Chicago (domínio público)
  c:texto               Wikimedia Commons (licença conferida depois, no wikitexto)
  met:123 | cma:456 | aic:789 | c:File:Nome.jpg   uma referência só

Grava DL/folhas/<nome>_<k>.jpg (miniaturas numeradas) e DL/folhas/<nome>.json (número -> referência).
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_itens as L  # noqa: E402
from PIL import Image, ImageDraw, ImageFont  # noqa: E402

Image.MAX_IMAGE_PIXELS = 300_000_000


def candidatos(busca, n):
    m = re.match(r'^(met|cma|aic|c)(?:@([a-z_0-9]+))?(#t)?:(.*)$', busca)
    if not m:
        raise SystemExit('busca inválida: ' + busca)
    fonte, dep, so_titulo, txt = m.groups()
    if re.fullmatch(r'\d+', txt) and fonte in ('met', 'cma', 'aic'):
        i = L.info('%s:%s' % (fonte, txt))
        return [i] if i else []
    if fonte == 'c' and txt.startswith('File:'):
        i = L.info('c:' + txt)
        return [i] if i else []
    out = []
    if fonte == 'met':
        extra = {}
        if dep:
            extra['departmentId'] = L.DEP.get(dep, dep)
        if so_titulo:
            extra['title'] = 'true'
        for oid in L.met_busca(txt, limite=n * 3, **extra):
            i = L.met_info(oid)
            if i:
                out.append(i)
            if len(out) >= n:
                break
    elif fonte == 'cma':
        out = L.cma_busca(txt, limite=n)
    elif fonte == 'aic':
        out = L.aic_busca(txt, limite=n)
    elif fonte == 'c':
        for t in L.c_busca(txt, limite=n):
            if not re.search(r'\.(jpe?g|png)$', t, re.I):
                continue
            i = L.c_info(t)
            if i:
                out.append(i)
    return out[:n]


def fonte_txt(tam):
    for f in ('arial.ttf', 'segoeui.ttf', 'DejaVuSans.ttf'):
        try:
            return ImageFont.truetype(f, tam)
        except Exception:
            pass
    return ImageFont.load_default()


def folha(nome, itens, col=6, lado=230):
    fonte = fonte_txt(15)
    linhas = 5
    por = col * linhas
    arqs = []
    for k in range(0, len(itens), por):
        lote = itens[k:k + por]
        nl = (len(lote) + col - 1) // col
        im = Image.new('RGB', (col * lado, nl * (lado + 20)), (30, 26, 24))
        d = ImageDraw.Draw(im)
        for j, (num, i, arq) in enumerate(lote):
            x, y = (j % col) * lado, (j // col) * (lado + 20)
            if arq:
                try:
                    t = Image.open(arq)
                    t.load()
                    t = t.convert('RGB')
                    t.thumbnail((lado - 6, lado - 6))
                    im.paste(t, (x + (lado - t.width) // 2, y + (lado - t.height) // 2))
                except Exception:
                    d.text((x + 10, y + 10), 'erro', fill=(255, 80, 80), font=fonte)
            cor = (255, 110, 90) if i.get('_susp') else (230, 210, 160)
            d.text((x + 4, y + lado + 1), ('%d ' % num) + (i.get('titulo') or '')[:24], fill=cor, font=fonte)
        a = os.path.join(L.FOLHAS, '%s_%d.jpg' % (nome, k // por + 1))
        im.save(a, quality=80)
        arqs.append(a)
    return arqs


def main():
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    a = sys.argv[1:]
    n, col = 30, 6
    if '--n' in a:
        k = a.index('--n')
        n = int(a[k + 1])
        del a[k:k + 2]
    if '--col' in a:
        k = a.index('--col')
        col = int(a[k + 1])
        del a[k:k + 2]
    nome, buscas = a[0], a[1:]
    vistos, itens = set(), []
    for b in buscas:
        try:
            cs = candidatos(b, n)
        except Exception as e:
            print('  falhou', b, e)
            continue
        for i in cs:
            if i['ref'] in vistos:
                continue
            vistos.add(i['ref'])
            itens.append(i)
    saida, tab = [], {}
    for num, i in enumerate(itens, 1):
        i['_susp'] = L.suspeito(i)
        arq = None
        try:
            arq = L.baixar(i['thumb'], L.MINI, L.chave_de(i['ref']))
        except Exception as e:
            print('  sem miniatura', i['ref'], str(e)[:80])
        saida.append((num, i, arq))
        tab[num] = i
    with open(os.path.join(L.FOLHAS, nome + '.json'), 'w', encoding='utf-8') as f:
        json.dump(tab, f, ensure_ascii=False, indent=1)
    for num, i, arq in saida:
        print('%3d %-14s %s | %s | %s%s' % (num, i['ref'], (i.get('titulo') or '')[:60], (i.get('data') or '')[:20], (i.get('desc') or '')[:50], ('  !! ' + i['_susp']) if i['_susp'] else ''))
    for f in folha(nome, saida, col=col):
        print('folha:', f)


if __name__ == '__main__':
    main()
