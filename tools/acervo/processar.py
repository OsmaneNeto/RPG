# -*- coding: utf-8 -*-
"""Recorte, redução e compressão das imagens do acervo (PIL + numpy + scipy).

  retrato: JPEG 320x400, rosto ou figura no terço de cima, até ~40 KB
  fundo:   JPEG 1280x560, até ~160 KB
  obra:    JPEG, maior lado 1600, até ~400 KB
  figura:  PNG com fundo transparente, ~520 px de altura, até ~120 KB.
           Estilo único do acervo: o papel sai pela luminosidade e o traço fica claro,
           cor de osso, sobre uma sombra escura translúcida na silhueta (lê bem no fundo
           escuro do jogo e sobre os fundos pintados).
"""
import io
import os

import numpy as np
from PIL import Image, ImageFilter, ImageOps
from scipy import ndimage as ndi

Image.MAX_IMAGE_PIXELS = 400_000_000

PASSOS = [250, 330, 500, 960, 1280, 1920, 3840]


def abrir(arq):
    im = Image.open(arq)
    im.load()
    if im.mode in ('P', 'LA', 'RGBA', 'PA'):
        fundo = Image.new('RGB', im.size, (255, 255, 255))
        rgba = im.convert('RGBA')
        fundo.paste(rgba, mask=rgba.split()[-1])
        im = fundo
    elif im.mode != 'RGB':
        im = im.convert('RGB')
    return im


def caixa(im, crop):
    """crop em frações (x0, y0, x1, y1) -> imagem recortada."""
    if not crop:
        return im
    w, h = im.size
    x0, y0, x1, y1 = crop
    return im.crop((int(round(x0 * w)), int(round(y0 * h)), int(round(x1 * w)), int(round(y1 * h))))


def encaixar(im, W, H, vy=0.2, vx=0.5):
    """Preenche WxH recortando o excesso (vy/vx: onde fica a janela no eixo que sobra)."""
    w, h = im.size
    alvo = W / H
    if w / h > alvo:  # largo demais: corta dos lados
        nw = int(round(h * alvo))
        x = int(round((w - nw) * vx))
        im = im.crop((x, 0, x + nw, h))
    else:
        nh = int(round(w / alvo))
        y = int(round((h - nh) * vy))
        im = im.crop((0, y, w, y + nh))
    return im.resize((W, H), Image.LANCZOS)


def jpeg_limite(im, arq, limite_kb, q0=82, qmin=45):
    q = q0
    while True:
        b = io.BytesIO()
        im.save(b, 'JPEG', quality=q, optimize=True, progressive=True, **({} if im.mode == 'L' else {'subsampling': 2 if q < 80 else 1}))
        if b.tell() <= limite_kb * 1024 or q <= qmin:
            break
        q -= 4
    os.makedirs(os.path.dirname(arq), exist_ok=True)
    with open(arq, 'wb') as f:
        f.write(b.getvalue())
    return b.tell(), q


def nitidez(im, r=0.8, p=60):
    return im.filter(ImageFilter.UnsharpMask(radius=r, percent=p, threshold=2))


def aparar(im, tol=14, frac_min=0.985):
    """Tira margens lisas (papel, passe-partout, fundo de estúdio uniforme) das bordas."""
    a = np.asarray(im.convert('L'), dtype=np.float32)
    h, w = a.shape
    ref = np.median(np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]]))

    def lisa(v):
        return (np.abs(v - ref) < tol).mean() >= frac_min
    t, b, l, r = 0, h, 0, w
    while t < h // 3 and lisa(a[t]):
        t += 1
    while b > 2 * h // 3 and lisa(a[b - 1]):
        b -= 1
    while l < w // 3 and lisa(a[:, l]):
        l += 1
    while r > 2 * w // 3 and lisa(a[:, r - 1]):
        r -= 1
    return im.crop((l, t, r, b))


