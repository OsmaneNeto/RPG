# O Mundo como árvore de Ambientes — arquitetura

> Pedido do usuário (15/12/2026): "cada ponto no mapa e também regiões que podemos entrar é um
> ambiente, todavia podemos ter um macroambiente: um reino tem cidades, cada cidade uma história,
> cada lugar um céu e um subsolo ou uma torre ou tudo! seja estrondoso e sem limites!"

Este documento é a fonte da verdade do modelo. Ele vale para a entrega e para toda evolução
depois dela. As decisões com alternativa relevante estão em [`docs/adr/`](adr/).

## 1. Modelo de domínio (visão lógica do 4+1)

Tudo o que se pode visitar é um **Ambiente**: o reino, a região, a comarca, a cidade, o bairro,
o topo da torre, o esgoto e a cidade secreta embaixo dele. É um Composite
([ADR 0001](adr/0001-ambiente-composite.md)): todo nó tem a mesma interface, e a UI, o fundo, a
música e o save tratam qualquer nível do mesmo jeito.

```
mundo
 └─ reino:<id>            macroambiente: ferro, memoria, vida, veu, jade, e sem_reino ("terras sem reino": Brumafunda e o Limiar)
     └─ reg:<id>          as 11 regiões (REGIOES)
         └─ com:<id>      as 65 comarcas (COMARCAS)
             └─ lug:<id>  cada ponto do mapa: os 181 lugares escritos + os pontos do ermo (LOCAIS)
                 ├─ lug:<id>/b:<bairro>          bairros de cidade e capital
                 │    └─ lug:<id>/b:<bairro>/<estrato>
                 └─ lug:<id>/<estrato>           estratos verticais do lugar
                      └─ lug:<id>/<estrato>/<sub>   aprofundamento (ex.: subsolo/abismo)
```

**Estratos** ([ADR 0002](adr/0002-estratos-tabela.md)) — a dimensão vertical de cada lugar:

| estrato | o que é | verbo de entrada |
|---|---|---|
| `ceu` | o céu do lugar: vista de cima, presságios, o céu mítico do reino | Olhar o céu / Subir |
| `alto` | topo de torre, campanário, muralha, telhado, zigurate | Subir |
| `superficie` | o lugar como já existe (é o próprio `lug:<id>`) | — |
| `interior` | salão, nave de templo, taverna, biblioteca, cripta | Entrar |
| `subsolo` | catacumba, esgoto, mina, cisterna, gruta, porão | Descer |
| `abismo` | o Mundo de Baixo: cidades secretas, sociedades ocultas | Descer mais |

## 2. Regras de dependência (visão de desenvolvimento)

Quatro camadas. A seta só aponta para dentro, e o teste
[`tools/teste_arquitetura_mundo.js`](../tools/teste_arquitetura_mundo.js) falha quando ela inverte: ele tira
comentários e strings dos arquivos (o código dentro de `${...}` fica), monta o grafo camada → globais e confere
a tabela abaixo. Ele também se prova: roda as mesmas regras em fontes adulteradas e exige que elas sejam pegas.

```
  conteúdo autoral (js/amb_*.js) ──registra──▶ NÚCLEO (js/mundo_nucleo.js) ◀──porta de dados── raiz
  fontes e políticas (js/mundo_fontes.js) ──usa──▶ NÚCLEO (só AMB; o mundo chega pela porta)
  adaptadores (js/mundo_adapt.js) ──usa──────▶ NÚCLEO
  raiz de composição (js/mundo_raiz.js) ──liga── núcleo + fontes + adaptadores + globais reais
```

| camada | arquivo | pode referenciar | não pode referenciar |
|---|---|---|---|
| Núcleo (domínio + portas) | `js/mundo_nucleo.js` | só o próprio `AMB` | `UI`, `G`, `document`, `window`, `LOCAIS`, `REGIOES`, `COMARCAS`, `REINOS*`, `CULTURAS*`, `ERMOS`, `BEST`, `FUNDOS`, `AMBIENTE`, `TRILHA`, `PALCO`, `CENA`, `ACOES*`, e as outras camadas |
| Conteúdo autoral | `js/amb_*.js` | `AMB.registrar`, `AMB.registrarMuitos` (e constantes locais) | qualquer outra coisa |
| Fontes e políticas | `js/mundo_fontes.js` | `AMB` (o mundo chega por `base.dados`, a porta; [ADR 0006](adr/0006-portas-do-que-existe.md)) | os globais do mundo (`LOCAIS`, `REINOS*`, `CULTURAS*`...), a UI (`UI`, `G`, `document`, `window`, `FUNDOS`, `AMBIENTE`, `TRILHA`, `PALCO`), adaptadores e raiz |
| Adaptadores | `js/mundo_adapt.js` | `AMB` e os detalhes (`UI`, `AMBIENTE`, `FUNDOS`, `TRILHA`, `G`, `CENA`, `ACOES`...) | `AMB_FONTES`, `AMB_RAIZ` |
| Raiz de composição | `js/mundo_raiz.js` | tudo | — |
| Resto do jogo | `js/ui.js`, `js/trilha.js`... | `AMB` (consulta: `resolver`, `contexto`) e `AMB_ADAPT.ui` | `AMB_FONTES`, `AMB_RAIZ` |

