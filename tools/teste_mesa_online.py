"""Mesa online de ponta a ponta, em duas abas do mesmo navegador (transporte "local", BroadcastChannel; ADRs 0012 a 0017).
A abre a mesa, B entra com o código, A aprova, cada um cria o seu herói, a mesa escolhe uma opção por votação e
lutam um turno. Tira as telas lado a lado em tmp_olhar/mesa_online/ e confere que não houve erro de console nem
violação da CSP. Uso: py -3 tools/teste_mesa_online.py"""
import base64, pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "mesa_online"
saida.mkdir(parents=True, exist_ok=True)
PORTA = 8662
falhas, oks = [], 0
erros = {"A": [], "B": []}


def ok(c, msg):
    global oks
    if c:
        oks += 1
    else:
        falhas.append(msg)
        print("FALHA:", msg)


srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
URL = f"http://127.0.0.1:{PORTA}/index.html"
INIT = "window.__csp = []; document.addEventListener('securitypolicyviolation', e => window.__csp.push(e.violatedDirective + ' ' + e.blockedURI));"
# os avisos (toasts) de cada aba ficam guardados para o diagnóstico
TOASTS = "() => { if (window.__toasts) return; window.__toasts = []; const t0 = UI.toast; UI.toast = function (t, k) { window.__toasts.push(String(t)); return t0.apply(this, arguments); }; }"
ESTADO = """() => ({ tela: UI.tela, papel: REDE_MESA.papel(), conectado: REDE_MESA.S.conectado, estado: REDE_MESA.S.estado, modais: UI.modais.map(m => m.t),
  novos: (UI.novosHerois || []).length, g: !!(typeof G !== 'undefined' && G), toasts: (window.__toasts || []).slice(-5), avisos: REDE_MESA.S.avisos.slice(-3) })"""


def clicar(pg, sel):
    """Clique de verdade; se um painel flutuante (tocador de música, botão do chat) cobre o alvo, o clique vai ao botão."""
    alvo = pg.locator(sel).first
    try:
        alvo.click(timeout=4000)
    except Exception:
        alvo.dispatch_event("click")


def lado_a_lado(pa, pb, nome, legenda):
    """As duas telas numa imagem só (uma página montada na hora com as duas capturas)."""
    a = base64.b64encode(pa.screenshot()).decode()
    b = base64.b64encode(pb.screenshot()).decode()
    html = f"""<body style="margin:0;background:#110e0c;color:#e8ddc9;font:15px Georgia,serif">
      <div style="padding:8px 14px;font-size:17px">{legenda}</div>
      <div style="display:flex;gap:10px;padding:0 10px 10px">
        <figure style="margin:0;flex:1"><figcaption style="padding:4px 0">Ana (anfitriã)</figcaption><img style="width:100%;border:1px solid #3b322b" src="data:image/png;base64,{a}"></figure>
        <figure style="margin:0;flex:1"><figcaption style="padding:4px 0">Bia (outra casa)</figcaption><img style="width:100%;border:1px solid #3b322b" src="data:image/png;base64,{b}"></figure>
      </div></body>"""
    comp.set_content(html)
    comp.wait_for_timeout(150)
    comp.screenshot(path=str(saida / f"{nome}.png"), full_page=True)


def diagnostico(e):
    """O que cada aba tinha na hora do erro (para achar o passo que travou)."""
    falhas.append("exceção: " + str(e).split("\n")[0])
    print("EXCEÇÃO:", str(e).split("\n")[0])
    for n, pg in (("A", globals().get("A")), ("B", globals().get("B"))):
        if not pg:
            continue
        try:
            print(n, pg.evaluate(ESTADO))
            pg.screenshot(path=str(saida / f"erro_{n}.png"))
        except Exception as x:
            print(n, "sem estado:", str(x)[:120])
        print(n, "erros:", erros.get(n, [])[-5:])


