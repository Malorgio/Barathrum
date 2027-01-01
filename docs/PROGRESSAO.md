# Progressão do personagem e desafio dos inimigos

Sistema aprovado por Felipe em 26/12/2026. **No código desde 26/12:** `src/v8/89m0-atributos.js` (atributos, classes, dano, regiões, save) e `src/v8/89zz9-ficha.js` (ficha, fogueira azul, montaria, reforço). Os números são ponto de partida e se ajustam em luta.

## O ciclo

Lutar, ganhar Lume, achar uma fogueira azul, subir um nível, usar um item que antes não dava e ir mais longe. Morrer deixa o Lume no chão.

## Nível

Pedido de Felipe em 26/12: 5 pontos por nível, máximo de 99, curva exponencial.

- **Só em fogueira azul.** Fogueira comum descansa, aquece, cozinha e repara. A ficha é de leitura: sem botão de subir de nível.
- Um nível dá **5 pontos**, escolhidos ali mesmo; dá para voltar atrás antes de entregar o Lume.
- Custo do nível n para o seguinte: `200 × 1,06^(n-1)`. Do 1: 200. Do 12: 380. Do 28: 964. Do 50: 3.476. Do 75: 14.916. Do 98: 56.977. Do 1 ao 99: 1.003.259 Lume.
- Pela tabela de inimigos, são 786 mortes comuns do 1 ao 99, sem contar chefes: 75, 89, 131, 201 e 292 por faixa.
- Um lugar proposto por região para a fogueira azul: Nevoeiro, Aldermere, Salmoura, Derradeira, Ferrugal, Aurelia, Hrafnvik e Ukhumar. Fora das casas, sem marcador; a cor se vê de longe à noite.
- Saem a experiência e as três melhorias avulsas da fogueira (vida, fôlego e dano).
- Quem já tem save recebe em pontos e Lume o que tinha comprado; nada se perde.
- No nível 99 são 570 pontos de 792: não dá para ter tudo.

## Oito atributos, de 1 a 99

Valor efetivo `ef`: cada ponto até 30 vale 1; de 31 a 60 vale 0,5; de 61 a 99 vale 0,25.

| Atributo | O que faz | Conta de partida |
|---|---|---|
| Vigor | vida, frio e doença; tônicos | vida `50 + 6 × ef`; tônico dura até +60% e rende até +30% |
| Fôlego | golpes, esquivas e carga | fôlego `70 + 3 × ef`; peso vestido `28 + 1,5 × ef` kg |
| Força | arma pesada, firmeza do escudo | pela nota da arma |
| Agilidade | lâmina leve, qualidade da esquiva, mãos | pela nota da arma; gestos `-0,4% × ef`; espera de comida e bebida |
| Percepção | arco, besta e ponto fraco | pela nota da arma |
| Inteligência | remédios, óleos e reparo; sem magia | conserto `-0,7% × ef`; curativo `+0,4% da vida × ef`; gestos `-0,3% × ef`; espera de curativo, tônico e óleo ([STATUS-E-CINTO.md](STATUS-E-CINTO.md)) |
| Carisma | preços e conversas | como hoje |
| Sorte | achados e golpe crítico | crítico `3% + 0,3% × ef`, fere 1,5 vez |

## Classes

Aprovadas por Felipe em 26/12. Todas nascem no nível 1 com **80 pontos**, distribuídos de modo diferente. Nenhuma fecha caminho: a classe é o ponto de partida.

