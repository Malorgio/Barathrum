# Mata sem Fundo: a floresta antiga

Pedido de Felipe (27/12/2026): "faça o redesign da mata funda, atualmente parece uma miniatura de arvores, faça la um bioma de uma floresta inspirada na terra media".

**Estado em 27/12/2026: prévia, à espera do sim dele.** Só abre com `?mata=nova`. Sem o parâmetro, o jogo é o de sempre.

O nome "Mata Funda" não existe no jogo. O lugar tratado aqui é a **Mata sem Fundo** (`REG`, em `src/v8/89zg-ilha-viva.js`), no noroeste da ilha: x de -6400 a -1500, z de -3500 a -500, cerca de 9 km². A Mata do Meio, ao sul dela, não mudou. **Felipe ainda não confirmou que é este o lugar.**

Fotos: [previas/mata-sem-fundo](../previas/mata-sem-fundo/LEIA.md).

## Por que parecia miniatura

Medido no jogo, num raio de 60 m. A personagem tem 2,05 m.

| | Miolo (-3000,-2600) | Encosta (-4300,-1600) |
|---|---|---|
| Árvores por hectare | 271 | 283 |
| Altura: menor, mediana, maior | 7,3 · 17,5 · 28,2 m | 6,8 · 12,6 · 28,6 m |

1. Uma altura só. Quase tudo fica entre 10 e 20 m, seis a oito vezes a personagem, com tronco de uns 40 cm de raio.
2. Uma árvore sorteada por célula de 6,4 m: espaço igual entre todas, como maquete.
3. Copa estreita, em pirulito. Do alto se via o chão entre elas.
4. Folha e agulha grandes: a foto de um ramo de um metro esticada em galho de três.
5. Chão nu: nem broto, nem raiz, nem tronco grande caído.
6. Nenhuma bruma entre os troncos, então nada parecia longe.

## O que a floresta nova tem

| Camada | Altura | Contado num raio de 60 m do ponto (-3060,-2540), antes de abrir as trilhas |
|---|---|---|
| Anciãs (três folhosas e uma conífera) | 42 a 61 m | 6; raio do tronco de 1,3 a 1,6 m |
| Altas | 25 a 43 m | 15 |
| Médias | 12 a 24 m | 33 |
| Novas | 3 a 8 m | 32 |

- **Árvore de arco:** uma das anciãs fica de pé sobre sete raízes, e se passa por baixo do tronco.
- **Raiz e encosta:** a base acompanha a ladeira; o tronco fica a prumo.
- **Clareiras** onde a copa abre, tronco tombado com o prato de raiz, tronco partido, pedra com musgo em ninhada, samambaia e broto.
- **Cor:** ouro, oliva, verde e ferrugem, apagados, em manchas do lugar. A conífera manda no alto e a mata rareia antes da neve.
- **Bruma** baixa entre os troncos; do alto ela abre, para se ver a serra.
- **Colisão** em troncos, raízes grossas, troncos caídos e pedras de mais de 60 cm.

É desenho próprio: nenhum lugar, nome ou peça de Tolkien, dos filmes ou de Oblivion. As imagens de Felipe serviram para escala, luz e composição.

## Trilhas

Pedido de Felipe (27/12/2026): "faça trilhas dentro da mata sem grandes pavimentações apenas alguma diraçao para conectar com as estradas principais".

Quatro caminhos de terra pisada, de um metro e pouco de largura, sem pedra, sem guia e sem placa. A direção vem do chão limpo, do mato baixo na borda e das árvores que se abrem.

| Trilha | De | Até | Comprimento |
|---|---|---|---|
| Arco | estrada Aldermere–Ferrugal, (-3524,-1974) | miolo da mata e trilha do gelo, (-3354,-2703) | 1.229 m |
| Baixa | estrada Aldermere–Ferrugal, (-2600,-1036) | contorna a nascente do rio e chega ao miolo | 2.729 m |
| Poente | estrada Aldermere–Ferrugal, (-3104,-1708) | estrada Ferrugal–Derradeira, (-4010,-1402) | 1.137 m |
| Sul | estrada Aldermere–Ferrugal, (-2964,-1232) | estrada Ferrugal–Derradeira, (-3858,-815) | 1.237 m |

- O traçado foi calculado sobre o relevo do jogo, em malha de 3 m: menor esforço, longe de água, de degrau de rocha e de encosta de mais de uns 45°, que no jogo empurra a personagem. A do Sul ia até a estrada do oeste, mas quatro degraus fora da mata travavam o passo. Nenhuma ponte e nenhum corte no terreno.
- Árvore de arco sobre a trilha: uma ou duas por caminho, onde o chão é plano. O caminho passa entre as raízes.
- Leito: foto `brown_mud_leaves_01` (Poly Haven, CC0, já no jogo), puxada para o pardo, com a borda comida por ruído.

## Como é feito

- `src/v8/89yc-mata-funda.js`, arquivo novo. `V8.mataFunda.K(x,z)` diz onde ela está; `clar`, onde abre.
- Gancho em `89y-ilha-mata.js`: onde `V8.ambiente.propria(x,z)` é verdade, a mata de hoje não nasce.
- Três níveis: malha inteira, malha leve e retrato até 1 km. O recorte da folha ao longe usa grão preso à carta; sem isso, cada galho virava uma folha gigante.
- `assets/ilha/galho-c.jpg` e `galho-a.jpg` são compostos por `ferramentas/mata/galhos.html` com as folhas fotografadas que já estavam no jogo. Nada foi baixado.

## Provas

- Colisão, empurrando a personagem para dentro do tronco: 40 posições nas anciãs e 156 nas altas, nenhuma dentro. Sob o arco, livre.
- Trilhas: a personagem andou de verdade, ida e volta, nos cinco pontos mais íngremes de cada uma (40 travessias de uns 16 m), e também por baixo de dois arcos: passou em todas. Folga mínima até um tronco, raiz ou pedra em todo o traçado: 0,87 m. **Não** percorri as trilhas inteiras a pé.
- Nenhum erro no console, na versão montada, com e sem `?mata=nova`.

## Quadro: ainda não serve para o jogo

Medido em 27/12 no M1, 1152 × 648, no ponto (-3060,-2540), parado, em três pares alternados no mesmo jogo aberto, com o Barathrum de Felipe aberto ao lado: os números absolutos não valem, só a diferença.

| | Mata de hoje | Mata nova | Diferença por par | Triângulos |
|---|---|---|---|---|
| Na tomada, carga 9 a 13, sem trilhas | 60,4 a 62,6 ms | 77,3 a 80,0 ms | 15 a 19 ms | 1,60 e 3,38 milhões |
| Na bateria, carga 3 a 4, com trilhas | 41,7 a 45,2 ms | 54,5 a 57,6 ms | 12 a 13 ms | 1,59 e 3,33 milhões |

A nova custa 12 a 19 ms a mais neste ponto. Com o teto de 33 ms, **não pode entrar assim.** Não medi andando, em luta, nem com o Mac livre.

## Falta, depois do sim

1. Baixar o custo: passada de profundidade antes da folhagem, sub-bosque em três níveis, sombra só das anciãs e das altas, menos folha por copa a mais de 40 m. Medir em pares com o Mac livre.
2. Riacho e dois mirantes. O curso do riacho mexe no terreno: combinar com a conversa da ilha.
3. Som da mata e bichos: usar os que o jogo já tem. A regra do lugar no mapa ("tocha vale meia distância; o som orienta") ainda não existe.
4. Percorrer a pé as estradas que cruzam a mata e a chegada a Ferrugal.
5. Conferir noite, chuva e neve.
