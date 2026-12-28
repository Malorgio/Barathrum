# Lumia, a cidade do Profeta: prévia

**Nada daqui está no jogo.** Cada ambiente só entra depois do sim de Felipe às fotos, um de cada vez. | Ambiente | Situação em 28/12 |
|---|---|
| Exterior e praça | aprovados por Felipe |
| Templo central | aprovado por Felipe |
| Torre oeste | aprovada por Felipe |
| Colunata e torre leste | Felipe mandou seguir antes de ver as fotos; a aparência espera a confirmação dele |
| Nível -1, galeria | Felipe mandou seguir antes de ver as fotos; a aparência espera a confirmação dele |
| Nível -2, cisterna e depósitos | Felipe mandou seguir antes de ver as fotos; a aparência espera a confirmação dele |
| Nível -3, câmara da haste | pronta, espera o sim dele |

## Abrir

`python3 ferramentas/servidor.py 8841` na raiz do repositório e, no navegador, `http://localhost:8841/previas/lumia/`.

WASD anda, Shift corre, arrastar olha. As teclas 1 a 9 mostram as câmeras (exterior, praça, chegada, beira, templo, baixo, nave, nomes, cântaro) e 0 volta a andar. Níveis de baixo: G galeria, F fresta, C cisterna, L lenha e sal, V velas e rede, B escada em caracol, H câmara da haste, O o furo, P pilares. J põe a pessoa de pé na câmara, que não tem porta. `?cam=praca` abre direto numa câmera.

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
| Torre leste, parede | 1,4 | 1,51 (com o reboco de dentro) |
| Torre leste, degrau e água do cântaro | 4,1 e 2,3 | 4,1 e 2,32 |
| Torre leste, boca do sino | 3,6 | 3,6 |
| Torre leste, vão da varanda | 3,1 | 3,22 |
| Colunatas, largura | 6 | 6 |
| Nível -1: piso e diâmetro | -7 e 96 | -7 e 96 |
| Nível -1: poço fechado, janelas | 46,2 e 12 | 46,2 e 12 |
| Nível -1: quadro da escada | 16,2 x 15,3 | 16,64 x 15,02 |
| Nível -2: piso e diâmetro | -14 e 72 | -14 e 72 |
| Nível -2: cisterna | 30,4 x 18,8 | 30,4 x 18,8 |
| Nível -2: depósito, largura | 17,8 | 18,68 (com a cornija) |
| Nível -3: piso e diâmetro | -21 e 44 | -21 e 44 |
| Nível -3: círculo rebaixado | 13,7 | 13,7 |
| Nível -3: pilares, base e raio do anel | 3,5 e 13,2 | 3,5 e 13,2 |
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
17. Torre leste: a planta abre 3,1 m do lado de fora com o nome de porta. A porta fica na colunata, e esse vão virou a varanda da imagem.
18. Torre leste: a sala é redonda, com abóbada, porque a planta é redonda. O salão comprido de abóbada de berço da imagem foi para a colunata.
19. Torre leste: cântaro e sino têm o tamanho da planta, bem maior que o da imagem. O cântaro foi 25 cm para leste, para a escada passar.
20. **Nível -1: nenhuma planta mostra onde a escada sai na praça.** O quadro dela cai embaixo do assento do Profeta. O lance que sobe para em um alçapão de bronze fechado, até Felipe decidir.
21. Nível -2: as escadas dos dois níveis não caem no mesmo ponto na planta. O lance que desce do -1 chega a um portão em -10,5 e um caracol leva dali ao piso, dentro do quadro da planta.
22. Nível -2: a imagem mostra a escada perto da janela; a planta põe a escada ao sul e a cisterna ao norte. Vale a planta: da câmera da imagem não se vê a escada.
23. Nível -2: a janela grande não está na planta nem no texto. Veio da imagem e ficou ao norte, depois da água. **Por fora, no cone, ela ainda não existe.**
24. Nível -2: o segundo andar de arcos da imagem não cabe em 7 m. Ele é o poço fechado do nível -1 visto por dentro, sem acesso.
25. Nível -2: a cidade de torres atrás da janela da imagem não foi feita. Fora de Lumia só há nuvem.
26. Nível -3: na imagem os pilares ficam dentro do círculo rebaixado; na planta, em volta dele, a 13,2 m do centro. Vale a planta.
27. Nível -3: a sala da imagem é muito mais alta. Entre os dois pisos do corte há 7 m; a cúpula é abatida e fecha a 6,6 m. Por isso os pilares são mais baixos e grossos.
28. Nível -3: a planta não desenha janela; o texto e a imagem pedem. São duas, altas, ao norte. **Por fora, no cone, ainda não existem.**
29. Nível -3: a luminária moderna virou tubo de ferro com chama, aberto em cima e embaixo.
30. **Nível -3: a câmara não tem porta, como manda o texto, e nada diz como se chega lá.** Na prévia só a tecla J leva. Felipe decide.

