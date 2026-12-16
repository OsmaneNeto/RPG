# -*- coding: utf-8 -*-
"""Escolhas do acervo de música real de Crônicas de Vaelmor.

Cada faixa aponta um arquivo do Wikimedia Commons cuja página foi conferida: licença da GRAVAÇÃO
(PD-USGov, PD-author/Public Domain Mark do titular via Musopen, CC0 ou PD-self) e da COMPOSIÇÃO
(PD-old). Campos:
  id          nome do arquivo de saída (assets/musica/<id>.ogg), ASCII
  titulo      arquivo no Commons
  obra, movimento, compositor, interprete, ano (da obra), gravacao (texto, opcional)
  licenca     'PD' | 'CC0' | 'CC-BY'  (o processar.py confere com a página)
  contextos   nomes do diretor de música
  energia     0..1
  corte       (ini, fim) em segundos da fonte; fim None = até o fim
  trecho      (ini, fim) em segundos do arquivo de saída: o trecho bom (opcional)
  arquivo_de  reaproveita o arquivo de outra faixa (com outro trecho)
  sacro       música sacra (cristã, cantada, ou o shofar): só no 'epilogo' e nos momentos 'epilogo_*'
  reinos      os reinos cuja cor a faixa tem (bruma, ferro, memoria, vida, jade, veu, limiar); sem o campo, universal
  abertura    toca primeiro quando o contexto começa e sai do rodízio (o shofar antes da trombeta)
  km          título no incompetech.com (Kevin MacLeod, CC BY 4.0), no lugar de `titulo`
  nota        observação de licença para docs/CREDITOS_MUSICA.md
Os lotes 3 (Kevin MacLeod) e 4 (obras clássicas por reino e o epílogo) moram em escolhas_km.py e escolhas_lote4.py.
"""

# ano da morte de cada compositor (pelo sobrenome no campo `compositor`): o montar.py recusa obra de quem morreu
# depois de 1955 (no Brasil a obra entra em domínio público 70 anos depois do ano seguinte à morte)
MORTE = {
    'Vivaldi': 1741, 'Mussorgsky': 1881, 'Berlioz': 1869, 'Tchaikovsky': 1893, 'Beethoven': 1827, 'Dvořák': 1904, 'Borodin': 1887,
    'Brahms': 1897, 'Praetorius': 1621, 'Respighi': 1936, 'Grieg': 1907, 'Bach': 1750, 'Holst': 1934, 'Palestrina': 1594,
    'Mozart': 1791, 'Mendelssohn': 1847, 'Verdi': 1901, 'Wagner': 1883, 'Byrd': 1623, 'Saint-Saëns': 1921, 'Rimsky-Korsakov': 1908,
    'Ippolitov-Ivanov': 1935, 'Elgar': 1934, 'Gounod': 1893, 'Debussy': 1918, 'Liszt': 1886, 'Weber': 1826, 'Smetana': 1884,
    'Rossini': 1868, 'Suppé': 1895, 'Meyerbeer': 1864, 'Sellenick': 1893, 'Handel': 1759, 'Händel': 1759, 'Fauré': 1924,
    'Mahler': 1911, 'Luigini': 1906, 'Balakirev': 1910, 'Glazunov': 1936, 'Rachmaninoff': 1943, 'Rachmaninov': 1943,
    'Scriabin': 1915, 'Satie': 1925, 'Ravel': 1937, 'Bruch': 1920, 'Carlos Gomes': 1896, 'Fučík': 1916, 'Richard Strauss': 1949,
    'Johann Strauss': 1899, 'Offenbach': 1880, 'Sullivan': 1900, 'Granados': 1916, 'Schubert': 1828, 'Haydn': 1809,
    'Albinoni': 1751, 'Chopin': 1849, 'Purcell': 1695, 'Bizet': 1875, 'Delibes': 1891, 'Massenet': 1912, 'Sibelius': 1957,
    'Glière': 1956, 'Ketèlbey': 1959, 'Orff': 1982, 'Khachaturian': 1978, 'Dukas': 1935, 'Franck': 1890, 'Bruckner': 1896,
}

MUSOPEN = 'Domínio público (gravação liberada pelo Musopen, PD-author)'
MUSOPEN_PDM = 'Domínio público (Public Domain Mark do titular, via Musopen)'
USMB = 'Domínio público (obra do governo dos EUA: U.S. Marine Band)'
USAF = 'Domínio público (obra do governo dos EUA: U.S. Air Force Band)'
USARMY = 'Domínio público (obra do governo dos EUA: U.S. Army Band)'
CC0_MUSOPEN = 'CC0 1.0 (gravação do Musopen dedicada ao domínio público)'

