# -*- coding: utf-8 -*-
"""Catálogo do Kevin MacLeod (incompetech.com, CC BY 4.0): lê o pieces.json do site (o mesmo que a página
music.html usa para montar cada faixa, com o código de atribuição CC BY 4.0) e filtra por texto.
Uso: py -3 -I tools/musica/incompetech.py <regex> [campo=all]
     py -3 -I tools/musica/incompetech.py --titulo "<título exato>"   (todos os campos da faixa)"""
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_musica as L

URL = 'https://incompetech.com/music/royalty-free/pieces.json'
PAGINA = 'https://incompetech.com/music/royalty-free/music.html'
MP3 = 'https://incompetech.com/music/royalty-free/mp3-royaltyfree/'


def catalogo():
    return L.cache_json('incompetech_pieces', lambda: L.gjson(URL, timeout=90))


def acha(titulo):
    for p in catalogo():
        if (p.get('title') or '').strip().lower() == titulo.strip().lower():
            return p
    return None


if __name__ == '__main__':
    a = sys.argv[1:]
    if a and a[0] == '--titulo':
        print(json.dumps(acha(a[1]), ensure_ascii=False, indent=1))
        sys.exit(0)
    rx = re.compile(a[0], re.I)
    campo = a[1] if len(a) > 1 else 'all'
    n = 0
    for p in catalogo():
        txt = json.dumps(p, ensure_ascii=False) if campo == 'all' else str(p.get(campo, ''))
        if rx.search(txt):
            n += 1
            print('%-34s | %-22s | %-28s | %s | %s' % ((p.get('title') or '')[:34], (p.get('genre') or '')[:22], (p.get('feel') or '')[:28],
                                                  (p.get('length') or p.get('duration') or ''), (p.get('description') or '').replace('\n', ' ')[:110]))
    print('total', n, 'de', len(catalogo()))
