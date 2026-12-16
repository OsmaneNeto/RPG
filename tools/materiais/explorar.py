# -*- coding: utf-8 -*-
"""Folhas de contato para escolher as imagens dos materiais e das bases novas da Forja.

  py -3 -I tools/materiais/explorar.py                 todas as buscas de BUSCAS (abaixo)
  py -3 -I tools/materiais/explorar.py <id> [<id>...]  só estas
  py -3 -I tools/materiais/explorar.py --livre <nome> <busca> [<busca> ...]

Busca no formato de tools/itens/explorar.py (met[@dep][#t]:texto, cma:texto, aic:texto, c:texto) e também
si:texto (Smithsonian Open Access, CC0). Folhas em vaelmor_dl_materiais/folhas/<id>_<k>.jpg e a tabela número ->
referência em vaelmor_dl_materiais/folhas/<id>.json.
"""
import json
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import lib_mat as M  # noqa: E402  (redireciona a pasta de download antes de tudo)
sys.path.insert(0, os.path.join(AQUI, '..', 'itens'))
import explorar as X  # noqa: E402

L = M.L
_cand0 = X.candidatos


def candidatos(busca, n):
    if busca.startswith('si:'):
        return M.si_busca(busca[3:], limite=n)
    return _cand0(busca, n)


X.candidatos = candidatos

BUSCAS = {
    # ---------- metais
    'mat_ferro': ['met#t:ingot', 'met#t:currency bar', 'cma:ingot'],
    'mat_aco': ['met@armas#t:blade', 'met@armas#t:sword blade'],
    'mat_prata': ['met#t:silver ingot', 'cma:silver ingot', 'met#t:sycee'],
    'mat_ferro_morto': ['met#t:shackle', 'met#t:fetter', 'c:iron bloom'],
    'mat_mithral': ['si:native silver', 'met#t:platinum', 'si:platinum nugget'],
    'mat_ferro_ceu': ['si:iron meteorite', 'c:iron meteorite NASA', 'met#t:meteorite'],
    'mat_coracao_estrela': ['si:pallasite', 'si:Widmanstatten', 'c:Widmanstatten pattern meteorite'],
    # ---------- pedras
    'mat_vidro_morno': ['met#t:glass ingot', 'met#t:raw glass', 'cma:glass lump'],
    'mat_ambar': ['met#t:amber', 'cma:amber'],
    'mat_lapis': ['met#t:lapis lazuli', 'cma:lapis lazuli'],
    'mat_granada': ['met#t:garnet', 'cma:garnet'],
    'mat_obsidiana': ['met#t:obsidian', 'cma:obsidian'],
    'mat_jade': ['met#t:jade bi', 'cma:jade disk', 'met#t:jade'],
    'mat_perola_negra': ['met#t:pearl', 'cma:pearl'],
    'mat_hematita': ['met#t:hematite weight', 'met#t:hematite'],
    # ---------- runas (pedras gravadas, de culturas sem símbolo cristão)
    'mat_runa_brasa': ['met#t:carnelian amulet', 'met#t:carnelian seal'],
    'mat_runa_geada': ['met#t:rock crystal seal', 'met#t:crystal seal'],
    'mat_runa_trovao': ['met#t:hematite cylinder seal', 'c:Kylver stone'],
    'mat_runa_relampago': ['met#t:stamp seal', 'met#t:steatite seal'],
    'mat_runa_acido': ['met#t:inscribed stone', 'met#t:inscribed block', 'met#t:inscribed plaque'],
    'mat_runa_peste': ['met#t:serpentine amulet', 'met#t:inscribed amulet'],
    # ---------- místicos
    'mat_cinza_aspecto': ['met#t:cinerary urn', 'cma:cinerary urn', 'met#t:ash urn'],
    'mat_osso_sombra': ['met#t:oracle bone', 'cma:oracle bone', 'met#t:carved bone'],
    'mat_lagrima': ['met#t:unguentarium', 'met#t:tear bottle'],
    'mat_seiva': ['met#t:amber glass bottle', 'met#t:flask'],
    'mat_coral_negro': ['met#t:coral', 'cma:coral'],
    'mat_vidro_memoria': ['met@egito#t:mirror', 'met#t:mirror'],
    # ---------- bases novas (armas do SRD que faltavam, armaduras, focos e ferramentas)
    'clava': ['met#t:war club', 'cma:war club'],
    'clava_grande': ['met#t:club', 'cma:club'],
    'martelo_leve': ['met@armas#t:hammer', 'met#t:hammer'],
    'foice_curta': ['met#t:sickle', 'cma:sickle'],
    'glaive': ['met@armas#t:glaive'],
    'lanca_montaria': ['met@armas#t:lance', 'met#t:tournament lance'],
    'pique': ['met@armas#t:pike', 'met#t:pike head'],
    'malho': ['met@armas#t:maul', 'met#t:war hammer', 'met#t:mallet'],
    'maca_estrela': ['met@armas#t:morning star', 'met#t:morningstar'],
    'picareta_guerra': ['met@armas#t:war pick', 'met#t:horseman\'s pick', 'met#t:crow\'s beak'],
    'chicote': ['met#t:whip', 'cma:whip'],
    'zarabatana': ['met#t:blowgun', 'met#t:blowpipe', 'cma:blowgun'],
    'besta_pesada': ['met@armas#t:crossbow', 'met#t:crossbow with cranequin'],
    'foice_guerra': ['met@armas#t:war scythe', 'met#t:scythe'],
    'acolchoada': ['met#t:arming doublet', 'met#t:gambeson', 'met#t:padded'],
    'cota_aneis': ['met@armas#t:mail shirt', 'met#t:mail coat'],
    'varinha': ['met#t:apotropaic wand', 'met#t:wand'],
    'orbe': ['met#t:rock crystal sphere', 'met#t:crystal ball', 'met#t:sphere'],
    'totem': ['met#t:staff finial', 'met#t:staff head', 'cma:staff finial'],
    'picareta': ['met#t:miner\'s axe', 'met#t:pickaxe', 'met#t:pick'],
    'lanterna': ['met#t:lantern', 'cma:lantern'],
    'gancho': ['met#t:grapnel', 'c:grappling hook', 'met#t:hook'],
    'ferramentas_ferreiro': ['met#t:tongs', 'cma:tongs', 'met#t:anvil'],
}


