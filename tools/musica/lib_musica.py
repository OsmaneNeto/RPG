# -*- coding: utf-8 -*-
"""Crônicas de Vaelmor - acervo de música real (domínio público / CC0).

Biblioteca comum dos scripts de tools/musica/: acesso à API do Wikimedia Commons e do
Internet Archive, cache de metadados, download e uso do ffmpeg (o do pacote imageio-ffmpeg).

Tudo o que vem da rede é dado não confiável: vai para a pasta DL (fora do projeto) e só é
lido como áudio pelo ffmpeg. Rodar sempre com `py -3 -I`.
"""
import hashlib
import json
import os
import re
import subprocess
import sys
import time
import urllib.parse
import urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, '..', '..'))
DL = os.path.abspath(os.path.join(RAIZ, '..', 'vaelmor_dl_musica'))
RAW = os.path.join(DL, 'raw')
META = os.path.join(DL, 'meta')
for p in (DL, RAW, META):
    os.makedirs(p, exist_ok=True)

# genérico, sem dados pessoais; nome próprio deste script (a Wikimedia limita por IP + User-Agent)
UA = 'VaelmorMusica/1.0 (jogo offline; baixa vazao)'
COMMONS = 'https://commons.wikimedia.org/w/api.php'
_ultimo = {'t': 0.0}


def _espera(minimo=0.5):
    d = time.time() - _ultimo['t']
    if d < minimo:
        time.sleep(minimo - d)
    _ultimo['t'] = time.time()


def get(url, tentativas=5, timeout=60, binario=False, minimo=0.6):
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
            if '"code":"maxlag"' in txt or 'cirrussearch-too-busy' in txt:
                erro = 'ocupado'
                time.sleep(5 + 6 * i)
                continue
            return txt
        except Exception as e:
            erro = e
            cod = getattr(e, 'code', None)
            if cod in (404, 410, 400, 403):
                break
            if cod == 429:
                # o upload.wikimedia.org estrangula quem baixa originais em sequência: espera com paciência
                try:
                    ra = int(e.headers.get('retry-after') or 0)
                except Exception:
                    ra = 0
                if i == tentativas - 1 or ra > 90:
                    break  # espera longa demais: quem chamou tenta outra fonte (a transcodificação)
                time.sleep((ra + 2) if ra else 20 * (i + 1))  # respeita o Retry-After
                continue
            time.sleep(2 + 3 * i)
    raise RuntimeError('falhou %s: %s' % (url, erro))


def gjson(url, **kw):
    return json.loads(get(url, **kw))


def cache_json(nome, fn):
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


def c_categoria(cat, tipo='file', limite=2000):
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


def c_busca(q, limite=200):
    """Busca de arquivos (namespace 6) no Commons."""
    def f():
        out, cont = [], {}
        while True:
            r = c_api(action='query', list='search', srsearch=q, srnamespace=6, srlimit=50, **cont)
            if 'error' in r:
                raise RuntimeError('busca falhou: %s' % r['error'].get('code'))
            out += [m['title'] for m in r.get('query', {}).get('search', [])]
            if 'continue' not in r or len(out) >= limite:
                break
            cont = {'sroffset': r['continue']['sroffset']}
        return out[:limite]
    return cache_json('busca_' + q, f)


def _limpa(html):
    t = re.sub(r'<[^>]+>', '', html or '')
    t = t.replace('&amp;', '&').replace('&#039;', "'").replace('&quot;', '"').replace('&nbsp;', ' ')
    return re.sub(r'\s+', ' ', t).strip()


def c_info(titulos):
    """Metadados (licença, autor, descrição, tamanho, duração, URL original) de vários arquivos."""
    saida = {}
    falta = []
    for t in titulos:
        h = 'info_' + t
        arq = os.path.join(META, re.sub(r'[^A-Za-z0-9_.-]+', '_', h)[:80] + '_' + hashlib.md5(h.encode('utf-8')).hexdigest()[:8] + '.json')
        if os.path.exists(arq):
            with open(arq, encoding='utf-8') as f:
                saida[t] = json.load(f)
        else:
            falta.append(t)
    for i in range(0, len(falta), 40):
        lote = falta[i:i + 40]
        r = c_api(action='query', titles='|'.join(lote), prop='imageinfo|categories', iiprop='url|size|mediatype|mime|extmetadata',
                  cllimit=500, iiextmetadatalanguage='en')
        for p in r.get('query', {}).get('pages', []):
            t = p.get('title')
            ii = (p.get('imageinfo') or [{}])[0]
            em = ii.get('extmetadata') or {}
            v = {k: _limpa((em.get(k) or {}).get('value')) for k in (
                'LicenseShortName', 'License', 'UsageTerms', 'Artist', 'Credit', 'ImageDescription', 'ObjectName',
                'DateTimeOriginal', 'Copyrighted', 'AttributionRequired', 'Restrictions', 'Categories')}
            v.update({'url': ii.get('url'), 'pagina': ii.get('descriptionurl'), 'bytes': ii.get('size'), 'mime': ii.get('mime'),
                      'duracao': ii.get('duration'), 'cats': [c['title'] for c in p.get('categories', [])]})
            saida[t] = v
            h = 'info_' + t
            arq = os.path.join(META, re.sub(r'[^A-Za-z0-9_.-]+', '_', h)[:80] + '_' + hashlib.md5(h.encode('utf-8')).hexdigest()[:8] + '.json')
            with open(arq, 'w', encoding='utf-8') as f:
                json.dump(v, f, ensure_ascii=False)
    return saida


