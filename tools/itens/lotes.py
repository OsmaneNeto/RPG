# -*- coding: utf-8 -*-
"""Roda várias buscas de uma vez e gera as folhas de contato (DL/folhas/<lote>_<k>.jpg).

  py -3 -I tools/itens/lotes.py [lote ...]      (sem argumento: todos os lotes que ainda não têm folha)
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_itens as L  # noqa: E402
import explorar as E  # noqa: E402

LOTES = {
    'espadas': [('met@armas#t:sword', 48)],
    'espadas2': [('met@armas#t:two-handed sword', 12), ('met@armas#t:short sword', 12), ('met@armas#t:falchion', 6), ('met@greco_romana#t:sword', 8), ('met@armas#t:hanger', 6)],
    'rapieiras': [('met@armas#t:rapier', 24), ('met@armas#t:smallsword', 6)],
    'cimitarras': [('met@armas#t:shamshir', 12), ('met@armas#t:saber', 12), ('met@armas#t:kilij', 6), ('met@armas#t:scimitar', 6)],
    'machados': [('met@armas#t:axe', 42)],
    'martelos': [('met@armas#t:war hammer', 18), ('met@armas#t:hammer', 12)],
    'macas': [('met@armas#t:mace', 24), ('met@armas#t:flail', 12)],
    'hastes': [('met@armas#t:spear', 15), ('met@armas#t:javelin', 8), ('met@armas#t:halberd', 15), ('met@armas#t:trident', 6), ('met@armas#t:military fork', 6)],
    'arcos': [('met@armas#t:bow', 24), ('met@armas#t:crossbow', 24)],
    'fundas': [('met@armas#t:sling', 6), ('met@africa_oceania_americas#t:sling', 12), ('met@armas#t:dart', 8), ('met@armas#t:arrow', 6)],
    'cajados': [('met@africa_oceania_americas#t:staff', 18), ('met#t:walking stick', 12), ('met@armas#t:staff', 8), ('met#t:cane', 8)],
    'armaduras': [('met@armas#t:armor', 36)],
    'armaduras2': [('met@armas#t:half armor', 8), ('met@armas#t:brigandine', 8), ('met@armas#t:shirt of mail', 10), ('met@armas#t:mail', 10), ('met@armas#t:scale', 8), ('met@armas#t:cuirass', 10), ('met@armas#t:leather', 8), ('met@armas#t:splint', 6), ('met@armas#t:jack', 4), ('met@armas#t:coat of plates', 6)],
    'escudos': [('met@armas#t:shield', 42), ('met@armas#t:buckler', 6), ('met@armas#t:dhal', 6)],
    'frascos': [('met@islamica#t:bottle', 20), ('met@greco_romana#t:flask', 15), ('met@greco_romana#t:bottle', 15), ('met@europeia#t:flask', 10), ('met#t:sphero-conical vessel', 8)],
    'frascos2': [('met#t:unguentarium', 12), ('met#t:scent bottle', 15), ('met#t:perfume bottle', 10), ('met@americana#t:bottle', 15), ('met@europeia#t:bottle', 15)],
    'aneis': [('met#t:ring', 42), ('met#t:signet ring', 12)],
    'pingentes': [('met#t:amulet', 20), ('met#t:pendant', 25)],
    'espelhos': [('met#t:mirror', 30), ('met#t:hand mirror', 8), ('met#t:mirror case', 6)],
    'lanternas': [('met#t:lantern', 20), ('met#t:lamp', 24)],
    'livros': [('met#t:bookbinding', 20), ('met#t:account book', 8), ('met#t:ledger', 6), ('met#t:notebook', 8), ('met#t:book cover', 8)],
    'chaves': [('met#t:key', 36)],
    'luvas': [('met@traje#t:gloves', 24), ('met#t:mitts', 6)],
    'fusos': [('met#t:spindle', 15), ('met#t:distaff', 6), ('met#t:spindle whorl', 6)],
    'contas': [('met#t:beads', 18), ('met#t:prayer beads', 10), ('met#t:necklace', 18)],
    'mantos': [('met@traje#t:cloak', 18), ('met@traje#t:cape', 18), ('met@traje#t:mantle', 8)],
    'trajes': [('met@traje#t:uniform', 12), ('met@traje#t:coat', 18), ('met#t:patchwork', 8), ('met@traje#t:handkerchief', 12)],
    'cintos': [('met#t:belt', 24), ('met#t:girdle', 6)],
    'diademas': [('met#t:diadem', 18), ('met#t:tiara', 8), ('met#t:circlet', 6)],
    'broches': [('met#t:brooch', 30), ('met#t:fibula', 10)],
    'lunetas': [('met#t:telescope', 10), ('met#t:spyglass', 6), ('met#t:reading glass', 6), ('met#t:magnifying glass', 6), ('met#t:lens', 6), ('met#t:spectacles', 6)],
    'tacas': [('met#t:goblet', 18), ('met#t:beaker', 12), ('met#t:tea bowl', 12), ('met#t:cup', 12)],
    'potes': [('met#t:storage jar', 15), ('met#t:lidded jar', 12), ('met#t:cinerary urn', 12), ('met#t:ointment jar', 8), ('met#t:jar', 15)],
    'mar': [('met#t:shell', 15), ('met#t:conch', 8), ('met#t:pearl', 12), ('met#t:feather', 15), ('met#t:fishhook', 12)],
    'pedras': [('met#t:pebble', 8), ('met#t:weight', 18), ('met#t:stone', 12), ('met#t:touchstone', 4), ('met#t:hand warmer', 8)],
    'ferros': [('met#t:nail', 15), ('met#t:bell', 24), ('met#t:clapper', 6)],
    'documentos': [('met#t:charter', 12), ('met#t:document', 12), ('met#t:letter', 10), ('met#t:certificate', 8), ('met#t:promissory note', 6), ('met#t:deed', 6)],
    'cordas': [('met#t:quipu', 8), ('met#t:khipu', 8), ('met#t:rope', 8), ('met#t:cord', 10), ('met#t:knotted', 6)],
    'vidros': [('met@greco_romana#t:fragment glass', 12), ('met@islamica#t:fragment', 12), ('met#t:glass plaque', 8), ('met#t:engraved glass', 8)],
    'madeiras': [('met#t:bird', 24), ('met#t:decoy', 8), ('met#t:toy', 8)],
    'selos': [('met#t:seal', 20), ('met#t:stamp', 12), ('met#t:printing block', 6)],
    'cabacas': [('met#t:gourd', 12), ('met#t:calabash', 8), ('met#t:canteen', 8), ('met#t:costrel', 6), ('met#t:pilgrim flask', 10)],
    'diversos': [('met#t:diamond', 10), ('met#t:leaf', 12), ('met#t:gorget', 12), ('met#t:badge', 12), ('met#t:bottle case', 6), ('met#t:cellaret', 6), ('met#t:traveling case', 6)],
    'naturezas': [('met@pintura#t:still life', 24), ('met#t:bread', 8), ('met#t:ham', 4)],
}
LOTES.update({
    'extras1': [('met@armas#t:yumi', 8), ('met@armas#t:longbow', 6), ('met@asia#t:bow', 10), ('met#t:sphero', 10), ('met#t:grenade', 8),
                ('met@armas#t:lamellar', 8), ('met@armas#t:battle-axe', 8), ('met@armas#t:poleaxe', 8), ('met@armas#t:pollaxe', 8), ('met@armas#t:horseman', 8)],
    'extras2': [('cma:scale armor', 10), ('cma:sling', 6), ('cma:iron key', 12), ('cma:bell', 12), ('cma:pebble', 6), ('cma:glass flask', 12), ('cma:goblet', 8)],
    'mascate': [('met#t:salt cellar', 10), ('met#t:candle', 10), ('met#t:plumb bob', 6), ('met#t:plummet', 6), ('met#t:eye inlay', 8), ('met#t:inlaid eye', 6),
                ('met#t:token', 10), ('met#t:sealing wax', 6), ('met@armas#t:gauntlet', 8), ('met#t:sphero-conical', 8), ('cma:sphero-conical', 6), ('met#t:hand grenade', 6)],
    'extras4': [('cma:telescope', 8), ('cma:spyglass', 6), ('cma:bow arrows', 8), ('cma:diamond ring', 6), ('cma:autumn leaves', 8), ('cma:charter seal', 8),
                ('cma:wax seal', 8), ('cma:document', 8), ('met@armas#t:bow (yumi)', 6), ('met#t:telescope', 4), ('met#t:diamond', 6), ('met#t:wax seal', 6)],
    'extras5': [('c:tally sticks', 12), ('c:medieval tally stick', 8), ('c:charter wax seals parchment', 12), ('c:English longbow museum', 8), ('c:brass telescope museum', 10), ('c:rough diamond crystal', 8)],
    'extras6': [('met#t:fire drill', 6), ('met#t:fire sticks', 6), ('met#t:tally', 6), ('met#t:bundle', 8), ('met#t:twig', 6), ('met#t:sticks', 8), ('cma:tally stick', 6),
                ('met#t:sling', 4), ('met#t:longbow', 4), ('met@africa_oceania_americas#t:bow', 10), ('met#t:leaf', 4), ('cma:maple leaf', 6), ('cma:sling', 4)],
    'extras3': [('aic:tally stick', 6), ('aic:iron key', 10), ('aic:quipu', 6), ('aic:diamond', 6), ('aic:still life bread', 10), ('aic:feather', 10), ('aic:maple leaves', 8)],
})


def rodar(nome, buscas):
    vistos, itens = set(), []
    for b, n in buscas:
        try:
            cs = E.candidatos(b, n)
        except Exception as e:
            print('  falhou', b, e, flush=True)
            continue
        for i in cs:
            if i['ref'] not in vistos:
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
    with open(os.path.join(L.FOLHAS, nome + '.txt'), 'w', encoding='utf-8') as f:
        for num, i, arq in saida:
            f.write('%3d %-14s %s | %s | %s%s\n' % (num, i['ref'], (i.get('titulo') or '')[:70], (i.get('data') or '')[:24], (i.get('desc') or '')[:70], ('  !! ' + i['_susp']) if i['_susp'] else ''))
    fs = E.folha(nome, saida, col=8, lado=200)
    print(nome, len(itens), 'itens,', len(fs), 'folha(s)', flush=True)


def main():
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    nomes = sys.argv[1:] or [n for n in LOTES if not os.path.exists(os.path.join(L.FOLHAS, n + '.txt'))]
    for n in nomes:
        rodar(n, LOTES[n])


if __name__ == '__main__':
    main()
