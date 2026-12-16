# -*- coding: utf-8 -*-
"""Crônicas de Vaelmor - acervo de imagens reais (domínio público / CC0).

Biblioteca comum dos scripts de tools/acervo/: acesso às APIs abertas (Wikimedia Commons,
Met Museum Open Access, Cleveland Museum of Art), cache de metadados e download.

Tudo o que vem da rede é tratado como dado não confiável: vai para a pasta DL (fora do
projeto) e só é lido como imagem pela PIL. Rodar sempre com `py -3 -I`.
"""
import hashlib
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, '..', '..'))
DL = os.path.abspath(os.path.join(RAIZ, '..', 'vaelmor_dl'))
RAW = os.path.join(DL, 'raw')
META = os.path.join(DL, 'meta')
for p in (DL, RAW, META):
    os.makedirs(p, exist_ok=True)

UA = 'VaelmorAcervo/1.0 (jogo offline sem fins comerciais)'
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
        minimo = 1.0 if "wikimedia.org/w" in url else 0.35
    url = url.replace(' ', '%20')
    erro = None
    for i in range(tentativas):
        _espera(minimo)
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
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
                time.sleep(20 * (i + 1))
                continue
            if cod in (404, 410, 400, 403):
                break
            if cod == 429:
                try:
                    ra = int(e.headers.get('retry-after') or 2)
                except Exception:
                    ra = 2
                if ra > 30 and "upload.wikimedia" in url:  # arquivo com miniatura estrangulada: quem chamou tenta outro tamanho
                    raise Limitado(url)
                time.sleep(min(150, max(2, ra) * (1 + 0.5 * i)))
                continue
            time.sleep(2 + 3 * i)
    raise RuntimeError('falhou %s: %s' % (url, erro))


def gjson(url, **kw):
    return json.loads(get(url, **kw))


def cache_json(nome, fn):
    """Cache em disco (DL/meta) para não repetir consultas."""
    h = re.sub(r'[^A-Za-z0-9_.-]+', '_', nome)[:80] + '_' + hashlib.md5(nome.encode('utf-8')).hexdigest()[:8]
    arq = os.path.join(META, h + '.json')
    if os.path.exists(arq):
        with open(arq, encoding='utf-8') as f:
            return json.load(f)
    v = fn()
    with open(arq, 'w', encoding='utf-8') as f:
        json.dump(v, f, ensure_ascii=False)
    return v


# ---------------------------------------------------------------- Commons
def c_api(**params):
    params.setdefault('format', 'json')
    params.setdefault('formatversion', '2')
    return gjson(COMMONS + '?' + urllib.parse.urlencode(params))


def c_categoria(cat, tipo='file', limite=500):
    """Arquivos (ou subcategorias) de uma categoria do Commons."""
    cat = cat if cat.startswith('Category:') else 'Category:' + cat

    def f():
        out, cont = [], {}
        while True:
            r = c_api(action='query', list='categorymembers', cmtitle=cat, cmtype=tipo, cmlimit=500, **cont)
            out += [m['title'] for m in r.get('query', {}).get('categorymembers', [])]
            if 'continue' not in r or len(out) >= limite:
                break
            cont = {'cmcontinue': r['continue']['cmcontinue']}
        return out[:limite]
    return cache_json('cat_%s_%s' % (tipo, cat), f)


def c_busca(q, limite=50):
    """Busca de arquivos no Commons (REST; a busca da action API anda ocupada)."""
    def f():
        out = []
        url = 'https://commons.wikimedia.org/w/rest.php/v1/search/page?' + urllib.parse.urlencode({'q': q, 'limit': min(100, limite)})
        r = gjson(url)
        for p in r.get('pages', []):
            if p['title'].startswith('File:'):
                out.append(p['title'])
        return out
    return cache_json('busca_' + q, f)


def _limpa_html(s):
    s = re.sub(r'<[^>]+>', ' ', s or '')
    s = s.replace('&nbsp;', ' ').replace('&amp;', '&').replace('&#039;', "'").replace('&quot;', '"')
    return re.sub(r'\s+', ' ', s).strip()


