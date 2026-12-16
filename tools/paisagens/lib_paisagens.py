# -*- coding: utf-8 -*-
"""Crônicas de Vaelmor - acervo de PAISAGENS REAIS (pinturas e gravuras em domínio público).

Biblioteca comum dos scripts de tools/paisagens/: consulta ao Wikimedia Commons (busca,
categorias, metadados e predefinições de licença), download das miniaturas e o tratamento
da imagem (recorte, redução, JPEG).

Tudo o que vem da rede é dado não confiável: vai para a pasta DL, fora do projeto, e só é
lido como imagem pela PIL ou como JSON. Nada baixado é executado. Rodar com `py -3 -I`.
"""
import hashlib
import io
import json
import os
import re
import ssl
import time
import urllib.parse
import urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, '..', '..'))
DL = os.path.abspath(os.path.join(RAIZ, '..', 'vaelmor_dl_paisagens'))
RAW = os.path.join(DL, 'raw')
META = os.path.join(DL, 'meta')
MINI = os.path.join(DL, 'mini')
FOLHAS = os.path.join(DL, 'folhas')
LOTES = os.path.join(DL, 'lotes')
for _p in (DL, RAW, META, MINI, FOLHAS, LOTES):
    os.makedirs(_p, exist_ok=True)

DESTINO = os.path.join(RAIZ, 'assets', 'paisagens')
os.makedirs(DESTINO, exist_ok=True)

UA = 'VaelmorGameAssets/1.0'
COMMONS = 'https://commons.wikimedia.org/w/api.php'
CTX = ssl.create_default_context()  # verificação ligada; o Windows entrega os certificados do sistema
_ultimo = {'api': 0.0, 'up': 0.0}


def _espera(tipo, minimo):
    d = time.time() - _ultimo[tipo]
    if d < minimo:
        time.sleep(minimo - d)
    _ultimo[tipo] = time.time()


class Limitado(Exception):
    pass


def get(url, binario=False, tentativas=6, timeout=60):
    tipo = 'up' if ('upload.wikimedia.org' in url or 'thumb.wikimedia.org' in url) else 'api'
    minimo = 2.5 if tipo == 'up' else 0.6
    erro = None
    for i in range(tentativas):
        _espera(tipo, minimo)
        try:
            cab = {'User-Agent': UA}
            if 'artic.edu' in url:
                cab['AIC-User-Agent'] = UA
            req = urllib.request.Request(url, headers=cab)
            with urllib.request.urlopen(req, timeout=timeout, context=CTX) as r:
                dados = r.read()
            if binario:
                return dados
            txt = dados.decode('utf-8', 'replace')
            if 'cirrussearch-too-busy' in txt or '"code":"maxlag"' in txt or '"code":"ratelimited"' in txt:
                erro = 'ocupado'
                time.sleep(4 + 5 * i)
                continue
            return txt
        except Exception as e:  # rede instável: tenta de novo com espera crescente
            erro = e
            cod = getattr(e, 'code', None)
            if cod in (400, 403, 404, 410):
                break
            if cod == 429:
                try:
                    ra = int(e.headers.get('retry-after') or 5)
                except Exception:
                    ra = 5
                if ra > 60 and tipo == 'up':
                    raise Limitado(url)
                time.sleep(min(120, max(5, ra + 1) * (1 + 0.5 * i)))
                continue
            time.sleep(3 + 4 * i)
    raise RuntimeError('falhou %s: %s' % (url, erro))


def gjson(url):
    return json.loads(get(url))


def _arq_cache(nome):
    h = re.sub(r'[^A-Za-z0-9_.-]+', '_', nome)[:70] + '_' + hashlib.md5(nome.encode('utf-8')).hexdigest()[:10]
    return os.path.join(META, h + '.json')


def cache_json(nome, fn):
    arq = _arq_cache(nome)
    if os.path.exists(arq):
        with open(arq, encoding='utf-8') as f:
            return json.load(f)
    v = fn()
    with open(arq, 'w', encoding='utf-8') as f:
        json.dump(v, f, ensure_ascii=False)
    return v