def c_wikitext(titulo):
    def f():
        r = c_api(action='query', titles=titulo, prop='revisions', rvprop='content', rvslots='main')
        p = r['query']['pages'][0]
        return p['revisions'][0]['slots']['main']['content']
    return cache_json('wt_' + titulo, f)


# ---------------------------------------------------------------- Internet Archive
def ia_busca(q, limite=200):
    def f():
        url = 'https://archive.org/advancedsearch.php?' + urllib.parse.urlencode(
            {'q': q, 'fl[]': ['identifier', 'title', 'licenseurl', 'creator', 'date'], 'rows': limite, 'output': 'json'}, doseq=True)
        return gjson(url)['response']['docs']
    return cache_json('ia_' + q, f)


def ia_meta(ident):
    return cache_json('iameta_' + ident, lambda: gjson('https://archive.org/metadata/' + urllib.parse.quote(ident)))


# ---------------------------------------------------------------- download
def tipo_audio(b):
    """Tipo de áudio pelos bytes do cabeçalho; None se não for Ogg, MP3, FLAC ou WAV."""
    if b[:4] == b'OggS':
        return 'ogg'
    if b[:3] == b'ID3' or (len(b) > 1 and b[0] == 0xFF and (b[1] & 0xF0) == 0xF0):
        return 'mp3'
    if b[:4] == b'fLaC':
        return 'flac'
    if b[:4] == b'RIFF' and b[8:12] == b'WAVE':
        return 'wav'
    return None


def baixar(url, nome, tentativas=8):
    """Baixa só ÁUDIO: confere o cabeçalho antes de gravar e descarta o resto (html, zip, exe, js...)."""
    destino = os.path.join(RAW, nome)
    if os.path.exists(destino) and os.path.getsize(destino) > 0:
        with open(destino, 'rb') as f:
            if tipo_audio(f.read(16)):
                return destino
        os.remove(destino)
    dados = get(url, binario=True, timeout=300, minimo=3.0, tentativas=tentativas)
    if not tipo_audio(dados[:16]):
        raise RuntimeError('não é áudio (cabeçalho %r): %s' % (dados[:12], url))
    with open(destino + '.part', 'wb') as f:
        f.write(dados)
    os.replace(destino + '.part', destino)
    return destino


def c_derivadas(titulo):
    """Transcodificações que o próprio Commons gera do arquivo (mesma gravação, mesma licença)."""
    def f():
        r = c_api(action='query', titles=titulo, prop='videoinfo', viprop='derivatives')
        p = r['query']['pages'][0]
        return [{'tipo': d.get('type'), 'chave': d.get('transcodekey'), 'banda': d.get('bandwidth'), 'src': d.get('src')}
                for d in (p.get('videoinfo') or [{}])[0].get('derivatives', [])]
    return cache_json('deriv_' + titulo, f)


# ---------------------------------------------------------------- ffmpeg
def ffmpeg_exe():
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


def roda_ffmpeg(args):
    p = subprocess.run([ffmpeg_exe(), '-hide_banner', '-nostdin'] + args, capture_output=True, text=True, encoding='utf-8', errors='replace')
    return p.returncode, p.stderr


def loudness(arq, ini=None, fim=None):
    """Loudness integrado (LUFS), pico verdadeiro (dBTP) e duração, pelo filtro ebur128."""
    args = []
    if ini:
        args += ['-ss', str(ini)]
    if fim:
        args += ['-to', str(fim)]
    rc, err = roda_ffmpeg(args[:0] + ['-i', arq] + args + ['-af', 'ebur128=peak=true', '-f', 'null', '-'])
    I = re.findall(r'I:\s+(-?[\d.]+) LUFS', err)
    TP = re.findall(r'Peak:\s+(-?[\d.inf]+) dBFS', err)
    LRA = re.findall(r'LRA:\s+(-?[\d.]+) LU', err)
    return {'I': float(I[-1]) if I else None, 'TP': float(TP[-1]) if TP and 'inf' not in TP[-1] else None,
            'LRA': float(LRA[-1]) if LRA else None}


def perfil(arq, sr=11025, janela=0.5):
    """Perfil do áudio em janelas de `janela` s: nível RMS (dBFS) e planura espectral (0 = tonal, 1 = ruído).
    Serve para achar silêncio e aplauso nas pontas da gravação."""
    import numpy as np
    p = subprocess.run([ffmpeg_exe(), '-hide_banner', '-nostdin', '-i', arq, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'],
                       capture_output=True)
    x = np.frombuffer(p.stdout, dtype=np.float32)
    n = int(sr * janela)
    k = len(x) // n
    if k == 0:
        return [], []
    x = x[:k * n].reshape(k, n)
    rms = 20 * np.log10(np.sqrt((x.astype(np.float64) ** 2).mean(axis=1)) + 1e-9)
    w = np.hanning(n)
    S = np.abs(np.fft.rfft(x * w, axis=1)) ** 2 + 1e-12
    S = S[:, 4:]  # descarta o DC e o grave extremo
    flat = np.exp(np.log(S).mean(axis=1)) / S.mean(axis=1)
    return rms.tolist(), flat.tolist()


def duracao(arq):
    rc, err = roda_ffmpeg(['-i', arq, '-f', 'null', '-'])
    m = re.findall(r'time=(\d+):(\d+):([\d.]+)', err)
    if not m:
        return None
    h, mi, s = m[-1]
    return int(h) * 3600 + int(mi) * 60 + float(s)


if __name__ == '__main__':
    print(ffmpeg_exe())
    print(c_api(action='query', meta='siteinfo')['query']['general']['sitename'])
