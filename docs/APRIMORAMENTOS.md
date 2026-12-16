# Aprimoramentos de classe e o que faltava do SRD

Dois pedidos: as classes sobem de nível de um jeito mais completo (o que o SRD 5.1 dá até o 10º nível e o motor ainda não tinha) e, nos níveis 3, 6 e 9, cada herói escolhe um **aprimoramento** pequeno da própria classe. Nada em demasia: cada aprimoramento é um degrau (um uso a mais, um espaço de magia de 1º círculo, um pouco de cura, de PV ou de dano num efeito que já existe), nunca um poder novo. Este documento diz o que entrou, por quê, e quanto pesa, medido por `node tools/teste_aprimoramentos.js`.

| Arquivo | O que tem |
|---|---|
| `js/aprimoramentos.js` | `APR`: as trilhas por classe, as escolhas do SRD, as pendências de saves antigos, os ganchos no motor (recursos, espaços, PV, CA, salvaguardas, perícias, dano, cura, ações novas) e na interface (subida de nível e ficha) |
| `js/combate.js` | Dois ganchos de uma linha: `CB.esperaComando` (o turno da sombra espera a interface) e `CB.vantSv` (vantagem vinda de módulo, para o Contraencanto) |
| `js/necromante.js`, `js/necromante_2.js` | O turno da sombra comandado pelo jogador e os três aprimoramentos da Necromante |
| `tools/ordem.js` | `aprimoramentos` logo depois de `necromante` em `MODULOS` |
| `tools/teste_aprimoramentos.js` | O teste: estrutura, aplicação, saves antigos, SRD e equilíbrio |
| `tools/teste_necromante.js` | O teste da classe, agora com o turno da sombra |
| `tools/olhar_necromante.py` | As prévias em `tmp_olhar/necromante/` |

## 1. A regra

- Nos níveis **3, 6 e 9**, o herói escolhe **uma** das trilhas da sua classe (duas ou três). A escolha acontece na tela de subida de nível, junto com o resto; o botão Confirmar só libera depois dela.
- Cada trilha pode ser escolhida **no máximo duas vezes** (algumas, uma vez só: a Aura mais Firme do paladino e as Escamas mais Duras do feiticeiro). Assim, em qualquer caminho, cada marco tem **duas ou três opções**, nunca uma só (o teste percorre todos os caminhos de todas as classes).
- Trilhas com nível mínimo só aparecem dali em diante (Corpo Inteiro do monge, Aura mais Firme do paladino e Sorte Dupla do bruxo, no 6º).
- Tudo aparece na ficha, na seção **Aprimoramentos e escolhas**, em linguagem de jogador.
- O que dá para ver na ficha muda na hora da escolha (um uso a mais já entra no recurso; o espaço novo já está livre; o Couro já soma os PV).

### Saves antigos

Quem já passou do 3º, 6º ou 9º nível sem escolher (saves de antes, ou herói que entrou no meio da crônica com `autoNivel`) ganha a escolha **pendente**: ela aparece em destaque no topo da ficha (escolhe e grava na hora) e também na próxima subida de nível, junto com a escolha nova. Vale o mesmo para as escolhas do SRD que entraram agora (a terra do druida, as invocações do bruxo, os Segredos Mágicos do bardo, o Inimigo Favorito do patrulheiro e o truque a mais do druida).

## 2. Auditoria: o SRD 5.1 até o 10º nível contra o motor

Conferi classe por classe o que o SRD 5.1 dá do 1º ao 10º nível contra o que o motor fazia (no código, não só no texto da ficha). O que já estava certo: bônus de proficiência, Ataque Extra no 5º (bárbaro, guerreiro, monge, paladino, patrulheiro; o bruxo da Lâmina pela Lâmina Sedenta), Ataque Furtivo crescendo (1d6 a cada dois níveis), usos de Fúria (2, 3 no 3º, 4 no 6º) e o dano dela (+2, +3 no 9º), Surto de Ação, Retomar o Fôlego, Indomável, Crítico Aprimorado, ki igual ao nível, Artes Marciais (1d4, 1d6 no 5º), Golpe Atordoante, Evasão, Esquiva Sobrenatural, Cura pelas Mãos, Destruição Divina, as três auras do paladino, Canalizar Divindade (1, 2 no 6º), Destruir Mortos-Vivos, Golpe Divino, Intervenção Divina, Forma Selvagem por nível, espaços de magia (completa, meia e de pacto), truques e magias conhecidas, dados de Inspiração (d6, d8, d10), Canção de Descanso, Fonte de Inspiração, Fonte de Magia e Metamagia, Truque Potente e Evocação Potencializada.

