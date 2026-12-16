# Crônicas de Vaelmor — guia de conteúdo

Este documento é o contrato entre o motor do jogo e os arquivos de história. Quem escreve conteúdo lê isto inteiro antes de começar.

## 1. O jogo em uma página

RPG de mesa digital para 1 a 6 jogadores na mesma tela, com as regras do SRD 5.1 (D&D 5ª edição). Mundo aberto: o grupo viaja pelo mapa de Vaelmor na ordem que quiser, aceita missões, explora masmorras, enfrenta encontros nas estradas. O grupo pode se dividir: um herói pode sair sozinho numa missão pessoal enquanto os outros ficam numa vila. Nível 1 a 10. A campanha foi pensada para durar meses de sessões semanais.

Arquivos que já existem e que você pode ler (não edite):
- `js/srd.js` — regras: atributos, perícias, condições (`SRD.cond`), itens (`SRD.itens`), magias, dons permanentes (`SRD.efeitos`), vínculos (`SRD.lore.vinculos`).
- `js/bestiario.js` — monstros (`BEST`): use só ids que existem lá ou que você mesmo registrar com `C.monstro`.
- `js/mundo.js` — regiões (`REGIOES`), locais (`LOCAIS`), estradas, lojas.
- `js/conteudo.js` — as funções de registro (`C.cena`, `C.acao`...).

Cada arquivo de conteúdo começa com `'use strict';` e `C.arquivo('nome_do_arquivo');` e depois só chama funções `C.*`. Nada de código fora disso, exceto constantes auxiliares locais (por exemplo, um array de textos reutilizado). Não use `import`, `export`, `require`, `window`, `document` nem acesso à rede.

Valide sempre com `node tools/validar.js js/SEU_ARQUIVO.js`. O arquivo só está pronto quando o validador termina sem erros.

## 2. O mundo

**A Morte partida.** Antes deste mundo existiu o Primeiro Mundo, que terminou quando Morwenna, então uma rainha humana, cortou a Morte Una em dez pedaços com a Adaga do Primeiro Corte, para não perder o próprio filho. Desde então ninguém morre direito. Os mortos voltam como Inquietos, carniçais, espectros. A Morte existe em dez Aspectos, cada um uma criatura com vontade própria, que se alimenta de um jeito de morrer.

**Os Quatro Pilares.** Depois do Corte, o mundo ficou sem chão. Quatro governantes humanos fizeram pactos e se tornaram Pilares que sustentam Vaelmor. Cada um mantém uma lei do mundo funcionando e cada um paga por isso com uma atrocidade contra o próprio povo. Se um Pilar cai, a lei que ele sustenta enfraquece no mundo inteiro. Se os quatro caem, Vaelmor acaba e um mundo novo nasce do que sobrar. Como esse mundo novo será depende do que os heróis fizeram.

| Império | Imperador (id no bestiário) | Capital (local) | Sustenta | A atrocidade |
|---|---|---|---|---|
| Ferro (`ferro`) | Aurelian Vaskor (`imp_ferro`) | `ferrumgard`, Pilar em `monte_juramento` | A Lei: promessas, contratos, juramentos valem | O Juramento de Ferro marcado a brasa no peito de todo cidadão; forcas, delação, minas de condenados que trabalham mortos |
| Seiva (`vida`) | Sylwen Maraluz (`imp_vida`) | `coracao_seiva` | A Vida: coisas crescem, feridas fecham, crianças nascem | O Dízimo: anos de vida colhidos das aldeias humanas e destilados em seiva para os elfos beberem |
| Espelhos (`memoria`) | Oth-Ammon, o Sem Rosto (`imp_memoria`) | `mil_espelhos` | A Memória: o passado continua existindo, nomes ficam | O tributo de lembranças: cada cidadão entrega anos de memória; os que pagam demais viram Vazios; massacres são apagados da história |
| Coral (`veu`) | Morwenna, a Afogada (`imp_veu`) | `palacio_afogado` | O Véu: separa vivos e mortos; sem ele os mortos invadem tudo | O Tributo das Marés: a cada lua nova, uma criança de cada ilha é amarrada a uma pedra e entregue ao mar |

