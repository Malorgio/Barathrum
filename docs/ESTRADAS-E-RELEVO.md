# Estradas e relevo: fase 1, o mapa

**Mapa aprovado por Felipe em 23/12/2026, com o traçado novo de Aurelia. Nada disto está no jogo.** Imagens em `previas/estradas-mapa/`: `ilha.jpg`, `planicie.jpg` e `perfis.jpg`.

## O leito no jogo (27/12)

`src/v8/89zzh-calcadas.js` põe o calçamento em foto sobre o chão, numa janela de 110 m que anda com o jogador. A idade falha por manchas e pela junta da pedra. Mais longe fica a cor pintada. Fotos em `assets/leito/`, todas já creditadas (Poly Haven, CC0).

| Estrada | Matéria | Largura |
|---|---|---|
| Aldermere–Aurelia | cantaria clara, meio-fio | 5,4 m |
| Aldermere–Ukhumar | laje avermelhada | 5,8 m |
| Aldermere–Ferrugal | paralelo escuro, meio-fio | 4,6 m |
| Aldermere–Derradeira | tijolo gasto | 4,0 m |
| Aldermere–Salmoura | prancha sobre o barro | 3,8 m |
| Ferrugal–Derradeira | paralelo quase perdido | 3,6 m |
| Derradeira–Salmoura | prancha de brejo | 3,2 m |
| Aurelia–Ukhumar | cantaria ocre, meio-fio | 5,6 m |
| Salmoura–Ukhumar | laje solta, clara | 3,6 m |
| Aurelia–Hrafnvik | laje cinza | 4,2 m |

## As três idades

- **Pavimentada:** pedra lavrada, meio-fio, vala, marco de distância, pouso e guarda. Perto de Aurelia, Ukhumar, Ferrugal e nas portas de Aldermere.
- **Decadente:** pedra faltando, mato na junta, ponte remendada, marco caído, lamparina apagada. No meio dos caminhos longos e perto de Derradeira.
- **Improvisada:** trilho de carroça, lama, vau, desvio por árvore caída. Para Derradeira, Salmoura e Hrafnvik.

A idade muda com a distância da cidade e o perigo. No chão, a troca deve levar uns 350 m, com as duas misturadas; no mapa aparece como corte.

## As estradas

O traçado foi calculado pelo terreno: paga por subir, por andar de lado na encosta, por brejo e por atravessar água. A rampa do leito respeita o limite da tabela; onde o chão natural é mais íngreme, há corte ou aterro.

| Estrada | Comprimento | Rampa máxima | Maior corte ou aterro | Sobe | Idade, do começo ao fim | Quem usa |
|---|---|---|---|---|---|---|
| Aldermere a Aurelia | 8,7 km | 12% | 2 m | 230 m | pavimentada, decadente no passo, pavimentada | caravana de vinho e azeite, peregrino, guarda |
| Aldermere a Ukhumar | 6,8 km | 11% | 3,5 m | 197 m | pavimentada, decadente, pavimentada | pigmento, vendedor de escravos, guarda |
| Aldermere a Ferrugal | 7,2 km | 13% | 8,5 m | 306 m | pavimentada, decadente na mata, pavimentada | carro de ferro, lenhador, condenado enjaulado |
| Aldermere a Derradeira | 7,6 km | 13% | 2,5 m | 130 m | decadente, improvisada, decadente | coveiro, caçador, enterro em viagem |
| Aldermere a Salmoura | 2,2 km | 12% | 0 m | 20 m | decadente, improvisada | mula de sal, pescador |
| Aurelia a Ukhumar | 6,9 km | 10% | 0 m | 83 m | pavimentada, decadente, pavimentada | caravana grande, vendedor de escravos |
| Aurelia a Hrafnvik | 4,3 km | 12% | 2,9 m | 175 m | pavimentada, decadente, improvisada | peixe seco, desertor |
| Salmoura a Ukhumar | 6,7 km | 14% | 8,8 m | 168 m | improvisada, decadente | sal roubado, ladrão |
| Derradeira a Ferrugal | 6,8 km | 13% | 1 m | 134 m | decadente, improvisada, decadente | lenhador, foragido |
| Derradeira a Salmoura | 9,5 km | 13% | 2,5 m | 125 m | decadente, improvisada | pescador de brejo, ladrão |