def janela_objeto(im):
    """Escultura sobre fundo liso: acha a cabeça (topo da massa) e devolve a janela 4:5 em volta dela."""
    a = np.asarray(im.convert('RGB'), dtype=np.float32)
    h, w = a.shape[:2]
    cantos = np.concatenate([a[:8, :8].reshape(-1, 3), a[:8, -8:].reshape(-1, 3), a[-8:, :8].reshape(-1, 3), a[-8:, -8:].reshape(-1, 3)])
    ref = np.median(cantos, axis=0)
    dif = np.sqrt(((a - ref) ** 2).sum(axis=2))
    m = dif > max(18.0, np.percentile(dif, 40) * 0.8)
    m = ndi.binary_opening(m, iterations=2)
    lab, n = ndi.label(m)
    if n == 0:
        return None
    tam = ndi.sum(m, lab, range(1, n + 1))
    m = lab == (int(np.argmax(tam)) + 1)
    ys, xs = np.nonzero(m)
    top, bot = ys.min(), ys.max()
    alt = bot - top
    faixa = m[top:top + max(4, int(alt * 0.3))]
    cols = np.nonzero(faixa.any(axis=0))[0]
    if len(cols) == 0:
        return None
    cab_w = cols.max() - cols.min()
    cx = (cols.max() + cols.min()) / 2
    ww = min(w, max(cab_w * 1.32, alt * 0.38))
    hh = ww * 1.25
    y0 = max(0, top - hh * 0.05)
    if y0 + hh > h:
        y0 = max(0, h - hh)
        hh = min(hh, h)
        ww = hh / 1.25
    x0 = min(max(0, cx - ww / 2), max(0, w - ww))
    return (x0 / w, y0 / h, (x0 + ww) / w, min(1, (y0 + hh) / h))


_CASCADE = []


def rostos(im):
    from skimage import data
    from skimage.feature import Cascade
    if not _CASCADE:
        _CASCADE.append(Cascade(data.lbp_frontal_face_cascade_filename()))
    g = np.asarray(im.convert('L'), dtype=np.float64) / 255.0
    k = 600 / max(g.shape)
    small = im.convert('L').resize((max(1, int(im.width * k)), max(1, int(im.height * k))))
    g = np.asarray(small, dtype=np.float64) / 255.0
    det = _CASCADE[0].detect_multi_scale(img=g, scale_factor=1.15, step_ratio=1, min_size=(40, 40), max_size=(400, 400), min_neighbor_number=3)
    return [(d['c'] / k, d['r'] / k, d['width'] / k, d['height'] / k) for d in det]


