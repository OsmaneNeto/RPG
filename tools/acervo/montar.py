# -*- coding: utf-8 -*-
"""Monta o acervo: baixa as fontes escolhidas (escolhas_*.py), recorta e comprime em
assets/acervo/, e grava js/acervo.js e CREDITOS.md.

  py -3 -I tools/acervo/montar.py            (processa o que falta e regrava o registro)
  py -3 -I tools/acervo/montar.py --refazer x (refaz os arquivos cujo nome contém x)
  py -3 -I tools/acervo/montar.py --so-registro

Cada item de escolhas:
  dict(tipo='retrato'|'fundo'|'obra'|'figura', arq='retratos/x.jpg', ref='c:File:...'|'met:ID'|'cma:ID',
       crop=(x0, y0, x1, y1) em frações, vy=, vx=, ajuste={...}, fig={...opções de processar.figura},
       m=[ids de BEST], p=[ids de C.pnjs], g=['papel|g|idade|reino'], f=['reg|tipo'], o=['id de obra'],
       alt=1.0 (altura relativa da figura), t='título' (opcional), nota='por que esta')
O registro é regravado do zero a cada execução (sempre válido) e as imagens já prontas não são refeitas.
"""
import glob
import hashlib
import importlib.util
import json
import os
import re
import sys
import traceback

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import lib_acervo as L  # noqa: E402
import processar as P  # noqa: E402

RAIZ = L.RAIZ
ASSETS = os.path.join(RAIZ, 'assets', 'acervo')
FONTES = os.path.join(L.RAW, 'fontes')
ESTADO = os.path.join(L.DL, 'estado_montagem.json')
ALVO = {'retrato': (320, 400), 'fundo': (1280, 560), 'obra': (1600, 1600), 'figura': (650, 650)}
EXT = {'retrato': '.jpg', 'fundo': '.jpg', 'obra': '.jpg', 'figura': '.png'}


def carregar_escolhas():
    itens = []
    for arq in sorted(glob.glob(os.path.join(AQUI, 'escolhas_*.py'))):
        spec = importlib.util.spec_from_file_location(os.path.basename(arq)[:-3], arq)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        for it in getattr(mod, 'ITENS', []):
            it = dict(it)
            it['_origem'] = os.path.basename(arq)
            itens.append(it)
    return itens


# ------------------------------------------------------------------ metadados
def limpa_ano(s):
    s = re.sub(r'date QS:\S+', '', s or '').strip()
    s = re.sub(r'\s+', ' ', s)
    return s[:60]


def limpa_autor(s):
    s = re.sub(r'\s+', ' ', (s or '').strip())
    s = re.sub(r'\b(Artist|Author|Painter|Engraver)\s*:', '', s, flags=re.I).strip()
    for lixo in ('Life span', 'Description', 'Alternative names', 'Work location', 'Authority file', 'Born', 'Died', 'creator QS'):
        i = s.find(lixo)
        if i > 3:
            s = s[:i].strip()
    s = re.sub(r'\(\s*\d{3,4}\s*[-–]\s*\d{3,4}\s*\)', '', s).strip(' ,;')
    return (s or 'Autor desconhecido')[:90]


def titulo_de(inf, ref):
    t = _titulo_bruto(inf, ref)
    t = re.sub(r'\s*\b(title|label)\s+QS:.*$', '', t).strip()
    t = re.sub(r'^(English|Norwegian|Norwegian Bokmål|German|French|Deutsch)\s*:\s*', '', t).strip()
    return t or (inf.get('titulo') or '').strip()[:140]


def _titulo_bruto(inf, ref):
    if ref.startswith('c:'):
        t = inf.get('nome') or ''
        if not t or len(t) < 4:
            t = re.sub(r'^File:', '', inf['titulo'])
            t = re.sub(r'\.(jpe?g|png|tiff?|gif)$', '', t, flags=re.I)
        return t.strip()[:140]
    return (inf.get('titulo') or '').strip()[:140]


def licenca_de(inf, ref):
    if ref.startswith('arq:'):
        lic = (inf.get('licenca') or '')
        return 'CC0' if lic.upper().startswith('CC0') else 'Domínio público'
    if ref.startswith('met:'):
        return 'CC0 (Met Open Access)'
    if ref.startswith('cma:'):
        return 'CC0 (Cleveland Museum of Art Open Access)'
    lic = (inf.get('licenca') or '').strip()
    if re.match(r'^(public domain|pd)', lic, re.I):
        return 'Domínio público'
    if re.match(r'^cc0', lic, re.I):
        return 'CC0'
    return lic


def fonte_de(ref):
    if ref.startswith('arq:'):
        u = (manifesto_cc0().get(ref[4:]) or {}).get('fonte', '')
        return 'The Metropolitan Museum of Art (Open Access)' if 'metmuseum' in u else 'Rijksmuseum' if 'rijks' in u else 'Wikimedia Commons'
    return {'c': 'Wikimedia Commons', 'met': 'The Metropolitan Museum of Art (Open Access)', 'cma': 'Cleveland Museum of Art (Open Access)'}[ref.split(':')[0]]


CMA_INFO = {}
MANIFESTO_CC0 = {}


