# -*- coding: utf-8 -*-
"""Lote 4 do acervo: obras clássicas para a cor de cada reino (o "Príncipe do Egito" da Memória, o marcial do
Ferro, a Índia da Vida, o Extremo Oriente do Jade, o mar do Véu, o estranho do Limiar) e os cinco momentos do
epílogo. Gravações do Wikimedia Commons, licença conferida na página de cada arquivo (o processar.py confere
de novo pela API antes de baixar). Importado pelo escolhas.py."""

MUSOPEN = 'Domínio público (gravação liberada pelo Musopen, PD-author)'
CC0_MUSOPEN = 'CC0 1.0 (gravação do Musopen dedicada ao domínio público)'
MODENA = 'Domínio público (Public Domain Mark do titular, via Musopen)'
USMB = 'Domínio público (obra do governo dos EUA: U.S. Marine Band)'
USAF = 'Domínio público (obra do governo dos EUA: U.S. Air Force Band)'
USN = 'Domínio público (obra do governo dos EUA: U.S. Navy Band)'
VDISC = 'Domínio público (V-Disc, gravação do governo dos EUA para as tropas)'
SKID = 'CC0 1.0 (Skidmore College Orchestra, via Musopen)'
KRIPS = 'Domínio público (fonograma de 1950: PD-EU-audio)'
KRIPS_NOTA = 'PD-EU-audio: fonograma de 1950, em domínio público na União Europeia e no Brasil; nos EUA ainda pode estar protegido.'
EPI = ['epilogo']
FOURESTIER = 'Orchestre national de la Radiodiffusion française, Louis Fourestier'
FOURESTIER_LIC = 'Domínio público (fonograma de 1952-53 da Rádio francesa, acervo da BnF: PD-EU-audio)'
SCHERCHEN = 'Domínio público (fonograma Westminster de 1953: PD-EU-audio)'
SCHERCHEN_NOTA = ('O Messias de Hermann Scherchen (Westminster, 1953): PD-EU-audio; em domínio público no Brasil desde 2024 (70 anos contados '
                  'do ano seguinte à publicação); nos EUA pode estar protegido.')


def c(fid, titulo, obra, movimento, compositor, interprete, ano, licenca, licenca_texto, contextos, energia, reinos=None, **extra):
    d = dict(id=fid, titulo=titulo, obra=obra, movimento=movimento, compositor=compositor, interprete=interprete, ano=ano,
             licenca=licenca, licenca_texto=licenca_texto, contextos=contextos, energia=energia)
    if reinos:
        d['reinos'] = reinos
    d.update(extra)
    return d


