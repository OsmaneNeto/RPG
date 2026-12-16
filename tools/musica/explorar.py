# -*- coding: utf-8 -*-
"""Exploração do Commons para o acervo de música.
Uso (py -3 -I):
  explorar.py sub <categoria>          subcategorias
  explorar.py cat <categoria> [filtro] arquivos de áudio com licença e duração
  explorar.py busca <consulta> [filtro]
  explorar.py info <titulo>            metadados completos + wikitext
  explorar.py ia <consulta>            busca no Internet Archive
  explorar.py iameta <identificador>   arquivos de um item do Internet Archive
"""
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_musica as L

AUD = re.compile(r'\.(ogg|oga|opus|mp3|flac|wav|webm)$', re.I)


def lista(titulos, filtro=None):
    titulos = [t for t in titulos if AUD.search(t)]
    if filtro:
        rx = re.compile(filtro, re.I)
        titulos = [t for t in titulos if rx.search(t)]
    info = L.c_info(titulos)
    for t in titulos:
        v = info.get(t) or {}
        d = v.get('duracao')
        mb = (v.get('bytes') or 0) / 1048576
        print('%-6s %6s %5.1fMB  %s | %s' % ((v.get('LicenseShortName') or '?')[:18], ('%d:%02d' % (d // 60, d % 60)) if d else '?', mb, t[5:], (v.get('Artist') or '')[:60]))


def main():
    cmd = sys.argv[1]
    arg = sys.argv[2] if len(sys.argv) > 2 else ''
    filtro = sys.argv[3] if len(sys.argv) > 3 else None
    if cmd == 'sub':
        for t in L.c_categoria(arg, tipo='subcat'):
            print(t)
    elif cmd == 'cat':
        lista(L.c_categoria(arg), filtro)
    elif cmd == 'busca':
        lista(L.c_busca(arg + ' filetype:audio'), filtro)
    elif cmd == 'info':
        t = arg if arg.startswith('File:') else 'File:' + arg
        v = L.c_info([t])[t]
        print(json.dumps(v, ensure_ascii=False, indent=1))
        print('---- wikitext')
        print(L.c_wikitext(t)[:3000])
    elif cmd == 'ia':
        for d in L.ia_busca(arg):
            print(d.get('identifier'), '|', d.get('title'), '|', d.get('licenseurl'), '|', d.get('creator'), '|', d.get('date'))
    elif cmd == 'iameta':
        m = L.ia_meta(arg)
        md = m.get('metadata', {})
        print(json.dumps({k: md.get(k) for k in ('title', 'creator', 'licenseurl', 'rights', 'date', 'description', 'collection')}, ensure_ascii=False, indent=1)[:2500])
        for f in m.get('files', []):
            if AUD.search(f.get('name', '')):
                print('%8.1fMB %8s %s' % (int(f.get('size') or 0) / 1048576, f.get('length', ''), f.get('name')))


main()
