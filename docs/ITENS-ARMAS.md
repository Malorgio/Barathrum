# Fichas de armas e escudos

23/12/2026. 63 armas e 6 escudos. Gerado por `ferramentas/fichas_armas.py`: edite lá, não aqui. Os mesmos números saem em `previas/itens/fichas-armas.json`.

**São números de projeto, ainda não jogados.** Nada disto está no jogo; o equilíbrio só se fecha em luta. Os desenhos estão em `previas/itens/folhas/` (01 a 09).

## Como ler

- **Golpe:** segundos do começo ao fim. **Alcance:** corpo a corpo, da mão à ponta com o passo; distância, onde ainda acerta.
- **Pano, malha, placa:** de 0 (não fere) a 5 (derruba). Nenhuma arma tem 5 nas três: é o que obriga a escolher.
- **Ruído:** 0 calado, 1 pano e couro, 2 metal que bate, 3 acorda a rua. Vale ao andar e ao guardar.
- **Dura:** golpes até quebrar. Os quatro estados visuais trocam em 75%, 45% e 15%; abaixo de 45% perde um ponto contra malha e placa.
- **Prata:** régua adotada aqui: um pão preto custa 1, um dia de trabalho braçal paga 4. O preço é o da cidade de origem; fora dela, soma-se o caminho. Vendendo, recebe-se cerca de um terço, menos o desgaste.
- **Quem larga:** o morto larga o que usava, no estado em que estava. Não há sorteio.
- **Conserta:** ferreiro há em toda cidade; armeiro, só em Aurelia e Ferrugal.

## Lâminas curtas

| Arma | kg | Golpe | Alcance | Pano, malha, placa | Ruído | Dura | Prata | Conserta | Quem larga | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|
| Adaga de cinto | 0,35 | 0,3 s | 1,9 m | 3 · 1 · 0 | 0 | 260 | 14 | ferreiro | qualquer morador armado | a lâmina de todos; é a medida das outras |
| Adaga de misericórdia | 0,4 | 0,34 s | 1,9 m | 2 · 3 · 3 | 0 | 200 | 38 | armeiro | guarda da Derradeira | única curta que entra em placa, só com o inimigo caído ou preso |
| Punhal de caça | 0,3 | 0,3 s | 1,8 m | 3 · 1 · 0 | 0 | 240 | 18 | ferreiro | caçador | esfola sem estragar o couro |
| Faca de esfolar | 0,2 | 0,28 s | 1,6 m | 2 · 0 · 0 | 0 | 220 | 10 | ferreiro | caçador de Hrafnvik | rende uma pele a mais; má de briga |
| Faca de cozinha | 0,25 | 0,28 s | 1,7 m | 2 · 0 · 0 | 0 | 120 | 4 | ferreiro | dono de casa acuado | está em toda cozinha, sem dono que reclame |
| Estilete | 0,2 | 0,26 s | 1,7 m | 2 · 2 · 1 | 0 | 140 | 44 | armeiro | cobrador de Aurelia | passa em revista: não aparece no corpo |
| Adaga cerimonial de Lumen | 0,45 | 0,32 s | 1,9 m | 3 · 1 · 0 | 0 | 300 | não se vende | ninguém | ninguém | brilha na mão e denuncia; prova de linhagem, não vantagem |
| Seax | 0,5 | 0,36 s | 2 m | 4 · 1 · 0 | 0 | 300 | 26 | ferreiro | gente de Hrafnvik | faca de trabalho que também é arma de guerra |
| Facão de mato | 0,7 | 0,42 s | 2,1 m | 4 · 1 · 0 | 1 | 280 | 16 | ferreiro | mateiro, mineiro | abre trilha no mato fechado |

## Espadas