FAIXAS = [
    # ------------------------------------------------------------------ combate
    dict(id='verao_presto', titulo="File:The Modena Chamber Orchestra - Vivaldi's Summer, RV 315 - III. Presto.ogg",
         obra='As Quatro Estações — O Verão, RV 315', movimento='III. Presto', compositor='Antonio Vivaldi',
         interprete='The Modena Chamber Orchestra', ano=1725, licenca='PD', licenca_texto=MUSOPEN_PDM,
         contextos=['combate'], energia=0.85),
    dict(id='inverno_allegro', titulo="File:The Modena Chamber Orchestra - Vivaldi's Winter, RV 297 - I. Allegro non molto.ogg",
         obra='As Quatro Estações — O Inverno, RV 297', movimento='I. Allegro non molto', compositor='Antonio Vivaldi',
         interprete='The Modena Chamber Orchestra', ano=1725, licenca='PD', licenca_texto=MUSOPEN_PDM,
         contextos=['combate', 'combate_perdendo'], energia=0.75),
    # ------------------------------------------------------------------ combate duro
    dict(id='monte_calvo', titulo='File:Modest Mussorgsky - night on bald mountain.ogg',
         obra='Uma Noite no Monte Calvo (versão de Rimsky-Korsakov)', movimento='', compositor='Modest Mussorgsky',
         interprete='Skidmore College Orchestra', ano=1886, licenca='PD', licenca_texto=MUSOPEN,
         contextos=['combate_duro'], energia=0.95, trecho=(0, 500)),
    dict(id='monte_calvo_aurora', arquivo_de='monte_calvo',
         obra='Uma Noite no Monte Calvo (versão de Rimsky-Korsakov)', movimento='final: o sino e a aurora', compositor='Modest Mussorgsky',
         interprete='Skidmore College Orchestra', ano=1886, licenca='PD', licenca_texto=MUSOPEN,
         contextos=['descanso'], energia=0.12, trecho=(500, 733)),
    dict(id='sabbat', titulo="File:A Dream of a Witches' Sabbath - transcribed by Lt. Col. Jack T. Cline - U.S. Marine Band.ogg",
         obra='Sinfonia Fantástica — Sonho de uma Noite de Sabá (transcrição para banda de Jack T. Kline)', movimento='V. Songe d\'une nuit du sabbat',
         compositor='Hector Berlioz', interprete='United States Marine Band', ano=1830, gravacao='1977', licenca='PD', licenca_texto=USMB,
         contextos=['combate_duro', 'pilares'], energia=0.9),
    # ------------------------------------------------------------------ Tchaikovsky 6, I: um arquivo, dois trechos
    dict(id='tchaik6_i', titulo="File:Tchaikovsky, Symphony No. 6 In B Minor, Op. 74, 'Pathetique' - I. Adagio, Allegro Non Troppo.ogg",
         obra='Sinfonia nº 6 em si menor, op. 74, "Patética"', movimento='I. Adagio — Allegro non troppo (desenvolvimento)',
         compositor='Piotr Ilitch Tchaikovsky', interprete='Musopen Symphony Orchestra', ano=1893, licenca='CC0', licenca_texto=CC0_MUSOPEN,
         contextos=['combate_duro', 'pilares'], energia=0.95, trecho=(539, 828)),
    dict(id='tchaik6_abertura', arquivo_de='tchaik6_i',
         obra='Sinfonia nº 6 em si menor, op. 74, "Patética"', movimento='I. Adagio (introdução)',
         compositor='Piotr Ilitch Tchaikovsky', interprete='Musopen Symphony Orchestra', ano=1893, licenca='CC0', licenca_texto=CC0_MUSOPEN,
         contextos=['menu', 'masmorra'], energia=0.2, trecho=(0, 196)),
    # ------------------------------------------------------------------ combate perdendo
    dict(id='coriolano', titulo='File:Beethoven - Coriolan Overture, Op. 62 (Musopen Symphony).flac',
         obra='Abertura Coriolano, op. 62', movimento='', compositor='Ludwig van Beethoven',
         interprete='Czech National Symphony Orchestra (como Musopen Symphony)', ano=1807, gravacao='2012', licenca='PD', licenca_texto=MUSOPEN,
         contextos=['combate_perdendo'], energia=0.75),
    # ------------------------------------------------------------------ viagem / explorar
    dict(id='dvorak9_largo', titulo="File:Antonin Dvorak - symphony no. 9 in e minor 'from the new world', op. 95 - ii. largo.ogg",
         obra='Sinfonia nº 9 em mi menor, op. 95, "Do Novo Mundo"', movimento='II. Largo', compositor='Antonín Dvořák',
         interprete='Musopen (intérprete não identificado)', ano=1893, licenca='PD', licenca_texto=MUSOPEN,
         contextos=['viagem', 'descanso'], energia=0.25, corte=(0, 420)),
    dict(id='borodin_estepes', titulo='File:Alexander Borodin - In The Steppes Of Central Asia.ogg',
         obra='Nas Estepes da Ásia Central', movimento='', compositor='Alexander Borodin',
         interprete='Musopen Symphony Orchestra', ano=1880, licenca='CC0', licenca_texto=CC0_MUSOPEN,
         contextos=['viagem', 'explorar'], energia=0.35),
    dict(id='brahms4_andante', titulo='File:Brahms, Symphony No. 4 in E Minor, Op. 98 - II. Andante Moderato.ogg',
         obra='Sinfonia nº 4 em mi menor, op. 98', movimento='II. Andante moderato', compositor='Johannes Brahms',
         interprete='Musopen Symphony Orchestra', ano=1885, licenca='CC0', licenca_texto=CC0_MUSOPEN,
         contextos=['explorar'], energia=0.35),
    # ------------------------------------------------------------------ taverna / cidade
    dict(id='volte_praetorius', titulo='File:Volte - Stellar Brass - United States Air Force Band of the Rockies.mp3',
         obra='Terpsichore — Volte nº 201', movimento='', compositor='Michael Praetorius',
         interprete='Stellar Brass, United States Air Force Band of the Rockies', ano=1612, gravacao='2000', licenca='PD', licenca_texto=USAF,
         contextos=['taverna', 'cidade'], energia=0.6),
    dict(id='brian_boru', titulo="File:Brian Boru's March - U.S. Marine Band.ogg",
         obra='Marcha de Brian Boru (tradicional irlandesa, pífaros e tambores)', movimento='', compositor='Tradicional',
         interprete='United States Marine Band', ano='séc. XVIII', gravacao='1992', licenca='PD', licenca_texto=USMB,
         contextos=['taverna', 'viagem'], energia=0.6),
    dict(id='gagliarda', titulo='File:Gagliarda.ogg',
         obra='Árias e Danças Antigas, suíte nº 1', movimento='II. Gagliarda', compositor='Ottorino Respighi (sobre Vincenzo Galilei)',
         interprete='United States Marine Band', ano=1917, gravacao='2010', licenca='PD', licenca_texto=USMB,
         contextos=['cidade'], energia=0.55),
    # ------------------------------------------------------------------ conversa / descanso
    dict(id='holberg_sarabanda', titulo="File:Grieg's Suite for Strings, Op. 40, \"From Holberg’s Time\" - II. Sarabande - Chamber Orchestra - United States Marine Band.mp3",
         obra='Suíte Holberg, op. 40', movimento='II. Sarabande', compositor='Edvard Grieg',
         interprete='Marine Chamber Orchestra (United States Marine Band)', ano=1884, gravacao='2013', licenca='PD', licenca_texto=USMB,
         contextos=['conversa'], energia=0.2),
    dict(id='goldberg_aria', titulo='File:Bach, Goldberg Variations, Aria (Musopen version).ogg',
         obra='Variações Goldberg, BWV 988', movimento='Ária', compositor='Johann Sebastian Bach',
         interprete='Shelley Katz (piano)', ano=1741, licenca='CC0', licenca_texto=CC0_MUSOPEN,
         contextos=['descanso'], energia=0.1),
    # ------------------------------------------------------------------ masmorra
    dict(id='catacumba', titulo='File:Respighi Pines near a catacomb.ogg',
         obra='Pinheiros de Roma', movimento='II. Os pinheiros perto de uma catacumba', compositor='Ottorino Respighi',
         interprete='United States Marine Band', ano=1924, gravacao='2007', licenca='PD', licenca_texto=USMB,
         contextos=['masmorra', 'menu'], energia=0.3),
    # ------------------------------------------------------------------ vitória / derrota / luto
    dict(id='holst_marcha', titulo='File:Holst First Suite March.ogg',
         obra='Primeira Suíte em mi bemol para banda militar, op. 28 nº 1', movimento='III. Marcha', compositor='Gustav Holst',
         interprete='United States Marine Band', ano=1909, licenca='PD', licenca_texto=USMB,
         contextos=['vitoria', 'cidade'], energia=0.7),
    dict(id='eroica_funebre', titulo='File:Beethoven SymphonyNo.3Eroica LudwigVanBeethoven-SymphonyNo.3InEFlatMajorEroicaOp.55-02-MarciaFunebreAdagioAssai.ogg',
         obra='Sinfonia nº 3 em mi bemol maior, op. 55, "Eroica"', movimento='II. Marcia funebre: Adagio assai', compositor='Ludwig van Beethoven',
         interprete='Czech National Symphony Orchestra (como Musopen Symphony)', ano=1804, licenca='CC0', licenca_texto=CC0_MUSOPEN,
         contextos=['derrota', 'luto'], energia=0.3, corte=(0, 335)),
    dict(id='tchaik6_finale', titulo="File:Tchaikovsky, Symphony No. 6 in B minor, Op. 74, 'Pathetique' - IV. Finale Adagio lamentoso.ogg",
         obra='Sinfonia nº 6 em si menor, op. 74, "Patética"', movimento='IV. Finale: Adagio lamentoso', compositor='Piotr Ilitch Tchaikovsky',
         interprete='Musopen Symphony Orchestra', ano=1893, licenca='CC0', licenca_texto=CC0_MUSOPEN,
         contextos=['luto'], energia=0.35),
    dict(id='morte_ase', titulo="File:Peer Gynt Suite No. 1, Op. 46 - II. Aase's Death.ogg",
         obra='Peer Gynt, suíte nº 1, op. 46', movimento='II. A Morte de Åse', compositor='Edvard Grieg',
         interprete='Musopen Symphony Orchestra', ano=1875, licenca='CC0', licenca_texto=CC0_MUSOPEN,
         contextos=['luto', 'derrota'], energia=0.15),
    # ------------------------------------------------------------------ pilares
    dict(id='siegfried_funebre', titulo='File:Siegfrieds funeral march and finale.ogg',
         obra='O Crepúsculo dos Deuses — Marcha fúnebre de Siegfried e final (transcrição para banda)', movimento='',
         compositor='Richard Wagner', interprete='United States Marine Band', ano=1876, gravacao='1981', licenca='PD', licenca_texto=USMB,
         contextos=['pilares', 'luto'], energia=0.6),
    # ------------------------------------------------------------------ epílogo (o único lugar do sacro)
    dict(id='dies_irae', titulo='File:Dies.irae.ogg',
         obra='Dies irae (sequência do Réquiem, canto gregoriano)', movimento='', compositor='Anônimo (canto gregoriano, séc. XIII)',
         interprete='Membeth', ano='séc. XIII', gravacao='2010', licenca='PD', licenca_texto='Domínio público (liberada pelo autor da gravação, PD-self)',
         contextos=['epilogo'], energia=0.2, sacro=True),
    dict(id='palestrina_kyrie', titulo='File:Missa Papae Marcelli - I. Kyrie.flac',
         obra='Missa Papae Marcelli', movimento='I. Kyrie', compositor='Giovanni Pierluigi da Palestrina',
         interprete='European Archive (coro não identificado)', ano=1562, licenca='CC0', licenca_texto='CC0 1.0 (conforme a página do arquivo)',
         contextos=['epilogo'], energia=0.2, sacro=True,
         nota='A página do Commons marca a gravação como CC0 (fonte European Archive, coro não identificado).'),

    # ================================================================== lote 2
    # ------------------------------------------------------------------ combate
    dict(id='beethoven5_i', titulo='File:Ludwig van Beethoven - symphony no. 5 in c minor, op. 67 - i. allegro con brio.ogg',
         obra='Sinfonia nº 5 em dó menor, op. 67', movimento='I. Allegro con brio', compositor='Ludwig van Beethoven',
         interprete='Skidmore College Orchestra', ano=1808, licenca='PD', licenca_texto=MUSOPEN,
         contextos=['combate'], energia=0.85),
    dict(id='mozart40_i', titulo='File:Mozart - Symphony No. 40 in G minor, K550 - I. Molto allegro (Musopen Symphony).flac',
         obra='Sinfonia nº 40 em sol menor, K. 550', movimento='I. Molto allegro', compositor='Wolfgang Amadeus Mozart',
         interprete='Czech National Symphony Orchestra (como Musopen Symphony)', ano=1788, gravacao='2012', licenca='PD', licenca_texto=MUSOPEN,
         contextos=['combate', 'combate_perdendo'], energia=0.7),
    # ------------------------------------------------------------------ combate duro / perdendo
    dict(id='dvorak9_finale', titulo="File:Antonin Dvorak - symphony no. 9 in e minor 'from the new world', op. 95 - iv. allegro con fuoco.ogg",
         obra='Sinfonia nº 9 em mi menor, op. 95, "Do Novo Mundo"', movimento='IV. Allegro con fuoco', compositor='Antonín Dvořák',
         interprete='Musopen (intérprete não identificado)', ano=1893, licenca='PD', licenca_texto=MUSOPEN,
         contextos=['combate_duro'], energia=0.9, corte=(0, 450)),
    dict(id='marte', titulo='File:Gustav Holst - the planets, op. 32 - i. mars, the bringer of war.ogg',
         obra='Os Planetas, op. 32', movimento='I. Marte, o Portador da Guerra', compositor='Gustav Holst',
         interprete='Skidmore College Orchestra', ano=1916, licenca='CC-BY',
         licenca_texto='CC BY (licença Attribution do Commons; crédito obrigatório: Skidmore College Orchestra, via Musopen)',
         contextos=['combate_duro', 'pilares'], energia=0.95,
         nota='Única gravação livre de Marte achada: licença Attribution (equivale a CC BY), crédito obrigatório a Skidmore College Orchestra / Musopen. A obra (1916, Holst morreu em 1934) é domínio público.'),
    dict(id='brahms4_finale', titulo='File:Brahms, Symphony No. 4 in E Minor, Op. 98 - IV. Allegro Energico e Passionato.ogg',
         obra='Sinfonia nº 4 em mi menor, op. 98', movimento='IV. Allegro energico e passionato', compositor='Johannes Brahms',
         interprete='Musopen Symphony Orchestra', ano=1885, licenca='CC0', licenca_texto=CC0_MUSOPEN,
         contextos=['combate_perdendo'], energia=0.7, corte=(0, 420)),
    dict(id='don_giovanni', titulo='File:W. A. Mozart - Don Giovanni - 01. Ouverture (Josef Krips, Wiener Staatsoper, 1955).ogg',
         obra='Don Giovanni, K. 527 — Abertura', movimento='Andante (os acordes do Comendador)', compositor='Wolfgang Amadeus Mozart',
         interprete='Josef Krips, orquestra da Wiener Staatsoper', ano=1787, gravacao='1955', licenca='PD',
         licenca_texto='Domínio público (fonograma de 1955: PD-EU-audio)', contextos=['pilares', 'combate_duro'], energia=0.7,
         corte=(0, 136),
         nota='PD-EU-audio: fonograma de 1955, em domínio público na União Europeia e, desde 1º/1/2026, no Brasil (70 anos contados do ano seguinte à publicação); nos EUA pode estar protegido. Entrou só a introdução lenta, a do Comendador.'),
    # ------------------------------------------------------------------ vitória / pilares
    dict(id='aida_triunfal', titulo='File:Triumphal March from Aida.ogg',
         obra='Aida — Marcha Triunfal (transcrição para banda)', movimento='', compositor='Giuseppe Verdi',
         interprete='United States Marine Band', ano=1871, licenca='PD', licenca_texto=USMB,
         contextos=['vitoria'], energia=0.75, trecho=(184, None)),
    dict(id='via_apia', titulo='File:Respighi Pines of the Appian way.oga',
         obra='Pinheiros de Roma', movimento='IV. Os pinheiros da Via Ápia', compositor='Ottorino Respighi',
         interprete='United States Marine Band', ano=1924, gravacao='2007', licenca='PD', licenca_texto=USMB,
         contextos=['pilares'], energia=0.8),
    dict(id='via_apia_triunfo', arquivo_de='via_apia',
         obra='Pinheiros de Roma', movimento='IV. Os pinheiros da Via Ápia (apoteose final)', compositor='Ottorino Respighi',
         interprete='United States Marine Band', ano=1924, gravacao='2007', licenca='PD', licenca_texto=USMB,
         contextos=['vitoria'], energia=0.9, trecho=(281, 319.5)),
    # ------------------------------------------------------------------ explorar / viagem
    dict(id='grieg_manha', titulo='File:Musopen - Morning.ogg',
         obra='Peer Gynt, suíte nº 1, op. 46', movimento='I. A Manhã', compositor='Edvard Grieg',
         interprete='Musopen Symphony Orchestra', ano=1875, licenca='PD', licenca_texto=MUSOPEN,
         contextos=['explorar'], energia=0.3),
    dict(id='hebridas', titulo='File:Mendelssohn - Hebrides Overture, Op. 26 (Musopen Symphony).flac',
         obra='Abertura As Hébridas (A Gruta de Fingal), op. 26', movimento='', compositor='Felix Mendelssohn',
         interprete='Czech National Symphony Orchestra (como Musopen Symphony)', ano=1832, gravacao='2012', licenca='PD', licenca_texto=MUSOPEN,
         contextos=['viagem', 'explorar'], energia=0.45),
    # ------------------------------------------------------------------ menu / masmorra / descanso
    dict(id='velho_castelo', titulo='File:Modest Mussorgsky - pictures at an exhibition - ii. il vecchio castello - andante.ogg',
         obra='Quadros de uma Exposição', movimento='II. O Velho Castelo', compositor='Modest Mussorgsky',
         interprete='Musopen (pianista não identificado)', ano=1874, licenca='PD', licenca_texto=MUSOPEN,
         contextos=['menu', 'descanso'], energia=0.15),
    dict(id='catacumbas', titulo='File:Modest Mussorgsky - pictures at an exhibition - viii. catacombae. sepulcrum romanum - largo.ogg',
         obra='Quadros de uma Exposição', movimento='VIII. Catacumbas (Sepulcrum romanum)', compositor='Modest Mussorgsky',
         interprete='Musopen (pianista não identificado)', ano=1874, licenca='PD', licenca_texto=MUSOPEN,
         contextos=['masmorra'], energia=0.25),
    dict(id='janiculo', titulo='File:Respighi Pines of the Janiculum.ogg',
         obra='Pinheiros de Roma', movimento='III. Os pinheiros do Janículo (noturno)', compositor='Ottorino Respighi',
         interprete='United States Marine Band', ano=1924, gravacao='2007', licenca='PD', licenca_texto=USMB,
         contextos=['descanso', 'explorar'], energia=0.15),
    dict(id='holberg_aria', titulo="File:Grieg's Suite for Strings, Op. 40, \"From Holberg’s Time\" - IV. Air - Chamber Orchestra - United States Marine Band.mp3",
         obra='Suíte Holberg, op. 40', movimento='IV. Air (Andante religioso)', compositor='Edvard Grieg',
         interprete='Marine Chamber Orchestra (United States Marine Band)', ano=1884, gravacao='2013', licenca='PD', licenca_texto=USMB,
         contextos=['luto', 'descanso'], energia=0.2),
    # ------------------------------------------------------------------ conversa
    dict(id='partita_adagio', titulo="File:Mozart's Serenade No. 10 \"Grand Partita\" - III. Adagio. Andante - United States Marine Band.mp3",
         obra='Serenata nº 10 em si bemol maior, K. 361, "Gran Partita"', movimento='III. Adagio', compositor='Wolfgang Amadeus Mozart',
         interprete='United States Marine Band', ano=1781, gravacao='2021', licenca='PD', licenca_texto=USMB,
         contextos=['conversa'], energia=0.2),
    dict(id='quarteto_adagio', titulo='File:Beethoven StringQuartetNo.6inBFlatMajorOp.18 LudwigVanBeethoven-StringQuartetNo.6InBFlatMajorOp.18No.6-02-AdagioMaNonTroppo.ogg',
         obra='Quarteto de cordas nº 6 em si bemol maior, op. 18 nº 6', movimento='II. Adagio, ma non troppo', compositor='Ludwig van Beethoven',
         interprete='Musopen String Quartet', ano=1800, licenca='CC0', licenca_texto=CC0_MUSOPEN,
         contextos=['conversa'], energia=0.2),
    # ------------------------------------------------------------------ taverna / cidade
    # (os dois saltarellos em CC BY do Commons são vídeos .webm vindos do YouTube: ficaram de fora pela regra de baixar só áudio)
    dict(id='passo_mezzo', titulo='File:Passo mezzo e mascherada.ogg',
         obra='Árias e Danças Antigas, suíte nº 1', movimento='IV. Passo mezzo e mascherada', compositor='Ottorino Respighi (sobre danças do séc. XVI)',
         interprete='United States Marine Band', ano=1917, gravacao='2010', licenca='PD', licenca_texto=USMB,
         contextos=['cidade', 'taverna'], energia=0.6),
    # ------------------------------------------------------------------ epílogo
    dict(id='requiem_introito', titulo='File:Mozart - Requiem (Krips) - I. Introitus.flac',
         obra='Réquiem em ré menor, K. 626', movimento='I. Introitus: Requiem aeternam', compositor='Wolfgang Amadeus Mozart',
         interprete='Josef Krips, Wiener Hofmusikkapelle e Wiener Sängerknaben', ano=1791, gravacao='1950', licenca='PD',
         licenca_texto='Domínio público (fonograma de 1950: PD-EU-audio)', contextos=['epilogo'], energia=0.3, sacro=True,
         nota='PD-EU-audio: fonograma de 1950, em domínio público na União Europeia e no Brasil (70 anos contados do ano seguinte à publicação); nos EUA ainda pode estar protegido. Não achei Réquiem de Mozart com gravação PD universal ou CC0.'),
    dict(id='requiem_lacrimosa', titulo='File:Mozart - Requiem (Krips) - VIII. Lacrimosa.flac',
         obra='Réquiem em ré menor, K. 626', movimento='VIII. Lacrimosa', compositor='Wolfgang Amadeus Mozart',
         interprete='Josef Krips, Wiener Hofmusikkapelle e Wiener Sängerknaben', ano=1791, gravacao='1950', licenca='PD',
         licenca_texto='Domínio público (fonograma de 1950: PD-EU-audio)', contextos=['epilogo'], energia=0.35, sacro=True,
         nota='Mesma situação do Introitus: PD-EU-audio (UE e Brasil); nos EUA pode estar protegido.'),
    dict(id='byrd_ave_verum', titulo='File:Byrd - Ave Verum Corpus (Stile Antico).ogg',
         obra='Ave verum corpus (Gradualia I)', movimento='', compositor='William Byrd',
         interprete='Stile Antico (vídeo de St. Paul\'s Indianapolis)', ano=1605, gravacao='2017', licenca='CC0',
         licenca_texto='CC0 1.0 (licença revisada no Commons, origem Vimeo)', contextos=['epilogo'], energia=0.15, sacro=True,
         nota='O Ave verum corpus de Mozart só existe no Commons em CC BY-SA ou trechos de 30 s; entrou o de Byrd (CC0, licença revisada).'),
    dict(id='lamentacao', titulo='File:Lamentation.III.Karsamstag.ogg',
         obra='Lamentações de Jeremias, III (Sábado Santo, canto gregoriano)', movimento='', compositor='Anônimo (canto gregoriano)',
         interprete='Membeth', ano='medieval', gravacao='2015', licenca='CC0', licenca_texto='CC0 1.0 (dedicada pelo autor da gravação)',
         contextos=['epilogo'], energia=0.1, sacro=True),
]

