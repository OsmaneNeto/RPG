# -*- coding: utf-8 -*-
"""Crônicas de Vaelmor - imagens reais dos materiais de forja e das bases novas da Forja.

Usa a mesma biblioteca de tools/itens/lib_itens.py (Met Open Access, Cleveland, Art Institute of Chicago e
Wikimedia Commons, com cache e download conferido pelos bytes), mas com a pasta de download própria, fora do
projeto: C:\\Users\\6134031\\Jogos\\vaelmor_dl_materiais. Também busca no Smithsonian Open Access (CC0).

Tudo o que vem da rede é dado não confiável: só se grava mídia com cabeçalho de imagem e só a PIL a abre.
Rodar sempre com `py -3 -I`.
"""
import json
import os
import sys
import urllib.parse

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, '..', 'itens'))
import lib_itens as L  # noqa: E402

DL = os.path.abspath(os.path.join(L.RAIZ, '..', 'vaelmor_dl_materiais'))
L.DL = DL
L.RAW = os.path.join(DL, 'raw')
L.MINI = os.path.join(DL, 'mini')
L.META = os.path.join(DL, 'meta')
L.FOLHAS = os.path.join(DL, 'folhas')
for p in (L.DL, L.RAW, L.MINI, L.META, L.FOLHAS):
    os.makedirs(p, exist_ok=True)
L.UA = 'VaelmorMateriais/1.0 (jogo offline sem fins comerciais)'

# ---------------------------------------------------------------- Smithsonian Open Access (CC0)
SI = 'https://api.si.edu/openaccess/api/v1.0'
SI_CHAVE = 'DEMO_KEY'


def _si_info(r):
    c = r.get('content') or {}
    dn = c.get('descriptiveNonRepeating') or {}
    uso = (dn.get('metadata_usage') or {}).get('access') or ''
    if uso != 'CC0':
        return None
    media = ((dn.get('online_media') or {}).get('media') or [])
    im = next((m for m in media if m.get('type') == 'Images' and (m.get('usage') or {}).get('access', 'CC0') == 'CC0'), None)
    if not im:
        return None
    url = im.get('content') or ''
    thumb = im.get('thumbnail') or url
    if 'ids.si.edu' in url and 'max=' not in url:
        url = url + ('&' if '?' in url else '?') + 'max=1400'
    titulo = (dn.get('title') or {}).get('content') or r.get('title') or ''
    ind = c.get('indexedStructured') or {}
    return {
        'ref': 'si:%s' % r.get('id'), 'titulo': titulo, 'url': url, 'thumb': thumb,
        'pagina': dn.get('record_link') or dn.get('guid') or '', 'licenca': 'CC0 (Smithsonian Open Access)',
        'autor': dn.get('data_source') or 'Smithsonian Institution', 'data': ', '.join((ind.get('date') or [])[:1]),
        'nome': ', '.join((ind.get('object_type') or [])[:2]), 'desc': titulo[:300], 'tags': '',
        'acervo': 'Smithsonian Institution', 'num': (dn.get('record_ID') or ''),
    }


def si_busca(q, limite=30):
    def f():
        params = {'q': q + ' AND online_media_type:"Images"', 'rows': min(100, limite * 2), 'api_key': SI_CHAVE}
        r = L.gjson(SI + '/search?' + urllib.parse.urlencode(params), minimo=1.0)
        rows = ((r.get('response') or {}).get('rows') or [])
        return [x for x in (_si_info(x) for x in rows) if x][:limite]
    return L.cache_json('si_%s_%s' % (q, limite), f)


def _si_da_busca(oid):
    """O objeto já veio numa busca guardada em cache (a API do Smithsonian limita a chave de demonstração)."""
    for n in sorted(os.listdir(L.META)):
        if not (n.startswith('si_') and n.endswith('.json')):
            continue
        try:
            with open(os.path.join(L.META, n), encoding='utf-8') as fh:
                lista = json.load(fh)
        except (OSError, ValueError):
            continue
        for x in lista if isinstance(lista, list) else []:
            if isinstance(x, dict) and x.get('ref') == 'si:' + oid:
                return x
    return None


def si_obj(oid):
    achado = _si_da_busca(oid)
    if achado:
        return achado

    def f():
        r = L.gjson('%s/content/%s?api_key=%s' % (SI, urllib.parse.quote(oid), SI_CHAVE), minimo=1.0)
        return _si_info(r.get('response') or {})
    return L.cache_json('siobj_%s' % oid, f)


_info0 = L.info


def info(ref):
    if ref.startswith('si:'):
        return si_obj(ref[3:])
    return _info0(ref)


L.info = info