O que faltava, e foi implementado primeiro (é o "aprimoramento canônico"):

| Classe | Nível | Característica do SRD | Como estava | Como ficou |
|---|---|---|---|---|
| Bárbaro | 6 | Fúria Irracional | só o texto | em fúria, imune a amedrontado e dominado; entrar em fúria encerra os dois |
| Bárbaro | 10 | Presença Intimidante | só o texto ("assusta até os mortos") | ação: um inimigo faz SAB (CD 8 + proficiência + CAR) ou fica amedrontado até o fim do seu próximo turno; quem resiste não se assusta mais nesta luta |
| Bardo | 3 | Palavras Cortantes (Colégio do Conhecimento) | não existia | reação, uma por rodada: quando um inimigo acerta alguém do grupo por pouco, o bardo gasta uma Inspiração e tira o dado do ataque (pode virar erro) |
| Bardo | 6 | Contraencanto | texto passivo, sem efeito | ação, como no SRD: até o fim do próximo turno do bardo, o grupo tem vantagem nas salvaguardas contra medo e domínio |
| Bardo | 6 | Segredos Mágicos Adicionais | não existia | duas magias de qualquer classe, fora do limite de conhecidas |
| Bardo | 10 | Segredos Mágicos | não existia | as duas magias novas do 10º podem ser de qualquer classe |
| Druida | 2 | Truque adicional (Círculo da Terra) | a tabela não tinha | a tabela de truques do druida passa a 2, 3, 3, 4, ... 5 |
| Druida | 2 | Recuperação Natural | o recurso existia, mas nada o usava | no descanso curto, uma vez por descanso longo, recupera espaços com círculos somados até metade do nível |
| Druida | 3, 5, 7, 9 | Magias do Círculo | não existia | no 3º escolhe a terra (Ártico, Floresta, Montanha, Deserto ou Pradaria); as magias da lista do SRD que o jogo tem ficam sempre preparadas |
| Mago | 1 | Recuperação Arcana | o recurso só aparecia no 2º e nada o usava | desde o 1º; recupera de fato no descanso curto (círculos somados até metade do nível, nenhum acima do 5º) |
| Monge | 3 | Desviar Projéteis | não existia | reação, uma por rodada: ataque à distância com arma física perde 1d10 + DES + nível de dano |
| Monge | 7 | Mente Tranquila | só o texto | ação: encerra amedrontado (ou dominado) em si |
| Paladino | 3 | Expulsar o Profano (Juramento de Devoção) | não existia | Canalizar Divindade: mortos-vivos e corruptores fazem SAB ou ficam expulsos |
| Paladino | 3 | Arma Sagrada conta como mágica | só o bônus no ataque | a arma também conta como mágica (passa resistência a dano físico) |
| Paladino | 5 | Magias do Juramento | não existia | Restauração Menor sempre preparada (das magias de Devoção, a única que o jogo tem) |
| Bruxo | 5, 7, 9 | Invocações Místicas (a 3ª, 4ª e 5ª) | só as duas do 2º e a Lâmina Sedenta | à escolha: Vigor Ínfero (1d4 + 4 PV temporários no começo de cada luta), Influência Enganadora (Enganação e Persuasão), Olhos do Guardião das Runas, Visão Mística e, no 9º, Sussurros do Túmulo e Passo Ascendente; com a Lâmina, a 3ª é a Lâmina Sedenta |
| Patrulheiro | 6 | Inimigo Favorito e Explorador Natural melhoram | não existia | mais um inimigo favorito à escolha (e o texto do terreno a mais no 6º e no 10º) |

