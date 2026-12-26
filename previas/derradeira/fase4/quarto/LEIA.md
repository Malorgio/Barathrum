# Derradeira: o quarto da estalagem

26/12/2026. **No jogo**, com o sim de Felipe no mesmo dia. `?estalagem=velha` volta ao que era, só para comparar.

## O que muda

Antes, quem pagava a cama via a tela escurecer e já amanhecia: o andar de cima era um bloco preto. Agora ele existe, no lugar verdadeiro, sem troca de tela.

- **Escada:** sobe-se andando, do salão ao corredor.
- **Corredor:** portas fechadas dos outros quartos e o peito de pedra da chaminé. Na primeira porta dá para escutar o padre, quando ele está em casa.
- **Porta do quarto:** trancada até pagar 9 Lume a Eufrásia, ao pé da escada.
- **Quarto:** cama, arca, mesa e uma janela que dá para a rua de verdade, de dia e de noite. Na mesa, uma tigela virada, igual às do salão. Na parede, riscos de quem dormiu ali: quase todos param no terceiro.
- **Dormir:** a tábua do corredor range três vezes no escuro. De manhã há pegadas molhadas da escada até a porta, e de volta. É a mesma água da capa sem dono do salão; o jogo não explica.
- **Móveis de Derradeira:** as tábuas deitadas de mesas, bancos, prateleiras, camas e degraus estavam de quina, no salão e nas casas. Agora ficam deitadas.

## Arquivos

- `src/v8/16g2-derradeira-quarto.js`: chave e medidas.
- `src/v8/89zj2-derradeira-quarto.js`: obra, andar, câmera, sono e save.
- `previas/derradeira/fase2/vila.js`: vão no forro, viga e janela. `16g` e `88m` são gerados por `ferramentas/derradeira.py`: não editar à mão.
- `88r2` (tábua deitada) e `89zj` (degraus, balcão, aluguel).

O salão e o andar ocupam o mesmo lugar no mapa: só quem joga tem andar, os moradores continuam embaixo.

## Conferido em 26/12, em cópia do jogo

Roteiro em `ferramentas/foto/derradeira/quarto.json`.

- Um robô subiu do salão, bateu na porta trancada, desceu, pagou, subiu, entrou, dormiu, saiu, desceu e foi à rua, sem prender.
- Save feito no quarto volta ao quarto. Save sem esse dado põe o personagem no salão, sem erro.
- Os 46 objetos que o save guarda pela ordem não mudam de lugar.
- Fluidez no salão, 14 s por medida, um jogo aberto por vez: com o quarto, 18,2, 21,4, 21,1 e 23,5 ms por quadro; sem ele, 18,5, 21,5 e 19,9. A média sobe cerca de 1 ms, menos do que a variação entre rodadas. O pico de 32,8 ms visto na prévia não se repetiu.
- À noite, os lampiões do salão e da rua atravessavam o assoalho, porque só uma luz do jogo faz sombra. No andar de cima eles são barrados (`V8.updateLights` em 89zj2). O corredor tem duas velas; a luz fica na mais perto.
- **Falta:** controle, ouvir os sons e jogar com o mouse na escada.

![Folha](folha.jpg)