def c_info(titulos, largura=960):
    """Metadados (url, miniatura, licença, autor, data) de arquivos do Commons, em lotes de 40."""
    out = {}
    falta = []
    for t in titulos:
        k = 'info%d_%s' % (largura, t)
        h = re.sub(r'[^A-Za-z0-9_.-]+', '_', k)[:80] + '_' + hashlib.md5(k.encode('utf-8')).hexdigest()[:8]
        arq = os.path.join(META, h + '.json')
        if os.path.exists(arq):
            with open(arq, encoding='utf-8') as f:
                out[t] = json.load(f)
        else:
            falta.append((t, arq))
    for i in range(0, len(falta), 40):
        lote = falta[i:i + 40]
        r = c_api(action='query', titles='|'.join(t for t, _ in lote), prop='imageinfo',
                  iiprop='url|extmetadata|size|mime', iiurlwidth=largura)
        norm = {n['from']: n['to'] for n in r.get('query', {}).get('normalized', [])}
        pags = {p['title']: p for p in r.get('query', {}).get('pages', [])}
        for t, arq in lote:
            p = pags.get(norm.get(t, t))
            if not p or 'imageinfo' not in p:
                v = None
            else:
                ii = p['imageinfo'][0]
                em = ii.get('extmetadata', {})
                g = lambda k: _limpa_html(em.get(k, {}).get('value', ''))
                v = {
                    'titulo': p['title'], 'url': ii.get('url'), 'thumb': ii.get('thumburl'),
                    'w': ii.get('width'), 'h': ii.get('height'), 'mime': ii.get('mime'), 'bytes': ii.get('size'),
                    'pagina': ii.get('descriptionurl'),
                    'licenca': g('LicenseShortName'), 'licenca_url': g('LicenseUrl'),
                    'autor': g('Artist'), 'data': g('DateTimeOriginal'), 'nome': g('ObjectName'),
                    'desc': g('ImageDescription')[:400], 'credito': g('Credit')[:200],
                    'restricoes': g('Restrictions'), 'copyrighted': g('Copyrighted'),
                }
            with open(arq, 'w', encoding='utf-8') as f:
                json.dump(v, f, ensure_ascii=False)
            out[t] = v
    return out


LIC_OK = re.compile(r'^(public domain|pd\b|pd-|cc0|cc-zero|no restrictions|pdm)', re.I)
LIC_BY = re.compile(r'^cc[- ]by(-sa)?[- ]?\d', re.I)


def lic_ok(lic):
    lic = (lic or '').strip()
    return bool(LIC_OK.match(lic))


# ---------------------------------------------------------------- Met Museum
MET = 'https://collectionapi.metmuseum.org/public/collection'


def met_busca(q, limite=80, **extra):
    def f():
        params = {'q': q, 'hasImages': 'true', 'limit': limite, 'offset': 0}
        params.update(extra)
        r = gjson(MET + '/v1.1/search?' + urllib.parse.urlencode(params), minimo=0.4)
        return r.get('objectIDs') or []
    return cache_json('met_%s_%s_%s' % (q, limite, json.dumps(extra, sort_keys=True)), f)


def met_obj(oid):
    return cache_json('metobj_%s' % oid, lambda: gjson('%s/v1/objects/%s' % (MET, oid), minimo=0.4))


