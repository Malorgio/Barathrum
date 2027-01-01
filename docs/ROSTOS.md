# Rostos da criação de personagem

Branch `teste/rosto`. Prévias em `previas/rostos/`. Aprovadas por Felipe em 01/01/2027; a etapa do rosto da criação usa estas cabeças.

## O que existe

15 cabeças dos modelos de Felipe, em `assets/rostos/`: 4 homens (`h1` a `h4`) e 11 mulheres (`l1`, `l2`, `l4`, `r1` a `r8`). A `l3` ficou de fora: o modelo tem um buraco no lugar do nariz.
Cada uma tem 24 mil triângulos (eram de 75 a 295 mil), cor e relevo em 2048, máscara em 1024, cerca de 1,8 MB. FPS não medido.

## Limites

- **Sem barba: não dá.** Embaixo da barba não há rosto no modelo. Testado em `h1`, com o queixo de outra cabeça: buracos e emendas. Há a barba inteira e a aparada, que encurta os fios sem cortar a malha: limpa em `h1` e `h2`; em `h3` e `h4` as pontas ficam um pouco amassadas.
- **Povos:** os rostos são os mesmos para os cinco; mudam os tons de partida de pele e cabelo. Nenhum modelo tem traços próprios de Ukhùr: é a mesma face com a pele escurecida.
- As mulheres têm quase a mesma face, com cabelos e feridas diferentes. As feridas fazem parte da malha e não saem. A `r7` tem uma gola.
- Em `h1` resta um fio ruivo acima da orelha quando o cabelo é escuro.
- A sobrancelha acompanha pouco a cor do cabelo.

## Na criação de personagem

`src/v8/89ma-criacao.js`. Linhas: Nome, Corpo, Rosto, Cor do cabelo (na `h4`, careca, Cor da sobrancelha), Barba e Cor da barba (só homem), Pele, Altura e Porte. Saíram Idade, Cicatriz e o rosto antigo: os modelos não têm essas variações. Em Altura e Porte aparece o corpo de hoje, cortado no pescoço, porque a cabeça dele ainda é a antiga.
A escolha fica em `player.appearance`: `rosto`, `hairColor`, `beardColor`, `corte` (`inteira` ou `aparada`) e `skin`; vai inteira para o save. `hair` e `beard` recebem o corte antigo mais parecido, para o corpo do jogo não destoar.
**No mundo, o personagem ainda usa a cabeça antiga.** Quem ligar o esqueleto novo lê `V8.rostoDe(player.appearance)` → `{rosto,cabelo,barba,pele,aparada}` e usa `V8.rostos.carrega(rosto)`, depois `tinge` e `apara`.
Cada cabeça é um pacote, `rosto-<nome>`, montado pelo `build.py`; abre só quando é escolhida. Roteiro: `ferramentas/foto/nuvem/rosto.json`.

## Rosto vivo

Pedido do padrão visual (`docs/PADRAO-VISUAL.md`, na interface). Nada foi baixado. Funciona sozinho em qualquer cabeça montada, sem ninguém chamar.

- **Pisca e olha:** a pálpebra é desenhada no material, sobre o globo do olho, que já existe na malha. O olhar desloca a íris até 2,4 mm.
- **Testa e boca:** deslocam pontos na placa de vídeo. Sobrancelha sobe até 4 mm, cenho fecha, canto da boca sobe, queixo desce até 3 mm e leva a barba.
- **Mandar no rosto:** `cabeca.userData.vida={olha:[x,y],dor,esforco,sono,para}`, cada valor de 0 a 1 (olhar de -1 a 1). Sem nada, pisca, olha em volta e respira.
- **Luz pintada:** havia, forte nas mulheres (meio rosto na sombra) e leve nos homens. Cada ponto da malha guarda quanto clarear. Sai a sombra larga; a marca pequena, o hematoma e o brilho pintado na pupila ficam.
- **Cabelo:** o brilho era branco e igual no fio todo. Agora toma a cor do fio e some entre as mechas.

