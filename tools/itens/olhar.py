"""Prévia da Biblioteca de itens: a barra com a aba, a lista e três fichas, no computador e no celular.
Uso: py -3 tools/itens/olhar.py   (grava em tmp_olhar/biblioteca/)"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent.parent
saida = raiz / "tmp_olhar" / "biblioteca"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8663
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
erros = []
PREPARA = """() => {
  const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
  hs.forEach((h, i) => { h.nome = ['Brenna Olho-Torto', 'Vasco Corvo-Branco', 'Fiora das Marés'][i]; });
  novoJogo(hs, { nome: 'Prévia da Biblioteca' }); UI.tela = 'jogo'; G.cena = null; UI.modais = []; UI.render();
  /* o grupo já teve alguns objetos das histórias, mágicos e poções (a visão de jogador só mostra o que o grupo teve) */
  BIBLIOTECA.obter(['badalo', 'perola_lira', 's_seixo_preto', 'n_luneta_vigia', 'machado_degelo', 'placas_afogadas', 'n_passaro_tobias', 'l_mortalhas_copo', 'espada_juramento', 'lanterna_almas', 'pocao', 'pocao_maior', 'pocao_superior', 'cota_malha', 'escudo']);
  UI.render();
}"""


def espera_imagens(pg, ms=2500):
    pg.wait_for_timeout(400)
    pg.evaluate("() => document.querySelectorAll('.bib img').forEach(i => i.loading = 'eager')")
    pg.wait_for_timeout(ms)


try:
    with sync_playwright() as p:
        nav = p.chromium.launch()
        pg = nav.new_page(viewport={"width": 1560, "height": 900})
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.goto(f"http://127.0.0.1:{PORTA}/index.html")
        pg.wait_for_timeout(1500)
        pg.evaluate(PREPARA)
        pg.wait_for_timeout(1500)
        pg.screenshot(path=str(saida / "01_barra.png"), clip={"x": 0, "y": 0, "width": 1560, "height": 120})
        pg.click('[data-a="biblioteca"]')
        espera_imagens(pg)
        pg.screenshot(path=str(saida / "02_lista.png"))
        pg.click('.bib-card[data-v="espada_juramento"]')
        espera_imagens(pg)
        pg.screenshot(path=str(saida / "03_ficha_arma_magica.png"))
        pg.click('[data-a="bib_tipo"][data-v="chave"]')
        espera_imagens(pg, 1500)
        pg.click('.bib-card[data-v="n_luneta_vigia"]') if pg.query_selector('.bib-card[data-v="n_luneta_vigia"]') else None
        pg.click('[data-a="bib_tipo"][data-v="todos"]')
        pg.evaluate("() => ACOES.biblioteca_item('badalo')")
        espera_imagens(pg)
        pg.screenshot(path=str(saida / "04_ficha_missao.png"))
        pg.click('[data-a="bib_tipo"][data-v="chave"]')
        espera_imagens(pg, 1500)
        pg.screenshot(path=str(saida / "05_missao_ocultos.png"))
        pg.click('[data-a="bib_tipo"][data-v="todos"]')
        pg.fill('#bib_busca', 'poção')
        pg.wait_for_timeout(300)
        pg.evaluate("() => ACOES.bib_sel ? ACOES.bib_sel('pocao_superior') : ACOES2.bib_sel('pocao_superior')")
        espera_imagens(pg)
        pg.screenshot(path=str(saida / "06_busca_e_ficha_pocao.png"))
        # aberta de dentro da loja
        pg.evaluate("() => { UI.modais = []; BIBLIOTECA.st.busca = ''; UI.render(); LOJA.abrir('mercenario'); }")
        pg.wait_for_timeout(800)
        pg.screenshot(path=str(saida / "07_loja.png"))
        info = pg.evaluate("() => ({ botoes: document.querySelectorAll('.modal [data-a=\"biblioteca_item\"]').length, minis: document.querySelectorAll('.modal .item-img-p').length })")
        print('loja:', info)
        if info['botoes']:
            pg.click('.modal [data-a="biblioteca_item"] >> nth=4')
            espera_imagens(pg)
            pg.screenshot(path=str(saida / "08_ficha_vinda_da_loja.png"))
        print(pg.evaluate("() => ({ modais: UI.modais.length, sel: BIBLIOTECA.st.sel, faltam: BIBLIOTECA.faltam(), vistos: Object.keys(G.vistos.itens).length })"))
        pg.close()
        # celular
        cel = nav.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2)
        cel.on("pageerror", lambda e: erros.append(f"pageerror (celular): {e}"))
        cel.goto(f"http://127.0.0.1:{PORTA}/index.html")
        cel.wait_for_timeout(1500)
        cel.evaluate(PREPARA)
        cel.wait_for_timeout(800)
        cel.evaluate("() => ACOES.biblioteca()")
        espera_imagens(cel)
        cel.screenshot(path=str(saida / "09_celular_lista.png"))
        cel.click('.bib-card[data-v="lanterna_almas"]')
        espera_imagens(cel)
        cel.screenshot(path=str(saida / "10_celular_ficha.png"))
        cel.close()
        nav.close()
finally:
    srv.terminate()
print("\n".join(erros) or "sem erros no console")
