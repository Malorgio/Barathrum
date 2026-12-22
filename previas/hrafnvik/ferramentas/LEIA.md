# Ferramentas da prévia de Hrafnvik

Usadas nas fases 1 e 2 para renderizar e medir. Estão como foram usadas; só os caminhos viraram marcadores, e não foram testadas em outra máquina.

- `@HV@`: pasta de trabalho temporária. `@REPO@`: raiz do repositório. Troque os dois antes de usar.
- `abre.sh` e `no` esperam `@HV@/hv.app`: uma **cópia** do Barathrum.app com `Contents/Resources/app/app/main.js` trocado por `oficina-main.js`. Nunca alterar o aplicativo instalado. O perfil usado é separado e não toca nos saves.
- `vf.sh raiz vistas quadros largura altura`: tira as fotos finais em `@HV@/fin` (criar a pasta). Exemplo de vistas: `chegada,cais`. Fazer até três por vez; com a placa disputada, a foto sai preta e com uns 13 KB.
- `chao.sh pasta-dados`: refaz `dados/chao.bin`. Rodar depois de mudar `planta.js` ou o terreno em `cidade.js`; antes, `pr.sh` dentro de `concept/`, com `three.module.js` copiado para `@HV@/three.mjs`.
- `concept/desenhos.html`: mapa, planta e cortes. Chamar `vai()` na página.
- `rota2.cjs`, `med2.mjs`, `niv.mjs`, `tc.mjs`, `mar.mjs`: rotas, sombra, volumes, níveis e saída para o mar.

Os quatro GLB originais (33 MB) não estão aqui. A versão reduzida está em `concept/dados/modelos.bin`, e os links para baixar de novo, em `docs/CREDITOS.md`.

Fase 2, sobre `trecho/`:

- `teste.mjs mapa` e `passeio0..3`: colisão sem gráficos. Rodar numa cópia de `trecho/` e `concept/` com um `package.json` que tenha `"type": "module"`.
- `tv.sh raiz vistas largura altura [js]`: fotos do trecho em `@HV@/tr`. A primeira compila os materiais e leva de 20 a 50 s.
- `raios.js` (trocar `+SEM` por um número), `calmo.js`, `var.js`: passar como `[js]` do `tv.sh`. Conferem desenho contra colisão, medem só com a placa livre e comparam o peso de cada parte.

Fase 3, sobre `cidade/`:

- `tc.sh pasta mapa trava passeio0..5`: colisão sem gráficos, em paralelo.
- `ci.sh raiz vistas largura altura [js]`: fotos e scripts na cidade.
- `raios-cidade.js` (antes, `const SEM=5;`): desenho contra colisão. `calmo-cidade.js`: mede só com a placa livre; confira também a carga do processador.
- `cv.js` (antes, `const VS=['rua'];`) e `cs.js`: peso de cada parte. `ct.js`: triângulos e desenhos por material.
- **Ao medir, olhe a imagem.** Uma vez o tempo caiu pela metade porque a câmera tinha parado de desenhar as casas.

## Para continuar

- Pronto: fases 1, 2 e 3, em `docs/HRAFNVIK.md`. Nada entrou no jogo.
- Espera o Felipe: aprovar a cidade e a fase 4 (interiores, gente, noite de Boca). Depois, 5 (auditoria).
- Pedir à sessão da ilha: canal, bancada, serra e estrada de `concept/planta.js`.
- Decisões abertas: levar barcos a Salmoura (arrasto sobre toras ou canal) e rampa de carroça entre o primeiro e o segundo terraço.
- Faltam sons (cachoeira, estaleiro, cordas, remo, sino de madeira) e texturas (madeira alcatroada, telha gasta, turfa, rocha de fiorde).

## Fase 4
- `tira.sh nome vistas`: fotografa vistas e monta uma folha. `recorta.sh`: amplia um pedaço.
- `rotas.sh`: refaz e confere `cidade/rotas.json` (3 partes ao mesmo tempo, cerca de 20 s).
- `vive.js`: corre as quatro horas dentro da página e confere rotina e portas; passar como 5º argumento do `ci.sh`.
