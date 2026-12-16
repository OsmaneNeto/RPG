# -*- coding: utf-8 -*-
"""Crônicas de Vaelmor - as pinturas e os sons do fim (o Juízo), do Wikimedia Commons.

Só mídia: imagem (JPEG, PNG) e áudio (Ogg, MP3, FLAC, WAV), conferida pelos bytes do cabeçalho.
Tudo o que vem da rede é dado não confiável: vai para ..\\vaelmor_dl_fim (fora do projeto), é lido só
como bytes ou como JSON, e nunca é executado. Rodar com `py -3 -I`.

Uso:
  py -3 -I tools/juizo_baixar.py buscar "<termo>" [audio]    lista arquivos do Commons
  py -3 -I tools/juizo_baixar.py info "File:Nome.jpg"         licença, autor, data e a miniatura de 2400 px
  py -3 -I tools/juizo_baixar.py baixar "File:Nome.jpg" nome_local.jpg [largura]
        baixa a miniatura (ou o original, para áudio), confere os bytes e a licença (PD ou CC0),
        guarda os metadados em vaelmor_dl_fim/meta e copia para assets/fim/
"""
import json
import os
import re
import shutil
import ssl
import sys
import time
import urllib.parse
import urllib.request

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass
AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, '..'))
DL = os.path.abspath(os.path.join(RAIZ, '..', 'vaelmor_dl_fim'))
META = os.path.join(DL, 'meta')
DESTINO = os.path.join(RAIZ, 'assets', 'fim')
for _p in (DL, META, DESTINO):
    os.makedirs(_p, exist_ok=True)

UA = 'VaelmorGameAssets/1.0'
API = 'https://commons.wikimedia.org/w/api.php'
CTX = ssl.create_default_context()

MAGICOS = {
    'jpg': lambda b: b[:3] == b'\xff\xd8\xff',
    'png': lambda b: b[:4] == b'\x89PNG',
    'ogg': lambda b: b[:4] == b'OggS',
    'oga': lambda b: b[:4] == b'OggS',
    'mp3': lambda b: b[:3] == b'ID3' or (len(b) > 1 and b[0] == 0xff and (b[1] & 0xe0) == 0xe0),
    'flac': lambda b: b[:4] == b'fLaC',
    'wav': lambda b: b[:4] == b'RIFF' and b[8:12] == b'WAVE',
}
LICENCA_OK = re.compile(r'(public domain|^pd\b|pd-|cc0|cc-zero)', re.I)


_ultimo = [0.0]


def get(url, binario=False):
    erro = None
    for i in range(6):
        espera = 1.5 - (time.time() - _ultimo[0])  # devagar: o Commons limita quem pede depressa
        if espera > 0:
            time.sleep(espera)
        _ultimo[0] = time.time()
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=90, context=CTX) as r:
                dados = r.read()
            return dados if binario else dados.decode('utf-8', 'replace')
        except Exception as e:
            erro = e
            cod = getattr(e, 'code', None)
            if cod in (400, 403, 404, 410):
                break
            if cod == 429:
                try:
                    ra = int(e.headers.get('retry-after') or 10)
                except Exception:
                    ra = 10
                time.sleep(min(90, max(10, ra + 2) * (1 + 0.5 * i)))
                continue
            time.sleep(4 + 6 * i)
    raise RuntimeError('falhou %s: %s' % (url, erro))


def api(**p):
    p.setdefault('format', 'json')
    p.setdefault('formatversion', '2')
    return json.loads(get(API + '?' + urllib.parse.urlencode(p)))


def limpa(html):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', html or '')).strip()


def buscar(termo, modo=''):
    q = termo + {'audio': ' filetype:audio', 'livre': ''}.get(modo, ' filetype:bitmap')
    for i in range(6):
        r = api(action='query', list='search', srsearch=q, srnamespace=6, srlimit=40)
        if 'error' not in r:
            break
        print('(busca ocupada: %s; esperando)' % r['error'].get('code'), file=sys.stderr)
        time.sleep(8 + 8 * i)
    for s in r.get('query', {}).get('search', []):
        print(s['title'])


