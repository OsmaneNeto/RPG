# -*- coding: utf-8 -*-
"""Lista categorias do Commons por prefixo (sem o motor de busca). Uso: cats.py "Paintings by Arnold B" [...]
Com --arquivos "Categoria" lista os arquivos da categoria."""
import os
import sys
import urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_cc0 as L

API = 'https://commons.wikimedia.org/w/api.php?'
a = [urllib.parse.unquote(x) for x in sys.argv[1:]]
if a and a[0] == '--arquivos':
    for cat in a[1:]:
        r = L.jget(API + urllib.parse.urlencode({'action': 'query', 'list': 'categorymembers', 'cmtitle': 'Category:' + cat, 'cmlimit': 500, 'format': 'json'}))
        print('==', cat.encode('ascii', 'replace').decode())
        for x in r.get('query', {}).get('categorymembers', []):
            print('  ', x['title'].encode('ascii', 'replace').decode())
else:
    for pre in a:
        r = L.jget(API + urllib.parse.urlencode({'action': 'query', 'list': 'allcategories', 'acprefix': pre, 'aclimit': 60, 'format': 'json'}))
        print('==', pre.encode('ascii', 'replace').decode())
        for x in r.get('query', {}).get('allcategories', []):
            print('  ', x['*'].encode('ascii', 'replace').decode())
