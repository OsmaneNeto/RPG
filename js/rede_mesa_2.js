/* Crônicas de Vaelmor — a cara da mesa online (REDE_MESA_UI): o painel "Mesa online" (abrir, entrar, assentos,
   aprovar quem chega, modo da mesa, testar conexão), a barra de cima com o sinal de cada um, a tela de espera do
   espelho, os votos marcados nos botões e o menu ☰ do espelho. A lógica mora em js/rede_mesa.js. */
'use strict';

const REDE_MESA_UI = (function () {
  const M = () => REDE_MESA, S = () => REDE_MESA.S;
  const esc = s => U.esc(s == null ? '' : s);
  const aviso = (t, k) => (typeof REDE_MESA !== 'undefined' && REDE_MESA.toastLocal ? REDE_MESA.toastLocal(t, k) : UI.toast(t, k));
  const st = { teste: null, testando: false, erro: '', convite: null, aberto: false, ultBarra: '' };
  const CH_NOME = 'vaelmor.mesa.nome', CH_TURN = 'vaelmor.mesa.turn';
  const ler = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  const gravar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* nada */ } };
  const lerJSON = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const val = id => { const el = document.getElementById(id); return el ? String(el.value || '') : ''; };
  const turn = () => { const t = lerJSON(CH_TURN); return t && t.url ? t : null; };

  /* ---------- CSS no padrão da casa ---------- */
  function css() {
    if (typeof document === 'undefined' || !document.head || document.getElementById('rede_css')) return;
    const s = document.createElement('style'); s.id = 'rede_css';
    s.textContent = `
.rede-barra{position:fixed;top:max(6px,env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:25;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center;pointer-events:none;max-width:calc(100vw - 24px)}
.rede-barra>*{pointer-events:auto}
.rede-chip{display:inline-flex;align-items:center;gap:.5em;background:rgba(27,23,21,.94);border:1px solid var(--linha);color:var(--osso2);font-family:var(--f-sc);font-size:.78rem;letter-spacing:.03em;padding:.28em .75em;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.5);cursor:pointer}
.rede-chip:hover{border-color:var(--osso3);color:var(--osso)}
.rede-chip b{color:var(--latao);font-weight:700}
.rede-chip.alerta{border-color:var(--sangue-borda);color:var(--osso);animation:rede-pulsa 1.6s ease-in-out infinite}
.rede-chip.caiu{border-color:var(--mau);color:var(--mau)}
@keyframes rede-pulsa{50%{box-shadow:0 0 0 4px rgba(168,67,42,.35)}}
.rede-sinal{display:inline-flex;align-items:flex-end;gap:2px;height:12px}
.rede-sinal i{width:3px;background:var(--linha);border-radius:1px}
.rede-sinal i:nth-child(1){height:4px}.rede-sinal i:nth-child(2){height:8px}.rede-sinal i:nth-child(3){height:12px}
.rede-sinal.bom i{background:var(--bom)}
.rede-sinal.instavel i:nth-child(-n+2){background:var(--latao)}
.rede-sinal.ruim i:nth-child(1){background:var(--mau)}
.rede-sinal.fora i{background:var(--linha)}
.rede-pedido{display:flex;gap:.5em;align-items:center;background:var(--painel);border:1px solid var(--sangue-borda);border-radius:4px;padding:.45em .7em;font-size:.9rem;box-shadow:0 8px 24px rgba(0,0,0,.6)}
.rede-pedido button{padding:.25em .7em;font-size:.85rem}
.rede-painel h3{font-family:var(--f-sc);letter-spacing:.05em;font-size:.95rem;color:var(--latao);margin:1.1em 0 .4em}
.rede-codigo{font-family:var(--f-titulo);font-size:1.55rem;letter-spacing:.02em;color:var(--osso);background:rgba(0,0,0,.25);border:1px dashed var(--linha);padding:.3em .6em;border-radius:3px;word-break:break-word;user-select:all}
.rede-lista{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.rede-lista li{display:flex;gap:.6em;align-items:center;justify-content:space-between;flex-wrap:wrap;border:1px solid var(--linha);padding:.45em .7em;background:rgba(0,0,0,.18)}
.rede-lista .quem{display:flex;gap:.55em;align-items:center}
.rede-lista .mini{color:var(--osso3)}
.rede-form{display:grid;gap:.6em;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));align-items:end}
.rede-form label{display:grid;gap:.25em;font-size:.88rem;color:var(--osso2)}
.rede-modos{display:grid;gap:.4em}
.rede-modos label{display:flex;flex-wrap:wrap;gap:.2em .5em;align-items:baseline;cursor:pointer}
.rede-modos input{width:auto;flex:none;margin:0;padding:0;accent-color:var(--latao,#c9a25f)}
.rede-modos .rede-dica{flex-basis:100%;margin:0 0 0 1.6em}
.rede-teste li{margin:.2em 0}
.rede-aviso{color:var(--mau)}
.rede-ok{color:var(--bom)}
.rede-votos{display:inline-block;margin-left:.5em;font-family:var(--f-sc);font-size:.72rem;letter-spacing:.03em;color:var(--fundo);background:var(--latao);border-radius:999px;padding:.05em .55em;vertical-align:middle}
.rede-votos.meu{background:var(--osso)}
.rede-votacao{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:24;background:rgba(27,23,21,.96);border:1px solid var(--latao);border-radius:4px;padding:.5em .8em;box-shadow:0 10px 30px rgba(0,0,0,.6);max-width:min(560px,calc(100vw - 24px));font-size:.88rem}
.rede-votacao b{color:var(--latao);font-family:var(--f-sc);letter-spacing:.04em}
.rede-votacao ul{list-style:none;margin:.3em 0 0;padding:0;display:grid;gap:.25em}
.rede-votacao li{display:flex;gap:.6em;align-items:center;justify-content:space-between}
.rede-votacao button{padding:.15em .6em;font-size:.8rem}
.rede-espera{max-width:760px;margin:9vh auto 4rem;text-align:center}
.rede-espera h1{font-family:var(--f-titulo);font-weight:400;font-size:clamp(2.2rem,6vw,3.6rem);margin:.1em 0}
.rede-espera .sobretitulo{font-family:var(--f-sc);letter-spacing:.12em;color:var(--latao);text-transform:uppercase;font-size:.8rem}
.rede-espera .rede-lista{text-align:left;margin:1em 0}
.rede-espera .botoes{justify-content:center}
.rede-aviso-mesa{margin:0 0 .8em;padding:.45em .7em;border:1px solid var(--latao);background:rgba(201,162,95,.08);font-size:.88rem}
.rede-forcar{margin:.3em 0;color:var(--latao)}
.rede-dica{color:var(--osso3);font-size:.82rem}
.rede-avancado summary{cursor:pointer;color:var(--osso2);font-family:var(--f-sc);letter-spacing:.04em}
.rede-tit{font-size:.75rem}
@media (max-width:640px){.rede-codigo{font-size:1.2rem}.rede-barra{top:auto;bottom:calc(64px + env(safe-area-inset-bottom,0px))}}`;
    document.head.appendChild(s);
  }

  /* ---------- sinal (barras, ms e a dica com o detalhe) ---------- */
  function sinal(estado, m, stats, visto) {
    const e = ['bom', 'instavel', 'ruim', 'fora'].includes(estado) ? estado : 'bom';
    const partes = [];
    if (m && m.rtt != null) partes.push(`ida e volta ${m.rtt} ms`);
    if (m && m.jitter) partes.push(`variação ${m.jitter} ms`);
    if (m && m.amostras) partes.push(`${Math.round((m.perda || 0) * 100)}% dos pings perdidos`);
    if (stats) { partes.push(stats.via === 'turn' ? 'por retransmissão (TURN)' : 'ligação direta'); partes.push(`candidatos ${stats.local}/${stats.remoto}${stats.protocolo ? ' ' + stats.protocolo : ''}`); if (stats.rtt != null) partes.push(`ICE ${stats.rtt} ms`); if (stats.banda) partes.push(`banda ${(stats.banda / 1e6).toFixed(1)} Mb/s`); partes.push(`${kb(stats.enviados)} enviados, ${kb(stats.recebidos)} recebidos`); }
    if (visto) partes.push(`visto há ${Math.max(0, Math.round((Date.now() - visto) / 1000))} s`);
    return `<span class="rede-sinal ${e}" title="${esc(partes.join(' · ') || 'sem medida ainda')}"><i></i><i></i><i></i></span>`;
  }
  const kb = n => (n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.round((n || 0) / 1024) + ' KB');
  const ms = m => (m && m.rtt != null ? `${m.rtt} ms` : '');

  /* ---------- a barra de cima ---------- */
  function barra() {
    if (typeof document === 'undefined' || !document.body || !document.createElement) return;
    const s = S();
    let el = document.getElementById('rede_barra');
    if (!s.papel) { if (el) el.remove(); st.ultBarra = ''; return; }
    css();
    if (!el) { el = document.createElement('div'); el.id = 'rede_barra'; el.className = 'rede-barra'; document.body.appendChild(el); }
    let html = '';
    if (s.papel === 'anfitriao') {
      const n = [...s.assentos.values()].filter(a => a.anfitriao || a.conectado).length;
      const pend = [...s.pendentes.values()];
      const piores = [...s.assentos.values()].filter(a => !a.anfitriao && a.conectado).map(a => a.sinal);
      const pior = piores.includes('ruim') ? 'ruim' : piores.includes('instavel') ? 'instavel' : 'bom';
      html += `<button class="rede-chip${pend.length ? ' alerta' : ''}" data-a="rede_painel" title="Mesa online: abrir o painel">Mesa online · <b>${n}</b> à mesa ${piores.length ? sinal(pior) : ''}${pend.length ? ` · ${pend.length} pedido${pend.length > 1 ? 's' : ''}` : ''}</button>`;
      for (const p of pend.slice(0, 3)) html += `<span class="rede-pedido"><b>${esc(p.nome)}</b> quer entrar <button data-a="rede_aprovar" data-v="${esc(p.par)}">Aceitar</button><button class="sec" data-a="rede_recusar" data-v="${esc(p.par)}">Recusar</button></span>`;
      if (s.copiaOferta) html += `<span class="rede-pedido">${esc(s.copiaOferta.nome)} tem uma cópia mais nova <button data-a="rede_usar_copia">Usar</button><button class="sec" data-a="rede_ignorar_copia">Ficar com a minha</button></span>`;
    } else {
      const m = s.medidas;
      if (s.recusado) html += `<button class="rede-chip caiu" data-a="rede_painel">${esc(s.recusado)}</button>`;
      else if (!s.conectado) html += `<button class="rede-chip caiu" data-a="rede_painel" title="${esc(s.estado)}">${s.anfitriaoCaiu ? 'O anfitrião caiu · tentando voltar…' : esc(s.estado || 'Entrando…')}</button>`;
      else {
        const e = !m ? 'bom' : m.perda >= 0.3 || (m.rtt || 0) > 1000 ? 'ruim' : m.perda >= 0.1 || (m.rtt || 0) > 400 || m.jitter > 150 ? 'instavel' : 'bom';
        const semHeroi = typeof G !== 'undefined' && G && !M().meusHerois().length;
        html += `<button class="rede-chip" data-a="rede_painel" title="Sua ligação com o anfitrião">Mesa de <b>${esc(s.nomeAnfRemoto || 'anfitrião')}</b> ${sinal(e, m, s.stats, m && m.visto)} ${esc(ms(m))}${s.stats && s.stats.via === 'turn' ? ' · TURN' : ''}</button>`;
        if (semHeroi) html += '<button class="rede-chip alerta" data-a="rede_painel">Você ainda não tem herói: escolher ou criar</button>';
      }
    }
    if (html !== st.ultBarra) { el.innerHTML = html; st.ultBarra = html; }
  }

  /* ---------- votos nos botões e a barra da votação ---------- */
  function rotulo(el) { const b = el.querySelector && el.querySelector('b'); return String((b || el).textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70); }
  function votos() {
    if (typeof document === 'undefined' || !document.querySelectorAll) return;
    document.querySelectorAll('.rede-votos').forEach(e => e.remove());
    const caixa = document.getElementById('rede_votacao');
    const s = S();
    const lista = s.papel === 'anfitriao' ? [...s.votos.values()].map((x, i) => ({ a: x.a, v: x.v, modal: x.modal, nomes: [...x.por.keys()].map(id => (s.assentos.get(id) || {}).nome || '?'), meu: x.por.has('anf'), n: x.por.size, i })) : s.papel === 'espelho' && s.mesa ? (s.mesa.votos || []) : [];
    if (!lista.length) { if (caixa) caixa.remove(); return; }
    const total = s.papel === 'anfitriao' ? [...s.assentos.values()].filter(a => a.anfitriao || a.conectado).length : (s.mesa ? s.mesa.total : 1);
    const linhas = [];
    for (const x of lista) {
      const sel = `[data-a="${CSS.escape(x.a)}"][data-v="${CSS.escape(x.v)}"]`;
      const els = [...document.querySelectorAll('#app ' + sel)];
      let rot = '';
      for (const el of els) { rot = rot || rotulo(el); const b = document.createElement('span'); b.className = 'rede-votos' + (x.meu ? ' meu' : ''); b.textContent = `${x.nomes.join(', ')}`; b.title = 'Votos da mesa'; (el.querySelector('b') || el).appendChild(b); }
      linhas.push(`<li><span>«${esc(rot || x.a)}» · ${esc(x.nomes.join(', '))} <span class="mini">(${x.n} de ${total})</span></span>${s.papel === 'anfitriao' ? `<button data-a="rede_confirmar" data-v="${x.i}" title="Executar esta opção agora">Confirmar</button>` : ''}</li>`);
    }
    const modo = s.papel === 'anfitriao' ? s.modo : s.mesa && s.mesa.modo;
    const html = `<b>Votação da mesa</b> <span class="mini">${modo === 'anfitriao' ? 'o anfitrião decide' : `passa com a maioria (${Math.floor(total / 2) + 1} de ${total})`}${s.papel === 'espelho' ? '; clique em outra opção para trocar o voto' : ''}</span><ul>${linhas.join('')}</ul>`;
    let c = caixa;
    if (!c) { c = document.createElement('div'); c.id = 'rede_votacao'; c.className = 'rede-votacao'; document.body.appendChild(c); }
    if (c.innerHTML !== html) c.innerHTML = html;
  }

  /* ---------- painel "Mesa online" ---------- */
  function painel() {
    css();
    const s = S();
    const m = { t: 'Mesa online', k: 'largo rede-painel', html: () => htmlPainel() };
    if (s.papel === 'anfitriao') m._pilha = 'anfitriao';
    m._redePainel = true;
    UI.modais = UI.modais.filter(x => !x._redePainel);
    UI.modal(m);
  }
  const painelAberto = () => typeof UI !== 'undefined' && UI.modais.some(x => x._redePainel);
  function htmlPainel() {
    const s = S();
    if (s.papel === 'anfitriao') return htmlAnfitriao();
    if (s.papel === 'espelho') return htmlEspelho();
    return htmlFora();
  }
  function htmlFora() {
    const nome = ler(CH_NOME), t = turn() || {};
    const sala = lerJSON('vaelmor.mesa.anfitriao'), esp = lerJSON('vaelmor.mesa.espelho');
    const hashCod = (typeof location !== 'undefined' && /#mesa=([a-z0-9-]+)/i.exec(location.hash || '')) || null;
    const cod = (hashCod && hashCod[1]) || (esp && esp.codigo !== 'manual' ? esp.codigo : '') || '';
    return `<p>Cada jogador na sua casa, no seu computador ou celular. Um abre a mesa e roda o jogo; os outros entram com o código e jogam pela tela deles. Nada para instalar.</p>
      <div class="rede-form"><label>Seu nome (aparece para os outros)<input id="rede_nome" maxlength="30" value="${esc(nome)}" placeholder="Ex.: Ana"></label>
        <label>Conexão<select id="rede_tipo"><option value="webrtc">Pela internet (cada um na sua casa)</option><option value="local">Nesta máquina, em duas abas (para testar)</option></select></label></div>
      <h3>Abrir uma mesa</h3>
      <p class="rede-dica">${typeof G !== 'undefined' && G ? `A mesa abre com a crônica que está aberta: <b>${esc(G.nome)}</b>.` : 'Abra a mesa agora e comece (ou continue) a crônica depois; quem entrar espera você.'}</p>
      <div class="botoes"><button data-a="rede_abrir">Abrir a mesa</button>${sala && sala.codigo ? `<button class="sec" data-a="rede_reabrir" title="Os jogadores voltam com o mesmo código e o mesmo assento">Reabrir a mesa ${esc(sala.codigo)}</button>` : ''}</div>
      <h3>Entrar numa mesa</h3>
      <div class="rede-form"><label>Código da sala<input id="rede_codigo" maxlength="80" value="${esc(cod)}" placeholder="palavra-palavra-1234-palavra-palavra-5678-palavra" autocomplete="off" spellcheck="false"></label></div>
      <div class="botoes"><button data-a="rede_entrar">Entrar</button></div>
      <details class="rede-avancado"><summary>Avançado: convite colado, servidor TURN</summary>
        <p class="rede-dica">Sem o ntfy.sh (rede que bloqueia): o anfitrião gera um convite no painel da mesa, você cola aqui e devolve a resposta para ele pelo WhatsApp.</p>
        <label>Código de convite<textarea id="rede_convite" rows="3" placeholder="VMC…"></textarea></label>
        <div class="botoes"><button class="sec" data-a="rede_entrar_convite">Entrar com o convite</button></div>
        <p class="rede-dica">TURN (opcional): um servidor seu que retransmite quando a ligação direta não passa (NAT simétrico, rede de empresa). Fica guardado só neste navegador.</p>
        <div class="rede-form"><label>Endereço<input id="rede_turn_url" value="${esc(t.url || '')}" placeholder="turns:turn.exemplo.com:443?transport=tcp"></label><label>Usuário<input id="rede_turn_usuario" value="${esc(t.usuario || '')}" autocomplete="off"></label><label>Senha<input id="rede_turn_senha" type="password" value="${esc(t.senha || '')}" autocomplete="off"></label></div>
        <div class="botoes"><button class="sec" data-a="rede_turn_ok">Guardar o TURN</button></div>
      </details>
      ${htmlTeste()}${st.erro ? `<p class="rede-aviso">${esc(st.erro)}</p>` : ''}`;
  }
  function htmlTeste() {
    const r = st.teste;
    return `<h3>Antes de jogar</h3><div class="botoes"><button class="sec" data-a="rede_testar" ${st.testando ? 'disabled' : ''}>${st.testando ? 'Testando…' : 'Testar conexão'}</button></div>
      ${r ? `<ul class="rede-teste">${r.linhas.map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : '<p class="rede-dica">Testa se o ntfy.sh e o STUN respondem daqui e estima o tipo de roteador (NAT). Leva uns segundos.</p>'}`;
  }
  function htmlAnfitriao() {
    const s = S();
    const cod = s.sala ? s.sala.codigo : '';
    const link = typeof location !== 'undefined' ? `${location.origin}${location.pathname}#mesa=${cod}` : '';
    const assentos = [...s.assentos.values()];
    const herois = typeof G !== 'undefined' && G ? G.herois.filter(h => !h.morto) : (UI.novosHerois || []);
    const ops = h => `<option value="anf"${!s.donos[h.id] || s.donos[h.id] === 'anf' ? ' selected' : ''}>o anfitrião (${esc(s.nomeAnf)})</option>${assentos.filter(a => !a.anfitriao).map(a => `<option value="${esc(a.id)}"${s.donos[h.id] === a.id ? ' selected' : ''}>${esc(a.nome)}</option>`).join('')}`;
    const pend = [...s.pendentes.values()];
    return `<div class="rede-painel">
      ${s.tipo === 'webrtc' && s.sinal === 'ntfy' ? `<p>Código da sala. Mande para os amigos (WhatsApp, e-mail); cada entrada precisa da sua aprovação.</p><p class="rede-codigo">${esc(cod)}</p>
      <div class="botoes"><button data-a="rede_copiar" data-v="codigo">Copiar o código</button><button class="sec" data-a="rede_copiar" data-v="link">Copiar o link</button><button class="sec" data-a="rede_novo_codigo" title="Quem já está continua; os próximos precisam do código novo">Trocar o código</button></div>`
        : s.tipo === 'local' ? `<p>Mesa de teste nesta máquina. Abra o jogo em outra aba deste navegador, vá em Mesa online, escolha "Nesta máquina" e use o código:</p><p class="rede-codigo">${esc(cod)}</p>` : ''}
      ${pend.length ? `<h3>Querem entrar</h3><ul class="rede-lista">${pend.map(p => `<li><span class="quem"><b>${esc(p.nome)}</b></span><span class="botoes"><button data-a="rede_aprovar" data-v="${esc(p.par)}">Aceitar</button><button class="sec" data-a="rede_recusar" data-v="${esc(p.par)}">Recusar</button><button class="sec perigo" data-a="rede_bloquear" data-v="${esc(p.par)}">Bloquear</button></span></li>`).join('')}</ul>` : ''}
      <h3>À mesa</h3><ul class="rede-lista">${assentos.map(a => `<li><span class="quem">${a.anfitriao ? sinal('bom') : sinal(a.conectado ? a.sinal : 'fora', a.medidas, a.stats, a.visto)}<b>${esc(a.nome)}</b><span class="mini">${a.anfitriao ? 'anfitrião' : a.conectado ? `${esc(ms(a.medidas))}${a.stats ? ' · ' + (a.stats.via === 'turn' ? 'por TURN' : 'direta') : ''} · visto há ${Math.max(0, Math.round((Date.now() - (a.visto || Date.now())) / 1000))} s` : 'fora da mesa (o assento fica guardado)'}${herois.filter(h => (s.donos[h.id] || 'anf') === a.id).length ? ' · ' + esc(herois.filter(h => (s.donos[h.id] || 'anf') === a.id).map(h => h.nome).join(', ')) : ''}</span></span>
        ${a.anfitriao ? '' : `<span class="botoes"><button class="sec" data-a="rede_expulsar" data-v="${esc(a.id)}">Expulsar</button><button class="sec perigo" data-a="rede_expulsar_bloq" data-v="${esc(a.id)}">Bloquear</button></span>`}</li>`).join('')}</ul>
      ${herois.length ? `<h3>Quem joga com cada herói</h3><ul class="rede-lista">${herois.map(h => `<li><span class="quem"><b>${esc(h.nome)}</b><span class="mini">${esc(SRD.classes[h.classe] ? SRD.classes[h.classe].n : '')}</span></span><select data-a2="rede_dar" data-v="${esc(h.id)}" aria-label="Jogador de ${esc(h.nome)}">${ops(h)}</select></li>`).join('')}</ul><p class="rede-dica">Herói sem jogador é do anfitrião. No combate, só o dono age no turno do herói (o anfitrião pode agir por ele).</p>` : ''}
      <h3>Como a mesa decide cenas e viagens</h3><div class="rede-modos">${[['votacao', 'Votação', 'cada clique é um voto; passa com a maioria de quem está conectado, ou quando você confirma'], ['primeiro', 'Quem clicar primeiro', 'sem esperar ninguém'], ['anfitriao', 'Só o anfitrião', 'os outros sugerem com o voto, você decide']].map(([v, n, d]) => `<label><input type="radio" name="rede_modo" data-a2="rede_modo" data-v="${v}"${s.modo === v ? ' checked' : ''}> <b>${n}</b> <span class="rede-dica">${d}</span></label>`).join('')}</div>
      <p class="rede-dica">Escolhas pessoais (o teste de um herói, compras com a bolsa dele) são do dono, sem votação.</p>
      ${s.tipo === 'webrtc' ? `<details class="rede-avancado"${st.convite ? ' open' : ''}><summary>Convidar por código colado (sem o ntfy.sh)</summary>
        <p class="rede-dica">Gere um convite, mande pelo WhatsApp, e cole aqui a resposta que a pessoa devolver. Um convite por pessoa.</p>
        <div class="botoes"><button class="sec" data-a="rede_convite">Gerar um convite</button></div>
        ${st.convite ? `<label>Convite (copie e mande)<textarea rows="3" readonly id="rede_convite_txt">${esc(st.convite.codigo)}</textarea></label><label>Resposta (cole aqui)<textarea rows="3" id="rede_resposta_txt" placeholder="VMR…"></textarea></label><div class="botoes"><button data-a="rede_resposta_ok">Ligar</button></div>` : ''}</details>` : ''}
      ${htmlTeste()}
      ${s.avisos.length ? `<h3>Avisos</h3><ul class="rede-teste">${s.avisos.slice(-4).map(t => `<li class="rede-dica">${esc(t)}</li>`).join('')}</ul>` : ''}
      <div class="botoes"><button class="sec perigo" data-a="rede_sair">Fechar a mesa</button></div></div>`;
  }
  function htmlEspelho() {
    const s = S();
    const herois = typeof G !== 'undefined' && G ? G.herois.filter(h => !h.morto) : (s.mesa && s.mesa.novos) || [];
    const donos = (s.mesa && s.mesa.donos) || {};
    const nomeDe = id => { const a = s.mesa && s.mesa.assentos.find(x => x.id === id); return a ? a.nome : 'o anfitrião'; };
    const meus = herois.filter(h => donos[h.id] === s.eu), livres = herois.filter(h => !donos[h.id] || donos[h.id] === 'anf');
    return `<div class="rede-painel">
      <p>${s.conectado ? `Você está na mesa de <b>${esc(s.nomeAnfRemoto)}</b> como <b>${esc(s.nomeEu)}</b>.` : esc(s.estado)} ${s.conectado ? `${sinal('bom', s.medidas, s.stats, s.medidas && s.medidas.visto)} ${esc(ms(s.medidas))}${s.stats ? ' · ' + (s.stats.via === 'turn' ? 'por retransmissão (TURN)' : 'ligação direta') : ''}` : ''}</p>
      ${s.respostaManual ? `<label>Resposta para o anfitrião (copie e mande para ele)<textarea rows="3" readonly>${esc(s.respostaManual)}</textarea></label>` : ''}
      ${s.anfitriaoCaiu || (!s.conectado && s.tentativas > 3) ? `<h3>O anfitrião sumiu</h3><p class="rede-dica">Se ele não voltar, você pode assumir a mesa com a cópia que este navegador guardou. Você vira o anfitrião, com um código novo, e os outros entram de novo no mesmo assento.</p>
        <div class="botoes"><button data-a="rede_assumir_mesa">Assumir a mesa</button></div>
        <div class="rede-form"><label>Ou entre no código novo de quem assumiu<input id="rede_codigo" maxlength="80" placeholder="palavra-palavra-1234-…"></label></div><div class="botoes"><button class="sec" data-a="rede_entrar">Entrar no código novo</button></div>` : ''}
      <h3>Seus heróis</h3>${meus.length ? `<ul class="rede-lista">${meus.map(h => `<li><span class="quem"><b>${esc(h.nome)}</b></span><button class="sec" data-a="${typeof G !== 'undefined' && G ? 'rede_soltar' : 'rede_tirar'}" data-v="${esc(h.id)}">${typeof G !== 'undefined' && G ? 'Soltar' : 'Tirar do grupo'}</button></li>`).join('')}</ul>` : '<p class="rede-dica">Nenhum ainda.</p>'}
      ${livres.length ? `<h3>Heróis sem jogador</h3><ul class="rede-lista">${livres.map(h => `<li><span class="quem"><b>${esc(h.nome)}</b></span><button data-a="rede_pegar" data-v="${esc(h.id)}">Este é meu</button></li>`).join('')}</ul>` : ''}
      <div class="botoes"><button data-a="rede_criar">Criar meu herói</button><button class="sec" data-a="rede_aleatorio">Herói aleatório</button></div>
      <h3>À mesa</h3><ul class="rede-lista">${(s.mesa ? s.mesa.assentos : []).map(a => `<li><span class="quem">${sinal(a.sinal, a.rtt != null ? { rtt: a.rtt } : null)}<b>${esc(a.nome)}</b><span class="mini">${a.anfitriao ? 'anfitrião' : a.conectado ? esc(a.rtt != null ? a.rtt + ' ms' : '') : 'fora'}${a.herois.length ? ' · ' + esc(a.herois.map(id => (herois.find(h => h.id === id) || {}).nome || '').filter(Boolean).join(', ')) : ''}</span></span></li>`).join('')}</ul>
      ${htmlTeste()}
      <div class="botoes"><button class="sec perigo" data-a="rede_sair">Sair da mesa</button></div>
      <p class="rede-dica">${esc(nomeDe('anf'))} roda o jogo e guarda o save; este navegador guarda só uma cópia do que recebe.</p></div>`;
  }

  /* ---------- tela de espera do espelho ---------- */
  function htmlEspera() {
    css();
    const s = S(), m = s.mesa;
    const novos = (m && m.novos) || [];
    const nomeDe = id => { const a = m && m.assentos.find(x => x.id === id); return a ? a.nome : (m ? m.anfitriao : 'anfitrião'); };
    return `<main class="rede-espera"><p class="sobretitulo">Mesa online</p><h1>Crônicas de Vaelmor</h1>
      <p class="lead">${s.recusado ? esc(s.recusado) : s.conectado ? `Você está na mesa de <b>${esc(s.nomeAnfRemoto)}</b>. ${esc((m && m.fase) || 'Esperando o anfitrião começar a crônica.')}` : esc(s.estado || 'Procurando a mesa…')}</p>
      ${s.respostaManual ? `<p>Mande esta resposta para o anfitrião:</p><textarea rows="3" readonly style="width:100%">${esc(s.respostaManual)}</textarea>` : ''}
      ${novos.length ? `<h3>O grupo que se forma</h3><ul class="rede-lista">${novos.map(h => `<li><span class="quem"><b>${esc(h.nome)}</b><span class="mini">${esc(h.raca)} · ${esc(h.classe)} · ${esc(nomeDe(h.dono || 'anf'))}</span></span>${h.dono === s.eu ? `<button class="sec" data-a="rede_tirar" data-v="${esc(h.id)}">Tirar</button>` : ''}</li>`).join('')}</ul>` : ''}
      ${s.conectado ? '<div class="botoes"><button data-a="rede_criar">Criar meu herói</button><button class="sec" data-a="rede_aleatorio">Herói aleatório</button></div><p class="rede-dica">Cada um cria o próprio herói aqui; ele vai para o grupo do anfitrião.</p>' : ''}
      ${m ? `<h3>À mesa</h3><ul class="rede-lista">${m.assentos.map(a => `<li><span class="quem">${sinal(a.sinal, a.rtt != null ? { rtt: a.rtt } : null)}<b>${esc(a.nome)}</b><span class="mini">${a.anfitriao ? 'anfitrião' : a.conectado ? 'conectado' : 'fora'}</span></span></li>`).join('')}</ul>` : ''}
      <div class="botoes"><button class="sec" data-a="rede_painel">Mesa online</button><button class="sec perigo" data-a="rede_sair">Sair da mesa</button></div></main>`;
  }
  function menuEspelho() {
    UI.modal({ t: 'Menu', html: `<div class="menu-lista">
      <button data-a="rede_painel">Mesa online</button>
      <button data-a="rede_criar">Criar meu herói</button>
      <button data-a="exportar">Exportar uma cópia do save</button>
      <button data-a="ajuda">Como jogar</button>
      <button data-a="mundo_vaelmor">O mundo de Vaelmor</button>
      ${typeof DADOS3D !== 'undefined' ? `<button class="sec" data-a="dados_modo">Dados na tela: ${{ completo: 'todas as rolagens', herois: 'só as dos heróis', desligado: 'desligados' }[DADOS3D.modo] || DADOS3D.modo}</button>` : ''}
      <button class="sec" data-a="rede_sair">Sair da mesa</button></div>
      <p class="mini">Na mesa online, quem salva é o anfitrião. Este navegador guarda uma cópia do que recebe (veja os pontos de restauração na tela de título).</p>` });
  }

  /* ---------- depois de cada desenho ---------- */
  function posRender() {
    try { barra(); votos(); } catch (e) { /* nada */ }
  }
  function atualizar() {
    try { barra(); votos(); } catch (e) { /* nada */ }
    /* a tela de espera do espelho mostra o estado da ligação: redesenha quando ele muda */
    if (typeof UI !== 'undefined' && UI.tela === 'rede_espera' && !UI.modais.length && typeof setTimeout === 'function') {
      const sig = [S().estado, S().conectado, S().recusado].join('|');
      if (sig !== st._sigEspera && !st._t) { st._sigEspera = sig; st._t = setTimeout(() => { st._t = 0; try { UI.render(); } catch (e) { /* nada */ } }, 150); }
    }
    if (painelAberto() && typeof document !== 'undefined') {
      /* redesenha o painel sem perder o que se digita */
      const ativo = document.activeElement;
      if (ativo && ativo.closest && ativo.closest('.rede-painel, .modal') && /^(INPUT|TEXTAREA|SELECT)$/.test(ativo.tagName)) return;
      if (!st._t) st._t = setTimeout(() => { st._t = 0; try { UI.render(); } catch (e) { /* nada */ } }, 400);
    }
  }

  /* ---------- ações (todas rodam no próprio navegador; o que vai pela rede, vai pelo REDE_MESA) ---------- */
  const lembrarNome = () => { const n = val('rede_nome').trim(); if (n) gravar(CH_NOME, n.slice(0, 30)); return n || ler(CH_NOME) || ''; };
  async function tentar(fn) { st.erro = ''; try { await fn(); } catch (e) { st.erro = String(e && e.message || e); aviso(st.erro, 'mau'); } UI.render(); }
  const acoes = {
    rede_painel() { painel(); },
    rede_abrir() { const nome = lembrarNome(); const tipo = val('rede_tipo') || 'webrtc'; return tentar(async () => { await M().abrirMesa({ tipo, sinal: 'ntfy', nome: nome || 'Anfitrião', turn: turn() }); UI.modais = UI.modais.filter(x => !x._redePainel); painel(); }); },
    rede_reabrir() { const nome = lembrarNome(); const sala = lerJSON('vaelmor.mesa.anfitriao') || {}; return tentar(async () => { await M().abrirMesa({ tipo: sala.tipo || 'webrtc', sinal: sala.sinal || 'ntfy', nome: nome || sala.nome, turn: turn(), retomar: true }); UI.modais = UI.modais.filter(x => !x._redePainel); painel(); }); },
    rede_entrar() {
      const nome = lembrarNome(); const tipo = S().papel === 'espelho' ? S().tipo : (val('rede_tipo') || 'webrtc'); const codigo = val('rede_codigo');
      if (!nome) { aviso('Escreva o seu nome antes de entrar.', 'mau'); return; }
      return tentar(async () => { await M().entrar({ tipo, sinal: 'ntfy', codigo, nome, turn: turn() }); });
    },
    rede_entrar_convite() {
      const nome = lembrarNome(); const conv = val('rede_convite');
      if (!nome) { aviso('Escreva o seu nome antes de entrar.', 'mau'); return; }
      return tentar(async () => { await M().entrar({ tipo: 'webrtc', sinal: 'manual', codigo: 'manual', nome, turn: turn(), convite: conv }); painel(); });
    },
    rede_turn_ok() { const url = val('rede_turn_url').trim(); if (url && !/^turns?:[^\s"'<>]{3,200}$/.test(url)) { aviso('O endereço do TURN começa com turn: ou turns:.', 'mau'); return; } gravar(CH_TURN, JSON.stringify(url ? { url, usuario: val('rede_turn_usuario').slice(0, 128), senha: val('rede_turn_senha').slice(0, 256) } : {})); aviso(url ? 'TURN guardado neste navegador.' : 'TURN apagado.', 'bom'); },
    rede_testar() { if (st.testando) return; st.testando = true; UI.render(); REDE.testarConexao({ turn: turn() }).then(r => { st.teste = r; }, e => { st.teste = { linhas: ['O teste falhou: ' + (e && e.message || e)] }; }).finally(() => { st.testando = false; UI.render(); }); },
    rede_copiar(v) { const s = S(); const cod = s.sala ? s.sala.codigo : ''; const txt = v === 'link' ? `${location.origin}${location.pathname}#mesa=${cod}` : cod; try { navigator.clipboard.writeText(txt).then(() => aviso('Copiado.', 'bom'), () => aviso(txt)); } catch (e) { aviso(txt); } },
    rede_novo_codigo() { const s = S(); return tentar(async () => { const nome = s.nomeAnf; await M().abrirMesa({ tipo: s.tipo, sinal: s.sinal, nome, turn: s.turn, retomar: true, codigo: REDE.gerarCodigo() }); painel(); }); },
    rede_aprovar(v) { M().aprovar(v); },
    rede_recusar(v) { M().recusarEntrada(v, false); },
    rede_bloquear(v) { M().recusarEntrada(v, true); },
    rede_expulsar(v) { M().expulsar(v, 'O anfitrião tirou você da mesa.'); },
    rede_expulsar_bloq(v) { M().expulsar(v, 'O anfitrião tirou e bloqueou você.', true); },
    rede_modo(v) { M().trocarModo(v); },
    rede_dar(v, el) { M().darHeroi(v, el && el.value); },
    rede_confirmar(v) { const k = [...S().votos.keys()][+v]; if (k) M().confirmarVoto(k); },
    rede_usar_copia() { M().pedirCopia(); },
    rede_ignorar_copia() { S().copiaOferta = null; UI.render(); },
    rede_convite() { const s = S(); if (!s.transporte || !s.transporte.convidar) return; tentar(async () => { st.convite = await s.transporte.convidar(); }); },
    rede_resposta_ok() { const s = S(); tentar(async () => { await s.transporte.aceitarResposta(val('rede_resposta_txt')); st.convite = null; aviso('Ligando… a pessoa aparece em "Querem entrar".', 'bom'); }); },
    rede_pegar(v) { M().assumirHeroi(v); },
    rede_soltar(v) { M().soltarHeroi(v); },
    rede_tirar(v) { M().tirarNovo(v); },
    rede_criar() { UI.modais = []; M().criarNoEspelho(); },
    rede_aleatorio() { M().aleatorioNoEspelho(); },
    rede_assumir_mesa() { return tentar(async () => { const cod = await M().assumir({}); UI.modais = []; painel(); aviso('Você assumiu a mesa. Mande o código novo para os outros: ' + cod, 'bom'); }); },
    rede_sair() { const era = S().papel; M().sair(); UI.modais = UI.modais.filter(x => !x._redePainel); aviso(era === 'anfitriao' ? 'A mesa online fechou.' : 'Você saiu da mesa.'); UI.render(); }
  };
  if (typeof ACOES2 !== 'undefined') Object.assign(ACOES2, acoes);

  /* Esc no espelho fecha a janela da mesa (se ela deixa) */
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('keydown', ev => {
      const s = S();
      if (ev.key !== 'Escape' || s.papel !== 'espelho' || (typeof UI !== 'undefined' && UI.modais.length)) return;
      const hm = s.mesa && s.mesa.modal;
      if (hm && !hm.travado) M().enviar('fechar_modal', '', { modal: hm.id });
    });
  }
  /* quem chega pelo link (#mesa=código) vê o painel já com o código */
  if (typeof location !== 'undefined' && /#mesa=/.test(location.hash || '') && typeof UI !== 'undefined' && Array.isArray(UI.posRender)) {
    let feito = false;
    UI.posRender.push(() => { if (feito || S().papel || UI.tela !== 'titulo') return; feito = true; setTimeout(painel, 50); });
  }
  if (typeof UI !== 'undefined' && Array.isArray(UI.posRender)) UI.posRender.push(posRender);

  return { css, painel, htmlEspera, menuEspelho, posRender, atualizar, barra, votos, sinal, st };
})();
