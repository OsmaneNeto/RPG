# -*- coding: utf-8 -*-
"""Baixa, recorta, nivela e converte as faixas escolhidas (tools/musica/escolhas.py) para
assets/musica/<id>.ogg (Vorbis), e grava as medidas em tools/musica/medidas.json.

  py -3 -I tools/musica/processar.py                 todas as faixas que ainda não estão prontas
  py -3 -I tools/musica/processar.py <id> [<id>...]  só estas (refaz)
  py -3 -I tools/musica/processar.py --analisar <id> perfil das pontas (silêncio, aplauso) sem converter
  py -3 -I tools/musica/processar.py --entradas [<id>...]  recalcula os pontos de entrada (sem converter)

Fontes: Wikimedia Commons (campo `titulo`, licença conferida na página do arquivo), incompetech.com
(campo `km`, Kevin MacLeod, CC BY 4.0: a faixa tem de estar no pieces.json do site e a página dela,
index.html?isrc=<ISRC>, tem de trazer "Licensed under Creative Commons: By Attribution 4.0") ou
freesound.org (campo `freesound` = (usuário, id), só CC0 conferido na página do som; o áudio é a prévia MP3).

Pontos de entrada (`entradas` no acervo): começos de frase do arquivo de saída, achados no perfil de
nível (um vale de pelo menos 3 dB seguido de subida), a 20 s um do outro no mínimo. O diretor entra
num deles para a mesma faixa não começar sempre do mesmo jeito.

Nivelamento: ganho estático (sem compressão) para levar o trecho a ALVO LUFS, limitado para o pico
verdadeiro não passar de TETO dBTP. O que faltar para o alvo vai no campo `ganho` do acervo.
O áudio baixado é dado não confiável: só o ffmpeg lê.
"""
import json
import os
import re
import sys
import urllib.parse

sys.stdout.reconfigure(encoding='utf-8')
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import lib_musica as L
import escolhas as E
import montar
import incompetech as KM
import freesound as FS

ALVO = -23.0
TETO = -1.0
QUALIDADE = '2'
SAIDA = os.path.join(L.RAIZ, 'assets', 'musica')
MEDIDAS = os.path.join(AQUI, 'medidas.json')
os.makedirs(SAIDA, exist_ok=True)

LIC_OK = {
    'Public domain': 'PD', 'Public Domain': 'PD', 'PDM-owner': 'PD', 'PD': 'PD', 'Public domain mark': 'PD',
    'CC0': 'CC0', 'Attribution': 'CC-BY', 'CC BY 3.0': 'CC-BY', 'CC BY 4.0': 'CC-BY', 'CC BY 2.0': 'CC-BY', 'CC BY 1.0': 'CC-BY',
}


def carrega_medidas():
    for i in range(20):  # outra execução pode estar no meio da gravação: tenta de novo
        if not os.path.exists(MEDIDAS):
            return {}
        try:
            with open(MEDIDAS, encoding='utf-8') as f:
                return json.load(f)
        except ValueError:
            import time
            time.sleep(0.5)
    raise RuntimeError('medidas.json ilegível')


PROPRIAS = set()  # faixas medidas por esta execução (as outras vêm do disco: outra execução pode estar gravando)


def salva_medidas(m, tudo=False):
    if not tudo:
        disco = carrega_medidas()
        disco.update({k: m[k] for k in PROPRIAS if k in m})
        m = disco
    with open(MEDIDAS + '.tmp', 'w', encoding='utf-8') as f:
        json.dump(m, f, ensure_ascii=False, indent=1, sort_keys=True)
    os.replace(MEDIDAS + '.tmp', MEDIDAS)


def ext_de(url):
    m = re.search(r'\.(ogg|oga|opus|mp3|flac|wav|webm)(\?|$)', url, re.I)
    return m.group(1).lower() if m else 'bin'


KM_LICENCA = 'Licensed under Creative Commons: By Attribution 4.0'
RUIM_WT = re.compile(r'\{\{\s*(?:self\s*\|\s*)?(?:cc-by-sa|cc-by-nc|cc-by-nd|gfdl|fal\b|copyrighted|non-free)', re.I)