**Não dá com estes modelos:** abrir a boca ou falar (não há boca por dentro nem dentes soltos), sorriso largo, fechar um olho com a pele franzida, mover cabelo mecha a mecha. Os cílios de cima são da malha e ficam no lugar quando o olho fecha. De muito perto, a pálpebra é lisa, sem poro.

Prévias: `previas/rostos/vida.mp4`, `vida-luz.jpg` (em cima antes, embaixo depois), `vida-cara.jpg` e `vida-fecha.jpg`. Custo em quadros: não medido.

## Medidas para as outras frentes

`docs/rostos-medidas.json`, em mm, a partir da origem entre os olhos.

- **Esqueleto, pescoço:** `pescoco.raios["-130"]` dá 24 raios em volta de `centro`, um a cada 15 graus, começando na frente (+z) e indo para +x; zero é onde não há pele. A malha é fechada embaixo, não tem beira aberta: a emenda é por corte nessa altura. `voltaInteiraAte` diz a altura mais baixa com a volta quase inteira (20 dos 24): -170 nos homens, -160 nas `l`, -110 a -150 em `r2` e `r4` a `r8`. Em `r1` e `r3` o cabelo cobre a nuca e não há volta: precisam de gola.
- **Esqueleto, pele:** `pele` e `pelePescoco` são a cor média da foto já sem luz pintada, linear. Na tela, a cor base é `foto × lin(appearance.skin) ÷ (pele × 1,3)`. Para o corpo casar com o pescoço: `lin(appearance.skin) × pelePescoco ÷ (pele × 1,3)`.
- **Armaduras, cabelo:** `cabelo` é a caixa [mínimo, máximo] do cabelo sem a barba. `volume` é o raio máximo a partir de (0, 25, -12), em 4 faixas de altura de 22,5 graus por 12 direções, da frente para +x. Coque da `h2` e pontas da `h1` passam de qualquer elmo justo: precisam achatar ou esconder o cabelo.

## Formato

`rostos.json`, por cabeça: `v` vértices, `i` índices, `min` e `max` da caixa, `pele` (cor média, linear), `pescoco` (centro e raio), `barba`, `olhos`, `boca` e `palpebra` (marcos em mm, de `ferramentas/rostos/marcos.json`).
`<nome>.bin`, tudo little-endian, nesta ordem:

| Parte | Tipo | Por vértice |
|---|---|---|
| posição | uint16 × 4 | x, y, z entre `min` e `max`; o quarto guarda a correção da luz pintada |
| normal | int8 × 4 | x, y, z; o quarto é o peso da barba, de 0 a 127 |
| uv | uint16 × 2 | 0 a 1, origem no alto à esquerda (`flipY=false`) |
| índice | uint16 | três por triângulo |

Imagens: `-cor.jpg`, `-nor.jpg` (relevo; `normalScale` 1, -1) e `-mas.jpg`. Máscara: R = fio, G = quanto do fio é barba, B = no fio, claro e escuro; na pele, quanto tinge (0 nos olhos e na gola).

## Encaixe no corpo

Origem entre os olhos, frente em +z, alto em +y, escala aproximada em metros (fator 0,8 sobre o modelo, escolhido a olho). Centro do pescoço a 13,2 cm abaixo da origem: homens (-0,003; -0,132; -0,041), raio 0,063; mulheres (0; -0,132; -0,020), raio 0,053. É um valor comum para cada sexo, medido nas cabeças `h` e `l`; conferir ao ligar no esqueleto de `teste/esqueleto`. Em algumas ruivas o pescoço acaba logo ali: a roupa precisa cobrir.
Código: `V8.rostos` em `src/v8/89m9-rostos.js` (`monta`, `tinge`, `apara`, `solta`).

## Refazer

`ferramentas/rostos/`: `abre.py` tira malha e fotos dos `.glb` para `m/`; `mascara.swift` separa as cabeças e acha fio, barba e pele, em `c/`; `assa.swift` reduz, refaz a UV e assa as fotos; `junta.py` faz o `rostos.json`; `mede.py` acha a luz pintada e as medidas; `pescoco.py`, os raios do pescoço. Compilar os dois com `comum.swift` e `-parse-as-library`. Os modelos originais não vão para o repositório.