| Classe | Vig | Fôl | For | Agi | Per | Int | Car | Sor |
|---|---|---|---|---|---|---|---|---|
| Cavaleiro | 14 | 13 | 14 | 7 | 7 | 8 | 11 | 6 |
| Guerreiro | 13 | 12 | 15 | 10 | 8 | 6 | 8 | 8 |
| Caçador | 10 | 12 | 9 | 12 | 15 | 8 | 6 | 8 |
| Ladrão | 8 | 11 | 7 | 15 | 12 | 8 | 8 | 11 |
| Penitente | 15 | 11 | 13 | 7 | 7 | 11 | 10 | 6 |
| Coveiro | 12 | 14 | 13 | 8 | 9 | 9 | 5 | 10 |
| Druida | 12 | 12 | 8 | 9 | 13 | 13 | 6 | 7 |
| Bruxo | 8 | 9 | 7 | 10 | 11 | 16 | 7 | 12 |
| Bardo | 9 | 10 | 7 | 12 | 10 | 10 | 15 | 7 |

### Pacote inicial

Só peça comum ou incomum: nenhuma rara com nome.

| Classe | Começa com |
|---|---|
| Cavaleiro | Gládio, Redondo, Camisa de malha, Óleo de arma, Curativo ×2, Pão ×2 |
| Guerreiro | Machadinha, Broquel, Gibão de couro, Pedra de amolar, Curativo ×3, Carne seca ×2 |
| Caçador | Arco curto, Flechas ×20, Gibão de couro, Capuz de lã, Armadilha, Carne seca ×3 |
| Ladrão | Punhal de caça, Colete de corda, Capa encerada, Corda, Vela de sebo ×3, Lume ×30 |
| Penitente | Clava, Tampa de barril, Gambeson, Vela de cera ×3, Curativo ×2, Pão ×1 |
| Coveiro | Pá de coveiro, Trapos, Luvas de couro, Lamparina, Corda, Pão ×2 |
| Druida | Bordão, Manto de pele, Bolsa de ervas, Ervas ×4, Mel em favo ×2, Água ×2 |
| Bruxo | Misericórdia, Véu, Capa de névoa, Antídoto ×2, Curativo com mel ×3, Ervas ×3 |
| Bardo | Seax, Túnica, Capa de lã, Alaúde, Vinho ×2, Pão ×2, Lume ×60 |

Guerreiro, Ladrão, Bardo, Bruxo e Druida já existem no jogo com esses nomes, e há falas que dependem deles.

## Armas

- Cada arma pede atributo e cresce com ele. Notas, por ponto efetivo: A 3%; B 2,2%; C 1,6%; D 0,9%.
- Dano: `base × (1 + soma das notas × ef) × (1 + 8% por reforço)`.
- Abaixo do pedido: dano × 0,6 e mais fôlego por golpe.
- Reforço de +1 a +5 na forja, com metal achado no mundo e Lume.
- O golpe que encosta, fere. Não há sorteio de acerto, nem para o jogador nem para o inimigo.
- Arma pesada quebra postura; lâmina leve vence pela abertura.

## Peso vestido

Regra em `src/v8/89zz8-peso.js`, pedida por Felipe em 26/12. Conta só o que está no corpo: armadura, peças, armas nas mãos e escudo. O limite é `28 + 1,5 × ef` do Fôlego.

| Passo | Até | Corrida | Natação | Ritmo do golpe | Gasto de fôlego | Volta do fôlego |
|---|---|---|---|---|---|---|
| leve | 40% | 6,5 m/s | 2,5 m/s | 100% | 1 | 100% |
| média | 70% | 6,2 m/s | 2,2 m/s | 97% | 1,10 | 94% |
| pesada | acima | 5,9 m/s | 1,8 m/s | 92% | 1,25 | 84% |

- A mochila tem limite próprio, `60 + 6 × Força` kg, e só freia quando passa dele: 10% a menos; acima de 130%, 22% a menos.
- Só a pesada afunda, e só quando o fôlego acaba.
- O escudo vale pelo que é: some a passagem fixa de 12% das criaturas novas (ainda por fazer).

## O que não existe

Caminhos e Fama, por decisão de Felipe em 26/12. A vila ainda lembra do que o jogador fez, sem número nem título na tela.

## Inimigos