def api(**params):
    params.setdefault('format', 'json')
    params.setdefault('formatversion', '2')
    return gjson(COMMONS + '?' + urllib.parse.urlencode(params))


# ---------------------------------------------------------------- busca
def busca(q, limite=40):
    """Arquivos do Commons para uma busca (namespace File)."""
    def f():
        try:
            r = api(action='query', list='search', srsearch=q, srnamespace=6, srlimit=min(limite, 100))
            return [p['title'] for p in r.get('query', {}).get('search', [])]
        except RuntimeError:
            url = 'https://commons.wikimedia.org/w/rest.php/v1/search/page?' + urllib.parse.urlencode({'q': q, 'limit': min(100, limite)})
            r = gjson(url)
            return [p['title'] for p in r.get('pages', []) if p['title'].startswith('File:')]
    return cache_json('busca_%d_%s' % (limite, q), f)


def categoria(cat, limite=300):
    cat = cat if cat.startswith('Category:') else 'Category:' + cat

    def f():
        out, cont = [], {}
        while True:
            r = api(action='query', list='categorymembers', cmtitle=cat, cmtype='file', cmlimit=500, **cont)
            out += [m['title'] for m in r.get('query', {}).get('categorymembers', [])]
            if 'continue' not in r or len(out) >= limite:
                break
            cont = {'cmcontinue': r['continue']['cmcontinue']}
        return out[:limite]
    return cache_json('cat_%s' % cat, f)


# ---------------------------------------------------------------- licença
# predefinições que garantem domínio público da obra E da reprodução (ou CC0)
#  (a API aceita no máximo 50 nomes em tltemplates: BONS + RUINS ficam abaixo disso)
BONS = ['PD-Art', 'PD-art', 'PD-Art-two', 'PD-Art-YorkProject', 'PD-old', 'PD-old-100', 'PD-old-90', 'PD-old-80',
        'PD-old-70', 'PD-old-100-expired', 'PD-old-70-expired', 'PD-old-auto', 'PD-old-auto-expired',
        'PD-US-expired', 'PD-1923', 'PD-US', 'PD-scan', 'PD-Scan', 'PD-anon-expired', 'PD-Japan', 'PD-China',
        'PD-old-assumed', 'CC-zero', 'Cc-zero', 'Public domain']
# predefinições que indicam direito novo sobre a reprodução (foto de moldura, obra 3D) ou licença com condição
RUINS = ['Art Photo', 'Cc-by-sa-4.0', 'Cc-by-sa-3.0', 'Cc-by-sa-2.5', 'Cc-by-sa-2.0', 'Cc-by-4.0', 'Cc-by-3.0',
         'Cc-by-2.5', 'Cc-by-2.0', 'Cc-by-sa-3.0-migrated', 'GFDL', 'Self', 'Copyvio', 'Delete', 'Speedydelete',
         'No license', 'FAL']


def _limpa_html(s):
    s = re.sub(r'<[^>]+>', ' ', s or '')
    s = s.replace('&nbsp;', ' ').replace('&amp;', '&').replace('&#039;', "'").replace('&quot;', '"')
    return re.sub(r'\s+', ' ', s).strip()


def info(titulos, largura=1920):
    """Metadados de arquivos do Commons: URLs, tamanho, licença (extmetadata) e as predefinições
    de licença presentes NA PÁGINA do arquivo (prop=templates)."""
    out, falta = {}, []
    for t in titulos:
        arq = _arq_cache('info%d_%s' % (largura, t))
        if os.path.exists(arq):
            with open(arq, encoding='utf-8') as f:
                out[t] = json.load(f)
        else:
            falta.append((t, arq))
    tl = '|'.join('Template:' + x for x in BONS + RUINS)
    for i in range(0, len(falta), 20):
        lote = falta[i:i + 20]
        r = api(action='query', titles='|'.join(t for t, _ in lote), prop='imageinfo|templates',
                iiprop='url|extmetadata|size|mime', iiurlwidth=largura, tltemplates=tl, tllimit='max')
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
                tpl = sorted({x['title'].split(':', 1)[1] for x in p.get('templates', [])})
                v = {
                    'titulo': p['title'], 'url': ii.get('url'), 'thumb': ii.get('thumburl'),
                    'w': ii.get('width'), 'h': ii.get('height'), 'mime': ii.get('mime'), 'bytes': ii.get('size'),
                    'pagina': ii.get('descriptionurl'),
                    'licenca': g('LicenseShortName'), 'licenca_url': g('LicenseUrl'), 'uso': g('UsageTerms'),
                    'autor': g('Artist')[:200], 'data': g('DateTimeOriginal')[:120], 'nome': g('ObjectName')[:200],
                    'desc': g('ImageDescription')[:500], 'credito': g('Credit')[:300],
                    'copyrighted': g('Copyrighted'), 'restricoes': g('Restrictions'),
                    'categorias': g('Categories')[:600],
                    'predef': tpl,
                }
            with open(arq, 'w', encoding='utf-8') as f:
                json.dump(v, f, ensure_ascii=False)
            out[t] = v
    return out


