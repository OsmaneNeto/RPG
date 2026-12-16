# -*- coding: utf-8 -*-
"""Monta o acervo de paisagens reais: confere a licença de cada escolha na página do arquivo no
Commons, baixa a miniatura de 1920 px, trata a imagem (recorte, redução, JPEG) em
assets/paisagens/, e gera js/paisagens.js (dados + escolhedor, a partir do molde) e
docs/CREDITOS_PAISAGENS.md.

Uso: py -3 -I tools/paisagens/montar.py [--so-js] [--limpar]
  --so-js   não baixa nem trata nada: só regrava o JS e os créditos com o que já existe
  --limpar  apaga de assets/paisagens/ os arquivos que nenhuma escolha usa
As escolhas ficam em tools/paisagens/escolhas_*.py (lista E de dicionários, feitos com P())."""
import glob
import importlib.util
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_paisagens as L  # noqa: E402

sys.stdout.reconfigure(encoding='utf-8')
AQUI = os.path.dirname(os.path.abspath(__file__))
JS = os.path.join(L.RAIZ, 'js', 'paisagens.js')
MOLDE = os.path.join(AQUI, 'molde_paisagens.js')
CREDITOS = os.path.join(L.RAIZ, 'docs', 'CREDITOS_PAISAGENS.md')
ESTADO = os.path.join(L.DL, 'estado_montagem.json')

REGIOES = ['brumafunda', 'vale_putrido', 'terra_magra', 'cinzal', 'sahrim', 'durnhal', 'aelvarin', 'planicie_rubra', 'ermo_branco', 'mares_cinzentas', 'limiar']
REINOS = {'ferro': ['durnhal', 'terra_magra', 'vale_putrido'], 'memoria': ['sahrim', 'cinzal'], 'vida': ['aelvarin', 'planicie_rubra'], 'veu': ['mares_cinzentas'], 'jade': ['ermo_branco']}
ESCOPOS = set(REGIOES) | set(REINOS) | {'gen', 'local'}
PARTS = {'chuva', 'neve', 'cinza', 'brasas', 'vagalumes', 'poeira', 'areia', 'moscas', 'faiscas', 'motes', 'gotas', 'esporos', 'fogofatuo', 'vento'}
PART_REG = {'brumafunda': 'chuva', 'vale_putrido': 'moscas', 'terra_magra': 'poeira', 'durnhal': 'poeira', 'cinzal': 'cinza', 'sahrim': 'areia', 'aelvarin': 'vagalumes', 'planicie_rubra': 'poeira', 'ermo_branco': 'neve', 'mares_cinzentas': 'chuva', 'limiar': 'motes'}
PART_ESTRATO = {'subsolo': 'motes', 'abismo': 'faiscas', 'interior': 'motes', 'ceu': None, 'alto': None}
NOMES_REINO = {'ferro': 'Império de Ferro', 'memoria': 'Império da Memória', 'vida': 'Império Verdejante', 'veu': 'Império do Véu', 'jade': 'Reino do Céu de Jade'}


def carregar_escolhas():
    todas = []
    for arq in sorted(glob.glob(os.path.join(AQUI, 'escolhas_*.py'))):
        spec = importlib.util.spec_from_file_location(os.path.basename(arq)[:-3], arq)
        m = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(m)
        for e in m.E:
            e['_de'] = os.path.basename(arq)
            todas.append(e)
    return todas


def validar(es):
    erros = []
    vistos, titulos = {}, {}
    for e in es:
        a = e['arquivo']
        if not re.match(r'^[a-z0-9_]+\.jpg$', a):
            erros.append('nome fora do padrão ASCII: %s' % a)
        if a in vistos:
            erros.append('arquivo repetido: %s (%s e %s)' % (a, vistos[a], e['_de']))
        vistos[a] = e['_de']
        if e['titulo'] in titulos:
            erros.append('obra repetida: %s (%s e %s)' % (e['titulo'], titulos[e['titulo']], a))
        titulos[e['titulo']] = a
        for s in e['em']:
            esc = s.split(':')[0]
            if esc not in ESCOPOS or ':' not in s:
                erros.append('%s: escopo desconhecido %s' % (a, s))
        if 'epilogo' in e['tags'] and e['em']:
            erros.append('%s: obra de epílogo não pode ir para regiões (%s)' % (a, ' '.join(e['em'])))
        if e['part'] not in PARTS and e['part'] not in (None, 'nada'):
            erros.append('%s: partícula desconhecida %s' % (a, e['part']))
        if e['tom'] not in ('frio', 'quente', 'neutro'):
            erros.append('%s: tom desconhecido %s' % (a, e['tom']))
        if not (e['autor'] and e['obra'] and e['ano']):
            erros.append('%s: crédito incompleto' % a)
    return erros