Fora do escopo (não pesam no jogo abstrato): o idioma do Inimigo Favorito, Escalada do Ladrão, Passo da Terra, Queda Lenta e a resistência por ponto de feitiçaria da Afinidade Elemental. As listas de magia do círculo e do juramento só incluem as magias que o motor já tem; as outras do SRD ficam para quando existirem.

## 3. Os aprimoramentos, por classe

Cada linha: a trilha e o que ela dá **por escolha** (duas escolhas dobram o efeito, salvo indicação).

| Classe | Trilhas |
|---|---|
| Bárbaro | **Fúria que Não Acaba**: +1 uso de Fúria · **Couro de Cicatrizes**: +1 PV máximo por nível · **Rosnado de Guerra**: ao entrar em Fúria, PV temporários = metade do nível |
| Bardo | **Mais uma Inspiração**: +1 uso · **Canção mais Farta**: +2 PV a quem gastar dado de vida na Canção de Descanso · **Fôlego de Palco**: +1 espaço de 1º círculo |
| Clérigo | **Discípulo mais Fiel**: magias de cura restauram +1 PV por alvo · **Fé que Queima**: +1 na CD de Expulsar Mortos-Vivos · **Reza Guardada**: +1 espaço de 1º círculo |
| Druida | **Mais uma Forma**: +1 uso de Forma Selvagem · **Fera mais Robusta**: a forma ganha PV = metade do nível · **Seiva Guardada**: +1 espaço de 1º círculo |
| Guerreiro | **Mais um Fôlego**: +1 uso de Retomar o Fôlego · **Couro de Veterano**: +1 PV máximo por nível · **Pé Firme**: +1 nas salvaguardas de FOR e CON |
| Monge | **Mais Ki**: +1 ponto · **Mão mais Firme**: +1 na CD da Mão Aberta e do Golpe Atordoante · **Corpo Inteiro** (6º+): a Integridade Corporal cura mais 1 × nível |
| Paladino | **Mãos mais Fundas**: +1 × nível na Cura pelas Mãos · **Voto Guardado**: +1 espaço de 1º círculo · **Aura mais Firme** (6º+, uma vez): +1 na Aura de Proteção |
| Patrulheiro | **Marca mais Funda**: +1 de dano por acerto na Marca do Caçador · **Olho no Ferido**: +2 no Matador de Colossos · **Trilha Guardada**: +1 espaço de 1º círculo |
| Ladino | **Golpe Preciso**: +2 quando o Ataque Furtivo acerta · **Sombra Rápida**: +2 em Furtividade · **Dedos Leves**: +2 em Prestidigitação e Enganação |
| Feiticeiro | **Sangue que Ferve**: +1 ponto de feitiçaria · **Escamas mais Duras** (uma vez): +1 na CA sem armadura · **Fonte Guardada**: +1 espaço de 1º círculo |
| Bruxo | **Rajada mais Funda**: +1 de dano por feixe da Rajada Mística · **Bênção mais Farta**: +2 PV temporários na Bênção do Obscuro · **Sorte Dupla** (6º+): +1 uso de Sorte do Próprio Obscuro |
| Mago | **Truques Afiados**: +1 de dano por alvo nos truques · **Caderno Extra**: +1 espaço de 1º círculo · **Recuperação mais Funda**: +1 círculo na Recuperação Arcana |
| Necromante | **Mais um Espaço na Procissão**: +1 de ND guardado (no 3º ou no 6º); no 9º, +1 sombra em campo, uma vez · **Sombras mais Firmes**: +10% de PV nas sombras · **Colheita mais Segura**: +2 no teste de Colher a Sombra |

A Necromante continua presa ao que o cabeçalho de `js/necromante.js` manda: nenhum aprimoramento mexe no TETO de ND da colheita, no ND somado em campo (a sombra a mais do 9º cabe no mesmo teto), no NUNCA (chefes, Aspectos, Imperadores, invocados, o que nunca foi carne) nem nos PROIBIDOS (criança nunca vira sombra).

## 4. O turno das sombras

