# -*- coding: utf-8 -*-
"""Lista arquivos de áudio de várias categorias do Commons (com um nível de subcategorias)
e grava em DL/cats_<lote>.txt. Uso: py -3 -I categorias.py <lote>"""
import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_musica as L

AUD = re.compile(r'\.(ogg|oga|opus|mp3|flac|wav|webm)$', re.I)
LOTES = {
    'a': ['Symphony No. 25 (Mozart)', 'Symphony No. 7 (Beethoven)', 'Don Giovanni', 'Ave verum corpus (Mozart)', 'Requiem (Mozart)',
          'Miserere (Allegri)', 'The Planets', 'Ride of the Valkyries', 'Night on Bald Mountain', 'Symphony No. 9 (Dvořák)',
          'Symphony No. 4 (Tchaikovsky)', 'Symphony No. 6 (Tchaikovsky)', 'Peer Gynt (Grieg)', 'Symphony No. 5 (Beethoven)'],
    'b': ['Audio files of medieval music', 'Audio files of Renaissance music', 'Audio files of Gregorian chant', 'Gregorian chant',
          'Estampie', 'Saltarello', 'Cantigas de Santa Maria', 'Audio files of music by John Dowland', 'Audio files of music by Michael Praetorius',
          'Audio files of music by Tielman Susato', 'Audio files of lute music', 'Audio files of music by Guillaume de Machaut',
          'Audio files of music by Hildegard of Bingen', 'Audio files of early music'],
    'd': ['Estampie', 'Saltarello', 'Cantigas de Santa Maria', 'Audio files of music by John Dowland', 'Audio files of music by Michael Praetorius',
          'Audio files of music by Tielman Susato', 'Ave verum corpus', 'Audio files of Gregorian chant', 'Miserere (Allegri)',
          'Audio files of music by Gregorio Allegri', 'Audio files of Requiem (Mozart)', 'Requiem (Mozart)', 'Audio files of music by Thoinot Arbeau',
          'Audio files of music by Guillaume de Machaut', 'Audio files of lute music', 'Audio files of hurdy-gurdy music', 'Audio files of bagpipe music'],
    # lote e: os cinco momentos do epílogo (sacro permitido)
    'e': ['Messiah (Handel)', 'Audio files of Messiah (Handel)', 'Hallelujah (Handel)', 'Requiem (Fauré)', 'Audio files of music by Gabriel Fauré',
          'Symphony No. 9 (Beethoven)', 'Audio files of Symphony No. 9 (Beethoven)', 'Symphony No. 2 (Mahler)', 'Audio files of music by Gustav Mahler',
          'Shofar', 'Audio files of shofar', 'Shofar blowing', 'Audio files of music by George Frideric Handel'],
    # lote f: o Oriente da Memória (e o Cáucaso, a Pérsia, o Egito de ópera)
    'f': ['Scheherazade (Rimsky-Korsakov)', 'Audio files of music by Nikolai Rimsky-Korsakov', 'Samson et Dalila', 'Audio files of music by Camille Saint-Saëns',
          'Prince Igor', 'Audio files of music by Alexander Borodin', 'Aida', 'Audio files of music by Giuseppe Verdi', 'Audio files of music by Mikhail Ippolitov-Ivanov',
          'Khovanshchina', 'Audio files of music by Modest Mussorgsky', 'Audio files of oud music', 'Audio files of ney music', 'Audio files of duduk music',
          'Audio files of Arabic music', 'Audio files of Persian music', 'Audio files of Turkish music', 'Audio files of music of Egypt'],
    # lote g: Ferro, Jade, Vida, Véu e Limiar
    'g': ['Audio files of music by Richard Wagner', 'Audio files of music by Pyotr Ilyich Tchaikovsky', 'Audio files of music by Edvard Grieg',
          'Audio files of music by Antonio Vivaldi', 'The Four Seasons (Vivaldi)', 'Audio files of music by Franz Liszt', 'Audio files of music by Claude Debussy',
          'Audio files of music by Erik Satie', 'Audio files of music by Bedřich Smetana', 'Audio files of music by Sergei Rachmaninoff',
          'Audio files of music by Alexander Scriabin', 'Audio files of guzheng music', 'Audio files of Chinese music', 'Audio files of Japanese music',
          'Audio files of Indian classical music', 'Audio files of sitar music', 'Audio files of bansuri music', 'Audio files of Celtic music',
          'Audio files of Irish traditional music', 'Audio files of bagpipe music', 'Audio files of Greek music', 'Audio files of music by Kevin MacLeod'],
    'c': ['Audio files of music by Gustav Holst', 'Audio files of music by Richard Wagner', 'Audio files of music by Modest Mussorgsky',
          'Audio files of music by Wolfgang Amadeus Mozart', 'Audio files of music by Antonio Vivaldi', 'Audio files of music by Pyotr Ilyich Tchaikovsky',
          'Audio files of music by Edvard Grieg', 'Audio files of music by Antonín Dvořák', 'Audio files of music by Gregorio Allegri'],
}


def main():
    lote = sys.argv[1]
    out = []
    vistos = set()
    for cat in LOTES[lote]:
        subs = []
        try:
            subs = L.c_categoria(cat, tipo='subcat')
        except Exception as e:
            out.append('!! %s: %s' % (cat, e))
        for c in [('Category:' + cat) if not cat.startswith('Category:') else cat] + subs:
            try:
                ts = [t for t in L.c_categoria(c) if AUD.search(t) and t not in vistos]
            except Exception as e:
                out.append('!! %s: %s' % (c, e))
                continue
            vistos.update(ts)
            out.append('==== %s (%d)' % (c, len(ts)))
            info = L.c_info(ts)
            for t in ts:
                v = info.get(t) or {}
                d = v.get('duracao')
                lic = v.get('LicenseShortName') or '?'
                out.append('%-14s %6s %6.1fMB  %s | %s' % (lic[:14], ('%d:%02d' % (d // 60, d % 60)) if d else '?', (v.get('bytes') or 0) / 1048576, t[5:], (v.get('Artist') or '')[:70]))
            with open(os.path.join(L.DL, 'cats_%s.txt' % lote), 'w', encoding='utf-8') as f:
                f.write('\n'.join(out))
    print('ok', len(out))


main()
