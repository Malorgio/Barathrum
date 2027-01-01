# Padrão visual da pessoa: corpo, rosto, armas e armaduras

01/01/2027. Ordem de Felipe: "corpos, rostos, armas e armaduras novas. precisam casar com armonia e ter a mesma qualidade visual de modelagem animacoese texturas para evitar o efeito de artificial e engessado".

Vale para `teste/esqueleto`, `teste/rosto`, `teste/itens-raros` e `teste/armaduras`. **Nenhuma peça está pronta sozinha: só está pronta na pessoa montada, em movimento.**

## A régua

A régua é a cabeça dos modelos de Felipe (24 mil triângulos, cor e relevo em 2048). O que está do lado dela sobe até ela; a cabeça não desce, salvo se o M1 não aguentar, e aí tudo desce junto. Os valores abaixo são o ponto de partida; a prova conjunta acerta.

## Modelagem

- **Escala única, em metros, sobre o corpo de `teste/esqueleto`.** Cabeça, luva, cabo de arma e elmo usam as medidas de `docs/ESQUELETO.md`. Nada de escala a olho.
- **Mesmo nível de detalhe a olho.** Na mesma foto, nenhuma parte pode ter quina facetada ao lado de outra lisa. Detalhe grande é malha; detalhe pequeno (trama, arranhão, poro) é relevo na textura.
- **Espessura em tudo:** gola, barra, chapa e couro têm beira. Nada de folha de papel.
- **Assimetria e uso:** nenhuma peça é espelho perfeito. Gasto onde a mão pega, o cinto roça e o chão suja.
- **Emendas escondidas por coisa de verdade:** pescoço com gola, pulso com punho, tornozelo com cano de bota.

## Material

| Material | Metal | Aspereza | Cuidado |
|---|---:|---|---|
| pele | 0 | 0,45 a 0,65 | mesma cor no rosto, pescoço e mãos |
| cabelo e barba | 0 | 0,45 a 0,6 | brilho em faixa, não em plástico |
| lã e linho | 0 | 0,85 a 1 | sem brilho; trama do tamanho real |
| couro | 0 | 0,5 a 0,8 | claro na dobra, escuro no suor |
| ferro e aço usados | 1 | 0,3 a 0,6 | arranhão mais liso, ferrugem sem metal |
| madeira | 0 | 0,6 a 0,85 | escura onde a mão pega |

- Luz e sombra não vêm pintadas na textura: quem ilumina é o jogo.
- Cor contida, a mesma paleta em todas as frentes. Nenhuma peça mais saturada que o rosto.
- A nitidez é parecida entre vizinhos. Gola borrada ao lado de rosto nítido reprova.
- Chuva, frio, sangue e sujeira passam por todos os materiais juntos, não só pela roupa.

## Movimento

- **Peso:** todo golpe tem preparo, impacto e volta. Arma pesada atrasa o ombro e puxa o tronco.
- **Nada começa nem para junto:** quadril, tronco, braço e cabeça saem em tempos diferentes.
- **A roupa chega depois do corpo:** saia, capa, cinto e bolsa atrasam e assentam.
- **A mão fecha no cabo de verdade**, e o escudo fica no antebraço.
- **Parado não é imóvel:** respira, troca o peso, olha em volta. Ciclo que se repete igual reprova.
- **O rosto não pode ser máscara:** no mínimo piscar, olhar e respirar. Hoje a cabeça é uma peça só e não faz nada disso. A frente do rosto estuda como e diz o que dá.
- Pé que escorrega, pele que atravessa a roupa e ombro que quebra reprovam.

## Prova conjunta

Um homem e uma mulher, com cabeça, corpo, arma e veste novos, em três conjuntos: pano, malha e couraça.

1. De perto, a três metros e de longe; frente, lado e costas.
2. De dia, de noite com tocha e na chuva.
3. Vídeo curto: parado, andar, correr, golpear, aparar, rolar e sentar na fogueira.
4. Triângulos, chamadas de desenho e memória da pessoa inteira, antes e depois. FPS só medido no M1, na tomada.

**Reprova:** cabeça que parece colada, mão de outra cor, arma mais nítida que a mão, roupa inflada, movimento de boneco.

A prova é montada pela conversa da interface. Felipe vê as imagens antes de qualquer instalação.

## Quem faz o quê

| Encontro | Dono | Entrega para o outro |
|---|---|---|
| cabeça e pescoço | esqueleto | rosto entrega a beira do pescoço e a cor média da pele |
| cor da pele do corpo | esqueleto | usa a mesma conta de `V8.rostos.tinge` |
| elmo, capuz e coroa no cabelo | armaduras | rosto diz o volume de cada cabelo |
| luva e cabo | esqueleto fecha a mão | itens raros dá a grossura do cabo; armaduras, a da luva |
| gola, punho e cano | armaduras | esqueleto dá a medida |
| aço, couro e madeira | itens raros (`V8.banca`) | armaduras usa os mesmos materiais |
