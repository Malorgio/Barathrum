# Urso Faminto e Javali atroz: prévia e jogo

Terceira parte da ordem em `docs/CRIATURAS.md`. Feitos em 25/12/2026.

Abrir a prévia: servidor de `previas/inimigos/servidor.py` e `http://localhost:8961/previas/inimigos/feras/index.html`.

| Corpo | O que se vê | Luta | Ponto fraco |
|---|---|---|---|
| Urso Faminto (1,7 m no ombro; 3,1 m em pé) | pelo preto molhado, focinho curto, segunda fileira de costelas aberta no flanco, olho leitoso | patada (aviso de 0,80 s; 32%) e abraço em pé (1,10 s; 40%) | quase cego; em pé, a barriga leva 1,5 vez o dano |
| Javali atroz (1,3 m no ombro) | presas que voltam e entram na própria cara, lama seca em placas | raspa e carrega em linha reta (0,90 s; 34%); cabeçada de perto (0,50 s; 14%) | não faz curva; preso no tronco, leva o dobro |

Escultura e superfícies são desenho próprio; nada foi baixado.

## Como lutam

- **Urso:** vai até onde ouviu ou farejou alguém pela última vez. O barulho cresce com a velocidade e cai com o jogador agachado. A favor do vento ele fareja a 17 m; contra o vento, a 2 m. Se chega e não acha ninguém, ergue-se, procura e volta ao covil.
- **Árvore fina** quebra quando ele persegue. As do covil caem inteiras e deixam o toco.
- **Javali:** depois que aponta, não muda mais de rumo. Tronco grosso prende a presa por 3,4 s. Cerca não segura.
- **Peso:** só golpe somado faz qualquer dos dois recuar, e nenhum dos dois para um ataque já começado.

## Refazer

Servidor no ar, `montar.html` se a escultura mudou, depois `assar.html?t=urso`, `javali` e `toca`; `python3 ferramentas/feras.py`; `python3 build.py`. `88ys-feras-corpo.js` é gerado. À mão: `16zb-tocas-das-feras.js` (lugares), `88yt-tocas-feras.js` (peças) e `88yu-feras-luta.js` (luta).

Triângulos: 231 e 201 mil na prévia; no jogo, 36 e 31 mil perto, cerca de 4 mil longe.

FPS no jogo (25/12, 1280x720, bicho na tela e escondido): urso de dia 39 a 40 e 40 a 41; urso à noite 32 a 50 e 36 a 39; javali de dia 34 a 47 e 34 a 53. O maior tranco foi de 100 ms. Quem pesa é o bosque. Fotos: `../fotos/fera-jogo-urso.jpg` e `fera-jogo-javali.jpg`.

Sons: rosnado, porco, guincho, galho e queda que o jogo já tinha, com outro tom. Falta gravação própria.

**Urso pardo comum** (26/12): terceiro tipo, `pardo`, com o mesmo esqueleto e os mesmos movimentos, sem a fome. `montar.html?t=pardo`, `assar.html?t=pardo`, `python3 ferramentas/feras.py`. No jogo entra por `src/v8/88yu2-urso-pardo.js`, no lugar do corpo de `45-bichos.js`.
