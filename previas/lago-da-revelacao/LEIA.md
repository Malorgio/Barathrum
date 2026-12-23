# Lago da Revelação, prévia

Página própria, fora do jogo. O plano e o estado estão em `docs/LAGO-DA-REVELACAO.md`.

```bash
python3 previas/lago-da-revelacao/servidor.py 8791
```

Abra `http://localhost:8791/previas/lago-da-revelacao/index.html`. Setas e mouse movem o foco do menu; Novo jogo leva ao modo de andar (`?modo=andar`); F mostra FPS, desenhos e triângulos; H muda a hora, P chama a perturbação, `?hora=tempestade` abre numa hora. O som começa no primeiro clique ou tecla. `?pr=1` trava a densidade em 1.

- `mundo.js`: a forma do lago e do terreno, sem gráficos.
- `colisao.js`, `prova.mjs`: piso, colisão e prova a pé sem gráficos.
- `luz.js`: céu, névoa, água, lençóis de névoa, cascalho e ruído assados em textura.
- `cena.js`: chão, mata, pedras, ruína, píer, barco, pedra de nome, carvalho, cachoeira, corvos.
- `clima.js`: horas, climas, chuva, peixe, constelação e perturbação.
- `despertar.js`: o afogado acorda (`?modo=andar&cena=despertar`); E, Enter ou clique usam a coisa à frente.
- `som.js`: som gravado em camadas; `sons/`: chuva, trovão e pinheiro, só da prévia até o encaixe.
- `imagens/`: fotos em 1920×1080.

Usa só arquivos que já estavam no repositório: texturas, pedras e sons de `assets/`, e pinheiro, abeto e corvo de `previas/hrafnvik/concept/dados/modelos.bin`, com crédito em `docs/CREDITOS.md`.
