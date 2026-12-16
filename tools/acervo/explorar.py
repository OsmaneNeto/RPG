# -*- coding: utf-8 -*-
"""Exploração dos acervos e folhas de contato para a curadoria.

  py -3 -I tools/acervo/explorar.py subcats "Category:Gustave Doré"
  py -3 -I tools/acervo/explorar.py arquivos "Category:..." [limite]
  py -3 -I tools/acervo/explorar.py busca "texto" [limite]
  py -3 -I tools/acervo/explorar.py prefixo "Paradise Lost"
  py -3 -I tools/acervo/explorar.py met "texto" [limite]
  py -3 -I tools/acervo/explorar.py cma "texto" [limite]
  py -3 -I tools/acervo/explorar.py lote <nome> <ref> [<ref> ...]       (acrescenta refs a um lote)
  py -3 -I tools/acervo/explorar.py folha <nome> [por_folha]           (folhas de contato numeradas)

refs: c:File:Nome.jpg | c:Category:Nome (todos os arquivos) | met:123 | cma:456 | metq:texto | cmaq:texto | cq:texto
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_acervo as L  # noqa: E402

LOTES = os.path.join(L.DL, 'lotes')
FOLHAS = os.path.join(L.DL, 'folhas')
MINI = os.path.join(L.RAW, 'mini')
os.makedirs(LOTES, exist_ok=True)
os.makedirs(FOLHAS, exist_ok=True)


def info_ref(ref):
    """ref -> info (dict) ou None; para Commons, também exige licença aceita."""
    if ref.startswith('c:'):
        t = ref[2:]
        i = L.c_info([t]).get(t)
        return i
    if ref.startswith('met:'):
        return L.met_info(ref[4:])
    if ref.startswith('cma:'):
        oid = ref[4:]
        for f in os.listdir(L.META):
            pass
        return CMA_CACHE.get(oid)
    return None


CMA_CACHE = {}


def expandir(refs, limite=200):
    out = []
    for r in refs:
        if r.startswith('c:Category:'):
            out += ['c:' + t for t in L.c_categoria(r[2:], limite=limite)]
        elif r.startswith('cq'):
            import re as _re
            m = _re.match(r'cq(\d*):(.*)', r)
            n = int(m.group(1) or 24)
            out += ['c:' + t for t in L.c_busca(m.group(2), limite=n)][:n]
        elif r.startswith('metq'):
            import re as _re
            m = _re.match(r'metq(\d*)(?:\+(\d+))?(?:@(\d+))?:(.*)', r)
            n = int(m.group(1) or 40)
            extra = {'departmentId': m.group(3)} if m.group(3) else {}
            if m.group(2):
                extra['offset'] = int(m.group(2))
            ids = L.met_busca(m.group(4), limite=n, **extra)
            ok = 0
            for i in ids:
                if L.met_info(i):
                    out.append('met:%s' % i)
                    ok += 1
        elif r.startswith('cmaq:'):
            for d in L.cma_busca(r[5:], limite=min(limite, 100)):
                CMA_CACHE[str(d['id'])] = d
                out.append('cma:%s' % d['id'])
        else:
            out.append(r)
    return out


def carregar_lote(nome):
    arq = os.path.join(LOTES, nome + '.json')
    if os.path.exists(arq):
        with open(arq, encoding='utf-8') as f:
            return json.load(f)
    return []


def salvar_lote(nome, itens):
    with open(os.path.join(LOTES, nome + '.json'), 'w', encoding='utf-8') as f:
        json.dump(itens, f, ensure_ascii=False, indent=0)


def infos_lote(itens):
    """Resolve todas as infos (Commons em lote)."""
    cs = [i['ref'][2:] for i in itens if i['ref'].startswith('c:')]
    ci = L.c_info(cs) if cs else {}
    out = []
    for it in itens:
        r = it['ref']
        if r.startswith('c:'):
            inf = ci.get(r[2:])
        elif r.startswith('met:'):
            try:
                inf = L.met_info(r[4:])
            except Exception as e:
                print('met erro', r, e)
                inf = None
        elif r.startswith('cma:'):
            inf = it.get('info')
        else:
            inf = None
        out.append(inf)
    return out


def main():
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    a = [x.encode('latin-1', 'backslashreplace').decode('unicode_escape') if '\\u' in x else x for x in sys.argv[1:]]
    cmd = a[0]
    if cmd == 'subcats':
        for t in L.c_categoria(a[1], tipo='subcat'):
            print(t)
        fs = L.c_categoria(a[1])
        print('-- %d arquivos' % len(fs))
        for t in fs[:int(a[2]) if len(a) > 2 else 15]:
            print('  ', t)
    elif cmd == 'arquivos':
        for t in L.c_categoria(a[1], limite=int(a[2]) if len(a) > 2 else 500):
            print(t)
    elif cmd == 'busca':
        for t in L.c_busca(a[1], limite=int(a[2]) if len(a) > 2 else 50):
            print(t)
    elif cmd == 'prefixo':
        r = L.c_api(action='query', list='allcategories', acprefix=a[1], aclimit=100)
        for c in r['query']['allcategories']:
            print(c.get('category') or c.get('*'))
    elif cmd == 'met':
        ids = L.met_busca(a[1], limite=int(a[2]) if len(a) > 2 else 40)
        for i in ids:
            inf = L.met_info(i)
            if inf:
                print('met:%s | %s | %s | %s' % (i, inf['titulo'][:70], inf['autor'][:30], inf['data']))
    elif cmd == 'cma':
        for d in L.cma_busca(a[1], limite=int(a[2]) if len(a) > 2 else 40):
            print('cma:%s | %s | %s | %s' % (d['id'], d['titulo'][:70], d['autor'][:40], d['data']))
    elif cmd == 'lote':
        nome = a[1]
        itens = carregar_lote(nome)
        tem = {i['ref'] for i in itens}
        novos = expandir(a[2:])
        for r in novos:
            if r in tem:
                continue
            it = {'ref': r}
            if r.startswith('cma:'):
                it['info'] = CMA_CACHE.get(r[4:])
            itens.append(it)
            tem.add(r)
        salvar_lote(nome, itens)
        print('%s: %d itens' % (nome, len(itens)))
    elif cmd == 'folha':
        folha(a[1], int(a[2]) if len(a) > 2 else 30)
    else:
        print(__doc__)


def folha(nome, por=30):
    from PIL import Image, ImageDraw, ImageFont
    itens = carregar_lote(nome)
    infos = infos_lote(itens)
    validos = []
    lic_ruim = []
    for k, (it, inf) in enumerate(zip(itens, infos)):
        if not inf:
            continue
        if it['ref'].startswith('c:') and not L.lic_ok(inf.get('licenca')):
            lic_ruim.append((k, inf.get('licenca'), it['ref'][:90]))
            continue
        if it['ref'].startswith('c:') and (inf.get('mime') or '').split('/')[-1] not in ('jpeg', 'png', 'tiff', 'gif', 'webp'):
            continue
        validos.append((k, it, inf))
    # miniaturas
    for k, it, inf in validos:
        try:
            if it['ref'].startswith('c:'):
                inf['_mini'] = L.baixar_commons(inf, 250, MINI, L.chave_de(it['ref']) + '_m', original=False, pausas=2)
            else:
                inf['_mini'] = L.baixar(inf.get('thumb'), MINI, L.chave_de(it['ref']) + '_m', minimo=0.25)
        except Exception as e:
            print('falha mini', k, e)
    try:
        fonte = ImageFont.truetype('arial.ttf', 15)
    except Exception:
        fonte = ImageFont.load_default()
    cel = 220
    col = 6
    paginas = [validos[i:i + por] for i in range(0, len(validos), por)]
    indice = []
    for pi, pg in enumerate(paginas):
        lin = (len(pg) + col - 1) // col
        im = Image.new('RGB', (col * cel, lin * (cel + 22)), (30, 30, 30))
        d = ImageDraw.Draw(im)
        for j, (k, it, inf) in enumerate(pg):
            x, y = (j % col) * cel, (j // col) * (cel + 22)
            try:
                t = Image.open(inf['_mini'])
                t.thumbnail((cel - 6, cel - 6))
                if t.mode != 'RGB':
                    t = t.convert('RGB')
                im.paste(t, (x + (cel - t.width) // 2, y + (cel - t.height) // 2))
                tam = '%dx%d' % (inf.get('w') or 0, inf.get('h') or 0) if inf.get('w') else ''
            except Exception as e:
                tam = 'ERRO'
            d.text((x + 4, y + cel + 2), '%d %s' % (k, tam), fill=(255, 220, 120), font=fonte)
            indice.append('%d\t%s\t%s\t%s\t%s' % (k, it['ref'][:110], (inf.get('autor') or '')[:40], (inf.get('data') or '')[:30], inf.get('licenca')))
        arq = os.path.join(FOLHAS, '%s_%d.jpg' % (nome, pi))
        im.save(arq, quality=82)
        print('folha', arq)
    with open(os.path.join(FOLHAS, nome + '_indice.txt'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(indice))
    if lic_ruim:
        print('licença recusada:', len(lic_ruim))
        for x in lic_ruim[:10]:
            print('  ', x)


if __name__ == '__main__':
    main()
