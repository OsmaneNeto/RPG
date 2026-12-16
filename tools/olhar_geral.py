"""Capturas gerais para revisão visual. Uso: py -3 tools/olhar_geral.py"""
import pathlib
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "geral"
saida.mkdir(parents=True, exist_ok=True)
url = (raiz / "index.html").as_uri()
erros = []

def foto(pg, nome, cheia=False):
    pg.wait_for_timeout(350)
    pg.screenshot(path=str(saida / f"{nome}.png"), full_page=cheia)

with sync_playwright() as p:
    nav = p.chromium.launch()
    pg = nav.new_page(viewport={"width": 1366, "height": 900})
    pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
    pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
    pg.goto(url)
    pg.wait_for_timeout(1200)
    pg.locator("canvas#arte_titulo").screenshot(path=str(saida / "01_titulo_a.png"))
    pg.wait_for_timeout(2500)
    pg.locator("canvas#arte_titulo").screenshot(path=str(saida / "02_titulo_b.png"))
    pg.evaluate("""() => {
      const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
      hs[0].nome = 'Brenna Olho-Torto'; hs[1].nome = 'Vasco Corvo-Branco'; hs[2].nome = 'Fiora das Marés';
      novoJogo(hs, { nome: 'Teste visual' }); UI.tela = 'jogo'; G.cena = null; UI.aba = 'local'; UI.render();
    }""")
    foto(pg, "03_local", True)
    pg.evaluate("() => { MOCHILA.abrir(H.grupo()[0].id); }")
    foto(pg, "04_bolsos")
    pg.evaluate("() => { UI.modais = []; UI.render(); FICHA && UI.modal({ t: 'Ficha', k: 'largo', html: () => FICHA.html(H.grupo()[1], {}) }); }")
    foto(pg, "05_ficha")
    pg.evaluate("""() => { UI.modais = []; const r = C.rumores.find(x => x.missao && C.missoes[x.missao]); if (r) { G.local = Object.keys(LOCAIS).find(id => LOCAIS[id].reg === (Array.isArray(r.reg) ? r.reg[0] : r.reg) && (LOCAIS[id].serv || []).includes('taverna')) || G.local; H.grupo().forEach(h => h.local = G.local); }
      const k = C.rumores.indexOf(r); C.rumores.forEach((x, i) => { if (i !== k) G.rumoresOuvidos[i] = 1; }); SERV.rumores(); }""")
    foto(pg, "06_rumores")
    pg.evaluate("() => { const b = document.querySelector('[data-a=\"missao_ver\"]'); if (b) b.click(); }")
    foto(pg, "07_missao")
    pg.evaluate("() => { UI.modais = []; BATALHA.iniciar({ inim: [['inquieto', 2], ['carnical', 1]], titulo: 'Na estrada' }); }")
    pg.wait_for_timeout(2500)
    foto(pg, "08_combate", True)
    pg.evaluate("() => { const st = G.combate; if (st) { st.inim.forEach(m => m.pv = 0); CB.st = st; CB.verificarFim(); UI.render(); } }")
    pg.wait_for_timeout(1500)
    foto(pg, "09_vitoria_saque", True)
    pg.evaluate("() => { SAQUE.escolher('dividir'); }")
    pg.wait_for_timeout(500)
    pg.evaluate("""() => { UI.modais = []; G.cena = null; G.local = 'vau_lapides'; H.grupo().forEach(h => h.local = G.local);
      const dest = Object.keys(LOCAIS).find(id => { const r = rota(G.local, id); return r && r.passos.length >= 2 && !r.mar; }); VIAGEM.partir(dest); }""")
    pg.wait_for_timeout(800)
    foto(pg, "10_viagem", True)
    pg.close()
    nav.close()
print("\n".join(erros) or "sem erros no console")
