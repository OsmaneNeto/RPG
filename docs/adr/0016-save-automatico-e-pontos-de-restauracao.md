# ADR 0016 — Save automático no IndexedDB, pontos de restauração e "Assumir a mesa"

- Status: aceito, em 16/12/2026.
- Contexto: o save morava num slot do `localStorage` por crônica, gravado em pontos soltos do código. O `localStorage` tem cota pequena (herói com imagem estoura) e falha em silêncio. Na mesa online, se o anfitrião some, ninguém tem o jogo.

## Decisão
- **ARMAZEM** (`js/guarda.js`): uma interface pequena e assíncrona (`abrir`, `metas`, `ler`, `gravar`, `apagar`) com três backends: IndexedDB (o do navegador), memória (os testes, com falha simulada) e `localStorage` (reserva síncrona; é o do Node e de navegador sem IndexedDB, no formato de sempre). Na primeira abertura com IndexedDB, os saves antigos (`vaelmor.save.*` e a cópia de emergência) são copiados para lá, o mais novo vence, e só então saem do `localStorage`. Save corrompido não é migrado nem apagado. `Salvar.lista/gravar/carregar/apagar` delegam ao ARMAZEM quando ativo (`carregar` passa a devolver Promise).
- **AUTOSAVE**: grava a cada 2 minutos se algo mudou (assinatura barata: dia, log, lugar, cena, rodada, PV/XP) e nos marcos — fim de luta, fim de cena, chegada de viagem, subida de nível, descanso, compra — com espera de 1,5 s que junta marcos seguidos numa gravação só. Ao esconder a aba (`visibilitychange`) e ao fechar (`pagehide`), grava e deixa uma cópia de emergência síncrona no `localStorage` (o IndexedDB pode não terminar antes de a aba fechar).
- **Pontos de restauração**: além do slot principal, os 8 últimos pontos por crônica (no máximo 1 por minuto), com data e hora, dia de jogo, lugar e motivo. Janela "Pontos de restauração" (no título, botão ⟲ de cada crônica; no menu ☰) para carregar ou exportar cada um, e importar arquivo. Carregar um ponto não apaga os outros. Importar e carregar passam pelo `Salvar.validar` + `Salvar.abrir`.
- **Indicador** discreto "salvo às 22:41" na barra de cima; falha de gravação vira toast vermelho e indicador "não salvou!" com a orientação de exportar, nunca silêncio.
- **Mesa online**: quem salva é o anfitrião; o espelho não grava o jogo. Cada espelho guarda as 4 últimas cópias do que recebeu (o JSON exatamente como veio, mais a tabela de assentos com o hash do token), nunca estado editado localmente. Se o anfitrião some, qualquer jogador pode **"Assumir a mesa"** com a própria cópia: vira o novo anfitrião, com código novo; os outros entram no código novo e voltam aos mesmos assentos (reconhecidos pelo hash do token) e aos mesmos heróis. Quando o anfitrião original volta e alguém tem uma cópia mais nova que o save dele, ele vê a oferta e escolhe qual usar.

## Alternativas
1. **Continuar no `localStorage`.** Cota de ~5 MB por site, que heróis com imagem e o log enchem.
2. **Só o save principal, sem pontos.** Um bug ou uma decisão ruim gravada não tem volta.
3. **Espelho que guarda o próprio `G` vivo.** O `G` do espelho tem campos de interface e pode ter sido mexido no console; a cópia é o JSON recebido, sem edição.

## Consequências
- Boas:
  - save que cabe heróis com imagem, gravado sozinho, com volta para trás;
  - a mesa sobrevive à queda do anfitrião.
- Ruins:
  - `Salvar.carregar` virou assíncrono no navegador (os chamadores tratam a Promise);
  - a partida espera o banco abrir (até 2,5 s) antes do primeiro desenho; se demorar, o título se redesenha quando a lista chega.
