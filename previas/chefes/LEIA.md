# Prévia dos chefes

A página daqui fica fora do jogo. Gundar foi aprovado por Felipe em 23/12 e já está no jogo na branch `combate/chefes`, em `src/v8/88i3` a `88i5`. Fichas dos treze: `docs/CHEFES.md`.

**Segunda versão, 23/12/2026, com as mudanças de Felipe:** capataz bruto e acorrentado no lugar do mineiro, martelo de guerra no lugar do malho de sino, fornalha como armadura, câmara esquecida com goteira no lugar do salão do veio, mais alto e mais escuro. A primeira está em `v1/`.

| Imagem | O que mostra |
|---|---|
| `0-escala-todos.jpg` | os treze na mesma escala, com jogador e morador mais alto (desenho de proporção) |
| `1-escala.jpg` | Gundar em guarda, 5,6 m, jogador de 1,78 m ao lado |
| `2-apresentacao.jpg` | de joelhos, ainda preso à parede por quatro correntes |
| `3-antecipacao.jpg` | Martelo de turno no alto do arco, 1,30 s |
| `4-impacto.jpg` | o martelo quente crava na água, 0,17 s depois |
| `5-fase-final.jpg` | fase 3: sem a canga, 6,7 m, fornalha aberta |

As cinco são render em tempo real a 2880×1800, sem retoque. As de `no-jogo/` saíram do jogo montado, com o jogador do jogo.

## Ver andando

```bash
python3 previas/chefes/ferramentas/servidor.py
```

Abra `http://localhost:8791/previas/chefes/index.html`; teclas 1 a 5 trocam a cena. `estudio.html` mostra o corpo em luz neutra.

## Arquivos

- `corpo.js`: escultura por campo de distância, esqueleto, IK e materiais. Serve para os próximos chefes.
- `gundar.js`, `heroi.js`: os corpos, feitos do zero. O jogador daqui é régua, não é o corpo do jogo.
- `camara.js`: a câmara: rocha, estalactite, porta, correntes, água com reflexo, goteiras.
- `poses.js`: poses-chave. `cena.js`: luz, fagulha, vapor, entulho e câmeras.

## No jogo

- **Onde:** Ferrugal, salão da mina. Terminado o Turno Perdido, abre-se "Descer pela galeria raspada do mapa".
- **Luta:** 1.600 de vida; fase 2 a 65% (perde a canga), fase 3 a 30% (abre a fornalha, manca, caem pedras e até duas colunas). Agarrão que se escapa golpeando cedo. Carga contra coluna derruba os dois.
- **Morte:** vai à porta, testa a força, vira, senta e a brasa apaga em 20 s. A carcaça fica, também depois de carregar o save.
- **Recompensa:** aço antigo da fornalha, que Brígida usa para melhorar o fio da arma.
- **Refazer os arquivos:** `python3 ferramentas/gundar.py` e depois `python3 build.py`. A câmara é assada por `assar-camara.html`.

## Desempenho medido

M1, janela de 1440×900 com a escala automática do jogo (0,6 a 0,68).

| Quando | Cena | Quadros por segundo |
|---|---|---|
| 23/12, meio-dia, carga baixa | fase 1 | 41 (24,2 ms; p95 29,2) |
| 23/12, 15h, com o jogo de outra sessão aberto na mesma máquina | fases 1, 2 e 3 | 17, 18 e 14 |
| 23/12, 15h20, idem, mais disputada | fases 1, 2 e 3; vila como controle | 8, 11 e 12; vila 8 |

**A meta de 30 FPS só foi provada na fase 1.** As fases 2 e 3 ainda não têm medição com a máquina livre. Na rodada com controle, a câmara não ficou abaixo da vila: a queda foi da máquina, não da luta. Repetir com nenhum outro jogo aberto.

## O que falta ou está abaixo do padrão

- **Golpe crítico não existe.** A ficha pede subir pelo cabo do martelo; hoje, com a postura quebrada, só se bate mais.
- **Sem trilha e sem goteira gravada.** Depende de Felipe autorizar cada som. Os outros sons são os que o jogo já tinha.
- **Bloqueio e esquiva** têm regra no código, mas não foram provados com alguém jogando. O equilíbrio (dano, vida, tempo) também não.
- **De perto**, o rosto ainda é escultura por fórmula: pele lisa, presas em gomos, cabelo em tiras.
- **Câmera:** na carga contra a parede ela fica perto demais e a cabeça dele sai do quadro quando o jogador cola nas pernas.

## Para decidir

Curvados, na postura de luta, Ambrósio fica em 1,9 vez o jogador, o Padroeiro em 2,1 e o Segundo Remador, sentado, em 1,6. Esticados, todos passam de 2,2.
