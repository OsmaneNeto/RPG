# -*- coding: utf-8 -*-
"""Baixa as candidatas escolhidas, reconfere a licenca na pagina do item, grava em assets/acervo_cc0/
e regrava tools/acervo_cc0_manifest.json (valido) a cada item.

Uso: py -3 -I tools/cc0/finalizar.py <modulo_escolhas>
O modulo define ESCOLHAS = [ { 'g': grupo, 'i': indice_na_folha, 'nome': 'arquivo_sem_ext', 'ids': [...],
                               'obs': 'recorte...', 'titulo': opcional, 'autor': opcional, 'ano': opcional }, ... ]
"""
import importlib
import io
import json
import os
import re
import sys
import urllib.parse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_cc0 as L
import fontes as F
from PIL import Image

Image.MAX_IMAGE_PIXELS = 400_000_000
CAND = os.path.join(L.DL, 'cand')
LADO = 1600
os.makedirs(L.SAIDA, exist_ok=True)


def wikitext_licenca(titulo_arquivo):
    """Le o wikitexto da pagina do arquivo e devolve (templates de licenca, tem_cc_by)."""
    u = 'https://commons.wikimedia.org/w/index.php?' + urllib.parse.urlencode({'title': titulo_arquivo, 'action': 'raw'})
    t = L.get(u)
    tpl, ruim = [], []
    for m in re.finditer(r'\{\{([^{}]*)\}\}', t):
        x = re.sub(r'\s+', ' ', m.group(1)).strip()
        nome = x.split('|')[0].strip().lower()
        if re.search(r'(?i)\b(cc-by|gfdl|cc-by-sa|attribution)', x):
            ruim.append(x[:120])
        elif re.match(r'(pd\b|pd-|licensed-pd|public domain|cc-zero|cc0|anonymous-eu|pdm)', nome) or re.search(r'(?i)\b(lizenz|license|licence)\s*=\s*(pd|cc0|cc-zero)', x):
            tpl.append(x[:90])
    return tpl, ruim


def pagina_ok(c):
    """Reconfere a licenca no registro do item. Devolve (ok, prova)."""
    if c['fonte'] == 'commons':
        tpl, ruim = wikitext_licenca(c['arquivo_commons'])
        if ruim:
            return False, 'licenca duvidosa: a pagina tambem traz CC-BY/GFDL (ex.: foto da reproducao): {{%s}}' % '}} {{'.join(ruim[:3])
        if not tpl:
            return False, 'sem template de dominio publico/CC0 no wikitexto da pagina'
        return True, c['prova'] + ' | wikitexto da pagina: {{' + '}} {{'.join(tpl[:4]) + '}}'
    if c['fonte'] == 'met':
        oid = c['chave'].split(':')[1]
        o = L.jget('%s/v1/objects/%s' % (F.MET, oid), cache=False)
        return bool(o.get('isPublicDomain')), 'Met Open Access, registro do objeto %s (%s): "isPublicDomain": %s; o Met dedica em CC0 as imagens de obras em dominio publico' % (oid, c['pagina'], str(o.get('isPublicDomain')).lower())
    if c['fonte'] == 'aic':
        oid = c['chave'].split(':')[1]
        o = L.jget('https://api.artic.edu/api/v1/artworks/%s?fields=id,is_public_domain,copyright_notice' % oid, cache=False, headers=F.AIC_H)
        d = o.get('data', {})
        return bool(d.get('is_public_domain')), 'Art Institute of Chicago, registro da obra %s: "is_public_domain": %s; a pagina mostra "CC0 Public Domain Designation"' % (oid, str(d.get('is_public_domain')).lower())
    if c['fonte'] == 'cma':
        return c['licenca'] == 'CC0', c['prova']
    return False, 'fonte nao conferida'


def url_grande(c):
    if c['fonte'] == 'commons':
        w, h = c.get('w') or 0, c.get('h') or 0
        larg = 1920 if w >= h else 1280
        return F.commons_thumb_url(c, larg)
    return c.get('img') or c.get('thumb')


