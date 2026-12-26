# Mãe do Charco e a cria: prévia e jogo

Quinta parte da ordem em `docs/CRIATURAS.md`, a primeira dos lovecraftianos novos depois de O que Anda na Névoa. Feita em 26/12/2026.

Abrir a prévia: servidor de `previas/inimigos/servidor.py` e `http://localhost:8961/previas/inimigos/mae/index.html`.

**A ideia:** o que devia estar dentro está fora. Parada, é um monte de lama com ovos. Cada ovo mora numa cova de carne; o vivo é âmbar e deixa passar a luz, o morto é cinza e não deixa. A cara não tem olho.

| Corpo | Golpes | Ponto fraco |
|---|---|---|
| Mãe, 3 m de largura, vida 420 | puxa para baixo (aviso de 0,90 s; 25%; o escudo não serve), tapa com as duas mãos (0,92 s; 18%), abre um ovo e solta uma cria | os ovos vivos do dorso; de frente ela só sente 40% do golpe |
| Cria, 62 cm, vida 24 | encolhe e salta (0,56 s; 7%) | qualquer golpe; não sai da água |

## Como luta

- **Não enxerga:** sente quem mexe a água. Parado, o jogador some para ela em 14 s; fora da água, também. Ela ataca o último lugar que sentiu.
- **Puxão:** a mão some na lama, a lama anda até você e a mão sai debaixo do seu pé. Sair do lugar ou rolar evita.
- **Crias:** no máximo três por vez, sete ao todo. Ovo estourado no dorso é cria que não nasce.
- **Sem ovo vivo, ela desiste:** volta para o meio do charco e afunda, levando 1,5 vez o dano. Some para sempre.
- **Morta,** dá duas medidas de **gordura do charco**: quinze minutos de luz e, por meio dia, uma tocha que nem chuva nem rio apagam.

## Refazer

1. `montar.html` e `montar.html?t=cria` gravam `pronto/`. `pronto/centro.json` guarda o centro de cada ovo; refazer se os ovos mudarem.
2. `assar.html` e `assar.html?t=cria` gravam `ferramentas/assados/mae-jogo/`.
3. `python3 ferramentas/mae.py` e `python3 build.py`.

No jogo: `16p` (chão dos dois charcos), `88y4` (água, junco, árvore morta), `88yy` (corpo, gerado) e `88yz` (luta).

## Medidas no jogo (M1, 1280 × 720, 26/12/2026)

| Hora | Com ela e as crias | Sem os corpos |
|---|---|---|
| 13 h | 41,6 a 56,9 FPS | 48,0 a 52,9 |
| 23 h, tocha apagada | 43,4 a 46,9 FPS | 44,5 a 49,3 |

Ainda falta: som próprio; e golpe dado com a arma do jogador (a prova chama a mesma função de dano, sem o gesto da arma).
