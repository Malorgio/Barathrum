# Prévia dos chefes

Fora do jogo. Nada aqui é carregado pelo `build.py`. Fichas dos treze: `docs/CHEFES.md`.

| Imagem | O que mostra |
|---|---|
| `0-escala-todos.jpg` | os treze na mesma escala, com jogador e morador mais alto (desenho de proporção) |
| `1-escala.jpg` | Gundar em guarda, jogador ao lado |
| `2-apresentacao.jpg` | sai do ramal, mão no chão, um joelho em terra |
| `3-antecipacao.jpg` | Malho de turno no alto do arco, 1,30 s |
| `4-impacto.jpg` | o sino crava no chão, 0,17 s depois; o jogador esquivou para o lado |
| `5-fase-final.jpg` | fase 3, Brasa aberta: sem trave, 5,6 m, grelha escancarada |

As cinco são render em tempo real a 2880×1800, sem retoque. A arena é o salão do veio de `previas/ferrugal/trecho/`.

## Ver andando

```bash
python3 previas/chefes/ferramentas/servidor.py
```

Abra `http://localhost:8791/previas/chefes/index.html`; teclas 1 a 5 trocam a cena. `estudio.html` mostra o corpo em luz neutra.

## Arquivos

- `corpo.js`: escultura por campo de distância, esqueleto, IK e materiais. Serve para os próximos chefes.
- `gundar.js`, `heroi.js`: os corpos, feitos do zero. O jogador daqui é régua, não é o corpo do jogo.
- `poses.js`: poses-chave. `cena.js`: luz, fagulha, poeira, entulho e câmeras.

## O que está abaixo do padrão (23/12/2026)

- **São cinco poses, não animação.** Não há transição entre elas, passo, reação, queda nem morte. Peso e leitura do golpe em movimento ainda não foram provados.
- **Desempenho não atinge a meta.** M1, 1440×900, 14 quadros por cena, com outras sessões pesando na máquina (carga 18 a 36): 41 ms na antecipação, 51 no impacto e 63 na fase final, ou 16 a 24 FPS. Repetir com a máquina livre. A 2880×1800 passou de 100 ms. O quadro tem 1,8 a 2,1 milhões de triângulos e cerca de 200 a 280 desenhos, a maior parte da mina, com duas sombras.
- **Gundar tem 181 mil triângulos; a meta da ficha é 90 mil.** Falta redução e versão de longe.
- **Pele e rosto** são esculpidos por fórmula: de perto, a mão parece de massa, faltam unhas, poros e cicatriz. O rosto só se sustenta na sombra do capuz.
- **Pano e couro** são rígidos. Capuz liso demais; falta costura, trama e balanço.
- **A chapa de cima da ombreira** se solta do ombro no impacto e na apresentação.
- **Mão esquerda na apresentação** apoia pelos dedos; não há marca no chão.
- **Cratera e poeira do impacto** são tímidas para um golpe de 700 kg. Os trilhos sob o golpe não se quebram.
- **Fase final:** a pedra que cai e a trave partida estão lá, mas pilar e andaimes seguem inteiros.
- O vagonete do trilho foi tirado das cenas de luta para não tapar as pernas dele.
- Sem barra de vida, nome na tela, som ou música nas imagens.

## Para decidir

Pela regra de 2,2 vezes a altura do jogador, contada com o corpo esticado, todos os humanoides de cidade passam. Curvados, na postura de luta, Ambrósio fica em 1,9, o Padroeiro em 2,1 e o Segundo Remador, sentado, em 1,6.
