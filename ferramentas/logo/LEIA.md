# Logos aprovados por Felipe em 23/12/2026

`assets/telas/logo/original-branco.jpg` e `original-brasa.jpg` são os arquivos dele. `branco.png` e `brasa.png` saem deles sem o fundo preto e na mesma moldura, para um virar o outro sem pular:

```bash
swiftc -O ferramentas/logo/recorta.swift -o /tmp/recorta && /tmp/recorta assets/telas/logo/original-branco.jpg assets/telas/logo/original-brasa.jpg assets/telas/logo
```

## Vetor

`branco.svg` é o logo branco em curvas (12 contornos, 11 KB), a base da animação. Refazer e medir contra o original:

```bash
swiftc -O ferramentas/logo/cinza.swift -o /tmp/cinza && /tmp/cinza ler assets/telas/logo/original-branco.jpg /tmp/logo.raw && python3 ferramentas/logo/vetor.py /tmp/logo.raw assets/telas/logo/branco.svg && /tmp/cinza comparar assets/telas/logo/branco.svg assets/telas/logo/original-branco.jpg /tmp/sobra.png
```

Em 23/12/2026: 3 pontos diferem mais de meio pixel; a diferença somada nas bordas é 2,57% da área.

## Onde cada um aparece

- `branco.svg`: não aparece em tela nenhuma (decisão de Felipe em 23/12/2026). Serve só de molde das letras.
- `brasa.png`: carregamento, em ferro sem brasa (filtro em `src/telas/carga.html`); textura do ferro e das rachas no título; imagem parada se faltar WebGL ou se o sistema pedir menos movimento. O ferro continua na resolução do original.
- `branco.png`: só saída do recorte, o jogo não usa.

Tamanho e lugar: `--lgw`, `--lgx` e `--lgy`, no começo de `src/telas/carga.html`. A animação está em `src/v8/89ka-brasa.js`. As cores do céu vêm de `cores.swift lago.mp4`: se o vídeo do lago mudar, rodar de novo e trocar a lista `CENAS`.