- Dano em número fixo. As criaturas novas dizem o golpe em centésimos e `V8.vidaRef()` dá o número da região: um golpe comum vale 20 centésimos. Criatura nova usa isso, nunca `player.maxHp`.
- Vida e Lume da região entram por fora, em `damageEnemy` e `grantSouls`, sem mexer no HP de cada arquivo.
- As criaturas antigas (`makeEnemy`) seguem a mesma tabela: o golpe delas é multiplicado pela região dentro de `damagePlayer`.
- Perigo fixo por região; o inimigo não cresce com o jogador.

| Região | Nível | Vida do comum | Dano do comum | Lume do comum |
|---|---|---|---|---|
| Vila do Nevoeiro e Lagoa | 1 a 12 | 130 | 28 | 40 |
| Aldermere, Salmoura e estradas | 12 a 28 | 270 | 50 | 110 |
| Charco, Derradeira, Ferrugal e Aurelia | 28 a 50 | 370 | 64 | 320 |
| Hrafnvik e Ukhumar | 50 a 75 | 470 | 76 | 950 |
| Mausoléus, dragões e o que não se deve enfrentar | 75 a 99 | 620 | 95 | 2.600 |

- No nível certo, o comum cai em 3 ou 4 golpes e derruba em uns 5; com a melhor armadura da região, mais.
- O corpo avisa: armadura, arma e postura mudam com o perigo. Sem número na tela.
- Inimigo mais forte luta melhor, não só aguenta mais. O Lume acompanha o perigo.

## Ficha

Mostra o que falta para usar cada item que o jogador já tem. O objetivo nasce do item: sem missão e sem marcador.

## Queda (27/12)

- **Altura segura:** 3,4 m, mais 3 cm por ponto efetivo de Agilidade acima de 10, menos até 1 m conforme a carga vestida passa de 40%. Nunca menos de 1,8 m.
- **Dano:** `vida máxima × 5,2% × (altura − segura)^1,32 × (0,72 + 0,80 × carga)`. A Agilidade apara até 36% e o Vigor até 20%.
- **Água funda** não machuca. Conta em `src/v8/89zzg-salto.js`.

## Drops (31/12)
Um módulo só, `src/v8/89zzzz-drops-sorte.js`, o último a carregar, decide cada item que cai de um corpo pela raridade dele. Vale também por cima da Muse (`89zzz10`), porque carrega depois.

- Chance de um item passar, com Sorte 10: comum 22%, incomum 15%, raro 5%, épico 2%.
- Cada passo de Sorte (10 para 30 é um passo; 60 dá 1,75; 99 dá 2,2) multiplica essa chance: comum +30%, incomum e raro +50%, épico +80%.
- Teto por corpo: 1 item; 2 com Sorte 30 ou mais.
- "Item raro" e espólio de chefe: primeiro a raridade, depois o item. Pesos comum 55, incomum 30, raro 12, épico 3 (chefe: 0, 35, 40, 25). A Sorte puxa os pesos altos (incomum +40%, raro +100%, épico +200% por passo).
- Fora do filtro: chefe, machado do lenhador e chave da casa (o dono larga uma vez), item único e Lume. Baús e achados do mapa não passam por aqui.

Medido no jogo, 7 inimigos de Aldermere, 2.000 mortes cada:

| | antes | Sorte 10 | Sorte 30 | Sorte 60 |
|---|---|---|---|---|
| corpo com algo | 92% | 32% | 42% | 50% |
| itens por corpo | 1,84 | 0,32 | 0,50 | 0,62 |
| comum | 89% | 31% | 41% | 48% |
| incomum | 4,5% | 0,7% | 1,2% | 1,6% |
| raro | 13% | 0,6% | 1,0% | 1,5% |
| épico | ~0,6% | ~0,01% | ~0,01% | ~0,02% |

Antes, a Sorte não mudava nada (92% em todas) e o "item raro" saía por igual do catálogo: um em seis era épico.
