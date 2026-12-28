# Charco das Vigias e Mata Afogada

Pedido de Felipe (27/12/2026): "seguindo o movimento de revisao dos biomas, vamos trabalhar no charco e pântano. use a mesma regra para paleta de cores vegetação materiais aplicando as regras de exploracao e sobrevivencia de cada bioma".

`?charco=antigo` abre com o terreno de antes nos dois lugares, para comparar.

São dois lugares novos em baixadas que já existiam. Não se mexeu na Mãe do Charco, no Charco dos Vazios, na Estrada de Tábua, nos pousos nem na Lagoa da Revelação.

| | Charco das Vigias | Mata Afogada |
|---|---|---|
| Onde | ao sul da estrada do brejo, (-3764, 1312) | na foz do Rio do Degelo, (-2620, 1030) |
| O que é | aberto e raso: turfa, capim ferrugem, junco, pedras em pé | fechado e fundo: árvore de raiz para fora, barba-de-velho, lentilha, uma nave afundada |
| Chega-se por | estrada do brejo, ao norte, e Pouso do Barro Alto, a leste | estrada do Barro Alto ao Pouso da Vara, ao sul; estacas desde o charco, a oeste |
| Caminho seco | Caminho das Vigias; Aterro do nascente, com três pranchas | Caminho dos Fachos, com pranchas sobre o canal |
| Caminho de quem olha onde pisa | Tufos do poente: um passo largo de touceira em touceira | Raízes do poente |
| Atalho molhado | quatro, de canela a joelho | três, até o joelho |
| Fogo | o Fogo dos Turfeiros; o Fogo da Canoa Virada | o Fogo das Raízes; o Fogo da Foz |

## Ler antes de pisar

- **Junco:** água de canela. **Nenúfar:** não dá pé fácil. **Capim ferrugem:** turfa que segura.
- **Cor da água:** parda e transparente no raso, negra no fundo.
- **Pedra em pé** (charco): há sempre turfa firme do lado dela. **Estaca com facho** (mata): idem. Com a tocha acesa dá para acender o facho; ele dura nove horas.
- **Tapete verde** (mata): é lentilha, não é chão. Abre quando alguém passa.

## Sobrevivência

Só o que o jogo já tinha, contando a fundura (`89yh`).

| Água | Passo | Molha até | |
|---|---|---|---|
| canela | 80% | 28 | |
| joelho | 58% | 62 | |
| cintura | 40% | 100 | gasta o dobro do fôlego |

- Molhado gela mais depressa, como já era. A água daqui é de charco: crua, faz mal uma em cada duas vezes.
- Ferida aberta por mais de 14 s na água de joelho para cima pode infeccionar.
- Salsa-d'água, que cura o mal do pântano, nasce na beira; a salsa-do-afogado, que envenena, nasce ao lado.

## Como é feito

| Arquivo | O que tem |
|---|---|
| `16zo-alagados-chao.js` | contas do chão: bacias, canais, poços, ilhas, caminhos, pranchas; o que o pé sente |
| `89xb-alagados-pele.js` | cor do chão de perto e de longe, por máscara |
| `89yf-alagados-vida.js` | água, plantas em quadras de 12 m |
| `89yg-alagados-lugares.js` | pedras em pé, pranchas, árvores mortas, os dois fogos do charco, achados |
| `89yh-alagados-corpo.js` | molhado e ferida; bichos |
| `89yi-mata-afogada.js` | árvores, nave, fachos, fogos e plantas da mata |

- O Rio do Degelo agora acaba na Mata Afogada. Antes, seguia cavando uns 600 m de terra alta até (-2340, 1510).
- Mudança pequena em arquivo partilhado: `89x-ilha-chao.js` (camadas a mais na lista de texturas), `84f-costa.js` (malha fina de longe), `89zg-ilha-viva.js` (nomes), `89zs-achados.js` e `89c-flora.js` (entradas novas no fim da lista, para o save antigo valer), `89y-ilha-mata.js` (pedra e árvore não nascem nos caminhos), `12-ar.js` (o ar da mata).
- Nada foi baixado. Folha e casca são fotos CC0 que o jogo já tinha.

## Provas no jogo

Em cópia isolada, com a personagem andando de verdade (27/12).

- As cinco pranchas, ida e volta; os tufos; as raízes; um atalho molhado; a nave, da porta ao altar: tudo passou.
- Numa rodada com o Mac sobrecarregado, a personagem ficou parada no começo dos tufos. Não se repetiu: depois, o mesmo trecho passou ida e volta. A causa não foi achada.
- Facho aceso continua aceso depois de salvar e carregar.
- 1.645 sólidos (pedra, tronco, parede, abrigo) testados: nenhum se atravessa.
- As cinco trilhas inteiras, a cada meio metro: o maior degrau é de 0,50 m, em cima de tufo e de raiz. Nas três trilhas secas é de 0,15 m, e nenhuma passa por água.
- Os 15 achados ficam em chão a que se chega.

## Quadro

No M1, 1152 x 648, em cópia isolada, versões alternadas, com o Mac ocupado por outras conversas. Média de cada versão, em 2 rodadas:

| | Antes | Agora |
|---|---|---|
| Charco, parado | 30,9 ms | 22,6 ms |
| Charco, correndo | 26,5 ms | 26,6 ms |
| Mata, parado | 16,6 ms | 24,0 ms |
| Mata, correndo | 18,8 ms | 28,0 ms |
| Mata, correndo, os 5% piores quadros | 27,0 ms | 37,3 ms |

- O charco custa o mesmo. A mata custa 7 a 9 ms a mais que o campo vazio que havia ali: na média cabe nos 33 ms, mas os piores quadros passam.
- O que baixou o custo da mata: copa distante mais leve, desenhada de perto para longe; debaixo da copa, nada além de 205 m; sombra só de perto.
- As linhas do charco são de antes de tirar pedras da trilha e de juntar o bioma frio.

## Fotos

Antes e depois, no mesmo lugar e câmera: [previas/charco-e-mata-afogada](../previas/charco-e-mata-afogada/LEIA.md).

## O que falta

- Sons próprios (rã, gota, lama): só com licença, e perguntando a Felipe antes.
- Febre do brejo e capim de enxofre não foram criados: a sobrevivência usa só o que o jogo já tinha.
- Não foi medido em luta, em tela cheia, nem com o Mac livre.
