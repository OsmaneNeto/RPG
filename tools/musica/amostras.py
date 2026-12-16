# -*- coding: utf-8 -*-
"""Amostras da trilha para a galeria: o que o DIRETOR toca em cada contexto e reino, recortado da gravação real.

O node tools/musica/amostras_escolha.js carrega o jogo e pergunta ao diretor (js/trilha_4.js) qual faixa do
acervo ele escolhe e em que ponto ela entra; aqui o ffmpeg recorta 18 s desse ponto (com fade curto nas pontas
e o ganho da faixa), em Ogg Vorbis, para tmp_olhar/trilha/<contexto>_<reino>.ogg. Na trombeta do epílogo a
amostra é a abertura (o shofar) emendada no começo da faixa seguinte, como o diretor faz.
O Serafim é sempre o tema gerado: se houver a renderização do sintetizador (tmp_olhar/trilha/sintetizador/,
feita pelo tools/olhar_trilha.py), vira a amostra dele.
Grava também tmp_olhar/trilha/amostras.json (rótulo, faixa, obra e compositor), que a galeria lê.
Uso: py -3 -I tools/musica/amostras.py [segundos=18]"""
import json
import os
import shutil
import subprocess
import sys

sys.stdout.reconfigure(encoding='utf-8')
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import lib_musica as L

SEG = float(sys.argv[1]) if len(sys.argv) > 1 else 18.0
SEG = max(16.0, min(20.0, SEG))
PASTA = os.path.join(L.RAIZ, 'tmp_olhar', 'trilha')
SINT = os.path.join(PASTA, 'sintetizador')
os.makedirs(SINT, exist_ok=True)


def arrumar_antigas():
    """As amostras antigas eram WAV do sintetizador soltos na pasta: vão para sintetizador/ (a galeria lista à parte)."""
    for n in os.listdir(PASTA):
        p = os.path.join(PASTA, n)
        if os.path.isfile(p) and n.lower().endswith('.wav') and n != 'acervo_teste.wav':
            shutil.move(p, os.path.join(SINT, n))
    teste = os.path.join(PASTA, 'acervo_teste.wav')
    if os.path.exists(teste):
        os.makedirs(os.path.join(PASTA, 'teste'), exist_ok=True)
        shutil.move(teste, os.path.join(PASTA, 'teste', 'acervo_teste.wav'))
    velho = os.path.join(PASTA, 'amostras.json')
    if os.path.exists(velho):
        with open(velho, encoding='utf-8') as f:
            for a in json.load(f):
                q = os.path.join(PASTA, a.get('arquivo', ''))
                if a.get('arquivo', '').endswith('.ogg') and os.path.isfile(q):
                    os.remove(q)


def escolhas():
    p = subprocess.run(['node', os.path.join(AQUI, 'amostras_escolha.js')], capture_output=True, text=True, encoding='utf-8', cwd=L.RAIZ)
    if p.returncode != 0:
        raise SystemExit('amostras_escolha.js falhou:\n' + p.stderr[-2000:])
    return json.loads(p.stdout)


def origem(fx):
    return os.path.join(L.RAIZ, fx['arquivo'].replace('/', os.sep))


def recortar(item, destino):
    fx, ini = item['faixa'], float(item['ini'])
    fim = float(fx['fim'] or fx['duracao'])
    g = '%.2fdB' % float(fx.get('ganho') or 0)
    if item.get('seguinte'):
        sg = item['seguinte']
        d1 = min(SEG - 4, max(2.0, fim - ini))
        d2 = SEG - d1
        args = ['-y', '-ss', '%.2f' % ini, '-t', '%.2f' % d1, '-i', origem(fx), '-ss', '%.2f' % float(item['iniSeguinte']), '-t', '%.2f' % d2, '-i', origem(sg),
                '-filter_complex', '[0:a]aformat=sample_rates=44100:channel_layouts=stereo,volume=%s[a0];[1:a]aformat=sample_rates=44100:channel_layouts=stereo,volume=%.2fdB[a1];'
                '[a0][a1]concat=n=2:v=0:a=1,afade=t=in:st=0:d=0.3,afade=t=out:st=%.2f:d=1.5[s]' % (g, float(sg.get('ganho') or 0), SEG - 1.5), '-map', '[s]']
    else:
        dur = min(SEG, max(4.0, fim - ini))
        args = ['-y', '-ss', '%.2f' % ini, '-t', '%.2f' % dur, '-i', origem(fx), '-map', '0:a:0',
                '-af', 'aformat=sample_rates=44100:channel_layouts=stereo,volume=%s,afade=t=in:st=0:d=0.8,afade=t=out:st=%.2f:d=1.5' % (g, max(0.5, dur - 1.5))]
    args += ['-vn', '-map_metadata', '-1', '-c:a', 'libvorbis', '-q:a', '3', destino]
    rc, err = L.roda_ffmpeg(args)
    if rc != 0 or not os.path.exists(destino):
        raise RuntimeError('ffmpeg falhou em %s: %s' % (destino, err[-600:]))


def credito(fx):
    obra = fx['obra'] + (', ' + fx['movimento'] if fx.get('movimento') else '')
    return '%s — %s' % (obra, fx['compositor'])


def main():
    arrumar_antigas()
    lista = escolhas()
    saida = []
    for item in lista:
        nome = item['nome'] + '.ogg'
        destino = os.path.join(PASTA, nome)
        reg = {'arquivo': nome, 'rotulo': item['rotulo'], 'ctx': item['ctx'], 'pal': item.get('pal')}
        if item.get('sintetizador'):
            fonte = os.path.join(SINT, 'serafim_limiar_i0.95.wav') if item['ctx'] == 'serafim' else None
            if not fonte or not os.path.exists(fonte):
                print('-- %-28s sem gravação e sem renderização do sintetizador: fica sem amostra' % item['nome'])
                continue
            rc, err = L.roda_ffmpeg(['-y', '-t', '%.2f' % SEG, '-i', fonte, '-af', 'afade=t=out:st=%.2f:d=1.5' % (SEG - 1.5), '-c:a', 'libvorbis', '-q:a', '3', destino])
            if rc != 0:
                raise RuntimeError(err[-400:])
            reg.update(faixa='Tema do Serafim (o Triságio), gerado no navegador pelo sintetizador do jogo', sintetizador=True)
        else:
            recortar(item, destino)
            fx = item['faixa']
            txt = credito(fx)
            if item.get('seguinte'):
                txt = credito(fx) + ' → ' + credito(item['seguinte'])
            reg.update(faixa=txt, id=fx['id'], interprete=fx['interprete'], licenca=fx['licenca'], ini=round(float(item['ini']), 1), do_reino=item.get('doReino'))
        saida.append(reg)
        print('%-30s %-40s %s' % (item['nome'], reg.get('id', 'sintetizador'), reg['faixa'][:90]))
    with open(os.path.join(PASTA, 'amostras.json'), 'w', encoding='utf-8') as f:
        json.dump(saida, f, ensure_ascii=False, indent=1)
    print('%d amostras em %s' % (len(saida), PASTA))


main()
