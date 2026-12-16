# -*- coding: utf-8 -*-
"""Roda um lote de buscas no Commons e grava o resultado em DL/buscas_<lote>.txt.
Uso: py -3 -I buscas.py <lote>"""
import os
import re
import sys
import time

sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib_musica as L

AUD = re.compile(r'\.(ogg|oga|opus|mp3|flac|wav|webm)$', re.I)
RUIDO = re.compile(r'^File:(LL-|[A-Z][a-z]{1,2}-)|pronunciation|pronúncia', re.I)  # gravações de pronúncia (Lingua Libre etc.)

LOTES = {
    '1': ['Mozart Symphony 25', 'Mozart K. 183', 'Beethoven Symphony 7 Allegretto', 'Beethoven symphony no. 7', 'Night on Bald Mountain',
          'Mars Bringer of War', 'Holst Planets', 'Ride of the Valkyries', 'Walkurenritt', 'Don Giovanni overture',
          'Dvorak Symphony 9', 'New World Symphony', 'Tchaikovsky Symphony 4', 'Tchaikovsky Symphony No. 6'],
    '2': ['estampie', 'saltarello', 'Cantigas de Santa Maria', 'Praetorius Terpsichore', 'Susato', 'Dowland', 'lute pavane', 'galliard lute',
          'medieval dance', 'renaissance dance', 'branle', 'Lamento di Tristano', 'hurdy gurdy', 'bagpipe tune', 'recorder consort'],
    '3': ['Ave verum corpus', 'Mozart Requiem', 'Lacrimosa', 'Gregorian chant', 'Allegri Miserere', 'Introitus Requiem', 'plainchant',
          'Dies irae chant', 'Kyrie gregorian', 'Palestrina'],
    '4': ['Bach cello suite', 'Bach sarabande', 'Albinoni Adagio', 'Pachelbel', 'Purcell Dido lament instrumental', 'Barber', 'Bach Air on the G string',
          'Satie Gymnopedie', 'string quartet adagio Musopen', 'Saint-Saens Danse macabre', 'Dies irae Berlioz', 'Sibelius', 'Lully march', 'Handel Sarabande',
          'Schubert Death and the Maiden', 'Chopin funeral march', 'Beethoven Coriolan', 'Mozart Symphony 40', 'harpsichord Musopen'],
    # lote 5 (trilha regional): o Oriente da Memória, no espírito do "Príncipe do Egito"
    '5': ['Scheherazade', 'Rimsky-Korsakov Scheherazade', 'Samson et Dalila', 'Bacchanale', 'Saint-Saens Egyptian', 'Saint-Saens Piano Concerto 5',
          'Polovtsian Dances', 'Prince Igor', 'Caucasian Sketches', 'Ippolitov-Ivanov', 'Sardar', 'Persian Slaves', 'Khovanshchina', 'Beni Mora',
          'Aida prelude', 'Aida ballet', 'Aida Verdi', 'Ballet egyptien', 'Luigini', 'Antar', 'Islamey', 'Balakirev', 'Arabian Dance', 'Danse arabe',
          'Orient et Occident', 'Marche Indienne', 'oud', 'ney flute', 'duduk', 'darbuka', 'maqam', 'Egyptian', 'Persian'],
    # lote 6: o Ferro (marcial, metais) e a grandeza sombria
    '6': ['Ride of the Valkyries', 'Valkyrie', '1812 Overture', 'Marche slave', 'Slavonic March', 'Francesca da Rimini', 'Romeo and Juliet Tchaikovsky',
          'Hall of the Mountain King', 'Rienzi', 'Lohengrin', 'Flying Dutchman', 'Rakoczy March', 'Egmont', 'Les Preludes', 'Mazeppa', 'Danse macabre',
          'Isle of the Dead', 'March to the Scaffold', 'Symphonie fantastique', 'Great Gate of Kiev', 'Baba Yaga', 'Tchaikovsky Symphony 4 Finale',
          'Tchaikovsky Symphony 5', 'Capriccio Italien', 'Mussorgsky', 'Borodin Symphony 2', 'Glazunov'],
    # lote 7: Vivaldi e música épica moderna com licença livre
    '7': ['Vivaldi Four Seasons', 'Vivaldi Spring', 'Vivaldi Autumn', 'Vivaldi Summer', 'Vivaldi Winter', 'Kevin MacLeod', 'Rafael Krux',
          'Alexander Nakarada', 'Serpent Sound Studios', 'filmmusic.io', 'incompetech', 'epic orchestral', 'medieval fantasy music', 'cinematic'],
    # lote 9: o que faltou (epílogo e Oriente)
    '9': ['Hallelujah Handel', 'Messiah Handel', 'Worthy is the Lamb', 'Hallelujah chorus', 'shofar', 'Ippolitov-Ivanov', 'Procession of the Sardar',
          'Beni Mora', 'Ride of the Valkyries', 'Walkuerenritt', 'Mahler Resurrection', 'Mahler Symphony 2', 'In paradisum', 'Jesu Joy',
          'Danse Bacchanale', 'Ballet egyptien Luigini', 'Persian Slaves Mussorgsky', 'Hall of the Mountain King', 'Marche slave', 'Francesca da Rimini',
          'Romeo and Juliet overture', 'Vivaldi Spring', 'Vivaldi Autumn', 'Satie Gymnopedie', 'Debussy La mer', 'Flying Dutchman overture'],
    # lote 8: Jade (Extremo Oriente, neve), Vida (Índia, floresta), Véu (mar), Limiar (o estranho)
    '8': ['guzheng', 'erhu', 'pipa', 'Chinese music', 'koto', 'shakuhachi', 'gamelan', 'sitar', 'bansuri', 'tabla', 'raga', 'Debussy La mer',
          'Debussy Pagodes', 'Ma mere l Oye', 'Satie Gymnopedie', 'Debussy Nocturnes', 'Holst Neptune', 'Holst Saturn', 'Scriabin', 'Vltava',
          'Smetana', 'Fingal', 'Crown of India', 'Lakme', 'Debussy Prelude faune', 'Rachmaninoff', 'Liszt Totentanz', 'Dukas'],
}


def main():
    lote = sys.argv[1]
    out = []
    for q in LOTES[lote]:
        out.append('==== ' + q)
        try:
            ts = [t for t in L.c_busca(q + ' filetype:audio', limite=100) if AUD.search(t) and not RUIDO.search(t)]
        except Exception as e:  # busca ocupada: segue com as outras (o cache guarda as que deram certo)
            out.append('!! ' + str(e)[:160])
            time.sleep(8)
            continue
        info = L.c_info(ts)
        for t in ts:
            v = info.get(t) or {}
            d = v.get('duracao')
            if d is not None and d < 40:
                continue  # pronúncia, vinheta, toque: não serve de trilha
            lic = v.get('LicenseShortName') or '?'
            out.append('%-14s %6s %5.1fMB  %s | %s' % (lic[:14], ('%d:%02d' % (d // 60, d % 60)) if d else '?', (v.get('bytes') or 0) / 1048576, t[5:], (v.get('Artist') or '')[:70]))
        with open(os.path.join(L.DL, 'buscas_%s.txt' % lote), 'w', encoding='utf-8') as f:
            f.write('\n'.join(out))
    print('ok', len(out))


if __name__ == '__main__':
    main()
