"""Confere o jogo publicado no GitHub Pages: a tela de título abre, os scripts carregam e não há erro de console.
Uso: py -3 tools/olhar_online.py [url]"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8', errors='replace')
URL = sys.argv[1] if len(sys.argv) > 1 else "https://osmaneneto.github.io/RPG/"
srv = None
if URL == "--local":
    raiz = pathlib.Path(__file__).resolve().parent.parent
    srv = subprocess.Popen([sys.executable, "-m", "http.server", "8655", "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    URL = "http://127.0.0.1:8655/index.html"
saida = pathlib.Path(__file__).resolve().parent.parent / "tmp_olhar" / "online"
saida.mkdir(parents=True, exist_ok=True)
erros, falhas = [], []
with sync_playwright() as p:
    nav = p.chromium.launch()
    pg = nav.new_page(viewport={"width": 1440, "height": 860})
    pg.on("console", lambda m: erros.append(m.text[:160]) if m.type == "error" else None)
    pg.on("pageerror", lambda e: erros.append("pageerror: " + str(e)[:160]))
    pg.on("response", lambda r: falhas.append(f"{r.status} {r.url[-70:]}") if r.status >= 400 and "osmaneneto.github.io" in r.url else None)
    pg.goto(URL, wait_until="load", timeout=120000)
    pg.wait_for_timeout(5000)
    info = pg.evaluate("() => ({ titulo: document.title, tela: typeof UI !== 'undefined' ? UI.tela : null, modulos: ['G','UI','ACERVO','PALCO','TRILHA','MENESTREL','BIBLIOTECA','MASCATE','JUIZO'].filter(n => { try { return eval('typeof ' + n) !== 'undefined'; } catch (e) { return false; } }) })")
    print("pagina:", info)
    pg.screenshot(path=str(saida / "titulo_online.png"))
    nav.close()
if srv: srv.terminate()
print("arquivos do site com erro:", falhas[:10] or "nenhum")
print("erros de console:", erros[:8] or "nenhum")