| Arma | kg | Golpe | Alcance | Pano, malha, placa | Ruído | Dura | Prata | Conserta | Quem larga | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|
| Espada curta de milícia | 0,95 | 0,42 s | 2,2 m | 4 · 1 · 0 | 1 | 300 | 30 | ferreiro | milícia de Aldermere | a do começo; barata e sem graça |
| Espada de armar | 1,2 | 0,46 s | 2,55 m | 4 · 2 · 1 | 1 | 420 | 90 | armeiro | soldado de Ferrugal | aço Rugl numerado: roubada, é reconhecida |
| Espada longa | 1,5 | 0,54 s | 2,8 m | 5 · 2 · 2 | 1 | 400 | 140 | armeiro | cavaleiro | uma ou duas mãos |
| Montante | 2,8 | 0,74 s | 3,3 m | 5 · 3 · 2 | 2 | 380 | 210 | armeiro | guarda-costas | abre roda contra vários; não cabe em corredor |
| Sabre de cavalaria leve | 1 | 0,42 s | 2,6 m | 5 · 1 · 0 | 1 | 320 | 80 | armeiro | cavaleiro de Ukhumar | a melhor de cima do cavalo |
| Falcione | 1,4 | 0,52 s | 2,4 m | 5 · 2 · 1 | 1 | 380 | 46 | ferreiro | salteador, açougueiro | peso de machado para quem só sabe cortar |
| Espada de execução | 1,9 | 0,68 s | 2,6 m | 5 · 1 · 0 | 1 | 260 | não se vende | armeiro | carrasco da Derradeira | sem ponta; quem a leva é evitado |
| Espada de treino | 0,8 | 0,42 s | 2,3 m | 1 · 0 · 1 | 2 | 180 | 5 | carpinteiro | recruta | treina sem matar |
| Espada quebrada | 0,6 | 0,34 s | 1,8 m | 3 · 1 · 0 | 1 | 80 | 3 | ferreiro, como sucata | morto antigo | refeita, vira espada curta |

## Machados

| Arma | kg | Golpe | Alcance | Pano, malha, placa | Ruído | Dura | Prata | Conserta | Quem larga | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|
| Machadinha de lenha | 0,8 | 0,46 s | 2 m | 4 · 1 · 1 | 1 | 300 | 9 | ferreiro | lenhador | racha lenha e porta fraca |
| Machado de guerra | 1,4 | 0,6 s | 2,4 m | 5 · 2 · 2 | 1 | 360 | 58 | ferreiro | soldado de Ferrugal | a barba puxa o escudo |
| Machado de duas mãos | 2,9 | 0,8 s | 2,9 m | 5 · 3 · 4 | 2 | 340 | 120 | armeiro | carcereiro | o corte que passa placa |
| Machado dinamarquês | 1,9 | 0,7 s | 3,1 m | 5 · 3 · 2 | 2 | 260 | 96 | ferreiro de Hrafnvik | guerreiro de Hrafnvik | alcance de haste e folha fina, que lasca |
| Machado de arremesso | 0,6 | 0,5 s | 14 m | 4 · 1 · 1 | 1 | 60 | 16 | ferreiro | guerreiro de Hrafnvik | busca-se de volta |
| Enxó de carpinteiro | 0,9 | 0,48 s | 2 m | 3 · 2 · 1 | 1 | 240 | 12 | ferreiro | carpinteiro | o fio deitado passa pelo aparo |

## Maças e impacto

| Arma | kg | Golpe | Alcance | Pano, malha, placa | Ruído | Dura | Prata | Conserta | Quem larga | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|
| Clava | 1,3 | 0,56 s | 2,2 m | 2 · 2 · 2 | 1 | 140 | 2 | ninguém; faz-se outra | foragido | custa um galho |
| Porrete cravejado | 1,2 | 0,54 s | 2,1 m | 3 · 2 · 1 | 1 | 110 | 4 | carpinteiro | salteador | prego solta e fica na ferida |
| Maça de flange | 1,5 | 0,62 s | 2,3 m | 3 · 4 · 4 | 1 | 460 | 72 | ferreiro | soldado de Ferrugal | resposta comum à armadura |
| Maça de guerra | 1,7 | 0,64 s | 2,3 m | 3 · 4 · 4 | 1 | 440 | 130 | armeiro | capitão de Aurelia | mesma função da de flange; quem a leva manda |
| Martelo de guerra | 1,8 | 0,68 s | 2,4 m | 2 · 4 · 5 | 2 | 440 | 110 | armeiro | soldado de Ferrugal | o melhor contra placa, ruim contra pano |
| Martelo de ferreiro | 1,6 | 0,66 s | 2 m | 2 · 3 · 3 | 2 | 400 | 14 | o próprio ferreiro | ferreiro | conserta na bigorna; arma por acaso |
| Mangual | 1,6 | 0,72 s | 2,6 m | 3 · 3 · 2 | 2 | 220 | 12 | carpinteiro | camponês | contorna o escudo e pode voltar em quem erra |
| Estrela da manhã | 1,6 | 0,64 s | 2,3 m | 4 · 3 · 3 | 1 | 340 | 84 | armeiro | mercenário | fura e amassa, pior nos dois |
| Picareta de guerra | 1,5 | 0,66 s | 2,3 m | 2 · 4 · 5 | 2 | 320 | 52 | ferreiro | mineiro de Ferrugal | fura placa e às vezes fica presa |
| Cajado ferrado | 1,4 | 0,48 s | 2,9 m | 2 · 2 · 1 | 1 | 260 | 8 | ferreiro | andarilho | ajuda na subida; passa por bengala |

