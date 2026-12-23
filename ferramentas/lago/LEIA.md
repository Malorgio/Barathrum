# Laço do lago (carregamento, título e criação)

`assets/telas/lago.mp4` (59,5 s, 1920×1080, 30 quadros por segundo, H.264, sem som) sai do vídeo da prévia do Lago da Revelação, `lago-hora-e-clima.mp4`, que fica fora do repositório. `lago.jpg` é o primeiro quadro.

```bash
swiftc -O ferramentas/lago/laco.swift -o /tmp/laco && /tmp/laco lago-hora-e-clima.mp4 assets/telas/lago.mp4 3200000
swiftc ferramentas/lago/quadro.swift -o /tmp/quadro && /tmp/quadro assets/telas/lago.mp4 assets/telas/lago.jpg 0
```

Planos, em ordem: madrugada, dia, entardecer, noite, tempestade, névoa. Cada um se funde no seguinte em 2 s, e o último no primeiro. O trecho com relâmpago fica de fora, para nada piscar atrás do menu. Dia e névoa saem mais escuros, para o texto se ler. A tabela `S`, no começo de `laco.swift`, guarda quadros e exposição.
