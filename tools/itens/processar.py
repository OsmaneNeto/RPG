# -*- coding: utf-8 -*-
"""Cartão de item: o objeto do museu sobre um cartão escuro com vinheta (PIL + numpy + scipy).

  recorte : fundo de estúdio liso -> o objeto sai pela textura e pela cor do fundo, com borda suave e sombra
  vinheta : fundo com textura (ou recorte ruim) -> a foto inteira se funde no cartão pelas bordas
A cor do objeto nunca muda (nada de inverter, dessaturar ou tingir). Saída: JPEG quadrado, até ~250 KB.
"""
import io
import os

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi

Image.MAX_IMAGE_PIXELS = 300_000_000
LADO = 720
LIMITE_KB = 240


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
    if not crop:
        return im
    w, h = im.size
    x0, y0, x1, y1 = crop
    return im.crop((int(round(x0 * w)), int(round(y0 * h)), int(round(x1 * w)), int(round(y1 * h))))


def cartao_fundo(lado=LADO, semente=7):
    """Cartão escuro e quente, mais claro no meio, com vinheta e um grão leve (evita faixas no JPEG)."""
    y, x = np.mgrid[0:lado, 0:lado].astype(np.float32)
    c = (lado - 1) / 2
    r = np.sqrt(((x - c) / c) ** 2 + ((y - c * 0.92) / c) ** 2)
    t = np.clip(1 - r / 1.25, 0, 1) ** 1.6
    escuro = np.array([13, 11, 10], np.float32)
    meio = np.array([46, 38, 32], np.float32)
    rgb = escuro + (meio - escuro) * t[..., None]
    rng = np.random.default_rng(semente)
    rgb += rng.normal(0, 1.4, (lado, lado, 1)).astype(np.float32)
    return rgb


def mascara_fundo(im, tol=None, liso=None, vazar=False):
    """Máscara do objeto (True) numa foto de estúdio de fundo liso. Devolve (máscara, confiança 0-1)."""
    a = np.asarray(im, dtype=np.float32)
    h, w = a.shape[:2]
    lum = a[..., 0] * 0.299 + a[..., 1] * 0.587 + a[..., 2] * 0.114
    b = max(3, int(min(h, w) * 0.02))
    borda = np.concatenate([a[:b].reshape(-1, 3), a[-b:].reshape(-1, 3), a[:, :b].reshape(-1, 3), a[:, -b:].reshape(-1, 3)])
    ref = np.median(borda, axis=0)
    dref = np.sqrt(((borda - ref) ** 2).sum(axis=1))
    mu = ndi.uniform_filter(lum, 5)
    sd = np.sqrt(np.maximum(ndi.uniform_filter(lum ** 2, 5) - mu ** 2, 0))
    gm = np.hypot(ndi.sobel(ndi.gaussian_filter(lum, 1.0), 1), ndi.sobel(ndi.gaussian_filter(lum, 1.0), 0))
    bsd = np.concatenate([sd[:b].ravel(), sd[-b:].ravel(), sd[:, :b].ravel(), sd[:, -b:].ravel()])
    bgm = np.concatenate([gm[:b].ravel(), gm[-b:].ravel(), gm[:, :b].ravel(), gm[:, -b:].ravel()])
    lim_sd = liso or max(2.4, np.percentile(bsd, 95) * 1.3)
    lim_gm = max(22.0, np.percentile(bgm, 95) * 1.3)
    # cor: perto da cor do fundo, com folga para o degradê do estúdio
    dist = np.sqrt(((a - ref) ** 2).sum(axis=2))
    lim_cor = tol or max(26.0, np.percentile(dref, 97) * 1.6)
    cand = (sd < lim_sd) & (gm < lim_gm) & (dist < lim_cor * 2.2)
    sem = np.zeros_like(cand)
    sem[:2], sem[-2:], sem[:, :2], sem[:, -2:] = True, True, True, True
    fundo = ndi.binary_propagation(sem & cand, mask=cand)
    # o que é quase a cor do fundo e encosta no fundo também é fundo (sombra rala, poeira)
    perto = dist < lim_cor * 0.8
    fundo = ndi.binary_propagation(fundo, mask=fundo | (perto & (sd < lim_sd * 2)))
    # o fundo que ficou preso dentro do objeto (miolo de um colar, alça de jarro, aros de um punho) também sai
    if vazar:
        bur, nb = ndi.label(cand & ~fundo)
        if nb:
            tam_b = ndi.sum(cand & ~fundo, bur, range(1, nb + 1))
            med = ndi.median(dist, bur, range(1, nb + 1))
            minimo = max(60, 0.0015 * h * w)
            for i in range(nb):
                if tam_b[i] >= minimo and med[i] < lim_cor * 1.1:
                    fundo |= bur == (i + 1)
    m = ~fundo
    m = ndi.binary_opening(m, iterations=2)
    m = ndi.binary_closing(m, iterations=2)
    lab, n = ndi.label(m)
    if n == 0:
        return None, 0.0
    tam = ndi.sum(m, lab, range(1, n + 1))
    m = np.isin(lab, [i + 1 for i, s in enumerate(tam) if s >= 0.06 * tam.max()])
    # confiança: borda do quadro limpa, objeto nem minúsculo nem tomando tudo, fundo realmente liso
    frac = m.mean()
    toca = np.concatenate([m[0], m[-1], m[:, 0], m[:, -1]]).mean()
    conf = 1.0
    if frac < 0.02 or frac > 0.88:
        conf *= 0.2
    if toca > 0.08:
        conf *= 0.5
    if np.percentile(bsd, 50) > 6:  # borda com textura: não é fundo de estúdio
        conf *= 0.4
    return m, conf


