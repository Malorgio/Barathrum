# Inimigos no mapa

28/12/2026. Pedido de Felipe: povoar a ilha com os inimigos que já existem, em boa quantidade, uns à espreita e outros andando; dragões fora desta etapa; variações por bioma, primeiro só com a cor.

Código: `88y0-molde.js` (cópias e cor da terra), `89zya2-lugares-de-gente.js` (a regra), `89zyb-territorio-vivo.js` (quem mora onde). Provas e mapas: `ferramentas/foto/inimigos/`.

## A regra, uma só

Inimigo não nasce **dentro de cidade ou povoado, nem a menos de 50 m de portão**. Vale o contorno de verdade (muro, planta, rua), e o bando inteiro, não só o centro. `V8.proibido(x,z,raio)` responde; no console, `regra` diz se pode nascer onde você está.

O que continua recusando um ponto é contra erro, não é regra de jogo: água, encosta, pedra, chão de interior, 45 m em volta do cenário de quem já mora ali, e nascer à vista do jogador.

| Lugar | Tipo | Portões contados |
|---|---|---|
| Aldermere | cidade | seis |
| Ferrugal | cidade | entrada do pátio |
| Aurelia | cidade | Portão dos Credores |
| Derradeira | cidade | Portão da névoa e postigo |
| Ukhumar | cidade | entrada da estrada |
| Salmoura | cidade | rampa da estrada |
| Hrafnvik | cidade | entrada da estrada e quatro píeres |
| Teropolitata | cidade | quatro portas |
| Elysum | cidade, com o castelo | quatro portas, porta e barbacã do castelo |
| Vila do Nevoeiro e mosteiro | povoado | quatro entradas |
| Aldeia dos Celeiros Altos, Povoado da Estaca Baixa | povoados | sem portão |
| Morviel | cidade, quando for ligada | cinco |

**Lumia** ainda não tem lugar escrito na ilha. Quando tiver, entra uma linha em `CID`. Moradas isoladas, ruínas, pousos e capelas não são povoado: ali pode nascer inimigo.

## Regras antigas que saíram, porque impediam o povoamento

1. Círculo de 420 m em volta de cada cidade.
2. 190 m de qualquer lugar com dono fixo (agora 45 m, só para dois cenários não se pisarem).
3. 520 m da casa da própria espécie, e nada nascia com o jogador a menos de 300 m dessa casa.
4. Uma espécie nunca em dois lugares ao mesmo tempo.
5. No máximo dois bandos com corpo (agora quatro).
6. Era preciso andar 320 m entre um bando e outro.
7. Metade dos bandos só existia no escuro (agora 18%, fora os da névoa e da água).
8. Depois de um bando morto, os vizinhos também sumiam.
9. Esqueletos nunca a menos de 250 m do cemitério.
10. Territórios de 480 m (agora 240 m: quatro vezes mais lugares).

## Dragões

Desligados, nenhum arquivo apagado. O **Dragão Carmesim** (`88zc`) era o único vivo no jogo, na torre queimada em -4010, -2400: o lugar fica, ele não vem. O **Dragão Negro** (`88zg`, `88zh`) já estava fora do jogo normal. Os dois só voltam com `?dragoes` no endereço (o Negro pede também `&negro`).

## Quem mora onde

Cada território tem, ou não, um dono. A conta é a mesma sempre que se passa ali; morto, o lugar descansa alguns dias e outro tipo ocupa. Metade espreita parada, metade ronda.

| Terra | Donos |
|---|---|
| Brejo e charco | vazios, esqueletos, matilha, javali, O Que Puxa, condenados, desertores; caçador onde há bosque |
| Planície da cinza | vazios, esqueletos, bocas de fogo, condenados, matilha, desertores, ogro |
| Deserto rochoso | esqueletos, vazios, matilha, javali, desertores, O Enterrado, bocas de fogo, ogro |
| Dunas de areia | esqueletos, vazios, matilha, O Enterrado, bocas de fogo, desertores |
| Pinheiral | matilha, javali, urso, esqueletos, vazios, caçador, O Conta-Olhos, O Cão que Voltou, ogro |
| Mata | javali, matilha, vazios, esqueletos, caçador, O Conta-Olhos, urso, ogro |
| Gelo | esqueletos, vazios, matilha, urso, condenados, O Cão que Voltou, ogro |
| Campo | javali, matilha, esqueletos, desertores, vazios, condenados, O Cão que Voltou; caçador onde há bosque |
| Estrada | mais mercenários; onde há mato, assassinos de emboscada e enforcados na árvore |
| Praia | mais afogados |

Desde a segunda leva de 28/12, a pedido de Felipe:

- **Fantasmas** em toda terra, no escuro ou na névoa, mais na beira de estrada.
- **Mãe do Charco** em charcos próprios espalhados pela ilha (`V8.charcosMae`, `16p`), além do primeiro.
- **Guardas** em dupla nas ruínas e torres, com a cor da terra de cada uma (`POSTOS` e a lista logo abaixo, em `89zyb`). O corpo cresceu 6 a 7% para acertar com o do jogador.
- **O Conta-Olhos** em mata, pinheiral, cinza, gelo e deserto; **O Que Puxa** em brejo, campo, dunas e cinza. Corpo e luta novos. Os pontos antigos deles nas estradas viraram morada dos novos.