def _meta_de_pagina(p):
    ii = p['imageinfo'][0]
    em = ii.get('extmetadata', {})
    g = lambda k: _limpa_html(em.get(k, {}).get('value', ''))
    tpl = sorted({x['title'].split(':', 1)[1] for x in p.get('templates', [])})
    return {
        'titulo': p['title'], 'url': ii.get('url'), 'thumb': ii.get('thumburl'),
        'w': ii.get('width'), 'h': ii.get('height'), 'mime': ii.get('mime'), 'bytes': ii.get('size'),
        'pagina': ii.get('descriptionurl'),
        'licenca': g('LicenseShortName'), 'licenca_url': g('LicenseUrl'), 'uso': g('UsageTerms'),
        'autor': g('Artist')[:200], 'data': g('DateTimeOriginal')[:120], 'nome': g('ObjectName')[:200],
        'desc': g('ImageDescription')[:500], 'credito': g('Credit')[:300],
        'copyrighted': g('Copyrighted'), 'restricoes': g('Restrictions'),
        'categorias': g('Categories')[:600],
        'predef': tpl,
    }


def busca_com_info(q, limite=20, largura=1920):
    """Busca e metadados numa chamada só (generator=search): poupa a API, que estrangula quem chama muito.
    Grava no mesmo cache de info() e devolve os títulos na ordem da busca."""
    def f():
        tl = '|'.join('Template:' + x for x in BONS + RUINS)
        r = api(action='query', generator='search', gsrsearch=q, gsrnamespace=6, gsrlimit=min(limite, 50),
                prop='imageinfo|templates', iiprop='url|extmetadata|size|mime', iiurlwidth=largura,
                tltemplates=tl, tllimit='max')
        pags = r.get('query', {}).get('pages', [])
        pags.sort(key=lambda p: p.get('index', 0))
        out = []
        for p in pags:
            if 'imageinfo' not in p:
                continue
            arq = _arq_cache('info%d_%s' % (largura, p['title']))
            if not os.path.exists(arq):
                with open(arq, 'w', encoding='utf-8') as fh:
                    json.dump(_meta_de_pagina(p), fh, ensure_ascii=False)
            out.append(p['title'])
        return out
    return cache_json('buscainfo_%d_%s' % (limite, q), f)


def licenca(v):
    """(ok, rotulo): domínio público ou CC0, conferido pelas predefinições da página do arquivo."""
    if not v:
        return False, 'sem metadados'
    if v.get('acervo') == 'Art Institute of Chicago':
        return (True, 'CC0') if v.get('licenca') == 'CC0' else (False, 'Art Institute sem domínio público')
    if v.get('acervo') == 'Cleveland Museum of Art':
        # licença declarada pelo próprio museu no registro da obra (share_license_status)
        return (True, 'CC0') if v.get('licenca') == 'CC0' else (False, 'Cleveland sem CC0: %s' % v.get('licenca'))
    pre = set(v.get('predef') or [])
    ruins = sorted(pre & set(RUINS))
    bons = sorted(pre & set(BONS))
    curta = (v.get('licenca') or '').strip()
    if ruins:
        return False, 'direito novo ou condição: ' + ','.join(ruins)
    if not bons:
        return False, 'sem predefinição PD/CC0 (%s)' % curta
    if not re.match(r'^(public domain|pd\b|pd-|cc0|cc-zero|no restrictions|pdm)', curta, re.I):
        return False, 'licença curta não PD: %s' % curta
    cc0 = [b for b in bons if b.lower() in ('cc-zero', 'cc0')]
    if cc0:
        return True, 'CC0'
    pref = [b for b in bons if b.startswith('PD-Art')] + [b for b in bons if b.startswith('PD-old')] + [b for b in bons if not b.startswith('PD-Art') and not b.startswith('PD-old')]
    return True, 'Domínio público (' + '|'.join(pref[:3]) + ')'


