# -*- coding: utf-8 -*-
"""Freesound (freesound.org), só som com licença CC0: busca e conferência da licença na página de cada som.
As páginas são lidas só na memória (nada de HTML em disco). O áudio é a prévia em MP3 que o próprio site
serve (a "hq", 128 kbps), conferida pelos bytes do cabeçalho no download (lib_musica.baixar).
Uso: py -3 -I tools/musica/freesound.py busca <consulta>
     py -3 -I tools/musica/freesound.py confere <usuario> <id>"""
import html
import os
import re
import sys
import urllib.parse

sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_musica as L

CC0 = 'creativecommons.org/publicdomain/zero/1.0'


def busca(q):
    url = 'https://freesound.org/search/?' + urllib.parse.urlencode({'q': q, 'f': 'license:"Creative Commons 0"'})
    txt = L.get(url, tentativas=2, timeout=60)
    out = []
    for bloco in txt.split('data-mp3="')[1:]:
        mp3 = bloco.split('"', 1)[0]
        t = re.search(r'data-title="([^"]*)"', bloco)
        d = re.search(r'data-duration="([\d.]+)"', bloco)
        h = re.search(r'href="/people/([^/"]+)/sounds/(\d+)/"', bloco)
        if t and d and h:
            out.append({'mp3': mp3, 'titulo': html.unescape(t.group(1)), 'dur': float(d.group(1)), 'usuario': h.group(1), 'id': h.group(2)})
    return out


def confere(usuario, sid):
    """Página do som: a licença tem de ser CC0; devolve a página, o título, o autor e a prévia MP3 de 128 kbps."""
    pagina = 'https://freesound.org/people/%s/sounds/%s/' % (usuario, sid)
    txt = L.get(pagina, tentativas=3, timeout=60)
    lic = re.findall(r'href="(https?://creativecommons\.org/[^"]+)"', txt)
    if not any(CC0 in x for x in lic) or any(('/by/' in x or '/by-nc' in x or '/by-sa' in x) for x in lic if 'licenses' in x):
        raise RuntimeError('a página do Freesound não traz CC0 como licença do som: %s (%s)' % (pagina, lic[:4]))
    mp3 = re.findall(r'(https://cdn\.freesound\.org/previews/[^"\']+?-hq\.mp3)', txt) or re.findall(r'(https://cdn\.freesound\.org/previews/[^"\']+?\.mp3)', txt)
    if not mp3:
        raise RuntimeError('sem prévia MP3 na página: ' + pagina)
    tit = re.search(r'<title>(.*?)</title>', txt, re.S)
    return {'pagina': pagina, 'url': mp3[0], 'titulo': html.unescape(tit.group(1).strip()) if tit else '', 'licencas': sorted(set(lic))}


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[0] == 'busca':
        for s in busca(' '.join(a[1:])):
            print('%7.1fs  %-8s %-20s %s  %s' % (s['dur'], s['id'], s['usuario'][:20], s['titulo'][:60], s['mp3']))
    elif a[0] == 'confere':
        print(confere(a[1], a[2]))
