# As serras em volta de Aldermere (prévia, fora do jogo)

Parte "montanhas" da frente Natureza; continua `docs/HORIZONTE.md` (fases 4, 5 e parte da 7). **Só aparece com `?serra=nova`.** O jogo normal não muda até Felipe aprovar.

## O que estava errado

- **Montanha cortada e suspensa.** Entre z 40 e 215 a serra do horizonte usava uma conta antiga e ficava até 60 m acima do chão de verdade.
- **Serra apagada demais.** O jogo escondia um retângulo só, a soma dos trechos das cinco estradas, e sumia com montanha onde não havia chão montado.
- **Marcos chapados** da versão 7 (torre, vigia, aqueduto), sem textura. Nenhum texto os cita.
- **Névoa ao contrário.** O morro a 200 m tinha mais névoa que a montanha a 800 m.
- Encosta lisa, com neve em faixa de altura.

## O que a prévia faz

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

- Uma rodada de fotos saiu toda preta, sem erro no console. Não se repetiu em quatro rodadas seguintes; causa desconhecida. Vigiar antes de entrar no jogo.
- O pico a sudoeste e o Espeto do Sal ainda são muito regulares vistos de longe.
- A encosta branca perto das ruínas, a noroeste, é chão de perto e não entrou nesta prévia.
- Imagens de antes e depois em `imagens/`.