def fonte_km(f):
    """Kevin MacLeod (incompetech.com): a faixa no catálogo do site e a licença CC BY 4.0 na página dela."""
    if f['licenca'] != 'CC-BY':
        raise RuntimeError('faixa do incompetech tem de ser CC-BY: ' + f['id'])
    p = KM.acha(f['km'])
    if not p or not p.get('filename') or not p.get('isrc'):
        raise RuntimeError('não está no catálogo do incompetech: ' + f['km'])
    pagina = 'https://incompetech.com/music/royalty-free/index.html?isrc=' + p['isrc']
    txt = L.get(pagina, tentativas=3, timeout=60)  # só na memória: confere a licença e descarta
    if KM_LICENCA not in txt or 'creativecommons.org/licenses/by/4.0' not in txt:
        raise RuntimeError('a página do incompetech não traz a licença CC BY 4.0: ' + pagina)
    url = KM.MP3 + urllib.parse.quote(p['filename'])
    return {'url': url, 'pagina': pagina, 'LicenseShortName': 'CC BY 4.0 (incompetech)', 'isrc': p['isrc'], 'titulo_km': p['title']}


def fonte_fs(f):
    """Freesound: só CC0, conferido na página do som; o áudio é a prévia MP3 de 128 kbps que o site serve."""
    if f['licenca'] != 'CC0':
        raise RuntimeError('som do Freesound tem de ser CC0: ' + f['id'])
    usuario, sid = f['freesound']
    v = FS.confere(usuario, sid)
    return {'url': v['url'], 'pagina': v['pagina'], 'LicenseShortName': 'CC0 (Freesound)'}


def fonte(f):
    if f.get('km'):
        return fonte_km(f)
    if f.get('freesound'):
        return fonte_fs(f)
    t = f['titulo']
    info = L.c_info([t])[t]
    if not info.get('url'):
        raise RuntimeError('sem URL: ' + t)
    lic = info.get('LicenseShortName') or ''
    if lic not in LIC_OK:
        raise RuntimeError('licença não aceita (%s): %s' % (lic, t))
    eq = {'PD': 'PD', 'CC0': 'PD', 'CC-BY': 'CC-BY'}  # PD e CC0 se equivalem; CC BY tem de bater
    if eq[LIC_OK[lic]] != eq[f['licenca']]:
        raise RuntimeError('licença no Commons (%s) não bate com a escolha (%s): %s' % (lic, f['licenca'], t))
    # o resumo da API pode vir da licença da COMPOSIÇÃO (PD-old) quando a GRAVAÇÃO é CC BY-SA ou GFDL: o wikitexto decide
    wt = L.c_wikitext(t)
    if RUIM_WT.search(wt):
        raise RuntimeError('a página traz licença com compartilhamento ou restrição (%s): %s' % (RUIM_WT.search(wt).group(0), t))
    return info


def bruto(f):
    """Baixa o original; se o upload.wikimedia.org estrangular (429), usa a transcodificação de áudio
    que o próprio Commons gera do mesmo arquivo (mesma gravação e licença; uma geração a mais de perda)."""
    info = fonte(f)
    url = info['url'].split('?')[0]
    if f.get('km') or f.get('freesound'):
        return L.baixar(info['url'], f['id'] + '.mp3', tentativas=3), dict(info, baixado=info['url'])
    for ext in ('ogg', 'oga', 'opus', 'mp3', 'flac', 'wav', 'webm'):
        pronto = os.path.join(L.RAW, f['id'] + '.' + ext)
        if os.path.exists(pronto) and os.path.getsize(pronto) > 0:
            return pronto, dict(info, baixado=info.get('baixado') or url)
    for ext in ('mp3', 'ogg', 'opus', 'webm'):
        pronto = os.path.join(L.RAW, f['id'] + '.deriv.' + ext)
        if os.path.exists(pronto) and os.path.getsize(pronto) > 0:
            return pronto, dict(info, baixado='transcodificação do Commons (.%s)' % ext)
    # original enorme (os FLAC de 78 rpm do PDP-CH passam de 100 MB por 4 min): vai direto à transcodificação
    if (info.get('bytes') or 0) <= 60 * 1048576:
        try:
            return L.baixar(url, f['id'] + '.' + ext_de(url), tentativas=1), dict(info, baixado=url)
        except Exception as e:
            if '429' not in str(e):
                raise
    # transcodificação do Commons, montada a partir do caminho do original (sem gastar a API)
    m = re.match(r'(https://upload\.wikimedia\.org/wikipedia/commons/)([0-9a-f]/[0-9a-f]{2})/([^/]+)$', url)
    if m:
        for suf in ('.mp3', '.ogg', '.opus'):
            if url.lower().endswith(suf):
                continue
            src = '%stranscoded/%s/%s/%s%s' % (m.group(1), m.group(2), m.group(3), m.group(3), suf)
            try:
                return L.baixar(src, f['id'] + '.deriv' + suf, tentativas=2), dict(info, baixado=src)
            except Exception as e:
                if '404' not in str(e) and '429' not in str(e):
                    raise
    ds = [d for d in L.c_derivadas(f['titulo']) if d.get('src') and (d.get('tipo') or '').startswith(('audio/', 'video/'))]
    ds.sort(key=lambda d: (0, -(d.get('banda') or 0)) if d['tipo'].startswith('audio/') else (1, d.get('banda') or 0))
    ds.sort(key=lambda d: -(d.get('banda') or 0))
    if not ds:
        raise RuntimeError('original estrangulado (429) e sem transcodificação de áudio: ' + f['titulo'])
    d = ds[0]
    arq = L.baixar(d['src'], f['id'] + '.deriv.mp3' if 'mpeg' in d['tipo'] else f['id'] + '.deriv.' + ext_de(d['src']), tentativas=4)
    return arq, dict(info, baixado=d['src'])


