# -*- coding: utf-8 -*-
"""Mostra o wikitexto inteiro (descrição, fonte, licença) da página no Commons de uma faixa do escolhas.py,
pelo id dela (ASCII, bom para a linha de comando). Uso: py -3 -I tools/musica/wikitexto.py <id> [<id>...]"""
import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_musica as L
import escolhas as E

for fid in sys.argv[1:]:
    f = next((x for x in E.FAIXAS if x['id'] == fid), None)
    if not f or not f.get('titulo'):
        print('== %s: sem titulo do Commons' % fid)
        continue
    print('=' * 90)
    print(fid, '|', f['titulo'])
    wt = L.c_wikitext(f['titulo'])
    wt = re.sub(r'\{\{(mk|myv|pl|cs|ja|ru|de|fr)\|.*?\}\}', '', wt, flags=re.S)
    print(wt[:2500])