# os lotes 1 e 2 ganham a cor de reino (campo reinos) e alguns contextos novos (os momentos do epílogo)
REINOS_ANTIGAS = {
    'borodin_estepes': ['memoria', 'jade'], 'brahms4_andante': ['bruma', 'ferro'], 'grieg_manha': ['vida', 'bruma'], 'hebridas': ['veu', 'bruma'],
    'janiculo': ['veu', 'vida'], 'volte_praetorius': ['bruma', 'ferro'], 'brian_boru': ['bruma'], 'gagliarda': ['ferro', 'veu'],
    'passo_mezzo': ['ferro', 'veu'], 'holst_marcha': ['ferro'], 'catacumba': ['ferro'], 'via_apia': ['ferro'], 'via_apia_triunfo': ['ferro'],
    'aida_triunfal': ['memoria'], 'inverno_allegro': ['jade'], 'siegfried_funebre': ['ferro'], 'dvorak9_largo': ['bruma', 'vida'],
}
CONTEXTOS_EXTRA = {'marte': ['epilogo_retorno'], 'monte_calvo': ['epilogo_retorno'], 'sabbat': ['epilogo_juizo']}
for _f in FAIXAS:
    if _f['id'] in REINOS_ANTIGAS:
        _f['reinos'] = REINOS_ANTIGAS[_f['id']]
    _f['contextos'] = _f['contextos'] + [c for c in CONTEXTOS_EXTRA.get(_f['id'], []) if c not in _f['contextos']]

