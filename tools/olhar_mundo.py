"""Fotos do motor de ambientes (docs/MUNDO.md): uma cidade com o "Para onde", um bairro, uma torre, o céu,
o subsolo, um abismo (cidade secreta), a chegada a um reino e o Atlas. Saem em tmp_olhar/mundo/.
Uso: py -3 tools/olhar_mundo.py"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "mundo"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8647
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
erros = []
FOTOS = [
    # (arquivo, local, ambiente ou None, extra JS)
    ("01_cidade_para_onde", "ferrumgard", None, ""),
    ("02_bairro", "ferrumgard", "lug:ferrumgard/b:templos", ""),
    ("03_torre", "ferrumgard", "lug:ferrumgard/alto", ""),
    ("04_ceu", "ferrumgard", "lug:ferrumgard/ceu", ""),
    ("05_subsolo", "cemiterio_velho", "lug:cemiterio_velho/subsolo", ""),
    ("06_abismo", "cemiterio_velho", "lug:cemiterio_velho/subsolo/abismo", ""),
    ("07_taverna", "vau_lapides", "lug:vau_lapides/interior", ""),
    ("08_ceu_jade", "m2_camara_espera", "lug:m2_camara_espera/ceu", ""),
]
try:
    with sync_playwright() as p:
        nav = p.chromium.launch()
        pg = nav.new_page(viewport={"width": 1440, "height": 900})
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.goto(f"http://127.0.0.1:{PORTA}/index.html")
        pg.wait_for_timeout(1500)
        pg.evaluate("""() => {
          const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
          hs.forEach((h, i) => { h.nome = ['Brenna Olho-Torto', 'Vasco Corvo-Branco', 'Fiora das Marés'][i]; h.raca = 'anao'; });
          novoJogo(hs, { nome: 'Prévia dos ambientes' }); UI.tela = 'jogo'; G.cena = null; G.flags.prologo_fim = 1;
          for (const k of Object.keys(LOCAIS)) if (!LOCAIS[k].ermo) G.descobertos[k] = 1;
          UI.modais = []; UI.render();
        }""")
        pg.wait_for_timeout(800)
        for nome, local, amb, extra in FOTOS:
            pg.evaluate("""([local, amb]) => {
              UI.modais = []; G.cena = null; G.combate = null; G.masmorra = null; UI.aba = 'local';
              G.local = local; G.visitados[local] = 1; AMB_ADAPT.SAVE.sincronizar(); G.amb.chegada = null;
              if (amb) { G.amb.abertos[amb] = 1; AMB_ADAPT.PORTA.entrarJa(amb, { semEncontro: true }); }
              UI.modais = []; G.amb.chegada = null; UI.render(); window.scrollTo(0, 0);
            }""", [local, amb])
            if extra:
                pg.evaluate(extra)
            pg.wait_for_timeout(2600)
            pg.screenshot(path=str(saida / f"{nome}.png"), full_page=False)
            pg.screenshot(path=str(saida / f"{nome}_inteira.png"), full_page=True)
        # a chegada a um reino: de Brumafunda (sem reino) para o Lazareto (Ferro)
        pg.evaluate("""() => {
          UI.modais = []; G.local = 'vau_lapides'; AMB_ADAPT.SAVE.sincronizar(); G.amb.chegada = null;
          G.local = 'coracao_seiva'; UI.aba = 'local'; UI.render();
        }""")
        pg.wait_for_timeout(2800)
        pg.screenshot(path=str(saida / "09_chegada_reino.png"), full_page=False)
        info = pg.evaluate("() => ({ modal: UI.modais.map(m => m.t), aqui: G.amb.aqui, contexto: AMB.contexto() })")
        print("chegada:", info)
        # o Atlas
        pg.evaluate("""() => { UI.modais = []; G.local = 'ferrumgard'; AMB_ADAPT.SAVE.sincronizar(); G.amb.chegada = null;
          for (const id of ['lug:ferrumgard/alto', 'lug:ferrumgard/ceu', 'lug:ferrumgard/b:templos']) AMB.mover(id); AMB.mover('lug:ferrumgard');
          UI.aba = 'diario'; UI.abaDiario = 'atlas'; UI.render(); window.scrollTo(0, 0); }""")
        pg.wait_for_timeout(1200)
        pg.screenshot(path=str(saida / "10_atlas.png"), full_page=False)
        pg.screenshot(path=str(saida / "10_atlas_inteira.png"), full_page=True)
        pg.close()
        nav.close()
finally:
    srv.terminate()
print("\n".join(erros) or "sem erros no console")
