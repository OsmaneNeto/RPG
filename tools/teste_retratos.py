"""Captura a página de teste dos retratos para revisão visual.
Uso: py -3 tools/teste_retratos.py [secao ...]
Seções: chefes, monstros, monstros-p, pnjs, pessoas, pessoas-g, blocos, tempos (padrão: todas).
As imagens vão para tmp_olhar/retratos_<secao>_<n>.png, em fatias de até 1100 px de altura."""
import json, pathlib, sys
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar"
saida.mkdir(exist_ok=True)
url = (raiz / "tools" / "teste_retratos.html").as_uri()
secoes = sys.argv[1:] or ["tempos", "chefes", "monstros", "monstros-p", "pnjs", "pessoas", "pessoas-g", "blocos"]
erros = []

if secoes and secoes[0] == "--um":
    # Modo de inspeção: py -3 tools/teste_retratos.py --um arquivo.png "<expressão JS que devolve um ou mais dataURLs>"
    # Vários dataURLs (lista) saem lado a lado numa só imagem.
    import base64
    with sync_playwright() as p:
        nav = p.chromium.launch()
        pg = nav.new_page(viewport={"width": 1400, "height": 1000})
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type in ("error", "warning") and "ERR_FILE_NOT_FOUND" not in m.text else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.goto(url + "?so=1")
        pg.wait_for_function("typeof RETRATOS !== 'undefined' && typeof BEST !== 'undefined' && window.CARREGADO === 1", timeout=60000)
        urls = pg.evaluate("() => { const v = (" + secoes[2] + "); return Array.isArray(v) ? v : [v]; }")
        larg = f" style='width:{secoes[3]}px'" if len(secoes) > 3 else ""
        html = "<body style='margin:0;background:#111;display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start'>" + "".join(f"<img src='{u}'{larg}>" for u in urls) + "</body>"
        pg.set_content(html)
        pg.wait_for_timeout(200)
        pg.screenshot(path=str(saida / secoes[1]), full_page=True)
        nav.close()
    print("\n".join(erros[:30]) if erros else "Sem erros no console.")
    sys.exit(0)

with sync_playwright() as p:
    nav = p.chromium.launch()
    pg = nav.new_page(viewport={"width": 1400, "height": 1000})
    pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type in ("error", "warning") and "ERR_FILE_NOT_FOUND" not in m.text else None)
    pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
    pg.goto(url)
    pg.wait_for_function("window.PRONTO === 1", timeout=240000)
    tempos = pg.evaluate("() => Object.fromEntries(Object.entries(window.TEMPOS).map(([k, v]) => [k, { n: v.length, media: v.reduce((a, b) => a + b, 0) / v.length, max: Math.max(...v) }]))")
    for sec in secoes:
        el = pg.query_selector(f"#sec-{sec}" if sec != "tempos" else "#tempos")
        if not el:
            continue
        caixa = el.bounding_box()
        y, n = caixa["y"], 0
        while y < caixa["y"] + caixa["height"]:
            h = min(1100, caixa["y"] + caixa["height"] - y)
            pg.screenshot(path=str(saida / f"retratos_{sec}_{n}.png"), clip={"x": 0, "y": y, "width": 1400, "height": h}, full_page=True)
            y += h
            n += 1
        print(sec, n, "imagem(ns)")
    nav.close()

print(json.dumps(tempos, ensure_ascii=False, indent=1))
print("\n".join(erros[:30]) if erros else "Sem erros no console.")