O núcleo não conhece os dados do mundo: recebe uma **porta de dados** pela raiz (DIP). Assim o
teste roda o núcleo com um mundo falso de três lugares.

**Ordem de carga** (`tools/ordem.js`): os dados base do mundo → `mundo_nucleo` → os `amb_*.js` → o conteúdo de
cenas → o motor e a UI → os módulos → `mundo_fontes` → `mundo_adapt` → `mundo_raiz` (o último script).

## 3. Portas (contratos)

As portas são verificadas por forma (duck typing): o núcleo confere os métodos na hora de ligar e
recusa (`TypeError`, sem trocar nada) o que faltar.

### 3.1 Porta de dados do mundo — `AMB.configurar({ dados })`

```js
dados = {
  lugar(id)       → LOCAIS[id] | null      // { n, reg, x, y, tipo, desc, capital?, serv?, mas?, estalagem?, loja?, comarca?, ermo? }
  lugares()       → [id]                   // os 181 escritos e, depois do novo jogo, os ~1.060 do ermo
  regiao(id)      → REGIOES[id] | null     // { n, nv, desc, clima[], enc[] }
  regioes()       → [id]
  comarca(id)     → COMARCAS[id] | null    // { n, reg, centro:[x,y], resumo, senhor, povo, costumes[], prato, bebida, santo, lei, conflito, marcos[], estrada[], pequenas[], lendas[] }
  comarcas()      → [id]                   // (ADR 0006: sem ela a árvore não lista as comarcas de uma região)
  comarcaDe(x, y, reg) → id | null         // a de centro mais perto, na mesma região
  reinoDeRegiao(reg)   → id | null         // REINOS_util.reinoDe; brumafunda e limiar → null ("terras sem reino")
  reino(id)       → REINOS[id] | null      // { n, titulo, regioes[], coracao, capital, soberano, emblema, resumo, deuses[], ritos[], heresias[], lendas[], ditados[], saudacoes[], arquitetura, vestes, lacuna, ... }
  reinos()        → [id]
  cultura(reg)    → CULTURAS[reg] | null
  /* extensões opcionais (ADR 0006): quem usa confere se existem */
  baixo()         → REINOS_BAIXO           // { cidades: { id: { n, desc, entradas[{local, como}], ambiente, mercado[], lugares[], sociedades[ids], perigo{nv, desc, best[]} } }, sociedades: { id: {...} } }
  cidadeBaixoDe(localId) → cidade de REINOS_BAIXO com entrada ali | null   // REINOS_util.cidadeDe
  monstro(id)     → BEST[id] | null
  loja(id)        → LOJAS[id] | null
}
```

### 3.1b Porta de estado e semente — `AMB.configurar({ estado, semente })`

```js
estado  = { obter() → G.amb | null, dia() → número }   // o adaptador de save cria e migra o G.amb
semente = () → número                                  // a semente da partida (a dos ermos)
```

### 3.2 Porta de fonte — `AMB.fonte(def)`

Uma fonte sabe montar ambientes. A autoral vem do registro de conteúdo (mora no núcleo, porque o conteúdo
carrega antes da composição); a gerada, das regras procedurais ([ADR 0003](adr/0003-autoral-sobre-gerado.md)).

```js
def = { nome, prioridade,            // maior vence; autoral = 100, gerada = 10
        de(id, base) → parcial | null,        // campos que esta fonte sabe dar
        filhos(id, base) → [id] | null }      // filhos que esta fonte acrescenta (a gerada: os bairros)
base = { id, tipo, nivel, estrato, estratoDef, bairro, eixoBase, lugarId, lugar, reg, regiao, comarcaId, comarca,
         reinoId, reino, cultura, semente, dados,
         autoral }                            // a definição autoral do nó, só leitura: a gerada segue a variante declarada (ADR 0011)
```

