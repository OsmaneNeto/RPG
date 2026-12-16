# -*- coding: utf-8 -*-
"""Baixa e monta as imagens dos materiais de forja e das bases novas da Forja.

  py -3 -I tools/materiais/montar.py --baixar [id ...]   baixa o escolhido (tools/materiais/escolhas.py) para
                                                        vaelmor_dl_materiais/raw/<id>.<ext> (+ <id>.json)
  py -3 -I tools/materiais/montar.py [--tudo] [id ...]  raw -> assets/materiais/<id>.jpg (cartão 720x720 de
                                                        tools/itens/processar.py), js/acervo_materiais.js,
                                                        docs/CREDITOS_MATERIAIS.md e a folha de revisão

Só grava mídia com cabeçalho conferido (JPEG, PNG, GIF, WebP); Commons só com licença PD ou CC0 conferida no
wikitexto; registro com termo proibido (cruz, santo, nudez, criança...) é recusado.
"""
import hashlib
import json
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import lib_mat as M  # noqa: E402
sys.path.insert(1, os.path.join(AQUI, '..', 'itens'))
import processar as P  # noqa: E402
from PIL import Image, ImageDraw  # noqa: E402
import importlib.util  # noqa: E402

# carrega tools/materiais/escolhas.py pelo caminho: tools/itens também tem um escolhas.py, e ele vem antes no sys.path
_esp = importlib.util.spec_from_file_location('escolhas_materiais', os.path.join(AQUI, 'escolhas.py'))
_esc = importlib.util.module_from_spec(_esp)
_esp.loader.exec_module(_esc)
ESCOLHAS = _esc.ESCOLHAS

L = M.L
SAIDA = os.path.join(L.RAIZ, 'assets', 'materiais')
JS = os.path.join(L.RAIZ, 'js', 'acervo_materiais.js')
DOC = os.path.join(L.RAIZ, 'docs', 'CREDITOS_MATERIAIS.md')
ESTADO = os.path.join(L.DL, 'estado_montagem.json')
OPCOES = ('crop', 'modo', 'rot', 'ocupa', 'tol', 'liso', 'pad', 'vazar')
ARMAS = ('clava', 'clava_grande', 'martelo_leve', 'foice_curta', 'glaive', 'lanca_montaria', 'pique', 'malho', 'maca_estrela',
         'picareta_guerra', 'chicote', 'zarabatana', 'besta_pesada', 'foice_guerra')


def valida(id_, esc):
    return esc and esc[0] and '?' not in esc[0]


def feito(id_):
    a = os.path.join(L.RAW, id_ + '.json')
    if not os.path.exists(a):
        return None
    with open(a, encoding='utf-8') as f:
        return json.load(f).get('ref')


def url_de(i):
    if i['ref'].startswith('met:'):
        return i['thumb']
    if i['ref'].startswith('c:'):
        return i['thumb'] or i['url']
    return i['url'] or i['thumb']


def baixar_um(id_, esc):
    ref, op = esc[0], (esc[1] if len(esc) > 1 else {})
    i = L.info(ref)
    if not i:
        raise RuntimeError('sem informação (ou sem domínio público) para ' + ref)
    if ref.startswith('c:'):
        lic = L.c_licenca_ok(ref[2:])
        if not lic:
            raise RuntimeError('licença do Commons não conferida: ' + ref)
        i['licenca'] = lic
    if L.suspeito(i) and not op.get('ok_texto'):
        raise RuntimeError('registro com termo proibido (%s): %s' % (L.suspeito(i), ref))
    if feito(id_) != ref:
        for ext in ('.jpg', '.png', '.gif', '.webp'):
            if os.path.exists(os.path.join(L.RAW, id_ + ext)):
                os.remove(os.path.join(L.RAW, id_ + ext))
    arq = L.baixar(url_de(i), L.RAW, id_)
    with open(os.path.join(L.RAW, id_ + '.json'), 'w', encoding='utf-8') as f:
        json.dump(dict(i, arquivo=os.path.basename(arq)), f, ensure_ascii=False, indent=1)
    return arq


