"""Prévia da FORJA (js/forja*.js e js/materiais.js): a tela do lugar com os Ofícios, a forja com o tipo e os materiais
escolhidos e o botão bloqueado sem imagem, a imagem enviada pelo campo de arquivo (passando pelo editor de recorte),
a peça pronta e o item forjado na Biblioteca. Fotos em tmp_olhar/forja/. Uso: py -3 tools/olhar_forja.py"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "forja"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8671
IMAGEM = raiz / "assets" / "itens" / "espada_longa.jpg"
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
erros = []
try:
    with sync_playwright() as p:
        nav = p.chromium.launch()
        pg = nav.new_page(viewport={"width": 1440, "height": 900})
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.goto(f"http://127.0.0.1:{PORTA}/index.html")
        pg.wait_for_timeout(1500)
        # 1. o grupo na Forja Funda, nível 6, com material na mochila: a tela do lugar mostra os Ofícios
        info = pg.evaluate("""() => {
          const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
          hs.forEach((h, i) => { h.nome = ['Brenna Olho-Torto', 'Vasco Corvo-Branco', 'Fiora das Marés'][i]; });
          hs[0].raca = 'anao';
          novoJogo(hs, { nome: 'Prévia da forja' }); UI.tela = 'jogo'; G.cena = null;
          H.grupo().forEach(h => { autoNivel(h, 6); h.pv = H.pvMax(h); });
          G.flags.prologo_fim = true;
          for (const id of Object.keys(LOCAIS)) G.descobertos[id] = 1;
          G.local = 'm2_forja_funda'; H.grupo().forEach(h => { h.local = G.local; });
          const [a, b] = H.grupo();
          darItem('mat_ferro_morto', 2, a); darItem('mat_runa_brasa', 2, a); darItem('mat_ambar', 1, b); darItem('mat_ferro', 3, a); darItem('mat_osso_sombra', 1, b);
          BOLSO.receber(a, BOLSO.pc(3000));
          UI.render();
          return { local: G.local, ofic: !!document.querySelector('[data-a="forja_abrir"]') };
        }""")
        print("lugar:", info)
        pg.wait_for_timeout(1200)
        pg.screenshot(path=str(saida / "01_oficios_no_lugar.png"), full_page=False)
        # 2. a forja: espada longa de ferro-do-céu, duas runas da brasa e o âmbar; sem imagem, o botão fica bloqueado
        pg.evaluate("""() => {
          FORJA_UI.abrir();
          Object.assign(UI.forja, { grupo: 'marciais', tipo: 'espada_longa', metal: 'mat_ferro_morto', qMetal: 2, pedra: 'mat_ambar', runa: 'mat_runa_brasa', qRuna: 2, nome: 'Brasa do Juramento Quebrado', desc: 'Feita com o ferro-morto de Durn e com duas marcas que o Arquivo proíbe.' });
          UI.render();
        }""")
        pg.wait_for_timeout(1200)
        pg.screenshot(path=str(saida / "02_forja_tipo_e_materiais_sem_imagem.png"), full_page=False)
        motivo = pg.evaluate("() => ({ bloq: !!document.querySelector('[data-a=\"forja_forjar\"][disabled]'), motivo: (document.querySelector('.fj-motivo') || {}).textContent })")
        print("sem imagem:", motivo)
        el = pg.query_selector(".fj-motivo")
        if el:
            el.scroll_into_view_if_needed()
            pg.wait_for_timeout(500)
            pg.screenshot(path=str(saida / "03_botao_bloqueado_sem_imagem.png"), full_page=False)
        # 3. a imagem pelo campo de arquivo, como o jogador faz: o editor de recorte abre, enquadra e guarda
        pg.set_input_files('input[data-forja-img]', str(IMAGEM))
        pg.wait_for_timeout(1500)
        rc = pg.evaluate("() => !!document.querySelector('[data-rc=\"seguir\"]')")
        if rc:
            pg.screenshot(path=str(saida / "04_recorte_da_imagem.png"), full_page=False)
            pg.click('[data-rc="seguir"]')
            pg.wait_for_timeout(1200)
            pg.click('[data-rc="guardar"]')
            pg.wait_for_timeout(1800)
        estado = pg.evaluate("() => ({ img: !!(UI.forja && UI.forja.img), kb: UI.forja && UI.forja.img ? Math.round(UI.forja.img.length * 0.75 / 1024) : 0, liberado: !!document.querySelector('[data-a=\"forja_forjar\"]:not([disabled])') })")
        print("com imagem:", estado)
        b = pg.query_selector('[data-a="forja_forjar"]')
        if b:
            b.scroll_into_view_if_needed()
        pg.wait_for_timeout(600)
        pg.screenshot(path=str(saida / "05_forja_com_imagem.png"), full_page=False)
        # 4. forja (o dado vai bem nesta prévia) e a peça pronta
        pg.evaluate("() => { const r0 = Math.random; Math.random = () => 0.97; try { ACOES2.forja_forjar(); } finally { Math.random = r0; } }")
        pg.wait_for_timeout(1500)
        pg.screenshot(path=str(saida / "06_peca_pronta.png"), full_page=False)
        idc = pg.evaluate("() => Object.keys(G.itensCriados || {})[0] || null")
        print("criado:", idc, pg.evaluate("id => id && SRD.itens[id] && { n: SRD.itens[id].n, bonus: SRD.itens[id].bonus, x: SRD.itens[id].x, img: !!SRD.itens[id].img }", idc))
        # 5. o item forjado na Biblioteca, com a imagem enviada
        if idc:
            pg.evaluate("id => { UI.modais = []; BIBLIOTECA.abrir(id); }", idc)
            pg.wait_for_timeout(1500)
            pg.screenshot(path=str(saida / "07_item_forjado_na_biblioteca.png"), full_page=False)
        # 6. a coleta nas Minas de Durn
        pg.evaluate("() => { UI.modais = []; G.local = 'minas_durn'; H.grupo().forEach(h => { h.local = G.local; }); UI.render(); FORJA_UI.abrirColeta(); }")
        pg.wait_for_timeout(1300)
        pg.screenshot(path=str(saida / "08_coleta_nas_minas.png"), full_page=False)
        pg.close()
        nav.close()
finally:
    srv.terminate()
print("\n".join(erros) or "sem erros no console")