def gravar_img(bruto, destino):
    if not L.tipo_imagem(bruto[:16]):
        raise RuntimeError('download descartado: o cabecalho nao e de imagem (%r)' % bruto[:8])
    im = Image.open(io.BytesIO(bruto))
    im.load()
    if im.mode in ('P', 'RGBA', 'LA', 'CMYK', 'I;16', 'I', 'F', '1'):
        im = im.convert('RGB')
    if im.mode not in ('RGB', 'L'):
        im = im.convert('RGB')
    im.thumbnail((LADO, LADO), Image.LANCZOS)
    im.save(destino, 'JPEG', quality=84, optimize=True, progressive=True)
    return im.size


def main():
    mod = importlib.import_module(sys.argv[1])
    refazer = set(sys.argv[2].split(',')) if len(sys.argv) > 2 else set()
    man = L.ler_manifesto()
    por_arq = {m['arquivo']: m for m in man}
    for nome in refazer:
        a = 'assets/acervo_cc0/%s.jpg' % nome
        por_arq.pop(a, None)
        f = os.path.join(L.RAIZ, *a.split('/'))
        if os.path.exists(f):
            os.remove(f)
    rejeitados = []
    for e in mod.ESCOLHAS:
        dados = json.load(open(os.path.join(CAND, e['g'] + '.json'), encoding='utf-8'))
        c = dados['cands'][e['i']]
        arq_rel = 'assets/acervo_cc0/%s.jpg' % e['nome']
        destino = os.path.join(L.RAIZ, *arq_rel.split('/'))
        if arq_rel in por_arq and os.path.exists(destino):
            velhos = por_arq[arq_rel]['ids_sugeridos']
            por_arq[arq_rel]['ids_sugeridos'] = velhos + [x for x in e['ids'] if x not in velhos]
            if e.get('obs'):
                por_arq[arq_rel]['observacao'] = e['obs']
            continue
        try:
            ok, prova = pagina_ok(c)
        except Exception as ex:
            ok, prova = False, 'erro ao conferir: %s' % ex
        if not ok:
            print('REJEITADO (licenca)', e['nome'], c['pagina'], prova)
            rejeitados.append({'nome': e['nome'], 'pagina': c['pagina'], 'motivo': prova})
            continue
        try:
            bruto = L.get(url_grande(c), binario=True, cache=False, timeout=120)
            tam = gravar_img(bruto, destino)
        except Exception as ex:
            print('ERRO download', e['nome'], ex)
            continue
        item = {
            'arquivo': arq_rel, 'ids_sugeridos': e['ids'],
            'titulo': e.get('titulo') or c['titulo'], 'autor': e.get('autor') or c['autor'] or 'Autor desconhecido',
            'ano': e.get('ano') or c['ano'], 'licenca': c['licenca'], 'fonte': c['pagina'], 'prova': prova,
            'observacao': e.get('obs', ''), 'acervo': c['acervo'], 'url_imagem': c.get('img') or '', 'dimensoes': '%dx%d' % tam,
        }
        por_arq[arq_rel] = item
        man = list(por_arq.values())
        L.gravar_manifesto(man)
        print('ok', arq_rel, tam, os.path.getsize(destino) // 1024, 'KB')
    man = list(por_arq.values())
    L.gravar_manifesto(man)
    if rejeitados:
        rj = os.path.join(L.DL, 'rejeitados.json')
        ant = json.load(open(rj, encoding='utf-8')) if os.path.exists(rj) else []
        json.dump(ant + rejeitados, open(rj, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    tot = sum(os.path.getsize(os.path.join(L.SAIDA, f)) for f in os.listdir(L.SAIDA))
    print('manifesto: %d itens; pasta: %.1f MB' % (len(man), tot / 1048576))


if __name__ == '__main__':
    main()
