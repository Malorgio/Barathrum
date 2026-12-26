# Afogado de margem e Enforcado de estrada: prévia e jogo

Quarta parte da ordem em `docs/CRIATURAS.md`. Feitos em 25/12/2026, junto com a mordida infecciosa do Vazio.

Abrir a prévia: servidor de `previas/inimigos/servidor.py` e `http://localhost:8961/previas/inimigos/mortos/index.html`.

| Corpo | O que se vê | Luta | Ponto fraco |
|---|---|---|---|
| Afogado | inchado, pele de cera que solta em tiras, limo, cabelo colado, corda com a bolsa de pedras na cintura | dois braços de cima (aviso de 0,98 s; 20%), braçada (0,80 s; 14%), golfada que encharca (0,86 s; 6%) | longe da água seca em 13 s, para e leva 1,8 vez o dano |
| Enforcado | pescoço 10 cm maior, laço de três voltas, rosto de sangue parado, um olho a menos, tábua de ladrão no peito | desce em quem passa embaixo (0,84 s; 18%), mãos no pescoço (0,70 s; 14%), mordida de chicote (0,64 s; 12%) | a corda: cortada antes, ele cai quebrado e só rasteja |

## Como lutam

- **Afogado:** são dois. Só sobem à noite, quando alguém chega a uns 10 m da enseada. Voltam para a água se o dia nasce ou se o jogador vai embora.
- **Enforcado:** são dois no mesmo galho, e desce um de cada vez. A corda dá uns 6 m. Fora dela ele leva um tranco, espera e é recolhido ao galho.
- **Cortar a corda:** no tronco, leva 1,2 s. Com ele pendurado, cai e fica com 45% da vida. Com ele já no chão, só o solta.
- **Mordida do Vazio:** 35% de chance de infecção quando ele agarra e morde, 20% na mão do tornozelo. Bloquear evita. Ferida lavada antes (vinagre, aguardente) não infecciona.

## Refazer

Servidor no ar, `montar.html?q=0` e `1` se o corpo mudou, depois `assar.html?so=0`, `1` e `arvore`; `python3 ferramentas/mortos.py`; `python3 build.py`. `88yv-mortos-corpo.js` é gerado. À mão: `16zc-arvore-e-margem.js` (lugares), `88yw-enforcados-arvore.js` (árvore) e `88yx-mortos-luta.js` (luta).

Triângulos: 277 e 282 mil na prévia; no jogo, 26 e 24 mil perto, 5 e 4 mil longe.

Corpos do MakeHuman (CC0), os mesmos dos Mercenários, remodelados aqui. Roupa simulada, cabelo, corda, laço, tábua e árvore são desenho próprio.

FPS no jogo (25/12, 1280x720, com eles na tela): árvore de dia 42 a 47, à noite 45 a 54; margem à noite 47 a 54. O maior tranco foi de 102 ms. Fotos: `../fotos/mortos-jogo-*.jpg`.

Sons: gargarejo, golfada, corda, torce, tosse e queda que o jogo já tinha, com outro tom. Falta gravação própria.
