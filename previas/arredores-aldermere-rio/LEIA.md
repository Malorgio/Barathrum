# Arredores de Aldermere

Prévia 3D em que se anda, fora do jogo: não toca em `src/v8` nem em `build.py`. **Aprovada por Felipe em 22/12/2026.** Ainda não está no jogo. Fotos em `fotos/`, 1440×900.

## O que tem

Relevo, estradas e lotes do mapa aprovado. Trigal e cevada com vento, três faixas em ceifa, estrada de Salmoura entre muros de pedra, vau, ponte velha partida, moinho com roda que gira, celeiro e forno, horta, pomar, curral e feno, árvore grande com altar e fitas, espantalhos com roupa de morto, ossos na cerca, cemitério com mausoléu, caçadores, poça dos sapos, boca do rio, 1.900 árvores e 63 pessoas, 11 delas viajando pelas estradas.

## Interface

W A S D anda, Shift corre, mouse olha, L abre a lista dos 15 lugares e salta para o escolhido. O nome aparece ao chegar e some. Centro livre, sem caixa. Vista em imagem (`fotos/tela.jpg`).

## Medidas

MacBook Air M1, 1440×900 com nitidez 1,25, na bateria, carga do sistema perto de 2,5. Tempo de quadro com a placa obrigada a terminar, mediana de 24. **É a prévia sozinha, sem o jogo em volta.**

| Vista | ms | p95 | Triângulos | Desenhos |
|---|---|---|---|---|
| estrada | 14,1 | 16,4 | 675.360 | 286 |
| ceifa | 18,3 | 20,2 | 798.572 | 343 |
| trigal | 16,1 | 22,8 | 774.215 | 263 |
| moinho | 15,6 | 21,3 | 398.756 | 117 |
| vau | 17,1 | 20,7 | 450.280 | 163 |
| ponte | 18,3 | 19,5 | 496.087 | 211 |
| forno | 16,7 | 23 | 569.558 | 251 |
| arvore | 15,1 | 21,9 | 372.879 | 130 |
| espantalho | 14,7 | 19,7 | 251.489 | 77 |
| curral | 13,3 | 16,4 | 255.972 | 45 |
| ossos | 13,5 | 19,6 | 213.274 | 33 |
| cemiterio | 13,3 | 17,7 | 249.440 | 40 |
| cacadores | 14,2 | 18,5 | 307.762 | 53 |
| pomar | 15,5 | 21,2 | 378.714 | 108 |
| sapos | 15,9 | 18,5 | 376.136 | 149 |
| boca | 17 | 22,7 | 267.598 | 114 |
| alto | 20,8 | 21,7 | 1.250.967 | 501 |

- Quadro que refaz a sombra, um a cada 7 m andados: estrada 23,5 ms, ceifa 34,4 ms, cacadores 24,2 ms, alto 37,4 ms. A meta é 33 ms.
- Memória calculada: 323 MB de textura e 56 MB de malha.
- Passo conferido por código: da vila ao vau, pela estrada até a árvore grande, e o salto para os 15 lugares.

## Defeitos conhecidos

- Gente com o corpo dos moradores atuais, duas poses cada, sem foice na mão.
- Não há bicho: curral e carroças estão sem animal, por falta de modelo com licença.
- A igreja e as casas da vila são vulto novo, não as do jogo; ao entrar no jogo, valem as de lá.
- Trigo de longe mostra pontos. Folha da mata é a da parra e fica grande de perto. Macieira sem maçã.
- Grão da serra liso ao longe e cume pontudo, como na grade do mapa.
- A ponte não se atravessa por cima. Sem som e sem noite: «Trigo alto à noite» ainda é só o campo.

## Decisão aprovada em 22/12/2026

**O rio some numa boca de pedra.** No mapa aprovado ele cruza para oeste, mas ali o relevo sobe 87 m e o vale não tem saída. Aqui ele desce da serra a leste, passa pelo moinho e pelo vau e entra no morro em (-207, 152). O mapa da fase 1 não foi mudado.

## Arquivos

`terra.js`: relevo, rio, caminhos e chão. `vida.js`: plantas, construções e gente. `index.html`: luz, céu, passo e interface. Usa peças de `previas/arredores-aurelia/` e `previas/sete-selos-roma/`.

## Para abrir

`python3 previas/arredores-aurelia/servidor.py 8893 /tmp/fotos` na raiz e, num navegador com WebGL, `http://localhost:8893/previas/arredores-aldermere-rio/index.html`.
