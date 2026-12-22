# Mapa da ilha, fase 1 (22/12/2026)

Prévia para Felipe aprovar. **Nada aqui está no jogo.** Desenhado sobre o chão e as estradas lidos do jogo (commit 2c91e46).

- `A-cidades-onde-estao.jpg`: a ilha nova com as cidades onde estão hoje.
- `B-lugares-do-desenho.jpg`: a mesma ilha com quatro cidades nos lugares do mapa de referência.
- `C-o-que-muda.jpg`: a costa de hoje por cima da nova, e quanto cada cidade anda.
- `geo.js` faz as contas (costa, bioma, estrada), `desenho.js` o traço, `conferir.js` os testes. Números completos em `numeros-A.txt` e `numeros-B.txt`.

## O que existe e funciona hoje

| O quê | Fica? |
|---|---|
| Aldermere, Salmoura e a estrada entre elas | fica nos dois planos |
| Ferrugal, Aurelia, Derradeira, Ukhumar | no A ficam; no B a cidade anda inteira, de 2,1 a 3,6 km |
| Quatro estradas longas (2,9 a 3,3 km) | no A ficam; no B ficam os primeiros 1,4 a 1,9 km e o resto é obra nova |
| Seis ruínas novas | ficam; as da costa acompanham a orla (a capela anda cerca de 1,4 km) |
| Chão das cidades e estradas de hoje | igual em 1.850 de 1.862 pontos conferidos; nos outros 12 a diferença vai até 14 m |
| Costa de hoje (15 por 14 km) | muda nos dois planos: a ilha passa a 15 por 10 km |
| Serra atrás de Aurelia, da primeira versão da ilha | desce: a Planície da Cinza precisa ser plana |
| Cinco trilhas até a orla | refeitas, porque a orla muda |

## Os biomas e a causa de cada um

Vento de noroeste: traz a umidade, que se gasta na serra. Temperatura cai com a latitude e a altura. Conta simples, feita para conferir o desenho.

| Bioma | Terra (plano A) | Graus | Água no chão (índice) | Causa |
|---|---|---|---|---|
| Gelo | 18,6% | -0,3 | 57 | norte e altura |
| Pinheiral | 15% | 3,0 | 33 | faixa abaixo da neve |
| Mata | 5,5% | 7,2 | 19 | encosta e beira dos rios |
| Capim | 11,9% | 10,0 | 24 | centro e sul |
| Capim seco | 12,5% | 6,8 | 14 | faixa antes da cinza e da areia |
| Cinza | 11,8% | 4,9 | 26 | solo do vulcão velho, que não segura água; não é falta de chuva |
| Brejo | 15,2% | 11,3 | 37 | baixada do oeste, onde a umidade chega primeiro |
| Areia | 9,5% | 12,5 | 5 | sombra de chuva da serra |

A Ilha da Caldeira é a boca do vulcão de onde veio a cinza; o miolo verde é terra velha e fértil. É proposta: nasceu do trecho verde cercado de cinza no desenho de Felipe.

## Conferido

- 15 por 10 km, 95 km² de terra, 99 km de costa na ilha principal, 4 ilhas maiores e umas 50 ilhotas.
- Trechos de 1 km de costa quase retos (desvio menor que 60 m): 5 em 1.540.
- Neve nunca encosta em cinza, areia ou capim seco; areia só encosta em capim seco. Cinza encosta em capim verde só na borda da caldeira.
- Nenhuma estrada, trilha ou ruína dentro d'água (naufrágios à parte).

## Ainda não resolvido (fase 2 ou depois)

- Rampas: há trechos novos de até 0,8 nas estradas e 1,9 na trilha do gelo. Precisam de corte no relevo.
- Os rios estão desenhados, mas o relevo de hoje não tem leito para eles.
- Um trecho da estrada nova do brejo corre 840 m quase reto; precisa de curva.
- O fiorde de Hrafnvik é da prévia da cidade (`cidades/hrafnvik`) e entra com ela.
- FPS não medido: não há geometria nova ainda.
- Nomes: a troca já está feita na branch local `nomes/cidades-e-som` (commit ddda4d1): Sete Selos virou Aurelia, a vila virou Aldermere. Falta juntar aqui, com o OK de Felipe, e refazer o `index.html` com `build.py`. Ensaio de junção em 22/12: sem conflito. O texto de Felipe diz "Taurelia" uma vez e "Aurelia" nas outras; vale "Aurelia" até ele corrigir.