def _rgba_objeto(im, m, pena=0.8, faixa=5):
    """Objeto recortado com borda limpa: na faixa da borda, a opacidade cai onde a cor se parece com o fundo
    vizinho (tira o halo claro do estúdio sem comer o objeto)."""
    a = np.asarray(im, dtype=np.float32)
    dt, (iy, ix) = ndi.distance_transform_edt(m, return_indices=True)
    dloc = np.sqrt(((a - a[iy, ix]) ** 2).sum(axis=2))
    alfa = m.astype(np.float32)
    fm = m & (dt <= faixa)
    alfa[fm] = np.clip((dloc[fm] - 10) / 38, 0, 1) * np.clip(dt[fm] / 2.0, 0.35, 1)
    alfa = np.clip(ndi.gaussian_filter(alfa, pena) * ndi.binary_dilation(m, iterations=1), 0, 1)
    ys, xs = np.nonzero(m)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    # objeto cortado pela foto (lâmina que sai do quadro): some aos poucos em vez de acabar reto
    H, W = m.shape
    fy, fx = max(8, int((y1 - y0) * 0.14)), max(8, int((x1 - x0) * 0.14))
    yy = np.arange(H, dtype=np.float32)[:, None]
    xx = np.arange(W, dtype=np.float32)[None, :]
    if m[-3:].any():
        alfa *= np.clip((H - 1 - yy) / fy, 0, 1)
    if m[:3].any():
        alfa *= np.clip(yy / fy, 0, 1)
    if m[:, -3:].any():
        alfa *= np.clip((W - 1 - xx) / fx, 0, 1)
    if m[:, :3].any():
        alfa *= np.clip(xx / fx, 0, 1)
    pad = 6
    y0, x0 = max(0, y0 - pad), max(0, x0 - pad)
    y1, x1 = min(a.shape[0], y1 + pad), min(a.shape[1], x1 + pad)
    out = np.dstack([a, alfa[..., None] * 255])[y0:y1, x0:x1]
    return Image.fromarray(out.clip(0, 255).astype(np.uint8), 'RGBA')


def _assentar(obj, lado, ocupa, sombra=0.55, sobe=0.03):
    """Põe o objeto RGBA (já girado) no cartão: escala para caber em `ocupa` do lado, sombra macia embaixo."""
    w, h = obj.size
    k = (lado * ocupa) / max(w, h)
    obj = obj.resize((max(1, int(round(w * k))), max(1, int(round(h * k)))), Image.LANCZOS)
    if k > 1.05:
        rgb, al = obj.convert('RGB'), obj.getchannel('A')
        rgb = rgb.filter(ImageFilter.UnsharpMask(radius=1.0, percent=45, threshold=2))
        obj = Image.merge('RGBA', (*rgb.split(), al))
    base = cartao_fundo(lado)
    W, H = obj.size
    x = (lado - W) // 2
    y = int((lado - H) / 2 - lado * sobe)
    al = np.zeros((lado, lado), np.float32)
    al[y:y + H, x:x + W] = np.asarray(obj.getchannel('A'), np.float32) / 255
    if sombra:
        sh = ndi.gaussian_filter(np.roll(al, int(lado * 0.018), axis=0), lado * 0.018)
        base = base * (1 - sombra * np.clip(sh, 0, 1)[..., None])
    cor = np.zeros((lado, lado, 3), np.float32)
    cor[y:y + H, x:x + W] = np.asarray(obj.convert('RGB'), np.float32)
    out = base * (1 - al[..., None]) + cor * al[..., None]
    return Image.fromarray(out.clip(0, 255).astype(np.uint8), 'RGB')


