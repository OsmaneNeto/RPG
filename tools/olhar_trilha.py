"""Olhar (ouvir) a trilha sonora no Chromium: cada contexto renderizado num OfflineAudioContext.
Mede RMS, pico (abaixo de 0 dBFS), NaN, silêncio total e a contagem de nós ao longo de 5 minutos simulados;
salva WAVs curtos de cada contexto do SINTETIZADOR em tmp_olhar/trilha/sintetizador/ (a reserva e as pontes; as
amostras do que o diretor toca de verdade, recortadas das gravações, saem do tools/musica/amostras.py); depois
roda o jogo ao vivo (diretor, crossfades, vinheta, aba escondida, mudo, menu ☰) e o acervo de gravações
(gravação primeiro por http, ponte gerada no fim da faixa, file:// e arquivo quebrado).
Uso: py -3 tools/olhar_trilha.py [--rapido] [--sem-wav]"""
import base64, json, math, pathlib, struct, subprocess, sys, time
from playwright.sync_api import sync_playwright

try:
    sys.stdout.reconfigure(encoding="utf-8", line_buffering=True)
except Exception:
    pass

raiz = pathlib.Path(__file__).resolve().parent.parent
saida = raiz / "tmp_olhar" / "trilha"
saida.mkdir(parents=True, exist_ok=True)
RAPIDO = "--rapido" in sys.argv
SEM_WAV = "--sem-wav" in sys.argv
PORTA = 8652

# uma gravação de teste (12 s, acorde que respira) para o acervo, sem baixar nada
def wav_teste(caminho, seg=12, sr=22050):
    n = int(seg * sr)
    dados = bytearray()
    for i in range(n):
        t = i / sr
        env = min(1.0, t / 0.5) * min(1.0, (seg - t) / 0.8)
        v = 0.25 * env * (math.sin(2 * math.pi * 220 * t) + 0.6 * math.sin(2 * math.pi * 277.2 * t) + 0.5 * math.sin(2 * math.pi * 329.6 * t)) / 2.1
        dados += struct.pack("<h", int(max(-1, min(1, v)) * 32767))
    cab = b"RIFF" + struct.pack("<I", 36 + len(dados)) + b"WAVEfmt " + struct.pack("<IHHIIHH", 16, 1, 1, sr, sr * 2, 2, 16) + b"data" + struct.pack("<I", len(dados))
    caminho.write_bytes(cab + bytes(dados))
(saida / "teste").mkdir(parents=True, exist_ok=True)
(saida / "sintetizador").mkdir(parents=True, exist_ok=True)
wav_teste(saida / "teste" / "acervo_teste.wav")

