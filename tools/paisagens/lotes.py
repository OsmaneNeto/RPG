# -*- coding: utf-8 -*-
"""Lotes de exploração (buscas no Commons) por reino e estrato.
Uso: py -3 -I tools/paisagens/lotes.py <lote> [<lote> ...]   (roda explorar.py para cada lote)"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import explorar  # noqa: E402

N = {}
LOTES = {
    'bruma1': ['q:Ruisdael Jewish Cemetery', 'q:Friedrich Abtei im Eichwald', 'q:Friedrich Klosterfriedhof im Schnee', 'q:Friedrich Moench am Meer',
               'q:Friedrich Ruine Eldena', 'q:Friedrich Huenengrab', 'q:Aert van der Neer moonlit river', 'q:Ruisdael The Marsh Hermitage',
               'q:Constable Hadleigh Castle', 'q:Boecklin Toteninsel', 'q:Ruisdael ruins Egmond', 'q:Atkinson Grimshaw moonlight lane'],
    'putrido1': ['q:Bruegel Triumph of Death detail', 'q:Boecklin Die Pest 1898', 'q:Micco Spadaro peste Mercatello', 'q:Michel Serre peste Marseille',
                 'q:Friedrich Baum mit Raben', 'q:Bruegel Magpie on the Gallows', 'q:Bruegel Gloomy Day', 'q:Hercules Segers landscape',
                 'q:Salvator Rosa rocky landscape', 'q:Roelant Savery landscape dead trees', 'q:Ruisdael swamp wooded marsh'],
    'magra1': ['q:Millet Gleaners', 'q:Millet Winter Plain of Chailly crows', 'q:Van Gogh Wheatfield with Crows', 'q:Ruisdael Wheat Fields Metropolitan',
               'q:Ruisdael windmill Wijk bij Duurstede', 'q:Georges Michel windmill storm', 'q:Constable Stonehenge watercolour', 'q:Ruisdael Bentheim castle',
               'q:Jules Breton gleaners evening', 'q:Hercules Segers View of Rhenen', 'q:Ruisdael View of Haarlem bleaching'],
    'cinzal1': ['q:John Martin Destruction of Pompeii and Herculaneum', 'q:Joseph Wright of Derby Vesuvius eruption', 'q:Volaire eruption Vesuvius',
                'q:Hubert Robert Fire of Rome', 'q:Aert van der Neer fire at night', 'q:Egbert van der Poel fire night', 'q:Monsu Desiderio burning city',
                'q:Turner burning of the houses of parliament', 'q:John Martin Destruction of Tyre', 'q:Dahl eruption Vesuvius'],
    'sahrim1': ['q:David Roberts Approach of the Simoon', 'q:David Roberts Karnak lithograph', 'q:David Roberts Philae', 'q:David Roberts Abu Simbel',
                'q:David Roberts Edfu', 'q:David Roberts Dendera', 'q:David Roberts Kom Ombo', 'q:David Roberts Cairo lithograph',
                'q:Gustave Guillaumet Sahara', 'q:Fromentin Au pays de la soif', 'q:David Roberts Kasr Ibrim', 'q:David Roberts Nile boats'],
    'durnhal1': ['q:Turner Snow Storm Hannibal crossing the Alps', 'q:Turner Pass of St Gotthard', 'q:Turner Fall of an Avalanche in the Grisons',
                 'q:Piranesi Veduta Castel Sant Angelo', 'q:Piranesi Colosseo veduta', 'q:Panini Interior of the Pantheon', 'q:Hubert Robert Port of Ripetta',
                 'q:Loutherbourg Coalbrookdale by Night', 'q:Joseph Wright Iron Forge', 'q:Joseph Wright Blacksmith Shop', 'q:Callot Miseries of War hanging',
                 'q:Turner Devil Bridge St Gothard'],
    'vida1': ['q:Thomas Daniell Oriental Scenery temple', 'q:Daniell Hindoo Excavations Ellora', 'q:Daniell Elephanta cave', 'q:Daniell Fort Trichinopoly',
              'q:Daniell Benares ghat', 'q:Daniell waterfall Puppanassum', 'q:Edwin Lord Weeks ghats Mathura', 'q:Edwin Lord Weeks palace',
              'q:Shishkin Forest backwoods', 'q:Shishkin Morning in a Pine Forest', 'q:Daniell Rocks Mahabalipuram', 'q:Daniell banyan tree'],
    'rubra1': ['q:Altdorfer Battle of Alexander at Issus', 'q:Uccello Battle of San Romano', 'q:Vereshchagin Apotheosis of War', 'q:Vereshchagin Defeated Requiem',
               'q:Turner Field of Waterloo', 'q:Callot Miseries of War plundering', 'q:Akbarnama siege Ranthambhor', 'q:Akbarnama battle', 'q:Vereshchagin Taj Mahal',
               'q:Salvator Rosa battle'],
    'jade1': ['q:Fan Kuan Travelers among Mountains and Streams', 'q:Guo Xi Early Spring', 'q:Li Cheng Buddhist temple in the hills', 'q:Snowscape Song dynasty painting',
              'q:Zhang Zeduan Along the River During the Qingming Festival', 'q:Friedrich Das Eismeer', 'q:Hiroshige Kambara night snow', 'q:Hiroshige snow Kiso',
              'q:Caspar Wolf glacier', 'q:Shishkin In the wild north', 'q:Wen Zhengming snow', 'q:Fan Kuan winter landscape'],
    'veu1': ['q:Claude Lorrain Seaport Ulysses Chryseis', 'q:Claude Lorrain seaport sunset', 'q:Turner Ulysses Deriding Polyphemus', 'q:Turner Decline of the Carthaginian Empire',
             'q:Turner Fishermen at Sea', 'q:Aivazovsky Ninth Wave', 'q:Aivazovsky storm moonlight', 'q:Ruisdael Rough Sea', 'q:Rottmann Griechenland', 'q:Guardi capriccio lagoon ruin',
             'q:Joseph Wright grotto seaside Naples', 'q:Vernet storm coast lighthouse', 'q:Courbet The Wave', 'q:Piranesi Paestum temple'],
    'limiar1': ['q:Friedrich Monk by the Sea', 'q:John Martin Pandemonium', 'q:John Martin Bridge over Chaos', 'q:John Martin Great Day of His Wrath', 'q:John Martin Sadak',
                'q:Dore Inferno city of Dis', 'q:Dore Paradise Lost Satan chaos', 'q:Dore Inferno gate', 'q:John Martin Manfred Jungfrau', 'q:Monsu Desiderio hell'],
    'estratos1': ['q:Constable cloud study', 'q:Friedrich Wanderer above the sea of fog', 'q:Friedrich Two Men Contemplating the Moon', 'q:Turner sky study',
                  'q:Dahl cloud study', 'q:Saenredam church interior', 'q:Pieter Neefs church interior night', 'q:Teniers tavern interior', 'q:Adriaen van Ostade tavern interior',
                  'q:Rembrandt Philosopher in Meditation', 'q:Joseph Wright Alchemist', 'q:Piranesi Carceri', 'q:Joseph Wright cavern', 'q:Hubert Robert catacombs',
                  'q:Piranesi Cloaca Maxima'],
    # segunda rodada: lacunas por região
    'bruma2': ['q:Friedrich Greifswald im Mondschein', 'q:Friedrich Wiesen bei Greifswald', 'q:Jan van Goyen View of Dordrecht', 'q:Aert van der Neer frozen river',
               'q:John Atkinson Grimshaw', 'q:Ruisdael View of Haarlem', 'q:Friedrich Nebel', 'q:Friedrich Friedhofseingang'],
    'sahrim2': ['q:David Roberts Petra El Deir', 'q:David Roberts Khasneh Petra', 'q:David Roberts Medinet Habu', 'q:David Roberts pyramids Gizeh',
                'q:David Roberts Luxor', 'q:Gerome desert caravan', 'q:Fromentin Sahara', 'q:David Roberts Esne', 'q:David Roberts statues of Memnon',
                'q:David Roberts Ramesseum', 'q:Haghe Egypt and Nubia Cleveland', 'q:David Roberts Siout'],
    'cinzal2': ['q:Turner Vesuvius in Eruption', 'q:Wright of Derby grotto', 'q:Monsu Desiderio', 'q:John Martin Fall of Babylon', 'q:Turner Fire at Sea',
                'q:Hubert Robert ruins fire', 'q:Volaire Vesuvius night', 'q:David Roberts Thebes'],
    'putrido2': ['q:Bruegel Dulle Griet', 'q:Patinir Crossing the River Styx', 'q:Herri met de Bles landscape', 'q:Lucas van Valckenborch landscape',
                 'q:Joos de Momper mountain landscape', 'q:Bruegel Hunters Snow', 'q:Kerstiaen de Keuninck landscape', 'q:Gillis van Coninxloo forest'],
    'vida2': ['q:Daniell Oriental Scenery excavations', 'q:Daniell Elephanta', 'q:Daniell Mausoleum', 'q:Daniell Oriental Scenery fort', 'q:Daniell Oriental Scenery gate',
              'q:Daniell Oriental Scenery waterfall', 'q:Shishkin forest', 'q:Shishkin oak grove', 'q:Shishkin mast-tree grove', 'q:Edwin Lord Weeks Benares',
              'q:Edwin Lord Weeks Udaipur', 'q:William Hodges ruins India', 'q:Kishangarh painting', 'q:Daniell Oriental Scenery ruins'],
    'jade2': ['q:Fan Kuan snow', 'q:Li Cheng temple', 'q:Wang Wei snow', 'q:snow landscape Ming dynasty MET', 'q:Hiroshige snow castle', 'q:Hokusai snow',
              'q:Dai Jin', 'q:Tang Yin snow', 'q:Friedrich Winterlandschaft', 'q:Shishkin winter', 'q:Wen Zhengming', 'q:Shen Zhou landscape', 'q:Xia Gui',
              'q:Ma Yuan', 'q:Yuan dynasty landscape hanging scroll'],
    'limiar2': ['q:John Martin The Last Man', 'q:Boecklin heilige Hain', 'q:Boecklin Burg am Meer', 'q:Boecklin Villa am Meer', 'q:Dore Paradise Lost',
                'q:Dore Raven Poe', 'q:Dore Ancient Mariner', 'q:Dore Inferno', 'q:John Martin Satan presiding Infernal Council', 'q:John Martin Fallen Angels Pandemonium',
                'q:Friedrich Mondaufgang am Meer', 'q:Friedrich Zwei Maenner Betrachtung des Mondes'],
    'veu2': ['q:Aivazovsky moonlight', 'q:Aivazovsky shipwreck', 'q:Aivazovsky among the waves', 'q:Claude Lorrain Ulysses Returns Chryseis', 'q:Claude Lorrain Coast View Europa',
             'q:Rottmann Sikyon Korinth', 'q:Rottmann Delos', 'q:Rottmann Aegina', 'q:Vernet night port moonlight', 'q:Edward Lear Greece', 'q:Turner Temple of Jupiter Panellenius',
             'q:Boecklin Odysseus Kalypso', 'q:Backhuysen storm', 'q:Turner Shipwreck'],
    # Cleveland Museum of Art (CC0): API rápida, sem o estrangulamento do Commons
    'cma_jade': ['m:snow landscape|Painting', 'm:winter landscape|Painting', 'm:snow|Print', 'm:mountain temple|Painting', 'm:pavilion mountains|Painting',
                 'm:Hiroshige snow|Print', 'm:Hokusai|Print', 'm:river landscape Chinese|Painting'],
    'cma_vida': ['m:Rajput|Painting', 'm:Pahari landscape|Painting', 'm:Mughal|Painting', 'm:Daniell|Print', 'm:India temple', 'm:forest|Painting', 'm:jungle'],
    'cma_estratos': ['m:Piranesi prison|Print', 'm:Piranesi|Print', 'm:interior tavern|Painting', 'm:cloud|Painting', 'm:moonlight|Painting', 'm:cave',
                     'm:grotto', 'm:ruins|Painting', 'm:storm|Painting', 'm:Turner'],
    # museus abertos para as lacunas (Cleveland m:, Art Institute a:)
    'museu_lacunas': ['a:Aert van der Neer', 'm:moonlit town|Painting', 'a:Jan van Goyen', 'm:tomb entrance', 'a:Piranesi tomb', 'm:Cairo', 'a:Cairo',
                      'a:Gerome', 'm:Thebes tombs', 'a:Petra', 'm:Daniell ruins', 'a:India ruins', 'm:siege', 'a:burning village', 'a:Callot Miseries of War',
                      'm:ruins snow', 'a:winter ruin', 'a:John Martin', 'm:Bresdin', 'a:Rodolphe Bresdin', 'a:Gustave Dore', 'm:Meryon'],
    'museu_estratos': ['m:cloud study', 'a:cloud study', 'a:John Constable', 'a:tavern interior', 'm:Teniers', 'a:Adriaen van Ostade', 'm:Granet', 'a:Granet',
                       'a:Piranesi Carceri', 'a:panorama from above', 'm:view from a terrace', 'a:Friedrich', 'm:Caspar David Friedrich', 'a:Turner',
                       'a:catacombs', 'm:crypt', 'a:cistern', 'a:mine interior', 'm:forge interior', 'a:library interior', 'a:palace interior', 'm:hall interior'],
    'museu_lacunas2': ['a:moonlight town', 'm:Aert van der Neer', 'a:Dutch town canal winter', 'm:Jan van der Heyden', 'a:Jan van der Heyden', 'a:Ruisdael',
                       'm:Ruisdael', 'a:Hobbema', 'a:Bruegel', 'm:winter village', 'a:Avercamp', 'm:Haarlem', 'a:Delft view',
                       'a:Rembrandt landscape etching', 'm:Rembrandt landscape', 'a:Hercules Segers', 'a:Turner Liber Studiorum', 'm:Liber Studiorum',
                       'a:Doré London', 'a:Meryon Paris', 'a:Callot', 'm:Callot', 'a:cave entrance', 'm:quarry', 'a:catacomb', 'm:crypt', 'a:mine'],
    'museu_limiar': ['a:desolate landscape', 'm:desolate', 'a:wasteland', 'a:abandoned', 'a:Redon', 'm:Redon', 'a:Odilon Redon', 'm:Bresdin', 'a:James Ensor',
                     'a:Max Klinger', 'm:Klinger', 'a:Goya Disasters of War', 'm:Goya', 'a:dead tree', 'm:night landscape', 'a:nocturne', 'a:Whistler nocturne',
                     'm:Arnold Bocklin', 'a:Bocklin'],
    # terceira rodada (só índice): ampliar para 3 a 6 por combinação
    'm3_bruma': ['m:ruined abbey', 'a:abbey ruins', 'a:castle ruin', 'm:castle ruins landscape', 'a:dolmen', 'm:marsh landscape', 'a:moonlight landscape',
                 'm:moonlight landscape', 'a:cemetery', 'm:churchyard'],
    'm3_ferro': ['a:plague', 'm:plague', 'a:Piranesi Views of Rome', 'm:Piranesi Views of Rome', 'a:Hubert Robert', 'm:Hubert Robert', 'a:Panini', 'm:Roman ruins',
                 'a:Dutch village', 'm:village landscape', 'a:castle on a hill', 'm:windmill', 'a:mountain village', 'm:Alps', 'a:castle mountains', 'm:gibbet', 'a:waterfall mountains'],
    'm3_memoria': ['a:volcano', 'm:Vesuvius', 'a:fire at night', 'm:fire night', 'a:Pompeii', 'm:Pompeii', 'm:Egypt and Nubia', 'a:Egypt', 'a:desert', 'm:desert', 'a:Gerome',
                   'm:Roberts', 'a:pyramids', 'm:Sphinx'],
    'm3_vida': ['m:India palace', 'a:India', 'm:Indian painting landscape', 'a:Rajput', 'm:Pahari', 'a:Mughal', 'm:battle', 'a:battle', 'a:siege', 'm:war',
                'a:military camp', 'm:encampment'],
    'm3_jade': ['m:Chinese palace', 'a:Chinese landscape', 'a:Japanese castle snow', 'm:snow village', 'a:Hiroshige snow', 'm:Hiroshige', 'a:Hokusai', 'm:Chinese temple',
                'a:Chinese mountain', 'm:Kano'],
    'm3_veu': ['a:harbor', 'm:harbor', 'a:Venice', 'm:Canaletto', 'a:Guardi', 'm:seaport', 'a:lighthouse', 'm:coast storm', 'a:shipwreck', 'm:Greek temple', 'a:Greece'],
    'm3_limiar': ['a:Klinger', 'm:Klinger', 'a:Bresdin', 'm:John Martin', 'a:Piranesi grotesques', 'm:Piranesi Grotteschi', 'a:night sky', 'm:Redon', 'a:Doré'],
    # quarta rodada: as combinações mais fracas (masmorra de Brumafunda, fortaleza e ruína do Ermo, cidade e vila do Limiar,
    # ruína de Aelvarin e da Planície)
    'm4_lacunas': ['m:cave', 'a:cave', 'm:grotto', 'a:grotto', 'a:tomb', 'm:tomb', 'm:Hercules Segers', 'a:Meryon', 'm:Meryon',
                   'm:ruined city', 'a:Japanese castle', 'm:castle snow', 'a:winter castle', 'm:Daniell', 'a:Indian fort',
                   'm:Indian temple ruins', 'a:ruins jungle', 'm:Norway landscape', 'a:fjord'],
    'ferro2': ['q:Hubert Robert Roman ruins', 'q:Hubert Robert grotto', 'q:Panini capriccio Roman ruins', 'q:Thomas Cole Course of Empire Destruction',
               'q:Thomas Cole Desolation', 'q:Joseph Anton Koch landscape', 'q:John Martin The Bard', 'q:Salvator Rosa witches', 'q:Allart van Everdingen waterfall',
               'q:Piranesi Vedute di Roma tempio', 'q:Piranesi Via Appia', 'q:Hubert Robert Pont du Gard', 'q:Ruisdael waterfall castle'],
}

SEM = '--sem-folha' in sys.argv
if __name__ == '__main__':
    for lote in [a for a in sys.argv[1:] if not a.startswith('--')]:
        print('=== LOTE', lote, flush=True)
        explorar.main([lote, '--n', str(N.get(lote, 8 if SEM else 5))] + (['--sem-folha'] if SEM else []) + LOTES[lote])
