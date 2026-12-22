# Estúdio de Salmoura

- `fotografar.sh`: sobe um servidor local, abre o trecho no Electron e grava as fotos e o `solidos.json`. Exemplo: `ELECTRON=... ./fotografar.sh ponte,noite 8 960 540`. Vistas: ver `VISTAS` em `previas/salmoura/trecho/index.html`.
- `testar.sh`: teste de colisão (a pé, corrida, barco, câmera).
- Os dois aceitam `LUGAR=cidade` para a cidade inteira (vistas em `previas/salmoura/cidade/index.html`). Sem isso, usam o trecho.
- `VER=1` com o teste da cidade lista os pontos em que o casco não cabe.
- `baixar_polyhaven.py PASTA nome...`: baixa de novo os originais 2K CC0. O repositório só tem as versões reduzidas, em `trecho/tex/`.
- Pé contra tábua desenhada: `JS="flutua(1500).then(r=>JSON.stringify(r))"` antes de `fotografar.sh`.

A primeira foto demora de 30 a 50 s, porque compila os materiais: peça várias vistas por vez.