**Os Dez Aspectos da Morte** (ids no bestiário `asp_*`): Guerra (Garrath, a Lâmina Rubra), Inverno (Hrimvald, o Frio Paciente), Traição (Caelum, o Sorriso Amigo), Fome (Vorragh, a Boca que Anda), Peste (Mãe Sepulcra), Velhice (a Fiandeira dos Anos), Cinza (Ignar, o Rei-Cinza), Desalento (o Menino Cinzento), Maré (Ondessa, a que Não Devolve) e Esquecimento (o Sem-Nome, o último e o pior, que quer apagar tudo). Diante de um Aspecto derrotado o grupo escolhe: **destruir** (aquele jeito de morrer some do mundo, com consequências estranhas), **acolher** (um herói absorve o fragmento: ganha poder e carrega a escuridão dele) ou **poupar** (deixá-lo ir, às vezes com um acordo).

**A Ordem do Último Sino.** Seita que acredita que o mundo precisa morrer para renascer. Liderada em segredo por Corvin Malachar, um sineiro gentil que parece aliado do grupo no começo. A filha de Corvin, Lira, se afogou no Tributo das Marés; o que resta dela é uma pérola com a última frase que disse. Corvin quer tocar o Último Sino, no Limiar, para acabar com tudo.

**Personagens recorrentes** (só o arquivo `historia.js` controla estes): Irmã Ilvane (curandeira da fé proibida da Morte Una), Corvin Malachar, Teodric Hale (Inquisidor de Ferro, brutal e honesto, pode virar aliado ou inimigo), Capitã Mara Cordasal (contrabandista das Marés, dona de navio). Outros arquivos podem citá-los de passagem, nunca mudar o destino deles.

**Regiões** (`REGIOES` em `mundo.js`) e nível sugerido: Brumafunda 1–3 (início, `vau_lapides`), Vale Pútrido 2–5, Terra Magra 3–6, Durnhal 3–8, Aelvarin 3–8, Planície Rubra 3–6, Ermo Branco 4–7, Sahrim 4–9, Cinzal 5–8, Marés Cinzentas 5–10, Limiar 8–10. Leia a descrição de cada região e de cada local antes de escrever.

## 3. Tom

Fantasia sombria e sangrenta. O mal maior do mundo não são os monstros: são as pessoas. Imperadores que fazem atrocidades para manter o mundo de pé, camponeses que entregam o vizinho para não pagar o dízimo, padres que vendem a cura, soldados que obedecem. Os monstros quase sempre foram feitos por gente.

- **Violência com peso.** Descreva ferimentos, sangue e corpos de forma crua e concreta: o osso que aparece, o cheiro, o som. A violência tem custo e deixa marcas, nunca é piada.
- **Dilemas sem resposta limpa.** Toda missão boa coloca o grupo entre duas coisas ruins. Salvar a aldeia condena outra. Matar o tirano derruba um Pilar. A misericórdia às vezes sai cara.
- **Esperança pequena e teimosa.** No meio da lama existem gestos de bondade. Eles importam justamente porque são raros.
- **Escuridão dos heróis.** Escolhas cruéis dão `trevas` ao herói que as fez. Os heróis podem virar monstros também.

**Limites (obrigatórios):**
- Nenhuma violência sexual, nem insinuada. Nada de sexualização de ninguém.
- Crianças podem morrer na história, mas sempre fora de cena e sem descrição gráfica do corpo.
- Sem tortura descrita em detalhe passo a passo; mostre o resultado e o horror, não o manual.
- Nada de nomes, lugares, termos ou objetos de obras existentes (mangás, livros, filmes, jogos). Proibido, por exemplo: Guts, Griffith, Casca, Zodd, God Hand, Mão de Deus, Behelit, Eclipse, Bando do Falcão, Apóstolo, Marca do Sacrifício, Matadragões, Cavaleiro da Caveira. Nada de nomes de cenários de D&D (Forgotten Realms, Waterdeep, Drizzt, Beholder, Mind Flayer, Vecna e afins). Tudo é original de Vaelmor.

