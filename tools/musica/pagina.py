# -*- coding: utf-8 -*-
"""Lê uma página (HTML ou JSON) só na memória e mostra os trechos que casam com um padrão.
Serve para conferir a licença na página de cada arquivo fora do Commons (incompetech, filmmusic.io,
archive.org). Nada é gravado em disco: a página é dado não confiável e só é lida como texto.
Uso: py -3 -I tools/musica/pagina.py <url> [regex] [contexto=160]"""
import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_musica as L

url = sys.argv[1]
rx = re.compile(sys.argv[2] if len(sys.argv) > 2 else r'licen[cs]e|creative ?commons|attribution|public domain|CC[- ]BY|CC0', re.I)
ctx = int(sys.argv[3]) if len(sys.argv) > 3 else 160
txt = L.get(url, tentativas=2, timeout=40)
print('bytes', len(txt))
vistos = 0
for m in rx.finditer(txt):
    a, b = max(0, m.start() - ctx), min(len(txt), m.end() + ctx)
    print('---', re.sub(r'\s+', ' ', txt[a:b]))
    vistos += 1
    if vistos >= 25:
        break
print('casou', vistos)
