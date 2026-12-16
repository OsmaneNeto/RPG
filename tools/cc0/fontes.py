# -*- coding: utf-8 -*-
"""Adaptadores das fontes livres. Cada busca devolve candidatas normalizadas:
{ chave, fonte, acervo, titulo, autor, ano, pagina, thumb, img, w, h, licenca, prova }
So entram itens com licenca CC0 / PDM / PD conferida no registro do proprio item."""
import html
import json
import os
import re
import sys
import urllib.parse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_cc0 as L

COMMONS = 'https://commons.wikimedia.org/w/api.php'
AIC_H = {'AIC-User-Agent': 'VaelmorGameAssets/1.0'}


def _limpa(s):
    s = re.sub(r'<[^>]+>', ' ', s or '')
    s = html.unescape(s)
    return re.sub(r'\s+', ' ', s).strip()


# ------------------------------------------------------------------ Commons
LIC_PD = re.compile(r'^(public domain|pd\b|pd-|cc0|cc-zero|public domain mark|no restrictions)', re.I)
LIC_RUIM = re.compile(r'(cc[- ]by|by-sa|gfdl|fal\b|copyrighted|fair use|attribution|non-?commercial|\bnc\b|nd\b)', re.I)


def commons_lic(em):
    """Classifica a licenca a partir do extmetadata da pagina do arquivo."""
    short = (em.get('LicenseShortName') or {}).get('value', '')
    lic = (em.get('License') or {}).get('value', '')
    terms = (em.get('UsageTerms') or {}).get('value', '')
    copyr = (em.get('Copyrighted') or {}).get('value', '')
    s = ' '.join([short, lic, terms])
    if LIC_RUIM.search(short) or LIC_RUIM.search(lic):
        return None, s
    if re.search(r'cc0|cc-zero', s, re.I):
        return 'CC0', s
    if re.search(r'public domain mark|pdm', s, re.I):
        return 'PDM', s
    if re.search(r'^pd|public domain', short, re.I) or lic.lower().startswith('pd'):
        return 'PD', s
    if copyr.lower() == 'false' and re.search(r'public domain', terms, re.I):
        return 'PD', s
    return None, s


def commons_busca(q, n=12):
    p = {'action': 'query', 'list': 'search', 'srnamespace': 6, 'srsearch': q + ' filetype:bitmap', 'srlimit': n, 'format': 'json'}
    r = L.jget(COMMONS + '?' + urllib.parse.urlencode(p))
    return [x['title'] for x in r.get('query', {}).get('search', [])]


def commons_info(titulos, larg_thumb=330):
    out = []
    for i in range(0, len(titulos), 20):
        lote = titulos[i:i + 20]
        p = {'action': 'query', 'prop': 'imageinfo', 'titles': '|'.join(lote), 'iiprop': 'url|size|mime|extmetadata',
             'iiurlwidth': larg_thumb, 'iiextmetadatafilter': 'LicenseShortName|License|UsageTerms|Copyrighted|Artist|DateTimeOriginal|ObjectName|ImageDescription|Credit|AttributionRequired',
             'format': 'json'}
        r = L.jget(COMMONS + '?' + urllib.parse.urlencode(p))
        for pg in (r.get('query', {}).get('pages', {}) or {}).values():
            ii = (pg.get('imageinfo') or [None])[0]
            if not ii:
                continue
            mime = ii.get('mime', '')
            if mime not in ('image/jpeg', 'image/png', 'image/tiff', 'image/webp', 'image/gif'):
                continue
            em = ii.get('extmetadata', {})
            lic, s = commons_lic(em)
            w, h = ii.get('width', 0), ii.get('height', 0)
            titulo = _limpa((em.get('ObjectName') or {}).get('value', '')) or pg['title'][5:].rsplit('.', 1)[0]
            out.append({
                'chave': 'commons:' + str(pg.get('pageid')), 'fonte': 'commons', 'acervo': 'Wikimedia Commons',
                'titulo': titulo[:200], 'arquivo_commons': pg['title'],
                'autor': _limpa((em.get('Artist') or {}).get('value', ''))[:120],
                'ano': _limpa((em.get('DateTimeOriginal') or {}).get('value', ''))[:60],
                'pagina': ii.get('descriptionurl'), 'thumb': ii.get('thumburl'), 'img': ii.get('url'),
                'w': w, 'h': h, 'licenca': lic,
                'prova': 'Commons (pagina do arquivo): LicenseShortName="%s"; License="%s"; UsageTerms="%s"; Copyrighted="%s"' % (
                    _limpa((em.get('LicenseShortName') or {}).get('value', '')), _limpa((em.get('License') or {}).get('value', '')),
                    _limpa((em.get('UsageTerms') or {}).get('value', ''))[:120], _limpa((em.get('Copyrighted') or {}).get('value', ''))),
                'desc': _limpa((em.get('ImageDescription') or {}).get('value', ''))[:300],
            })
    return out


