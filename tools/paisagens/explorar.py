# -*- coding: utf-8 -*-
"""Explora candidatas no Commons e monta folhas de contato numeradas para a escolha a olho.

Uso: py -3 -I tools/paisagens/explorar.py <lote> [--n 12] [--todas] "q:<busca>" "c:<categoria>" "t:<File:titulo>" ...
  q:  busca no Commons (namespace File)
  c:  arquivos de uma categoria
  t:  um arquivo pelo título
Saída: DL/folhas/<lote>_<k>.jpg (20 por folha) e DL/lotes/<lote>.json; imprime o índice
(número, dimensões, licença, autor, título). Só entram arquivos com licença PD/CC0 conferida
nas predefinições da página, a menos que se passe --todas (aí a licença aparece no índice)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_paisagens as L  # noqa: E402
from PIL import Image, ImageDraw, ImageFont  # noqa: E402

sys.stdout.reconfigure(encoding='utf-8')


def main(argv):
    lote = argv[0]
    n = 12
    todas = '--todas' in argv
    sem_folha = '--sem-folha' in argv
    args = [a for a in argv[1:] if a not in ('--todas', '--sem-folha')]
    if '--n' in args:
        i = args.index('--n')
        n = int(args[i + 1])
        args = args[:i] + args[i + 2:]
    titulos = []
    for a in args:
        tipo, _, val = a.partition(':')
        if tipo == 'q':
            try:
                ts = L.busca_com_info(val, limite=max(n * 2, 20))
            except RuntimeError:  # busca ocupada: tenta a busca simples
                ts = L.busca(val, limite=max(n * 2, 20))
        elif tipo == 'c':
            ts = L.categoria(val, limite=400)
        elif tipo == 'cf':
            # categoria filtrada por palavras no título (a lista de categoria não passa pela busca, que anda estrangulada)
            cat, _, kws = val.partition('|')
            kws = [k.strip().lower() for k in kws.split(',') if k.strip()]
            ts = [t for t in L.categoria(cat, limite=2000) if not kws or any(k in t.lower() for k in kws)]
        elif tipo == 'm':
            q, _, ty = val.partition('|')
            ts = L.cma_busca(q, limite=max(n * 2, 20), **({'type': ty} if ty else {}))
        elif tipo == 'a':
            ts = L.aic_busca(val, limite=max(n * 2, 20))
        elif tipo == 't':
            ts = [val if val.startswith('File:') else 'File:' + val]
        else:
            continue
        ts = [t for t in ts if t not in titulos]
        # pré-filtro barato pelo nome
        ts = [t for t in ts if not t.lower().endswith(('.pdf', '.djvu', '.svg', '.webm', '.ogv', '.gif', '.tif.jpg'))]
        meta = L.info_qualquer(ts[:max(n * 3, 30)]) if ts else {}
        k = 0
        for t in ts:
            v = meta.get(t)
            if not v:
                continue
            ok, rot = L.licenca(v)
            if not ok and not todas:
                continue
            if not (v.get('mime') or '').startswith('image/') or (v.get('mime') or '').endswith('svg+xml'):
                continue
            if (v.get('w') or 0) <= 1280:
                continue
            titulos.append(t)
            k += 1
            if k >= n:
                break
    meta = L.info_qualquer(titulos)
    try:
        fonte = ImageFont.truetype('arialbd.ttf', 15)
        fonte_p = ImageFont.truetype('arial.ttf', 12)
    except Exception:
        fonte = fonte_p = ImageFont.load_default()
    reg = []
    por = 20
    for f0 in range(0, 0 if sem_folha else len(titulos), por):
        grupo = titulos[f0:f0 + por]
        cw, ch = 330, 250
        folha = Image.new('RGB', (cw * 4, (ch + 34) * ((len(grupo) + 3) // 4)), (20, 18, 16))
        d = ImageDraw.Draw(folha)
        for j, t in enumerate(grupo):
            v = meta[t]
            idx = f0 + j
            x, y = (j % 4) * cw, (j // 4) * (ch + 34)
            try:
                arq = L.baixar(v, 330, L.MINI)
                im = L.abrir(arq)
                im.thumbnail((cw - 6, ch - 6))
                folha.paste(im, (x + (cw - im.width) // 2, y + (ch - im.height) // 2))
            except Exception as e:  # miniatura que falha vira um quadro vazio
                d.text((x + 10, y + 100), 'erro: %s' % str(e)[:40], fill=(255, 80, 80), font=fonte_p)
            d.rectangle([x + 2, y + 2, x + 34, y + 22], fill=(0, 0, 0))
            d.text((x + 5, y + 4), str(idx), fill=(255, 230, 0), font=fonte)
            nome = t[5:][:52]
            d.text((x + 4, y + ch + 2), nome, fill=(220, 210, 190), font=fonte_p)
            d.text((x + 4, y + ch + 17), '%dx%d %s' % (v.get('w') or 0, v.get('h') or 0, (v.get('autor') or '')[:34]), fill=(150, 140, 125), font=fonte_p)
        out = os.path.join(L.FOLHAS, '%s_%d.jpg' % (lote, f0 // por))
        folha.save(out, quality=82)
        print('FOLHA', out)
    for i, t in enumerate(titulos):
        v = meta[t]
        ok, rot = L.licenca(v)
        reg.append({'i': i, 'titulo': t, 'w': v.get('w'), 'h': v.get('h'), 'lic': rot, 'autor': v.get('autor'), 'data': v.get('data')})
        print('%3d %5dx%-5d %s%-4s %s | %s | %s' % (i, v.get('w') or 0, v.get('h') or 0, '+' if (v.get('w') or 0) > 1920 else ' ', 'ok' if ok else 'NAO', t[5:], (v.get('autor') or '')[:40], (v.get('data') or '')[:20]))
    with open(os.path.join(L.LOTES, lote + '.json'), 'w', encoding='utf-8') as f:
        json.dump(reg, f, ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main(sys.argv[1:])
