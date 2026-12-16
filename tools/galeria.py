"""Monta tmp_olhar/galeria.html com todas as fotos de prévia (mais novas primeiro) e abre no navegador.
A trilha sonora vem primeiro: as amostras do que o diretor toca (Ogg recortados das gravações reais pelo
tools/musica/amostras.py, com o rótulo de tmp_olhar/trilha/amostras.json: contexto, reino e a faixa tocada)
e, à parte, as renderizações do sintetizador (WAV, a reserva e as pontes).
Uso: py -3 tools/galeria.py [--nao-abrir]"""
import pathlib, sys, html, datetime, webbrowser, json

raiz = pathlib.Path(__file__).resolve().parent.parent
pasta = raiz / "tmp_olhar"
fotos = sorted(pasta.rglob("*.png"), key=lambda p: p.stat().st_mtime, reverse=True)
blocos = []
for f in fotos:
    rel = f.relative_to(pasta).as_posix()
    quando = datetime.datetime.fromtimestamp(f.stat().st_mtime).strftime("%d/%m %H:%M")
    blocos.append(f'<figure><a href="{html.escape(rel)}" target="_blank"><img src="{html.escape(rel)}" loading="lazy"></a><figcaption>{html.escape(rel)} · {quando}</figcaption></figure>')

# ---------- áudio: amostras do diretor (.ogg com rótulo) e o sintetizador (.wav) ----------
trilha = pasta / "trilha"
GRADE = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:10px'
secoes = []
rotulos = {}
manifesto = trilha / "amostras.json"
if manifesto.exists():
    try:
        for a in json.loads(manifesto.read_text(encoding="utf-8")):
            rotulos[a.get("arquivo")] = a
    except Exception:
        rotulos = {}
oggs = [f for f in pasta.rglob("*.ogg") if "teste" not in f.relative_to(pasta).parts]
ordem = list(rotulos)
oggs.sort(key=lambda f: (ordem.index(f.name) if f.name in rotulos else len(ordem), f.name))


def som(f, titulo, detalhe=""):
    rel = html.escape(f.relative_to(pasta).as_posix())
    det = f'<div class="faixa">{html.escape(detalhe)}</div>' if detalhe else ""
    return f'<figure class="som"><figcaption><b>{html.escape(titulo)}</b>{det}</figcaption><audio controls preload="metadata" src="{rel}"></audio></figure>'


if oggs:
    itens = []
    for f in oggs:
        a = rotulos.get(f.name) if f.parent == trilha else None
        if a:
            extra = a.get("faixa", "")
            if a.get("interprete"):
                extra += f" · {a['interprete']}"
            if a.get("licenca"):
                extra += f" · {a['licenca']}"
            itens.append(som(f, a.get("rotulo", f.stem), extra))
        else:
            itens.append(som(f, f.stem.replace("_", " · ")))
    secoes.append(f'<section style="grid-column:1/-1"><h2>Trilha sonora: o que o diretor toca em cada contexto e reino ({len(oggs)} amostras de 18 s das gravações reais)</h2><div style="{GRADE}">{"".join(itens)}</div></section>')
wavs = sorted((f for f in pasta.rglob("*.wav") if "teste" not in f.relative_to(pasta).parts), key=lambda p: p.name)
if wavs:
    itens = "".join(som(f, f.stem.replace("_", " · ")) for f in wavs)
    secoes.append(f'<section style="grid-column:1/-1"><details><summary><h2 style="display:inline">Sintetizador do jogo ({len(wavs)} renderizações: só entra sem gravação, como ponte curta ou no tema do Serafim)</h2></summary><div style="{GRADE}">{itens}</div></details></section>')
blocos = secoes + blocos

pagina = f"""<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Vaelmor: prévias</title>
<style>body{{background:#141110;color:#e8dcc6;font-family:Georgia,serif;margin:20px}}h1{{font-weight:400}}h2{{font-weight:400;font-size:1.15rem}}
main{{display:grid;grid-template-columns:repeat(auto-fill,minmax(520px,1fr));gap:18px}}
figure{{margin:0;background:#1d1917;border:1px solid #3b322b;padding:8px}}img{{width:100%;display:block}}
figcaption{{font-size:13px;color:#b8a990;margin-top:6px}}figure.som figcaption b{{color:#e8dcc6;font-weight:400}}
.faixa{{font-size:12px;color:#a99a80;margin:3px 0 5px}}audio{{width:100%}}summary{{cursor:pointer}}</style>
<h1>Crônicas de Vaelmor: prévias ({len(fotos)} fotos, mais novas primeiro)</h1><main>{''.join(blocos)}</main></html>"""
saida = pasta / "galeria.html"
saida.write_text(pagina, encoding="utf-8")
print(saida)
if "--nao-abrir" not in sys.argv:
    webbrowser.open(saida.as_uri())