Cada sombra da Procissão tem iniciativa e turno próprios, como antes, mas agora quem age por ela é o jogador dono da necromante. No turno dela, a tela de combate mostra "Turno de *sombra* (sombra de *necromante*)" e os comandos: **Atacar** (a rotina de ataques dela, no alvo escolhido com a mesma seleção dos heróis), os outros ataques comuns e as **habilidades** dela (as de recarga só quando têm fôlego), **Esquivar**, **Proteger** a necromante (a sombra se põe na frente: o primeiro golpe de inimigo que acertar a necromante até o próximo turno da sombra cai nela, inteiro, com os efeitos, pela mesma regra da Mortalha) e **Passar**.

- O Apontar o Morto continua valendo: com um inimigo apontado, o Atacar vai direto nele, com vantagem. O Passo da Sombra, a Mortalha, a Vigília e o Cortejo (que faz as sombras agirem fora da vez pela IA) seguem iguais.
- Na ficha e no próprio turno da sombra há a opção **Sombras agem sozinhas**: aí a IA volta a agir por elas, como antes. O padrão é o comando manual.
- Se a necromante estiver incapacitada, a sombra age sozinha naquele turno; se a necromante cair, a Procissão se recolhe (a regra de sempre).
- Para a mesa online: durante o turno da sombra, `G.combate.sombraVez` guarda o uid da sombra e `G.combate.aguardando` o id da necromante dona (quem dá a ordem). `NEC.donoDe(m)` devolve o id da dona (ou `null`), e `NEC.vezSombra()` a sombra da vez.

## 5. Equilíbrio medido

Os números saem de `node tools/teste_aprimoramentos.js --rep 200 --classe-rep 40` (15/12/2026, semente 20261215).

**Como se mede.** Uma **jornada** são três lutas orçadas seguidas (`GER.encontroOrcado`, a dificuldade "difícil" do jogo, sem escalonamento extra), com um descanso curto depois da segunda: assim pesa o que se gasta por descanso longo (Fúria, espaços, Cura pelas Mãos). Quatro heróis sorteados de qualquer classe, aprimoramentos sorteados; a Necromante leva uma Procissão típica do nível e deixa as sombras agirem sozinhas (a IA de antes, para comparar). Cada jornada roda **duas vezes**, sem e com os aprimoramentos, com os mesmos heróis, os mesmos encontros e a mesma semente de dados (o par só diverge quando um aprimoramento muda alguma coisa). O autoplay é o do `tools/smoke.js`, com a Forma Selvagem e as ações da Necromante; ele não usa a Fonte de Magia nem as ações novas (Presença, Contraencanto), então os números tendem a ficar um pouco abaixo do que um jogador tira.

**Ganho por aprimoramento** = a diferença do grupo ÷ quantos aprimoramentos o grupo tem (4 heróis × 1, 2 ou 3), com ± 2 erros-padrão das diferenças pareadas. A meta: poucos pontos percentuais por aprimoramento (o teste usa 6 e só falha se o ganho passar disso além do ruído).

### Por nível (grupo de 4, todos com os aprimoramentos do nível)

| Nível | Aprimoramentos no grupo | Jornadas vencidas (sem → com) | Lutas vencidas de 3 | Dano por luta | PV no fim da jornada | Grupo inteiro | Por aprimoramento |
|---|---|---|---|---|---|---|---|
| 3º | 4 | 36,0% → 44,0% | 1,84 → 1,98 | 95,6 → 96,2 | 23,3% → 29,0% | +8,0 ± 5,0 pp | **+2,0 ± 1,3 pp** de vitória · dano +0,2% ± 0,6 |
| 6º | 8 | 28,5% → 28,5% | 1,54 → 1,59 | 151,6 → 148,7 | 16,2% → 18,3% | +0,0 ± 4,7 pp | **+0,0 ± 0,6 pp** · dano −0,2% ± 0,3 |
| 9º | 12 | 77,0% → 84,0% | 2,62 → 2,71 | 211,2 → 211,5 | 55,1% → 63,0% | +7,0 ± 5,0 pp | **+0,6 ± 0,4 pp** · dano +0,0% ± 0,1 |