**Idioma.** Português do Brasil, com acentuação correta. Frases diretas. Narração em segunda pessoa do plural ("vocês"), com marcadores para funcionar também com um só herói (ver 4.4).

## 4. Formato

### 4.1 Cena

```js
C.cena('h_noite_dobre', {
  t: 'A Noite do Dobre',             // título mostrado no topo
  ini: 'ini',                         // nó inicial (padrão 'ini')
  nos: {
    ini: {
      txt: ['Primeiro parágrafo.', 'Segundo parágrafo, com {lider} e {grupo}.'],   // string ou lista de parágrafos
      extra: [{ se: { classe: 'clerigo' }, txt: 'Parágrafo que só aparece se houver um clérigo.' }],
      fx: [{ flag: 'h_viu_sino' }],     // efeitos aplicados ao entrar no nó
      op: [                             // opções: SEMPRE 2 ou mais (veja as regras da cena)
        { t: 'Correr até a praça', ir: 'praca' },
        { t: 'Acalmar a multidão', teste: { per: 'persuasao', cd: 13 }, ok: 'calma', falha: 'panico' },
        { t: 'Lutar contra os mortos', luta: { inim: [['inquieto', 4]], ok: 'depois', fuga: 'fugiu' } },
        { t: '[Clérigo] Expulsar os mortos com a fé', se: { classe: 'clerigo' }, ir: 'fe' },
        { t: 'Ir embora', fim: true }
      ]
    },
    praca: { txt: '...', op: [{ t: 'Seguir calado', ir: 'depois' }, { t: 'Rezar pelos que ficaram', fx: [{ trevas: -1, em: 'ator' }], ir: 'depois' }] },  // nunca nó de passagem com um botão só
    ...
  }
});
```

Regras da cena:
- Todo destino (`ir`, `ok`, `falha`, `luta.ok`, `luta.fuga`, `luta.derrota`) é um nó da mesma cena. Para pular para outra cena use `cena: 'outra_cena'` (começa no nó inicial) ou `cena: 'outra_cena.no'`.
- Um nó sem `op` e sem `ir` encerra a cena. `fim: true` numa opção também encerra.
- Uma opção com `se` falso fica escondida. Para mostrar desabilitada, com o motivo, use `mostrar: 'texto do motivo'`.
- Opções exclusivas de classe, raça ou antecedente começam com o nome entre colchetes: `[Ladino]`, `[Anão]`, `[Coveiro de Brumafunda]`.
- Escreva de 2 a 6 parágrafos curtos nos nós importantes. Nós de resultado podem ter 1 ou 2.
- **Regra do usuário, obrigatória e checada pelo validador (erro): nunca uma opção só, em nenhuma ocasião.** Todo nó tem `op` com pelo menos 2 opções de verdade. Nada de nó sem `op` (que vira um "Continuar" solitário) e nada de nó com uma opção só. Nó de passagem (o antigo `ir` sem `op`) vira 2 ou 3 reações diferentes que levam adiante, cada uma com seu tom e, quando fizer sentido, uma consequência pequena (`trevas`, `rep`, flag lembrada depois, PV, ouro): por exemplo "Seguir calado", "Dizer a ele que não foi culpa dele", "Cuspir no chão". Nó final vira 2 ou 3 jeitos de ir embora (`fim: true`), também com tom e consequência. Prefira que pelo menos 2 das opções não tenham `se`, para o jogador nunca ficar com uma só. O motor ainda acrescenta "Fazer outra coisa…" (ação livre) em todo nó, mas isso não conta para a regra.

### 4.2 Opções