## Torre oeste por dentro

Fica em `torre-oeste.js`. Dez estantes em arco com livros, maços e rolos, mesa longa com o caderno aberto e a vela, escada caracol de 35 degraus gastos até o mirante, arca, armário, banco de pedra e tapete sem símbolo. A letra do caderno não se lê: o fragmento que o jogador lê fica para a integração. A luz da janela e a da vela são medidas em cada vértice ao abrir, com sombra (`assaSala` em `materia.js`); por quadro só custa a soma. Anda-se nos dois pisos; a grade não deixa cair pelo furo nem de lado da escada.

## Colunata e torre leste

Fica em `torre-leste.js`. Nove arcos cegos com medalhões de mosaico, o cântaro de Mirem sobre a bacia redonda, com canecas de bronze, o sino sem badalo sobre calços, a varanda com balaustrada de rosáceas e duas folhas de vidro, onze tochas e dois braseiros. A colunata ganhou abóbada de berço, piso xadrez e balaustradas nas pontas; a passagem para o templo é porta de madeira fechada, porque a planta do templo só tem a porta sul.

## Nível -1, galeria das janelas

Fica em `galeria.js`. Um setor de 30 graus, com janela, pilares, abóbada de arestas e candeia, repetido onze vezes; o do sul é peça única, com as escadas. Cada janela tem sete frestas: seis de vidro âmbar e a do meio aberta para as nuvens. O poço do meio é fechado por chapas de bronze rebitadas, sem maçaneta e sem explicação.

## Nível -2, cisterna e depósitos

Fica em `cisterna.js`. Água verde escura e parada, com vapor frio e reflexo, arcada em volta, nave larga ao norte até a janela, lanternas de ferro. Depósito a oeste: lenha empilhada, sal em caixotes, sacos e pães. A leste: redes secando, cabos, pães de cera e velas penduradas. Não se entra na água: a borda barra. Nada explica nada, e não há sinal de banho ritual.

## Nível -3, câmara da haste

Fica em `haste.js`. Parede de pedra que sobe e fecha em cúpula abatida, círculo rebaixado com cinco degraus a leste, laje que avança a oeste, seis pilares de bronze que não sustentam nada, doze tubos de chama com seus cones na parede, doze bases de coluna vazias, duas janelas altas com luz fria e a haste, do teto ao furo do piso. O furo não tem fundo visível, e uma borda impede cair. Nada explica a haste. A ponta, em -28 m, segue sem acesso, como pede o texto.

Só o nível em que a câmera está é desenhado; a escada entre os dois desenha ambos.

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

- O sim de Felipe às fotos da torre leste, da galeria, da cisterna e da câmara da haste.
- Decidir a saída da escada na praça (item 20) e abrir, por fora do cone, as janelas da cisterna e da câmara (itens 23 e 28).
- Decidir como se chega à câmara da haste, ou se não se chega (item 30).
- Entrada no jogo do que já foi aprovado (exterior, praça, templo e torre oeste) ainda não começou. No documento, cair da beira mata; na prévia, volta à chegada.
- FPS no M1, na tomada e sem outro jogo aberto. As medidas tiradas até aqui, com o Mac em uso, não valem como prova.
- Nenhum som foi posto.