def met_info(oid):
    try:
        o = met_obj(oid)
    except RuntimeError:
        return None
    if not o or not o.get('isPublicDomain') or not o.get('primaryImageSmall'):
        return None
    ano = o.get('objectDate') or ''
    return {
        'titulo': o.get('title', ''), 'url': o.get('primaryImage'), 'thumb': o.get('primaryImageSmall'),
        'pagina': o.get('objectURL'), 'licenca': 'CC0 (Met Open Access)',
        'autor': o.get('artistDisplayName') or o.get('culture') or 'Autor desconhecido',
        'data': ano, 'nome': o.get('objectName', ''), 'desc': ' / '.join(x for x in [o.get('culture'), o.get('period'), o.get('medium'), o.get('department')] if x)[:300],
        'acervo': 'The Metropolitan Museum of Art',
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
                'id': d['id'], 'titulo': d.get('title', ''), 'url': ((d.get('images') or {}).get('print') or im).get('url'),
                'thumb': im.get('url'), 'pagina': d.get('url'), 'licenca': 'CC0 (Cleveland Museum of Art Open Access)',
                'autor': (cri[0].get('description') if cri else d.get('culture', [''])[0] if d.get('culture') else '') or 'Autor desconhecido',
                'data': d.get('creation_date', ''), 'nome': d.get('type', ''), 'desc': (d.get('tombstone') or '')[:300],
                'acervo': 'Cleveland Museum of Art',
            })
        return out
    return cache_json('cma_%s_%s_%s' % (q, limite, json.dumps(extra, sort_keys=True)), f)


# ---------------------------------------------------------------- download
def chave_de(ref):
    return hashlib.md5(ref.encode('utf-8')).hexdigest()[:14]


def midia_ok(b):
    """Confere os bytes do cabeçalho: JPEG, PNG, GIF ou WebP (nada de html, zip, executável...)."""
    return (b[:3] == b'\xff\xd8\xff' or b[:4] == b'\x89PNG' or b[:3] == b'GIF'
            or (b[:4] == b'RIFF' and b[8:12] == b'WEBP'))


def baixar(url, destino_dir, nome=None, minimo=0.6):
    os.makedirs(destino_dir, exist_ok=True)
    nome = nome or chave_de(url)
    ext = '.png' if url.lower().split('?')[0].endswith('.png') else '.jpg'
    arq = os.path.join(destino_dir, nome + ext)
    if os.path.exists(arq) and os.path.getsize(arq) > 500:
        return arq
    dados = get(url, binario=True, minimo=minimo, timeout=90)
    if not midia_ok(dados):  # só grava imagem de verdade (cabeçalho conferido)
        raise RuntimeError('conteúdo não é imagem (cabeçalho %r): %s' % (dados[:8], url))
    tmp = arq + '.part'
    with open(tmp, 'wb') as f:
        f.write(dados)
    os.replace(tmp, arq)
    return arq


def thumb_largura(info, largura):
    """URL de miniatura do Commons numa largura (degraus padrão do Commons)."""
    t = info.get('thumb') or ''
    if '/thumb/' not in t:
        return info.get('url')
    if info.get('w') and info['w'] <= largura:
        return info.get('url')
    return re.sub(r'/(\d+)px-', '/%dpx-' % largura, t)


PASSOS_C = [250, 330, 500, 960, 1280, 1920, 3840]


def baixar_commons(info, largura, destino_dir, nome, original=True, pausas=4):
    """Baixa a miniatura do Commons no degrau padrao >= largura (o Commons recusa tamanhos fora
    dos degraus). Em 429 longo, pausa e tenta de novo."""
    w0 = info.get('w') or 99999
    passo = next((p for p in PASSOS_C if p >= largura), 3840)
    if passo >= w0 or '/thumb/' not in (info.get('thumb') or ''):
        b = info.get('bytes') or 0
        if not original and b > 4e6:
            raise RuntimeError('so o original, grande: %s' % info.get('titulo'))
        if b > 60e6 or (info.get('mime') or '').endswith('tiff'):
            raise RuntimeError('original grande ou TIFF: %s' % info.get('titulo'))
        url = info.get('url')
    else:
        url = thumb_largura(info, passo)
    for k in range(pausas + 1):
        try:
            return baixar(url, destino_dir, nome, minimo=2.5)
        except Limitado:
            if k == pausas:
                raise RuntimeError('429 persistente: %s' % info.get('titulo'))
            print('  429 longo no Commons: pausa de 120 s', flush=True)
            time.sleep(120)
