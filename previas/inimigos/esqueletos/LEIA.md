# Esqueletos: prévia e jogo

Primeira espécie da ordem em `docs/CRIATURAS.md`. Feitos em 25/12/2026.

Abrir a prévia: servidor de `previas/inimigos/servidor.py` e `http://localhost:8961/previas/inimigos/esqueletos/index.html`.

## A ideia

Gente que a terra não segurou. Osso não pesa: sai rápido, passa do ponto e volta. Sem vida, desmonta. Se o crânio ficar inteiro, os ossos se juntam em 6 s, **uma vez só**.

| Tipo | Corpo | Luta | Ponto fraco que se vê |
|---|---|---|---|
| Guarda | cota rasgada, elmo, escudo rachado | avança em muro; estocada curta (aviso de 0,60 s) e empurrão (0,55) | pelas costas, ou golpe pesado no escudo |
| Aldeão | camisa, chapéu de palha, forcado | golpe largo e torto (0,80) e estocada (0,62) | qualquer golpe o desencaixa |
| Cavaleiro | placa solta no osso, espada longa | os golpes do Cavaleiro Errante, sem peso (0,70) | quando erra, a placa o desequilibra |
| Monge | hábito podre, corrente de penitência | não luta até quebrarem a reza; corrente (0,80) | deixá-lo rezar |

Osso e pano vêm da oficina do Vazio (anatomia do BodyParts3D, com crédito em `docs/CREDITOS.md`). Ferro, armas e cemitério são desenho próprio; nada foi baixado.

## Como o desmonte funciona

Cada osso é uma peça solta. `solta` guarda onde tudo estava no golpe; `desmonta` diz onde cada peça está em qualquer instante, sem simular nada. O crânio é cortado em seis cacos, que só se separam quando ele quebra. A corrente do monge é a única parte simulada.

## Medido em 25/12

- Prévia: 235 a 329 mil triângulos por corpo. No jogo: 28 a 30 mil perto e 8 a 10 mil longe.
- Conferência de todos os movimentos: nenhum número inválido. Ponta da arma, em m/s: guarda 13, forcado 22, corrente 14, espada longa até 29.

## No jogo

Abrir: `index.html?cena=-1394,34,3.1&auto` (nada é salvo). O cemitério fica a 1.340 m da vila, na estrada de Derradeira, 24 m para o lado.

- **Código:** `88ym-esqueletos-corpo.js` é gerado. À mão: `16y-cemiterio.js` (lugar), `88yn-cemiterio.js` (peças) e `88yo-esqueletos-luta.js` (luta).
- **Refazer:** servidor no ar, abrir `assar.html?so=0`, `1`, `2`, `3` e `cemiterio`; `python3 ferramentas/vazios.py`; `python3 ferramentas/esqueletos.py`; `python3 build.py`.
- **Regras:** no chão, só o crânio conta, e só 0,75 s depois da queda. Golpe pesado que acaba com a vida já parte o crânio. Quem remonta volta com metade da vida. Os mortos ficam gravados.
- **Fora do cemitério:** `V8.esqueletos.acorda(x,z,yaw,tipo)` junta os ossos de um deles no ponto dado, para as covas de saque (0 guarda, 1 aldeão, 2 cavaleiro, 3 monge; número quebrado de 0 a 1 é sorteio, com mais aldeões). Um por vez. Devolve `false` se já houver um, ou se o jogador estiver a menos de 250 m do cemitério. Caindo, não volta; some quando o jogador passa de 60 m; não fica gravado.
- **Testado em roteiro automático:** quem acorda, os golpes, o escudo, desmontar, remontar, segunda queda, crânio quebrado, monge na reza, caixa do monge e gravação. Sem erros.
- **FPS em 25/12, M1, 1280×720, na bateria e com outros programas abertos** (média; entre parênteses, o 1% pior):

| | Quatro à vista | Sem eles | Lutando | Dois no chão |
|---|---|---|---|---|
| Dia | 53 (23) | 50 (16) | 49 (29) | 48 (24) |
| Noite | 55 (22) | 54 (25) | 47 (29) | 43 (14) |

- **Fotos:** `fotos/esq-corpos.jpg`, `esq-golpes.jpg`, `esq-desmonte.jpg`, `jogo-esq-lugar.jpg`, `jogo-esq-monge.jpg` e `jogo-esq-monte.jpg`.

## Falta

- Sons próprios de osso: hoje usa galho, metal, tábua e corrente já licenciados.
- Partida longa jogada por uma pessoa.
