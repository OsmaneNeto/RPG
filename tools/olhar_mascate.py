"""Prévia do MASCATE (js/mascate*.js): o primeiro encontro na estrada, o fardo dele (a janela da loja com o estoque
do encontro), um encontro no acampamento com item mágico e preço escuro, e a mochila com o contrato da Biblioteca.
Fotos em tmp_olhar/mascate/. Uso: py -3 tools/olhar_mascate.py"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "mascate"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8663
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
        # 1. o primeiro encontro, de verdade: depois do prólogo, na primeira viagem (sem outro acontecimento no trecho)
        info = pg.evaluate("""() => {
          const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
          hs.forEach((h, i) => { h.nome = ['Brenna Olho-Torto', 'Vasco Corvo-Branco', 'Fiora das Marés'][i]; });
          novoJogo(hs, { nome: 'Prévia do mascate' }); UI.tela = 'jogo'; G.cena = null;
          H.grupo().forEach(h => { autoNivel(h, 2); h.pv = H.pvMax(h); });
          G.flags.prologo_fim = true;
          for (const id of Object.keys(LOCAIS)) G.descobertos[id] = 1;
          const h = H.grupo()[0]; h.pv = Math.max(1, Math.floor(H.pvMax(h) * 0.25));
          for (const x of H.grupo()) for (const id of Object.keys(x.mochila)) if (SRD.itens[id] && SRD.itens[id].cura) delete x.mochila[id];
          const dest = Object.keys(LOCAIS).filter(id => { const r = rota(G.local, id); return r && r.passos.length >= 3 && !r.mar; })[0];
          const rnd = Math.random; Math.random = () => 0.99;
          try { VIAGEM.partir(dest); } finally { Math.random = rnd; }
          UI.render();
          return { cena: G.cena && G.cena.id, origem: G.cena && G.cena.origem, local: G.local, itens: G.mc && G.mc.atual.itens.map(x => x.id + ' x' + x.q + ' ' + BOLSO.texto(x.preco)) };
        }""")
        print("encontro:", info)
        pg.wait_for_timeout(2600)
        pg.screenshot(path=str(saida / "01_encontro_estrada.png"), full_page=False)
        # 2. o fardo dele, pela opção da cena
        pg.evaluate("""() => { const o = CENA.opcoes().find(x => x.op.loja === 'mc_fardo'); if (o) CENA.escolher(o.i); }""")
        pg.wait_for_timeout(1400)
        pg.screenshot(path=str(saida / "02_fardo.png"), full_page=False)
        print(pg.evaluate("() => ({ modal: (document.querySelector('.modal h2') || {}).textContent, itens: [...document.querySelectorAll('.modal li[data-item]')].map(li => li.dataset.item), info: document.querySelectorAll('.modal [data-a=\"biblioteca_item\"]').length })"))
        # 3. mais adiante: nível 6, acampamento longe de vila, segundo encontro do arco (com preço escuro e, se sair, item mágico)
        info = pg.evaluate("""() => {
          UI.modais = []; G.cena = null; G.viagem = null;
          H.grupo().forEach(h => { autoNivel(h, 6); h.pv = H.pvMax(h); });
          const h = H.grupo()[1]; h.pv = Math.max(1, Math.floor(H.pvMax(h) * 0.3)); aplicarCondicao(h, 'envenenado', 0);
          for (const x of H.grupo()) for (const id of Object.keys(x.mochila)) if (SRD.itens[id] && (SRD.itens[id].cura || SRD.itens[id].remove)) delete x.mochila[id];
          G.local = 'encruzilhada'; H.grupo().forEach(x => { x.local = 'encruzilhada'; });
          let tent = 0;
          do { G.dia += 1; MASCATE.st().atual = MASCATE.gerarEstoque({ tipo: 'acampamento' }, MASCATE.analisar()); tent++; } while (!MASCATE.st().atual.itens.some(x => x.cat === 'magico') && tent < 60);
          G.mc.desde = 0;
          MASCATE.encontro({ tipo: 'acampamento', dias: 1, cruz: true }, { seguir: 'acampar' });
          UI.render();
          return { cena: G.cena && G.cena.id, itens: G.mc.atual.itens.map(x => x.id + (x.escuro ? ' (escuro)' : '') + ' ' + x.cat) };
        }""")
        print("acampamento:", info)
        pg.wait_for_timeout(2600)
        pg.screenshot(path=str(saida / "03_encontro_acampamento.png"), full_page=False)
        pg.evaluate("""() => { const o = CENA.opcoes().find(x => x.op.loja === 'mc_fardo'); if (o) CENA.escolher(o.i); else LOJA.abrir('mc_fardo'); }""")
        pg.wait_for_timeout(1400)
        pg.screenshot(path=str(saida / "04_fardo_magico_escuro.png"), full_page=False)
        # 4. a confirmação do preço escuro
        pg.evaluate("""() => { const x = G.mc.atual.itens.find(y => y.escuro); if (x) LOJA.escuro(x.id); }""")
        pg.wait_for_timeout(900)
        pg.screenshot(path=str(saida / "05_preco_escuro.png"), full_page=False)
        # 5. a mochila, com data-item e o botão da Biblioteca
        pg.evaluate("() => { UI.modais = []; MOCHILA.abrir(H.grupo()[0].id); }")
        pg.wait_for_timeout(1200)
        pg.screenshot(path=str(saida / "06_mochila.png"), full_page=False)
        print(pg.evaluate("() => ({ itens: document.querySelectorAll('.modal li[data-item]').length, info: document.querySelectorAll('.modal [data-a=\"biblioteca_item\"]').length })"))
        # celular: o fardo numa tela estreita
        pg.set_viewport_size({"width": 400, "height": 860})
        pg.evaluate("() => { UI.modais = []; LOJA.abrir('mc_fardo'); }")
        pg.wait_for_timeout(1200)
        pg.screenshot(path=str(saida / "07_fardo_celular.png"), full_page=False)
        pg.close()
        nav.close()
finally:
    srv.terminate()
print("\n".join(erros) or "sem erros no console")
