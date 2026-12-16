# -*- coding: utf-8 -*-
"""Mostra a licença (resumo da API + seção de licença do wikitext + autor/descrição) de vários arquivos do Commons.
Uso: py -3 -I verificar.py <arquivo_com_titulos.txt>   (um título por linha, com ou sem 'File:')"""
import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_musica as L


def main():
    if sys.argv[1] == '--novas':  # as faixas do Commons no escolhas.py que ainda não foram processadas
        import json
        import escolhas as E
        arq = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'medidas.json')
        feitas = json.load(open(arq, encoding='utf-8')) if os.path.exists(arq) else {}
        ts = [f['titulo'] for f in E.FAIXAS if f.get('titulo') and f['id'] not in feitas]
    else:
        with open(sys.argv[1], encoding='utf-8') as f:
            ts = [l.strip() for l in f if l.strip() and not l.startswith('#')]
    ts = [t if t.startswith('File:') else 'File:' + t for t in ts]
    info = L.c_info(ts)
    for t in ts:
        v = info.get(t) or {}
        print('=' * 100)
        print(t)
        print('  API: %s | %s | %.1f MB | %s s' % (v.get('LicenseShortName'), v.get('UsageTerms'), (v.get('bytes') or 0) / 1048576, v.get('duracao')))
        try:
            wt = L.c_wikitext(t)
        except Exception as e:
            print('  sem wikitext:', e)
            continue
        m = re.search(r'\|\s*[Aa]uthor\s*=(.*?)\n\s*\|', wt, re.S)
        if m:
            print('  autor:', re.sub(r'\s+', ' ', m.group(1))[:300])
        m = re.search(r'\|\s*[Dd]escription\s*=(.*?)\n\s*\|\s*[A-Za-z_ ]+=', wt, re.S)
        if m:
            print('  desc:', re.sub(r'\s+', ' ', m.group(1))[:400])
        m = re.search(r'\|\s*[Dd]ate\s*=(.*?)\n', wt)
        if m:
            print('  data:', m.group(1).strip()[:120])
        i = wt.find('license-header')
        lic = wt[i:] if i >= 0 else wt
        lic = re.sub(r'\[\[Category:[^\]]*\]\]', '', lic)
        print('  LIC:', re.sub(r'\s+', ' ', lic)[:700])
        perm = re.search(r'\|\s*[Pp]ermission\s*=(.*?)\n\s*\|', wt, re.S)
        if perm and perm.group(1).strip():
            print('  perm:', re.sub(r'\s+', ' ', perm.group(1))[:300])


main()