No mapa anterior havia rampa de até 86%.

## Relevo novo

Baixo, só fora das cidades, da orla, do lago e da serra.

| Lugar | Tipo | Altura | Causa |
|---|---|---|---|
| Bacia da Cinza Funda | bacia | -15 m | lago morto que a cinza encheu; volta a ser lagoa rasa depois de chuva |
| Lomba do Vento | lomba | 17 m | cinza que o vento da Caldeira empilha, sempre no mesmo rumo |
| Lomba Velha | lomba | 13 m | cinza de outra erupção, já com capim |
| O Dente | afloramento | 30 m | basalto duro; a planície baixou em volta e ele ficou |
| Vale do Rio Morto | vale seco | -8 m | leito do rio que a cinza secou; ainda corre um dia por ano |
| Bacia dos Juncos | bacia | -9 m | o brejo já chegou até aqui e recuou |
| Lomba dos Enterrados | lomba | 13 m | cascalho que o gelo largou; por isso é seco e serve de cemitério |
| Terraços do Degelo | terraço de rio | -8 m | o rio já foi três vezes mais largo |
| Bacia das Pedras em Pé | bacia | -13 m | antigo braço do canal, hoje pasto na chuva e sal na seca |
| Lomba dos Menires | lomba | 15 m | duna velha que virou pedra; ergueram os menires no alto para serem vistos |
| A Mesa | afloramento | 26 m | arenito que resistiu ao vento |
| Vale da Sede | vale seco | -8 m | enxurrada de deserto, seca o ano todo menos um dia |
| Baixa da Lama | bacia | -7 m | água da Mata do Meio que não acha saída |
| Dorso do Trigo | lomba | 9 m | terra boa largada pelo rio; quem ara, ara aqui |
| Terraços do Maciço | terraço de rio | -7 m | o rio desce em degrau, e a estrada desce por eles |

## Marco à vista

De 543 pontos medidos ao longo das estradas, a cada 110 m, 535 têm algum marco à vista. Sem os dez marcos novos eram 313. A conta usa o relevo, mas **não conta árvore nem névoa**: dentro da Mata sem Fundo o número real será menor, e isso só se mede em 3D.

Marcos novos: Torre da Sentinela, Carvalho dos Enforcados, Torre do Passo Sul, Capela do Passo, Vela da Baía, Forno Velho, Menir Grande, Torre dos Lenhadores, Torre do Frio e Arco Partido. São nomes propostos.

## O que difere do jogo de hoje

- As estradas de Ferrugal, Derradeira e Ukhumar seguem de perto as do jogo (afastamento mediano de 9, 64 e 77 m; máximo de 299, 222 e 216 m).
- **A de Aurelia sai do traçado do jogo:** chega a 1,1 km de distância perto da cidade, porque desce a serra em voltas e contorna a Bacia da Cinza Funda. No relevo do mapa, o traçado atual tem trecho de 26% nesse caminho.
- Partidas salvas dependem das estradas atuais. Mudar qualquer uma pede cópia de teste com partida antiga.
- O jogo já tem relevo próprio nas quatro estradas; as rampas daqui são as do mapa e precisam ser medidas de novo lá.
- Rio do Maciço: no jogo termina em gruta. Rio de Aldermere: some na boca de pedra, já aprovada. O mapa ainda mostra os dois seguindo.

## Próximas fases

2. Travessia de prova em 3D: Aldermere a Aurelia e Aldermere a Derradeira, em vídeo, a pé e a cavalo.
3. Planície da Cinza em 3D.
4. Auditoria com veto e medida no M1.

## Para refazer

`python3 previas/arredores-aurelia/servidor.py 8893 /tmp/fotos` na raiz e abrir `/previas/estradas-mapa/index.html`. As contas estão em `rotas.js`, o desenho em `pranchas.js`.
