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

- Desde 24/12/2026 o logo aparece dentro dos vídeos da abertura (`ferramentas/lago/LEIA.md`), onde nasce frio, esquenta e esfria. O desenho vem destes arquivos, sem mudança de forma: `branco.svg` é o molde das letras e `brasa.png`, o ferro e as rachas. Quem os lê é `previas/introducao/metal.js`; o jogo não os carrega mais.
- `branco.png`: só saída do recorte.

A brasa viva do título (`src/v8/89ka-brasa.js`) e `cores.swift` ficaram sem uso; o código está no histórico do git.
