# O som da terra nova

Pedido de Felipe, 31/12/2026: som épico na entrada de região nova, quando o nome aparece na tela ("Ilha da Caldeira"), para que explorar seja agradável. No mesmo dia ele escolheu o **ritual com mais peso**. **Falta Felipe ouvir esta versão.**

## O que toca

Um mesmo gesto em todas: a batida cai com o nome, um motivo de três notas anda por cima do didgeridoo, um rufo de dois tambores aperta e o fecho cai: dois golpes de braço, a batida inteira e o mesmo tambor respondendo duas vezes de mais longe. De oito a dez segundos.

| Terra | Quais nomes | O que a separa das outras | Ouvir |
|---|---|---|---|
| Ilha | Ilha da Caldeira, Baía de Seixo | quinta e oitava abertas, trovão por baixo, rufo | [terra-ilha](../previas/som/terra-ilha.m4a) |
| Serra | Dentes Brancos, Serra da Geada Velha, Altos de Hrafnvik, Montanhas Nevadas | poucas batidas, vento, flauta de longe | [terra-serra](../previas/som/terra-serra.m4a) |
| Mata | Mata sem Fundo, Mata do Meio, Floresta Escura | dois toques de coração e um silêncio | [terra-mata](../previas/som/terra-mata.m4a) |
| Água | Brejo dos Devolvidos, Vale Afogado, Mata Afogada, Charco das Vigias, lagos | o motivo desce | [terra-agua](../previas/som/terra-agua.m4a) |
| Seca | Planície da Cinza, Dunas, Terra das Pedras em Pé | flauta na frente, semente, pele de mão | [terra-seco](../previas/som/terra-seco.m4a) |
| Campo | Campos e Pradarias, O Vale de Barathrum | o único em acorde maior: o respiro | [terra-campo](../previas/som/terra-campo.m4a) |
| Cidade | as oito cidades | bronze na primeira e na última batida | [terra-cidade](../previas/som/terra-cidade.m4a) |
| Ruína | O Farol, A Torre, As Antas, castelo, Círculo Ancestral | sino que falhou, duas notas que se roçam | [terra-ruina](../previas/som/terra-ruina.m4a) |
| Purgatório | Lumia | nenhuma pele até o fim; bronze grave, sussurro, corda que não resolve | [terra-purgatorio](../previas/som/terra-purgatorio.m4a) |

Nome que ninguém previu cai no tipo do chão em que se pisa.

## Quando toca

- **Primeira vez do personagem:** inteiro. O save guarda (`descobertas`). Num save antigo, tudo ainda é novo.
- **De volta depois de oito minutos fora:** só uma pele e uma quinta baixa, quatro segundos ([terra-volta](../previas/som/terra-volta.m4a)).
- **Andando em cima da divisa, ou de volta antes disso:** nada.
- **Em luta:** nada, e a terra continua por descobrir. Se a ameaça chega no meio, o som apaga em pouco mais de um segundo.
- **Pela tela de passagem** (barco, `tp`): toca quando o mundo abre, só se a terra for nova. Porta de casa não conta.
- **Música:** segue o volume de Música do menu, e muda junto com ele. Enquanto toca, a outra música baixa e espera, e o ambiente recua uns 4 dB.

Cada terra tem dois caminhos de notas que se alternam, e o tempo de cada toque muda um pouco.

## O nome que não aparecia

A Ilha da Caldeira fica dentro da Planície da Cinza, e quem chegava a pé pela Cinza não via o nome trocar: a regra que evita o nome piscar na divisa segurava o da terra de fora. Agora a terra de dentro toma o nome (`src/v8/89zg-ilha-viva.js`).

## Origem

Nada foi baixado e nada é sintetizado. São as notas de `assets/instrumentos` (VCSL) e quatro gravações de `assets/sons` (`sinoIgreja2`, `trovao3`, `ventoNeve1`, `sussurro1`), todas CC0 e já em [CREDITOS.md](CREDITOS.md). O ruído gerado no código é só a resposta da sala (o eco), como o eco que o jogo já usa.

## Medido, sem ninguém ouvir

- **Afinação:** a altura de cada gravação foi medida; saltério e flauta soam uma oitava acima do nome do arquivo.
- **Volume:** na saída do jogo, o fecho chega a 0,7 de pico (um golpe chega a 0,69). Da primeira versão para a de mais peso, as batidas subiram até 5 dB (na maioria, 2 a 4) na faixa de 120 a 500 Hz, a que caixa pequena mostra, e a faixa grave subiu de 2 a 4 dB na média; corda, flauta e didgeridoo não subiram. A volta não mudou.
- **No jogo aberto na nuvem, sem desenhar o mundo:** andando da Planície da Cinza para a Ilha da Caldeira, daí para a Terra das Pedras em Pé e para os Dentes Brancos, cada som começou no mesmo instante do nome. Voltar logo depois ficou em silêncio, o save guardou as terras e não houve erro. Montar um som custa perto de 5 ms, medido aqui; a sala do eco (uns 25 ms) nasce uma vez só, no carregamento. Quadros por segundo e a escuta ficam para o Mac.

## Onde está

| Parte | Arquivo |
|---|---|
| Os sons, a regra e o save | `src/v8/89zz3e-descoberta.js` |
| O instante em que o nome aparece | `src/v8/89za-fila.js`, uma chamada |
| Gravar as prévias sem abrir o jogo | `ferramentas/som/descoberta` |

**Console:** `descoberta` diz onde se está e o que já foi achado; `descoberta ilha` (serra, mata, agua, seco, campo, cidade, ruina, purgatorio, volta) toca na hora; `descoberta esquece` faz todas voltarem a ser novas.