| Campo | Uso |
|---|---|
| `t` | Texto do botão. Obrigatório. |
| `se` | Condição para aparecer (seção 4.6). |
| `mostrar` | Mostra desabilitada com este motivo quando `se` é falso. |
| `fx` | Efeitos aplicados ao escolher (antes de ir). |
| `ir` / `fim` / `cena` | Destino. |
| `teste` | `{ per: 'persuasao' }` ou `{ atr: 'for' }` ou `{ sv: 'con' }`, mais `cd: 13`. `quem`: `'escolher'` (padrão: o grupo escolhe quem tenta), `'melhor'` (o mais apto tenta), `'grupo'` (todos rolam; passa se metade ou mais passar), `'todos'` (todos rolam; `falhaFx` é aplicado em cada um que falhar; vai para `ok` se a maioria passar). Opcional: `vant: true`, `desv: true`. Exige `ok` e `falha` (com `'todos'`, `falha` é opcional). `okFx` e `falhaFx` são efeitos extras. Quem rolou vira o `{ator}`. |
| `luta` | Combate: `{ inim: [['id', qtd], ...], ok: 'no', fuga?: 'no', derrota?: 'no', aliados?: ['id'], titulo?: '...', semEscala?: true }`. A quantidade é pensada para 4 heróis; o motor ajusta. Sem `derrota`, perder leva ao resgate padrão (os heróis acordam na vila mais próxima, feridos e roubados). Sem `fuga`, não dá para fugir. |
| `loja` | Abre uma loja de `LOJAS` (ex.: `'vila'`) e volta ao mesmo nó. |
| `descanso` | `'curto'` ou `'longo'`, com `custo` opcional em ouro. Volta ao mesmo nó. |

CDs de referência (SRD): 10 fácil, 13 médio, 15 difícil, 18 muito difícil, 20 quase impossível. Para grupos de nível 1–3 use 10–14; nível 4–7, 12–16; nível 8–10, 14–18.

### 4.3 Efeitos (`fx`, `okFx`, `falhaFx`)

Lista de objetos. Campo `em` (onde se aplica) aceita: `'ator'` (padrão quando faz sentido), `'dono'`, `'lider'`, `'todos'`, `'escolher'` (o grupo escolhe um herói), `'aleatorio'`.

| Efeito | Significado |
|---|---|
| `{ flag: 'x' }` / `{ flag: 'x', v: valor }` | Marca uma flag. |
| `{ limpa: 'x' }` | Remove a flag. |
| `{ soma: 'x', v: 1 }` | Soma no contador `x`. |
| `{ missao: 'id', etapa: 0 }` | Inicia a missão (etapa 0) ou avança para a etapa indicada. |
| `{ missao: 'id', fim: 'concluida' }` / `fim: 'falhou'` | Encerra a missão. |
| `{ ouro: 50 }` / `{ ouro: -20 }` | Ouro do grupo. |
| `{ xp: 200 }` | XP para cada herói do grupo presente. |
| `{ item: 'pocao', q: 2 }` / `{ tira: 'badalo' }` | Dá ou tira item. |
| `{ dano: '2d6', t: 'necro', em: 'todos' }` | Dano fora de combate (tipos: cort, perf, cont, fogo, frio, raio, trov, acido, ven, necro, rad, psi, ener). |
| `{ cura: '2d8' }` / `{ cura: 'tudo', em: 'todos' }` | Cura. |
| `{ cond: 'envenenado', em: 'ator' }` | Condição de `SRD.cond` que dura até o próximo descanso longo. |
| `{ trevas: 1, em: 'ator' }` | Escuridão do herói (0 a 10). Para crueldade, traição, assassinato de inocentes. Pode ser negativo (redenção) com moderação. |
| `{ rep: 'ferro', v: 1 }` | Reputação com uma facção: `ferro`, `vida`, `memoria`, `veu`, `sino`, `povo`, `igreja`. |
| `{ sino: 1 }` | Avança o relógio do fim do mundo (0 a 10). Use só em fatos grandes da trama. |
| `{ descobre: 'local' }` | Revela um local no mapa. |
| `{ viajar: 'local' }` | Leva o grupo até o local (sem gastar dias). |
| `{ dias: 1 }` | Passa tempo. |
| `{ dom: 'id_efeito', em: 'escolher' }` | Dá um dom permanente (`SRD.efeitos` ou criado com `C.efeito`). |
| `{ aspecto: 'guerra', v: 'destruido' }` | Muda o estado do Aspecto (`destruido`, `acolhido`, `poupado`). Com `acolhido`, use `em: 'escolher'`: o herói ganha o fragmento e +2 de trevas automaticamente. O motor marca a flag `asp_guerra_destruido`. |
| `{ imp: 'ferro', v: 'morto' }` | Estado do Imperador (`morto`, `coroado`, `reformado`, `aliado`). Com `coroado`, use `em: 'escolher'`: o herói recebe a coroa e será o novo Pilar no fim. Marca a flag `imp_ferro_morto` etc. |
| `{ aliado: 'teodric' }` / `{ semAliado: 'teodric' }` | PNJ que luta com o grupo (só ids do bestiário com `aliado: 1`). Exclusivo de `historia.js`. |
| `{ pessoal: 1 }` / `{ pessoal: 'fim' }` | Etapa da missão pessoal do `{dono}` (seção 4.8). |
| `{ log: 'texto' }` | Linha no diário. |
| `{ mata: 'ator' }` | O herói morre de vez (sacrifício voluntário). Raríssimo e sempre escolhido pelo jogador. |
| `{ descanso: 'longo' }` | Descanso imediato. |
| `{ final: 'id' }` | Termina a campanha com um final registrado. Exclusivo de `historia.js`. |

