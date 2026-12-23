# Arredores de Salmoura

Prévia 3D em que se anda, fora do jogo: não toca em `src/v8` nem em `build.py`. **Espera a aprovação de Felipe.** Fotos em `fotos/`, 1440×900.

## O que tem

Margem, estradas e lotes do mapa aprovado. Salina com 54 tanques entre taipas, sal raspado em montes, armazém e balança, canal com estacas, dique de pedra, secadores de peixe e redes, junco com ruas de corte, estaleiro com casco no berço, casa-barco, estábulo, torre de sinal, mausoléu, altar dos afogados, trilha de sal furado e cais. 89 pessoas e 14 barcos que boiam.

## Serras

Mesmo relevo do mapa, com cristas e ravinas acima de 9 m de altura, rocha nas encostas íngremes, mato nas suaves e mata até 135 m.

## Maré do lago

O lago não tem saída para o mar: o nível sobe e desce por vento e nascente, uns 78 cm, num ciclo de 5 minutos (tempo de prévia, a acertar no jogo). Com a água alta o Caminho da manhã some sob uns 30 cm e só as estacas o marcam. Ainda se passa a vau, devagar; quem sai do dique não passa. Carregadores só cruzam com a água baixa.

## Interface

W A S D anda, Shift corre, mouse olha, L abre os 15 lugares. O nome aparece ao chegar e some. Vista em `fotos/tela.jpg`.

## Medidas

MacBook Air M1, 1440×900 com nitidez 1,25, na bateria, carga do sistema perto de 2. Tempo de quadro com a placa obrigada a terminar, mediana de 24. **É a prévia sozinha, sem o jogo em volta.**

| Vista | ms | p95 | Triângulos | Desenhos |
|---|---|---|---|---|
| salina | 12,5 | 16,9 | 482.755 | 73 |
| raspa | 13,8 | 18,7 | 1.028.815 | 267 |
| montes | 14,5 | 20,4 | 650.738 | 88 |
| secador | 15,1 | 17 | 659.528 | 89 |
| redes | 15,8 | 20,5 | 547.551 | 78 |
| junco | 13,4 | 16,1 | 347.603 | 40 |
| estaleiro | 14,4 | 16,8 | 505.837 | 59 |
| dique | 13,8 | 17,1 | 406.891 | 81 |
| diqueCheio | 14,8 | 16,7 | 386.161 | 80 |
| canal | 16 | 17,5 | 638.994 | 134 |
| casabarco | 16,2 | 19 | 1.074.771 | 197 |
| mula | 13,5 | 16,4 | 394.022 | 41 |
| torre | 14,7 | 16,2 | 559.407 | 81 |
| mausoleu | 13,5 | 15,4 | 237.824 | 33 |
| altar | 13,3 | 14,6 | 340.733 | 37 |
| naodevolve | 12,4 | 13,9 | 294.963 | 24 |
| sal | 13,9 | 17,1 | 219.604 | 33 |
| cais | 13,8 | 15,5 | 376.496 | 65 |
| cidade | 17,8 | 18,9 | 848.075 | 186 |
| estrada | 14,6 | 19,5 | 508.156 | 144 |
| alto | 16,1 | 17,1 | 797.972 | 227 |

- Quadro que refaz a sombra: salina 19,5 ms, cais 23,5 ms, estrada 20,4 ms, alto 31,8 ms. A meta é 33 ms; a vista do alto fica rente a ela.
- Memória calculada: 327 MB de textura e 74 MB de malha.
- Passo conferido por código depois das serras novas: os 14 caminhos, com desvio de uma quina de casa no cais e de um monte de sal no armazém, e o salto para os 15 lugares. O dique na água alta foi conferido antes das serras, que não mexem nele.

## Defeitos conhecidos

- Gente com o corpo dos moradores atuais, duas poses, sem ferramenta na mão.
- Sem mula, ave nem outro bicho: falta modelo com licença.
- As casas da cidade são vulto; ao entrar no jogo valem as de lá.
- O lago não reflete margem nem barco. A mata da encosta distante é tinta no chão, com árvore de verdade só mais perto.
- Tanque em contraluz fica chapado. A trilha do sal e o mausoléu ficam em encosta íngreme, como no mapa.
- Sem som e sem noite.

## Arquivos

`terra.js`: relevo, dique, tanques, chão, lago e maré. `vida.js`: plantas, construções, barcos e gente. `index.html`: luz, céu, passo e interface. Usa peças de `previas/arredores-aurelia/` e `previas/sete-selos-roma/`. Nenhum arquivo novo baixado.

## Para abrir

`python3 previas/arredores-aurelia/servidor.py 8893 /tmp/fotos` na raiz e, num navegador com WebGL, `http://localhost:8893/previas/arredores-salmoura/index.html`.
