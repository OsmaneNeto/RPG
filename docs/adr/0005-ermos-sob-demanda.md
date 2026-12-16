# ADR 0005 — Estratos dos pontos do ermo são gerados sob demanda

- Status: aceito, em 15/12/2026.
- Contexto: o ERMOS gera cerca de 1.060 pontos em LOCAIS por partida, a partir de uma semente. Pré-gerar cinco ou seis ambientes para cada um significa milhares de objetos na memória e mais tempo de carga, para lugares que o grupo talvez nunca visite.

## Decisão
O resolvedor gera o ambiente na primeira vez que `AMB.resolver(id)` é chamado e guarda num cache de sessão com limite (LRU de ~400 entradas). Os ambientes gerados são deterministas, com semente = hash(id + semente da partida), e por isso nunca vão para o save. Só `visitados` e `abertos` são guardados.

## Alternativas
1. **Pré-gerar tudo no novo jogo.** O acesso fica previsível, mas o custo de carga é alto e o consumo de memória cresce com o tamanho do mundo.
2. **Gravar o gerado no save.** Isso permitiria editar o gerado, mas o save incha e a correção de um gerador não chegaria às partidas antigas.

## Consequências
- Boas:
  - a carga não muda;
  - o mundo pode crescer sem custo fixo;
  - uma correção num gerador vale para todas as partidas.
- Ruins:
  - um gerador alterado muda o texto de um lugar que o jogador já visitou ("ontem o esgoto era outro"). Mitigação: os geradores são versionados (`v`) e a semente inclui a versão só quando a mudança é intencional;
  - a primeira visita a um ponto custa a geração. Ela é barata, só texto e spec, porque os fundos já têm cache próprio.