Leitura: o ganho vem quase todo de **aguentar mais** (PV no fim da jornada sobe de 2 a 8 pontos), não de bater mais (o dano por luta não se mexe). O 3º nível é onde um uso a mais pesa mais (3 Fúrias viram 4, 3 pontos de ki viram 4), e mesmo ali cada aprimoramento rende uns 2 pontos de vitória. Duas jornadas a cada cem viram vitória por herói aprimorado: é "um pouco melhor", não outra classe.

### Por classe, no 9º (um herói com três aprimoramentos, os outros três sem)

| Classe | Jornadas vencidas (sem → com) | Dano do herói por luta (sem → com) | Por aprimoramento |
|---|---|---|---|
| Bárbaro | 90,0% → 87,5% | 71,3 → 73,2 | −0,8 ± 1,7 pp · dano +0,8% ± 2,2 |
| Bardo | 70,0% → 75,0% | 16,5 → 15,1 | +1,7 ± 4,1 pp · dano −2,8% ± 3,5 |
| Clérigo | 82,5% → 90,0% | 44,7 → 45,3 | +2,5 ± 4,4 pp · dano +0,5% ± 2,3 |
| Druida | 85,0% → 90,0% | 34,4 → 36,9 | +1,7 ± 3,3 pp · dano +2,4% ± 4,4 |
| Guerreiro | 75,0% → 77,5% | 49,5 → 50,8 | +0,8 ± 2,9 pp · dano +0,8% ± 1,7 |
| Monge | 80,0% → 87,5% | 72,4 → 74,4 | +2,5 ± 3,7 pp · dano +0,9% ± 1,4 |
| Paladino | 82,5% → 82,5% | 46,7 → 49,7 | +0,0 ± 3,4 pp · dano +2,1% ± 2,8 |
| Patrulheiro | 85,0% → 82,5% | 48,5 → 49,1 | −0,8 ± 1,7 pp · dano +0,4% ± 1,6 |
| Ladino | 80,0% → 82,5% | 68,7 → 70,4 | +0,8 ± 1,7 pp · dano +0,8% ± 1,2 |
| Feiticeiro | 72,5% → 72,5% | 57,2 → 56,5 | +0,0 pp · dano −0,4% ± 0,8 |
| Bruxo | 60,0% → 62,5% | 43,7 → 44,6 | +0,8 ± 1,7 pp · dano +0,7% ± 1,3 |
| Mago | 67,5% → 67,5% | 47,4 → 47,5 | +0,0 pp · dano +0,0% ± 0,1 |
| Necromante | 92,5% → 87,5% | 78,4 → 81,3 | −1,7 ± 2,3 pp · dano +1,2% ± 1,8 |

Média do dano a mais por aprimoramento entre as classes: **+0,6% ± 0,7**; o maior, +2,4% (druida, Fera mais Robusta e Mais uma Forma). Nenhuma classe passa de 2,5 pontos de vitória por aprimoramento, e todas ficam dentro do ruído de zero. Os aprimoramentos de mago e feiticeiro quase não aparecem porque o autoplay conjura sempre no maior círculo (o espaço de 1º a mais sobra) e não usa a Fonte de Magia; com um jogador, rendem um pouco mais, na mesma ordem dos outros.

### O que ficou de fora de propósito

- Nada de +1 em ataque, +1 dado de dano, Ataque Extra, crítico maior, Surto de Ação a mais ou espaço de círculo alto: são degraus que o SRD dá só em níveis bem acima do 10º.
- Nenhuma trilha empilha mais de duas vezes; as que mexem em CA ou aura só uma vez.
- A Necromante não ganha teto de ND nem sombras de chefe, e a sombra a mais do 9º cabe no mesmo ND somado em campo, então o peso da Procissão no escalonamento (`NEC.pesoPlano`) não sobe.

## 6. Testes

- `node tools/teste_aprimoramentos.js` (sem `--rep`, roda 40 jornadas por nível e 12 por classe, em uns três minutos; `--sem-equilibrio` pula a simulação).
- `node tools/teste_necromante.js` (`--sem-balanco` pula o mini-balanço antigo).
- `node tools/smoke.js`, `node tools/smoke.js --cenas`, `node tools/validar.js`, `node tools/teste_economia.js`.
- Prévias: `py -3 tools/olhar_necromante.py` e `py -3 tools/galeria.py --nao-abrir`.