try:
    with sync_playwright() as p:
        nav = p.chromium.launch()
        ctx = nav.new_context(viewport={"width": 1100, "height": 760})
        ctx.add_init_script(INIT)
        A = ctx.new_page()
        B = ctx.new_page()
        for nome, pg in (("A", A), ("B", B)):
            pg.on("console", lambda m, n=nome: erros[n].append(m.text[:200]) if m.type == "error" else None)
            pg.on("pageerror", lambda e, n=nome: erros[n].append("pageerror: " + str(e)[:200]))
        comp = nav.new_page(viewport={"width": 1500, "height": 600})

        try:
            # 1. A abre a mesa (nesta máquina, para o teste)
            A.goto(URL)
            A.wait_for_timeout(1800)
            A.evaluate(TOASTS)
            clicar(A, "button[data-a=rede_painel]")
            A.wait_for_timeout(300)
            A.fill("#rede_nome", "Ana")
            A.select_option("#rede_tipo", "local")
            clicar(A, "button[data-a=rede_abrir]")
            A.wait_for_selector(".rede-codigo", timeout=15000)
            codigo = A.inner_text(".rede-codigo").strip()
            ok(len(codigo.split("-")) == 7, f"A abriu a mesa com um código de 7 partes ({codigo})")
            ok(A.evaluate("() => REDE_MESA.papel()") == "anfitriao", "A é a anfitriã")

            # 2. B entra com o link (o painel abre sozinho com o código)
            B.goto(URL + "#mesa=" + codigo)
            B.wait_for_timeout(1800)
            B.evaluate(TOASTS)
            ok(B.locator("#rede_codigo").count() > 0 and B.input_value("#rede_codigo") == codigo, "o link com #mesa= abre o painel com o código")
            B.fill("#rede_nome", "Bia")
            B.select_option("#rede_tipo", "local")
            clicar(B, "button[data-a=rede_entrar]")
            A.wait_for_selector("button[data-a=rede_aprovar]", timeout=15000)
            ok(B.evaluate("() => !REDE_MESA.S.conectado"), "B espera a aprovação (ter o código não basta)")
            lado_a_lado(A, B, "01_pedido_de_entrada", "1. Bia pede para entrar; Ana aprova ou recusa")
            clicar(A, "button[data-a=rede_aprovar]")
            B.wait_for_function("() => REDE_MESA.S.conectado && !!REDE_MESA.S.eu", timeout=15000)
            ok(True, "aprovada, B tem assento")
            B.wait_for_timeout(800)

            # 3. A começa a crônica; cada um cria o seu herói
            A.evaluate("() => { UI.modais = UI.modais.filter(m => !m._redePainel); UI.render(); }")
            clicar(A, "button[data-a=nova]")
            for _ in range(3):
                A.wait_for_timeout(350)
                clicar(A, "button:has-text('Continuar')")
            A.wait_for_timeout(350)
            clicar(A, "button:has-text('Reunir o grupo')")
            A.wait_for_timeout(600)
            clicar(A, "button[data-a=heroi_rapido]")
            A.wait_for_timeout(600)
            B.wait_for_selector("button[data-a=rede_aleatorio]", timeout=15000)
            clicar(B, "button[data-a=rede_aleatorio]")
            A.wait_for_function("() => (UI.novosHerois || []).length >= 2", timeout=15000)
            ok(A.evaluate("() => UI.novosHerois.some(h => REDE_MESA.donoDe(h.id) === [...REDE_MESA.S.assentos.values()].find(a => !a.anfitriao).id)"), "o herói da Bia entrou no grupo com ela de dona")
            A.wait_for_timeout(800)
            lado_a_lado(A, B, "02_grupo", "2. Cada um cria o seu herói; o grupo se forma na mesa da Ana")
            clicar(A, "button[data-a=comecar]")
            B.wait_for_function("() => typeof G !== 'undefined' && G && UI.tela === 'jogo'", timeout=20000)
            ok(B.evaluate("() => G.id") == A.evaluate("() => G.id"), "B desenha a crônica da A")
            B.wait_for_timeout(1200)
            A.evaluate("() => { UI.modais = UI.modais.filter(m => !m._redePainel); UI.render(); }")
            B.evaluate("() => { UI.modais = []; UI.render(); }")
            A.wait_for_timeout(600)
            lado_a_lado(A, B, "03_jogo", "3. A crônica começa: Bia vê o mesmo mundo, com o herói dela")

            # 4. Votação
            A.evaluate("""() => { CENA.dinamica('_mesa_pw', { t: 'Encruzilhada', nos: { ini: { txt: 'Duas trilhas somem na névoa.', op: [{ t: 'Pela esquerda, junto ao rio', ir: 'esq' }, { t: 'Pela direita, entre as pedras', ir: 'dir' }] },
              esq: { txt: 'A trilha do rio desce.', op: [{ t: 'Seguir', ir: 'fim' }] }, dir: { txt: 'As pedras.' }, fim: { txt: 'Fim.' } } }, {}); UI.render(); REDE_MESA.agendarSync(); }""")
            B.wait_for_selector("button[data-a=opcao][data-v='0']", timeout=15000)
            clicar(B, "button[data-a=opcao][data-v='0']")
            A.wait_for_function("() => REDE_MESA.S.votos.size === 1", timeout=10000)
            ok(A.evaluate("() => G.cena.no") == "ini", "um voto em dois não decide")
            A.wait_for_timeout(700)
            lado_a_lado(A, B, "04_votacao", "4. Bia vota; todos veem quem votou em quê")
            clicar(A, "button[data-a=opcao][data-v='0']")
            B.wait_for_function("() => G.cena && G.cena.no === 'esq'", timeout=10000)
            ok(A.evaluate("() => G.cena.no") == "esq", "a maioria decidiu e a opção rodou na anfitriã")
            B.wait_for_timeout(600)
            lado_a_lado(A, B, "05_decidido", "5. A maioria decide: a cena anda nas duas telas")
            A.evaluate("() => { G.cena = null; UI.render(); REDE_MESA.agendarSync(); }")
            A.wait_for_timeout(600)

            # 5. Um turno de combate
            A.evaluate("() => BATALHA.iniciar({ inim: [['inquieto', 2]], semEscala: true, titulo: 'Mesa online' })")
            B.wait_for_function("() => !!G.combate", timeout=10000)
            eu_b = B.evaluate("() => REDE_MESA.S.eu")
            agiu_b = False
            for _ in range(12):
                if not A.evaluate("() => !!(G.combate && !G.combate.fim)"):
                    break
                vez = A.evaluate("() => G.combate.aguardando")
                dono = A.evaluate(f"() => REDE_MESA.donoDe({vez!r})")
                quem = B if dono == eu_b else A
                if not quem.evaluate(f"() => !!H.porId({vez!r})"):
                    A.wait_for_timeout(800)
                    continue
                quem.wait_for_selector("button[data-a=cb_acao][data-v=atacar]", timeout=10000)
                if quem is B:
                    lado_a_lado(A, B, "06_vez_da_bia", "6. Vez do herói da Bia: só ela comanda (Ana vê o turno esperando)")
                clicar(quem, "button[data-a=cb_acao][data-v=atacar]")
                quem.wait_for_timeout(400)
                if quem.locator("[data-a=cb_alvo]").count():
                    clicar(quem, "[data-a=cb_alvo]")
                A.wait_for_function(f"() => !G.combate || G.combate.fim || G.combate.aguardando !== {vez!r} || !G.combate.turno || G.combate.turno.acao === false", timeout=10000)
                A.wait_for_timeout(600)
                if A.evaluate(f"() => !!(G.combate && !G.combate.fim) && G.combate.aguardando === {vez!r}"):
                    clicar(quem, "button[data-a=cb_acao][data-v=fim]")
                    A.wait_for_timeout(800)
                if quem is B:
                    agiu_b = True
                    B.wait_for_timeout(800)
                    lado_a_lado(A, B, "07_golpe", "7. O golpe da Bia roda na anfitriã; os dados e o dano aparecem nas duas telas")
                    break
            ok(agiu_b, "a Bia agiu no turno do próprio herói")

            # 6. Conferências finais
            A.wait_for_timeout(1500)
            igual = A.evaluate("() => JSON.stringify(REDE_MESA.serializarG())") == B.evaluate("() => JSON.stringify(REDE_MESA.S.baseJson)")
            ok(igual, "o estado da Bia confere com o da anfitriã")
            csp = A.evaluate("() => window.__csp") + B.evaluate("() => window.__csp")
            ok(not csp, f"nenhuma violação da CSP ({csp[:3]})")
            for n in ("A", "B"):
                ruins = [e for e in erros[n] if "favicon" not in e]
                ok(not ruins, f"sem erro de console em {n}: {ruins[:3]}")
        except Exception as e:
            diagnostico(e)
        nav.close()
finally:
    srv.terminate()

print(f"\n{'FALHOU' if falhas else 'OK'} — {oks} conferências, {len(falhas)} falha(s). Telas em {saida}")
sys.exit(1 if falhas else 0)