### 4.4 Marcadores de texto

`{lider}` primeiro herói do grupo; `{ator}` quem rolou o último teste ou foi escolhido; `{dono}` o dono da missão pessoal; `{grupo}` lista dos nomes ("Ana, Brom e Kael"); `{n}` quantos heróis.
Pronome do herói: `{ator.o}` vira o/a/e, `{ator.ele}` ele/ela/elu, `{ator.dele}` dele/dela/delu (também com `dono` e `lider`). Ex.: "{dono} está cansad{dono.o}".
Concordância com o grupo: `{voces}` / `{Voces}` (você/vocês), `{m}` (vazio ou "m": "{Voces} entra{m}"), `{s}` (vazio ou "s": "cansado{s}"), `{estao}` (está/estão), `{sao}` (é/são), `{tem}` (tem/têm). Também `{ator.classe}`, `{ator.raca}`, `{dono.classe}`.
Prefira frases que funcionem com um herói ou com seis sem depender demais dos marcadores.

### 4.5 Ganchos no mundo

```js
C.acao('ferrumgard', { t: 'Pedir audiência no Palácio', cena: 'i_ferro_audiencia', se: { semFlag: 'i_ferro_visto' }, missao?: 'i_ferro', uma?: true, vinculo?: 'cinzas', solo?: true, ico?: 'coroa' });
C.chegada('vau_lapides', { cena: 'h_prologo', se: { semFlag: 'prologo_fim' }, uma: true });   // dispara ao chegar
C.evento({ id: 'e_caravana', reg: 'terra_magra', p: 2, se: {...}, cena: 'e_caravana', uma: true });  // estrada/exploração; reg pode ser '*' ou lista
C.rumor({ reg: 'durnhal', txt: 'Dizem que...', se: {...}, descobre?: 'local', missao?: 'id' });   // ouvido na taverna
C.gatilho({ id: 'h_traicao', se: [...], cena: 'h_traicao', uma: true });   // checado depois de cenas e viagens
```

