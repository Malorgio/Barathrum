# Rostos da criação de personagem

Branch `teste/rosto`. Prévias em `previas/rostos/`. **Aprovado por Felipe em 01/01/2027; junto em `interface/redesenho` e no app instalado.** No corpo, dentro do jogo, espera o esqueleto novo.

## O que existe

15 cabeças dos modelos de Felipe, em `assets/rostos/`: 4 homens (`h1` a `h4`) e 11 mulheres (`l1`, `l2`, `l4`, `r1` a `r8`). A `l3` ficou de fora: o modelo tem um buraco no lugar do nariz.
Cada uma tem 24 mil triângulos (eram de 75 a 295 mil), cor e relevo em 2048, máscara em 1024, cerca de 1,8 MB. FPS não medido.

## Limites

- **Sem barba: não dá.** Embaixo da barba não há rosto no modelo. Testado em `h1`, com o queixo de outra cabeça: buracos e emendas. Há a barba inteira e a aparada, que encurta os fios sem cortar a malha: limpa em `h1` e `h2`; em `h3` e `h4` as pontas ficam um pouco amassadas.
- **Povos:** os rostos são os mesmos para os cinco; mudam os tons de partida de pele e cabelo. Nenhum modelo tem traços próprios de Ukhùr: é a mesma face com a pele escurecida.
- As mulheres têm quase a mesma face, com cabelos e feridas diferentes. As feridas fazem parte da malha e não saem. A `r7` tem uma gola.
- Em `h1` resta um fio ruivo acima da orelha quando o cabelo é escuro.
- A sobrancelha acompanha pouco a cor do cabelo.

## Formato

`rostos.json`, por cabeça: `v` vértices, `i` índices, `min` e `max` da caixa, `pele` (cor média, linear), `pescoco` (centro e raio), `barba`.
`<nome>.bin`, tudo little-endian, nesta ordem:

| Parte | Tipo | Por vértice |
|---|---|---|
| posição | uint16 × 4 | x, y, z entre `min` e `max`; o quarto é zero |
| normal | int8 × 4 | x, y, z; o quarto é o peso da barba, de 0 a 127 |
| uv | uint16 × 2 | 0 a 1, origem no alto à esquerda (`flipY=false`) |
| índice | uint16 | três por triângulo |

Imagens: `-cor.jpg`, `-nor.jpg` (relevo; `normalScale` 1, -1) e `-mas.jpg`. Máscara: R = fio, G = quanto do fio é barba, B = no fio, claro e escuro; na pele, quanto tinge (0 nos olhos e na gola).

## Encaixe no corpo

Origem entre os olhos, frente em +z, alto em +y, escala aproximada em metros (fator 0,8 sobre o modelo, escolhido a olho). Centro do pescoço a 13,2 cm abaixo da origem: homens (-0,003; -0,132; -0,041), raio 0,063; mulheres (0; -0,132; -0,020), raio 0,053. É um valor comum para cada sexo, medido nas cabeças `h` e `l`; conferir ao ligar no esqueleto de `teste/esqueleto`. Em algumas ruivas o pescoço acaba logo ali: a roupa precisa cobrir.
Código: `V8.rostos` em `src/v8/89m9-rostos.js` (`monta`, `tinge`, `apara`, `solta`).

## Refazer

`ferramentas/rostos/`: `abre.py` tira malha e fotos dos `.glb` para `m/`; `mascara.swift` separa as cabeças e acha fio, barba e pele, em `c/`; `assa.swift` reduz, refaz a UV e assa as fotos; `junta.py` faz o `rostos.json`. Compilar os dois com `comum.swift` e `-parse-as-library`. Os modelos originais não vão para o repositório.