# lote 3: Kevin MacLeod (CC BY 4.0), em tools/musica/escolhas_km.py
from escolhas_km import FAIXAS_KM  # noqa: E402
FAIXAS += FAIXAS_KM
# lote 4: obras clássicas por reino e os momentos do epílogo, em tools/musica/escolhas_lote4.py
from escolhas_lote4 import FAIXAS_L4  # noqa: E402
FAIXAS += FAIXAS_L4

NAO_ACHADO_LOTE34 = [
    'Fauré, Réquiem, "In Paradisum" (Louis Frémaux, Monte-Carlo): a página do Commons marca só PD-EU-audio, mas o fonograma é de 1962 e no Brasil segue protegido até 2032: descartado. O mundo novo ficou com Bach (Jesus, alegria dos homens), Händel (Digno é o Cordeiro) e o final da Ressurreição de Mahler.',
    'Beethoven, Sinfonia nº 9, final: a de Jascha Horenstein é de 1956 (protegida no Brasil até o fim de 2026) e "Sinfonia n. 9 Quarto Movimento" não diz intérprete nem data da gravação: as duas ficaram de fora. O Leão ficou com o Aleluia (Scherchen, 1953), o final da 2ª de Mahler (CC0), a Grande Porta de Kiev e o Maestoso da 3ª de Saint-Saëns.',
    'Debussy, Syrinx (Sarah Bassingthwaighte) e Satie, Gnossienne nº 1 (La Pianista): o resumo da API diz domínio público, mas a página dá CC BY-SA à interpretação: descartadas. O processar.py agora recusa qualquer página com CC BY-SA, GFDL ou NC no wikitexto.',
    'Shofar: no Commons só há gravações em CC BY-SA; os dois toques do epílogo vieram do Freesound, com CC0 conferido na página de cada som.',
    'Rafael Krux: o filmmusic.io recusa acesso automatizado (HTTP 403) e o Commons não tem faixas dele; Alexander Nakarada também não foi achado com licença conferível. O épico moderno ficou com Kevin MacLeod (CC BY 4.0).',
    'Ippolitov-Ivanov (Esboços Caucasianos), Holst (Beni Mora), Luigini (Balé Egípcio), o prelúdio e o balé de Aida: nada em domínio público, CC0 ou CC BY no Commons. A Memória ficou com Scheherazade (Monteux, 1942, CC0), a Bacanal de Sansão e Dalila (U.S. Air Force Band), as Danças Polovtsianas (Leo Blech, 1930), as Danças Persas (V-Disc, 1944), o Concerto "Egípcio" (Tagliaferro, 1954), a Suíte Argelina (Fourestier, 1952) e as faixas do Oriente de Kevin MacLeod.',
    'Alaúde árabe (oud), duduk e ney: no Commons só em CC BY-SA. A cor desses sopros e cordas ficou com Kevin MacLeod (Tabuk, Old Road, Return of the Mummy, Snake Lady).',
    'Tchaikovsky, Marcha Eslava e Francesca da Rimini: no Commons só em CC BY 4.0 de "Omega13a", sem intérprete identificado, ou CC BY-SA: ficaram de fora. O Ferro ficou com a Abertura 1812, o final da 4ª (U.S. Navy Band), Romeu e Julieta (Skidmore), a Cavalgada das Valquírias (Edison) e A Batalha dos Hunos (Golovanov, 1953).',
]