HARNESS = r"""
window.__olharTrilha = {
  /* renderiza um contexto offline; passo = de quanto em quanto o relógio da trilha roda (simula o setTimeout) */
  async render(nome, opc, seg, sr, passo, wavSeg, pararEm) {
    const oac = new OfflineAudioContext(2, Math.ceil(seg * sr), sr);
    const S = TRILHA.grafo(oac);
    S.mestre.gain.value = TRILHA.ganhoVolume(100);
    const errosAntes = TRILHA.erros.length;
    const m = TRILHA.criarMotor(S, nome, Object.assign({ entrada: 0.6, semente: 4242 }, opc));
    const vivos = []; let msJs = 0, parado = false;
    const tick = t => { const a = performance.now(); if (pararEm && !parado && t >= pararEm) { parado = true; m.parar(3); } S.passo(t + TRILHA.OLHAR); msJs += performance.now() - a; vivos.push(S.vivos); };
    tick(0);
    for (let k = 1; k * passo < seg - 0.05; k++) { const tt = k * passo; oac.suspend(tt).then(() => { tick(tt); oac.resume(); }); }
    const t0 = performance.now();
    const buf = await oac.startRendering();
    const msRender = performance.now() - t0;
    await new Promise(r => setTimeout(r, 60));
    const L = buf.getChannelData(0), R = buf.getChannelData(1), n = L.length;
    let pico = 0, soma = 0, nan = 0, somaDepois = 0, nDepois = 0;
    const ini = Math.floor(sr * 1.5), fimAnal = pararEm ? Math.floor(sr * pararEm) : n;
    const jan = Math.floor(sr * 0.05); let run = 0, silMax = 0, js = 0, ja = 0;
    const blocos = []; let bs = 0, bn = 0;
    for (let i = 0; i < n; i++) {
      const a = L[i], b = R[i];
      if (!isFinite(a) || !isFinite(b)) { nan++; continue; }
      const aa = Math.abs(a), bb = Math.abs(b); if (aa > pico) pico = aa; if (bb > pico) pico = bb;
      const q = a * a + b * b; soma += q;
      if (i >= ini && i < fimAnal) { somaDepois += q; nDepois++; bs += q; bn++; js += q; ja++;
        if (ja >= jan) { const r = Math.sqrt(js / (2 * ja)); if (r < 2.5e-4) { run++; silMax = Math.max(silMax, run); } else run = 0; js = 0; ja = 0; }
        if (bn >= sr * 5) { blocos.push(+(10 * Math.log10(bs / (2 * bn) + 1e-12)).toFixed(1)); bs = 0; bn = 0; } }
    }
    const db = x => +(20 * Math.log10(x + 1e-12)).toFixed(1);
    let wav = null;
    if (wavSeg) {
      const k = Math.min(n, Math.floor(wavSeg * sr)), bytes = new Uint8Array(44 + k * 4), dv = new DataView(bytes.buffer);
      const w = (o, s) => { for (let i = 0; i < s.length; i++) bytes[o + i] = s.charCodeAt(i); };
      w(0, 'RIFF'); dv.setUint32(4, 36 + k * 4, true); w(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 2, true);
      dv.setUint32(24, sr, true); dv.setUint32(28, sr * 4, true); dv.setUint16(32, 4, true); dv.setUint16(34, 16, true); w(36, 'data'); dv.setUint32(40, k * 4, true);
      for (let i = 0; i < k; i++) { dv.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i] || 0)) * 32767, true); dv.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i] || 0)) * 32767, true); }
      let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
      wav = btoa(s);
    }
    const metade = Math.floor(vivos.length / 2), med = l => l.length ? Math.round(l.reduce((a, b) => a + b, 0) / l.length) : 0;
    const ate = pararEm ? vivos.slice(0, Math.floor(pararEm / passo)) : vivos;
    return { pico: db(pico), rms: db(Math.sqrt(soma / (2 * n))), rmsMusica: db(Math.sqrt(somaDepois / (2 * Math.max(1, nDepois)))), nan, silMax: +(silMax * 0.05).toFixed(2), blocos,
      vivosMax: Math.max(...ate), vivosMed1: med(ate.slice(0, Math.floor(ate.length / 2))), vivosMed2: med(ate.slice(Math.floor(ate.length / 2))), vivosFim: S.vivos, motores: S.motores.size,
      msJs: +msJs.toFixed(1), msRender: Math.round(msRender), velocidade: +(seg * 1000 / msRender).toFixed(1), erros: TRILHA.erros.slice(errosAntes), wav };
  },
  esperar: ms => new Promise(r => setTimeout(r, ms)),
  analisador() {
    if (this.an) return this.an;
    const an = TRILHA.ctx.createAnalyser(); an.fftSize = 4096; TRILHA.S.limite.connect(an); this.an = an; this.buf = new Float32Array(an.fftSize); return an;
  },
  /* RMS e pico do mestre ao vivo durante ms */
  async ouvir(ms) {
    const an = this.analisador(); let s = 0, n = 0, pk = 0; const t0 = performance.now();
    while (performance.now() - t0 < ms) { an.getFloatTimeDomainData(this.buf); for (const x of this.buf) { s += x * x; n++; const a = Math.abs(x); if (a > pk) pk = a; } await this.esperar(90); }
    return { rms: +(10 * Math.log10(s / Math.max(1, n) + 1e-12)).toFixed(1), pico: +(20 * Math.log10(pk + 1e-12)).toFixed(1) };
  },
  estado() { const d = TRILHA.diretor.atual; return { ctx: d ? d.ctx : null, chave: d ? d.chave : null, tema: TRILHA.atual ? TRILHA.atual.tema : null, acervo: TRILHA.acervo.tocando(), vivos: TRILHA.S ? TRILHA.S.vivos : 0, motores: TRILHA.S ? TRILHA.S.motores.size : 0, est: TRILHA.estat() }; },
  novoJogo() {
    const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
    hs.forEach((h, i) => { h.nome = ['Brenna Olho-Torto', 'Vasco Corvo-Branco', 'Fiora das Marés', 'Ilda Sem-Prego'][i]; });
    novoJogo(hs, { nome: 'Olhar da trilha' }); H.grupo().forEach(h => autoNivel(h, 6)); UI.tela = 'jogo'; UI.modais = []; G.cena = null; G.viagem = null; G.masmorra = null;
    for (let d = Math.floor(G.dia); d < 400; d++) if (FUNDOS.hora(d + 0.25) === 'dia') { G.dia = d + 0.25; break; }
    UI.render();
  },
  ir(id) { UI.modais = []; G.cena = null; G.viagem = null; G.masmorra = null; G.combate = null; CB.st = null; G.local = id; G.grupo.forEach(i => { H.porId(i).local = id; }); UI.aba = 'local'; UI.render(); }
};
"""

