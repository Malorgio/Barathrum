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

Ficam no lugar próprio, como estavam: O que Anda na Névoa, Mãe do Charco, Gundar, Tormento, Cavaleiro Errante, os três fantasmas e os chefes de cidade.

## A cor da terra

Mesma malha, mesma foto de pele; muda uma tinta por cima, guardando claro e escuro. O nome acompanha: Vazio do Charco, das Areias, do Gelo, da Cinza, da Seca, da Mata, do Pinheiral, do Campo. Gente viva só muda a roupa, nunca a pele. A tabela é `V8.corTerra`.

