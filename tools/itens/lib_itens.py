# -*- coding: utf-8 -*-
"""Crônicas de Vaelmor - imagens reais dos itens (domínio público / CC0).

Biblioteca comum dos scripts de tools/itens/: acesso às APIs abertas (Met Open Access, Cleveland
Museum of Art, Art Institute of Chicago e Wikimedia Commons), cache de metadados e download.
Mesmo padrão de tools/acervo/lib_acervo.py, com pasta de download própria.

Tudo o que vem da rede é tratado como dado não confiável: vai para a pasta DL (fora do projeto),
só é gravado se os bytes do cabeçalho forem de imagem (JPEG, PNG, GIF ou WebP) e só é lido pela
PIL como imagem. Rodar sempre com `py -3 -I`.
"""
import hashlib
import json
import os
import re
import time
import urllib.parse
import urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, '..', '..'))
DL = os.path.abspath(os.path.join(RAIZ, '..', 'vaelmor_dl_itens'))
RAW = os.path.join(DL, 'raw')
MINI = os.path.join(DL, 'mini')
META = os.path.join(DL, 'meta')
FOLHAS = os.path.join(DL, 'folhas')
for p in (DL, RAW, MINI, META, FOLHAS):
    os.makedirs(p, exist_ok=True)

UA = 'VaelmorItens/1.0 (jogo offline sem fins comerciais)'
COMMONS = 'https://commons.wikimedia.org/w/api.php'
_ultimo = {'t': 0.0}


def _espera(minimo=0.35):
    d = time.time() - _ultimo['t']
    if d < minimo:
        time.sleep(minimo - d)
    _ultimo['t'] = time.time()


class Limitado(Exception):
    pass