ROMANOS = {12: 'XII', 13: 'XIII', 14: 'XIV', 15: 'XV', 16: 'XVI', 17: 'XVII', 18: 'XVIII', 19: 'XIX', 20: 'XX'}


def ano_pt(s):
    """Data do registro do museu (em inglês) para o crédito em português: '1700s' -> 'século XVIII',
    'late 1500s' -> 'fim do século XVI', 'mid-1770s' -> 'meados da década de 1770', 'n.d.' -> 'sem data'."""
    s = (s or '').replace('–', '-').replace('—', '-').strip()
    s = re.sub(r'\s*date QS:.*$', '', s).strip()
    if not s or s.lower() in ('n.d.', 'undated', 'unknown date'):
        return 'sem data'
    m = re.match(r'^(early|mid|late)?[- ]?(\d{2})00s$', s, re.I)
    if m:
        sec = ROMANOS.get(int(m.group(2)) + 1, m.group(2) + '01-')
        pre = {'early': 'começo do ', 'mid': 'meados do ', 'late': 'fim do '}.get((m.group(1) or '').lower(), '')
        return pre + 'século ' + sec
    m = re.match(r'^(early|mid|late)?[- ]?(\d{3}0)s$', s, re.I)
    if m:
        pre = {'early': 'começo da ', 'mid': 'meados da ', 'late': 'fim da '}.get((m.group(1) or '').lower(), '')
        return pre + 'década de ' + m.group(2)
    s = re.sub(r'^about\s+', 'c. ', s, flags=re.I)
    s = re.sub(r',?\s*published\s+.*$', '', s, flags=re.I)
    s = s.replace('/', '-')
    for en, pt in ((r'\bor\b', 'ou'), (r'\bbefore\s+', 'antes de '), (r'\bafter\s+', 'depois de '), (r'\bc\.\s*', 'c. ')):
        s = re.sub(en, pt, s, flags=re.I)
    return s


def part_de(e):
    if e['part'] == 'nada':
        return None
    if e['part']:
        return e['part']
    for s in e['em']:
        p = s.split(':')
        if len(p) > 1 and p[1] in PART_ESTRATO:
            return PART_ESTRATO[p[1]]
    for s in e['em']:
        esc = s.split(':')[0]
        if esc in PART_REG:
            return PART_REG[esc]
        if esc in REINOS:
            return PART_REG[REINOS[esc][0]]
    return None


def assinatura(e):
    return json.dumps([e['titulo'], e['recorte'], list(e['foco']) if not e['recorte'] else None, e.get('lado', 2000), e.get('aspecto', 1.2), e.get('largura', 1920)])


