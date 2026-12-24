# Fichas de roupas e armaduras

24/12/2026. 60 peças. Gerado por `ferramentas/fichas_roupas.py`: edite lá, não aqui. Os mesmos números saem em `previas/itens/fichas-roupas.json`. A régua é a de [ITENS-ARMAS.md](ITENS-ARMAS.md): um pão preto custa 1 de prata, um dia de trabalho paga 4.

**As camadas estão no jogo desde 24/12**, com regras mais simples que as desta ficha: [ITENS-REDESIGN.md](ITENS-REDESIGN.md#roupas-em-camadas-no-jogo). O equilíbrio ainda não foi jogado. Os desenhos estão em `previas/itens/folhas/` (10 a 14).

## Como ler

- **Camada:** pele, roupa, acolchoado, malha, placa, sobre. Veste-se nessa ordem, uma peça por camada em cada lugar do corpo. **Malha e placa no tronco pedem acolchoado por baixo:** sem ele, o golpe passa como se fosse pano e o fôlego cai mais depressa.
- **Conta como:** o que a arma encontra ali (coluna "Pano, malha, placa" das armas). Vale a camada mais dura. Quando ela quebra, vale a de baixo.
- **Calor:** 0 a 5, somado. Na serra de noite pedem-se 10; em Ukhumar ao sol, acima de 5 o fôlego paga.
- **Água:** 0 encharca, 1 aguenta garoa, 2 aguenta chuva, 3 não entra. Peça encharcada pesa metade a mais e perde o calor.
- **Ruído:** 0 calado, 1 pano e couro, 2 metal que bate, 3 acorda a rua. Vale a peça mais barulhenta, não a soma.
- **Dura:** golpes recebidos até não servir. Quatro estados visuais, em 75%, 45% e 15%, como nas armas. Bota gasta também por caminho.
- **Peso:** até 9 kg, leve; até 22, média; acima, pesada. Nadar com a pesada é afundar.
- **Peça de morto:** vem no estado em que ele a deixou e com a medida dele. Até um costureiro, curtidor ou armeiro ajustar (um quinto do preço), o ruído sobe um ponto e ela gasta um quarto mais depressa.
- **Farda e sinal:** o que "não se vende" tem dono conhecido. Vestido à vista, alguém pergunta.

## Cabeça

| Peça | Camada | kg | Conta como | Calor | Água | Ruído | Dura | Prata | Conserta | Quem usa | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Capuz de lã | roupa | 0,4 | pano | 2 | 1 | 0 | 60 | 7 | costureira | qualquer morador | esconde o rosto; guarda pede que se tire |
| Gorro de lã | roupa | 0,2 | pano | 2 | 0 | 0 | 50 | 4 | costureira | pescador, menino | esquenta sem esconder ninguém |
| Chapéu de palha | roupa | 0,2 | nada | 0 | 1 | 0 | 20 | 2 | cesteiro | camponês | sombra: em Ukhumar vale mais que elmo |
| Véu de luto | roupa | 0,1 | nada | 0 | 0 | 0 | 15 | 12 | costureira | viúva da Derradeira | quem o usa não é interrompido; usado em falso, ofende |
| Coifa acolchoada | acolchoado | 0,3 | pano | 2 | 0 | 0 | 120 | 9 | costureira | milícia | sem ela, malha e elmo machucam quem veste |
| Coifa de malha | malha | 1,6 | malha | 0 | 0 | 1 | 300 | 70 | armeiro | soldado de Ferrugal | garganta e nuca; deixa ouvir |
| Capacete nasal | placa | 2,1 | placa | 0 | 1 | 1 | 400 | 85 | ferreiro | guerreiro de Hrafnvik | cobre o alto e o nariz; vê-se e ouve-se bem |
| Elmo fechado | placa | 3,2 | placa | 1 | 1 | 2 | 460 | 190 | armeiro | cavaleiro de Aurelia | cobre tudo; estreita a vista e abafa o som |
| Máscara de coveiro | sobre | 0,5 | pano | 1 | 2 | 0 | 90 | 34 | curtidor | coveiro da Derradeira | a erva do bico segura o cheiro de cova; abafa a fala |

## Pescoço

| Peça | Camada | kg | Conta como | Calor | Água | Ruído | Dura | Prata | Conserta | Quem usa | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cachecol | roupa | 0,2 | pano | 1 | 0 | 0 | 40 | 4 | costureira | qualquer morador | o frio mais barato de resolver |
| Gola de pele | sobre | 0,6 | pano | 3 | 1 | 0 | 100 | 26 | curtidor | gente de Hrafnvik | para vento de serra; pesa molhada |
| Gorjal | placa | 1,1 | placa | 0 | 0 | 1 | 380 | 64 | armeiro | soldado de Ferrugal | fecha o vão entre elmo e peito, onde a adaga entra |

## Tronco

| Peça | Camada | kg | Conta como | Calor | Água | Ruído | Dura | Prata | Conserta | Quem usa | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Camisa de linho | pele | 0,3 | nada | 1 | 0 | 0 | 30 | 6 | costureira | todos | sem ela, lã e malha assam a pele |
| Túnica de lã | roupa | 0,9 | pano | 2 | 1 | 0 | 70 | 12 | costureira | camponês, artesão | a roupa comum; remendada, vale metade |
| Gambeson | acolchoado | 2,8 | pano | 3 | 0 | 0 | 240 | 45 | costureira | milícia de Aldermere | a armadura de quem não tem armadura; e a base da malha |
| Gibão de couro | acolchoado | 3,6 | pano | 2 | 2 | 1 | 280 | 60 | curtidor | mercenário, guarda de caravana | menos quente que o gambeson e aguenta chuva |
| Gibão de peles | acolchoado | 4,2 | pano | 5 | 1 | 0 | 200 | 52 | curtidor | caçador de Hrafnvik | o único que basta sozinho na serra |
| Colete de cordame | acolchoado | 3 | pano | 2 | 2 | 0 | 220 | 24 | cordoeiro | pescador de Salmoura | boia: quem cai no canal volta |
| Linotórax de Ukhumar | acolchoado | 4,5 | malha | 1 | 0 | 0 | 260 | 110 | só em Ukhumar | guarda de Ukhumar | para no calor o que a malha para no frio; a chuva o amolece |
| Camisa de malha | malha | 8,5 | malha | 0 | 0 | 2 | 420 | 150 | armeiro | soldado de Ferrugal | metade da cota, metade do cansaço |
| Cota de malha longa | malha | 14 | malha | 0 | 0 | 2 | 480 | 240 | armeiro | soldado de Ferrugal, cavaleiro | até o joelho; o cinto tira peso do ombro |
| Lamelar de couro cru | malha | 6,5 | malha | 1 | 0 | 1 | 240 | 70 | curtidor de Hrafnvik | guerreiro pobre de Hrafnvik | refaz-se tira por tira, sem forja |
| Lamelar de Hrafnvik | malha | 13 | malha | 0 | 1 | 2 | 460 | 210 | ferreiro de Hrafnvik | chefe de barco | corta-se uma lâmina, seguram as outras |
| Brigantina | placa | 9,5 | placa | 1 | 1 | 1 | 420 | 230 | armeiro | guarda de Aurelia | placa que passa por roupa e não range |
| Couraça do quinto turno | placa | 12 | placa | 1 | 1 | 2 | 440 | 90 | ferreiro | quinto turno de Ferrugal | feita de sobra: barata, pesada e aguenta faísca |
| Couraça | placa | 11 | placa | 0 | 1 | 2 | 500 | 200 | armeiro | soldado de Ferrugal | peito e costas; o resto fica com quem puder pagar |
| Placa peitoral | placa | 12,5 | placa | 0 | 1 | 3 | 560 | 340 | armeiro, só em Aurelia | cavaleiro de Aurelia | canelada: a ponta escorrega; o brilho avisa de longe |
| Loriga da Coorte | placa | 13 | placa | 0 | 1 | 3 | 480 | não se vende | armeiro | guarda dos Sete Selos | farda: vesti-la sem ser da guarda é crime em Aurelia |
| Hábito da vigília | placa | 8 | placa | 2 | 1 | 0 | 360 | não se vende | armeiro | vigia da Derradeira | chapa sob pano preto; de noite só se vê quando anda |

## Sobre tudo

| Peça | Camada | kg | Conta como | Calor | Água | Ruído | Dura | Prata | Conserta | Quem usa | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Manto de viagem | sobre | 1,6 | nada | 3 | 2 | 0 | 90 | 28 | costureira | andarilho | de dia é capa, de noite é cobertor |
| Capa de chuva encerada | sobre | 1,3 | nada | 1 | 3 | 1 | 80 | 32 | costureira de Salmoura | pescador | não deixa passar água; estala no frio e denuncia |
| Capa de pele | sobre | 3 | pano | 5 | 1 | 0 | 140 | 85 | curtidor | gente de Hrafnvik | deita-se na neve com ela; seca só perto do fogo |
| Capa de névoa | sobre | 1,1 | nada | 2 | 1 | 0 | 70 | 20 | costureira da Derradeira | morador da Derradeira | cinza da cor do nevoeiro; dez passos a menos para ser visto |

## Braços e mãos

| Peça | Camada | kg | Conta como | Calor | Água | Ruído | Dura | Prata | Conserta | Quem usa | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Luvas de lã | roupa | 0,1 | nada | 2 | 0 | 0 | 30 | 3 | costureira | qualquer morador | frio de mão atrasa agulha, gazua e corda de arco |
| Luvas de trabalho | roupa | 0,2 | pano | 1 | 1 | 0 | 90 | 8 | curtidor | artesão | pega-se panela quente e espinho sem ferir |
| Luvas de arqueiro | roupa | 0,15 | nada | 0 | 1 | 0 | 110 | 12 | curtidor | arqueiro da Derradeira | três dedos nus; a corda não corta depois do décimo tiro |
| Braceletes de couro | roupa | 0,5 | pano | 0 | 1 | 0 | 160 | 14 | curtidor | caçador, milícia | seguram a corda do arco e a mordida de cão |
| Manoplas de malha | malha | 1,1 | malha | 0 | 0 | 1 | 300 | 60 | armeiro | soldado de Ferrugal | segura-se a lâmina alheia; perde-se tato |
| Manoplas de placa | placa | 1,6 | placa | 0 | 1 | 2 | 400 | 130 | armeiro | cavaleiro de Aurelia | soco vira arma; não se arromba nem se costura com elas |

## Pernas

| Peça | Camada | kg | Conta como | Calor | Água | Ruído | Dura | Prata | Conserta | Quem usa | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Calças de lã | roupa | 0,8 | pano | 2 | 0 | 0 | 80 | 10 | costureira | todos | a de sempre; molhada, dobra de peso |
| Grevas de couro | sobre | 1 | pano | 1 | 2 | 0 | 200 | 22 | curtidor | camponês, caçador | espinho, cobra e cão |
| Grevas de placa | placa | 3,4 | placa | 0 | 1 | 2 | 460 | 140 | armeiro | soldado de Ferrugal | joelho e canela; na lama, cada passo cobra |

## Pés

| Peça | Camada | kg | Conta como | Calor | Água | Ruído | Dura | Prata | Conserta | Quem usa | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Sandálias | roupa | 0,4 | nada | 0 | 0 | 0 | 60 | 6 | sapateiro | gente de Ukhumar | areia quente sem assar o pé; neve com elas é ferida |
| Botas de viagem | roupa | 1,2 | pano | 2 | 2 | 1 | 400 | 30 | sapateiro | andarilho | gastam por légua, não por golpe |
| Botas de mateiro | roupa | 0,9 | pano | 1 | 1 | 0 | 260 | 40 | sapateiro | caçador | sola de feltro: o galho não estala; na pedra molhada, escorrega |
| Botas de pele | roupa | 1,3 | pano | 4 | 1 | 0 | 280 | 36 | curtidor | gente de Hrafnvik | neve o dia inteiro; no calor, bolha |
| Botas de pescador | roupa | 2,2 | pano | 2 | 3 | 1 | 320 | 34 | sapateiro de Salmoura | pescador | água até a coxa; se entrar por cima, puxam para o fundo |

## Levar

| Peça | Camada | kg | Conta como | Calor | Água | Ruído | Dura | Prata | Conserta | Quem usa | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cintos das cidades | roupa | 0,4 | nada | 0 | 1 | 0 | 500 | 10 | curtidor | todos | seis coisas à mão; a fivela diz de onde se vem |
| Coldre de faca | roupa | 0,2 | nada | 0 | 1 | 0 | 300 | 6 | curtidor | qualquer morador armado | saca-se a faca sem abrir a bolsa |
| Bolsa de moedas | roupa | 0,15 | nada | 0 | 1 | 2 | 200 | 5 | curtidor | mercador | sem ela a prata solta-se no bolso; com ela, tilinta |
| Bolsa de ervas | roupa | 0,3 | nada | 0 | 2 | 0 | 200 | 12 | costureira | benzedeira | separa as plantas: não se misturam nem mofam |
| Sacola de linho | roupa | 0,4 | nada | 0 | 0 | 0 | 120 | 7 | costureira | feirante | barata, no ombro; molha o que leva |
| Mochila de tábua | sobre | 2,4 | nada | 0 | 2 | 1 | 300 | 38 | carpinteiro | andarilho | a que mais leva a pé; larga-se antes de lutar |
| Alforje de mula | sobre | 1,8 | nada | 0 | 2 | 0 | 300 | 34 | curtidor | carreteiro | vai no animal; no ombro, só atrapalha |

## Sinal e joia

| Peça | Camada | kg | Conta como | Calor | Água | Ruído | Dura | Prata | Conserta | Quem usa | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Anéis e pulseiras | joia | 0,05 | nada | 0 | 3 | 1 | 600 | 25 | ourives | quem pode | dinheiro que não tilinta; cobrador olha a mão primeiro |
| Brincos e joias | joia | 0,03 | nada | 0 | 3 | 0 | 400 | 60 | ourives | dama de Aurelia | abre conversa em casa rica e fecha na taverna |
| Colar de dentes | joia | 0,15 | nada | 0 | 3 | 1 | 300 | 9 | quem caçou | caçador de Hrafnvik | em Hrafnvik conta respeito; em Aurelia, bárbaro |
| Broche de guilda | joia | 0,05 | nada | 0 | 3 | 0 | 600 | não se vende | guilda de Ferrugal | membro da guilda | sem ele não se compra aço Rugl; o número é de uma pessoa só |
| Anel de sinete | joia | 0,03 | nada | 0 | 3 | 0 | 600 | não se vende | ourives | casa de Aurelia | sela carta em nome da casa; em mão errada, forca |
| Corrente de Lumen | joia | 0,2 | nada | 0 | 3 | 0 | 600 | não se vende | ninguém | herdeiro da linhagem | ilumina dois passos e avisa a todos onde se está |

## Conjuntos de prova

Somados pelo gerador. A faixa segue a regra de peso abaixo.

| Quem | kg | Prata | Calor | Ruído | Faixa | Peças |
|---|---|---|---|---|---|---|
| Camponês | 3,4 | 60 | 7 | 1 | leve | camisa de linho, túnica de lã, calças de lã, chapéu de palha, botas de viagem |
| Milícia de Aldermere | 5,9 | 114 | 10 | 1 | leve | camisa de linho, gambeson, coifa acolchoada, calças de lã, braceletes de couro, botas de viagem |
| Pescador de Salmoura | 8,7 | 122 | 12 | 1 | leve | camisa de linho, túnica de lã, colete de cordame, gorro de lã, capa de chuva encerada, calças de lã, botas de pescador |
| Caçador de Hrafnvik | 7,3 | 133 | 17 | 0 | leve | camisa de linho, gibão de peles, gola de pele, luvas de lã, calças de lã, botas de pele |
| Soldado de Ferrugal | 28,1 | 599 | 10 | 2 | pesada | camisa de linho, gambeson, camisa de malha, couraça, coifa acolchoada, capacete nasal, gorjal, calças de lã, botas de viagem |
| Cavaleiro de Aurelia | 41,2 | 1204 | 11 | 3 | pesada | camisa de linho, gambeson, cota de malha longa, placa peitoral, coifa acolchoada, elmo fechado, gorjal, manoplas de placa, calças de lã, grevas de placa, botas de viagem |

## Sem ficha, de propósito

- **Pés descalços:** estado do corpo, não item: corte, frio e pegada que se segue.
- **Meia-armadura e armadura completa:** são combinações das peças acima.
- **Malha do sineiro, cota de escamas, armadura de talas, placa enferrujada, couraça do ogro:** a auditoria manda tirar. As que ganharam modelo em 23/12 saem quando as camadas entrarem.
- **Armadura do bispo:** é de uma pessoa só; vai para a ficha dos itens únicos.

## Falta desenhar

Têm ficha, mas não têm prancha com este nome (parte já tem modelo no jogo): gorro de lã, cachecol, gola de pele, gorjal, gibão de peles, colete de cordame, linotórax de Ukhumar, camisa de malha, lamelar de couro cru, lamelar de Hrafnvik, couraça do quinto turno, loriga da Coorte, hábito da vigília, capa de pele, capa de névoa, luvas de lã, botas de mateiro, botas de pele, sacola de linho, mochila de tábua, alforje de mula.