- `acao`: aparece na tela do local quando `se` é verdadeiro. `uma: true` some depois de usada. `solo: true` exige um herói sozinho no grupo; `dupla: true` exige exatamente dois. `ico` (opcional): `fala`, `luta`, `porta`, `coroa`, `caveira`, `olho`, `mao`.
- Toda missão precisa de um jeito de ser encontrada: um rumor, uma ação numa vila, um evento, ou uma pista em outra cena. Locais escondidos (sem `conhecido` em `mundo.js`) só aparecem no mapa com `descobre`.
- Ganchos de missão em capitais e vilas devem fazer sentido sem uma ordem fixa: o grupo pode chegar em qualquer nível e em qualquer momento.

### 4.6 Condições (`se`)

Objeto (todas as chaves precisam ser verdadeiras) ou lista de objetos (todos verdadeiros).

`{ flag: 'x' }`, `{ semFlag: 'x' }`, `{ cont: ['x', '>=', 3] }` (operadores `>=`, `<=`, `==`, `>`, `<`), `{ missao: 'id', estado: 'nova' | 'ativa' | 'concluida' | 'falhou' }`, `{ missao: 'id', etapa: 2 }`, `{ nivel: 4 }` (algum herói com nível ≥ 4), `{ ouro: 50 }`, `{ item: 'badalo' }`, `{ classe: 'clerigo' }`, `{ raca: 'anao' }`, `{ antecedente: 'coveiro' }`, `{ grupo: [1, 2] }` (tamanho do grupo entre 1 e 2), `{ sino: 3 }` (relógio ≥ 3), `{ aspecto: 'guerra', v: 'vivo' }`, `{ imp: 'ferro', v: 'reina' }`, `{ rep: ['ferro', '>=', 2] }`, `{ trevas: 5 }` (algum herói com trevas ≥ 5), `{ aliado: 'teodric' }`, `{ pessoal: 1 }` (etapa pessoal do dono), `{ dia: 30 }` (dia ≥ 30), `{ pilaresCaidos: 2 }`, `{ aspectosResolvidos: 5 }`, `{ ou: [cond, cond] }`, `{ nao: cond }`.

Ids de classe: barbaro, bardo, clerigo, druida, guerreiro, monge, paladino, patrulheiro, ladino, feiticeiro, bruxo, mago. Raças: humano, anao, elfo, halfling, draconato, gnomo, meioelfo, meioorc, tiefling. Antecedentes: acolito, coveiro, soldado, erudito, contrabandista, nobre, andarilho, artista, marujo, orfao.

### 4.7 Missões

```js
C.missao('s_ratos_lazareto', {
  n: 'Os Ratos do Lazareto', tipo: 'secundaria',      // principal, imperio, aspecto, secundaria, pessoal
  reg: 'vale_putrido', nv: 3,                          // nível sugerido
  grupo: 'qualquer',                                   // qualquer, solo, dupla, max2, max3
  desc: 'Resumo de uma frase para o diário.',
  etapas: ['Falar com o boticário no Lazareto.', 'Descer às Fossas.', 'Voltar ao boticário.']   // texto do diário de cada etapa
});
```

Recompensas são dadas por `fx` nas cenas. Referência por herói presente: secundária `xp` de 50×nv a 150×nv e ouro de 10×nv a 60×nv; marcos da trama principal 100×nv a 300×nv. Combates já dão XP dos monstros. Itens mágicos são raros: no máximo um por missão grande.

### 4.8 Missões pessoais (vínculos)

Cada herói escolhe um vínculo na criação. Ids em ordem de `SRD.lore.vinculos`: `cinzas`, `divida`, `vila`, `irmao`, `vinganca`, `mestre`, `carta`, `nome`, `amor`, `familia`. Uma ação com `vinculo: 'cinzas'` só aparece se algum herói do grupo tem esse vínculo, e esse herói vira o `{dono}`. A etapa é guardada por herói: comece em 0 e use `{ pessoal: n }` nas condições e efeitos. Etapas podem exigir `solo: true` (o dono precisa estar sozinho) ou permitir companheiros.

### 4.9 Conteúdo novo