def main(argv):
    so_js = '--so-js' in argv
    es = carregar_escolhas()
    erros = validar(es)
    if erros:
        print('\n'.join('ERRO ' + x for x in erros))
        sys.exit(1)
    meta = L.info_qualquer([e['titulo'] for e in es])
    estado = {}
    if os.path.exists(ESTADO):
        with open(ESTADO, encoding='utf-8') as f:
            estado = json.load(f)
    prontas, recusadas = [], []
    for n, e in enumerate(es):
        v = meta.get(e['titulo'])
        ok, rot = L.licenca(v)
        if not ok:
            recusadas.append('%s: %s (%s)' % (e['arquivo'], rot, e['titulo']))
            continue
        saida = os.path.join(L.DESTINO, e['arquivo'])
        sig = assinatura(e)
        if not so_js and (not os.path.exists(saida) or estado.get(e['arquivo'], {}).get('sig') != sig):
            try:
                bruto = L.baixar(v, e.get('largura', 1920), L.RAW)
                w, h, kb, q = L.tratar(bruto, saida, recorte=e['recorte'], aspecto_min=e.get('aspecto', 1.2), lado=e.get('lado', 2000), foco=e['foco'])
                estado[e['arquivo']] = {'sig': sig, 'w': w, 'h': h, 'kb': kb, 'q': q}
                with open(ESTADO, 'w', encoding='utf-8') as f:
                    json.dump(estado, f, ensure_ascii=False, indent=0)
                print('%3d/%d %-44s %4dx%-4d %4d KB q%d' % (n + 1, len(es), e['arquivo'], w, h, kb, q), flush=True)
            except Exception as ex:  # uma imagem que falha não derruba o lote
                recusadas.append('%s: falhou o download ou o tratamento: %s' % (e['arquivo'], ex))
                continue
        if not os.path.exists(saida):
            continue
        e['_lic'] = rot
        e['_pagina'] = v.get('pagina') or ('https://commons.wikimedia.org/wiki/' + e['titulo'].replace(' ', '_'))
        e['_dim'] = estado.get(e['arquivo'], {})
        e['_orig'] = (v.get('obra_original') or e['titulo'][5:]).replace('\n', ' ').strip()
        if e['ano'] == '?':
            # data do registro do museu (Cleveland e Art Institute trazem a data no próprio registro)
            e['ano'] = ano_pt(v.get('data'))
        prontas.append(e)
    gravar_js(prontas)
    gravar_creditos(prontas)
    if '--limpar' in argv:
        usados = {e['arquivo'] for e in prontas}
        for f in os.listdir(L.DESTINO):
            if f not in usados:
                os.remove(os.path.join(L.DESTINO, f))
                print('apagado (sem uso):', f)
    total = sum(os.path.getsize(os.path.join(L.DESTINO, e['arquivo'])) for e in prontas)
    print('\n%d imagens prontas, %.1f MB; %d recusadas' % (len(prontas), total / 1048576, len(recusadas)))
    for r in recusadas:
        print('RECUSADA', r)


def js_str(s):
    return json.dumps(s, ensure_ascii=False)


def gravar_js(prontas):
    linhas = []
    for e in prontas:
        d = [e['arquivo'][:-4], e['arquivo'], [round(e['foco'][0], 3), round(e['foco'][1], 3)], part_de(e), round(e['nevoa'], 2), e['tom'], 1 if e['noite'] else 0,
             e['autor'], e['obra'], e['ano'], e['_pagina'], e['_lic'], e['em'], list(e['tags'])]
        linhas.append('    ' + json.dumps(d, ensure_ascii=False, separators=(',', ':')))
    with open(MOLDE, encoding='utf-8') as f:
        molde = f.read()
    dados = '[\n' + ',\n'.join(linhas) + '\n  ]'
    js = molde.replace('/*DADOS*/[]', dados)
    tmp = JS + '.part'
    with open(tmp, 'w', encoding='utf-8', newline='\n') as f:
        f.write(js)
    os.replace(tmp, JS)
    print('gravado', JS, '(%d imagens)' % len(prontas))


def gravar_creditos(prontas):
    out = ['# Créditos das paisagens reais', '',
           'Pinturas, gravuras e desenhos de mestres, em **domínio público** (obra antiga e reprodução fiel, sem direito novo:',
           'predefinições PD-Art, PD-old-100, PD-old-70 e afins) ou **CC0** (Open Access de museus). A licença de cada arquivo foi',
           'conferida nas predefinições da própria página do arquivo no Wikimedia Commons por `tools/paisagens/montar.py`; foto de',
           'moldura ou de obra 3D (Art Photo) e qualquer CC BY/BY-SA ficam de fora.', '',
           'As imagens ficam em `assets/paisagens/` (JPEG reduzido para cerca de 2000 px no lado maior; obras altas recortadas numa',
           'faixa horizontal em volta do ponto de interesse). O jogo mostra o autor, a obra e o ano no canto da paisagem.', '',
           'Total: %d imagens.' % len(prontas), '',
           '| Arquivo | Obra | Autor | Ano | Licença | Fonte | Usada em |', '|---|---|---|---|---|---|---|']
    for e in sorted(prontas, key=lambda x: (x['autor'], x['arquivo'])):
        em = ', '.join(e['em']) if e['em'] else ('epílogo' if 'epilogo' in e['tags'] else '')
        orig = e['_orig'].replace('|', '/')
        out.append('| `%s` | %s | %s | %s | %s | [%s](%s) | %s |' % (e['arquivo'], e['obra'].replace('|', '/'), e['autor'], e['ano'], e['_lic'], orig, e['_pagina'], em))
    out += ['', 'Arquivo gerado por `tools/paisagens/montar.py`; não editar à mão.', '']
    with open(CREDITOS, 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(out))


if __name__ == '__main__':
    main(sys.argv[1:])