O resolvedor junta as fontes da menor para a maior prioridade. O merge é raso por campo, com duas exceções:
`txt` e `fundo` se juntam um nível abaixo (o autoral pode escrever só `txt.desc`), e as listas `pontos`,
`encontros` e `filhos` se somam sem repetir id (o mais forte vai na frente, e um ponto de mesmo id troca o mais
fraco). `substitui: ['pontos']` descarta o que veio de baixo naquele campo. O resultado fica num cache LRU de
400 entradas, por id, semente da partida e versão do registro.

### 3.3 Estratégia de estrato — `AMB.estrato(nome, def)`

```js
def = { n, ordem,                    // ordem vertical: ceu 3, alto 2, superficie 0, subsolo -1, abismo -2
        eixo: 'v' | 'h',             // 'h' fica fora do eixo vertical (interior: "Entrar", ordem 0)
        dentro: null | 'subsolo',    // aninha: o abismo nasce em lug:x/subsolo/abismo
        oculto?: true,               // escondido até ser revelado (o abismo): AMB.revelaDe dá a flag (ADR 0010)
        verbo,                       // "Subir", "Descer", "Entrar", "Olhar o céu", "Descer mais"
        cabe(lugar, info) → bool,    // este tipo de lugar tem este estrato? (tabela por tipo, em mundo_fontes)
        gerar(lugar, info, rng) → parcial,   // ambiente gerado (texto, fundo, música, pontos)
        v? }                         // versão do gerador: entra na semente só quando a mudança é intencional
```

Tabela de despacho, sem `if (tipo === ...)` espalhado (OCP + Polimorfismo do GRASP): um estrato novo é uma
chamada a `AMB.estrato`, sem mexer no resolvedor (o teste prova com um estrato `sonho`). O validador recusa
ordens repetidas entre os estratos verticais ([ADR 0009](adr/0009-eixo-vertical-e-aninhamento.md)).

### 3.4 Porta de apresentação (adaptadores)

O núcleo devolve **especificações**, não HTML:
- `amb.fundo`: spec para AMBIENTE/FUNDOS (`{ reg, tipo, estrato, variante, local, comarca, x, y, semente }`; o
  adaptador põe a `hora`). Bairro é `estrato: 'bairro'` com a variante do bairro. Se o FUNDOS não conhecer o
  estrato, o adaptador cai no tipo mais parecido.
- `amb.musica`: contexto da TRILHA (`explorar`, `cidade`, `taverna`, `masmorra`, `subsolo`, `abismo`, `ceu`, `alto`,
  `interior`, `templo`, `palacio`, `viagem`). A TRILHA lê `AMB.contexto()`.
- `amb.pontos`: opções no DSL de ponto (§4), executadas pelo adaptador ([ADR 0007](adr/0007-pontos-por-despacho.md)).
- `AMB.navegacao(id)`: `[{ id, rel, sentido, verbo, n, chamada }]`, os caminhos a partir de um ambiente
  (vizinhos verticais, filhos, bairros vizinhos, pai), sem HTML. O adaptador mostra só os do mesmo lugar.

O adaptador de UI transforma isso na tela. Nenhum outro módulo sabe como um ambiente vira HTML.

## 4. Esquema de um Ambiente (o que o conteúdo registra)

```js
AMB.registrar('lug:vau_lapides/subsolo', {   // -> true, ou false com o motivo em AMB.erros
  n: 'As Grades de Baixo',                  // nome visível
  chamada: 'Descer às grades de baixo',     // o botão de quem chega (infinitivo)
  estrato: 'subsolo', variante: 'catacumba', // variante escolhe o fundo (FUNDOS.variantes[estrato])
  txt: {
    desc: 'texto de chegada (2 a 5 frases, tom do jogo)',
    clima: ['frases curtas que variam a cada visita'],
    sentidos: { cheiro: '', som: '', luz: '' },
    gente: 'quem se encontra aqui e o que quer',
  },
  historia: {                                // obrigatório em cidade, vila e capital autorais (nível lug:)
    fundacao: '', ferida: '', agora: '', segredo: '',
    quem: [{ n: '', papel: '', quer: '', teme: '' }],
  },
  acesso: { se: { flag: 'amb_x' }, teste: { per: 'atletismo', cd: 13 }, chave: 'item_id',
            fechado: 'texto quando não dá para entrar (obrigatório com condição)',
            revela: 'amb_flag' },                  // sem a flag, o caminho NÃO aparece (nem no "Para onde", nem no Atlas);
                                                   // com ela, aparece, e se/teste/chave continuam valendo (ADR 0010)
  pontos: [ PONTO, ... ],
  encontros: [ { p: 2, g: [['esqueleto', 3]], se: {...}, nv: [1, 4] } ],
  sociedade: 'id de REINOS_BAIXO.sociedades',
  musica: 'subsolo',
  luz: 'trevas' | 'penumbra' | 'dia',        // trevas pede luz: visão no escuro, o truque Luz, ou um archote
  perigo: 0..3,                              // 12% de encontro por ponto, ao entrar
  substitui: ['pontos'], fundo: {...}, tags: ['epilogo'], v: 1
});
PONTO = { id?, t, desc?, se?, mostrar?, uma?: 1, fx?: [efeitos do DSL de cena], k?,
          e um destino só: txt | teste (+ ok: { txt, fx? } + falha: { txt, fx? }) | luta: { inim, ok? } |
          ir: 'id de ambiente' | cena | loja | descanso: 'curto'|'longo' |
          acao: 'masmorra'|'estalagem'|'rumores'|'templo'|'quadro'|'explorar'|'acampar'|'descanso_curto' }
```