def membros(cat):
    out, cont = [], None
    while True:
        p = dict(action='query', list='categorymembers', cmtitle=cat, cmlimit=500)
        if cont:
            p['cmcontinue'] = cont
        r = api(**p)
        out += [s['title'] for s in r.get('query', {}).get('categorymembers', [])]
        cont = (r.get('continue') or {}).get('cmcontinue')
        if not cont:
            return out


def categoria(cat, filtro='', fundo=2):
    """arquivos de uma categoria e das subcategorias (até `fundo` níveis), filtrados por regex no nome"""
    vistos, fila = set(), [(cat, 0)]
    while fila:
        c, n = fila.pop(0)
        if c in vistos:
            continue
        vistos.add(c)
        for t in membros(c):
            if t.startswith('Category:'):
                if n < fundo:
                    fila.append((t, n + 1))
            elif not filtro or re.search(filtro, t, re.I):
                print(t)


def info(titulo, largura=2400):
    r = api(action='query', titles=titulo, prop='imageinfo|categories', iiprop='url|size|mime|extmetadata', iiurlwidth=largura, cllimit=60)
    pg = r['query']['pages'][0]
    if 'imageinfo' not in pg:
        raise RuntimeError('sem imageinfo: %s' % titulo)
    ii = pg['imageinfo'][0]
    md = ii.get('extmetadata', {})
    v = lambda k: limpa((md.get(k) or {}).get('value', ''))
    return {
        'titulo': pg['title'],
        'pagina': 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(pg['title'].replace(' ', '_')),
        'url': ii.get('url'), 'thumb': ii.get('thumburl'), 'largura': ii.get('width'), 'altura': ii.get('height'),
        'tw': ii.get('thumbwidth'), 'th': ii.get('thumbheight'), 'mime': ii.get('mime'),
        'licenca': v('LicenseShortName'), 'licenca_url': v('LicenseUrl'), 'uso': v('UsageTerms'),
        'autor': v('Artist'), 'data': v('DateTimeOriginal'), 'credito': v('Credit'), 'descricao': v('ImageDescription')[:400],
        'copyrighted': v('Copyrighted'), 'categorias': [c['title'] for c in pg.get('categories', [])],
    }


PASSOS = [250, 330, 500, 960, 1280, 1920, 3840]


def url_miniatura(m, largura):
    """miniatura do próprio Commons num degrau padrão (o Commons só serve miniaturas nos degraus):
    o menor degrau >= largura, mas sempre menor que o original; o original só se ele já for pequeno"""
    w0 = m.get('largura') or 0
    passo = next((p for p in PASSOS if p >= largura), 3840)
    if w0 and passo >= w0:
        passo = 0  # o original já é do tamanho pedido ou menor: vale ele mesmo
    url = (m.get('url') or '').split('?')[0]
    r = re.match(r'^https://upload\.wikimedia\.org/wikipedia/commons/([0-9a-f])/([0-9a-f]{2})/(.+)$', url)
    if not r or not passo:
        return url
    a, ab, nome = r.groups()
    base = 'https://upload.wikimedia.org/wikipedia/commons/thumb/%s/%s/%s/' % (a, ab, nome)
    if nome.lower().endswith(('.tif', '.tiff')):
        return base + 'lossy-page1-%dpx-%s.jpg' % (passo, nome)
    return base + '%dpx-%s' % (passo, nome)