Ficam no lugar próprio, como estavam: O que Anda na Névoa, Gundar, Tormento, Cavaleiro Errante e os chefes de cidade.

## A cor da terra

Mesma malha, mesma foto de pele; muda uma tinta por cima, guardando claro e escuro. O nome acompanha: Vazio do Charco, das Areias, do Gelo, da Cinza, da Seca, da Mata, do Pinheiral, do Campo. Gente viva só muda a roupa, nunca a pele. A tabela é `V8.corTerra`.

## Quantos, e onde

Censo de 28/12/2026 pelo código do jogo (`V8.territorio.dono`), 40 sorteios inteiros da ilha, 41.232 bandos: **nenhum dentro de cidade ou povoado, nenhum a menos de 50 m de portão** (o mais perto, a 50,1 m). Média de 2.654 inimigos na ilha.

Inimigos por km²:

| Inimigo | Média na ilha | Brejo | Cinza | Areia | Pinheiral | Deserto rochoso | Campo | Gelo | Mata |
|---|---|---|---|---|---|---|---|---|---|
| **Todos** | **2.654** | **38,6** | **35,5** | **30,4** | **26,7** | **26,6** | **25,9** | **24,6** | **15,3** |
| Vazios | 623 | 15,8 | 8,1 | 8,4 | 4,1 | 5,2 | 3,5 | 5,2 | 2,6 |
| Esqueletos | 471 | 4,7 | 6,4 | 8,7 | 3,6 | 6,0 | 3,6 | 4,9 | 2,2 |
| Matilha Pestilenta | 670 | 7,6 | 4,9 | 6,5 | 9,0 | 7,1 | 7,5 | 7,8 | 4,7 |
| Javali atroz | 81 | 1,6 | · | · | 1,6 | 1,1 | 1,7 | · | 1,3 |
| Urso Faminto | 45 | · | · | · | 1,3 | · | · | 1,2 | 0,6 |
| Bocas de fogo | 137 | · | 7,9 | 2,4 | · | 2,3 | · | · | · |
| Desertores | 119 | 1,2 | 1,6 | 1,3 | 1,2 | 2,1 | 2,6 | · | 0,6 |
| Mercenários | 73 | 0,3 | 1,0 | 1,1 | 1,0 | 0,5 | 1,0 | 0,7 | 1,1 |
| Assassinos de emboscada | 19 | 0,6 | · | · | 0,8 | · | 0,1 | · | · |
| Caçador dos Bosques | 23 | 1,2 | · | · | 0,1 | · | 0,6 | · | 0,1 |
| Ogro | 28 | · | 0,5 | · | 0,5 | 0,4 | · | 0,6 | 0,2 |
| Afogados | 74 | 0,8 | 1,1 | 0,7 | 0,5 | 0,8 | 1,0 | 1,0 | · |
| Enforcados | 17 | 0,1 | · | · | 0,4 | 0,2 | 0,5 | · | 0,4 |
| Condenados | 144 | 3,1 | 4,1 | · | · | · | 2,4 | 2,0 | · |
| O Conta-Olhos | 18 | · | · | · | 1,0 | · | · | · | 0,7 |
| O Que Puxa | 17 | 1,5 | · | · | · | · | · | · | · |
| O Enterrado | 24 | · | · | 1,3 | · | 1,0 | · | · | · |
| O Cão que Voltou | 64 | · | · | · | 1,6 | · | 1,5 | 1,1 | 0,7 |

O número menor na mata vem das encostas: muita mata está em morro, e em paredão ninguém nasce.

## Mapas de calor

Um por inimigo e um do total, em [`previas/inimigos/mapa/`](../previas/inimigos/mapa/): `calor-total.jpg`, `calor-vazio.jpg`, e assim por diante. Fotos das variações em `variacoes.jpg`.

![Todos os inimigos](../previas/inimigos/mapa/calor-total.jpg)

## Custo e provas

Medido em 28/12/2026 em pares alternados no mesmo lugar e hora, com outras conversas usando o mesmo Mac (`ferramentas/foto/inimigos/custo.py`). Tempo do meio, por quadro:

| Lugar | Bandos / corpos | Com | Sem |
|---|---|---|---|
| Brejo | 4 / 7 | 34,0 ms | 35,5 ms |
| Pinheiral | 3 / 4 | 26,0 ms | 25,1 ms |
| Mata | 4 / 7 | 26,4 ms | 26,2 ms |
| Areia | 4 / 12 | 29,5 ms | 28,9 ms |

O que cada corpo custa para carregar: quase todos param a tela menos de 0,1 s; na primeira vez, vazio 0,5 s, condenado 0,4 s, bocas de fogo 0,3 s; mercenário e afogado, 0,1 a 0,15 s.

**Em aberto:** nas medidas apareceram paradas isoladas de 1 a 14 s. As de código do jogo vieram logo depois de o teste viajar de um salto para outro canto da ilha. Nas outras o código quase não trabalhou (cerca de 10 ms), e algumas vieram sem nenhum inimigo com corpo. Uma, de 1,7 s, veio 2 s depois de os assassinos ficarem prontos, então não está provado que os inimigos não contribuam. Falta medir andando a pé, com o Mac livre.

A cópia de um save abriu com a versão enviada, sem erro, e o `conferir` do console não acusou nada fora.