O validador (`node tools/validar_ambientes.js [arquivos]`, que roda `AMB.validar()` com as regras registradas
pela raiz) recusa:
- id fora do formato, estrato que não existe, pai inexistente, texto vazio, campo desconhecido;
- `historia` faltando em cidade, vila ou capital autoral;
- ponto sem `t`, com dois destinos, teste sem `ok` e `falha`, acesso com condição sem `fechado`;
- encontro ou luta com monstro fora de `BEST`; item, cena, loja, perícia ou `acao` inexistentes;
- flag escrita por ambiente sem o prefixo `amb_`;
- nome de obra existente (a lista `PROIBIDOS` de `tools/validar.js`), símbolo cristão fora do epílogo,
  criança junto de morte ou sacrifício ([ADR 0008](adr/0008-politica-na-saida.md));
- ambiente com menos de 2 opções de ação depois do merge ("nunca uma opção só").

O conteúdo autoral não conhece o resto do jogo: precisa de cena, aponta `cena:` para uma que já existe.

## 5. Estado e save (visão física)

`G.amb = { v: 1, aqui, visitados: { id: dia }, abertos: { id: 1 }, feitos: { 'id#ponto': dia }, reino, chegada }`.
`aqui` é o ambiente atual; `feitos` guarda os pontos de uma vez só; `reino` é o reino da última posição e
`chegada` o reino cuja chegada ainda vai aparecer. Quando `G.local` muda por qualquer caminho (viagem, efeito,
campo), o adaptador devolve `aqui` para `lug:<destino>`. Save antigo sem `G.amb` é derivado de `G.local`, sem
disparar chegada ([ADR 0004](adr/0004-identidade-por-caminho.md)). Os pontos do ermo têm estratos gerados **sob
demanda**, nunca pré-gerados nem gravados ([ADR 0005](adr/0005-ermos-sob-demanda.md)).

O jogo continua offline, num HTML único: os ambientes são dados JS, os fundos são procedurais
(FUNDOS) ou arte real (ACERVO, PAISAGENS_REAIS), e a música vem da TRILHA.

## 6. Visão de processo

1. Render da tela de lugar: `UI.htmlLocal()` → `AMB_ADAPT.ui.local()` sincroniza `aqui` com `G.local` e, fora da
   superfície, desenha a tela do ambiente: `AMB.resolver(id)` (fontes por prioridade, cache) → banner
   (`AMBIENTE.html(spec, 'banner')`) + texto + sentidos + pontos + "Para onde" (`AMB.navegacao`). Na superfície, a
   tela de sempre ganha o relato, os pontos do lugar ("Por aqui") e o "Para onde".
2. Entrar num ambiente: `AMB_ADAPT.PORTA.entrar(id)` confere `acesso` (condição, chave, teste numa cena curta),
   a luz (trevas sem luz: archote, tatear ou voltar), move (`AMB.mover`: marca `visitados`, emite `entrou` e, se o
   reino mudou, `reino`), sorteia encontro por `perigo`, avisa a TRILHA e re-renderiza.
3. Executar um ponto: `AMB_ADAPT.PONTOS.executar('id#i')` despacha pelo destino (tabela): olhar vira relato na
   própria tela; teste, luta e custo viram uma cena dinâmica de duas opções; `ir`, `cena`, `loja`, `acao` chamam o
   que já existe. Ponto `uma` fica em `G.amb.feitos`.