def baixar(titulo, nome, largura=1920):
    m = info(titulo, largura)
    lic = ' '.join([m['licenca'], m['uso'], ' '.join(m['categorias'])])
    if not LICENCA_OK.search(m['licenca'] or '') and not re.search(r'public domain|cc0|cc-zero', lic, re.I):
        raise RuntimeError('licença não é PD nem CC0: %r' % m['licenca'])
    ext = os.path.splitext(nome)[1].lstrip('.').lower()
    if ext not in MAGICOS:
        raise RuntimeError('extensão não é de mídia: %s' % ext)
    imagem = ext in ('jpg', 'png')
    url = url_miniatura(m, largura) if imagem else m['url'].split('?')[0]
    dados = get(url, binario=True)
    if not MAGICOS[ext](dados[:16]):
        raise RuntimeError('o cabeçalho não bate com .%s: %r' % (ext, dados[:12]))
    if dados[:2] == b'MZ' or dados[:4] == b'PK\x03\x04':
        raise RuntimeError('cabeçalho de executável ou zip')
    bruto = os.path.join(DL, nome)
    with open(bruto, 'wb') as f:
        f.write(dados)
    m['baixado'] = url
    m['bytes'] = len(dados)
    with open(os.path.join(META, nome + '.json'), 'w', encoding='utf-8') as f:
        json.dump(m, f, ensure_ascii=False, indent=1)
    shutil.copyfile(bruto, os.path.join(DESTINO, nome))
    print('OK %s  %d bytes  %s  [%s]  %s' % (nome, len(dados), m['licenca'], m['autor'][:60], url))


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a:
        print(__doc__)
    elif a[0] == 'buscar':
        buscar(a[1], a[2] if len(a) > 2 else '')
    elif a[0] == 'categoria':
        categoria(a[1], a[2] if len(a) > 2 else '', int(a[3]) if len(a) > 3 else 2)
    elif a[0] == 'prefixo-arq':
        # prefixo-arq lista.txt [filtro]: arquivos cujo nome começa com cada prefixo (list=allimages, sem a busca)
        for pre in [l.strip() for l in open(a[1], encoding='utf-8') if l.strip()]:
            print('=== ' + pre)
            cont = None
            for _ in range(6):
                p = dict(action='query', list='allimages', aiprefix=pre.replace(' ', '_'), ailimit=500)
                if cont:
                    p['aicontinue'] = cont
                r = api(**p)
                for s in r.get('query', {}).get('allimages', []):
                    if len(a) <= 2 or re.search(a[2], s['name'], re.I):
                        print('  File:' + s['name'].replace('_', ' '))
                cont = (r.get('continue') or {}).get('aicontinue')
                if not cont:
                    break
    elif a[0] == 'categoria-arq':
        # categoria-arq lista.txt [filtro] [fundo]: uma categoria por linha (UTF-8)
        for c in [l.strip() for l in open(a[1], encoding='utf-8') if l.strip()]:
            print('=== ' + c)
            try:
                categoria(c, a[2] if len(a) > 2 else '', int(a[3]) if len(a) > 3 else 0)
            except Exception as e:
                print('  (falhou: %s)' % e)
    elif a[0] == 'info':
        print(json.dumps(info(a[1]), ensure_ascii=False, indent=1))
    elif a[0] == 'baixar':
        baixar(a[1], a[2], int(a[3]) if len(a) > 3 else 1920)
    elif a[0] == 'lote-arq':
        # lote-arq lista.txt: uma linha por arquivo, "File:Título|nome_local.ext[|largura]" (UTF-8)
        for l in open(a[1], encoding='utf-8'):
            if not l.strip() or l.startswith('#'):
                continue
            partes = l.strip().split('|')
            if os.path.exists(os.path.join(DESTINO, partes[1])):
                print('já existe ' + partes[1])
                continue
            try:
                baixar(partes[0], partes[1], int(partes[2]) if len(partes) > 2 else 1920)
            except Exception as e:
                print('FALHOU %s: %s' % (partes[1], e))
    elif a[0] in ('existe', 'existe-arq'):
        # existe "File:A.jpg" ...  ou  existe-arq lista.txt (um título por linha, UTF-8; o Bash daqui quebra com acento)
        titulos = a[1:] if a[0] == 'existe' else [l.strip() for l in open(a[1], encoding='utf-8') if l.strip()]
        r = api(action='query', titles='|'.join(titulos), prop='imageinfo', iiprop='size|extmetadata')
        for pg in r['query']['pages']:
            ii = (pg.get('imageinfo') or [{}])[0]
            md = ii.get('extmetadata', {})
            lic = limpa((md.get('LicenseShortName') or {}).get('value', ''))
            print(('SIM ' if 'imageinfo' in pg else 'não ') + pg['title'] + ('  [%s] %sx%s' % (lic, ii.get('width'), ii.get('height')) if 'imageinfo' in pg else ''))