# ---------------------------------------------------------------- Cleveland Museum of Art (Open Access, CC0)
CMA = 'https://openaccess-api.clevelandart.org/api/artworks/'


def _cma_meta(a):
    im = a.get('images') or {}
    pr = im.get('print') or {}
    web = im.get('web') or {}
    cri = a.get('creators') or []
    return {
        'titulo': 'cma:%s' % a['id'], 'obra_original': a.get('title', ''), 'url': pr.get('url'), 'thumb': web.get('url'),
        'w': int(pr.get('width') or 0), 'h': int(pr.get('height') or 0), 'mime': 'image/jpeg', 'bytes': int(pr.get('filesize') or 0),
        'pagina': a.get('url') or '', 'licenca': a.get('share_license_status') or '', 'predef': [],
        'autor': (cri[0].get('description') if cri else (a.get('culture') or [''])[0] if a.get('culture') else '') or '',
        'data': a.get('creation_date') or '', 'desc': (a.get('tombstone') or '')[:400], 'tipo': a.get('type') or '',
        'acervo': 'Cleveland Museum of Art',
    }


def cma_busca(q, limite=20, **filtros):
    """Obras CC0 com imagem no Cleveland Museum of Art; grava os metadados no cache de cma_info."""
    def f():
        params = {'q': q, 'cc0': 1, 'has_image': 1, 'limit': limite}
        params.update(filtros)
        r = gjson(CMA + '?' + urllib.parse.urlencode(params))
        out = []
        for a in r.get('data', []):
            v = _cma_meta(a)
            if not v['url']:
                continue
            with open(_arq_cache('cma_%s' % a['id']), 'w', encoding='utf-8') as fh:
                json.dump(v, fh, ensure_ascii=False)
            out.append(v['titulo'])
        return out
    return cache_json('cmabusca_%d_%s_%s' % (limite, q, json.dumps(filtros, sort_keys=True)), f)


def cma_info(titulo):
    i = titulo.split(':', 1)[1]
    arq = _arq_cache('cma_%s' % i)
    if os.path.exists(arq):
        with open(arq, encoding='utf-8') as fh:
            return json.load(fh)
    a = gjson(CMA + i).get('data') or {}
    v = _cma_meta(a) if a else None
    with open(arq, 'w', encoding='utf-8') as fh:
        json.dump(v, fh, ensure_ascii=False)
    return v


# ---------------------------------------------------------------- Art Institute of Chicago (CC0 nas obras em domínio público)
AIC = 'https://api.artic.edu/api/v1/artworks'
AIC_CAMPOS = 'id,title,image_id,artist_display,artist_title,date_display,is_public_domain,thumbnail,artwork_type_title'


def _aic_meta(a):
    th = a.get('thumbnail') or {}
    img = a.get('image_id')
    base = 'https://www.artic.edu/iiif/2/%s/full/' % img
    return {
        'titulo': 'aic:%s' % a['id'], 'obra_original': a.get('title') or '', 'url': base + '1686,/0/default.jpg' if img else None,
        'thumb': base + '400,/0/default.jpg' if img else None, 'w': int(th.get('width') or 0), 'h': int(th.get('height') or 0),
        'mime': 'image/jpeg', 'pagina': 'https://www.artic.edu/artworks/%s' % a['id'],
        'licenca': 'CC0' if a.get('is_public_domain') else 'sem domínio público', 'predef': [],
        'autor': a.get('artist_title') or (a.get('artist_display') or '').split('\n')[0], 'data': a.get('date_display') or '',
        'tipo': a.get('artwork_type_title') or '', 'acervo': 'Art Institute of Chicago',
    }