def manifesto_cc0():
    """Candidatas do agente auxiliar (assets/acervo_cc0/ + tools/acervo_cc0_manifest.json)."""
    if not MANIFESTO_CC0:
        arq = os.path.join(RAIZ, 'tools', 'acervo_cc0_manifest.json')
        if os.path.exists(arq):
            with open(arq, encoding='utf-8') as f:
                d = json.load(f)
            for x in (d if isinstance(d, list) else d.get('itens', [])):
                MANIFESTO_CC0[x['arquivo'].replace('\\', '/')] = x
    return MANIFESTO_CC0


def info_de(ref):
    if ref.startswith('arq:'):
        x = manifesto_cc0().get(ref[4:])
        if not x:
            return None
        lic = (x.get('licenca') or '').strip()
        return {'titulo': x.get('titulo', ''), 'autor': x.get('autor', ''), 'data': x.get('ano', '') or x.get('data', ''),
                'pagina': x.get('fonte', ''), 'licenca': 'Public domain' if lic.upper().startswith('PD') else lic,
                'local': os.path.join(RAIZ, ref[4:].replace('/', os.sep)), 'acervo': x.get('acervo', '')}
    if ref.startswith('c:'):
        return L.c_info([ref[2:]])[ref[2:]]
    if ref.startswith('met:'):
        return L.met_info(ref[4:])
    if ref.startswith('cma:'):
        oid = ref[4:]
        if oid in CMA_INFO:
            return CMA_INFO[oid]
        d = L.cache_json('cmaobj_%s' % oid, lambda: L.gjson(L.CMA + oid))
        d = d.get('data', d)
        im = (d.get('images') or {})
        web = im.get('web') or {}
        cri = d.get('creators') or []
        v = {'titulo': d.get('title', ''), 'url': (im.get('print') or web).get('url'), 'thumb': web.get('url'),
             'pagina': d.get('url'), 'autor': (cri[0].get('description') if cri else '') or (d.get('culture') or ['Autor desconhecido'])[0],
             'data': d.get('creation_date', ''), 'share': d.get('share_license_status')}
        CMA_INFO[oid] = v
        return v
    raise ValueError(ref)


def largura_necessaria(it, inf):
    tw, th = ALVO[it['tipo']]
    if it['tipo'] == 'figura':
        th = 700
        tw = 1
    crop = it.get('crop') or (0, 0, 1, 1)
    cw, ch = crop[2] - crop[0], crop[3] - crop[1]
    a = (inf.get('w') or 1000) / max(1, (inf.get('h') or 1000))
    if it['tipo'] == 'obra':
        need = 1600 / max(cw, ch / a)
    else:
        need = max(tw / cw, th * a / ch)
    if it.get('modo') in ('objeto', 'rosto'):
        need *= 2.4
    return need * 1.05


def baixar_fonte(it, inf):
    ref = it['ref']
    if ref.startswith('arq:'):
        return inf['local']
    nome = L.chave_de(ref)
    need = largura_necessaria(it, inf)
    if ref.startswith('c:'):
        w0 = inf.get('w') or 99999
        passo = next((p for p in P.PASSOS if p >= need), None)
        if passo is None or passo >= w0:
            if (inf.get('bytes') or 0) > 45e6:
                passo = 3840
            else:
                return L.baixar_commons(inf, w0 + 1, FONTES, nome + '_o')
        # já baixado maior?
        for p in P.PASSOS:
            if p >= passo:
                arq = os.path.join(FONTES, '%s_%d.jpg' % (nome, p))
                if os.path.exists(arq):
                    return arq
        return L.baixar_commons(inf, passo, FONTES, '%s_%d' % (nome, passo))
    if ref.startswith('met:'):
        arq_s = os.path.join(FONTES, nome + '_s.jpg')
        if need <= 900 and inf.get('thumb'):
            a = L.baixar(inf['thumb'], FONTES, nome + '_s', minimo=0.2)
            from PIL import Image
            if Image.open(a).width >= need * 0.9:
                return a
        return L.baixar(inf['url'], FONTES, nome + '_o', minimo=0.3)
    if ref.startswith('cma:'):
        if need <= 900 and inf.get('thumb'):
            return L.baixar(inf['thumb'], FONTES, nome + '_s', minimo=0.2)
        return L.baixar(inf['url'] or inf['thumb'], FONTES, nome + '_o', minimo=0.3)
    raise ValueError(ref)


def assinatura(it):
    chaves = ('tipo', 'ref', 'crop', 'vy', 'vx', 'ajuste', 'fig', 'modo', 'face', 'zoom')
    return hashlib.md5(json.dumps({k: it.get(k) for k in chaves}, sort_keys=True, default=str).encode()).hexdigest()


def processar_item(it, src):
    arq = os.path.join(ASSETS, it['arq'].replace('/', os.sep))
    tp = it['tipo']
    if tp == 'retrato':
        return P.retrato(src, it.get('crop'), arq, vy=it.get('vy', 0.18), vx=it.get('vx', 0.5), ajuste=it.get('ajuste'), modo=it.get('modo'), face=it.get('face'), zoom=it.get('zoom', 2.7))
    if tp == 'fundo':
        return P.fundo(src, it.get('crop'), arq, vy=it.get('vy', 0.4), vx=it.get('vx', 0.5), ajuste=it.get('ajuste'))
    if tp == 'obra':
        return P.obra(src, it.get('crop'), arq, ajuste=it.get('ajuste'))
    if tp == 'figura':
        return P.figura(src, it.get('crop'), arq, **(it.get('fig') or {}))
    raise ValueError(tp)


