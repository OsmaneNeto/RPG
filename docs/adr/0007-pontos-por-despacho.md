# ADR 0007 — Pontos de ambiente: um DSL de destino único, executado por tabela de despacho sobre o motor de cenas

- Status: aceito, em 15/12/2026.
- Contexto: o MUNDO.md dizia que os pontos usam "o DSL de opção das cenas", mas no DSL de cena `ok`, `falha` e `ir` são ids de nó, e um ambiente não tem nós. O conteúdo autoral também não pode criar cena (o arquivo `amb_*.js` só chama `AMB.registrar`). Era preciso um jeito de escrever "forçar a grade do ossuário, Atletismo CD 13, deu certo / deu errado" num ponto só, sem tela nova e sem duplicar a mecânica de teste, de luta, de quem paga e de quem recebe.

## Decisão
- Um ponto tem um destino só: `txt` (olhar), `teste` (+ `ok` e `falha` como `{ txt, fx }`), `luta`, `ir` (outro ambiente), `cena`, `loja`, `descanso` ou `acao` (uma das ações da tela de lugar: masmorra, estalagem, rumores, templo, quadro, explorar, acampar, descanso curto). Efeitos (`fx`) e condições (`se`, `mostrar`) são os do jogo. Os destinos válidos ficam numa lista do núcleo (`AMB.DESTINOS_PONTO`), e o validador os confere.
- O adaptador executa por uma tabela de despacho (`AMB_ADAPT.PONTOS.DESTINO`), sem `if` por tipo. Teste, luta e ponto com custo viram uma **cena dinâmica** de duas opções (`CENA.dinamica`), que já sabe escolher quem tenta, rolar, cobrar e lutar. O olhar sem efeito vira um relato na própria tela, sem trocar de tela.
- Ponto `uma: 1` fica em `G.amb.feitos`, e entrar depois de um teste de acesso usa o efeito interno `amb_ir` (em `INTERNOS`).

## Alternativas
1. **Uma tela própria de ponto**, com dados, cobrança e luta reimplementados. Seria mais controle visual, mas duplicaria a mecânica que mais muda no jogo (testes, bolsos, combate).
2. **Deixar o conteúdo criar cenas** (`C.cena(...)` nos arquivos de ambiente). É mais expressivo, mas quebra a regra de dependência do conteúdo autoral e espalha ids de cena pelos arquivos de reino.

## Consequências
- Boas:
  - um ponto se escreve numa linha e é validado como dado;
  - todo ponto de teste ou de luta tem as duas opções que o usuário exige, por construção;
  - destino novo é uma entrada na tabela.
- Ruins:
  - ponto de vários passos (uma pequena aventura) não cabe no DSL: precisa de uma cena de verdade e de `cena:`;
  - as cenas dinâmicas ficam em `G.cenasDin` enquanto abertas (o motor as apaga no fim), igual aos encontros de estrada.
