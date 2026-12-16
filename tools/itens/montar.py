# -*- coding: utf-8 -*-
"""Monta as imagens dos itens: DL/raw/<id>.* -> assets/itens/<id>.jpg (cartão 720x720), e gera
js/acervo_itens.js (dados + API de tools/itens/api_itens_img.js) e docs/CREDITOS_ITENS.md.
Também grava folhas de revisão em DL/folhas/final_<k>.jpg.

  py -3 -I tools/itens/montar.py [--tudo] [id ...]    (sem --tudo, só refaz o cartão do que mudou)
"""
import hashlib
import json
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_itens as L  # noqa: E402
import processar as P  # noqa: E402
from escolhas import ESCOLHAS  # noqa: E402
from PIL import Image, ImageDraw  # noqa: E402

AQUI = os.path.dirname(os.path.abspath(__file__))
SAIDA = os.path.join(L.RAIZ, 'assets', 'itens')
JS = os.path.join(L.RAIZ, 'js', 'acervo_itens.js')
DOC = os.path.join(L.RAIZ, 'docs', 'CREDITOS_ITENS.md')
ESTADO = os.path.join(L.DL, 'estado_montagem.json')
OPCOES = ('crop', 'modo', 'rot', 'ocupa', 'tol', 'liso', 'pad', 'vazar')


def itens_do_jogo():
    """Nomes e tipos de SRD.itens (com os de C.item), lidos do próprio jogo."""
    arq = os.path.join(L.DL, 'itens.json')
    subprocess.run(['node', os.path.join(AQUI, 'listar.js'), '--json', arq], check=True, cwd=L.RAIZ)
    with open(arq, encoding='utf-8') as f:
        return {x['id']: x for x in json.load(f)}


def raw_de(id_):
    with open(os.path.join(L.RAW, id_ + '.json'), encoding='utf-8') as f:
        meta = json.load(f)
    return os.path.join(L.RAW, meta['arquivo']), meta


def credito_curto(m):
    autor = (m.get('autor') or '').strip()
    data = (m.get('data') or '').strip()
    meio = ', '.join(x for x in [autor if autor and autor != 'Autor desconhecido' else '', data] if x)
    acervo = {'The Metropolitan Museum of Art': 'The Met'}.get(m.get('acervo'), m.get('acervo') or '')
    lic = 'CC0' if 'CC0' in (m.get('licenca') or '') else 'domínio público'
    return '%s%s · %s, %s' % (m.get('titulo') or 'Sem título', ' (%s)' % meio if meio else '', acervo, lic)


