# ADR 0008 — A política de conteúdo é aplicada na saída da fonte gerada, frase a frase

- Status: aceito, em 15/12/2026.
- Contexto: a fonte gerada monta texto a partir de milhares de frases do Compêndio, das culturas e das comarcas, escritas por várias mãos. Algumas trazem o que o jogo proíbe fora do epílogo: "cruz" (gravetos amarrados em cruz, a Cruz do Coletor), "igreja" ("Não é santo de igreja", a Igreja da Turfa), leis que falam de criança sorteada para o Tributo. Filtrar só na entrada (lista por lista) deixava escapar o texto composto: uma saudação de uma lista e um costume de outra, juntos, formam uma frase que nenhuma das duas tinha.

## Decisão
- Um filtro único (`AMB_FONTES.politica.motivo`) diz por que um texto não pode entrar: nome de obra existente (a lista `PROIBIDOS` do `tools/validar.js`), símbolo cristão explícito, criança na mesma frase que morte ou sacrifício. O resultado fica em memória por texto.
- A fonte gerada usa o filtro duas vezes: na entrada, para escolher só frases aceitas, e na **saída** (`higiene`), sobre o ambiente pronto. Na saída, a frase recusada sai e o resto fica. O nome próprio vindo do mapa (o nome do lugar, da estalagem, a descrição de `LOCAIS`) não é texto do motor e não conta.
- O mesmo filtro é uma regra do núcleo (`AMB.regra('texto')`) para o conteúdo autoral, que é recusado em vez de limpo, porque quem escreveu precisa saber. O epílogo do Serafim é a única exceção (`tags: ['epilogo']`).
- O `tools/validar_ambientes.js` confere que a lista do motor contém toda a lista-mestra do `tools/validar.js`, e percorre o mundo gerado inteiro com o filtro.

## Alternativas
1. **Editar os dados de origem** (Compêndio, culturas, comarcas). Resolveria na raiz, mas esses arquivos são de outros autores e estão em escrita. O motor não pode depender de eles estarem limpos.
2. **Só validar, sem limpar.** O validador acusaria, mas um texto novo do Compêndio derrubaria a geração de centenas de lugares até alguém corrigir.

## Consequências
- Boas:
  - o texto gerado respeita os limites do jogo mesmo quando os dados não respeitam;
  - a regra mora num lugar só e vale para o gerado e para o escrito.
- Ruins:
  - o filtro de criança é heurístico e às vezes descarta uma frase inocente (prefere-se perder a frase a arriscar a cena);
  - nomes próprios de sociedades que esbarram no filtro são exibidos com um nome neutro (a "Igreja" vira "Assembleia"), o que diverge do Compêndio. Quem escreve o Compêndio deve preferir nomes que não precisem disso.
