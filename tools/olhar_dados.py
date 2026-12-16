"""Capturas da animação de dados 3D (tools/teste_dados.html) com relógio controlado, no meio e no fim da rolagem.
Uso: py -3 tools/olhar_dados.py [--sem-fontes]   (--sem-fontes bloqueia o Google Fonts, como no jogo offline)
Saída: tmp_olhar/dados/*.png (ou tmp_olhar/dados/sem_fontes/) e um resumo no console (erros, camada que sobra, pular)."""
import json, pathlib, sys, time
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent.parent
sem_fontes = "--sem-fontes" in sys.argv
saida = raiz / "tmp_olhar" / "dados" / ("sem_fontes" if sem_fontes else "")
saida.mkdir(parents=True, exist_ok=True)
url = (raiz / "tools" / "teste_dados.html").as_uri()
erros = []

CENAS = {
    "1d20": "[{f:20,v:17}], 'Vasco ataca: 17 + 5 = 22'",
    "2d20_vantagem": "[{f:20,v:8,apagado:true},{f:20,v:15}], 'Ilda, com vantagem: 8/15 → 15 + 4 = 19'",
    "1d8": "[{f:8,v:6}], 'Dano da maça: 6 + 3 = 9'",
    "2d6": "[{f:6,v:3},{f:6,v:5}], 'Espada grande: 3 + 5 = 8'",
    "8d6": "[1,6,3,4,2,5,6,1].map(v=>({f:6,v})), 'Bola de fogo: 28 de dano'",
    "misto": "[[4,3],[6,5],[8,7],[10,10],[12,11],[20,18]].map(([f,v])=>({f,v})), 'Um de cada: 3, 5, 7, 10, 11, 18'",
    "1d100": "[{f:100,v:37}], 'Percentil: 37'",
    "30d6": "Array.from({length:30},(_,i)=>({f:6,v:i%6+1})), 'Chuva de pedras (30d6): 105'",
    "crit": "[{f:20,v:20}], 'Vasco ataca: 20 natural! Crítico', 'crit'",
    "falha": "[{f:20,v:1}], 'Vasco ataca: 1 natural. Falha', 'falha'",
    "tons": "['osso','sangue','latao','seiva','cinza'].map((tom,i)=>({f:12,v:[12,9,6,1,7][i],tom})), 'osso · sangue · latão · seiva · cinza'",
    "d10s": "[1,2,3,4,5,6,7,8,9,10].map(v=>({f:10,v})), 'd10 de 1 a 10'",
    "d20s": "[1,6,9,11,14,16,19,20].map(v=>({f:20,v})), 'd20: 1 6 9 11 14 16 19 20'",
    "d4s": "[1,2,3,4].map(v=>({f:4,v})), 'd4 de 1 a 4'",
    "d12s": "[1,5,8,10,12,6].map(v=>({f:12,v})), 'd12'",
    "d8s": "[1,2,3,4,5,6,7,8].map(v=>({f:8,v})), 'd8 de 1 a 8'",
    "estranhos": "[{f:7,v:5},{f:20,v:33},{f:3}], 'f=7 v=5 · f=20 v=33 · f=3 sem v'",
}


def lancar(pg, nome):
    args = CENAS[nome]
    pg.evaluate(f"""() => {{
        const [dados, legenda, destaque] = [{args}];
        window.__depois = (window.__depois || 0);
        DADOS3D.lancar({{ dados, legenda, destaque: destaque || null, quem: 'heroi', depois: () => {{ window.__depois++; TESTE.escrever(legenda); }} }});
    }}""")


def recorte(pg):
    """Retângulo do canvas visível (sem a margem transparente) + legenda, para olhar de perto."""
    return pg.evaluate("""() => {
        const c = document.querySelector('.d3d-tela').getBoundingClientRect();
        const l = document.querySelector('.d3d-legenda').getBoundingClientRect();
        const x = Math.max(0, Math.min(c.left, l.left) + c.width * 0.12), y = Math.max(0, c.top + c.height * 0.12);
        const r = Math.min(innerWidth, Math.max(c.right - c.width * 0.12, l.right)), b = Math.min(innerHeight, l.bottom + 8);
        return { x, y, width: r - x, height: b - y };
    }""")


