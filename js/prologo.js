/* Crônicas de Vaelmor — a abertura: o mundo contado antes de os jogadores criarem os heróis.
   Só o que qualquer pessoa de Vaelmor sabe. Nenhuma verdade da trama. */
'use strict';

const PROLOGO = {
  PAGINAS: [
    {
      tit: 'Uma terra que não enterra os seus',
      fundo: { reg: 'brumafunda', tipo: 'cemiterio', hora: 'noite' },
      txt: [
        'Em Vaelmor, os mortos não ficam na cova.',
        'Ninguém sabe dizer desde quando. Os avós juram que já foi diferente, e os avós dos avós juravam a mesma coisa. Os padres dizem que é castigo. Os hereges dizem outra coisa, mais baixo. O povo diz pouco e enterra de bruços, com pregos nos tornozelos e uma pedra na boca, e ainda assim ouve as unhas na tampa quando a noite está quieta.',
        'Quem morre de febre volta andando ao terceiro dia. Quem morre na guerra volta para a fila na manhã seguinte, porque ninguém mandou parar. Quem morre de velho às vezes volta, às vezes não, e não há sábio que explique a diferença. Por isso toda vila tem um coveiro, toda casa tem grade na janela, e toda praça tem um poste de ferro para acorrentar quem acordou na hora errada até o padre chegar.',
        'Ainda assim, as pessoas vivem. Plantam trigo que não amadurece, casam, devem, cobram, rezam para santos de quem ninguém lembra direito o rosto. Vaelmor não acabou. Só apodreceu um pouco, por dentro, onde não se vê de longe.'
      ]
    },
    {
      tit: 'Os quatro tronos',
      fundo: { reg: 'durnhal', tipo: 'cidade', hora: 'crepusculo' },
      txt: [
        'Quatro impérios dividem o mundo, e há séculos nenhum deles cai. Cada um cobra do seu povo um preço que nenhum povo deveria pagar, e cada um chama esse preço de ordem.',
        'O **Império de Ferro**, nas montanhas de Durnhal, marca a brasa no peito de cada cidadão o Juramento de Ferro. Quem quebra a palavra sobe a forca, e a forca fica na entrada da cidade até os corvos terminarem. As crianças aprendem a delatar antes de aprender a ler. A taxa de crimes de Ferrumgard é a menor do mundo, e eles têm orgulho disso.',
        'O **Império Verdejante**, na floresta de Aelvarin, cobra o Dízimo: anos de vida colhidos das aldeias humanas pelos sacerdotes da Seiva e servidos em taças douradas nos banquetes dos elfos, que não envelhecem. Nas aldeias da borda da mata, há meninas de oito anos com cabelo branco.',
        'O **Império dos Espelhos**, nos desertos de Sahrim, cobra em lembranças. A cada dez anos, cada cidadão entrega um ano do que viveu, e os gnomos do Arquivo guardam tudo em frascos. Quem paga demais vira um Vazio e vaga pelos oásis sem saber o próprio nome. Chorar em público é proibido: o Imperador considera desperdício.',
        'O **Império do Coral**, nas Marés Cinzentas, é governado por uma imperatriz que ninguém viu fora d\'água. A cada lua nova, cada ilha entrega uma criança ao mar, amarrada a uma pedra. Os pescadores rezam para não ter filhos, e rezam baixo.',
        'Os quatro se odeiam. Ferro e o Verdejante se matam há quatro gerações na Planície Rubra, onde a terra é vermelha até um palmo de fundura. Mas os quatro já se uniram uma vez, há trezentos anos, quando a cidade de Qal-Vitra se recusou a pagar. Acenderam a cidade com os moradores dentro. O fogo ainda queima. Ninguém mais recusou.'
      ]
    },
    {
      tit: 'Os que ficam embaixo',
      fundo: { reg: 'vale_putrido', tipo: 'vila', hora: 'dia' },
      txt: [
        'Entre os tronos e a cova fica todo o resto. Camponeses que entregam o vizinho para não pagar o dízimo. Boticários que vendem a cura falsa para quem não pode pagar a verdadeira. Soldados que obedecem porque obedecer dá comida. Mães que fazem contas na lua nova. Em Vaelmor, os monstros quase sempre foram feitos por alguém, e esse alguém quase sempre tinha um motivo.',
        'Há quem resista do jeito que pode. As irmãs da Morte Una, numa fé que os quatro impérios chamam de heresia, recebem moribundos nas abadias e os ajudam a morrer de verdade, para que não voltem. A Inquisição queima as abadias quando as acha. As irmãs constroem outras. Há contrabandistas que escondem crianças no porão dos barcos na véspera da lua nova, e coveiros que cobram barato de quem não tem. É pouco. Importa justamente porque é pouco.',
        'E há os que esperam o fim. Seitas que tocam sinos de madrugada, pregadores de estrada que juram que tudo precisa queimar para que alguma coisa nova nasça. Nas ilhas das Marés, o povo arrancou o badalo de todos os sinos, de medo deles. Ninguém leva essa gente a sério. Até o dia em que leva.'
      ]
    },
    {
      tit: 'Vocês',
      fundo: { reg: 'brumafunda', tipo: 'estrada', hora: 'amanhecer' },
      txt: [
        'Vocês não são ninguém. Em Vaelmor, isso é uma vantagem.',
        'Mercenários sem contrato, coveiros sem vila, desertores, órfãos do Dízimo, sacerdotes expulsos, ladrões com dívida, filhos de forca. Gente que não tem mais o que perder, ou que já perdeu e decidiu cobrar. Cada um carrega um motivo: uma promessa, uma vingança, um nome que não esquece. Vocês vão escrever isso na ficha, e o mundo vai lembrar, para o bem e para o mal.',
        'A crônica começa em Vau-das-Lápides, uma vila de coveiros nos pântanos de Brumafunda, onde a névoa sobe até os joelhos e a terra devolve os mortos sem pedir licença. Dali, para onde quiserem. Vaelmor é grande, e quase toda estrada leva a alguém precisando de ajuda, ou a alguém pagando bem para que vocês não ajudem.',
        'Nada aqui é limpo. Toda escolha cobra alguma coisa, e quem faz o que não devia carrega isso no corpo e na alma: as trevas pesam em cada herói e mudam o que ele pode vir a ser. Cada um tem o próprio bolso, a própria fome e a própria consciência. O que vocês encontrarem lá no fundo, e o que fizerem com isso, é a história que esta mesa vai contar.'
      ],
      nota: 'Fantasia sombria: há violência, fome, doença, morte e escolhas cruéis, inclusive contra crianças, sempre fora de cena. Não há violência sexual. Antes de começar, combinem entre vocês os limites da mesa.'
    }
  ],
  abrir(depois) {
    PROLOGO.pag = 0;
    PROLOGO.depois = depois || 'grupo_inicial';
    PROLOGO.css();
    UI.modais = [];
    UI.tela = 'prologo';
    UI.render();
    if (typeof window !== 'undefined' && window.scrollTo) window.scrollTo(0, 0);
  },
  /* negrito simples (**texto**) depois de escapar o resto */
  fmt: s => U.esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'),
  html() {
    const p = PROLOGO.PAGINAS[PROLOGO.pag] || PROLOGO.PAGINAS[0];
    const n = PROLOGO.PAGINAS.length;
    const ult = PROLOGO.pag >= n - 1;
    let fundo = '';
    if (typeof FUNDOS !== 'undefined' && FUNDOS.url) { try { fundo = FUNDOS.url(Object.assign({ semente: 'prologo' + PROLOGO.pag }, p.fundo)) || ''; } catch (e) { fundo = ''; } }
    const volta = PROLOGO.depois === 'jogo' ? 'Voltar ao jogo' : 'Pular para o grupo';
    return `<main class="prologo">
      <div class="prol-arte"${fundo ? ` style="background-image:url(${fundo})"` : ''} aria-hidden="true"></div>
      <article class="prol-txt">
        <p class="prol-num">${['I', 'II', 'III', 'IV', 'V', 'VI'][PROLOGO.pag] || ''}</p>
        <h1>${U.esc(p.tit)}</h1>
        ${p.txt.map((t, i) => `<p${i === 0 ? ' class="prol-abre"' : ''}>${PROLOGO.fmt(t)}</p>`).join('')}
        ${p.nota ? `<p class="prol-nota">${U.esc(p.nota)}</p>` : ''}
        <div class="prol-pontos">${PROLOGO.PAGINAS.map((_, i) => `<button class="prol-ponto${i === PROLOGO.pag ? ' on' : ''}" data-a="prol_ir" data-v="${i}" aria-label="Página ${i + 1}"></button>`).join('')}</div>
        <footer class="prol-rodape">
          ${PROLOGO.pag > 0 ? '<button class="sec" data-a="prol_ir" data-v="-1">Voltar</button>' : `<button class="sec" data-a="prol_sair" data-v="titulo">${PROLOGO.depois === 'jogo' ? 'Voltar ao jogo' : 'Voltar ao título'}</button>`}
          ${ult ? '' : `<button class="sec" data-a="prol_sair">${volta}</button>`}
          <button data-a="${ult ? 'prol_sair' : 'prol_ir'}" data-v="${ult ? '' : '+1'}" data-foco>${ult ? (PROLOGO.depois === 'jogo' ? 'Voltar ao jogo' : 'Reunir o grupo') : 'Continuar'}</button>
        </footer>
      </article>
    </main>`;
  },
  ir(v) {
    const n = PROLOGO.PAGINAS.length;
    if (v === '+1') PROLOGO.pag = Math.min(n - 1, PROLOGO.pag + 1);
    else if (v === '-1') PROLOGO.pag = Math.max(0, PROLOGO.pag - 1);
    else PROLOGO.pag = U.clamp(+v || 0, 0, n - 1);
    UI.render();
    if (typeof window !== 'undefined' && window.scrollTo) window.scrollTo(0, 0);
  },
  sair(v) {
    if (v === 'titulo' && PROLOGO.depois !== 'jogo') UI.tela = 'titulo';
    else UI.tela = PROLOGO.depois === 'jogo' ? 'jogo' : 'grupo_inicial';
    UI.render();
  },
  css() {
    if (PROLOGO._css || typeof document === 'undefined' || !document.createElement || !document.head) return;
    PROLOGO._css = 1;
    const s = document.createElement('style');
    s.textContent = `
.prologo{position:relative;min-height:100vh;display:flex;justify-content:center;padding:0 16px 40px;background:var(--fundo,#121010)}
.prol-arte{position:absolute;inset:0 0 auto 0;height:min(56vh,520px);background-size:cover;background-position:center 30%;opacity:.55;
  -webkit-mask-image:linear-gradient(to bottom,#000 30%,transparent 100%);mask-image:linear-gradient(to bottom,#000 30%,transparent 100%)}
.prol-txt{position:relative;max-width:680px;width:100%;padding-top:min(30vh,260px)}
.prol-num{font-family:"Alegreya Sans SC",sans-serif;letter-spacing:.3em;color:var(--latao,#c9a25f);opacity:.8;margin:0}
.prologo h1{font-family:"Pirata One",serif;font-size:clamp(34px,6vw,54px);line-height:1.05;margin:.1em 0 .6em;color:var(--osso,#e8ddc9);text-shadow:0 2px 18px rgba(0,0,0,.8)}
.prol-txt p{font-family:"Alegreya",Georgia,serif;font-size:clamp(17px,2.2vw,19px);line-height:1.62;margin:0 0 1em;color:var(--texto,#d9cfbd)}
.prol-txt p b{color:var(--latao,#c9a25f);font-weight:700}
.prol-abre::after{content:'';display:block;clear:both}
.prol-abre::first-letter{font-family:"Pirata One",serif;float:left;font-size:3.4em;line-height:.85;margin:.06em .1em 0 0;color:var(--sangue-vivo,#a33a2c)}
.prol-nota{font-family:"Alegreya Sans",sans-serif!important;font-size:14px!important;opacity:.75;border-left:2px solid var(--sangue,#6e231b);padding-left:10px}
.prol-pontos{display:flex;gap:8px;justify-content:center;margin:22px 0 6px}
.prol-ponto{width:10px;height:10px;min-height:0;padding:0;border-radius:50%;border:1px solid var(--latao,#c9a25f);background:transparent}
.prol-ponto.on{background:var(--latao,#c9a25f)}
.prol-rodape{display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end;margin-top:14px}
@media (max-width:520px){.prol-txt{padding-top:min(24vh,180px)}.prol-rodape{justify-content:stretch}.prol-rodape button{flex:1 1 auto}}
`;
    document.head.appendChild(s);
  }
};

Object.assign(ACOES2, {
  prol_ir(v) { PROLOGO.ir(v); },
  prol_sair(v) { PROLOGO.sair(v); },
  mundo_vaelmor() { PROLOGO.abrir('jogo'); }
});
/* a nova crônica passa primeiro pela abertura */
ACOES.nova = function () { UI.novosHerois = []; UI.cfgNome = ''; PROLOGO.abrir('grupo_inicial'); };
