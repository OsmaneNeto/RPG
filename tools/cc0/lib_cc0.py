# -*- coding: utf-8 -*-
"""Cronicas de Vaelmor - busca de ilustracoes CC0 / dominio publico (acervo_cc0).

Acesso as APIs abertas (Wikimedia Commons, Met Open Access, Art Institute of Chicago,
Cleveland Museum of Art, Openverse) com verificacao de certificado normal (ssl da biblioteca padrao,
que usa o repositorio do Windows) e User-Agent generico.

Tudo o que vem da rede e dado nao confiavel: vai para DL (fora do projeto) e so e lido
como JSON ou como imagem pela PIL. Rodar com `py -3 -I`.
"""
import hashlib
import json
import os
import ssl
import sys
import time
import urllib.parse
import urllib.request

# So biblioteca padrao: ssl.create_default_context() ja usa o repositorio de certificados do Windows
# (verificacao ligada). Nada de pacote extra.

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, '..', '..'))
DL = os.path.abspath(os.path.join(RAIZ, '..', 'vaelmor_cc0_dl'))
RAW = os.path.join(DL, 'raw')
THUMB = os.path.join(DL, 'thumb')
CACHE = os.path.join(DL, 'cache')
FOLHAS = os.path.join(DL, 'folhas')
for p in (DL, RAW, THUMB, CACHE, FOLHAS):
    os.makedirs(p, exist_ok=True)
SAIDA = os.path.join(RAIZ, 'assets', 'acervo_cc0')
MANIFESTO = os.path.join(RAIZ, 'tools', 'acervo_cc0_manifest.json')

UA = 'VaelmorGameAssets/1.0'
CTX = ssl.create_default_context()
_ultimo = {}


def _espera(host, minimo):
    d = time.time() - _ultimo.get(host, 0.0)
    if d < minimo:
        time.sleep(minimo - d)
    _ultimo[host] = time.time()


def _minimo(url):
    h = urllib.parse.urlparse(url).netloc
    if 'commons.wikimedia.org' in h:
        return h, 2.5
    if 'wikimedia.org' in h:
        return h, 2.0
    if 'openverse' in h:
        return h, 1.5
    if 'metmuseum' in h:
        return h, 0.4
    return h, 0.5


def get(url, binario=False, tentativas=6, timeout=50, cache=True, headers=None):
    chave = hashlib.sha1(url.encode('utf-8')).hexdigest()
    arq = os.path.join(CACHE, chave + ('.bin' if binario else '.txt'))
    if cache and os.path.exists(arq) and os.path.getsize(arq) > 0:
        with open(arq, 'rb') as f:
            d = f.read()
        return d if binario else d.decode('utf-8', 'replace')
    url = urllib.parse.quote(url, safe=":/?&=%#+,;@!~*'()[]$")
    host, minimo = _minimo(url)
    erro = None
    for i in range(tentativas):
        _espera(host, minimo)
        try:
            h = {'User-Agent': UA}
            if 'artic.edu' in host:
                h['AIC-User-Agent'] = UA
            if headers:
                h.update(headers)
            req = urllib.request.Request(url, headers=h)
            with urllib.request.urlopen(req, timeout=timeout, context=CTX) as r:
                d = r.read()
            if not binario:
                t = d.decode('utf-8', 'replace')
                if 'cirrussearch-too-busy' in t or '"code":"maxlag"' in t:
                    erro = 'busy'
                    time.sleep(15 + 15 * i)
                    continue
            if cache and not binario:
                with open(arq, 'wb') as f:
                    f.write(d)
            return d if binario else d.decode('utf-8', 'replace')
        except Exception as e:
            erro = e
            cod = getattr(e, 'code', None)
            if cod in (400, 401, 404, 410):
                break
            if cod == 429:
                try:
                    ra = int(e.headers.get('retry-after') or 5)
                except Exception:
                    ra = 5
                time.sleep(min(120, max(15, ra) * (1 + i)))
                continue
            if cod == 403:
                time.sleep(5 * (i + 1))
                continue
            time.sleep(2 + 3 * i)
    raise RuntimeError('falhou %s: %s' % (url, erro))


def jget(url, **kw):
    return json.loads(get(url, **kw))


def tipo_imagem(b):
    """Confere os bytes do cabecalho. So aceita JPEG, PNG, GIF e WebP; o resto (zip, exe, html, svg...) e None."""
    if not b or len(b) < 12:
        return None
    if b[:3] == b'\xff\xd8\xff':
        return 'jpg'
    if b[:4] == b'\x89PNG':
        return 'png'
    if b[:3] == b'GIF':
        return 'gif'
    if b[:4] == b'RIFF' and b[8:12] == b'WEBP':
        return 'webp'
    return None


def baixar(url, destino, **kw):
    """Baixa um arquivo de imagem para destino (dentro de DL); descarta o que nao for imagem pelo cabecalho."""
    if os.path.exists(destino) and os.path.getsize(destino) > 0:
        with open(destino, 'rb') as f:
            if tipo_imagem(f.read(16)):
                return destino
        os.remove(destino)
    d = get(url, binario=True, cache=False, **kw)
    if not tipo_imagem(d[:16]):
        raise RuntimeError('nao e imagem (cabecalho %r): %s' % (d[:8], url))
    os.makedirs(os.path.dirname(destino), exist_ok=True)
    with open(destino, 'wb') as f:
        f.write(d)
    return destino


def ler_manifesto():
    if os.path.exists(MANIFESTO):
        with open(MANIFESTO, 'r', encoding='utf-8') as f:
            return json.load(f)
    return []


def gravar_manifesto(lista):
    tmp = MANIFESTO + '.tmp'
    with open(tmp, 'w', encoding='utf-8', newline='\n') as f:
        json.dump(lista, f, ensure_ascii=False, indent=1)
        f.write('\n')
    json.load(open(tmp, 'r', encoding='utf-8'))  # valida antes de trocar
    os.replace(tmp, MANIFESTO)