SCH = 'Rimsky-Korsakov. Scheherazade, Symphonic Suite, Op. 35 - '
SCH_LIC = 'CC0 1.0 (gravação Victor de 1942, restaurada do disco de 78 rpm e dedicada ao domínio público)'
FAIXAS_L4 = [
    # ================================================================== Memória: o Oriente, o deserto
    c('sch_mar', 'File:' + SCH + '01 The Sea And Sinbads Ship.ogg', 'Scheherazade, suíte sinfônica, op. 35', 'I. O mar e o navio de Simbá',
      'Nikolai Rimsky-Korsakov', 'San Francisco Symphony Orchestra, Pierre Monteux; violino solo Naoum Blinder', 1888, 'CC0', SCH_LIC,
      ['explorar', 'viagem'], 0.45, ['memoria', 'veu'], canais=1),
    c('sch_kalandar', 'File:' + SCH + '02 The Story Of The Kalandar Prince.ogg', 'Scheherazade, suíte sinfônica, op. 35', 'II. A história do príncipe Kalandar',
      'Nikolai Rimsky-Korsakov', 'San Francisco Symphony Orchestra, Pierre Monteux; violino solo Naoum Blinder', 1888, 'CC0', SCH_LIC,
      ['cidade', 'conversa'], 0.42, ['memoria'], corte=(0, 480), canais=1),
    c('sch_principe', 'File:' + SCH + '03 The Young Prince And Princess.ogg', 'Scheherazade, suíte sinfônica, op. 35', 'III. O jovem príncipe e a princesa',
      'Nikolai Rimsky-Korsakov', 'San Francisco Symphony Orchestra, Pierre Monteux; violino solo Naoum Blinder', 1888, 'CC0', SCH_LIC,
      ['descanso', 'conversa'], 0.25, ['memoria'], canais=1),
    c('sch_bagda', 'File:' + SCH + '04 Festival At Baghdad The Sea.ogg', 'Scheherazade, suíte sinfônica, op. 35', 'IV. Festa em Bagdá',
      'Nikolai Rimsky-Korsakov', 'San Francisco Symphony Orchestra, Pierre Monteux; violino solo Naoum Blinder', 1888, 'CC0', SCH_LIC,
      ['cidade', 'taverna'], 0.7, ['memoria'], canais=1, trecho=(95, 420)),
    dict(id='sch_naufragio', arquivo_de='sch_bagda', obra='Scheherazade, suíte sinfônica, op. 35', movimento='IV. O mar; o navio se despedaça contra o rochedo',
         compositor='Nikolai Rimsky-Korsakov', interprete='San Francisco Symphony Orchestra, Pierre Monteux; violino solo Naoum Blinder', ano=1888,
         gravacao='1942', licenca='CC0', licenca_texto=SCH_LIC, contextos=['combate_duro', 'combate'], energia=0.9, reinos=['memoria', 'veu'], trecho=(405, 562)),
    dict(id='sch_fim', arquivo_de='sch_bagda', obra='Scheherazade, suíte sinfônica, op. 35', movimento='IV. Final (o violino de Scheherazade)',
         compositor='Nikolai Rimsky-Korsakov', interprete='San Francisco Symphony Orchestra, Pierre Monteux; violino solo Naoum Blinder', ano=1888,
         gravacao='1942', licenca='CC0', licenca_texto=SCH_LIC, contextos=['luto', 'descanso'], energia=0.15, reinos=['memoria'], trecho=(556, 700)),
    c('bacanal', 'File:Danse Bacchanale - Concert Band - United States Air Force Band.mp3', 'Sansão e Dalila — Bacanal (transcrição para banda)', '',
      'Camille Saint-Saëns', 'Concert Band, United States Air Force Band', 1877, 'PD', USAF, ['combate', 'combate_duro'], 0.82, ['memoria']),
    c('polovtsiana', 'File:PDP-CH - Staatskapelle Berlin - Leo Blech - Prince Igor - Alexander Borodin - Dance No. 8 - Electrola-ej609-62-788.flac',
      'O Príncipe Igor — Danças Polovtsianas', 'Dança nº 8 (instrumental)', 'Alexander Borodin', 'Staatskapelle Berlin, Leo Blech (78 rpm, Electrola)',
      1890, 'PD', 'Domínio público (gravação histórica em 78 rpm, conforme a página do arquivo)', ['combate', 'cidade'], 0.8, ['memoria'], canais=1),
    c('igor_marcha', 'File:PDP-CH - Staatskapelle Berlin - Leo Blech - Prince Igor - Alexander Borodin - March - Electrola-ej609-62-789.flac',
      'O Príncipe Igor — Marcha Polovtsiana', '', 'Alexander Borodin', 'Staatskapelle Berlin, Leo Blech (78 rpm, Electrola)',
      1890, 'PD', 'Domínio público (gravação histórica em 78 rpm, conforme a página do arquivo)', ['vitoria', 'cidade'], 0.7, ['memoria', 'ferro'], canais=1),
    c('danca_persa', 'File:PDP-CH - Howard Barlow and the Firestone Symphony Orchestra - Khovanshchina - Persian Dance - Modest Mussorgsky - Vdisc-247b-vp677.flac',
      'Khovanshchina — Danças Persas', '', 'Modest Mussorgsky', 'Firestone Symphony Orchestra, Howard Barlow (V-Disc)', 1880, 'PD', VDISC,
      ['taverna', 'cidade', 'conversa'], 0.45, ['memoria'], canais=1),
    c('egipcio_andante', "File:Saint-Saëns - Concerto pour piano n°5, op.103 - II. Andante (Magda Tagliaferro, Jean Fournet 1954).flac",
      'Concerto para piano nº 5, op. 103, "Egípcio"', 'II. Andante', 'Camille Saint-Saëns', 'Magda Tagliaferro (piano), Jean Fournet', 1896, 'PD',
      'Domínio público (fonograma de 1954, conforme a página do arquivo)', ['explorar', 'viagem'], 0.35, ['memoria'], gravacao='1954', corte=(0, 480), canais=1),
    c('argelina_preludio', "File:Camille Saint-Saëns - Suite Algérienne, I. Prélude (en vue d'Alger).flac", 'Suíte Argelina, op. 60', 'I. Prelúdio (à vista de Argel)',
      'Camille Saint-Saëns', FOURESTIER + ' (1952)', 1880, 'PD', FOURESTIER_LIC, ['explorar', 'viagem'], 0.35, ['memoria'], canais=1),
    c('argelina_rapsodia', 'File:Camille Saint-Saëns - Suite Algérienne II. Rapsodie mauresque.flac', 'Suíte Argelina, op. 60', 'II. Rapsódia mourisca',
      'Camille Saint-Saëns', FOURESTIER + ' (1952)', 1880, 'PD', FOURESTIER_LIC, ['cidade', 'taverna'], 0.6, ['memoria'], canais=1),
    c('argelina_reverie', 'File:Camille Saint-Saëns - Suite Algérienne, III. Rêverie du soir (à Blida).flac', 'Suíte Argelina, op. 60', 'III. Devaneio da noite (em Blida)',
      'Camille Saint-Saëns', FOURESTIER + ' (1952)', 1880, 'PD', FOURESTIER_LIC, ['descanso', 'conversa'], 0.2, ['memoria'], canais=1),
    c('orient_occident', 'File:Orient et Occident - U.S. Marine Band.ogg', 'Oriente e Ocidente, marcha para banda, op. 25', '', 'Camille Saint-Saëns',
      'United States Marine Band', 1869, 'PD', USMB, ['cidade', 'vitoria'], 0.65, ['memoria']),
    c('rainha_saba', 'File:Charles Gounod - U.S. Marine Band - Grand March from La reine de Saba.ogg', 'A Rainha de Sabá — Grande Marcha (transcrição para banda)', '',
      'Charles Gounod', 'United States Marine Band', 1862, 'PD', USMB, ['vitoria', 'cidade'], 0.7, ['memoria']),
    c('aida_trompetes', 'File:Aida-Trompeten.ogg', 'Aida — as trombetas da Marcha Triunfal', '', 'Giuseppe Verdi', 'United States Marine Band', 1871, 'PD', USMB,
      ['vitoria'], 0.75, ['memoria']),
    c('kol_nidrei', 'File:Kol Nidrei - Chamber Orchestra - United States Marine Band.opus', 'Kol Nidrei, op. 47, para violoncelo e orquestra', '', 'Max Bruch',
      'Marine Chamber Orchestra (United States Marine Band)', 1880, 'PD', USMB, ['luto', 'conversa'], 0.2, ['memoria'], corte=(0, 420)),
    c('anitra', "File:Grieg, Peer Gynt Suite No. 1, Op. 46 - III. Anitra's Dance.ogg", 'Peer Gynt, suíte nº 1, op. 46', 'III. A Dança de Anitra', 'Edvard Grieg',
      'Musopen Symphony Orchestra', 1875, 'CC0', CC0_MUSOPEN, ['taverna', 'conversa'], 0.4, ['memoria']),
    # ================================================================== Vida: a Índia, a floresta
    c('india_nautch', 'File:The Crown of India Suite, 1. Introduction and Dance of Nautch Girls - U.S. Marine Band.ogg', 'A Coroa da Índia, suíte, op. 66',
      'I. Introdução e Dança das Bailarinas Nautch', 'Edward Elgar', 'United States Marine Band', 1912, 'PD', USMB, ['cidade', 'taverna'], 0.6, ['vida']),
    c('india_guerreiros', "File:The Crown of India Suite, 3. Warriors' Dance - U.S. Marine Band.ogg", 'A Coroa da Índia, suíte, op. 66', 'III. Dança dos Guerreiros',
      'Edward Elgar', 'United States Marine Band', 1912, 'PD', USMB, ['combate'], 0.8, ['vida']),
    c('india_mogol', 'File:The Crown of India Suite, 5. March of the Mogul Emperors - U.S. Marine Band.ogg', 'A Coroa da Índia, suíte, op. 66',
      'V. Marcha dos Imperadores Mogóis', 'Edward Elgar', 'United States Marine Band', 1912, 'PD', USMB, ['vitoria', 'pilares', 'cidade'], 0.75, ['vida']),
    c('india_intermezzo', 'File:The Crown of India Suite, 4. Intermezzo - U.S. Marine Band.ogg', 'A Coroa da Índia, suíte, op. 66', 'IV. Intermezzo',
      'Edward Elgar', 'United States Marine Band', 1912, 'PD', USMB, ['conversa', 'descanso'], 0.3, ['vida']),
    c('marcha_indiana', 'File:Marche Indienne - U.S. Marine Band.ogg', 'Marcha Indiana', '', 'Adolphe Sellenick', 'United States Marine Band', 1879, 'PD', USMB,
      ['viagem', 'cidade'], 0.55, ['vida']),
    c('canto_hindu', 'File:Rimsky-Korsakov - Vasa Prihoda (1929) Chant Hindou.ogg', 'Sadko — Canção Hindu (arranjo para violino)', '', 'Nikolai Rimsky-Korsakov',
      'Váša Příhoda (violino), 1929', 1896, 'CC0', 'CC0 1.0 (conforme a página do arquivo)', ['conversa', 'descanso'], 0.2, ['vida'], gravacao='1929', canais=1),
    c('primavera_i', "File:The Modena Chamber Orchestra - Vivaldi's Spring, RV 269 - I. Allegro.ogg", 'As Quatro Estações — A Primavera, RV 269', 'I. Allegro',
      'Antonio Vivaldi', 'The Modena Chamber Orchestra', 1725, 'PD', MODENA, ['cidade', 'explorar'], 0.55, ['vida']),
    c('primavera_iii', "File:The Modena Chamber Orchestra - Vivaldi's Spring, RV 269 - III. Allegro.ogg", 'As Quatro Estações — A Primavera, RV 269', 'III. Allegro (dança pastoril)',
      'Antonio Vivaldi', 'The Modena Chamber Orchestra', 1725, 'PD', MODENA, ['taverna', 'cidade'], 0.6, ['vida', 'bruma']),
    # ================================================================== Céu de Jade: a neve, o Extremo Oriente
    c('inverno_largo', "File:The Modena Chamber Orchestra - Vivaldi's Winter, RV 297 - II. Largo.ogg", 'As Quatro Estações — O Inverno, RV 297', 'II. Largo (junto ao fogo)',
      'Antonio Vivaldi', 'The Modena Chamber Orchestra', 1725, 'PD', MODENA, ['descanso', 'cidade'], 0.2, ['jade']),
    c('inverno_iii', "File:The Modena Chamber Orchestra - Vivaldi's Winter, RV 297 - III. Allegro.ogg", 'As Quatro Estações — O Inverno, RV 297', 'III. Allegro (sobre o gelo)',
      'Antonio Vivaldi', 'The Modena Chamber Orchestra', 1725, 'PD', MODENA, ['combate', 'viagem'], 0.65, ['jade']),
    # (Dança Chinesa, Edison 80594: saiu. O disco está a -57 LUFS com estalos de 78 rpm no pico; nem com -1 dBTP passa
    #  de -36 LUFS, baixo demais ao lado das outras.)
    # ================================================================== Ferro: marcial, metais
    c('abertura_1812', 'File:Pyotr Ilyich Tchaikovsky - 1812 overture.ogg', 'Abertura 1812, op. 49', '', 'Piotr Ilitch Tchaikovsky', 'Skidmore College Orchestra',
      1880, 'PD', MUSOPEN, ['combate_duro', 'pilares'], 0.85, ['ferro'], corte=(420, None)),
    c('tchaik4_final', 'File:Finale Tchaikovsky Symphony No 4.ogg', 'Sinfonia nº 4 em fá menor, op. 36 (transcrição para banda)', 'IV. Finale: Allegro con fuoco',
      'Piotr Ilitch Tchaikovsky', 'United States Navy Band', 1878, 'PD', USN, ['combate', 'combate_duro'], 0.85, ['ferro']),
    c('marcha_hungara', 'File:Marche Hongroise - U.S. Marine Band.ogg', 'A Danação de Fausto — Marcha Húngara (Rákóczi)', '', 'Hector Berlioz',
      'United States Marine Band', 1846, 'PD', USMB, ['combate', 'vitoria'], 0.8, ['ferro']),
    c('tannhauser', 'File:Overture to Tannhauser - U.S. Marine Band.ogg', 'Tannhäuser — Abertura (transcrição para banda)', '', 'Richard Wagner',
      'United States Marine Band', 1845, 'PD', USMB, ['pilares', 'menu'], 0.6, ['ferro'], corte=(0, 480)),
    c('cavalaria_ligeira', 'File:Overture to Light Cavalry - U.S. Marine Band.ogg', 'Cavalaria Ligeira — Abertura (transcrição para banda)', '', 'Franz von Suppé',
      'United States Marine Band', 1866, 'PD', USMB, ['viagem', 'combate'], 0.7, ['ferro']),
    c('fackeltanz', 'File:Fackeltanz No. 1 in B flat - U.S. Marine Band.ogg', 'Dança das Tochas nº 1 em si bemol', '', 'Giacomo Meyerbeer',
      'United States Marine Band', 1850, 'PD', USMB, ['cidade'], 0.6, ['ferro'], corte=(0, 360)),
    c('pompa', 'File:ELGAR Pomp and Circumstance in D, Opus 39, No. 1 - United States Marine Band.mp3', 'Pompa e Circunstância, marcha nº 1 em ré, op. 39', '',
      'Edward Elgar', 'United States Marine Band', 1901, 'PD', USMB, ['vitoria', 'cidade'], 0.7, ['ferro']),
    c('holst_chaconne', 'File:Holst First Suite Chaconne.ogg', 'Primeira Suíte em mi bemol para banda militar, op. 28 nº 1', 'I. Chacona', 'Gustav Holst',
      'United States Marine Band', 1909, 'PD', USMB, ['menu', 'explorar'], 0.45, ['ferro']),
    c('porta_kiev', 'File:Skidmore College Orchestra - 15 - X La grande porte de Kiev Allegro alla breve Maestoso Con gran.ogg', 'Quadros de uma Exposição (orquestração de Ravel)',
      'X. A Grande Porta de Kiev', 'Modest Mussorgsky (orquestração de Maurice Ravel)', 'Skidmore College Orchestra', 1874, 'CC0', SKID,
      ['vitoria', 'pilares', 'epilogo_leao'], 0.85, ['ferro']),
    c('baba_yaga', 'File:Skidmore College Orchestra - 14 - IX La Cabane sur des pattes de poule Allegro con brio feroce An.ogg', 'Quadros de uma Exposição (orquestração de Ravel)',
      'IX. A Cabana sobre Pés de Galinha (Baba-Yagá)', 'Modest Mussorgsky (orquestração de Maurice Ravel)', 'Skidmore College Orchestra', 1874, 'CC0', SKID,
      ['combate_duro', 'combate'], 0.8, ['limiar', 'ferro']),
    c('bydlo', 'File:Skidmore College Orchestra - 07 - IV Bydlo Sempre moderato pesante.ogg', 'Quadros de uma Exposição (orquestração de Ravel)', 'IV. Bydło (o carro de bois)',
      'Modest Mussorgsky (orquestração de Maurice Ravel)', 'Skidmore College Orchestra', 1874, 'CC0', SKID, ['viagem', 'derrota'], 0.45, ['ferro']),
    c('gnomus', 'File:Skidmore College Orchestra - 02 - I Gnomus Vivo.ogg', 'Quadros de uma Exposição (orquestração de Ravel)', 'I. Gnomus',
      'Modest Mussorgsky (orquestração de Maurice Ravel)', 'Skidmore College Orchestra', 1874, 'CC0', SKID, ['masmorra'], 0.5, ['limiar']),
    c('cum_mortuis', 'File:Skidmore College Orchestra - 13 - Cum mortuis in lingua mortua Andante non troppo con lamento.ogg', 'Quadros de uma Exposição (orquestração de Ravel)',
      'Com os mortos numa língua morta', 'Modest Mussorgsky (orquestração de Maurice Ravel)', 'Skidmore College Orchestra', 1874, 'CC0', SKID, ['masmorra', 'luto'], 0.15, ['limiar']),
    c('carnaval_romano', 'File:Hector Berlioz - roman carnival overture, op. 9.ogg', 'O Carnaval Romano, abertura, op. 9', '', 'Hector Berlioz',
      'Musopen (orquestra não identificada)', 1844, 'PD', MUSOPEN, ['cidade', 'taverna'], 0.7, ['veu', 'ferro']),
    c('rei_montanha', 'File:Musopen - In the Hall Of The Mountain King.ogg', 'Peer Gynt, suíte nº 1, op. 46', 'IV. No Salão do Rei da Montanha', 'Edvard Grieg',
      'Musopen Symphony Orchestra', 1875, 'PD', MUSOPEN, ['combate', 'masmorra'], 0.75, ['bruma']),
    c('outono_i', "File:The Modena Chamber Orchestra - Vivaldi's Autumn, RV 293 - I. Allegro.ogg", 'As Quatro Estações — O Outono, RV 293', 'I. Allegro (a festa da colheita)',
      'Antonio Vivaldi', 'The Modena Chamber Orchestra', 1725, 'PD', MODENA, ['taverna', 'cidade'], 0.6, ['bruma', 'ferro']),
    c('outono_iii', "File:The Modena Chamber Orchestra - Vivaldi's Autumn, RV 293 - III. Allegro.ogg", 'As Quatro Estações — O Outono, RV 293', 'III. Allegro (a caçada)',
      'Antonio Vivaldi', 'The Modena Chamber Orchestra', 1725, 'PD', MODENA, ['viagem', 'combate'], 0.7, ['bruma']),
    c('verao_i', "File:The Modena Chamber Orchestra - Vivaldi's Summer, RV 315 - I. Allegro non molto.ogg", 'As Quatro Estações — O Verão, RV 315', 'I. Allegro non molto (o calor e a tempestade)',
      'Antonio Vivaldi', 'The Modena Chamber Orchestra', 1725, 'PD', MODENA, ['combate_perdendo', 'masmorra'], 0.55),
    # ================================================================== Véu: o mar, a Grécia
    c('agua_hornpipe', "File:Handel's Water Music - 12. Alla hornpipe - Chamber Orchestra - United States Marine Band.opus", 'Música Aquática, HWV 349', 'Alla hornpipe',
      'Georg Friedrich Händel', 'Marine Chamber Orchestra (United States Marine Band)', 1717, 'PD', USMB, ['cidade', 'taverna'], 0.65, ['veu']),
    c('danca_sagrada', 'File:Danse Sacrée.ogg', 'Danças para harpa e cordas', 'I. Dança sagrada', 'Claude Debussy', 'United States Marine Band', 1904, 'PD', USMB,
      ['descanso', 'conversa'], 0.2, ['veu']),
    c('danca_profana', 'File:Danse Profane.ogg', 'Danças para harpa e cordas', 'II. Dança profana', 'Claude Debussy', 'United States Marine Band', 1904, 'PD', USMB,
      ['cidade', 'conversa'], 0.35, ['veu']),
    c('oberon', 'File:Oberon Overture.ogg', 'Oberon — Abertura (transcrição para banda)', '', 'Carl Maria von Weber', 'United States Navy Band', 1826, 'PD', USN,
      ['viagem', 'explorar'], 0.55, ['veu'], corte=(0, 480)),
    c('faeton', 'File:Camille Saint-Saëns - Phaéton.flac', 'Faetonte, poema sinfônico, op. 39', '', 'Camille Saint-Saëns', FOURESTIER + ' (1953)',
      1873, 'PD', FOURESTIER_LIC, ['combate', 'viagem'], 0.75, ['veu'], gravacao='1953', canais=1),
    c('mar_aurora', "File:La mer - I. De l'aube à midi sur la mer - Concert Band - United States Air Force Band.mp3", 'O Mar (transcrição para banda)',
      'I. Da aurora ao meio-dia sobre o mar', 'Claude Debussy', 'Concert Band, United States Air Force Band', 1905, 'PD', USAF, ['explorar', 'viagem'], 0.42, ['veu'], corte=(0, 480)),
    c('mar_ondas', 'File:La mer - II. Jeux de vagues - Concert Band - United States Air Force Band.mp3', 'O Mar (transcrição para banda)', 'II. Jogos de ondas',
      'Claude Debussy', 'Concert Band, United States Air Force Band', 1905, 'PD', USAF, ['cidade', 'viagem'], 0.5, ['veu']),
    c('mar_vento', 'File:La mer - III. Dialogue du vent et de la mer - Concert Band - United States Air Force Band.mp3', 'O Mar (transcrição para banda)',
      'III. Diálogo do vento e do mar', 'Claude Debussy', 'Concert Band, United States Air Force Band', 1905, 'PD', USAF, ['combate', 'combate_duro'], 0.8, ['veu']),
    c('gimnopedia', 'File:Gymnopedie No. 1..ogg', 'Gymnopédies', 'Nº 1. Lento e doloroso', 'Erik Satie', 'Teknopazzo (piano)', 1888, 'CC0',
      'CC0 1.0 (conforme a página do arquivo)', ['descanso', 'conversa'], 0.12, ['veu']),
    c('vltava', 'File:Smetana, Má vlast - Vltava - The Moldau.ogg', 'Minha Pátria — Vltava (O Moldava)', '', 'Bedřich Smetana', 'Musopen Symphony Orchestra',
      1874, 'CC0', CC0_MUSOPEN, ['viagem', 'explorar'], 0.45, ['vida', 'veu'], corte=(0, 540)),
    c('sarka', "File:Bedrich Smetana - ma vlast - iii. sarka.ogg", 'Minha Pátria — Šárka', '', 'Bedřich Smetana', 'Musopen (orquestra não identificada)',
      1875, 'PD', MUSOPEN, ['combate_duro', 'combate'], 0.8, ['bruma']),
    c('furiant', 'File:Three Dances from the Bartered Bride - II. Furiant - U.S. Marine Band.ogg', 'A Noiva Vendida — três danças (transcrição para banda)', 'II. Furiant',
      'Bedřich Smetana', 'United States Marine Band', 1866, 'PD', USMB, ['taverna'], 0.72, ['bruma']),
    c('comediantes', 'File:Three Dances from the Bartered Bride - III. Dance of the Comedians - U.S. Marine Band.ogg', 'A Noiva Vendida — três danças (transcrição para banda)',
      'III. Dança dos Comediantes', 'Bedřich Smetana', 'United States Marine Band', 1866, 'PD', USMB, ['cidade', 'taverna'], 0.7, ['bruma']),
    c('hunnenschlacht', 'File:Liszt - Hunnenschlacht (Golovanov, 1953).flac', 'A Batalha dos Hunos, poema sinfônico', '', 'Franz Liszt', 'Orquestra Sinfônica da Rádio da URSS, Nikolai Golovanov',
      1857, 'PD', 'Domínio público (fonograma Melodiya de 1953: PD-EU-audio)', ['pilares', 'combate_duro'], 0.85, ['ferro'], gravacao='1953', corte=(0, 480), canais=1),
    c('valquirias', 'File:Richard Wagner - Ride of the Valkyries.ogg', 'A Valquíria — A Cavalgada das Valquírias', '', 'Richard Wagner',
      'American Symphony Orchestra (Edison Diamond Disc 80638)', 1856, 'PD', 'Domínio público (gravação Edison dos anos 1920: PD-Edison Records)',
      ['combate_duro', 'pilares'], 0.9, ['ferro'], canais=1),
    c('romeu_julieta', 'File:Pyotr Ilyich Tchaikovsky - romeo and juliet- overture-fantasy.ogg', 'Romeu e Julieta, abertura-fantasia', '',
      'Piotr Ilitch Tchaikovsky', '(gravação conforme a página do arquivo)', 1880, 'PD', 'Domínio público (conforme a página do arquivo)',
      ['combate_perdendo', 'combate'], 0.7, corte=(0, 720)),
    # ================================================================== Limiar: o estranho
    c('danca_macabra', 'File:Saint-Saëns - Danse macabre (Fourestier, 1953).flac', 'Dança Macabra, op. 40', '', 'Camille Saint-Saëns', 'Louis Fourestier (1953)',
      1874, 'PD', 'Domínio público (fonograma de 1953, conforme a página do arquivo)', ['masmorra', 'combate_duro'], 0.6, ['limiar'], gravacao='1953', canais=1),
    # ================================================================== epílogo: os cinco momentos (sacro permitido)
    c('dies_irae_krips', 'File:Mozart - Requiem (Krips) - III. Dies iræ.flac', 'Réquiem em ré menor, K. 626', 'III. Dies irae', 'Wolfgang Amadeus Mozart',
      'Josef Krips, Wiener Hofmusikkapelle e Wiener Sängerknaben', 1791, 'PD', KRIPS, ['epilogo_retorno'], 0.95, sacro=True, gravacao='1950', nota=KRIPS_NOTA, canais=1),
    dict(id='shofar_toque', freesound=('Sonicsheep', '479310'), obra='Toque de shofar (tekiá)', movimento='', compositor='Tradicional (toque ritual hebraico)',
         interprete='Sonicsheep (Freesound)', ano='tradicional', licenca='CC0', licenca_texto='CC0 1.0 (conforme a página do som no Freesound)',
         contextos=['epilogo_trombeta'], energia=0.6, sacro=True, abertura=True),
    dict(id='shofar_toques', freesound=('Sauron974', '223368'), obra='Toques de shofar', movimento='', compositor='Tradicional (toque ritual hebraico)',
         interprete='Sauron974 (Freesound)', ano='tradicional', licenca='CC0', licenca_texto='CC0 1.0 (conforme a página do som no Freesound)',
         contextos=['epilogo_trombeta'], energia=0.6, sacro=True, abertura=True),
    c('tuba_mirum', 'File:Mozart - Requiem (Krips) - IV. Tuba mirum.flac', 'Réquiem em ré menor, K. 626', 'IV. Tuba mirum', 'Wolfgang Amadeus Mozart',
      'Josef Krips, Wiener Hofmusikkapelle e Wiener Sängerknaben', 1791, 'PD', KRIPS, ['epilogo_trombeta'], 0.6, sacro=True, gravacao='1950', nota=KRIPS_NOTA, canais=1),
    c('rex_tremendae', 'File:Mozart - Requiem (Krips) - V. Rex tremendæ.flac', 'Réquiem em ré menor, K. 626', 'V. Rex tremendae', 'Wolfgang Amadeus Mozart',
      'Josef Krips, Wiener Hofmusikkapelle e Wiener Sängerknaben', 1791, 'PD', KRIPS, ['epilogo_juizo'], 0.8, sacro=True, gravacao='1950', nota=KRIPS_NOTA, canais=1),
    c('confutatis', 'File:Mozart - Requiem (Krips) - VII. Confutatis.flac', 'Réquiem em ré menor, K. 626', 'VII. Confutatis', 'Wolfgang Amadeus Mozart',
      'Josef Krips, Wiener Hofmusikkapelle e Wiener Sängerknaben', 1791, 'PD', KRIPS, ['epilogo_juizo'], 0.75, sacro=True, gravacao='1950', nota=KRIPS_NOTA, canais=1),
    c('aleluia', 'File:Handel - Messiah, Part 2 (Scherchen) - 45. Hallelujah.ogg', 'O Messias, HWV 56', '45. Aleluia', 'Georg Friedrich Händel',
      'Hermann Scherchen, London Symphony Orchestra e London Philharmonic Choir', 1741, 'PD', SCHERCHEN, ['epilogo_leao'], 0.9, sacro=True, gravacao='1953', nota=SCHERCHEN_NOTA, canais=1),
    c('trombeta_soara', 'File:Handel - Messiah, Part 3 (Scherchen) - 49. The trumpet shall sound.ogg', 'O Messias, HWV 56', '49. A trombeta soará (The trumpet shall sound)',
      'Georg Friedrich Händel', 'Hermann Scherchen, London Symphony Orchestra e London Philharmonic Choir', 1741, 'PD', SCHERCHEN, ['epilogo_trombeta'], 0.65,
      sacro=True, gravacao='1953', nota=SCHERCHEN_NOTA, canais=1),
    c('digno_cordeiro', 'File:Handel - Messiah, Part 3 (Scherchen) - 54. Worthy is the Lamb. Amen.ogg', 'O Messias, HWV 56', '54. Digno é o Cordeiro; Amém',
      'Georg Friedrich Händel', 'Hermann Scherchen, London Symphony Orchestra e London Philharmonic Choir', 1741, 'PD', SCHERCHEN, ['epilogo_mundo_novo'], 0.6,
      sacro=True, gravacao='1953', nota=SCHERCHEN_NOTA, canais=1),
    c('mahler2_final', 'File:Mahler Symphony no. 2, V. Im Tempo des Scherzos.ogg', 'Sinfonia nº 2 em dó menor, "Ressurreição"', 'V. Final (o coro da ressurreição)',
      'Gustav Mahler', 'Barbara Schubert, DuPage Symphony Orchestra', 1894, 'CC0', 'CC0 1.0 (conforme a página do arquivo)', ['epilogo_leao', 'epilogo_mundo_novo'], 0.75,
      sacro=True, corte=(1620, None)),
    c('jesus_alegria', 'File:Bach, BWV 147, 10. Jesus bleibet meine Freude.ogg', 'Cantata BWV 147 — Jesus, alegria dos homens', '10. Coral', 'Johann Sebastian Bach',
      'Orchestra Gli Armonici', 1723, 'CC0', 'CC0 1.0 (conforme a página do arquivo)', ['epilogo_mundo_novo'], 0.3, sacro=True),
    c('sinfonia3_maestoso', 'File:Symphony No. 3 in C Minor - II. Maestoso - Stellar Brass - United States Air Force Academy Band.mp3', 'Sinfonia nº 3 em dó menor, op. 78, "Com Órgão" (transcrição para metais)',
      'II. Maestoso (final)', 'Camille Saint-Saëns', 'Stellar Brass, United States Air Force Academy Band', 1886, 'PD', USAF, ['epilogo_leao', 'vitoria'], 0.85),
]
