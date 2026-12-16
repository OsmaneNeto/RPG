"""Captura a chegada de uma viagem longa (janela rolável e linha do tempo). Uso: py -3 tools/olhar_chegada.py"""
import pathlib
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "chegada"
saida.mkdir(parents=True, exist_ok=True)
url = (raiz / "index.html").as_uri()
erros = []

with sync_playwright() as p:
    nav = p.chromium.launch()
    pg = nav.new_page(viewport={"width": 1366, "height": 720})
    pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
    pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
    pg.goto(url)
    pg.wait_for_timeout(1000)
    pg.evaluate("""() => {
      const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
      novoJogo(hs, { nome: 'Teste' }); UI.tela = 'jogo'; G.cena = null; UI.render();
      Object.keys(LOCAIS).forEach(id => { if (!LOCAIS[id].oculta) G.descobertos[id] = 1; });
      const dest = Object.keys(LOCAIS).filter(id => { const r = rota(G.local, id); return r && r.passos.length >= 4 && !r.mar; })[0];
      const rnd = Math.random; Math.random = () => 0.97;
      VIAGEM.partir(dest);
      let guarda = 0;
      while (G.cena && guarda++ < 20) { CENA.escolher(0); }
      Math.random = rnd;
    }""")
    pg.wait_for_timeout(2500)
    pg.screenshot(path=str(saida / "01_chegada.png"))
    pg.evaluate("() => { const b = document.querySelector('.via-linha button'); if (b) b.click(); }")
    pg.wait_for_timeout(2000)
    pg.screenshot(path=str(saida / "02_primeiro_trecho.png"))
    pg.close()
    nav.close()
print("\n".join(erros) or "sem erros no console")
