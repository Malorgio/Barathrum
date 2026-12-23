# Prévia dos chefes

A página daqui fica fora do jogo. Gundar foi aprovado por Felipe em 23/12 e já está no jogo na branch `combate/chefes`, em `src/v8/88i3` a `88i6`. Fichas dos treze: `docs/CHEFES.md`.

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
- **Golpe crítico:** com a postura quebrada, uma escora cai à frente dele. Interagir nela faz o jogador pegá-la, subir pelo bloco e pelo cabo do martelo e fincá-la na grelha (250 de dano, mais o bônus de fio). Ele se ergue com o jogador pendurado e o joga longe; nada fere nesse intervalo. A escora fica 16 s: a fornalha perde força e ele não usa a pá nem o agarrão. Não se repete enquanto ela estiver lá, nem com parede logo à frente dele. Código em `88i6`.
- **Morte:** vai à porta, testa a força, vira, senta e a brasa apaga em 20 s. A carcaça fica, também depois de carregar o save.
- **Recompensa:** aço antigo da fornalha, que Brígida usa para melhorar o fio da arma.
- **Refazer os arquivos:** `python3 ferramentas/gundar.py` e depois `python3 build.py`. A câmara é assada por `assar-camara.html`.

## Desempenho medido

M1 na bateria, janela de 1440×900 com a escala automática do jogo (0,68, ou seja, 981×613), nenhum outro jogo aberto (trava de `ferramentas/foto/fila.sh`), carga da máquina 2,8. 23/12, 15h33, 99 quadros por cena, modo imortal ligado.

| Cena | Média | p95 | Quadros por segundo |
|---|---|---|---|
| Fase 1 | 23,5 ms | 29,4 ms | 43 |
| Fase 2 | 24,1 ms | 28,1 ms | 42 |
| Fase 3 | 23,7 ms | 27,7 ms | 42 |
| Vila, controle | 29,5 ms | 33,6 ms | 34 |

Outra rodada limpa, às 15h30, deu 46 na fase 1 e 37 na fase 3. **A meta de 30 FPS foi atingida nas três fases, nessa resolução.** São trechos de poucos segundos, não uma luta inteira.

Com a máquina ocupada (carga 15 a 25) tudo cai junto: a câmara fez 6 a 19 e a vila 8 a 19. Nessas rodadas a fase 3 chegou a ficar abaixo da vila (14 contra 19).

## O que falta ou está abaixo do padrão

- **Golpe crítico: teste interrompido a pedido de Felipe, fica para outra sessão.**
  - Visto no jogo, chamando a interação por código: subida, cravada (1600 → 1350 de vida), queda do jogador, arma devolvida, nenhum dano no jogador durante a cena, escora ainda presa uns 14 s depois.
  - **Possível defeito, sem causa conhecida:** na única rodada com a tecla E, a cena abriu, mas uns 30 s depois ainda não tinha terminado nem tirado vida (deveria durar 3,75 s). A máquina estava ocupada, a 14 FPS.
  - Não provado: a morte dele por esse golpe, a recusa com parede à frente (a tentativa caiu em outro golpe, `trave`, e não vale), a escora partindo sozinha aos 16 s e os FPS da cena com a máquina livre.

- **Sem trilha e sem goteira gravada.** Depende de Felipe autorizar cada som. Os outros sons são os que o jogo já tinha.
- **Bloqueio e esquiva** têm regra no código, mas não foram provados com alguém jogando. O equilíbrio (dano, vida, tempo) também não.
- **De perto**, o rosto ainda é escultura por fórmula: pele lisa, presas em gomos, cabelo em tiras.
- **Câmera:** na carga contra a parede ela fica perto demais e a cabeça dele sai do quadro quando o jogador cola nas pernas.

## Para decidir

Curvados, na postura de luta, Ambrósio fica em 1,9 vez o jogador, o Padroeiro em 2,1 e o Segundo Remador, sentado, em 1,6. Esticados, todos passam de 2,2.