def cena(pg, nome, sufixo="", meio=True, fim=True, t_meio=420, t_fim=1150):
    lancar(pg, nome)
    if meio:
        pg.clock.run_for(t_meio)
        time.sleep(0.3)  # transições CSS correm em tempo real
        pg.screenshot(path=str(saida / f"{nome}{sufixo}_meio.png"))
        pg.clock.run_for(t_fim - t_meio)
    else:
        pg.clock.run_for(t_fim)
    time.sleep(0.35)
    if fim:
        pg.screenshot(path=str(saida / f"{nome}{sufixo}_fim.png"))
        pg.screenshot(path=str(saida / f"{nome}{sufixo}_fim_zoom.png"), clip=recorte(pg))
    pg.clock.run_for(1200)
    time.sleep(0.25)
    st = pg.evaluate("""() => { const c = document.querySelector('.d3d-camada'); const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
        return { ocupado: DADOS3D.ocupado(), escondida: c.hidden, pe: getComputedStyle(c).pointerEvents, centro: el ? el.className || el.tagName : null }; }""")
    if st["ocupado"] or not st["escondida"] or "d3d" in str(st["centro"]):
        erros.append(f"{nome}{sufixo}: camada sobrou {json.dumps(st)}")


with sync_playwright() as p:
    nav = p.chromium.launch()

    def nova(vp, dpr=1, reduzido=False):
        ctx = nav.new_context(viewport=vp, device_scale_factor=dpr, reduced_motion="reduce" if reduzido else "no-preference",
                              has_touch=dpr > 1, is_mobile=dpr > 1)
        pg = ctx.new_page()
        if sem_fontes:
            pg.route("**/fonts.googleapis.com/**", lambda r: r.abort())
            pg.route("**/fonts.gstatic.com/**", lambda r: r.abort())
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type in ("error", "warning") else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        pg.clock.install()
        pg.goto(url)
        pg.evaluate("() => document.fonts.ready")
        time.sleep(0.4)
        pg.clock.pause_at(pg.evaluate("() => Date.now()") + 1000)  # daqui em diante o tempo do JS só anda com run_for
        return ctx, pg

    # ---- desktop ----
    ctx, pg = nova({"width": 1366, "height": 900})
    fontes = pg.evaluate("() => ({ sc: document.fonts.check('700 20px \"Alegreya Sans SC\"'), pirata: document.fonts.check('20px \"Pirata One\"') })")
    for nome in CENAS:
        cena(pg, nome, meio=nome in ("1d20", "8d6", "misto", "1d100"))
    cena(pg, "1d20", sufixo="_cedo", fim=False, t_meio=150)
    cena(pg, "misto", sufixo="_tarde", fim=False, t_meio=750)

    # pular por clique: o `depois` sai na hora e nada fica interceptando
    antes = pg.evaluate("() => window.__depois")
    lancar(pg, "8d6")
    pg.clock.run_for(200)
    time.sleep(0.2)
    pg.mouse.click(683, 450)
    pg.clock.run_for(300)
    time.sleep(0.2)
    pul = pg.evaluate(f"() => ({{ depois: window.__depois - {antes}, ocupado: DADOS3D.ocupado(), pe: getComputedStyle(document.querySelector('.d3d-camada')).pointerEvents }})")
    if pul["depois"] != 1 or pul["ocupado"]:
        erros.append(f"pular por clique: {pul}")

    # pular por tecla com fila de 3
    antes = pg.evaluate("() => window.__depois")
    for nome in ("1d20", "1d8", "2d6"):
        lancar(pg, nome)
    pg.clock.run_for(300)
    pg.keyboard.press("Escape")
    pg.clock.run_for(300)
    tec = pg.evaluate(f"() => ({{ depois: window.__depois - {antes}, ocupado: DADOS3D.ocupado() }})")
    if tec["depois"] != 3 or tec["ocupado"]:
        erros.append(f"pular por Esc: {tec}")

    # fila longa acelera: 9 lances devem caber bem abaixo de 9 × 1,5 s
    antes = pg.evaluate("() => window.__depois")
    for i in range(9):
        lancar(pg, "1d20" if i % 2 == 0 else "1d8")
    gasto = 0
    while pg.evaluate("() => DADOS3D.ocupado()") and gasto < 20000:
        pg.clock.run_for(100)
        gasto += 100
    fila = {"ms": gasto, "depois": pg.evaluate(f"() => window.__depois - {antes}")}

    # Enter com um botão do jogo focado: pula o lance e NÃO aciona o botão por baixo
    pg.focus("#botoes button:nth-child(3)")  # botão "1d8"
    antes_log = pg.evaluate("() => document.querySelectorAll('#log li').length")
    lancar(pg, "1d20")
    pg.clock.run_for(300)
    pg.keyboard.press("Enter")
    pg.clock.run_for(100)
    ent = pg.evaluate(f"() => ({{ ocupado: DADOS3D.ocupado(), linhas: document.querySelectorAll('#log li').length - {antes_log} }})")
    if ent["ocupado"] or ent["linhas"] != 1:
        erros.append(f"Enter com botão focado acionou o jogo: {ent}")
    pg.clock.run_for(2000)

    # sem laço de requestAnimationFrame quando ocioso
    pg.evaluate("() => { const o = window.requestAnimationFrame.bind(window); window.__raf = 0; window.requestAnimationFrame = f => { window.__raf++; return o(f); }; }")
    pg.clock.run_for(2000)
    raf_ocioso = pg.evaluate("() => window.__raf")
    lancar(pg, "2d6")
    pg.clock.run_for(1600)
    raf_lance = pg.evaluate("() => window.__raf")
    pg.clock.run_for(2000)
    raf_depois = pg.evaluate("() => window.__raf") - raf_lance
    raf = {"ocioso": raf_ocioso, "durante_lance": raf_lance, "depois_do_lance": raf_depois}
    if raf_ocioso or raf_depois or not raf_lance:
        erros.append(f"requestAnimationFrame fora de hora: {raf}")
    ctx.close()

    # ---- no jogo de verdade (index.html), injetando o módulo só nesta página ----
    ctx = nav.new_context(viewport={"width": 1366, "height": 900})
    pg = ctx.new_page()
    pg.on("pageerror", lambda e: erros.append(f"jogo pageerror: {e}"))
    pg.goto((raiz / "index.html").as_uri())
    pg.wait_for_timeout(1200)
    pg.add_script_tag(path=str(raiz / "js" / "dados3d.js"))
    pg.click("text=Nova crônica")
    for _ in range(3):
        pg.click("text=Herói aleatório")
    pg.click("text=Começar a crônica")
    pg.wait_for_timeout(500)
    pg.evaluate("() => { if (G.cena) { G.cena = null; UI.render(); } UI.aba = 'local'; BATALHA.iniciar({ inim: [['inquieto', 3], ['carnical', 1]], titulo: 'Teste de combate' }); }")
    pg.wait_for_timeout(500)
    pg.evaluate("""() => { const h = H.grupo()[0]; DADOS3D.lancar({ dados: [{ f: 20, v: 14 }, { f: 8, v: 6 }], legenda: `${h.nome} ataca: 14 + 5 = 19 · dano 6 + 3 = 9`, quem: 'heroi', depois: () => {} }); }""")
    pg.wait_for_timeout(1150)
    pg.screenshot(path=str(saida / "jogo_combate_fim.png"))
    pg.wait_for_timeout(1500)
    sobra = pg.evaluate("() => { const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2); return { ocupado: DADOS3D.ocupado(), centro: el ? (el.className || el.tagName) : null }; }")
    if sobra["ocupado"] or "d3d" in str(sobra["centro"]):
        erros.append(f"jogo: camada sobrou {sobra}")
    ctx.close()

    # ---- menos movimento ----
    ctx, pg = nova({"width": 1366, "height": 900}, reduzido=True)
    cena(pg, "misto", sufixo="_reduzido", t_meio=120, t_fim=480)
    ctx.close()

    # ---- celular ----
    ctx, pg = nova({"width": 400, "height": 860}, dpr=2)
    for nome in ("1d20", "2d20_vantagem", "8d6", "misto", "30d6", "1d100", "crit"):
        cena(pg, nome, sufixo="_cel", meio=nome == "misto")
    ctx.close()
    nav.close()

print("Capturas em", saida)
print("Fontes web carregadas:", fontes)
print("Pular por clique:", pul, "| por Esc:", tec)
print("Fila de 9 lances:", fila)
print("Enter com botão focado:", ent, "| requestAnimationFrame:", raf)
print("\n".join(erros) if erros else "Sem erros no console e sem camada sobrando.")