## Hastes

| Arma | kg | Golpe | Alcance | Pano, malha, placa | Ruído | Dura | Prata | Conserta | Quem larga | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|
| Lança de caça | 1,7 | 0,52 s | 3,2 m | 4 · 2 · 1 | 1 | 240 | 20 | ferreiro | caçador | a travessa segura a fera longe |
| Lança de guerra | 2 | 0,54 s | 3,7 m | 4 · 3 · 1 | 1 | 260 | 34 | ferreiro | soldado de Aurelia | a haste comum de fila |
| Pique | 4,2 | 0,95 s | 6 m | 4 · 3 · 1 | 2 | 200 | 28 | carpinteiro | milícia da Derradeira | só em grupo; sozinho, atrapalha |
| Alabarda | 2,9 | 0,76 s | 3,3 m | 5 · 3 · 3 | 2 | 320 | 100 | armeiro | guarda de portão | corta, estoca e puxa do cavalo |
| Glaive | 2,4 | 0,66 s | 3,4 m | 5 · 2 · 1 | 1 | 280 | 88 | armeiro | guarda de Ukhumar | varre melhor que a alabarda, não fura placa |
| Voulge | 2,7 | 0,74 s | 3,1 m | 5 · 2 · 2 | 2 | 300 | 40 | ferreiro | milícia de Ferrugal | alabarda de quem não pode pagar uma |
| Foice de guerra | 2,2 | 0,68 s | 3,3 m | 5 · 1 · 0 | 1 | 200 | 12 | ferreiro | camponês em revolta | foice virada no fogo |
| Forcado de feno | 1,6 | 0,56 s | 3,1 m | 3 · 1 · 0 | 1 | 140 | 5 | ferreiro | camponês | está em todo celeiro |
| Arpão de Salmoura | 1,9 | 0,58 s | 3 m | 4 · 2 · 1 | 1 | 220 | 18 | ferreiro | pescador | prende e a corda puxa; pesca grande |
| Bordão de peregrino | 1,1 | 0,44 s | 2,8 m | 1 · 1 · 1 | 0 | 200 | 3 | carpinteiro | peregrino | o mais quieto dos longos; ninguém desconfia |

## Distância

| Arma | kg | Golpe | Alcance | Pano, malha, placa | Ruído | Dura | Prata | Conserta | Quem larga | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|
| Arco curto de caça | 0,6 | 0,6 s | 38 m | 4 · 1 · 0 | 0 | 260 | 24 | arqueiro | caçador | usa-se agachado |
| Arco longo | 1 | 0,85 s | 70 m | 5 · 3 · 1 | 0 | 240 | 60 | arqueiro | arqueiro da Derradeira | pede força; não se usa agachado |
| Arco composto de Ukhumar | 0,8 | 0,62 s | 55 m | 5 · 2 · 1 | 0 | 220 | 150 | só em Ukhumar | cavaleiro de Ukhumar | do cavalo; a chuva o estraga |
| Besta leve | 2,6 | 1,2 s | 45 m | 4 · 3 · 1 | 1 | 280 | 75 | armeiro | guarda de caravana | arma-se com a mão; fica pronta no colo |
| Besta pesada | 5 | 1,9 s | 60 m | 5 · 4 · 3 | 2 | 300 | 130 | armeiro | besteiro de Aurelia | força sem treino; recarga longa e parada |
| Funda de pastor | 0,1 | 0,55 s | 30 m | 2 · 1 · 1 | 0 | 120 | 1 | ninguém; trança-se outra | pastor | munição no chão |
| Dardo | 0,8 | 0,48 s | 18 m | 3 · 2 · 0 | 0 | 40 | 6 | ferreiro | guerreiro de Hrafnvik | levam-se três |
| Faca de arremesso | 0,2 | 0,34 s | 11 m | 2 · 0 · 0 | 0 | 40 | 5 | ferreiro | salteador | distrai mais do que mata |
| Pedra de rio | 0,4 | 0,36 s | 15 m | 1 · 1 · 0 | 1 | sem fim | 0 | ninguém | ninguém | barulho em outro lugar chama guarda |

## Ferramentas que viram arma

