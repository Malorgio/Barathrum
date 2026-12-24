# Vídeos da abertura (introdução, título e criação)

Desde 24/12/2026 os dois vídeos saem da prévia `previas/introducao/` (páginas `cartela.html` e `barathrum.html?cam=hoje&menu=linha&limpo&semlogo`, filmadas quadro a quadro), em 2560×1600, 24 quadros por segundo, H.264, sem som. **Não trazem o logo Barathrum:** ele é desenhado por cima, na resolução da tela, por `src/telas/logo.js`, num processo à parte, que não para enquanto o jogo monta.

- `assets/telas/intro.mp4` (37,25 s): estúdio, fagulhas da forja, lago.
- `assets/telas/lago.mp4` (40 s): laço do título. O último trecho se funde no primeiro.
- `assets/telas/lago.jpg`: primeiro quadro do laço; fica se o vídeo faltar ou se o Mac pedir menos movimento.
- `assets/telas/intro/luz.jpg`: 62 miniaturas do lago, uma por segundo, dos 16 aos 77 s. É a luz que o ferro do logo reflete. Refazer junto com os vídeos.
- Tempos, marteladas e calor do logo estão em `src/telas/logo.js`: têm de casar com as fagulhas do vídeo.

`laco.swift` e `quadro.swift` fizeram o laço anterior, de seis horas e climas (59,5 s), que está no histórico do git.
