# -*- coding: utf-8 -*-
"""Gera js/musica_acervo.js e docs/CREDITOS_MUSICA.md a partir de tools/musica/escolhas.py
e das medidas de tools/musica/medidas.json (gravadas por processar.py).
Uso: py -3 -I tools/musica/montar.py"""
import json
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import escolhas as E

RAIZ = os.path.abspath(os.path.join(AQUI, '..', '..'))
M = {}


def carrega():
    import importlib
    importlib.reload(E)
    M.clear()
    arq = os.path.join(AQUI, 'medidas.json')
    for i in range(20):  # o processar.py pode estar gravando o arquivo agora
        if not os.path.exists(arq):
            break
        try:
            with open(arq, encoding='utf-8') as f:
                M.update(json.load(f))
            break
        except ValueError:
            import time
            time.sleep(0.5)

LIC_TEXTO = {'PD': 'Domínio público', 'CC0': 'CC0 1.0 (domínio público)', 'CC-BY': 'CC BY (atribuição)'}
NOME_CTX = {
    'explorar': 'Explorar', 'cidade': 'Cidade', 'taverna': 'Taverna', 'conversa': 'Conversa', 'viagem': 'Viagem',
    'masmorra': 'Masmorra', 'descanso': 'Descanso', 'combate': 'Combate', 'combate_duro': 'Combate duro',
    'combate_perdendo': 'Combate perdendo', 'vitoria': 'Vitória', 'derrota': 'Derrota', 'menu': 'Menu', 'luto': 'Luto',
    'pilares': 'Pilares (Imperadores-Pilares e Aspectos da Morte)', 'epilogo': 'Epílogo (era cristã; sacro permitido)',
    'epilogo_retorno': 'Epílogo: o retorno do Serafim, mais forte (sombrio e esmagador)',
    'epilogo_trombeta': 'Epílogo: o céu se rasga e a trombeta soa',
    'epilogo_leao': 'Epílogo: o Leão destrói o dragão (triunfal)',
    'epilogo_juizo': 'Epílogo: o juízo diante do Leão',
    'epilogo_mundo_novo': 'Epílogo: o mundo novo, sem morte nem dor',
}
REINOS = {'bruma': 'Brumafunda', 'ferro': 'Ferro', 'memoria': 'Memória', 'vida': 'Vida', 'jade': 'Céu de Jade', 'veu': 'Véu', 'limiar': 'Limiar'}
# a obra tem de estar em domínio público no Brasil (vida do autor + 70 anos): em 2026, morte até 1955
ANO_LIMITE = 1955


def morte(f):
    c = f['compositor']
    if f.get('km') or c.startswith('Kevin MacLeod'):
        return None  # CC BY do próprio autor
    if re_trad.search(c):
        return 0
    for nome, ano in E.MORTE.items():
        if nome in c:
            return ano
    raise SystemExit('compositor sem ano de morte em escolhas.MORTE: %s (%s)' % (c, f['id']))


import re
re_trad = re.compile(r'^(Tradicional|Anônimo)')


def js(v):
    return json.dumps(v, ensure_ascii=False)


def entradas():
    out = []
    for f in E.FAIXAS:
        base = f.get('arquivo_de') or f['id']
        m = M.get(base)
        if not m or not os.path.exists(os.path.join(RAIZ, 'assets', 'musica', base + '.ogg')):
            continue  # ainda não processada: fica de fora até o próximo lote
        dur = m['duracao']
        ini, fim = f.get('trecho') or (0, dur)
        fim = dur if fim is None else min(fim, dur)
        e = {
            'id': f['id'], 'arquivo': 'assets/musica/%s.ogg' % base, 'obra': f['obra'], 'movimento': f.get('movimento', ''),
            'compositor': f['compositor'], 'interprete': f['interprete'], 'ano': f['ano'], 'licenca': f['licenca'],
            'licenca_texto': f.get('licenca_texto') or LIC_TEXTO[f['licenca']], 'fonte': m['pagina'],
            'contextos': f['contextos'], 'energia': f['energia'], 'ganho': m['ganho'],
            'inicio': round(ini, 1), 'fim': round(fim, 1), 'duracao': round(dur, 1),
        }
        if f.get('gravacao'):
            e['gravacao'] = f['gravacao']
        if f.get('sacro'):
            e['sacro'] = True
        if f.get('loop') is not None:
            e['loop'] = f['loop']
        if f.get('reinos'):
            bad = [r for r in f['reinos'] if r not in REINOS]
            if bad:
                raise SystemExit('reino desconhecido em %s: %s' % (f['id'], bad))
            e['reinos'] = f['reinos']
        if f.get('abertura'):
            e['abertura'] = True
        ents = [t for t in (m.get('entradas') or []) if ini + 5 < t <= fim - 30]
        if 'vitoria' in f['contextos'] and isinstance(m.get('climax'), (int, float)) and ini <= m['climax'] <= fim - 10:
            e['climax'] = m['climax']
        if ents:
            e['entradas'] = ents
        mo = morte(f)
        if mo is not None and mo > ANO_LIMITE:
            raise SystemExit('compositor protegido no Brasil (morte %s): %s' % (mo, f['id']))
        e['morte'] = mo
        out.append(e)
    return out