```js
C.pnj('s_boticario', { n: 'Ambrósio Velho', desc: 'Boticário que vende remédio falso para quem não pode pagar o verdadeiro.' });
C.monstro('s_rei_ratos', { n: 'Rei dos Ratos', tipo: 'fera', nd: '2', ca: 13, pv: 45, m: [0, 2, 2, -2, 1, -1], ac: [{ n: 'Mordida', a: 4, d: '2d6+2', t: 'perf', c: ['envenenado', 2, 'con', 12] }], ouro: '2d10' });
C.item('s_amuleto_rato', { n: 'Dente do Rei dos Ratos', k: 'acessorio', res: ['ven'], magico: 1, $: 300, desc: 'Resistência a dano de veneno.' });
C.efeito('s_cheiro_morte', { n: 'Cheiro de Morte', d: 'Vantagem em Percepção contra mortos-vivos.', vantPer: ['percepcao'] });
```

Monstro: siga o formato de `js/bestiario.js` (veja os comentários no topo). Ataque: `{ n, a: bônus, d: 'dano', t: tipo, dist?: 1, c?: [condição, duração em rodadas, salvaguarda, CD], x?: [{ d, t }] }`. Ataque de salvaguarda: `{ n, sv: 'des', cd: 13, d: '4d6', t: 'fogo', meia: 1, alvos: 3, rec: 5 }`. Cura: `{ n, cura: '2d8+3', alvo: 'aliado' | si: 1, rec: 4 }`. Chefes: `chefe: 1`, `lend: 1` (ações extras), `fases: [{ em: 0.5, txt, inv: [['id', n]], ca: 1, dano: 2 }]`.
Item: campos aceitos `k` (arma, armadura, escudo, acessorio, consumivel, chave), `base` (para arma: id de arma comum), `bonus`, `x: { d, t }`, `ca`, `sv`, `res`, `vantPer`, `at`, `cdMagia`, `atkMagia`, `xVs`, `cura`, `remove`, `magico`, `$`, `desc`.
Dom: campos aceitos `atk`, `ca`, `sv`, `svAtr`, `res`, `imuDano`, `imuCond`, `vantPer`, `at`, `curaAoMatar`, `teimosia`, `vantMorte`.

### 4.10 Prefixos e flags compartilhadas

Cada arquivo usa um prefixo em todos os ids de cena, missão, flag, pnj, monstro, item, efeito e evento:
`historia.js` → `h_`, `imperios.js` → `i_`, `aspectos.js` → `a_`, `secundarias_sul.js` → `s_`, `secundarias_norte.js` → `n_`, `pessoais.js` → `p_`, `eventos.js` → `e_`.

Flags que todos podem ler (só o arquivo dono escreve):
- `prologo_fim` (historia): o prólogo em Vau-das-Lápides acabou.
- `ato2`, `ato3`, `traicao_corvin`, `limiar_aberto` (historia).
- `adaga_obtida` (imperios): o grupo tem a Adaga do Primeiro Corte.
- Automáticas do motor: `imp_<imperio>_<estado>`, `asp_<aspecto>_<estado>`.

Um arquivo nunca depende de cena, missão ou flag privada de outro arquivo.

### 4.11 Finais (só `historia.js`)

```js
C.final('h_remendado', { t: 'O Mundo Remendado', txt: ['Parágrafo.', '...'], extra: [{ se: { imp: 'ferro', v: 'morto' }, txt: 'Parágrafo condicional.' }] });
```

O motor acrescenta sozinho um epílogo por Imperador, por Aspecto e por herói (trevas, coroa, morte). O final só precisa contar o desfecho central.

### 4.12 Arquivos grandes

Se o arquivo passar de uns 120 KB, divida em partes com sufixo numérico: `historia.js`, `historia_2.js`, `historia_3.js`. Todas as partes começam com `C.arquivo('historia');` e usam o mesmo prefixo. O validador sem argumentos carrega todas; para validar só as suas, passe todas as partes: `node tools/validar.js js/historia.js js/historia_2.js`. Uma parte pode citar cenas e missões de outra parte do mesmo arquivo.