LISTA = [
    # (contexto, opções, segundos)
    ("menu", {"pal": "bruma"}, 30), ("epilogo", {"pal": "bruma"}, 30),
    ("explorar", {"pal": "bruma", "reg": "brumafunda"}, 30), ("explorar", {"pal": "ferro", "reg": "durnhal"}, 30), ("explorar", {"pal": "ferro", "reg": "vale_putrido"}, 30),
    ("explorar", {"pal": "memoria", "reg": "sahrim"}, 30), ("explorar", {"pal": "memoria", "reg": "cinzal"}, 30), ("explorar", {"pal": "vida", "reg": "aelvarin"}, 30),
    ("explorar", {"pal": "jade", "reg": "ermo_branco"}, 30), ("explorar", {"pal": "veu", "reg": "mares_cinzentas"}, 30), ("explorar", {"pal": "limiar", "reg": "limiar"}, 30),
    ("explorar", {"pal": "vida", "var": {"noite": 1}}, 30), ("explorar", {"pal": "memoria", "var": {"sagrado": 1}}, 30), ("explorar", {"pal": "ferro", "var": {"alto": 1}}, 30),
    ("cidade", {"pal": "memoria", "var": {"festa": 1}}, 30), ("cidade", {"pal": "vida", "var": {"festa": 1}}, 30), ("cidade", {"pal": "veu", "var": {"festa": 1}}, 30),
    ("cidade", {"pal": "jade", "var": {"festa": 1}}, 30), ("cidade", {"pal": "ferro", "var": {"festa": 1, "grande": 1}}, 30), ("cidade", {"pal": "bruma", "var": {"festa": 1}}, 30),
    ("cidade", {"pal": "ferro", "reg": "vale_putrido"}, 30),
    ("taverna", {"pal": "memoria"}, 30), ("taverna", {"pal": "bruma"}, 30), ("conversa", {"pal": "vida"}, 30), ("conversa", {"pal": "bruma", "var": {"interior": 1}}, 30),
    ("corte", {"pal": "ferro"}, 30), ("luto", {"pal": "memoria"}, 30), ("luto", {"pal": "jade"}, 30), ("descanso", {"pal": "bruma", "var": {"fogueira": 1}}, 30), ("descanso", {"pal": "vida"}, 30),
    ("viagem", {"pal": "bruma"}, 45), ("viagem", {"pal": "vida"}, 45), ("viagem", {"pal": "jade"}, 45), ("viagem", {"pal": "veu"}, 45), ("viagem", {"pal": "memoria"}, 45), ("viagem", {"pal": "ferro"}, 45),
    ("masmorra", {"pal": "bruma"}, 30), ("masmorra", {"pal": "memoria", "var": {"ruina": 1}}, 30), ("abismo", {"pal": "limiar"}, 30), ("ceu", {"pal": "jade"}, 30),
    ("combate", {"pal": "ferro"}, 30), ("combate", {"pal": "memoria"}, 30), ("combate", {"pal": "vida"}, 30), ("combate", {"pal": "jade"}, 30), ("combate", {"pal": "veu"}, 30), ("combate", {"pal": "bruma"}, 30),
    ("combate", {"pal": "memoria", "var": {"perdendo": 1}, "intens": 0.9}, 30),
    ("combate_duro", {"pal": "memoria", "intens": 0.5}, 40), ("combate_duro", {"pal": "limiar", "var": {"aspecto": 1}, "intens": 0.8}, 40),
    ("pilares", {"pal": "ferro", "intens": 0.6}, 40), ("pilares", {"pal": "vida", "intens": 0.6}, 40), ("pilares", {"pal": "memoria", "intens": 0.9}, 40), ("pilares", {"pal": "veu", "intens": 0.6}, 40),
    ("vitoria", {"pal": "ferro"}, 10), ("vitoria", {"pal": "memoria"}, 10), ("derrota", {"pal": "bruma"}, 12),
    ("serafim", {"pal": "limiar", "intens": 0.2}, 40), ("serafim", {"pal": "limiar", "intens": 0.95}, 40),
]
if RAPIDO:
    LISTA = [x for i, x in enumerate(LISTA) if i % 4 == 0 or x[0] in ("serafim", "vitoria", "combate_duro")]
