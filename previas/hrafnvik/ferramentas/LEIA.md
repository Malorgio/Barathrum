# Ferramentas da prévia de Hrafnvik

Usadas na fase 1 para renderizar e medir. Estão como foram usadas; só os caminhos viraram marcadores, e não foram testadas em outra máquina.

- `@HV@`: pasta de trabalho temporária. `@REPO@`: raiz do repositório. Troque os dois antes de usar.
- `abre.sh` e `no` esperam `@HV@/hv.app`: uma **cópia** do Barathrum.app com `Contents/Resources/app/app/main.js` trocado por `oficina-main.js`. Nunca alterar o aplicativo instalado. O perfil usado é separado e não toca nos saves.
- `vf.sh raiz vistas quadros largura altura`: tira as fotos finais em `@HV@/fin` (criar a pasta). Exemplo de vistas: `chegada,cais`. Fazer até três por vez; com a placa disputada, a foto sai preta e com uns 13 KB.
- `chao.sh pasta-dados`: refaz `dados/chao.bin`. Rodar depois de mudar `planta.js` ou o terreno em `cidade.js`; antes, `pr.sh` dentro de `concept/`, com `three.module.js` copiado para `@HV@/three.mjs`.
- `concept/desenhos.html`: mapa, planta e cortes. Chamar `vai()` na página.
- `rota2.cjs`, `med2.mjs`, `niv.mjs`, `tc.mjs`, `mar.mjs`: rotas, sombra, volumes, níveis e saída para o mar.

Os quatro GLB originais (33 MB) não estão aqui. A versão reduzida está em `concept/dados/modelos.bin`, e os links para baixar de novo, em `docs/CREDITOS.md`.

## Para continuar

- Pronto: fase 1 inteira, em `docs/HRAFNVIK.md`.
- Espera o Felipe: o lugar (A recomendado) e a fase 2.
- Depois do sim: fase 2 (trecho de cais com colisão), 3 (cidade), 4 (interiores, gente, noite de Boca), 5 (auditoria).
- Pedido à sessão da ilha, só depois do sim: canal, bancada, serra e estrada de `concept/planta.js`.
- Decisões abertas: levar barcos a Salmoura (arrasto sobre toras ou canal) e rampa de carroça entre o primeiro e o segundo terraço.
- Faltam sons (cachoeira, estaleiro, cordas, remo, sino de madeira) e texturas (madeira alcatroada, telha gasta, turfa, rocha de fiorde).
- Desempenho nunca foi medido.