| Arma | kg | Golpe | Alcance | Pano, malha, placa | Ruído | Dura | Prata | Conserta | Quem larga | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|
| Foice de colheita | 0,5 | 0,42 s | 2 m | 3 · 0 · 0 | 0 | 140 | 5 | ferreiro | camponês | colhe erva e trigo |
| Enxada | 1,7 | 0,6 s | 2,7 m | 3 · 1 · 1 | 1 | 160 | 6 | ferreiro | camponês | abre horta e cova rasa |
| Pá de coveiro | 1,8 | 0,56 s | 2,6 m | 2 · 2 · 1 | 2 | 200 | 8 | ferreiro | coveiro da Derradeira | enterra; levar uma levanta perguntas |
| Tesoura de tosquia | 0,4 | 0,34 s | 1,6 m | 2 · 0 · 0 | 1 | 100 | 6 | ferreiro | pastor | tira lã |
| Gancho de açougueiro | 0,4 | 0,36 s | 1,7 m | 3 · 0 · 0 | 0 | 160 | 5 | ferreiro | açougueiro | pendura a caça para limpar |
| Remo | 2,4 | 0,74 s | 3,1 m | 1 · 2 · 1 | 1 | 120 | 7 | carpinteiro | barqueiro | sem ele o barco não anda |
| Banco de taverna | 3 | 0,8 s | 1,8 m | 2 · 2 · 1 | 3 | 3 | 2 | carpinteiro | bêbado | quebra em três golpes; também apara |

## Improviso, já no jogo

| Arma | kg | Golpe | Alcance | Pano, malha, placa | Ruído | Dura | Prata | Conserta | Quem larga | Por que existe |
|---|---|---|---|---|---|---|---|---|---|---|
| Garrafa quebrada | 0,3 | 0,28 s | 1,6 m | 3 · 0 · 0 | 1 | 6 | 0 | ninguém | bêbado | falta prancha |
| Corrente de poço | 3,2 | 0,64 s | 3,1 m | 2 · 3 · 2 | 3 | 180 | 7 | ferreiro | preso, carcereiro | a abertura depende dela; falta prancha |
| Tocha de pinho | 0,8 | 0,44 s | 2,2 m | 1 · 0 · 0 | 0 | 12 | 1 | ninguém; faz-se outra | vigia | queima, ilumina e afasta bicho |

## Escudos

| Escudo | kg | Cobre | Segura flecha | Ruído | Dura | Prata | Marca | Quem larga | Por que existe |
|---|---|---|---|---|---|---|---|---|---|
| Broquel | 1,1 | 1 | não | 1 | 420 | 36 | sem brasão | cobrador, duelista | desvia em vez de cobrir; cabe no cinto |
| Redondo com umbo | 3,4 | 3 | parte | 2 | 160 | 28 | corvo da casa | guerreiro de Hrafnvik | tábua racha, troca-se a tábua; boia |
| Escudo de pipa | 4,2 | 4 | sim | 2 | 220 | 60 | sino da igreja fortificada | guarda da Derradeira | cobre a perna, bom a cavalo |
| Escudo de aquecedor | 2,8 | 3 | parte | 2 | 260 | 64 | balança das guildas | soldado de Aurelia | meio-termo: corre-se com ele |
| Pavês de besteiro | 7,5 | 5 | sim | 3 | 300 | 70 | cor da companhia | besteiro de Aurelia | finca no chão; andando, cansa |
| Tampa de barril | 1,8 | 2 | não | 2 | 60 | 2 | queimada da taverna | bêbado, salteador | escudo de quem não tem escudo |

## Munição e porte

| Munição | kg | O que muda | Volta inteira, em 10 | Prata por 10 | Quem faz |
|---|---|---|---|---|---|
| Flecha de caça | 0,05 | a do arco | 7 | 2 | arqueiro |
| Flecha de guerra | 0,06 | mais 1 contra malha, menos 1 contra pano | 4 | 5 | ferreiro de Ferrugal |
| Flecha incendiária | 0,09 | queima palha, pano e breu; perde um terço do alcance | 0 | 9 | Aurelia |
| Virote | 0,08 | o da besta | 5 | 4 | armeiro |
| Virote pesado | 0,12 | mais 1 contra placa; só na besta pesada | 3 | 9 | ferreiro de Ferrugal |
| Balas de funda | 0,05 | mais 1 contra pano, voa 10 m a mais que pedra | 3 | 3 | ferreiro de Ferrugal |

**Aljava:** 0,7 kg, 24 flechas, 10 de prata. **Estojo de virotes:** 0,9 kg, 18 virotes, 14 de prata; a chuva não entra. Sem um dos dois, leva-se só o que cabe na mão: 5.