def commons_thumb_url(c, larg):
    """URL de miniatura numa largura da escada padrao do Commons (larguras fora dela dao erro 400)."""
    t = (c.get('thumb') or '').split('?')[0]
    img = (c.get('img') or '').split('?')[0]
    if not t or '/thumb/' not in t:
        return img
    escada = [250, 330, 500, 960, 1280, 1920]
    larg = max([x for x in escada if x <= larg] or [330])
    if c.get('w'):
        larg = min(larg, max([x for x in escada if x < c['w']] or [250]))
    return re.sub(r'(?<=[/-])(\d+)px-', '%dpx-' % larg, t)


def commons(q, n=12):
    tit = commons_busca(q, n)
    return commons_info(tit) if tit else []


def commons_arquivos(titulos):
    return commons_info(titulos)


def commons_pref(q, n=12):
    """Arquivos do Commons cujo NOME comeca com q (list=allimages; nao usa o motor de busca).
    q = 'Prefixo|palavra1 palavra2' : filtra pelos nomes que tenham alguma das palavras."""
    pre, _, filtro = q.partition('|')
    palavras = [w.lower() for w in filtro.split()]
    p = {'action': 'query', 'list': 'allimages', 'aiprefix': pre, 'ailimit': 200, 'format': 'json'}
    r = L.jget(COMMONS + '?' + urllib.parse.urlencode(p))
    tit = ['File:' + x['name'].replace('_', ' ') for x in r.get('query', {}).get('allimages', [])]
    if palavras:
        tit = [t for t in tit if any(w in t.lower() for w in palavras)]
    return commons_info(tit[:n]) if tit else []


def commons_cat(q, n=12):
    """Arquivos de uma categoria do Commons (nao usa o motor de busca, que vive ocupado).
    q = 'Categoria|palavra1 palavra2' : filtra os nomes de arquivo que tenham alguma das palavras."""
    cat, _, filtro = q.partition('|')
    palavras = [w.lower() for w in filtro.split()]
    p = {'action': 'query', 'list': 'categorymembers', 'cmtitle': 'Category:' + cat, 'cmtype': 'file', 'cmlimit': 500, 'format': 'json'}
    r = L.jget(COMMONS + '?' + urllib.parse.urlencode(p))
    tit = [x['title'] for x in r.get('query', {}).get('categorymembers', [])]
    if palavras:
        tit = [t for t in tit if any(w in t.lower() for w in palavras)]
    return commons_info(tit[:n]) if tit else []


# ------------------------------------------------------------------ Met
MET = 'https://collectionapi.metmuseum.org/public/collection'


def met(q, n=12, **extra):
    p = {'q': q, 'hasImages': 'true', 'limit': max(n * 3, 30)}
    p.update(extra)
    try:
        r = L.jget(MET + '/v1.1/search?' + urllib.parse.urlencode(p))
    except Exception:
        return []
    ids = (r.get('objectIDs') or [])[:n * 2]
    out = []
    for oid in ids:
        try:
            o = L.jget('%s/v1/objects/%s' % (MET, oid))
        except Exception:
            continue
        if not o.get('isPublicDomain') or not o.get('primaryImageSmall'):
            continue
        out.append({
            'chave': 'met:%s' % oid, 'fonte': 'met', 'acervo': 'The Metropolitan Museum of Art (Open Access)',
            'titulo': o.get('title', '')[:200], 'autor': o.get('artistDisplayName') or o.get('culture') or 'Autor desconhecido',
            'ano': o.get('objectDate', ''), 'pagina': o.get('objectURL') or 'https://www.metmuseum.org/art/collection/search/%s' % oid,
            'thumb': o.get('primaryImageSmall'), 'img': o.get('primaryImage'), 'w': 0, 'h': 0, 'licenca': 'CC0',
            'prova': 'Met Open Access, registro do objeto %s: "isPublicDomain": true (imagens de dominio publico do Met sao dedicadas em CC0)' % oid,
            'desc': ' / '.join(x for x in [o.get('medium'), o.get('department'), o.get('objectName')] if x)[:300],
        })
        if len(out) >= n:
            break
    return out