def gera_js(es):
    linhas = []
    for e in es:
        linhas.append('  { ' + ', '.join('%s: %s' % (k, js(v)) for k, v in e.items()) + ' }')
    ctxs = list(NOME_CTX)
    return '''/* Crônicas de Vaelmor — ACERVO DE MÚSICA REAL: gravações em domínio público, CC0 ou CC BY de obras em domínio público.
   Gerado por tools/musica/montar.py a partir de tools/musica/escolhas.py e tools/musica/medidas.json; não editar à mão.
   Arquivos em assets/musica/ (Ogg Vorbis, 44,1 kHz); créditos completos em docs/CREDITOS_MUSICA.md.

   Cada faixa:
     { id, arquivo, obra, movimento, compositor, interprete, ano (da obra), gravacao?, licenca ('PD' | 'CC0' | 'CC-BY'),
       licenca_texto, fonte (página do arquivo), contextos: [...], energia (0..1), ganho (dB), inicio, fim, duracao (s),
       sacro?, reinos?, entradas?, abertura?, morte }
   - reinos: os reinos cuja cor a faixa tem (bruma, ferro, memoria, vida, jade, veu, limiar); sem o campo, serve a qualquer
     reino. O diretor prefere as faixas do reino atual (em explorar, cidade, viagem e taverna, o reino manda).
   - entradas: começos de frase (s), dentro do trecho, onde o diretor pode entrar para variar o começo da faixa.
   - abertura: toca primeiro quando o contexto começa e sai do rodízio (o shofar antes da trombeta).
   - climax: nas faixas de vitória, onde começa o trecho mais forte (s); a vinheta de vitória entra ali.
   - morte: ano da morte do compositor (0 = tradicional ou anônimo; null = obra CC BY do próprio autor).
   - ganho: o que falta, em dB, para a faixa chegar a -23 LUFS integrado. Os arquivos já foram nivelados com ganho
     estático (sem compressão) até -23 LUFS ou até o pico verdadeiro de -1 dBTP; por isso quase sempre é 0 ou positivo
     pequeno (aplicar com GainNode; HTMLAudioElement.volume não passa de 1).
   - inicio/fim: o trecho bom do arquivo, em segundos (vários ids podem apontar o mesmo arquivo com trechos diferentes).
   - sacro: música sacra cristã cantada; só aparece no 'epilogo' e nos momentos 'epilogo_*' (a era cristã começa no fim do jogo).
   - Por file:// o createMediaElementSource sai mudo (CORS); por http (jogar.bat, localhost:8642) funciona.

     MUSICA_ACERVO_util.porContexto(ctx)   -> faixas do contexto (lista nova, na ordem do acervo)
     MUSICA_ACERVO_util.credito(faixa)     -> "Obra, movimento — Compositor. Intérprete. Licença. Fonte: URL"
     MUSICA_ACERVO_util.porId(id)          -> faixa | null
     MUSICA_ACERVO_util.CONTEXTOS          -> nomes de contexto que o diretor usa */
'use strict';

const MUSICA_ACERVO = [
%s
];

const MUSICA_ACERVO_util = {
  CONTEXTOS: %s,
  porContexto(ctx) { return MUSICA_ACERVO.filter(f => f.contextos.indexOf(ctx) >= 0); },
  porId(id) { for (const f of MUSICA_ACERVO) if (f.id === id) return f; return null; },
  credito(f) {
    if (!f) return '';
    const obra = f.obra + (f.movimento ? ', ' + f.movimento : '');
    return obra + ' — ' + f.compositor + '. Intérprete: ' + f.interprete + (f.gravacao ? ' (' + f.gravacao + ')' : '') + '. ' + f.licenca_texto + '. Fonte: ' + f.fonte;
  }
};

if (typeof module !== 'undefined' && module.exports) module.exports = { MUSICA_ACERVO, MUSICA_ACERVO_util };
''' % (',\n'.join(linhas), js(ctxs))