def get(url, tentativas=6, timeout=40, binario=False, minimo=None):
    if minimo is None:
        minimo = 1.2 if 'wikimedia.org' in url else 0.35
    url = url.replace(' ', '%20')
    erro = None
    for i in range(tentativas):
        _espera(minimo)
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': '*/*'})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                dados = r.read()
            if binario:
                return dados
            txt = dados.decode('utf-8', 'replace')
            if 'cirrussearch-too-busy' in txt or '"code":"maxlag"' in txt:
                erro = 'busy'
                time.sleep(3 + 4 * i)
                continue
            return txt
        except Exception as e:  # rede instável: tenta de novo, com espera crescente
            erro = e
            cod = getattr(e, 'code', None)
            if cod == 403 and 'metmuseum' in url and i < tentativas - 1:
                time.sleep(15 * (i + 1))
                continue
            if cod in (404, 410, 400, 403):
                break
            if cod == 429:
                try:
                    ra = int(e.headers.get('retry-after') or 2)
                except Exception:
                    ra = 2
                if ra > 30 and 'upload.wikimedia' in url:
                    raise Limitado(url)
                time.sleep(min(150, max(2, ra) * (1 + 0.5 * i)))
                continue
            time.sleep(2 + 3 * i)
    raise RuntimeError('falhou %s: %s' % (url, erro))


def gjson(url, **kw):
    return json.loads(get(url, **kw))


def _arq_cache(nome):
    h = re.sub(r'[^A-Za-z0-9_.-]+', '_', nome)[:80] + '_' + hashlib.md5(nome.encode('utf-8')).hexdigest()[:8]
    return os.path.join(META, h + '.json')


def cache_json(nome, fn):
    """Cache em disco (DL/meta) para não repetir consultas."""
    arq = _arq_cache(nome)
    if os.path.exists(arq):
        with open(arq, encoding='utf-8') as f:
            return json.load(f)
    v = fn()
    with open(arq, 'w', encoding='utf-8') as f:
        json.dump(v, f, ensure_ascii=False)
    return v


# ---------------------------------------------------------------- Met Museum
MET = 'https://collectionapi.metmuseum.org/public/collection'
DEP = {'armas': 4, 'americana': 1, 'oriente_antigo': 3, 'africa_oceania_americas': 5, 'asia': 6, 'claustros': 7,
       'traje': 8, 'gravuras': 9, 'egito': 10, 'pintura': 11, 'europeia': 12, 'greco_romana': 13, 'islamica': 14,
       'lehman': 15, 'medieval': 17}


def met_busca(q, limite=80, **extra):
    def f():
        params = {'q': q, 'hasImages': 'true'}
        params.update(extra)
        r = gjson(MET + '/v1.1/search?' + urllib.parse.urlencode(params), minimo=0.4)
        return (r.get('objectIDs') or [])[:400]
    ids = cache_json('met_%s_%s' % (q, json.dumps(extra, sort_keys=True)), f)
    return ids[:limite]


def met_obj(oid):
    return cache_json('metobj_%s' % oid, lambda: gjson('%s/v1/objects/%s' % (MET, oid), minimo=0.3))


def met_info(oid):
    try:
        o = met_obj(oid)
    except RuntimeError:
        return None
    if not o or not o.get('isPublicDomain') or not o.get('primaryImageSmall'):
        return None
    return {
        'ref': 'met:%s' % oid, 'titulo': o.get('title', ''), 'url': o.get('primaryImage'), 'thumb': o.get('primaryImageSmall'),
        'pagina': o.get('objectURL'), 'licenca': 'CC0 (Met Open Access)',
        'autor': o.get('artistDisplayName') or o.get('culture') or 'Autor desconhecido',
        'data': o.get('objectDate') or '', 'nome': o.get('objectName', ''),
        'desc': ' / '.join(x for x in [o.get('culture'), o.get('period'), o.get('medium'), o.get('department')] if x)[:300],
        'tags': ', '.join(t.get('term', '') for t in (o.get('tags') or [])),
        'acervo': 'The Metropolitan Museum of Art', 'num': o.get('accessionNumber', ''),
    }


# ---------------------------------------------------------------- Cleveland
CMA = 'https://openaccess-api.clevelandart.org/api/artworks/'


def cma_busca(q, limite=60, **extra):
    def f():
        params = {'q': q, 'cc0': 1, 'has_image': 1, 'limit': limite}
        params.update(extra)
        r = gjson(CMA + '?' + urllib.parse.urlencode(params), minimo=0.4)
        out = []
        for d in r.get('data', []):
            im = (d.get('images') or {}).get('web') or {}
            if not im.get('url'):
                continue
            cri = d.get('creators') or []
            out.append({
                'ref': 'cma:%s' % d['id'], 'titulo': d.get('title', ''), 'url': ((d.get('images') or {}).get('print') or im).get('url'),
                'thumb': im.get('url'), 'pagina': d.get('url'), 'licenca': 'CC0 (Cleveland Museum of Art Open Access)',
                'autor': (cri[0].get('description') if cri else (d.get('culture') or [''])[0]) or 'Autor desconhecido',
                'data': d.get('creation_date', ''), 'nome': d.get('type', ''), 'desc': (d.get('tombstone') or '')[:300],
                'tags': d.get('description') or '', 'acervo': 'Cleveland Museum of Art', 'num': d.get('accession_number', ''),
            })
        return out
    return cache_json('cma_%s_%s_%s' % (q, limite, json.dumps(extra, sort_keys=True)), f)


def cma_obj(oid):
    def f():
        d = gjson(CMA + str(oid), minimo=0.4).get('data') or {}
        im = (d.get('images') or {}).get('web') or {}
        cri = d.get('creators') or []
        if d.get('share_license_status') != 'CC0' or not im.get('url'):
            return None
        return {
            'ref': 'cma:%s' % d['id'], 'titulo': d.get('title', ''), 'url': ((d.get('images') or {}).get('print') or im).get('url'),
            'thumb': im.get('url'), 'pagina': d.get('url'), 'licenca': 'CC0 (Cleveland Museum of Art Open Access)',
            'autor': (cri[0].get('description') if cri else (d.get('culture') or [''])[0]) or 'Autor desconhecido',
            'data': d.get('creation_date', ''), 'nome': d.get('type', ''), 'desc': (d.get('tombstone') or '')[:300],
            'tags': d.get('description') or '', 'acervo': 'Cleveland Museum of Art', 'num': d.get('accession_number', ''),
        }
    return cache_json('cmaobj_%s' % oid, f)


# ---------------------------------------------------------------- Art Institute of Chicago (só pela API)
AIC = 'https://api.artic.edu/api/v1/artworks'
AIC_CAMPOS = 'id,title,image_id,is_public_domain,artist_display,date_display,medium_display,place_of_origin,artwork_type_title,main_reference_number'


def _aic_info(d):
    if not d or not d.get('is_public_domain') or not d.get('image_id'):
        return None
    base = 'https://www.artic.edu/iiif/2/%s/full/' % d['image_id']
    return {
        'ref': 'aic:%s' % d['id'], 'titulo': d.get('title', ''), 'url': base + '843,/0/default.jpg', 'thumb': base + '400,/0/default.jpg',
        'pagina': 'https://www.artic.edu/artworks/%s' % d['id'], 'licenca': 'CC0 (Art Institute of Chicago)',
        'autor': (d.get('artist_display') or 'Autor desconhecido').split('\n')[0], 'data': d.get('date_display') or '',
        'nome': d.get('artwork_type_title') or '', 'desc': ' / '.join(x for x in [d.get('place_of_origin'), d.get('medium_display')] if x)[:300],
        'tags': '', 'acervo': 'Art Institute of Chicago', 'num': d.get('main_reference_number', ''),
    }


def aic_busca(q, limite=40):
    def f():
        params = {'q': q, 'limit': limite, 'fields': AIC_CAMPOS, 'query[term][is_public_domain]': 'true'}
        r = gjson(AIC + '/search?' + urllib.parse.urlencode(params), minimo=0.6)
        return [x for x in (_aic_info(d) for d in r.get('data', [])) if x]
    return cache_json('aic_%s_%s' % (q, limite), f)


def aic_obj(oid):
    return cache_json('aicobj_%s' % oid, lambda: _aic_info(gjson('%s/%s?fields=%s' % (AIC, oid, AIC_CAMPOS), minimo=0.6).get('data')))


# ---------------------------------------------------------------- Commons
def c_api(**params):
    params.setdefault('format', 'json')
    params.setdefault('formatversion', '2')
    return gjson(COMMONS + '?' + urllib.parse.urlencode(params))


def _limpa_html(s):
    s = re.sub(r'<[^>]+>', ' ', s or '')
    s = s.replace('&nbsp;', ' ').replace('&amp;', '&').replace('&#039;', "'").replace('&quot;', '"')
    return re.sub(r'\s+', ' ', s).strip()


def c_busca(q, limite=40):
    def f():
        url = 'https://commons.wikimedia.org/w/rest.php/v1/search/page?' + urllib.parse.urlencode({'q': q, 'limit': min(100, limite)})
        r = gjson(url)
        return [p['title'] for p in r.get('pages', []) if p['title'].startswith('File:')]
    return cache_json('cbusca_' + q, f)


def c_wikitexto(titulo):
    def f():
        r = c_api(action='query', titles=titulo, prop='revisions', rvprop='content', rvslots='main')
        p = (r.get('query', {}).get('pages') or [{}])[0]
        rv = p.get('revisions') or [{}]
        return ((rv[0].get('slots') or {}).get('main') or {}).get('content', '')
    return cache_json('cwiki_' + titulo, f)


LIC_WIKI = re.compile(r'\{\{\s*(PD-[^}|]*|CC-zero|Cc-zero|CC0|Public domain|PD)\b', re.I)


def c_info(titulo, largura=960):
    def f():
        r = c_api(action='query', titles=titulo, prop='imageinfo', iiprop='url|extmetadata|size|mime', iiurlwidth=largura)
        p = (r.get('query', {}).get('pages') or [{}])[0]
        if 'imageinfo' not in p:
            return None
        ii = p['imageinfo'][0]
        em = ii.get('extmetadata', {})
        g = lambda k: _limpa_html(em.get(k, {}).get('value', ''))
        return {
            'ref': 'c:%s' % p['title'], 'titulo': p['title'], 'url': ii.get('thumburl') or ii.get('url'), 'thumb': ii.get('thumburl') or ii.get('url'),
            'w': ii.get('width'), 'h': ii.get('height'), 'mime': ii.get('mime'), 'pagina': ii.get('descriptionurl'),
            'licenca': g('LicenseShortName'), 'autor': g('Artist') or 'Autor desconhecido', 'data': g('DateTimeOriginal'),
            'nome': g('ObjectName'), 'desc': g('ImageDescription')[:300], 'tags': '', 'acervo': 'Wikimedia Commons', 'num': '',
        }
    return cache_json('cinfo%d_%s' % (largura, titulo), f)


def c_licenca_ok(titulo):
    """Licença conferida no wikitexto da página do arquivo: só PD-* ou CC0."""
    w = c_wikitexto(titulo)
    m = LIC_WIKI.search(w or '')
    return m.group(1) if m else None


# ---------------------------------------------------------------- referências
def info(ref):
    if ref.startswith('met:'):
        return met_info(ref[4:])
    if ref.startswith('cma:'):
        return cma_obj(ref[4:])
    if ref.startswith('aic:'):
        return aic_obj(ref[4:])
    if ref.startswith('c:'):
        return c_info(ref[2:])
    return None


# ---------------------------------------------------------------- download
def chave_de(ref):
    return re.sub(r'[^A-Za-z0-9]+', '_', ref)[:40] + '_' + hashlib.md5(ref.encode('utf-8')).hexdigest()[:6]


def midia_ok(b):
    """Confere os bytes do cabeçalho: JPEG, PNG, GIF ou WebP (nada de html, zip, executável, svg...)."""
    return (b[:3] == b'\xff\xd8\xff' or b[:4] == b'\x89PNG' or b[:3] == b'GIF'
            or (b[:4] == b'RIFF' and b[8:12] == b'WEBP'))


def baixar(url, destino_dir, nome, minimo=0.5):
    os.makedirs(destino_dir, exist_ok=True)
    for ext in ('.jpg', '.png', '.gif', '.webp'):
        arq = os.path.join(destino_dir, nome + ext)
        if os.path.exists(arq) and os.path.getsize(arq) > 500:
            return arq
    if 'wikimedia.org' in url:
        minimo = max(minimo, 2.5)
    dados = get(url, binario=True, minimo=minimo, timeout=90)
    if not midia_ok(dados):  # só grava imagem de verdade (cabeçalho conferido)
        raise RuntimeError('conteúdo não é imagem (cabeçalho %r): %s' % (dados[:8], url))
    ext = '.png' if dados[:4] == b'\x89PNG' else '.gif' if dados[:3] == b'GIF' else '.webp' if dados[:4] == b'RIFF' else '.jpg'
    arq = os.path.join(destino_dir, nome + ext)
    tmp = arq + '.part'
    with open(tmp, 'wb') as f:
        f.write(dados)
    os.replace(tmp, arq)
    return arq


PROIBIDO = re.compile(r'\b(cross|crucifix|crucifixion|christ|jesus|saint|st\.|virgin|madonna|apostle|angel|halo|rosary|chalice|pyx|monstrance|reliquary|paten|ciborium|pax|crozier|bishop|pope|church|altar|mass|eucharist|nude|naked|child|children|infant|baby|boy|girl|putto|putti|cupid|venus|erotic|photograph)\b', re.I)


def suspeito(i):
    """Texto do registro com algo proibido (símbolo cristão, nudez, criança, foto)."""
    txt = ' '.join(str(i.get(k) or '') for k in ('titulo', 'nome', 'desc', 'tags'))
    m = PROIBIDO.search(txt)
    return m.group(0) if m else ''