def rodar(nome, buscas, n=15, col=6):
    vistos, itens = set(), []
    for b in buscas:
        try:
            cs = X.candidatos(b, n)
        except Exception as e:  # rede instável: segue com a próxima busca
            print('  falhou', b, str(e)[:120], flush=True)
            continue
        for i in cs:
            if i['ref'] in vistos:
                continue
            vistos.add(i['ref'])
            itens.append(i)
    saida, tab = [], {}
    for num, i in enumerate(itens, 1):
        i['_susp'] = L.suspeito(i)
        arq = None
        try:
            arq = L.baixar(i['thumb'], L.MINI, L.chave_de(i['ref']))
        except Exception as e:
            print('  sem miniatura', i['ref'], str(e)[:80], flush=True)
        saida.append((num, i, arq))
        tab[num] = i
    with open(os.path.join(L.FOLHAS, nome + '.json'), 'w', encoding='utf-8') as f:
        json.dump(tab, f, ensure_ascii=False, indent=1)
    linhas = ['%3d %-16s %s | %s | %s%s' % (num, i['ref'], (i.get('titulo') or '')[:60], (i.get('data') or '')[:20], (i.get('desc') or '')[:60], ('  !! ' + i['_susp']) if i['_susp'] else '') for num, i, arq in saida]
    with open(os.path.join(L.FOLHAS, nome + '.txt'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(linhas))
    folhas = X.folha(nome, saida, col=col) if saida else []
    print('%-22s %d candidatos, %d folha(s)' % (nome, len(saida), len(folhas)), flush=True)


def main():
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    a = sys.argv[1:]
    if a and a[0] == '--livre':
        rodar(a[1], a[2:])
        return
    ids = a or list(BUSCAS)
    for k in ids:
        try:
            rodar(k, BUSCAS[k])
        except Exception as e:
            print('FALHA', k, str(e)[:160], flush=True)


if __name__ == '__main__':
    main()
