# Estúdio de Salmoura

- `fotografar.sh`: sobe um servidor local, abre o trecho no Electron e grava as fotos e o `solidos.json`. Exemplo: `ELECTRON=... ./fotografar.sh ponte,noite 8 960 540`. Vistas: ver `VISTAS` em `previas/salmoura/trecho/index.html`.
- `testar.sh`: teste de colisão (a pé, corrida, barco, câmera).
- Os dois aceitam `LUGAR=cidade` para a cidade inteira (vistas em `previas/salmoura/cidade/index.html`). Sem isso, usam o trecho.
- `VER=1` com o teste da cidade lista os pontos em que o casco não cabe.
- `baixar_polyhaven.py PASTA nome...`: baixa de novo os originais 2K CC0. O repositório só tem as versões reduzidas, em `trecho/tex/`.
- Pé contra tábua desenhada: `JS="flutua(1500).then(r=>JSON.stringify(r))"` antes de `fotografar.sh`.

A primeira foto demora de 30 a 50 s, porque compila os materiais: peça várias vistas por vez.

Fase 4, na cidade:

- Interiores: vistas `d_barcos`, `d_caldo` e as outras casas com dono, mais `d_armazem` e `d_alagadaAlta`. Maré: `beira` e `beiraBaixa`, ou `ex={"mare":0.25}` em qualquer vista.
- Passeio a pé com som: `python3 ferramentas/salmoura/estudio/serve.py . 8871 /tmp` e `http://127.0.0.1:8871/previas/salmoura/cidade/index.html?andar=1`.
- Altura do som, sem 3D: `cidade/mede_som.html` no mesmo servidor; o resultado fica em `window.FIM`.
- Outra sessão pode estar medindo FPS neste Mac: antes de abrir 3D, `mkdir /tmp/barathrum-teste`; ao terminar, `rmdir`.