def analisar(fid):
    f = next(x for x in E.FAIXAS if x['id'] == fid)
    arq, info = bruto(f)
    rms, flat = L.perfil(arq)
    n = len(rms)
    print('%s: %.1f s, %s' % (fid, n * 0.5, info.get('LicenseShortName')))
    def linha(i0, i1):
        for i in range(max(0, i0), min(n, i1)):
            print('  %7.1fs  %6.1f dB  plano %.2f %s' % (i * 0.5, rms[i], flat[i], '#' * max(0, int((rms[i] + 60) / 3))))
    print(' início:')
    linha(0, 24)
    print(' fim:')
    linha(n - 60, n)


def entradas_de(arq, ini=0.0, fim=None):
    """Começos de frase: vale de nível (média de 1,5 s) pelo menos 3 dB abaixo da vizinhança de 8 s,
    seguido de subida de 3 dB em até 2 s; não perto do silêncio total; 20 s entre um e outro."""
    rms, _ = L.perfil(arq, janela=0.5)
    n = len(rms)
    if n < 40:
        return []
    s = [sum(rms[max(0, i - 1):i + 2]) / len(rms[max(0, i - 1):i + 2]) for i in range(n)]
    fim = n * 0.5 if fim is None else min(fim, n * 0.5)
    cand = []
    for i in range(8, n - 8):
        t = i * 0.5
        if t < ini + 8 or t > fim - 30:
            continue
        viz = s[i - 8:i] + s[i + 1:i + 9]
        if s[i] > min(s[i - 6:i + 7]) + 0.01 or s[i] < -55:
            continue
        if s[i] > sum(viz) / len(viz) - 3 or max(s[i + 1:i + 5]) < s[i] + 3:
            continue
        cand.append((sum(viz) / len(viz) - s[i], t))
    cand.sort(reverse=True)
    out = []
    for prof, t in cand:
        if all(abs(t - u) >= 20 for u in out):
            out.append(t)
        if len(out) >= 14:
            break
    return sorted(round(t, 1) for t in out)


def climax_de(arq, seg=12.0):
    """Onde começa o trecho mais forte (média de nível em `seg` s): a vinheta de vitória entra ali."""
    rms, _ = L.perfil(arq, janela=0.5)
    n, k = len(rms), int(seg / 0.5)
    if n <= k:
        return 0.0
    lin = [10 ** (r / 20) for r in rms]
    soma = sum(lin[:k])
    melhor, onde = soma, 0
    for i in range(1, n - k):
        soma += lin[i + k - 1] - lin[i - 1]
        if soma > melhor:
            melhor, onde = soma, i
    return round(max(0.0, onde * 0.5 - 1.0), 1)