def aic_busca(q, limite=20):
    def f():
        params = {'q': q, 'query[term][is_public_domain]': 'true', 'fields': AIC_CAMPOS, 'limit': limite}
        r = gjson(AIC + '/search?' + urllib.parse.urlencode(params))
        out = []
        for a in r.get('data', []):
            v = _aic_meta(a)
            if not v['url'] or not a.get('is_public_domain'):
                continue
            with open(_arq_cache('aic_%s' % a['id']), 'w', encoding='utf-8') as fh:
                json.dump(v, fh, ensure_ascii=False)
            out.append(v['titulo'])
        return out
    return cache_json('aicbusca_%d_%s' % (limite, q), f)


def aic_info(titulo):
    i = titulo.split(':', 1)[1]
    arq = _arq_cache('aic_%s' % i)
    if os.path.exists(arq):
        with open(arq, encoding='utf-8') as fh:
            return json.load(fh)
    a = gjson('%s/%s?fields=%s' % (AIC, i, AIC_CAMPOS)).get('data') or {}
    v = _aic_meta(a) if a else None
    with open(arq, 'w', encoding='utf-8') as fh:
        json.dump(v, fh, ensure_ascii=False)
    return v


def info_qualquer(titulos):
    """Metadados de títulos do Commons (File:...), do Cleveland (cma:<id>) e do Art Institute (aic:<id>)."""
    out = info([t for t in titulos if not t.startswith(('cma:', 'aic:'))])
    for t in titulos:
        if t.startswith('cma:'):
            out[t] = cma_info(t)
        elif t.startswith('aic:'):
            out[t] = aic_info(t)
    return out


# ---------------------------------------------------------------- download
PASSOS = [250, 330, 500, 960, 1280, 1920, 3840]


def passo_de(v, largura):
    """Degrau padrão de miniatura para a largura pedida, sempre menor que a largura do original
    (o Commons só serve miniaturas nos degraus, e o original vem estrangulado com 429)."""
    w0 = v.get('w') or 0
    passo = next((p for p in PASSOS if p >= largura), 3840)
    if w0 and passo >= w0:
        menores = [p for p in PASSOS if p < w0]
        passo = menores[-1] if menores else PASSOS[0]
    return passo


def url_largura(v, largura):
    """URL da miniatura num degrau padrão, montada a partir do caminho do original.
    No Cleveland: a imagem 'web' (~900 px) para folhas e a 'print' (~3400 px) para o acervo."""
    if v.get('acervo') in ('Cleveland Museum of Art', 'Art Institute of Chicago'):
        return v['thumb'] if largura <= 500 and v.get('thumb') else v['url']
    passo = passo_de(v, largura)
    url = (v.get('url') or '').split('?')[0]
    m = re.match(r'^https://upload\.wikimedia\.org/wikipedia/commons/([0-9a-f])/([0-9a-f]{2})/(.+)$', url)
    if not m:
        raise RuntimeError('URL do original fora do padrão: %s' % url)
    a, ab, nome = m.groups()
    base = 'https://upload.wikimedia.org/wikipedia/commons/thumb/%s/%s/%s/' % (a, ab, nome)
    ext = nome.lower().rsplit('.', 1)[-1]
    if ext in ('tif', 'tiff'):
        return base + 'lossy-page1-%dpx-%s.jpg' % (passo, nome)
    return base + '%dpx-%s' % (passo, nome)


def baixar(v, largura, pasta, pausas=3):
    url = url_largura(v, largura)
    nome = hashlib.md5((v['titulo'] + '|%d' % largura).encode('utf-8')).hexdigest()[:16]
    arq = os.path.join(pasta, nome + '.bin')
    if os.path.exists(arq) and os.path.getsize(arq) > 800:
        with open(arq, 'rb') as f:
            if e_imagem(f.read(16)):
                return arq
        os.remove(arq)
    for k in range(pausas + 1):
        try:
            dados = get(url, binario=True, timeout=120)
            break
        except Limitado:
            if k == pausas:
                raise RuntimeError('429 persistente: %s' % v['titulo'])
            print('  429 longo no Commons: pausa de 90 s', flush=True)
            time.sleep(90)
    if not e_imagem(dados):
        raise RuntimeError('o que veio não é imagem (cabeçalho %r): %s' % (dados[:12], v['titulo']))
    tmp = arq + '.part'
    with open(tmp, 'wb') as f:
        f.write(dados)
    os.replace(tmp, arq)
    return arq


