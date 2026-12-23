# Arredores de Salmoura

Prévia 3D em que se anda, fora do jogo: não toca em `src/v8` nem em `build.py`. **Espera a aprovação de Felipe.** Fotos em `fotos/`, 1440×900.

## O que tem

Margem, estradas e lotes do mapa aprovado. Salina com 54 tanques entre taipas, sal raspado em montes, armazém e balança, canal com estacas, dique de pedra, secadores de peixe e redes, junco com ruas de corte, estaleiro com casco no berço, casa-barco, estábulo, torre de sinal, mausoléu, altar dos afogados, trilha de sal furado e cais. 89 pessoas e 14 barcos que boiam.

## Maré do lago

O lago não tem saída para o mar: o nível sobe e desce por vento e nascente, uns 78 cm, num ciclo de 5 minutos (tempo de prévia, a acertar no jogo). Com a água alta o Caminho da manhã some sob uns 30 cm e só as estacas o marcam. Ainda se passa a vau, devagar; quem sai do dique não passa. Carregadores só cruzam com a água baixa.

## Interface

W A S D anda, Shift corre, mouse olha, L abre os 15 lugares. O nome aparece ao chegar e some. Vista em `fotos/tela.jpg`.

## Medidas

MacBook Air M1, 1440×900 com nitidez 1,25, na bateria, carga do sistema perto de 5. Tempo de quadro com a placa obrigada a terminar, mediana de 24. **É a prévia sozinha, sem o jogo em volta.**

| Vista | ms | p95 | Triângulos | Desenhos |
|---|---|---|---|---|
| salina | 13,3 | 15,4 | 415.045 | 73 |
| raspa | 15,3 | 19,8 | 926.539 | 267 |
| montes | 13,4 | 15,5 | 467.478 | 82 |
| secador | 14 | 16,3 | 563.282 | 88 |
| redes | 15,7 | 21,5 | 435.519 | 78 |
| junco | 8,9 | 14,1 | 247.169 | 40 |
| estaleiro | 11,5 | 13,8 | 348.081 | 57 |
| dique | 11,5 | 12,8 | 310.639 | 81 |
| diqueCheio | 11,8 | 13,1 | 289.909 | 80 |
| canal | 12,4 | 13,2 | 537.714 | 132 |
| casabarco | 12,2 | 14,6 | 858.695 | 195 |
| mula | 11,5 | 13,8 | 281.738 | 41 |
| torre | 11,9 | 13,8 | 399.807 | 83 |
| mausoleu | 13,1 | 20,3 | 157.308 | 28 |
| altar | 12,8 | 16,7 | 234.741 | 37 |
| naodevolve | 13,9 | 18,1 | 187.683 | 24 |
| sal | 13,6 | 18,5 | 145.376 | 29 |
| cais | 15,1 | 20,2 | 314.816 | 65 |
| cidade | 17,3 | 19,9 | 722.795 | 186 |
| estrada | 14,4 | 19,3 | 446.236 | 144 |
| alto | 16,1 | 19,1 | 703.412 | 227 |

- Quadro que refaz a sombra: salina 18,9 ms, cais 22,7 ms, estrada 18,7 ms, alto 29,8 ms. A meta é 33 ms.
- Memória calculada: 327 MB de textura e 71 MB de malha.
- Passo conferido por código: estrada, dique inteiro na água baixa e na alta, cais, passarelas e o salto para os 15 lugares.

## Defeitos conhecidos

- Gente com o corpo dos moradores atuais, duas poses, sem ferramenta na mão.
- Sem mula, ave nem outro bicho: falta modelo com licença.
- As casas da cidade são vulto; ao entrar no jogo valem as de lá.
- O lago não reflete margem nem barco. Serra lisa ao longe, com cume pontudo.
- Tanque em contraluz fica chapado. A trilha do sal e o mausoléu ficam em encosta íngreme, como no mapa.
- Sem som e sem noite.

## Arquivos

`terra.js`: relevo, dique, tanques, chão, lago e maré. `vida.js`: plantas, construções, barcos e gente. `index.html`: luz, céu, passo e interface. Usa peças de `previas/arredores-aurelia/` e `previas/sete-selos-roma/`. Nenhum arquivo novo baixado.

## Para abrir

`python3 previas/arredores-aurelia/servidor.py 8893 /tmp/fotos` na raiz e, num navegador com WebGL, `http://localhost:8893/previas/arredores-salmoura/index.html`.
