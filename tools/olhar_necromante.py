"""Prévias do turno da sombra (os comandos dela, para o jogador dono da necromante) e da escolha de aprimoramento
na subida de nível (e na ficha de um save antigo). Fotos em tmp_olhar/necromante/.
Uso: py -3 tools/olhar_necromante.py"""
import json, pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8', errors='replace')

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "necromante"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8671
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
erros = []

GRUPO = """(nivel) => {
  novoJogo([CRI.aleatorio()], { nome: 'aquecer' });
  const de = cls => { for (let i = 0; i < 5000; i++) { const h = CRI.aleatorio(); if (h.classe === cls) return h; } return CRI.aleatorio(); };
  const nec = de('necromante'); nec.nome = 'Ilsa Despregadora'; nec.genero = 'f';
  const gue = de('guerreiro'); gue.nome = 'Bento Ferro-Torto';
  const cle = de('clerigo'); cle.nome = 'Irmã Odila';
  for (const h of [nec, gue, cle]) if (nivel > 1) autoNivel(h, nivel);
  novoJogo([nec, gue, cle], { nome: 'Prévia da Procissão' }); G.flags.prologo_fim = true; UI.tela = 'jogo'; G.cena = null;
  return nec.id;
}"""

try:
    with sync_playwright() as p:
        nav = p.chromium.launch()
        # 1. o turno de uma sombra, com os comandos
        pg = nav.new_page(viewport={"width": 1600, "height": 1000})
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.goto(f"http://127.0.0.1:{PORTA}/index.html")
        pg.wait_for_timeout(1500)
        hid = pg.evaluate(GRUPO, 6)
        info = pg.evaluate("""(hid) => {
          const nec = H.porId(hid);
          NEC.darSombra(nec, 'srd_cavaleiro', 'Sor Aldren da Vala');
          NEC.darSombra(nec, 'lobo_atroz', 'Fuligem');
          for (const s of NEC.lista(nec)) NEC.alternarEscolta(nec, s.id, true);
          BATALHA.iniciar({ inim: [['srd_ogro_inquieto', 1], ['carnical', 2]], titulo: 'A estrada dos pregos', fuga: true, semEscala: true });
          let n = 0;
          while (G.combate && !G.combate.fim && !G.combate.sombraVez && G.combate.aguardando && n++ < 60) CB.executar(H.porId(G.combate.aguardando), { id: 'fim' });
          UI.cbSel = null; UI.render();
          const m = NEC.vezSombra();
          return { sombra: m ? m.n : null, dona: m ? H.porId(NEC.donoDe(m)).nome : null, comandos: m ? CB.acoes(nec).map(a => a.n) : [] };
        }""", hid)
        print("turno da sombra:", json.dumps(info, ensure_ascii=False))
        pg.wait_for_timeout(6000)
        painel = pg.locator(".cb-painel.nec-vez")
        if painel.count():
            painel.first.scroll_into_view_if_needed()
            pg.wait_for_timeout(600)
            pg.screenshot(path=str(saida / "turno_sombra_tela.png"), full_page=False)
            painel.first.screenshot(path=str(saida / "turno_sombra_painel.png"))
        else:
            pg.screenshot(path=str(saida / "turno_sombra_tela.png"), full_page=True)
            print("AVISO: o painel do turno da sombra não apareceu")
        # escolher um alvo: a seleção é a mesma dos heróis
        pg.evaluate("() => { CBUI.acao('atacar'); }")
        pg.wait_for_timeout(800)
        if pg.locator(".cb-painel.nec-vez").count():
            pg.locator(".cb-painel.nec-vez").first.scroll_into_view_if_needed()
        pg.screenshot(path=str(saida / "turno_sombra_alvo.png"), full_page=False)
        pg.close()

        # 2. a escolha de aprimoramento na subida de nível (necromante chegando ao 3º)
        pg = nav.new_page(viewport={"width": 1440, "height": 1000})
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.goto(f"http://127.0.0.1:{PORTA}/index.html")
        pg.wait_for_timeout(1500)
        hid = pg.evaluate(GRUPO, 2)
        pg.evaluate("""(hid) => {
          const nec = H.porId(hid);
          nec.xp = SRD.XP[nec.nivel];
          UI.render();
          NIVEL.abrir(nec);
          ACOES2.apr_nv('a3:procissao');
        }""", hid)
        pg.wait_for_timeout(1500)
        alvo = pg.locator(".apr-nivel")
        if alvo.count():
            alvo.first.scroll_into_view_if_needed()
            pg.wait_for_timeout(400)
        pg.screenshot(path=str(saida / "nivel_aprimoramento.png"), full_page=False)
        modal = pg.locator(".modal").last
        if modal.count():
            modal.screenshot(path=str(saida / "nivel_aprimoramento_modal.png"))
        pg.close()

        # 3. save antigo: a ficha mostra a escolha pendente
        pg = nav.new_page(viewport={"width": 1440, "height": 1000})
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.goto(f"http://127.0.0.1:{PORTA}/index.html")
        pg.wait_for_timeout(1500)
        hid = pg.evaluate(GRUPO, 7)
        pg.evaluate("""(hid) => {
          const nec = H.porId(hid);
          delete nec.apr;
          NEC.darSombra(nec, 'srd_cavaleiro', 'Sor Aldren da Vala');
          UI.render();
          FICHA.abrir(nec);
        }""", hid)
        pg.wait_for_timeout(1500)
        pg.screenshot(path=str(saida / "ficha_pendente.png"), full_page=False)
        pg.close()
        nav.close()
finally:
    srv.terminate()
print("\n".join(erros[:10]) or "sem erros no console")