def e_imagem(dados):
    """Só grava o que tem cabeçalho de imagem: JPEG (FF D8 FF), PNG (89 50 4E 47) ou WebP (RIFF....WEBP).
    Qualquer outra coisa (HTML de erro, zip, exe, js, svg) é descartada sem ser aberta."""
    return (dados[:3] == b'\xff\xd8\xff' or dados[:4] == b'\x89PNG'
            or (dados[:4] == b'RIFF' and dados[8:12] == b'WEBP'))


# ---------------------------------------------------------------- imagem
def abrir(arq):
    from PIL import Image
    Image.MAX_IMAGE_PIXELS = 200_000_000
    im = Image.open(arq)
    im.load()
    if im.mode not in ('RGB', 'L'):
        im = im.convert('RGB')
    if im.mode == 'L':
        im = im.convert('RGB')
    return im


def tratar(arq, saida, recorte=None, aspecto_min=1.2, lado=2000, kb_min=200, kb_max=700, foco=(0.5, 0.45)):
    """Recorta (fração [x0, y0, x1, y1] ou automático para obras altas), reduz o lado maior para
    `lado` e grava JPEG progressivo entre kb_min e kb_max. Devolve (w, h, kb, q)."""
    from PIL import Image
    im = abrir(arq)
    W, H = im.size
    if recorte:
        x0, y0, x1, y1 = recorte
        im = im.crop((int(x0 * W), int(y0 * H), int(x1 * W), int(y1 * H)))
        W, H = im.size
    if aspecto_min and W / H < aspecto_min:
        # obra alta (rolo vertical, retrato): faixa horizontal em volta do ponto de interesse
        h2 = int(W / aspecto_min)
        cy = int(foco[1] * H)
        y0 = max(0, min(H - h2, cy - h2 // 2))
        im = im.crop((0, y0, W, y0 + h2))
    W, H = im.size
    k = lado / max(W, H)
    if k < 1:
        im = im.resize((round(W * k), round(H * k)), Image.LANCZOS)
    elif max(W, H) < 1600:
        # original menor que o degrau de 1920: amplia de leve (o zoom lento e a névoa escondem)
        k = 1600 / max(W, H)
        im = im.resize((round(W * k), round(H * k)), Image.LANCZOS)
    melhor = None
    while True:
        for q in (88, 84, 80, 76, 72, 68, 64, 60):
            b = io.BytesIO()
            im.save(b, 'JPEG', quality=q, optimize=True, progressive=True, subsampling=2 if q < 80 else 1)
            kb = b.tell() / 1024
            melhor = (b, kb, q)
            if kb <= kb_max:
                break
        # gravura de traço fino comprime mal: reduz um pouco o tamanho, sem descer de 1600 px
        if melhor[1] <= kb_max or max(im.size) <= 1600:
            break
        k = max(1600 / max(im.size), 0.88)
        im = im.resize((round(im.size[0] * k), round(im.size[1] * k)), Image.LANCZOS)
    for q in (56, 52, 48):
        if melhor[1] <= kb_max:
            break
        b = io.BytesIO()
        im.save(b, 'JPEG', quality=q, optimize=True, progressive=True, subsampling=2)
        melhor = (b, b.tell() / 1024, q)
    if melhor[1] < kb_min:
        for q in (92, 95):
            b = io.BytesIO()
            im.save(b, 'JPEG', quality=q, optimize=True, progressive=True, subsampling=0)
            kb = b.tell() / 1024
            if kb <= kb_max:
                melhor = (b, kb, q)
            if kb >= kb_min:
                break
    b, kb, q = melhor
    tmp = saida + '.part'
    with open(tmp, 'wb') as f:
        f.write(b.getvalue())
    os.replace(tmp, saida)
    return im.size[0], im.size[1], round(kb), q