# ------------------------------------------------------------------ Art Institute of Chicago
AIC = 'https://api.artic.edu/api/v1/artworks/search'


def aic(q, n=12):
    p = {'q': q, 'fields': 'id,title,artist_display,date_display,image_id,is_public_domain,medium_display,thumbnail', 'limit': max(n * 2, 20)}
    try:
        r = L.jget(AIC + '?' + urllib.parse.urlencode(p), headers=AIC_H)
    except Exception:
        return []
    out = []
    for o in r.get('data', []):
        if not o.get('is_public_domain') or not o.get('image_id'):
            continue
        th = o.get('thumbnail') or {}
        out.append({
            'chave': 'aic:%s' % o['id'], 'fonte': 'aic', 'acervo': 'Art Institute of Chicago',
            'titulo': (o.get('title') or '')[:200], 'autor': (o.get('artist_display') or '').split('\n')[0][:120],
            'ano': o.get('date_display') or '', 'pagina': 'https://www.artic.edu/artworks/%s' % o['id'],
            'thumb': 'https://www.artic.edu/iiif/2/%s/full/400,/0/default.jpg' % o['image_id'],
            'img': 'https://www.artic.edu/iiif/2/%s/full/1686,/0/default.jpg' % o['image_id'],
            'w': th.get('width', 0), 'h': th.get('height', 0), 'licenca': 'CC0',
            'prova': 'Art Institute of Chicago API, obra %s: "is_public_domain": true (imagens de obras em dominio publico sob CC0; a pagina mostra "CC0 Public Domain Designation")' % o['id'],
            'desc': (o.get('medium_display') or '')[:200],
        })
        if len(out) >= n:
            break
    return out


# ------------------------------------------------------------------ Cleveland
CMA = 'https://openaccess-api.clevelandart.org/api/artworks/'


def cma(q, n=12):
    p = {'q': q, 'cc0': 1, 'has_image': 1, 'limit': n}
    try:
        r = L.jget(CMA + '?' + urllib.parse.urlencode(p))
    except Exception:
        return []
    out = []
    for o in r.get('data', []):
        if (o.get('share_license_status') or '').upper() != 'CC0':
            continue
        im = o.get('images') or {}
        web = im.get('web') or {}
        prt = im.get('print') or {}
        if not web.get('url'):
            continue
        cri = o.get('creators') or []
        out.append({
            'chave': 'cma:%s' % o['id'], 'fonte': 'cma', 'acervo': 'Cleveland Museum of Art (Open Access)',
            'titulo': (o.get('title') or '')[:200], 'autor': (cri[0].get('description') if cri else (o.get('culture') or [''])[0] if o.get('culture') else '')[:120],
            'ano': o.get('creation_date') or '', 'pagina': o.get('url') or '',
            'thumb': web.get('url'), 'img': prt.get('url') or web.get('url'),
            'w': int(prt.get('width') or web.get('width') or 0), 'h': int(prt.get('height') or web.get('height') or 0), 'licenca': 'CC0',
            'prova': 'Cleveland Museum of Art Open Access, obra %s: "share_license_status": "CC0"' % o.get('accession_number', o['id']),
            'desc': (o.get('technique') or '')[:200],
        })
    return out


# ------------------------------------------------------------------ Openverse (so descoberta; licenca reconferida na origem)
OV = 'https://api.openverse.org/v1/images/'


def openverse(q, n=12):
    p = {'q': q, 'license': 'cc0,pdm', 'page_size': n, 'mature': 'false'}
    try:
        r = L.jget(OV + '?' + urllib.parse.urlencode(p))
    except Exception:
        return []
    out = []
    for o in r.get('results', []):
        out.append({
            'chave': 'ov:%s' % o['id'], 'fonte': 'openverse:' + (o.get('source') or ''), 'acervo': o.get('source') or '',
            'titulo': (o.get('title') or '')[:200], 'autor': (o.get('creator') or '')[:120], 'ano': '',
            'pagina': o.get('foreign_landing_url') or '', 'thumb': o.get('thumbnail') or o.get('url'), 'img': o.get('url'),
            'w': o.get('width') or 0, 'h': o.get('height') or 0, 'licenca': None,
            'lic_openverse': o.get('license'), 'prova': 'Openverse: license=%s (a conferir na origem)' % o.get('license'),
            'desc': '',
        })
    return out


FONTES = {'commons': commons, 'commons_cat': commons_cat, 'commons_pref': commons_pref, 'met': met, 'met9': lambda q, n=12: met(q, n, departmentId=9), 'aic': aic, 'cma': cma, 'openverse': openverse}