def main():
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    args = sys.argv[1:]
    refazer = args[args.index('--refazer') + 1] if '--refazer' in args else None
    so_reg = '--so-registro' in args
    itens = carregar_escolhas()
    estado = {}
    if os.path.exists(ESTADO):
        with open(ESTADO, encoding='utf-8') as f:
            estado = json.load(f)
    vistos = {}
    ok = []
    falhas = []
    for it in itens:
        tp = it['tipo']
        assert tp in ALVO, it
        assert it['arq'].endswith(EXT[tp]), it['arq']
        if it['arq'] in vistos:
            if vistos[it['arq']]['ref'] != it['ref']:
                falhas.append((it['arq'], 'arquivo repetido com outra fonte'))
                continue
        vistos[it['arq']] = it
        arq = os.path.join(ASSETS, it['arq'].replace('/', os.sep))
        sig = assinatura(it)
        try:
            inf = info_de(it['ref'])
            if not inf:
                raise RuntimeError('sem metadados / não é domínio público')
            if (it['ref'].startswith('c:') or it['ref'].startswith('arq:')) and not L.lic_ok(inf.get('licenca')):
                raise RuntimeError('licença recusada: %s' % inf.get('licenca'))
            if it['ref'].startswith('cma:') and inf.get('share') and inf['share'] != 'CC0':
                raise RuntimeError('CMA sem CC0')
            pronto = os.path.exists(arq) and estado.get(it['arq']) == sig and not (refazer and refazer in it['arq'])
            if not pronto and not so_reg:
                src = baixar_fonte(it, inf)
                tam = processar_item(it, src)
                estado[it['arq']] = sig
                with open(ESTADO, 'w', encoding='utf-8') as f:
                    json.dump(estado, f)
                print('ok', it['arq'], tam)
            if not os.path.exists(arq):
                raise RuntimeError('arquivo não gerado')
            it['_inf'] = inf
            ok.append(it)
        except Exception as e:
            falhas.append((it['arq'], str(e)[:200]))
            if '--debug' in args:
                traceback.print_exc()
    gravar_registro(ok)
    print('itens ok: %d   falhas: %d' % (len(ok), len(falhas)))
    for f in falhas:
        print('  FALHA', f)


# ------------------------------------------------------------------ registro JS
def gravar_registro(itens):
    reg = {'monstros': {}, 'pnjs': {}, 'pessoas': {}, 'fundos': {}, 'obras': {},
           'figuras': {'monstros': {}, 'familias': {}, 'pnjs': {}, 'pessoas': {}, 'herois': {}, 'olha': {}, 'cor': {}}, 'creditos': {}}
    for it in itens:
        inf = it['_inf']
        a = it['arq']
        cr = {
            't': it.get('t') or titulo_de(inf, it['ref']),
            'autor': it.get('autor') or limpa_autor(inf.get('autor')),
            'ano': it.get('ano') or limpa_ano(inf.get('data')),
            'fonte': fonte_de(it['ref']),
            'url': inf.get('pagina') or '',
            'licenca': licenca_de(inf, it['ref']),
        }
        reg['creditos'][a] = cr
        if it['tipo'] == 'figura':
            alt = it.get('alt', 1)
            par = [a, alt]
            reg['figuras']['olha'][a] = it.get('olha') or 'f'
            reg['figuras']['cor'][a] = bool((it.get('fig') or {}).get('cor'))
            for m in it.get('m', []):
                reg['figuras']['monstros'][m] = par
            for fam in it.get('fam', []):
                reg['figuras']['familias'].setdefault(fam, []).append(par)
            for p in it.get('p', []):
                reg['figuras']['pnjs'][p] = par
            for g in it.get('g', []):
                reg['figuras']['pessoas'].setdefault(g, []).append(par)
            for h in it.get('h', []):
                reg['figuras']['herois'].setdefault(h, []).append(par)
            continue
        for m in it.get('m', []):
            reg['monstros'][m] = a
        for p in it.get('p', []):
            reg['pnjs'][p] = a
        for g in it.get('g', []):
            reg['pessoas'].setdefault(g, []).append(a)
        for f in it.get('f', []):
            reg['fundos'].setdefault(f, []).append(a)
        for o in it.get('o', []):
            reg['obras'][o] = a
    completar_figuras(reg)
    completar_retratos(reg)
    js = MODELO_JS.replace('/*DADOS*/', json.dumps(reg, ensure_ascii=False, indent=None, separators=(',', ':'))
                           .replace('],"', '],\n"').replace('},"', '},\n"'))
    tmp = os.path.join(RAIZ, 'js', 'acervo.js.tmp')
    with open(tmp, 'w', encoding='utf-8', newline='\n') as f:
        f.write(js)
    os.replace(tmp, os.path.join(RAIZ, 'js', 'acervo.js'))
    gravar_creditos(reg, itens)


def bestiario():
    """ids, nomes e tipos de BEST, lidos do jogo carregado (node tools/sonda.js)."""
    import subprocess
    expr = "JSON.stringify(Object.keys(BEST).map(k => [k, BEST[k].n || '', BEST[k].tipo || '', !!BEST[k].chefe]))"
    r = subprocess.run(['node', os.path.join(RAIZ, 'tools', 'sonda.js'), expr], capture_output=True, cwd=RAIZ)
    out = r.stdout.decode('utf-8', 'replace').strip().splitlines()
    return json.loads(out[-1])