def folhas_revisao(ids, nomes):
    lado, col = 180, 8
    por = col * 5
    for k in range(0, len(ids), por):
        lote = ids[k:k + por]
        nl = (len(lote) + col - 1) // col
        im = Image.new('RGB', (col * lado, nl * (lado + 18)), (0, 0, 0))
        d = ImageDraw.Draw(im)
        for j, id_ in enumerate(lote):
            x, y = (j % col) * lado, (j // col) * (lado + 18)
            t = Image.open(os.path.join(SAIDA, id_ + '.jpg'))
            t.thumbnail((lado - 4, lado - 4))
            im.paste(t, (x + 2, y + 2))
            d.text((x + 3, y + lado), id_[:26], fill=(230, 210, 160))
        im.save(os.path.join(L.FOLHAS, 'final_%d.jpg' % (k // por + 1)), quality=82)


def main():
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    a = sys.argv[1:]
    tudo = '--tudo' in a
    pedidos = [x for x in a if not x.startswith('--')]
    jogo = itens_do_jogo()
    estado = {}
    if os.path.exists(ESTADO):
        with open(ESTADO, encoding='utf-8') as f:
            estado = json.load(f)
    os.makedirs(SAIDA, exist_ok=True)
    dados, creditos, faltam, feitos = {}, [], [], []
    for id_, esc in ESCOLHAS.items():
        if id_ not in jogo:
            print('aviso: %s não existe mais em SRD.itens' % id_)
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
        if 'rot' not in kw and jogo[id_]['k'] == 'arma':
            kw['rot'] = 'auto'
        assin = hashlib.md5(json.dumps([os.path.basename(src), os.path.getsize(src), kw, P.LADO], sort_keys=True).encode()).hexdigest()
        arq = os.path.join(SAIDA, id_ + '.jpg')
        if tudo or id_ in pedidos or estado.get(id_) != assin or not os.path.exists(arq):
            r = P.cartao(src, arq, **kw)
            estado[id_] = assin
            print('%-22s %s' % (id_, r), flush=True)
        feitos.append(id_)
        dados[id_] = {'src': 'assets/itens/%s.jpg' % id_, 'credito': credito_curto(meta), 'fonte': meta.get('pagina') or '', 'licenca': meta.get('licenca') or ''}
        creditos.append((id_, meta))
    with open(ESTADO, 'w', encoding='utf-8') as f:
        json.dump(estado, f, indent=0)
    # arquivos que sobraram de escolhas antigas
    for nome in os.listdir(SAIDA):
        if nome.endswith('.jpg') and nome[:-4] not in dados:
            os.remove(os.path.join(SAIDA, nome))
    escrever_js(dados)
    escrever_doc(creditos, jogo)
    folhas_revisao(feitos, jogo)
    sem = [i for i in jogo if i not in dados]
    print('\n%d itens com imagem própria; %d sem (herdam de um parente): %s' % (len(dados), len(sem), ' '.join(sem)))
    if faltam:
        print('faltam baixar: ' + ' '.join(faltam))


def escrever_js(dados):
    with open(os.path.join(AQUI, 'api_itens_img.js'), encoding='utf-8') as f:
        api = f.read()
    linhas = ',\n'.join('  %s: %s' % (k, json.dumps(v, ensure_ascii=False)) for k, v in sorted(dados.items()))
    txt = ('/* Crônicas de Vaelmor — imagens dos itens (objetos reais de museu, domínio público e CC0).\n'
           '   Gerado por tools/itens/montar.py a partir de tools/itens/escolhas.py; não editar à mão.\n'
           '   Imagens em assets/itens/<id>.jpg (cartão 720×720: o objeto sobre fundo escuro com vinheta, cor real);\n'
           '   créditos completos em docs/CREDITOS_ITENS.md.\n\n'
           '     ITENS_IMG.de(id)         -> { src, credito, fonte, licenca, de?, enviada? } | null   (de: parente que emprestou a imagem)\n'
           '     ITENS_IMG.html(id, tam)  -> \'<img class="item-img item-img-<tam>" ...>\' | \'\'   (tam: \'p\' 44 px, \'m\' 120 px, \'g\' ficha)\n'
           '     ITENS_IMG.registrar(id, { src, credito, fonte?, licenca? }) -> true | false   (outro módulo registra em tempo de execução)\n'
           '   Ordem: SRD.itens[id].img (dataURL enviada pelo jogador para o item que forjou; crédito "imagem enviada por <autor>"),\n'
           '   a registrada, a do acervo abaixo. Item novo do conteúdo, sem nenhuma delas, herda em tempo de execução a de um\n'
           '   parente (a base, a mesma família de nome, o mesmo tipo) até ganhar uma escolha em tools/itens/escolhas.py. */\n'
           "'use strict';\n\n"
           'const ACERVO_ITENS = {\n' + linhas + '\n};\n\n' + api)
    with open(JS, 'w', encoding='utf-8', newline='\n') as f:
        f.write(txt)


def escrever_doc(creditos, jogo):
    ordem = {k: i for i, k in enumerate(jogo)}
    creditos.sort(key=lambda c: ordem.get(c[0], 9999))
    esc = lambda s: str(s or '').replace('|', '/').replace('\n', ' ').strip()
    conta = {}
    for _, m in creditos:
        conta[m.get('acervo') or '?'] = conta.get(m.get('acervo') or '?', 0) + 1
    fonte_n = {'The Metropolitan Museum of Art': 'The Metropolitan Museum of Art, Open Access (CC0, `isPublicDomain: true` na API)',
               'Cleveland Museum of Art': 'Cleveland Museum of Art, Open Access (CC0)',
               'Art Institute of Chicago': 'Art Institute of Chicago (domínio público, pela API)',
               'Wikimedia Commons': 'Wikimedia Commons (domínio público ou CC0, conferido no wikitexto da página do arquivo)'}
    out = ['# Créditos das imagens dos itens', '',
           'Cada item da Biblioteca (aba "Biblioteca") tem a foto de um objeto real de museu, em domínio público ou sob '
           'CC0 (Creative Commons Zero), com a licença conferida na fonte:', '']
    out += ['- %s: %d %s' % (fonte_n.get(k, k), n, 'imagem' if n == 1 else 'imagens') for k, n in sorted(conta.items(), key=lambda x: -x[1])]
    out += ['',
           'Tratamento: o objeto foi recortado do fundo de estúdio (ou fundido pelas bordas, quando o fundo tem textura) e '
           'posto num cartão escuro com vinheta, 720×720 px. A cor real do objeto não foi alterada. Objetos compridos '
           '(espadas, lanças, cajados) foram girados para a diagonal.', '',
           'Gerado por `tools/itens/montar.py` a partir de `tools/itens/escolhas.py`.', '',
           '| Item | Arquivo | Objeto | Autor ou cultura | Data | Acervo e número | Licença | Fonte |',
           '|---|---|---|---|---|---|---|---|']
    for id_, m in creditos:
        out.append('| %s | `assets/itens/%s.jpg` | %s | %s | %s | %s %s | %s | %s |' % (
            esc(jogo[id_]['n']), id_, esc(m.get('titulo')), esc(m.get('autor')), esc(m.get('data')),
            esc(m.get('acervo')), esc(m.get('num')), esc(m.get('licenca')), esc(m.get('pagina'))))
    out.append('')
    with open(DOC, 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(out))


if __name__ == '__main__':
    main()
