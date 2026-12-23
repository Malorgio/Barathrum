# Travessia de Aldermere a Aurelia

**Rascunho em andamento, fora do jogo.** Fase 2 do pedido de estradas e relevo. O traçado e o relevo saem do mapa aprovado em 23/12/2026.

## O que tem

- 8,46 km de estrada andável, rampa máxima de 12%, com o chão carregado em volta de quem anda.
- Calçada com pedra de verdade perto da câmera: inteira nas duas pontas, falhando e tombando no passo, com troca gradual de uns 350 m. Meio-fio, vala, sulco de roda, buraco e capim na junta.
- Ponte de pedra remendada com madeira, três pousos, marcos a cada 500 m, postes, altar, acampamento de catador, carroça quebrada, jaula em parada e 52 pessoas, parte delas viajando.
- Pinheiro no passo, árvore baixa na encosta seca, tronco morto na cinza.

## Comandos

W A S D anda, Shift corre, C monta e desmonta (só a altura e o passo do cavaleiro, ainda sem cavalo), L abre os lugares.

## Medidas

MacBook Air M1, 1440×900 com nitidez 1,25, só a prévia, sem o jogo em volta.

- Vista parada: 15 a 23 ms (porta 22,8; ponte 16,5; pouso 19,3; descida 15,3; voltas 20,9; Aurelia 16,7).
- Quadro que refaz a sombra: 20,1 ms no Pouso da Ponte Velha e 18,1 perto de Aurelia. Era 34 e 30: a cena era desenhada duas vezes, e agora a passada da sombra usa uma câmera virada para o vazio (`camV`). **O mesmo conserto serve às prévias de Aurelia, Aldermere e Salmoura.**
- **Em movimento a meta de 33 ms ainda não é cumprida:** de 100 a 1.700 m, na mata, mediana de 22,9 ms, p95 de 40 e pior de 47,5; 195 de 799 quadros acima de 33. O teste avança até 2,6 m por quadro, mais que um cavalo a 30 FPS, então carrega chão mais depressa que o normal.
- Memória calculada: 284 MB de textura e 44 MB de malha.

## Falta

- Paredão serrilhado perto dos 1.500 m, menor mas ainda visível: a encosta é íngreme e a estrada volta sobre si. Falta muro de arrimo ou corte em degraus ali.
- 30 FPS em movimento: gerar a quadra de chão em partes, refazer capim e sombra em quadros diferentes, menos folha no pinheiro de perto.
- Percorrer os 8,5 km (só foi percorrido de 100 a 1.700 m) e gravar o vídeo com `grava`, que ainda não foi testado.
- Cavalo com licença livre, som, chuva e noite.
- Capela do Passo, Arco Partido e Torre do Frio são volume simples.

## Para abrir

`python3 previas/arredores-aurelia/servidor.py 8893 /tmp/fotos` na raiz e, num navegador com WebGL, `/previas/travessia-aurelia/index.html`.
