"""Capturas do ambiente (paisagem em todas as telas). Uso: py -3 tools/olhar_ambiente.py"""
import pathlib
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "ambiente"
saida.mkdir(parents=True, exist_ok=True)
url = (raiz / "index.html").as_uri()
erros = []

def foto(pg, nome, cheia=False, espera=1800):
    pg.wait_for_timeout(espera)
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
    foto(pg, "01_lugar_vau")
    # um lugar de cada região
    regs = pg.evaluate("() => Object.keys(REGIOES)")
    for i, reg in enumerate(regs):
        pg.evaluate(f"""() => {{ const id = Object.keys(LOCAIS).find(k => LOCAIS[k].reg === '{reg}' && !LOCAIS[k].din && !LOCAIS[k].oculta) || Object.keys(LOCAIS).find(k => LOCAIS[k].reg === '{reg}');
          G.local = id; H.grupo().forEach(h => h.local = id); G.descobertos[id] = 1; G.cena = null; UI.aba = 'local'; UI.render(); }}""")
        pg.wait_for_timeout(2200)
        pg.locator(".amb-banner").first.screenshot(path=str(saida / f"02_regiao_{i:02d}_{reg}.png"))
    # cena de estrada (faixa que anda)
    pg.evaluate("""() => { G.local = 'vau_lapides'; H.grupo().forEach(h => h.local = G.local); UI.render();
      const dest = Object.keys(LOCAIS).find(id => { const r = rota(G.local, id); return r && r.passos.length >= 3 && !r.mar; }); VIAGEM.partir(dest); }""")
    foto(pg, "03_viagem", True, 2500)
    pg.evaluate("() => { UI.modais = []; G.cena = null; G.viagem = null; BATALHA.iniciar({ inim: [['bandido', 2]], titulo: 'Na estrada' }); }")
    foto(pg, "04_combate", True, 2500)
    pg.evaluate("() => { if (G.combate) { G.combate.fim = 'fuga'; BATALHA.sair(); } UI.modais = []; UI.aba = 'mapa'; UI.selMapa = Object.keys(G.descobertos).find(id => id !== G.local && LOCAIS[id]); UI.render(); }")
    foto(pg, "05_mapa_previa", False, 2500)
    pg.close()
    nav.close()
print("\n".join(erros) or "sem erros no console")