def processa(f, medidas):
    arq, info = bruto(f)
    ini, fim = (f.get('corte') or (0, None))
    dur_src = L.duracao(arq)
    if fim is None or fim > dur_src:
        fim = dur_src
    dur = fim - ini
    m1 = L.loudness(arq, ini or None, fim if fim < dur_src else None)
    if m1['I'] is None:
        raise RuntimeError('não mediu loudness: ' + f['id'])
    g = ALVO - m1['I']
    if m1['TP'] is not None and m1['TP'] + g > TETO:
        g = TETO - m1['TP']
    g = max(-18.0, min(f.get('ganho_max', 18.0), g))  # ganho_max: transferência de 78 rpm gravada muito baixo
    fi = f.get('fade_in', 2.0 if ini > 0 else 0.3)
    fo = f.get('fade_out', 4.0 if fim < dur_src - 0.5 else 1.0)
    destino = os.path.join(SAIDA, f['id'] + '.ogg')
    for tentativa in range(3):
        filtros = ['volume=%.2fdB' % g]
        if fi:
            filtros.append('afade=t=in:st=0:d=%.2f' % fi)
        if fo:
            filtros.append('afade=t=out:st=%.2f:d=%.2f' % (max(0, dur - fo), fo))
        args = ['-y']
        if ini:
            args += ['-ss', '%.3f' % ini]
        args += ['-t', '%.3f' % dur, '-i', arq, '-map', '0:a:0', '-map_metadata', '-1', '-vn', '-af', ','.join(filtros), '-ar', '44100']
        canais = f.get('canais')
        if canais:
            args += ['-ac', str(canais)]
        args += ['-c:a', 'libvorbis', '-q:a', QUALIDADE,
                 '-metadata', 'title=%s%s' % (f['obra'], (' - ' + f['movimento']) if f.get('movimento') else ''),
                 '-metadata', 'artist=%s' % f['compositor'], '-metadata', 'performer=%s' % f['interprete'],
                 '-metadata', 'copyright=%s - %s' % (f['licenca'], info.get('pagina')), destino]
        rc, err = L.roda_ffmpeg(args)
        if rc != 0 or not os.path.exists(destino):
            raise RuntimeError('ffmpeg falhou em %s: %s' % (f['id'], err[-800:]))
        m2 = L.loudness(destino)
        if m2['TP'] is None or m2['TP'] <= TETO + 0.2:
            break
        g -= m2['TP'] - TETO + 0.2  # o pico subiu na codificação (mono, Vorbis): menos ganho e de novo
    d2 = L.duracao(destino)
    PROPRIAS.add(f['id'])
    medidas[f['id']] = {
        'I_fonte': m1['I'], 'TP_fonte': m1['TP'], 'ganho_aplicado': round(g, 2), 'I': m2['I'], 'TP': m2['TP'], 'LRA': m2['LRA'],
        'ganho': round(ALVO - m2['I'], 1) if m2['I'] is not None else 0, 'duracao': round(d2, 2), 'bytes': os.path.getsize(destino),
        'pagina': info.get('pagina'), 'url': info.get('url', '').split('?')[0], 'baixado': info.get('baixado'), 'lic_commons': info.get('LicenseShortName'),
        'corte': [ini, round(fim, 2)], 'titulo': f.get('titulo') or ('incompetech: ' + f['km'] if f.get('km') else 'freesound: %s/%s' % tuple(f['freesound'])),
        'entradas': entradas_de(destino), 'climax': climax_de(destino),
    }
    if info.get('isrc'):
        medidas[f['id']]['isrc'] = info['isrc']
    print('%-22s %6.1fs %5.1f MB  I %.1f -> %.1f LUFS  TP %.1f  ganho resid %.1f' % (
        f['id'], d2, os.path.getsize(destino) / 1048576, m1['I'], m2['I'] or 0, m2['TP'] or 0, medidas[f['id']]['ganho']))


def main():
    args = sys.argv[1:]
    if args and args[0] == '--analisar':
        for a in args[1:]:
            analisar(a)
        return
    if args and args[0] == '--entradas':
        medidas = carrega_medidas()
        for k in (args[1:] or sorted(medidas)):
            arq = os.path.join(SAIDA, k + '.ogg')
            if k in medidas and os.path.exists(arq):
                medidas[k]['entradas'] = entradas_de(arq)
                medidas[k]['climax'] = climax_de(arq)
                PROPRIAS.add(k)
                print('%-24s %s' % (k, medidas[k]['entradas']))
        salva_medidas(medidas)
        montar.main()
        return
    medidas = carrega_medidas()
    alvo = [f for f in E.FAIXAS if not f.get('arquivo_de')]
    if args:
        alvo = [f for f in alvo if f['id'] in args]
    else:
        alvo = [f for f in alvo if f['id'] not in medidas or not os.path.exists(os.path.join(SAIDA, f['id'] + '.ogg'))]
    for f in alvo:
        try:
            processa(f, medidas)
        except Exception as e:
            print('ERRO %s: %s' % (f['id'], e))
        salva_medidas(medidas)
        montar.main()  # regrava o acervo a cada faixa: uma queda não deixa tudo vazio
    total = sum(v['bytes'] for k, v in medidas.items() if os.path.exists(os.path.join(SAIDA, k + '.ogg')))
    print('total %.1f MB em %d arquivos' % (total / 1048576, len(medidas)))


main()
