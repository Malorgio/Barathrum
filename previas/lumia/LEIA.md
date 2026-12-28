# Lumia, a cidade do Profeta: prévia

**Nada daqui está no jogo.** Cada ambiente só entra depois do sim de Felipe às fotos, um de cada vez. **Exterior, praça e templo central: aprovados por Felipe em 28/12.** **Torre oeste: pronta, espera o sim dele.**

## Abrir

`python3 ferramentas/servidor.py 8841` na raiz do repositório e, no navegador, `http://localhost:8841/previas/lumia/`.

WASD anda, Shift corre, arrastar olha. As teclas 1 a 8 mostram as câmeras (exterior, praça, chegada, beira, templo, baixo, nave, nomes) e 0 volta a andar. `?cam=praca` abre direto numa câmera.

## Medidas

A origem é o eixo da haste, no nível da praça: `x` para leste, `z` para o sul, `y` para cima, em metros. Todas ficam em `P`, no começo de `obra.js`. `confere()` no console mede a obra e põe ao lado da planta. Resultado de 28/12:

| Medida | Planta | Obra |
|---|---|---|
| Disco, diâmetro | 120 | 120 |
| Laje, espessura | 1,2 | 1,2 |
| Anel sem guarda-corpo | 4 | 4 |
| Níveis -1, -2 e -3, diâmetro no piso | 96, 72, 44 | 96, 72, 44 |
| Fundo do cone | -28 | -28 |
| Templo, diâmetro, parede e porta sul | 32, 1,8 e 5 | 32, 1,8 e 5 |
| Templo, topo da cúpula | 26 | 26,17 |
| Nave: anel das 12 colunas, plinto | 22,7 e 1,72 | 22,7 e 1,72 |
| Nave: octógono, janelas | 4,7 e 8 | 4,7 e 8 |
| Torres, diâmetro e centro | 16, ±32 | 16, ±32 |
| Torres, topo da cúpula | 17 | 17,17 |
| Torre oeste, parede | 1,4 | 1,4 |
| Torre oeste, mesa | 6,05 x 2,35 | 6,05 x 2,34 |
| Torre oeste, escada, diâmetro | 3,9 | 3,92 |
| Torre oeste, estantes | 11 | 10 (a 11ª cai na porta) |
| Colunatas, largura | 6 | 6 |
| Pinheiros e lampiões | 12 e 12 | 12 e 12 |
| Anel dos lampiões, raio | 51 | 51 |
| Chegada, lado | 10 | 10 |
| Assento do Profeta, ao sul do centro | 37,1 | 37,1 |

Os 17 cm a mais nas cúpulas são a espessura das nervuras de cobre. A agulha de metal fica acima da medida.

## Onde a planta e o resto não combinam

Vale a planta. Decisões tomadas, para Felipe confirmar:

1. A planta desenha 11 lampiões e o texto pede 12. O décimo segundo cairia no meio da chegada; foi para a beira dela, no mesmo anel.
2. Dois lampiões ficam a 1,8 m de um pinheiro. Os dois ficaram, com o pinheiro mais estreito.
3. A planta das torres põe a "porta da colunata" do lado de fora; a da cidade põe a colunata do lado de dentro. A porta olha para a colunata, como o texto pede; o resto da sala segue a planta da torre, sem espelhar.
4. O corte desenha o fundo do nível -3 com cerca de 37 m; o texto diz 44. Vale 44.
5. A imagem da praça mostra arcadas laterais, mais casas e lampiões grandes na frente, que a planta não tem. Não foram feitos.
6. A escada baixa de quatro degraus (0,6 m) em volta do templo e das torres vem da imagem; a planta não a proíbe.
7. O centro da porta sul tem uma coluna do templo atrás, como na planta: a chama se vê pelos lados dela.
8. A planta do templo só tem a porta sul. As colunatas encostam nele, mas não entram: para as torres se vai pela praça.
9. A altura das janelas do templo não está na planta, só o ângulo. Ficaram no tambor de cima, abaixo do anel das colunas.
10. A imagem do templo mostra luminárias modernas. Aqui são tubos de bronze e ferro com chama dentro, abertos em cima e embaixo: a luz sai em dois cones.
11. A planta desenha as colunas com 1,72 m. É a medida do plinto; o fuste tem 1,2 m, como na imagem.
12. Torre oeste: a estante que a planta desenha a leste ficaria na frente da porta. São dez.
13. Torre oeste: a escada, no ponto da planta e com 3,9 m, furaria a parede. Veio 60 cm para dentro e ganhou um recanto redondo escavado na parede.
14. Torre oeste: a imagem tem uma janela aberta ao lado da escada. Um dos nichos cegos do sul virou janela de verdade, e por isso se vê também da praça. A vista é a praça e as nuvens, não a cidade de torres da imagem.
15. A mesa da planta é bem mais larga que a da imagem. Vale a planta.
16. Caneta moderna da imagem virou pena.

## Torre oeste por dentro

Fica em `torre-oeste.js`. Dez estantes em arco com livros, maços e rolos, mesa longa com o caderno aberto e a vela, escada caracol de 35 degraus gastos até o mirante, arca, armário, banco de pedra e tapete sem símbolo. A letra do caderno não se lê: o fragmento que o jogador lê fica para a integração. A luz da janela e a da vela são medidas em cada vértice ao abrir, com sombra (`assaSala` em `materia.js`); por quadro só custa a soma. Anda-se nos dois pisos; a grade não deixa cair pelo furo nem de lado da escada.

## Templo por dentro

Doze colunas, octógono vermelho rebaixado (o fundo fica 35 cm abaixo do piso) com a chama, oito janelas com feixe cinzento, piso em anéis e raios, banco corrido na parede. Sem altar, trono, fonte ou loja. A luz das arandelas é conta feita no material, só dentro da sala; a grade de luz separa o que está dentro do que está fora. O espelho do piso sobe para a altura da sala quando a câmera entra.

## Andar, vento e queda

Provado por número: parede, coluna, canteiro, torre, lampião e Profeta barram; templo e colunatas se sobem pelos degraus. Nos últimos 8 m o vento empurra de leve para fora, em rajadas, e menos em quem está parado. Quem passa da beira cai nas nuvens, a tela escurece e a pessoa volta à chegada. Dano e perda por queda ficam para a integração.

## Arquivos

- `obra.js`: medidas e ferramentas de alvenaria. `cidade.js`: disco, cone, templo, torres, colunatas, canteiros, lampião e pinheiro.
- `materia.js`: pedra, cobre, bronze, chão molhado com reflexo, luz das chamas em grade e sombra assada ao abrir.
- `profeta.js`: cabeça do corpo do jogo e manto. O manto é pano simulado em `ferramentas/manto.mjs`; `zsh previas/lumia/ferramentas/manto.sh` refaz `dados/manto.bin` em uns 40 s.
- `ceu.html`: faz `dados/ceu.jpg`. Abrir com `?w=6144&salva=1` pelo servidor; sai em `ferramentas/assados/lumia-ceu.bin`, que é um JPG.

## Falta

- O sim de Felipe à torre oeste; depois colunata e torre leste, níveis -1, -2 e -3, nessa ordem.
- A torre leste por dentro e os três níveis de baixo são só casca.
- Entrada no jogo do que já foi aprovado (exterior, praça e templo) ainda não começou. No documento, cair da beira mata; na prévia, volta à chegada.
- FPS no M1, na tomada e sem outro jogo aberto. As medidas tiradas até aqui, com o Mac em uso, não valem como prova.
- Nenhum som foi posto.