def mmss(s):
    s = int(round(s))
    return '%d:%02d' % (s // 60, s % 60)


def gera_md(es):
    total = sum(M[k]['bytes'] for k in {e['arquivo'].split('/')[-1][:-4] for e in es})
    L = ['# Créditos da música — Crônicas de Vaelmor', '',
         'Todas as faixas de `assets/musica/` são **gravações reais** cuja licença é domínio público, CC0 ou CC BY (com o',
         'crédito abaixo). As obras clássicas estão em domínio público (compositor morto até %d: vida + 70 anos no Brasil);' % ANO_LIMITE,
         'as de Kevin MacLeod são licenciadas pelo próprio autor em CC BY 4.0. A licença foi conferida na página de cada arquivo',
         '(Wikimedia Commons: a da gravação e a da composição; incompetech.com: o código de atribuição CC BY 4.0 da faixa;',
         'freesound.org: a licença CC0 na página do som, só para os toques de shofar do epílogo).',
         'Nada veio do YouTube: só arquivos de áudio, conferidos pelos bytes do cabeçalho.', '',
         'Os arquivos foram convertidos para Ogg Vorbis, recortados quando indicado e nivelados com ganho estático (sem',
         'compressão) para cerca de -23 LUFS. Quando o servidor de originais do Commons limitou os downloads, o áudio veio da',
         'transcodificação que o próprio Commons gera do mesmo arquivo (mesma gravação, mesma licença). Gerado por',
         '`tools/musica/montar.py`; lista e metadados em `js/musica_acervo.js`.', '',
         'Total: %d faixas, %d arquivos, %.1f MB.' % (len(es), len({e['arquivo'] for e in es}), total / 1048576), '',
         '## Faixas', '',
         '| # | Obra | Compositor | Intérprete | Licença | Contextos | Reinos | Duração | Fonte |',
         '|---|------|------------|------------|---------|-----------|--------|---------|-------|']
    for i, e in enumerate(es, 1):
        obra = e['obra'] + (', ' + e['movimento'] if e['movimento'] else '')
        trecho = mmss(e['fim'] - e['inicio'])
        if e['inicio'] > 0 or e['fim'] < e['duracao'] - 0.5:
            trecho += ' (trecho %s–%s)' % (mmss(e['inicio']), mmss(e['fim']))
        interp = e['interprete'] + (' (%s)' % e['gravacao'] if e.get('gravacao') else '')
        site = 'incompetech' if 'incompetech.com' in e['fonte'] else 'Freesound' if 'freesound.org' in e['fonte'] else 'Commons'
        L.append('| %d | %s | %s | %s | %s | %s | %s | %s | [%s](%s) |' % (
            i, obra.replace('|', '/'), e['compositor'], interp.replace('|', '/'), e['licenca_texto'].replace('|', '/'), ', '.join(e['contextos']),
            ', '.join(e.get('reinos') or []) or 'todos', trecho, site, e['fonte']))
    L += ['', '## Por contexto', '']
    for c, nome in NOME_CTX.items():
        fs = [e for e in es if c in e['contextos']]
        L.append('- **%s** (`%s`): %s' % (nome, c, '; '.join('%s — %s' % (e['obra'] + (', ' + e['movimento'] if e['movimento'] else ''), e['compositor']) for e in fs) or '(nenhuma)'))
    L += ['', '## Explorar e cidade por reino', '']
    for r, nome in REINOS.items():
        for c in ('explorar', 'cidade'):
            fs = [e for e in es if c in e['contextos'] and r in (e.get('reinos') or [])]
            L.append('- **%s, %s**: %s' % (nome, NOME_CTX[c].lower(), '; '.join('%s — %s' % (e['obra'] + (', ' + e['movimento'] if e['movimento'] else ''), e['compositor']) for e in fs) or '(só as universais)'))
    notas = [f for f in E.FAIXAS if f.get('nota')]
    if notas:
        L += ['', '## Notas de licença', '']
        for f in notas:
            L.append('- `%s`: %s' % (f['id'], f['nota']))
    if getattr(E, 'NAO_ACHADO', None):
        L += ['', '## Pedidas e não encontradas (ou descartadas por licença duvidosa)', '']
        for linha in E.NAO_ACHADO:
            L.append('- ' + linha)
    return '\n'.join(L) + '\n'


def main():
    carrega()
    es = entradas()
    with open(os.path.join(RAIZ, 'js', 'musica_acervo.js'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(gera_js(es))
    os.makedirs(os.path.join(RAIZ, 'docs'), exist_ok=True)
    with open(os.path.join(RAIZ, 'docs', 'CREDITOS_MUSICA.md'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(gera_md(es))
    print('ok: %d faixas -> js/musica_acervo.js, docs/CREDITOS_MUSICA.md' % len(es))


if __name__ == '__main__':
    main()
