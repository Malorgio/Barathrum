# Cães corrompidos: prévia e jogo

Matilha Pestilenta e Bocas de fogo, segunda espécie da ordem em `docs/CRIATURAS.md`. Feitos em 25/12/2026.

Abrir a prévia: servidor de `previas/inimigos/servidor.py` e `http://localhost:8961/previas/inimigos/caes/index.html`.

## A ideia

Um corpo de cão, três esculturas, duas espécies.

| Corpo | O que se vê | Luta | Ponto fraco |
|---|---|---|---|
| Pestilenta (0,85 m) | costela por fora do couro, sarna, olho que devolve a luz da tocha | rodeia, morde em turno (aviso de 0,50 s; 9%) e salta (0,72 s; 11%) | sem a Desafinada, se perde |
| Desafinada (0,91 m) | a clara; uivo fora do tom | conduz de longe, quase não morde | é ela que se procura primeiro |
| Boca de fogo (0,95 m) | mandíbula que abre até o peito, garganta em brasa | cerca, procura quem leva luz, morde e queima (0,62 s; 12%) | água na garganta |

Escultura e superfícies são desenho próprio; nada foi baixado.

## Como lutam

- **Uma morde de cada vez.** A escolhida tende a ser a que está às costas do jogador. Depois recua e volta ao cerco.
- **Dormindo:** golpe em quem dorme dói o dobro. Agachado, o jogador chega mais perto. A tocha acorda as Bocas do dobro da distância.
- **Morta a Desafinada,** as outras largam o cerco, afastam-se e só mordem se encurraladas.
- **Queimadura:** 4 s de dano leve; rolar apaga.
- **Água:** a tina ao lado da casa enche o balde quatro vezes; a água do cantil também serve. A Boca apagada para de atacar e se arrasta até a lareira. Se chegar, acende de novo; se não, morre de frio em 15 s.
- **Chuva** abaixa o fogo e enfraquece a mordida.

## No jogo

- **Carniça da estepe** (Matilha, cinco): 1.850 m da vila, estrada de Derradeira. `index.html?cena=-1883,140,3.1&auto`.
- **Casa queimada** (Bocas, três): 2.725 m da vila, estrada de Aurelia. `index.html?cena=1909,-1012,3.1&auto`.
- **Código:** `88yp-caes-corpo.js` é gerado. À mão: `16z-toca-dos-caes.js` (lugares), `88yq-tocas.js` (peças) e `88yr-caes-luta.js` (luta).
- **Refazer:** servidor no ar, `montar.html` se a escultura mudou, depois `assar.html?t=pestilenta`, `rouca`, `fogo` e `ruina`; `python3 ferramentas/caes.py`; `python3 build.py`.
- **Triângulos:** 193 a 249 mil na prévia; cerca de 22 mil perto e 3 mil longe no jogo. O bando divide malha; a Matilha divide também o material.
- **Sons:** uivo, rosnado, ganido e mordida que o jogo já tinha, com outro tom. Falta gravação própria.

- **FPS no jogo, M1, 1280×720, com outros programas abertos** (média; entre parênteses, a pior queda):

| | Cães à vista | Sem eles | Lutando |
|---|---|---|---|
| Matilha, dia | 33 (11) | 46 (31) | 45 (30) |
| Matilha, noite | 32 (10) | 37 (10) | 26 (8) |
| Bocas, dia | 31 (8) | 36 (8) | 47 (26) |
| Bocas, noite | 34 (8) | 53 (30) | 39 (18) |

  A primeira coluna pega o lugar ainda carregando. Medindo a noite alternado, com a tocha acesa: Matilha 31 e 35 com os cães, 31 e 27 sem eles; Bocas 37 e 41 com, 42 e 46 sem. Repetido às 21:25 com o Mac mais livre, Bocas: 53 e 58 com, 57 e 51 sem. O peso maior à noite é do lugar, e as quedas abaixo de 30 acontecem com e sem os cães.