def _vinheta(im, lado, ocupa=0.94, pena=0.16):
    """A foto inteira (fundo com textura) se funde no cartão escuro pelas bordas."""
    w, h = im.size
    k = (lado * ocupa) / max(w, h)
    im = im.resize((max(1, int(round(w * k))), max(1, int(round(h * k)))), Image.LANCZOS)
    W, H = im.size
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    fx = np.clip(np.minimum(xx, W - 1 - xx) / (pena * W), 0, 1)
    fy = np.clip(np.minimum(yy, H - 1 - yy) / (pena * H), 0, 1)
    s = lambda t: t * t * (3 - 2 * t)
    al = s(fx) * s(fy)
    base = cartao_fundo(lado)
    x, y = (lado - W) // 2, (lado - H) // 2
    a = np.asarray(im, np.float32)
    reg = base[y:y + H, x:x + W]
    base[y:y + H, x:x + W] = reg * (1 - al[..., None]) + a * al[..., None]
    return Image.fromarray(base.clip(0, 255).astype(np.uint8), 'RGB')


def jpeg_limite(im, arq, limite_kb=LIMITE_KB, q0=88, qmin=60):
    q = q0
    while True:
        b = io.BytesIO()
        im.save(b, 'JPEG', quality=q, optimize=True, progressive=True, subsampling=0 if q >= 84 else 2)
        if b.tell() <= limite_kb * 1024 or q <= qmin:
            break
        q -= 4
    os.makedirs(os.path.dirname(arq), exist_ok=True)
    with open(arq, 'wb') as f:
        f.write(b.getvalue())
    return b.tell(), q


def _pad(im, frac):
    """Alarga a foto repetindo a borda (objeto que enche o quadro ganha fundo em volta para o recorte)."""
    a = np.asarray(im)
    p = int(max(im.size) * frac)
    return Image.fromarray(np.pad(a, ((p, p), (p, p), (0, 0)), mode='edge'))


def cartao(src, arq, crop=None, modo=None, rot=None, ocupa=None, tol=None, liso=None, pad=0, vazar=False, lado=LADO):
    """Gera o cartão. modo: None (automático) | 'recorte' | 'vinheta'. rot: graus (anti-horário), None (não gira) ou
    'auto' (objeto comprido, como espada e lança, vai para a diagonal). Devolve dict com o que foi feito."""
    im = caixa(abrir(src), crop)
    # trabalha num tamanho razoável (a máscara não precisa de 6000 px)
    k = 1400 / max(im.size)
    if k < 1:
        im = im.resize((int(im.width * k), int(im.height * k)), Image.LANCZOS)
    if pad:
        im = _pad(im, pad)
    feito = {'modo': None, 'rot': 0}
    m, conf = (None, 0.0)
    if modo != 'vinheta':
        m, conf = mascara_fundo(im, tol=tol, liso=liso, vazar=vazar)
    if m is not None and (modo == 'recorte' or conf >= 0.35):
        obj = _rgba_objeto(im, m)
        w, h = obj.size
        r = max(w, h) / max(1, min(w, h))
        ang = ((-45 if h >= w else 45) if r > 2.4 else 0) if rot == 'auto' else (rot or 0)
        if ang:
            obj = obj.rotate(ang, resample=Image.BICUBIC, expand=True)
            bb = obj.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
            if bb:
                obj = obj.crop(bb)
        oc = ocupa or (0.9 if ang else 0.8)
        out = _assentar(obj, lado, oc)
        feito.update(modo='recorte', rot=ang, conf=round(conf, 2))
    else:
        out = _vinheta(im, lado, ocupa=ocupa or 0.94)
        feito.update(modo='vinheta', conf=round(conf, 2))
    kb, q = jpeg_limite(out, arq)
    feito.update(kb=round(kb / 1024), q=q)
    return feito