LONGOS = [("explorar", {"pal": "vida"}), ("viagem", {"pal": "jade"}), ("combate_duro", {"pal": "memoria", "intens": 0.7}), ("cidade", {"pal": "memoria", "var": {"festa": 1}}), ("serafim", {"pal": "limiar", "intens": 0.9})]
if RAPIDO:
    LONGOS = LONGOS[:2]

falhas = []
def falha(msg):
    falhas.append(msg); print("FALHA:", msg)

srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORTA), "--bind", "127.0.0.1"], cwd=str(raiz), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
erros = []
try:
    with sync_playwright() as p:
        nav = p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        pg = nav.new_page(viewport={"width": 1440, "height": 900})
        pg.on("console", lambda m: erros.append(f"{m.type}: {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: erros.append(f"pageerror: {e}"))
        # o Menestrel (player do YouTube, js/menestrel.js) abre sozinho por http e cala a trilha local
        # (TRILHA.ceder): aqui se mede a trilha local, então ele começa recolhido
        pg.add_init_script("try { localStorage.setItem('vaelmor_menestrel', 'recolhido'); } catch (e) {}")
        pg.goto(f"http://127.0.0.1:{PORTA}/index.html")
        pg.wait_for_timeout(1200)
        pg.add_script_tag(content=HARNESS)

        # ---------- 1. cada contexto, offline ----------
        print(f"{'contexto':44} {'pico':>6} {'RMS':>6} {'silêncio':>8} {'nós máx':>7} {'vel.':>6}")
        tabela = []
        for nome, opc, seg in LISTA:
            r = pg.evaluate("([n, o, s, w]) => __olharTrilha.render(n, o, s, 44100, 0.25, w, 0)", [nome, opc, seg, 0 if SEM_WAV else min(seg, 16)])
            rot = nome + "/" + opc.get("pal", "") + ("/" + opc["reg"] if "reg" in opc else "") + (" " + ",".join(k for k, v in opc.get("var", {}).items() if v) if opc.get("var") else "") + (f" i={opc['intens']}" if "intens" in opc else "")
            print(f"{rot:44} {r['pico']:6.1f} {r['rmsMusica']:6.1f} {r['silMax']:7.2f}s {r['vivosMax']:7d} {r['velocidade']:5.1f}x")
            tabela.append((rot, r))
            if r["wav"]:
                arq = saida / "sintetizador" / (rot.replace("/", "_").replace(" ", "_").replace(",", "+").replace("=", "") + ".wav")
                arq.write_bytes(base64.b64decode(r["wav"]))
            if r["nan"]: falha(f"{rot}: {r['nan']} amostras NaN")
            if r["pico"] >= -0.3: falha(f"{rot}: pico {r['pico']} dBFS (perto de 0)")
            if r["rmsMusica"] < -52: falha(f"{rot}: quase mudo (RMS {r['rmsMusica']} dBFS)")
            if r["rmsMusica"] > -9: falha(f"{rot}: alto demais (RMS {r['rmsMusica']} dBFS)")
            if r["silMax"] > 3.0 and nome not in ("vitoria", "derrota"): falha(f"{rot}: silêncio total de {r['silMax']} s")
            if r["erros"]: falha(f"{rot}: erros {r['erros'][:2]}")
        picos = [r["pico"] for _, r in tabela]; rmss = [r["rmsMusica"] for _, r in tabela]
        print(f"\nResumo offline (volume 100): pico máx {max(picos)} dBFS · RMS de {min(rmss)} a {max(rmss)} dBFS · {len(tabela)} contextos · WAVs em {saida}")
        vel = [r["velocidade"] for _, r in tabela]
        print(f"Velocidade de render (tempo de música por tempo de máquina): mediana {sorted(vel)[len(vel)//2]}x, pior {min(vel)}x")

        # ---------- 2. cinco minutos simulados: nós vivos e limpeza ----------
        print("\nCinco minutos simulados (22 050 Hz, relógio a cada 1 s, parada aos 285 s):")
        for nome, opc in LONGOS:
            r = pg.evaluate("([n, o]) => __olharTrilha.render(n, o, 300, 22050, 1, 0, 285)", [nome, opc])
            rot = nome + "/" + opc.get("pal", "")
            print(f"  {rot:26} nós vivos: médio 1ª metade {r['vivosMed1']}, 2ª metade {r['vivosMed2']}, máximo {r['vivosMax']}, depois de parar {r['vivosFim']} · motores {r['motores']} · JS {r['msJs']} ms em 300 s · render {r['velocidade']}x · RMS por 5 s de {min(r['blocos'] or [0])} a {max(r['blocos'] or [0])} dB")
            if r["vivosMed2"] > r["vivosMed1"] * 1.6 + 40: falha(f"{rot}: nós crescendo ({r['vivosMed1']} -> {r['vivosMed2']})")
            if r["vivosFim"] != 0 or r["motores"] != 0: falha(f"{rot}: sobrou {r['vivosFim']} nós / {r['motores']} motores depois de parar")
            if r["nan"]: falha(f"{rot}: NaN")
            if r["erros"]: falha(f"{rot}: erros {r['erros'][:2]}")

        # ---------- 3. ao vivo: o diretor no jogo ----------
        print("\nAo vivo (AudioContext de verdade; só a música gerada, o acervo é testado depois):")
        pg.evaluate("() => { TRILHA.acervo.desligado = true; __olharTrilha.novoJogo(); }")
        pg.mouse.click(5, 5)  # o primeiro gesto
        pg.wait_for_timeout(300)
        ok_ctx = pg.evaluate("() => !!TRILHA.ctx && TRILHA.ctx.state")
        print("  estado do áudio depois do gesto:", ok_ctx)
        cedido = pg.evaluate("() => !!TRILHA.cedido")
        print("  trilha cedida ao Menestrel:", cedido)
        if cedido: falha("a trilha local está cedida (o Menestrel devia começar recolhido neste teste)")
        if ok_ctx != "running": falha("o áudio não ligou com o primeiro gesto")
        fraco = pg.evaluate("() => Object.keys(BEST).find(id => !BEST[id].chefe && U.ndNum(BEST[id].nd) <= 1 && BEST[id].tipo === 'fera')")
        passos = [
            ("vila (Vau das Lápides)", "() => __olharTrilha.ir('vau_lapides')", 5500, ("cidade",)),
            ("conversa", "() => { const p = DIALOGO.pessoas(G.local)[0]; if (p) DIALOGO.falarCom(p.id); UI.render(); }", 5000, ("conversa", "taverna", "corte")),
            ("fim da conversa, marco", "() => __olharTrilha.ir('encruzilhada')", 5000, ("explorar",)),
            ("luta comum", f"() => BATALHA.iniciar({{ inim: [['{fraco}', 3]], titulo: 'Teste' }})", 6000, ("combate",)),
            ("heróis quase caídos", "() => { H.grupo().forEach(h => { h.pv = 1; }); UI.render(); }", 4000, ("combate_perdendo",)),
            ("vitória (vinheta)", "() => { G.combate.fim = 'vitoria'; UI.render(); }", 2500, ("vitoria",)),
            ("depois da vinheta", "() => {}", 9500, ("explorar",)),
            ("o Serafim", "() => { G.combate = { titulo: 'O Serafim', rodada: 4, fim: null, herois: G.grupo.slice(), npc: [], inim: [{ id: 'serafim', pv: 300, pvMax: 900, chefe: true, tipo: 'celestial', nd: 16 }] }; TRILHA.diretor.avaliar(); }", 7000, ("serafim",)),
            ("fim do Serafim", "() => { G.combate = null; CB.st = null; UI.render(); }", 5000, ("explorar",)),
            ("viagem", "() => { G.viagem = { passos: [], i: 0, destino: 'ultimo_fogo', origem: G.local, inicio: G.dia, diario: [{ tipo: 'trecho', reg: 'ermo_branco', dias: 2 }] }; UI.render(); }", 5500, ("viagem",)),
            ("troca de região na viagem", "() => { G.viagem.diario.push({ tipo: 'trecho', reg: 'sahrim', dias: 2 }); UI.render(); }", 6000, ("viagem",)),
            ("masmorra", "() => { __olharTrilha.ir('cemiterio_velho'); if (LOCAIS.cemiterio_velho.mas) MAS.entrar(); UI.render(); }", 5000, ("masmorra",)),
            ("acampamento", "() => { __olharTrilha.ir('encruzilhada'); TRILHA.diretor.descansar(60, true); }", 5000, ("descanso",)),
            ("título", "() => ACOES.sair_titulo()", 5000, ("menu",)),
        ]
        vivos_max = 0
        for rot, js, ms, esperado in passos:
            pg.evaluate(js)
            pg.wait_for_timeout(max(0, ms - 1500))
            som = pg.evaluate("() => __olharTrilha.ouvir(1500)")
            e = pg.evaluate("() => __olharTrilha.estado()")
            vivos_max = max(vivos_max, e["vivos"])
            print(f"  {rot:28} -> {str(e['ctx']):18} motor {str(e['tema']):14} RMS {som['rms']:6.1f} pico {som['pico']:6.1f} · nós {e['vivos']:4d} · motores {e['motores']}")
            if e["ctx"] not in esperado: falha(f"ao vivo, {rot}: esperava {esperado}, veio {e['ctx']}")
            if som["pico"] >= 0: falha(f"ao vivo, {rot}: pico {som['pico']} dBFS")
            if som["rms"] < -75: falha(f"ao vivo, {rot}: mudo (RMS {som['rms']})")
            if e["motores"] > 3: falha(f"ao vivo, {rot}: {e['motores']} motores ao mesmo tempo")
        est = pg.evaluate("() => TRILHA.estat()")
        print(f"  relógio: {est['passos']} passos, {est['msMedio']} ms por passo (máx {est['msMax']} ms), {est['cpuRelogio']}% do tempo da página · nós vivos no pior momento {vivos_max} · erros {est['erros']}")
        if est["erros"]: falha("erros na trilha ao vivo: " + json.dumps(pg.evaluate("() => TRILHA.erros")[:3], ensure_ascii=False))
        if est["msMax"] > 40: falha(f"um passo do relógio levou {est['msMax']} ms")

        # controles: mudo, aba escondida, menu, botão do topo
        pg.evaluate("() => { __olharTrilha.novoJogo(); }")
        pg.wait_for_timeout(2500)
        pg.evaluate("() => TRILHA.alternarMudo()")
        pg.wait_for_timeout(1800)
        mudo = pg.evaluate("() => __olharTrilha.ouvir(800)")
        pg.evaluate("() => TRILHA.alternarMudo()")
        print(f"  mudo: RMS {mudo['rms']} dBFS")
        if mudo["rms"] > -80: falha(f"o mudo não calou (RMS {mudo['rms']})")
        pg.evaluate("() => TRILHA._esconder()")
        pg.wait_for_timeout(1200)
        oculto = pg.evaluate("() => TRILHA.ctx.state")
        pg.evaluate("() => TRILHA._mostrar()")
        pg.wait_for_timeout(800)
        volta = pg.evaluate("() => TRILHA.ctx.state")
        print(f"  aba escondida: {oculto}; de volta: {volta}")
        if oculto != "suspended" or volta != "running": falha("a aba escondida não suspendeu/retomou o áudio")
        tem_btn = pg.evaluate("() => !!document.querySelector('.topo .trilha-btn')")
        pg.evaluate("() => ACOES.menu()")
        pg.wait_for_timeout(300)
        tem_vol = pg.evaluate("() => !!document.querySelector('.modal input[data-trilha=\"volume\"]')")
        pg.screenshot(path=str(saida / "menu_volume.png"))
        pg.evaluate("() => { const r = document.querySelector('.modal input[data-trilha=\"volume\"]'); r.value = '30'; r.dispatchEvent(new Event('input', { bubbles: true })); }")
        vol = pg.evaluate("() => [TRILHA.volume, localStorage.getItem('vaelmor_volume')]")
        pg.evaluate("() => { TRILHA.definirVolume(55); UI.modais = []; UI.render(); }")
        print(f"  botão ♪ no topo: {tem_btn} · volume no menu ☰: {tem_vol} · arrastar para 30 -> {vol}")
        if not (tem_btn and tem_vol and vol[0] == 30 and vol[1] == "30"): falha("controles de som/volume")
        pg.evaluate("() => ACOES.sair_titulo()")
        pg.wait_for_timeout(400)
        flut = pg.evaluate("() => { const e = document.getElementById('trilha_flut'); return !!e && e.classList.contains('on'); }")
        pg.screenshot(path=str(saida / "titulo_som.png"))
        print(f"  ♪ com volume no canto da tela de título: {flut}")
        if not flut: falha("controle de som na tela de título")

        # ---------- 4. acervo: gravação real por http, e arquivo quebrado ----------
        print("\nAcervo (gravações):")
        tem_acervo = pg.evaluate("() => typeof MUSICA_ACERVO !== 'undefined' && Array.isArray(MUSICA_ACERVO) ? MUSICA_ACERVO.length : 0")
        print(f"  js/musica_acervo.js: {tem_acervo} faixas")
        if tem_acervo:
            # 4a. uma faixa real do acervo, no contexto explorar
            pg.evaluate("""() => { TRILHA.acervo.desligado = false; __olharTrilha.novoJogo(); __olharTrilha.ir('encruzilhada'); TRILHA.diretor.atual = null; TRILHA.diretor.avaliar(true); }""")
            pg.wait_for_timeout(5000)
            ac = pg.evaluate("() => { const f = TRILHA.acervo.faixa; return { tocando: TRILHA.acervo.tocando(), estado: f ? f.estado : null, id: f ? f.it.id : null, t: f ? +f.el.currentTime.toFixed(1) : 0, motor: !!TRILHA.atual, http: !!(f && f.el._g), cred: (document.getElementById('trilha_cred') || {}).textContent || '' }; }")
            som = pg.evaluate("() => __olharTrilha.ouvir(1500)")
            print(f"  faixa real: {ac['id']} ({ac['estado']}, em {ac['t']} s) pelo mestre: {ac['http']} · música gerada parada: {not ac['motor']} · RMS {som['rms']} pico {som['pico']} · crédito: {ac['cred']}")
            if not (ac["tocando"] and ac["estado"] == "tocando" and ac["http"] and not ac["motor"] and som["rms"] > -60 and som["pico"] < 0 and ac["cred"]): falha("a faixa real do acervo não tocou pelo mestre com crédito")
            # 4b. um trecho curto (12 s, gerado aqui): no fim, volta a música gerada
            pg.evaluate("""() => { TRILHA._acervoOrig = MUSICA_ACERVO.splice(0, MUSICA_ACERVO.length);
                MUSICA_ACERVO.push({ id: 'teste', arquivo: 'tmp_olhar/trilha/teste/acervo_teste.wav', obra: 'Acorde de teste', compositor: 'Ninguém', interprete: 'Sintetizador do teste', licenca: 'CC0', fonte: 'gerado', contextos: ['explorar'], energia: 0.3, ganho: 0, inicio: 0, fim: 12, duracao: 12 });
                TRILHA.acervo.soltar(0.5); TRILHA._ponte = TRILHA.acervo.PONTE.chance; TRILHA.acervo.PONTE.chance = 1; TRILHA.diretor.atual = null; TRILHA.diretor.avaliar(true); }""")
            pg.wait_for_timeout(13000)
            depois = pg.evaluate("() => { const r = { tocando: TRILHA.acervo.tocando(), motor: TRILHA.atual ? TRILHA.atual.tema : null, ponte: TRILHA.acervo.trocaEm > 0 }; TRILHA.acervo.PONTE.chance = TRILHA._ponte; return r; }")
            print(f"  fim do trecho (ponte forçada): gravação {depois['tocando']}, ponte gerada: {depois['motor']}, próxima gravação agendada: {depois['ponte']}")
            if depois["tocando"] or depois["motor"] != "explorar" or not depois["ponte"]: falha("no fim da gravação a ponte gerada não entrou")
            # 4c. arquivo quebrado: cai na música gerada, sem erro no console
            pg.evaluate("""() => { MUSICA_ACERVO.splice(0, MUSICA_ACERVO.length); MUSICA_ACERVO.push({ id: 'quebrado', arquivo: 'data:audio/wav;base64,AAAA', obra: 'x', compositor: 'x', licenca: 'CC0', contextos: ['viagem'], energia: 0.5, ganho: 0 });
                G.viagem = { passos: [], i: 0, destino: null, origem: G.local, inicio: G.dia, diario: [{ tipo: 'trecho', reg: 'aelvarin', dias: 1 }] }; UI.render(); TRILHA.diretor.avaliar(true); }""")
            pg.wait_for_timeout(3500)
            qb = pg.evaluate("() => ({ tocando: TRILHA.acervo.tocando(), motor: TRILHA.atual ? TRILHA.atual.tema : null, ruins: [...TRILHA.acervo.ruins] })")
            print(f"  arquivo quebrado: gravação {qb['tocando']}, caiu para {qb['motor']}, marcado ruim: {qb['ruins']}")
            if qb["tocando"] or qb["motor"] != "viagem" or "quebrado" not in qb["ruins"]: falha("o arquivo quebrado não caiu na música gerada")
            pg.evaluate("() => { MUSICA_ACERVO.splice(0, MUSICA_ACERVO.length, ...TRILHA._acervoOrig); G.viagem = null; UI.render(); }")
        pg.close()

        # file://: a gravação toca direto no elemento, com o volume dele
        pg2 = nav.new_page()
        pg2.on("console", lambda m: erros.append(f"(file) {m.type}: {m.text}") if m.type == "error" else None)
        pg2.on("pageerror", lambda e: erros.append(f"(file) pageerror: {e}"))
        pg2.goto((raiz / "index.html").as_uri())
        pg2.wait_for_timeout(1200)
        pg2.add_script_tag(content=HARNESS)
        pg2.evaluate("""() => { if (typeof MUSICA_ACERVO !== 'undefined') MUSICA_ACERVO.splice(0, MUSICA_ACERVO.length, { id: 'teste', arquivo: 'tmp_olhar/trilha/teste/acervo_teste.wav', obra: 'Acorde de teste', compositor: 'Ninguém', licenca: 'CC0', contextos: ['explorar'], energia: 0.3, ganho: 0 });
            __olharTrilha.novoJogo(); __olharTrilha.ir('encruzilhada'); TRILHA.destravar(); TRILHA.diretor.atual = null; TRILHA.diretor.avaliar(true); }""")
        pg2.wait_for_timeout(2500)
        fa = pg2.evaluate("() => { const f = TRILHA.acervo.faixa; return f ? { tocando: !f.el.paused, direto: !f.el._g, volume: +f.el.volume.toFixed(3) } : null; }")
        print(f"  file://: {fa}")
        if not fa or not fa["tocando"] or not fa["direto"] or not (0 < fa["volume"] <= 1): falha("por file:// a gravação devia tocar direto no elemento")
        pg2.close()
        nav.close()
finally:
    srv.terminate()
print("\n" + ("\n".join(erros) if erros else "sem erros no console"))
if erros: falhas.append("erros no console")
print(f"\n{len(falhas)} FALHA(S)." if falhas else "\nOK — nenhuma falha.")
sys.exit(1 if falhas else 0)
