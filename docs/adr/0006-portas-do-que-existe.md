# ADR 0006 — As portas descrevem o que existe, e as fontes só leem o mundo por elas

- Status: aceito, em 15/12/2026.
- Contexto: a porta de dados escrita antes da implementação (MUNDO.md §3.1) não dava conta do mundo real. Ela não listava as comarcas (sem isso a árvore não sabe os filhos de uma região), não expunha o Mundo de Baixo do Compêndio (`REINOS_BAIXO`, com as cidades e as sociedades, de que o estrato `abismo` precisa) e não deixava conferir o bestiário nem as lojas. Além disso, a tabela do §2 deixava as fontes lerem os globais do mundo direto, o que as tornava impossíveis de testar com um mundo falso e criava uma segunda via de acesso aos dados, paralela à porta.

## Decisão
1. A porta de dados ganha `comarcas()`, obrigatória, e quatro extensões opcionais: `baixo()` (o `REINOS_BAIXO` inteiro, com `cidades` e `sociedades` em objeto), `cidadeBaixoDe(localId)` (o `REINOS_util.cidadeDe` do Compêndio), `monstro(id)` e `loja(id)`. Quem usa uma extensão confere se ela existe.
2. Entra uma porta de estado, `{ obter() → G.amb, dia() }`, e uma semente da partida, `semente()`. O adaptador de save é quem implementa a porta de estado (cria e migra `G.amb`). O núcleo só lê e escreve no objeto que recebe.
3. As fontes (`js/mundo_fontes.js`) leem o mundo **só** pela porta (`base.dados`, ou `AMB.dados()`). O teste de arquitetura proíbe nelas qualquer global do mundo ou da UI. A tabela do §2 foi apertada no mesmo sentido.

## Alternativas
1. **Manter a porta mínima e ler o resto pelos globais nas fontes.** Dá menos código na raiz, mas a fonte gerada passa a depender de `LOCAIS`, `REINOS_BAIXO` e `BEST` diretamente: não roda no mundo falso, e um campo novo do Compêndio vaza para o motor sem passar por nenhum contrato.
2. **Uma porta por fonte de dados** (porta de reinos, porta de culturas...). É mais granular, mas a raiz ficaria cheia de objetos de uma função só, e o núcleo teria de verificar cinco formas em vez de uma.

## Consequências
- Boas:
  - a fonte gerada é testável com qualquer mundo que cumpra a porta;
  - o que o motor usa do Compêndio está escrito num lugar só (a raiz);
  - o teste de arquitetura vira uma regra simples: as fontes só referenciam `AMB`.
- Ruins:
  - a porta devolve os objetos crus (`LOCAIS[id]`, `COMARCAS[id]`), então uma mudança de formato no Compêndio ainda quebra a geração. A mitigação é a geração na defensiva (todo campo opcional) e o `tools/validar_ambientes.js`, que percorre o mundo inteiro;
  - `baixo()` devolve o `REINOS_BAIXO` inteiro, inclusive o que é de bastidor (`segredos`, `interesses`). A regra de não usar bastidor fica na fonte, que só lê `n`, `desc`, `ambiente`, `mercado`, `lugares`, `perigo`, os sinais e o líder (sem `segredo`), e pula as sociedades marcadas `provisorio`. A sociedade que tem cenas próprias na trama (a da Luz Tripla) aparece no gerado só velada, sem nome nem rito (tabela `VELADAS`, ADR 0010).