4. Macroambiente: o evento `reino` deixa a chegada pendente; depois do desenho, com a tela livre (sem cena,
   combate, masmorra ou modal), aparece a chegada ao reino (banner da capital, saudação, quem manda, leis e
   deuses), uma vez por visita, com "Conhecer o reino" (a ficha do mapa) e "Ver no Atlas".
5. Atlas (aba do diário): mundo → reino → região → comarca → lugar → estratos e bairros, com ◆ visitado e
   ◇ sabido; só os lugares descobertos.
6. Visibilidade ([ADR 0010](adr/0010-o-que-nao-foi-descoberto-nao-aparece.md)): `AMB_ADAPT.VISTA` esconde do "Para
   onde" e do Atlas todo ambiente não visitado cuja flag de revelação (`AMB.revelaDe`: o `acesso.revela`, ou a
   flag do motor num estrato `oculto`, o abismo) ainda não existe. No Atlas, o não visitado só aparece se o pai
   foi visto, e o subsolo não visitado aparece como "o que há embaixo". O ponto gerado `ar` do subsolo é o teste
   que descobre o fundo.
7. Pontos gerados de interior e subsolo saem da variante efetiva, e a variante declarada pelo autoral vence
   ([ADR 0011](adr/0011-o-gerado-segue-a-variante.md)). Na cidade secreta gerada, a sociedade velada (a da Luz
   Tripla, nas cenas próprias dela) só aparece como presença: rumor, marca, vigília, sem nome nem rito.

## 7. Cenários (o "+1")

Cada um é um teste em `tools/teste_ambientes.js` (parte "mundo real").

1. Chegar a Ferrumgard, a capital do Ferro, e ver a chegada ao reino. Na cidade, andar até o
   bairro dos templos, subir à torre e olhar o céu: a abóbada de ferro rebitada de estrelas.
2. No Campo dos Sem-Lápide, descer às catacumbas, achar a entrada do Mundo de Baixo (o acesso do ambiente) e
   chegar à Cova dos Mil Pregos, onde as sociedades ocultas têm os próprios interesses.
3. Um ponto qualquer do ermo também tem céu e subsolo gerados, sem que ninguém precise ter
   escrito nada para ele, e nada disso vai para o save.
4. Save antigo, sem `G.amb`: carrega e o grupo continua na superfície do lugar em que estava; um ambiente que
   sumiu do conteúdo cai no ancestral mais próximo.

## 8. C4

- **Contexto:** jogadores à mesma tela ↔ o jogo no navegador. Opcionalmente o YouTube, só para
  o vídeo do chefe final. Nada mais externo.
- **Contêineres:** página `index.html` ou `dist/vaelmor.html` (scripts clássicos), `localStorage`
  (saves e preferências) e `assets/` (acervo de arte e música).
- **Componentes deste recorte:**
  - Núcleo de Ambientes (`AMB`, `js/mundo_nucleo.js`): ids, árvore, registro, resolvedor, eixo vertical,
    navegação, validação, cobertura e posição;
  - Fontes e políticas (`AMB_FONTES`, `js/mundo_fontes.js`): fonte gerada, tabela de estratos, regras de
    validação e o filtro de texto;
  - Adaptadores (`AMB_ADAPT`, `js/mundo_adapt.js`): Save, Fundo, Som, Porta, Pontos, Tela, Chegada e Atlas;
  - Raiz de composição (`AMB_RAIZ`, `js/mundo_raiz.js`);
  - conteúdo autoral por reino (`js/amb_<reino>*.js`).
- **Código:** `tools/teste_ambientes.js` (núcleo com mundo falso e mundo real), `tools/teste_arquitetura_mundo.js`,
  `tools/validar_ambientes.js` e `tools/olhar_mundo.py` (fotos em `tmp_olhar/mundo/`).

## 9. Como estender (sem mexer no núcleo)

- **Estrato novo** (ex.: `mar` para os portos): uma entrada em `AMB_FONTES.estratos` com `n`, `ordem` única,
  `verbo`, `cabe` e `gerar`; a raiz registra. O FUNDOS ganha a variante se quiser desenho próprio.
- **Fonte nova** (ex.: eventos sazonais, prioridade 50): um objeto `{ nome, prioridade, de, filhos }` e uma linha
  na raiz.
- **Regra nova** de validação: uma função em `AMB_FONTES.regras` (a raiz registra com `AMB.regra`).
- **Destino de ponto novo**: uma entrada em `AMB_ADAPT.PONTOS.DESTINO` e o nome em `DESTINOS_PONTO` do núcleo.
- **Conteúdo**: um `js/amb_<reino>_N.js` com `AMB.registrar`, validado com `node tools/validar_ambientes.js`.
