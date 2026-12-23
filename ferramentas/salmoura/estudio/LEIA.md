# Estúdio de Salmoura

- `fotografar.sh`: sobe um servidor local, abre o trecho no Electron e grava as fotos e o `solidos.json`. Exemplo: `ELECTRON=... ./fotografar.sh ponte,noite 8 960 540`. Vistas: ver `VISTAS` em `previas/salmoura/trecho/index.html`. Com `PAGINA=cidade`, abre a cidade inteira (vistas em `cidade/index.html`).
- `testar.sh`: teste de colisão (a pé, corrida, barco, câmera).
- `baixar_polyhaven.py PASTA nome...`: baixa de novo os originais 2K CC0. O repositório só tem as versões reduzidas, em `trecho/tex/`.
- Pé contra tábua desenhada: `JS="flutua(1500).then(r=>JSON.stringify(r))"` antes de `fotografar.sh`.

A primeira foto demora de 30 a 50 s, porque compila os materiais: peça várias vistas por vez.