def completar_retratos(reg):
    """Monstro comum sem retrato escolhido (criado depois da curadoria) recebe o de um parente da mesma
    família de figura (nunca o de um chefe). Chefe sem retrato fica de fora, para a curadoria escolher."""
    fam = reg['figuras'].get('familia_de', {})
    try:
        best = bestiario()
    except Exception as e:
        print('aviso: não li o BEST (%s)' % e)
        return
    chefe = {k for k, n, t, c in best if c}
    tipo = {k: t for k, n, t, c in best}
    de_chefe = {reg['monstros'][x] for x in chefe if x in reg['monstros']}
    herdados = []
    for k, n, t, c in best:
        if k in reg['monstros'] or c or k in ('serafim', 'ser_canta', 'ser_ve', 'ser_devora'):
            continue
        f = fam.get(k)
        viz = sorted(x for x in reg['monstros'] if f and fam.get(x) == f and x not in chefe and reg['monstros'][x] not in de_chefe)
        if not viz:
            viz = sorted(x for x in reg['monstros'] if tipo.get(x) == t and x not in chefe and reg['monstros'][x] not in de_chefe)
        if viz:
            reg['monstros'][k] = reg['monstros'][viz[int(hashlib.md5(k.encode()).hexdigest(), 16) % len(viz)]]
            herdados.append(k)
    if herdados:
        print('retrato herdado da família (%d): %s' % (len(herdados), ', '.join(herdados)))


