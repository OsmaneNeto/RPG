# -*- coding: utf-8 -*-
"""Mostra o wikitexto (trecho de licenca) da pagina do Commons de uma candidata: ver_wikitexto.py <grupo> <indice>"""
import json
import os
import re
import sys
import urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_cc0 as L

g, i = sys.argv[1], int(sys.argv[2])
c = json.load(open(os.path.join(L.DL, 'cand', g + '.json'), encoding='utf-8'))['cands'][i]
print(c['arquivo_commons'] if 'arquivo_commons' in c else c['pagina'])
u = 'https://commons.wikimedia.org/w/index.php?' + urllib.parse.urlencode({'title': c['arquivo_commons'], 'action': 'raw'})
t = L.get(u)
for m in re.finditer(r'\{\{[^{}]*\}\}', t):
    s = m.group(0)
    if re.search(r'(?i)pd|licen|cc|public|domain|copyright|nasjonal|rijks', s):
        print('  ', s[:200].encode('ascii', 'replace').decode())
k = t.find('icense')
print('---', t[max(0, k - 300):k + 300].encode('ascii', 'replace').decode())