def janela_rosto(im, face=None, zoom=2.7):
    fs = rostos(im)
    if not fs:
        return None
    if face is None:
        x, y, fw, fh = max(fs, key=lambda d: d[2] * d[3])
    else:  # retrato de grupo: o n-ésimo rosto, em ordem de leitura
        med = sorted(d[3] for d in fs)[len(fs) // 2]
        fs = sorted(fs, key=lambda d: (round(d[1] / med), d[0]))
        x, y, fw, fh = fs[face % len(fs)]
    w, h = im.size
    ww = min(w, fw * zoom)
    hh = ww * 1.25
    if hh > h:
        hh = h
        ww = hh / 1.25
    cx, cy = x + fw / 2, y + fh / 2
    x0 = min(max(0, cx - ww / 2), w - ww)
    y0 = min(max(0, cy - hh * 0.36), h - hh)
    return (x0 / w, y0 / h, (x0 + ww) / w, (y0 + hh) / h)


def retrato(src, crop, arq, vy=0.18, vx=0.5, cor=True, ajuste=None, modo=None, face=None, zoom=2.7):
    im = abrir(src)
    if crop:
        im = caixa(im, crop)
    elif modo == 'objeto':
        im = aparar(im)
        j = janela_objeto(im)
        if j:
            im = caixa(im, j)
    elif modo == 'rosto':
        im = aparar(im)
        j = janela_rosto(im, face, zoom)
        if j:
            im = caixa(im, j)
    elif modo == 'painel':
        im = aparar(im)
    elif modo == 'caixa':  # gravura de animal ou criatura sobre o papel: janela 4:5 em volta do traço
        im = aparar(im)
        q = 4
        t = tinta(im.resize((max(1, im.width // q), max(1, im.height // q))))
        b = ndi.binary_opening(t > 0.3, iterations=1)
        ys, xs = np.nonzero(b)
        if len(xs) > 50:
            x0, x1 = np.percentile(xs, 1) * q, np.percentile(xs, 99) * q
            y0, y1 = np.percentile(ys, 1) * q, np.percentile(ys, 99) * q
            bw, bh = x1 - x0, y1 - y0
            hh = min(im.height, bh * 1.12)
            ww = hh * 0.8
            if ww < bw * 0.6:  # muito larga: mostra a parte da cabeça (vx) com mais altura
                ww = min(im.width, bw * 0.6)
                hh = min(im.height, ww * 1.25)
            cx = x0 + bw * vx
            cy = (y0 + y1) / 2
            left = min(max(0, cx - ww / 2), max(0, im.width - ww))
            top = min(max(0, cy - hh / 2), max(0, im.height - hh))
            im = im.crop((int(left), int(top), int(left + ww), int(top + hh)))
            vx = 0.5
    elif modo == 'busto':  # gravura de figura de pé: o busto (cabeça e tronco) da figura
        im = aparar(im)
        t = tinta(im.resize((max(1, im.width // 4), max(1, im.height // 4))))
        b = ndi.binary_opening(t > 0.3, iterations=1)
        ys, xs = np.nonzero(b)
        if len(xs) > 50:
            x0, x1 = np.percentile(xs, 3) * 4, np.percentile(xs, 97) * 4
            y0 = np.percentile(ys, 1) * 4
            cx = (x0 + x1) / 2
            ww = min(im.width, max((x1 - x0) * 0.8, im.width * 0.35))
            hh = ww * 1.25
            top = max(0, y0 - hh * 0.04)
            left = min(max(0, cx - ww / 2), im.width - ww)
            im = im.crop((int(left), int(top), int(left + ww), int(min(im.height, top + hh))))
    im = encaixar(im, 320, 400, vy=vy, vx=vx)
    im = ajustar(im, ajuste)
    im = nitidez(im)
    return jpeg_limite(im, arq, 40)


def fundo(src, crop, arq, vy=0.35, vx=0.5, ajuste=None):
    im = caixa(abrir(src), crop)
    im = encaixar(im, 1280, 560, vy=vy, vx=vx)
    im = ajustar(im, ajuste)
    return jpeg_limite(im, arq, 160, q0=80)


def quase_cinza(im):
    a = np.asarray(im.resize((64, 64)), dtype=np.float32)
    return float(np.abs(a - a.mean(axis=2, keepdims=True)).mean()) < 6.0


def obra(src, crop, arq, ajuste=None, lado=1600):
    im = caixa(abrir(src), crop)
    w, h = im.size
    k = lado / max(w, h)
    if k < 1:
        im = im.resize((int(round(w * k)), int(round(h * k))), Image.LANCZOS)
    im = ajustar(im, ajuste)
    if quase_cinza(im):
        im = im.convert('L')
    while True:
        tam, q = jpeg_limite(im, arq, 400, q0=84, qmin=62)
        if tam <= 400 * 1024 or max(im.size) < 900:
            return tam, q, im.size
        im = im.resize((int(im.width * 0.9), int(im.height * 0.9)), Image.LANCZOS)


def ajustar(im, ajuste):
    """ajuste: dict com 'cinza' (0..1, dessatura), 'contraste', 'brilho', 'sepia'."""
    if not ajuste:
        return im
    from PIL import ImageEnhance
    if ajuste.get('autocontraste'):
        im = ImageOps.autocontrast(im, cutoff=ajuste['autocontraste'])
    if 'contraste' in ajuste:
        im = ImageEnhance.Contrast(im).enhance(ajuste['contraste'])
    if 'brilho' in ajuste:
        im = ImageEnhance.Brightness(im).enhance(ajuste['brilho'])
    if 'cor' in ajuste:
        im = ImageEnhance.Color(im).enhance(ajuste['cor'])
    if ajuste.get('flip'):
        im = ImageOps.mirror(im)
    return im


# ------------------------------------------------------------------ figuras
OSSO = np.array([236, 224, 200], dtype=np.float32)   # traço
SOMBRA = np.array([40, 34, 30], dtype=np.float32)    # sombra da silhueta (o claro do original vira penumbra)


def tinta(im, papel=None, preto=None, gama=0.85, canal=None):
    """Força do traço (0..1) pela luminosidade: o papel vira 0 e a tinta mais escura vira 1."""
    a = np.asarray(im.convert('RGB'), dtype=np.float32)
    if canal == 'max':
        lum = a.max(axis=2)
    elif canal == 'min':
        lum = a.min(axis=2)
    else:
        lum = a[..., 0] * 0.299 + a[..., 1] * 0.587 + a[..., 2] * 0.114
    if preto is None:
        preto = np.percentile(lum, 1.5)
    if papel == 'local':  # papel manchado ou tingido: estima o papel em volta de cada ponto
        k = max(15, int(min(lum.shape) * 0.06))
        bg = ndi.grey_closing(lum, size=(k, k))
        bg = ndi.gaussian_filter(bg, k / 3)
        bg = np.maximum(bg, np.percentile(lum, 50) * 0.8)
        t = (bg - lum) / np.maximum(20.0, bg - preto)
        return np.clip(t * 1.15, 0, 1) ** gama
    if papel is None:
        papel = np.percentile(lum, 88)
    t = (papel - lum) / max(8.0, papel - preto)
    t = np.clip(t, 0, 1) ** gama
    return t


def silhueta(t, limiar=0.28, fecho=7, minimo=0.004, manter=None, abrir_=1, rel=0.12):
    """Máscara da figura: traço engrossado, buracos fechados, só os pedaços grandes."""
    b = ndi.median_filter(t, 3) > limiar
    if abrir_:
        b = ndi.binary_opening(b, iterations=abrir_)
    b = ndi.binary_dilation(b, iterations=fecho)
    b = ndi.binary_fill_holes(b)
    b = ndi.binary_erosion(b, iterations=max(1, fecho - 2))
    lab, n = ndi.label(b)
    if n == 0:
        return b
    tam = ndi.sum(b, lab, index=range(1, n + 1))
    tot = b.size
    if manter:  # os N maiores
        ordem = np.argsort(tam)[::-1][:manter]
        ok = set(int(i) + 1 for i in ordem if tam[i] > minimo * tot)
    else:
        ok = set(int(i) + 1 for i, s in enumerate(tam) if s > max(minimo * tot, rel * tam.max()))
    return np.isin(lab, list(ok))


def figura_foto(im, arq, altura=520, limiar=24, limite_kb=120, liso_max=None, cor=False, tira_fundo=0):
    """Foto de objeto sobre fundo de estúdio liso (armadura, espada, múmia): recorta pelo contraste com o
    fundo e pinta o objeto em tons de osso (positivo), no mesmo par de cores das gravuras."""
    k = (altura * 1.25) / im.height
    if k < 1:
        im = im.resize((max(1, int(im.width * k)), max(1, int(im.height * k))), Image.LANCZOS)
    a = np.asarray(im.convert('RGB'), dtype=np.float32)
    h, w = a.shape[:2]
    borda = np.concatenate([a[:6].reshape(-1, 3), a[-6:].reshape(-1, 3), a[:, :6].reshape(-1, 3), a[:, -6:].reshape(-1, 3)])
    # fundo de estúdio é liso (mesmo com degradê): cresce o fundo a partir das bordas pelos pontos de pouca textura
    lum0 = a[..., 0] * 0.299 + a[..., 1] * 0.587 + a[..., 2] * 0.114
    mu = ndi.uniform_filter(lum0, 5)
    sd = np.sqrt(np.maximum(ndi.uniform_filter(lum0 ** 2, 5) - mu ** 2, 0))
    gx, gy = ndi.sobel(ndi.gaussian_filter(lum0, 1.0), 1), ndi.sobel(ndi.gaussian_filter(lum0, 1.0), 0)
    gm = np.hypot(gx, gy)
    bsd = np.concatenate([sd[:8].ravel(), sd[-8:].ravel(), sd[:, :8].ravel(), sd[:, -8:].ravel()])
    bgm = np.concatenate([gm[:8].ravel(), gm[-8:].ravel(), gm[:, :8].ravel(), gm[:, -8:].ravel()])
    if liso_max:
        liso = (sd < liso_max) & (gm < limiar)
    else:
        liso = (sd < max(2.6, np.percentile(bsd, 95) * 1.25)) & (gm < max(limiar, np.percentile(bgm, 95) * 1.25))
    sem = np.zeros_like(liso)
    sem[:3], sem[-3:], sem[:, :3], sem[:, -3:] = True, True, True, True
    fundo = ndi.binary_propagation(sem & liso, mask=liso)
    m = ~fundo
    m = ndi.binary_opening(m, iterations=2)
    m = ndi.binary_closing(m, iterations=3)
    m_aberto = m
    m = ndi.binary_fill_holes(m)
    # buracos que são o próprio fundo (entre as pernas, sob o braço): ficam vazados
    buracos, nb = ndi.label(m & ~m_aberto)
    if nb:
        cor_fundo = np.median(borda, axis=0)
        for i in range(1, nb + 1):
            r = buracos == i
            if r.sum() < 30:
                continue
            if np.linalg.norm(a[r].mean(axis=0) - cor_fundo) < 28 and liso[r].mean() > 0.6:
                m[r] = False
    if tira_fundo:  # fundo de estúdio cercado pela peça (entre pernas e base): sai pela cor
        cor_fundo = np.median(borda, axis=0)
        perto = (np.linalg.norm(a - cor_fundo, axis=2) < tira_fundo) & m
        perto = ndi.binary_opening(perto, iterations=2)
        lb, nl = ndi.label(perto)
        if nl:
            tl = ndi.sum(perto, lb, range(1, nl + 1))
            m &= ~np.isin(lb, [i + 1 for i, v in enumerate(tl) if v > 150])
    lab, n = ndi.label(m)
    if n == 0:
        raise ValueError('figura vazia')
    tam = ndi.sum(m, lab, range(1, n + 1))
    m = np.isin(lab, [i + 1 for i, s in enumerate(tam) if s >= 0.15 * tam.max()])
    m = ndi.binary_erosion(m, iterations=1)
    ms = ndi.gaussian_filter(m.astype(np.float32), 1.0)
    lum = a[..., 0] * 0.299 + a[..., 1] * 0.587 + a[..., 2] * 0.114
    dentro = lum[m]
    lo, hi = np.percentile(dentro, 2), np.percentile(dentro, 98)
    v = np.clip((lum - lo) / max(10.0, hi - lo), 0, 1) ** 0.9
    v = 0.12 + 0.88 * v
    rgb = a if cor else SOMBRA * (1 - v[..., None]) + OSSO * v[..., None]
    out = np.dstack([rgb, ms[..., None] * 255]).clip(0, 255).astype(np.uint8)
    img = Image.fromarray(out, 'RGBA')
    bb = img.getchannel('A').point(lambda x: 255 if x > 10 else 0).getbbox()
    img = img.crop(bb)
    kk = altura / img.height
    img = img.resize((max(1, int(round(img.width * kk))), altura), Image.LANCZOS)
    return png_limite(img, arq, limite_kb)


def figura(src, crop, arq, altura=520, papel=None, preto=None, gama=0.85, limiar=0.28, fecho=7,
           manter=None, sombra=0.72, canal=None, borda_limpa=True, minimo=0.004, inverter_fonte=False,
           limite_kb=120, recorte_extra=None, foto=False, liso_max=None, cor=False, limiar_foto=24, tira_fundo=0):
    im = caixa(abrir(src), crop)
    if foto:
        return figura_foto(im, arq, altura, limiar=limiar_foto, limite_kb=limite_kb, liso_max=liso_max, cor=cor, tira_fundo=tira_fundo)
    if inverter_fonte:
        im = ImageOps.invert(im)
    # trabalha numa escala próxima da final para o traço ficar firme
    k = (altura * 1.25) / im.height
    if k < 1:
        im = im.resize((max(1, int(im.width * k)), max(1, int(im.height * k))), Image.LANCZOS)
    t = tinta(im, papel, preto, gama, canal)
    if borda_limpa:  # as bordas costumam ter a margem do papel, a marca da chapa ou a moldura
        m = max(2, int(0.012 * min(t.shape)))
        t[:m, :] = 0
        t[-m:, :] = 0
        t[:, :m] = 0
        t[:, -m:] = 0
        H_, W_ = t.shape
        fy, fx = max(3, int(H_ * 0.1)), max(3, int(W_ * 0.1))
        for y in list(range(fy)) + list(range(H_ - fy, H_)):  # linhas retas compridas perto da borda
            if (t[y] > 0.3).mean() > 0.45:
                t[max(0, y - 2):y + 3, :] = 0
        for x in list(range(fx)) + list(range(W_ - fx, W_)):
            if (t[:, x] > 0.3).mean() > 0.45:
                t[:, max(0, x - 2):x + 3] = 0
    s = silhueta(t, limiar, fecho, minimo, manter)
    if cor:  # lâmina colorida: fora os retalhos de papel manchado (pequenos ou encostados na borda do recorte)
        lab, n = ndi.label(s)
        if n > 1:
            tam = ndi.sum(s, lab, range(1, n + 1))
            maior = int(np.argmax(tam)) + 1
            borda = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
            fica = [i + 1 for i, v in enumerate(tam) if i + 1 == maior or (v >= 0.3 * tam.max() and i + 1 not in borda)]
            s = np.isin(lab, fica)
    if recorte_extra is not None:
        s = s & recorte_extra(s.shape)
    s_suave = ndi.gaussian_filter(s.astype(np.float32), 1.2)
    t = t * (s_suave > 0.05)
    t[t < 0.08] = 0
    if cor:  # lâmina colorida: a figura inteira opaca, nas cores do original
        s_er = ndi.binary_erosion(s, iterations=max(1, int(round(0.004 * max(s.shape)))))
        alfa = np.clip(ndi.gaussian_filter(s_er.astype(np.float32), 0.9) * 1.5, 0, 1)
        rgb = np.asarray(im.convert('RGB'), dtype=np.float32)
    else:
        alfa = np.maximum(t, s_suave * sombra)
        # cor: sombra escura onde só há silhueta, osso onde há traço
        w = (t / np.maximum(alfa, 1e-4))[..., None]
        rgb = SOMBRA * (1 - w) + OSSO * w
    out = np.dstack([rgb, alfa[..., None] * 255]).clip(0, 255).astype(np.uint8)
    img = Image.fromarray(out, 'RGBA')
    bb = img.getchannel('A').point(lambda v: 255 if v > 10 else 0).getbbox()
    if not bb:
        raise ValueError('figura vazia')
    pad = 4
    bb = (max(0, bb[0] - pad), max(0, bb[1] - pad), min(img.width, bb[2] + pad), min(img.height, bb[3] + pad))
    img = img.crop(bb)
    kk = altura / img.height
    img = img.resize((max(1, int(round(img.width * kk))), altura), Image.LANCZOS)
    return png_limite(img, arq, limite_kb)


def png_limite(img, arq, limite_kb):
    os.makedirs(os.path.dirname(arq), exist_ok=True)
    for cores in (None, 255, 160, 96, 64, 48, 32, 24, 16):
        b = io.BytesIO()
        if cores is None:
            img.save(b, 'PNG', optimize=True)
        else:
            q = img.quantize(colors=cores, method=Image.FASTOCTREE, dither=Image.NONE)
            q.save(b, 'PNG', optimize=True)
        if b.tell() <= limite_kb * 1024:
            break
    if b.tell() > limite_kb * 1024:  # ainda grande: reduz a altura
        k = (limite_kb * 1024 / b.tell()) ** 0.5
        img2 = img.resize((max(1, int(img.width * k)), max(1, int(img.height * k))), Image.LANCZOS)
        b = io.BytesIO()
        img2.quantize(colors=48, method=Image.FASTOCTREE, dither=Image.NONE).save(b, 'PNG', optimize=True)
    with open(arq, 'wb') as f:
        f.write(b.getvalue())
    return b.tell(), cores
