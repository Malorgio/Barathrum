# As serras em volta de Aldermere (no jogo desde 25/12)

Parte "montanhas" da frente Natureza; continua `docs/HORIZONTE.md` (fases 4, 5 e parte da 7). **Aprovadas por Felipe em 25/12 e ligadas no jogo normal.** `?serra=velha` volta às antigas, só para comparar.

## O que estava errado

- **Montanha cortada e suspensa.** Entre z 40 e 215 a serra do horizonte usava uma conta antiga e ficava até 60 m acima do chão de verdade.
- **Serra apagada demais.** O jogo escondia um retângulo só, a soma dos trechos das cinco estradas, e sumia com montanha onde não havia chão montado.
- **Marcos chapados** da versão 7 (torre, vigia, aqueduto), sem textura. Nenhum texto os cita.
- **Névoa ao contrário.** O morro a 200 m tinha mais névoa que a montanha a 800 m.
- Encosta lisa, com neve em faixa de altura.

## O que as serras novas fazem

- `ferramentas/serras/esculpe.js` esculpe duas áreas de 2.200 m (vila e vale da estrada do sul): bacias de rio em três escalas, pedra que desliza, estrato inclinado. Os picos aprovados mantêm nome, lugar e altura geral.
- Neve decidida por altura, sombra, inclinação e fenda. Mata até a linha das árvores.
- Perto do jogador vale o chão que se pisa; a escultura cresce entre 230 e 390 m de distância.
- A serra só some nas células de 107,5 m que já têm chão de perto.
- Rochedos grandes com costela e fenda. Névoa de dia aberto limitada fora do fundo do vale; com tempo fechado, igual a antes.

## Refazer a escultura

O relevo de entrada sai do próprio jogo (altura do chão em grade de 1024 x 1024). Se o relevo perto da vila mudar, é preciso tirar de novo e rodar o escultor. Resultado em `assets/serras/`.

## Medidas (25/12, cópia de teste, prévia e jogo atual alternados, duas vezes cada)

| Lugar | Prévia (qps) | Atual (qps) |
|---|---|---|
| Vila, leste | 54,2 e 45,0 | 48,0 e 51,0 |
| Vila, oeste | 54,6 e 49,8 | 50,4 e 48,6 |
| Lago | 59,4 e 47,2 | 57,4 e 59,8 |
| Estrada do sul | 60,2 e 60,2 | 60,2 e 60,2 |

Depois disso só mudou o relevo dos picos do sul (mesmo número de triângulos).

## Em aberto

- Uma rodada de fotos saiu escura. A cor do fundo é a da névoa das zonas fechadas (`0b0a09`), então o personagem estava num interior, não era defeito de imagem. Não se sabe o que o levou para lá; não se repetiu.
- O pico a sudoeste e o Espeto do Sal ainda são muito regulares vistos de longe.
- A encosta branca perto das ruínas, a noroeste, é chão de perto e não entrou nesta prévia.
- Imagens de antes e depois em `imagens/`.

## Ao entrar no jogo (25/12)

- Céu fechado: a serra era mais clara que a nuvem atrás dela (já era assim antes). Agora escurece com a altura e o pé some na névoa.
- Tempo virando: a névoa do pé da serra some junto com a do chão, na mesma cor.
- Neve do chão de perto na estrada do sul: era faixa dura de 95 a 150 m; agora só onde a encosta segura, como nas outras estradas.
- Rochedos com quase metade dos triângulos. Vila, serras novas e antigas: 57 a 60 e 60 qps com o Mac livre; 35 e 36 com ele carregado.
- Juntas com a Aldermere nova: dia, tarde, noite, chuva, tempestade e névoa sem erro (`imagens/cidade-*.jpg`). A escultura não precisou ser refeita: começa a 230 m do centro, fora do contorno da cidade. O ar sobre a serra usa os valores novos da main.
- Com a cidade nova: cripta, volta à praça e save sem erro. Quadros por segundo, com o Mac dividido: novas 29 a 31, antigas 33 a 43 (rodadas separadas, variam muito).
- Tempo de quadro, desligando partes na mesma partida: leste 25,2 ms (novas) e 28,6 (antigas); oeste 23,0 e 21,4. O anel novo custa de 0,8 a 1,7 ms. Repetir com o Mac livre.

## Emenda entre malhas (26/12)

- **Perto e longe:** o chão de perto agora sobe e muda de cor junto com a serra entre 150 e 380 m; pinheiros e pedras sobem com ele. A arte da serra entrou como camadas da textura do chão, porque `V8.chaoLonge` já usa as 16 texturas que a placa permite: não somar outra.
- **Linha reta em (1237, 776):** era a divisa das malhas de Salmoura (84) e do sudeste (84e), com regras diferentes de cor e de neve. O vermelho e a linha da neve agora nascem na divisa e crescem em 650 m.
- **Resta:** cacos de neve na encosta a leste de (-1343, -1002), onde duas malhas se cruzam; já existiam antes. Quadros por segundo da emenda não medidos.
- **Fio claro pontilhado** no contorno do morro em `mata`: só nas fotos da nuvem (placa virtual). No Mac, na mesma cena, a borda sai limpa.