def raw_de(id_):
    with open(os.path.join(L.RAW, id_ + '.json'), encoding='utf-8') as f:
        meta = json.load(f)
    return os.path.join(L.RAW, meta['arquivo']), meta


def credito_curto(m):
    autor = (m.get('autor') or '').strip()
    data = (m.get('data') or '').strip()
    meio = ', '.join(x for x in [autor if autor and autor not in ('Autor desconhecido', 'Smithsonian Institution') else '', data] if x)
    acervo = {'The Metropolitan Museum of Art': 'The Met', 'Smithsonian Institution': 'Smithsonian'}.get(m.get('acervo'), m.get('acervo') or '')
    lic = 'CC0' if 'CC0' in (m.get('licenca') or '') or 'zero' in (m.get('licenca') or '').lower() else 'domínio público'
    titulo = (m.get('titulo') or 'Sem título').replace('File:', '').rsplit('.', 1)[0] if (m.get('titulo') or '').startswith('File:') else (m.get('titulo') or 'Sem título')
    return '%s%s · %s, %s' % (titulo, ' (%s)' % meio if meio else '', acervo, lic)


def folha_revisao(ids):
    lado, col = 180, 8
    nl = (len(ids) + col - 1) // col
    im = Image.new('RGB', (col * lado, nl * (lado + 18)), (0, 0, 0))
    d = ImageDraw.Draw(im)
    for j, id_ in enumerate(ids):
        x, y = (j % col) * lado, (j // col) * (lado + 18)
        t = Image.open(os.path.join(SAIDA, id_ + '.jpg'))
        t.thumbnail((lado - 4, lado - 4))
        im.paste(t, (x + 2, y + 2))
        d.text((x + 3, y + lado), id_[:26], fill=(230, 210, 160))
    arq = os.path.join(L.FOLHAS, 'final_materiais.jpg')
    im.save(arq, quality=84)
    return arq


def escrever_js(dados):
    linhas = ',\n'.join('  %s: %s' % (k, json.dumps(v, ensure_ascii=False)) for k, v in sorted(dados.items()))
    js = """/* Crônicas de Vaelmor — imagens dos materiais de forja e das bases novas da Forja (objetos reais de museu e
   espécimes, domínio público e CC0). Gerado por tools/materiais/montar.py a partir de tools/materiais/escolhas.py; não
   editar à mão. Imagens em assets/materiais/<id>.jpg (cartão 720x720, como os itens); créditos completos em
   docs/CREDITOS_MATERIAIS.md. Cada imagem entra por ITENS_IMG.registrar(id, { src, credito, fonte, licenca })
   (js/acervo_itens.js); sem a função, por ITENS_IMG._reg, com guarda. */
'use strict';

const ACERVO_MATERIAIS = {
%s
};

(function () {
  if (typeof ITENS_IMG === 'undefined' || !ITENS_IMG) return;
  for (const [id, d] of Object.entries(ACERVO_MATERIAIS)) {
    if (typeof ITENS_IMG.registrar === 'function') ITENS_IMG.registrar(id, d);
    else if (ITENS_IMG._reg) ITENS_IMG._reg[id] = d;
  }
  if (ITENS_IMG._par) ITENS_IMG._par = {};
})();
""" % linhas
    with open(JS, 'w', encoding='utf-8', newline='\n') as f:
        f.write(js)


def escrever_doc(creditos):
    l = ['# Créditos das imagens dos materiais de forja e das bases da Forja', '',
         'Cada material de forja (js/materiais.js) e cada base nova da Forja (js/forja.js: as armas do SRD que o jogo ainda',
         'não tinha, duas armaduras, os focos e as ferramentas) tem a imagem de um objeto real de museu ou de um espécime de',
         'coleção, em domínio público ou CC0, conferida item por item: licença no registro do acervo (Met Open Access,',
         'Cleveland Museum of Art Open Access, Smithsonian Open Access) ou no wikitexto do Wikimedia Commons, e os bytes do',
         'arquivo conferidos (só JPEG, PNG, GIF ou WebP). Nada de símbolo cristão, nudez, criança ou foto com gente; as',
         'réguas das fotos de museu foram cortadas. Gerado por `py -3 -I tools/materiais/montar.py`.', '',
         'As imagens dos itens que os jogadores forjam são enviadas por eles e ficam só no save de cada crônica.', '',
         '| Id | Arquivo | Objeto | Acervo | Licença | Fonte |', '|---|---|---|---|---|---|']
    for id_, m in creditos:
        titulo = (m.get('titulo') or '').replace('|', '/').replace('File:', '')
        autor = (m.get('autor') or '').replace('|', '/')
        data = (m.get('data') or '').replace('|', '/')
        obj = '%s%s' % (titulo, ' (%s)' % ', '.join(x for x in [autor if autor not in ('Autor desconhecido',) else '', data] if x) if (autor or data) else '')
        l.append('| %s | assets/materiais/%s.jpg | %s | %s | %s | %s |' % (id_, id_, obj[:160], m.get('acervo') or '', m.get('licenca') or '', m.get('pagina') or ''))
    with open(DOC, 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(l) + '\n')


def main():
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    a = sys.argv[1:]
    if '--baixar' in a:
        ids = [x for x in a if not x.startswith('--')] or [k for k, e in ESCOLHAS.items() if valida(k, e) and feito(k) != e[0]]
        falhas = []
        for k in ids:
            try:
                arq = baixar_um(k, ESCOLHAS[k])
                print('ok   ', k, os.path.basename(arq), flush=True)
            except Exception as e:
                falhas.append(k)
                print('FALHA', k, str(e)[:160], flush=True)
        print('%d baixados, %d falhas %s' % (len(ids) - len(falhas), len(falhas), ' '.join(falhas)))
        return
    tudo = '--tudo' in a
    pedidos = [x for x in a if not x.startswith('--')]
    estado = {}
    if os.path.exists(ESTADO):
        with open(ESTADO, encoding='utf-8') as f:
            estado = json.load(f)
    os.makedirs(SAIDA, exist_ok=True)
    dados, creditos, faltam = {}, [], []
    for id_, esc in ESCOLHAS.items():
        if not valida(id_, esc):
            faltam.append(id_)
            continue
        op = esc[1] if len(esc) > 1 else {}
        try:
            src, meta = raw_de(id_)
        except FileNotFoundError:
            faltam.append(id_)
            continue
        if meta.get('ref') != esc[0]:
            faltam.append(id_)
            continue
        kw = {k: op[k] for k in OPCOES if k in op}
        if 'rot' not in kw and id_ in ARMAS:
            kw['rot'] = 'auto'
        assin = hashlib.md5(json.dumps([os.path.basename(src), os.path.getsize(src), kw, P.LADO], sort_keys=True).encode()).hexdigest()
        arq = os.path.join(SAIDA, id_ + '.jpg')
        if tudo or id_ in pedidos or estado.get(id_) != assin or not os.path.exists(arq):
            r = P.cartao(src, arq, **kw)
            estado[id_] = assin
            print('%-22s %s' % (id_, r), flush=True)
        dados[id_] = {'src': 'assets/materiais/%s.jpg' % id_, 'credito': credito_curto(meta), 'fonte': meta.get('pagina') or '', 'licenca': meta.get('licenca') or ''}
        creditos.append((id_, meta))
    with open(ESTADO, 'w', encoding='utf-8') as f:
        json.dump(estado, f, indent=0)
    for nome in os.listdir(SAIDA):
        if nome.endswith('.jpg') and nome[:-4] not in dados:
            os.remove(os.path.join(SAIDA, nome))
    escrever_js(dados)
    escrever_doc(creditos)
    print('folha:', folha_revisao(sorted(dados)))
    print('\n%d com imagem; faltam: %s' % (len(dados), ' '.join(faltam) or 'nenhum'))


if __name__ == '__main__':
    main()