NAO_ACHADO = NAO_ACHADO_LOTE34 + [
    'Mozart, Sinfonia nº 25 em sol menor, I: no Commons só em CC BY-SA. Entrou a Sinfonia nº 40 em sol menor, I (Musopen, PD) no lugar.',
    'Beethoven, Sinfonia nº 7, II (Allegretto): a categoria do Commons só tem CC BY-SA; em viagem e luto entraram Dvořák 9 (Largo), Borodin e a Marcha fúnebre da Eroica.',
    'Vivaldi, Quatro Estações com John Harrison e Wichita State University Chamber Players: a página do Commons diz CC BY-SA 4.0 (não é PD); entraram as gravações da Modena Chamber Orchestra (Public Domain Mark, via Musopen).',
    'Holst, Marte: só a gravação da Skidmore College Orchestra, com licença Attribution (CC BY); entrou com crédito.',
    'Wagner, Cavalgada das Valquírias isolada: não há gravação PD/CC0 isolada no Commons (só fantasias para banda); entraram a Marcha fúnebre de Siegfried (U.S. Marine Band) e outras peças em combate_duro e pilares.',
    'Mozart, abertura de Don Giovanni: sem gravação PD universal ou CC0; entrou a de Josef Krips (1955), que é PD-EU-audio (UE e Brasil), só a introdução do Comendador.',
    'Tchaikovsky, Sinfonia nº 4, I: só gravações históricas PD-EU-audio (European Archive, Furtwängler, Beecham); ficou a nº 6 (Musopen, CC0).',
    'Mozart, Ave verum corpus: só CC BY-SA; entrou o Ave verum de Byrd (CC0).',
    'Allegri, Miserere: nenhuma gravação livre achada no Commons.',
    'Estampies, Cantigas de Santa Maria instrumentais, Susato, Dowland ao alaúde: no Commons só há CC BY-SA ou nada. Dois saltarellos em CC BY (nyckelharpa de Emilio Villalba; Mainerio pelo Ernst\'s Early Music Project) existem, mas são vídeos .webm importados do YouTube e ficaram de fora pela regra de baixar só áudio. Na taverna entraram Praetorius (U.S. Air Force Band, PD), pífaros e tambores da U.S. Marine Band (PD) e as danças antigas de Respighi (U.S. Marine Band, PD).',
]
