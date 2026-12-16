"""Capturas do improviso (lugar, ação livre, combate, diário, mapa novo). Uso: py -3 tools/olhar_improviso.py"""
import pathlib
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "improviso"
saida.mkdir(parents=True, exist_ok=True)
url = (raiz / "index.html").as_uri()
erros = []

def foto(pg, nome, cheia=False):
    pg.wait_for_timeout(400)
    pg.screenshot(path=str(saida / f"{nome}.png"), full_page=cheia)

with sync_playwright() as p:
    nav = p.chromium.launch()
    pg = nav.new_page(viewport={"width": 1366, "height": 900})
    pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
    pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
    pg.goto(url)
    pg.wait_for_timeout(1200)
    pg.evaluate("""() => {
      const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
      hs[0].nome = 'Brenna Olho-Torto'; hs[1].nome = 'Vasco Corvo-Branco'; hs[2].nome = 'Fiora das Marés';
      novoJogo(hs, { nome: 'Teste visual' }); UI.tela = 'jogo'; G.cena = null; UI.aba = 'local'; UI.render();
    }""")
    foto(pg, "01_local", True)
    pg.evaluate("() => { const b = document.querySelector('[data-a=\"imp_abrir\"]'); if (b) b.click(); }")
    foto(pg, "02_modal_livre")
    pg.evaluate("""() => { const t = document.getElementById('imp_txt'); t.value = 'danço a dança da galinha em cima da mesa da taverna para o taverneiro rir e baixar o preço'; document.querySelector('[data-a=\"imp_ok\"]').click(); }""")
    pg.wait_for_timeout(3500)
    foto(pg, "03_resultado")
    pg.evaluate("() => { UI.modais = []; UI.render(); BATALHA.iniciar({ inim: [['bandido', 3]], titulo: 'Na estrada' }); }")
    pg.wait_for_timeout(2500)
    foto(pg, "04_combate", True)
    pg.evaluate("() => { const b = document.querySelector('[data-a=\"cb_acao\"][data-v=\"improvisar\"]'); if (b) b.click(); }")
    foto(pg, "05_menu_improviso")
    pg.evaluate("""() => { const t = document.getElementById('impcb_txt'); if (t) { t.value = 'jogo a cadeira na cabeça do bandido'; document.querySelector('[data-a=\"impcb_txt\"]').click(); } }""")
    pg.wait_for_timeout(600)
    pg.evaluate("() => { const b = document.querySelector('[data-a=\"cb_alvo\"]'); if (b) b.click(); }")
    pg.wait_for_timeout(3500)
    foto(pg, "06_combate_depois", True)
    pg.evaluate("() => { if (G.combate) { G.combate.fim = 'fuga'; BATALHA.sair(); } UI.modais = []; UI.aba = 'diario'; UI.abaDiario = 'proezas'; UI.render(); }")
    foto(pg, "07_diario_proezas", True)
    pg.evaluate("() => { UI.aba = 'mapa'; UI.render(); }")
    pg.wait_for_timeout(1500)
    foto(pg, "08_mapa")
    pg.close()
    nav.close()
print("\n".join(erros) or "sem erros no console")