def completar_figuras(reg):
    """Todo id de BEST recebe uma figura: a própria ou a da família (escolhas_figuras.familia / TIPO)."""
    import importlib.util
    arq = os.path.join(AQUI, 'escolhas_figuras.py')
    if not os.path.exists(arq):
        return
    spec = importlib.util.spec_from_file_location('escolhas_figuras', arq)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    fams = reg['figuras']['familias']
    reg['figuras']['tipo_familia'] = {t: f for t, f in getattr(mod, 'TIPO', {}).items() if f in fams}
    reg['figuras']['familia_de'] = {}
    reg['figuras']['regras'] = [[rx, f] for rx, f in getattr(mod, 'REGRAS', [])]
    reg['figuras']['reserva'] = dict(getattr(mod, 'RESERVA', {}))
    try:
        best = bestiario()
    except Exception as e:
        print('aviso: não li o BEST (%s)' % e)
        return
    alt_id = getattr(mod, 'ALTURA', {})
    for k, n, tipo, chefe in best:
        if k in ('serafim', 'ser_canta', 'ser_ve', 'ser_devora'):
            reg['figuras']['monstros'].pop(k, None)
            continue
        fam = mod.familia(k, n, tipo) if hasattr(mod, 'familia') else None
        if fam and fam in fams:
            reg['figuras']['familia_de'][k] = fam
        if k in reg['figuras']['monstros']:
            if k in alt_id:
                reg['figuras']['monstros'][k] = [reg['figuras']['monstros'][k][0], alt_id[k]]
            continue
        if fam and fam not in fams and getattr(mod, 'RESERVA', {}).get(fam) in fams:
            fam = mod.RESERVA[fam]
            reg['figuras']['familia_de'][k] = fam
        if not fam or fam not in fams:
            fam = reg['figuras']['tipo_familia'].get(tipo)
        lista = fams.get(fam) if fam else None
        if not lista:
            continue
        hx = int(hashlib.md5(k.encode()).hexdigest(), 16)
        cores = reg['figuras'].get('cor', {})
        em_cor = [p for p in lista if cores.get(p[0])]
        gravura = [p for p in lista if not cores.get(p[0])]
        if em_cor and gravura:  # metade dos parentes em cor, metade em gravura
            lista = em_cor if hx % 2 == 0 else gravura
        par = lista[(hx // 2) % len(lista)]
        reg['figuras']['monstros'][k] = [par[0], alt_id.get(k, par[1])]


def gravar_creditos(reg, itens):
    cat = {'obras': 'Obras-chave', 'retratos': 'Retratos', 'figuras': 'Figuras de combate', 'fundos': 'Paisagens e lugares'}
    linhas = ['# Créditos das imagens', '',
              'Todas as imagens de `assets/acervo/` são obras em domínio público ou marcadas CC0 pelos acervos de origem '
              '(Wikimedia Commons, The Metropolitan Museum of Art Open Access, Cleveland Museum of Art Open Access). '
              'Foram recortadas, reduzidas e, no caso das figuras de combate, tiveram o papel removido e o traço clareado. '
              'Lista gerada por `tools/acervo/montar.py`.', '']
    usos = {}
    for it in itens:
        u = [*it.get('m', []), *it.get('p', []), *it.get('g', []), *it.get('f', []), *it.get('o', []), *['família ' + x for x in it.get('fam', [])], *['herói ' + x for x in it.get('h', [])]]
        usos.setdefault(it['arq'], []).extend(u)
    for pasta in ('obras', 'retratos', 'figuras', 'fundos'):
        arqs = sorted(a for a in reg['creditos'] if a.startswith(pasta + '/'))
        linhas += ['## %s (%d)' % (cat[pasta], len(arqs)), '', '| Arquivo | Obra | Autor | Data | Acervo | Licença |', '|---|---|---|---|---|---|']
        for a in arqs:
            c = reg['creditos'][a]
            esc = lambda s: str(s).replace('|', '/').replace('\n', ' ')
            linhas.append('| `%s` | [%s](%s) | %s | %s | %s | %s |' % (a, esc(c['t']), c['url'], esc(c['autor']), esc(c['ano']), esc(c['fonte']), esc(c['licenca'])))
        linhas.append('')
    with open(os.path.join(RAIZ, 'CREDITOS.md'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(linhas))


MODELO_JS = r"""/* Crônicas de Vaelmor — acervo de imagens reais (domínio público e CC0).
   Gerado por tools/acervo/montar.py a partir de tools/acervo/escolhas_*.py; não editar à mão.
   Imagens em assets/acervo/ (retratos 320×400, fundos 1280×560, obras até 1600, figuras PNG ~520 de altura);
   créditos completos em CREDITOS.md.

     ACERVO.monstro(id)            -> { src, credito } | null      (id de BEST)
     ACERVO.pnj(id)                -> { src, credito } | null      (id de C.pnjs)
     ACERVO.pessoa(p)              -> { src, credito } | null      (gente do diálogo: { id|semente, papel, g|genero, idade, reg, raca })
     ACERVO.fundo({ reg, tipo, semente, local }) -> { src, credito } | null
     ACERVO.obra(id)               -> { src, credito } | null      (triunfo, martires, queda_<reino>, titulo, prologo_1..4, serafim_queda)
     ACERVO.figura(id)             -> { src, credito, altura, olha } | null   (corpo inteiro, PNG transparente; altura 1 = humano; olha e|d|f)
     ACERVO.figuraPnj(id)          -> { src, credito, altura, olha } | null
     ACERVO.figuraPessoa(p)        -> { src, credito, altura, olha } | null
     ACERVO.figuraHeroi(h)         -> { src, credito, altura, olha } | null   (herói sem imagem: { classe, raca, genero })
     ACERVO.figurasDistintas(itens) -> [figura...]  (uma cena sem repetir figura; cópias do mesmo id alternam dentro da família)
     figura, figuraPnj e figuraPessoa aceitam um 2.º argumento `evitar` (Set ou lista de src já em cena).
     ACERVO.cobertura()            -> { faltam: {...}, total }  (o que ainda não tem imagem)
   Escolha determinística: a mesma pessoa ou semente dá sempre a mesma imagem. */
'use strict';

const ACERVO = Object.assign(/*DADOS*/, {
  versao: '1',
  base: 'assets/acervo/',
  /* reino (estilo de arte) de cada região */
  REINO: { brumafunda: 'marca', limiar: 'marca', vale_putrido: 'ferro', terra_magra: 'ferro', durnhal: 'ferro', sahrim: 'memoria', cinzal: 'memoria', aelvarin: 'vida', planicie_rubra: 'vida', mares_cinzentas: 'veu', ermo_branco: 'jade' },
  PAISAGENS: ['estrada', 'campo', 'ermo', 'acampamento', 'trilha', 'viagem', 'descampado'],
  APELIDOS: { ruina: 'cidade', fortaleza: 'cidade', palacio: 'cidade', porto: 'vila', aldeia: 'vila', viagem: 'estrada', trilha: 'estrada', barco: 'mar', navio: 'mar', travessia: 'mar', capela: 'santuario', altar: 'santuario', santuario: 'templo', vau: 'ponte', gruta: 'caverna', caverna: 'masmorra', mina: 'masmorra', descampado: 'ermo', batalha: 'campo_batalha', poco: 'vila', moinho: 'vila', marco: 'ruina' },
  OBRAS: ['triunfo', 'martires', 'queda_ferro', 'queda_memoria', 'queda_vida', 'queda_veu', 'queda_jade', 'titulo', 'prologo_1', 'prologo_2', 'prologo_3', 'prologo_4', 'serafim_queda'],

  _h(s) { s = String(s); let h = 2166136261 >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995) >>> 0; h ^= h >>> 15; return h >>> 0; },
  _pk(lista, semente, evitar) {
    if (!lista || !lista.length) return null;
    const i0 = ACERVO._h(semente) % lista.length;
    if (evitar) for (let k = 0; k < lista.length; k++) { const x = lista[(i0 + k) % lista.length], a = Array.isArray(x) ? x[0] : x; if (!ACERVO._usado(evitar, a)) return x; }
    return lista[i0];
  },
  _usado(evitar, arq) { const src = ACERVO.base + arq; return evitar instanceof Set ? evitar.has(src) || evitar.has(arq) : Array.isArray(evitar) ? evitar.includes(src) || evitar.includes(arq) : false; },
  _de(arq, extra) { if (!arq) return null; return Object.assign({ src: ACERVO.base + arq, credito: ACERVO.creditos[arq] || null }, extra || {}); },
  _reino(reg) { return ACERVO.REINO[reg] || (reg === 'ferro' || reg === 'memoria' || reg === 'vida' || reg === 'veu' || reg === 'jade' || reg === 'marca' ? reg : 'marca'); },
  _gen(p) { const g = String((p && (p.g || p.genero)) || '').toLowerCase(); return g[0] === 'f' ? 'f' : 'm'; },
  _idade(p) { const i = p && p.idade; if (typeof i === 'number') return i < 13 ? 'crianca' : i < 25 ? 'jovem' : i < 55 ? 'adulto' : 'velho'; return ['crianca', 'jovem', 'adulto', 'velho'].includes(i) ? i : 'adulto'; },
  /* chaves de pessoa da mais específica para a mais geral; o reino pesa mais que o papel */
  _chavesPessoa(p) {
    const pa = (p && p.papel) || '*', g = ACERVO._gen(p), id = ACERVO._idade(p), reg = (p && p.reg) || '', rn = ACERVO._reino(reg);
    const k = [];
    if (reg) k.push(`${pa}|${g}|${id}|${reg}`, `${pa}|${g}|*|${reg}`);
    k.push(`${pa}|${g}|${id}|${rn}`, `${pa}|${g}|*|${rn}`);
    if (p && p.raca && p.raca !== 'humano') k.push(`raca:${p.raca}|${g}|${id}|${rn}`, `raca:${p.raca}|${g}|*|${rn}`, `raca:${p.raca}|${g}|*|*`);
    const gr = ACERVO.GRUPO[pa];
    if (gr) k.push(`grupo:${gr}|${g}|*|${rn}`);
    if (reg) k.push(`*|${g}|${id}|${reg}`);
    k.push(`*|${g}|${id}|${rn}`, `${pa}|${g}|${id}|*`, `${pa}|${g}|*|*`);
    if (gr) k.push(`grupo:${gr}|${g}`);
    k.push(`*|${g}|${id}|*`, `*|${g}|*|${rn}`, `*|${g}|*|*`);
    return k;
  },
  _semente(p) { return p ? (p.semente != null ? p.semente : p.id != null ? p.id : (p.nome || '') + '|' + (p.papel || '') + '|' + (p.reg || '')) : ''; },

  /* o Serafim e as três cabeças aparecem só em vídeo: sem retrato nem figura do acervo */
  SEM_ARTE: ['serafim', 'ser_canta', 'ser_ve', 'ser_devora'],
  monstro(id) {
    if (ACERVO.SEM_ARTE.includes(id)) return null;
    if (ACERVO.monstros[id]) return ACERVO._de(ACERVO.monstros[id]);
    /* monstro novo (criado depois da montagem): o retrato de um parente da mesma família de figura, senão do mesmo tipo */
    try {
      const fam = ACERVO.figuras.familia_de, b = (typeof BEST !== 'undefined' && BEST[id]) || null;
      const f = ACERVO._familia(id), ch = k => typeof BEST !== 'undefined' && BEST[k] && BEST[k].chefe;
      const deChefe = new Set(Object.keys(ACERVO.monstros).filter(ch).map(k => ACERVO.monstros[k]));
      const livre = k => ACERVO.monstros[k] && !ch(k) && !deChefe.has(ACERVO.monstros[k]);
      let viz = f ? Object.keys(fam).filter(k => fam[k] === f && livre(k)) : [];
      if (!viz.length && b && typeof BEST !== 'undefined') viz = Object.keys(ACERVO.monstros).filter(k => BEST[k] && BEST[k].tipo === b.tipo && livre(k));
      if (viz.length) return ACERVO._de(ACERVO.monstros[viz.sort()[ACERVO._h(id) % viz.length]]);
    } catch (e) { /* segue */ }
    return null;
  },
  pnj(id) {
    if (ACERVO.pnjs[id]) return ACERVO._de(ACERVO.pnjs[id]);
    /* PNJ novo (criado depois da montagem): o retrato de gente com o mesmo papel, gênero, idade e reino */
    try {
      if (typeof C !== 'undefined' && C.pnjs && C.pnjs[id] && typeof RETRATOS !== 'undefined' && RETRATOS._tracos) {
        const d = C.pnjs[id], t = RETRATOS._tracos({ nome: d.n, desc: d.desc });
        return ACERVO.pessoa({ id, papel: ACERVO.PAPEL_PNJ[t.papel] || t.papel, g: t.gen, idade: t.idade, reg: t.reg, raca: t.raca });
      }
    } catch (e) { /* segue */ }
    return null;
  },
  /* grupos de papéis parecidos: quando o papel tem poucas imagens, o grupo completa a lista (variedade sem trocar o ofício) */
  GRUPO: { guarda: 'sold', desertor: 'sold', mercenario: 'sold', coletor: 'sold', carrasco: 'sold', vigia_fogo: 'sold', pedageiro: 'sold',
    sacerdote: 'rel', peregrino: 'rel', eremita: 'rel', benzedeira: 'rel', curandeiro: 'rel', enfermeiro: 'rel',
    mendigo: 'pob', refugiado: 'pob', doente: 'pob', vazio: 'pob', condenado: 'pob', bebado: 'pob', viuva: 'pob',
    lavrador: 'rur', moleiro: 'rur', carroceiro: 'rur', catador: 'rur', coveiro: 'rur', taverneiro: 'rur',
    pescador: 'mar', barqueiro: 'mar', contrabandista: 'mar', ferreiro: 'art', artesao: 'art', mineiro: 'art',
    copista: 'eru', menestrel: 'eru', guia: 'eru', salteador: 'cri', comerciante: 'nob', crianca: 'cri' },
  /* lista de candidatos: a primeira chave com imagens; se tiver menos de 4, junta as do grupo do papel (mesmo gênero) */
  _lista(mapa, p) {
    const ks = ACERVO._chavesPessoa(p), g = ACERVO._gen(p), gr = ACERVO.GRUPO[p && p.papel];
    for (let i = 0; i < ks.length; i++) {
      let l = mapa[ks[i]];
      if (!l || !l.length) continue;
      if (l.length < 4 && gr && !ks[i].startsWith('*|')) {
        const extra = mapa['grupo:' + gr + '|' + g] || [];
        l = l.concat(extra.filter(x => !l.some(y => JSON.stringify(y) === JSON.stringify(x))));
      }
      return l;
    }
    return null;
  },
  pessoa(p) {
    const l = ACERVO._lista(ACERVO.pessoas, p);
    return l ? ACERVO._de(ACERVO._pk(l, ACERVO._semente(p))) : null;
  },
  _tipoFundo(o) {
    let tipo = (o && o.tipo) || 'estrada';
    const loc = o && o.local;
    try { if (loc && typeof FUNDOS !== 'undefined' && FUNDOS.porLocal && FUNDOS.porLocal[loc] && !ACERVO.PAISAGENS.includes(tipo)) tipo = FUNDOS.porLocal[loc]; } catch (e) { /* sem FUNDOS */ }
    return tipo;
  },
  fundo(o) {
    o = o || {};
    const reg = o.reg || '', rn = ACERVO._reino(reg), sem = o.semente != null ? o.semente : (o.local || reg + '|' + (o.tipo || ''));
    let tipo = ACERVO._tipoFundo(o);
    const cadeia = [];
    for (let i = 0, t = tipo; t && i < 4; i++, t = ACERVO.APELIDOS[t]) cadeia.push(t);
    const k = [];
    for (const t of cadeia) {
      if (ACERVO.PAISAGENS.includes(t)) k.push(`${reg}|${t}`, `${reg}|estrada`, `${rn}|${t}`, `${rn}|estrada`);
      else k.push(`${reg}|${t}`, `${rn}|${t}`, `*|${t}`);
    }
    k.push(`${reg}|estrada`, `${rn}|estrada`, '*|estrada');
    for (const c of k) { const l = ACERVO.fundos[c]; if (l && l.length) return ACERVO._de(ACERVO._pk(l, sem + '|' + c)); }
    return null;
  },
  obra(id) { return ACERVO._de(ACERVO.obras[id]); },
  /* olha: para onde a figura está virada na obra ('e' esquerda, 'd' direita, 'f' de frente); o palco espelha quando precisa */
  _fig(par) { return par ? ACERVO._de(par[0], { altura: par[1], olha: (ACERVO.figuras.olha || {})[par[0]] || 'f', cor: !!(ACERVO.figuras.cor || {})[par[0]] }) : null; },
  /* monstro: a figura própria; senão a da família (mapa do montador), senão a do tipo, senão qualquer uma;
     nunca null enquanto houver figura no acervo */
  /* família de figura de um id de BEST: a do montador; para id novo, as mesmas regras de nome, a reserva e o tipo */
  _familia(id) {
    const F = ACERVO.figuras;
    if (F.familia_de && F.familia_de[id]) return F.familia_de[id];
    let b = null;
    try { b = (typeof BEST !== 'undefined' && BEST[id]) || null; } catch (e) { /* sem BEST */ }
    const t = (String(id) + ' ' + ((b && b.n) || '')).toLowerCase();
    let fam = null;
    for (const [rx, f] of (F.regras || [])) { try { if (new RegExp(rx).test(t)) { fam = f; break; } } catch (e) { /* regra inválida em JS */ } }
    if (fam && !(F.familias[fam] && F.familias[fam].length) && F.reserva) fam = F.reserva[fam] || fam;
    if (!fam || !(F.familias[fam] && F.familias[fam].length)) fam = (b && F.tipo_familia && F.tipo_familia[b.tipo]) || fam;
    return fam || null;
  },
  figura(id, evitar) {
    if (ACERVO.SEM_ARTE.includes(id)) return null;
    const F = ACERVO.figuras, f = F.monstros[id];
    if (f && !(evitar && ACERVO._usado(evitar, f[0]) && F.familia_de && F.familia_de[id])) return ACERVO._fig(f);
    const fam = ACERVO._familia(id);
    let l = fam && F.familias[fam];
    if (!l || !l.length) l = Object.values(F.familias).reduce((a, x) => a.concat(x), []);
    return l.length ? ACERVO._fig(ACERVO._pk(l, 'm|' + id, evitar)) : null;
  },
  /* herói sem imagem enviada: por classe, raça e gênero ({ classe, raca, genero: 'm'|'f'|'n' }) */
  figuraHeroi(h) {
    h = h || {};
    const F = ACERVO.figuras.herois || {}, sem = 'h|' + (h.id || h.nome || '') + '|' + (h.classe || '');
    let g = String(h.genero || h.g || '').toLowerCase()[0];
    if (g !== 'm' && g !== 'f') g = ACERVO._h(sem) % 2 ? 'f' : 'm';
    const c = h.classe || '*', r = h.raca || 'humano';
    for (const k of [c + '|' + g + '|' + r, c + '|' + g + '|*', 'raca:' + r + '|' + g, c + '|*|*', '*|' + g + '|*']) { const l = F[k]; if (l && l.length) return ACERVO._fig(ACERVO._pk(l, sem)); }
    const todos = Object.values(F).reduce((a, x) => a.concat(x), []);
    return todos.length ? ACERVO._fig(ACERVO._pk(todos, sem)) : null;
  },
  figuraPnj(id, evitar) {
    const f = ACERVO.figuras.pnjs[id];
    if (f) return ACERVO._fig(f);
    /* PNJ sem figura própria: a de gente com o mesmo papel, gênero e reino */
    try {
      if (typeof C !== 'undefined' && C.pnjs && C.pnjs[id] && typeof RETRATOS !== 'undefined' && RETRATOS._tracos) {
        const d = C.pnjs[id], t = RETRATOS._tracos({ nome: d.n, desc: d.desc });
        return ACERVO.figuraPessoa({ id, papel: ACERVO.PAPEL_PNJ[t.papel] || t.papel, g: t.gen, idade: t.idade, reg: t.reg, raca: t.raca }, evitar);
      }
    } catch (e) { /* segue */ }
    return ACERVO.figuraPessoa({ id }, evitar);
  },
  /* papéis do retrato procedural -> papéis do diálogo */
  PAPEL_PNJ: { campones: 'lavrador', soldado: 'guarda', erudito: 'copista', notavel: 'comerciante', marujo: 'pescador', freira: 'sacerdote', mercador: 'comerciante', criminoso: 'salteador', nobre: 'comerciante', inquisidor: 'guarda', sectario: 'peregrino', capita_mar: 'pescador' },
  figuraPessoa(p, evitar) {
    const l = ACERVO._lista(ACERVO.figuras.pessoas, p);
    return l ? ACERVO._fig(ACERVO._pk(l, ACERVO._semente(p) + '|fig', evitar)) : null;
  },
  /* uma cena ou luta inteira sem figura repetida: itens = [{ monstro: id } | { pnj: id } | { pessoa: p }] (na ordem de importância);
     devolve a lista de figuras na mesma ordem. Monstros iguais (três lobos) podem repetir a figura; ids diferentes não. */
  figurasDistintas(itens) {
    const usados = new Set(), porId = {};
    return (itens || []).map(x => {
      let f = null;
      if (x && x.monstro) {
        const id = x.monstro, ja = porId[id];
        if (!ja) { f = ACERVO.figura(id, usados); porId[id] = { f, srcs: new Set(f ? [f.src] : []), n: 1, ultimaCor: f && f.cor }; }
        else {
          const F = ACERVO.figuras, fam = ACERVO._familia(id), l = (fam && F.familias[fam]) || [];
          const livres = l.filter(p => !ja.srcs.has(ACERVO.base + p[0]));
          const sem = livres.filter(p => !usados.has(ACERVO.base + p[0]));
          let op = sem.length ? sem : livres;
          const outra = op.filter(p => !!(F.cor || {})[p[0]] !== !!ja.ultimaCor);
          if (outra.length) op = outra;
          if (op.length && ja.f) {
            const p = op[ACERVO._h(id + '|' + ja.n) % op.length];
            f = ACERVO._fig([p[0], ja.f.altura]);
            ja.srcs.add(f.src);
            ja.ultimaCor = f.cor;
          } else f = ja.f;
          ja.n++;
        }
      }
      else if (x && x.pnj) f = ACERVO.figuraPnj(x.pnj, usados);
      else if (x && x.pessoa) f = ACERVO.figuraPessoa(x.pessoa, usados);
      if (f) usados.add(f.src);
      return f;
    });
  },
  cobertura() {
    const f = { monstros: [], pnjs: [], pessoas: [], fundos: [], obras: [], figuras: [], figurasPessoa: [] };
    try { for (const id of Object.keys(BEST)) { if (ACERVO.SEM_ARTE.includes(id)) continue; if (!ACERVO.monstros[id]) f.monstros.push(id); if (!ACERVO.figuras.monstros[id]) f.figuras.push(id); } } catch (e) { /* sem BEST */ }
    try { for (const id of Object.keys(C.pnjs)) if (!ACERVO.pnjs[id]) f.pnjs.push(id); } catch (e) { /* sem C */ }
    const regs = (() => { try { return Object.keys(REGIOES); } catch (e) { return Object.keys(ACERVO.REINO); } })();
    try {
      for (const pa of Object.keys(DIALOGO.PAPEIS)) for (const g of ['m', 'f']) for (const id of ['crianca', 'jovem', 'adulto', 'velho']) for (const reg of regs) {
        const p = { papel: pa, g, idade: id, reg, id: 'x' };
        if (!ACERVO.pessoa(p)) f.pessoas.push(`${pa}|${g}|${id}|${reg}`);
        if (!ACERVO.figuraPessoa(p)) f.figurasPessoa.push(`${pa}|${g}|${id}|${reg}`);
      }
    } catch (e) { /* sem DIALOGO */ }
    try {
      const tipos = [...new Set([...(typeof FUNDOS !== 'undefined' ? FUNDOS.tipos : []), ...Object.values(LOCAIS).map(l => l.tipo)])];
      for (const reg of regs) for (const t of tipos) if (!ACERVO.fundo({ reg, tipo: t })) f.fundos.push(`${reg}|${t}`);
    } catch (e) { /* sem LOCAIS */ }
    for (const o of ACERVO.OBRAS) if (!ACERVO.obras[o]) f.obras.push(o);
    return { faltam: f, total: Object.values(f).reduce((s, l) => s + l.length, 0) };
  }
});
"""

if __name__ == '__main__':
    main()
