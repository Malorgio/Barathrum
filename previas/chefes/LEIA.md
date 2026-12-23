# Prévia dos chefes

A página daqui fica fora do jogo. Gundar foi aprovado por Felipe em 23/12 e já está no jogo e na `main`, em `src/v8/88i3` a `88i6`. A prévia foi aprovada; o chefe no jogo, não: juntar na `main` não é aprovar, falta Felipe jogar. Fichas dos treze: `docs/CHEFES.md`.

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

Outra rodada limpa, às 15h30, deu 46 na fase 1 e 37 na fase 3. **A meta de 30 FPS foi atingida nas três fases, nessa resolução e nessa rodada** (às 18h, mais lento: ver o teste do golpe crítico). São trechos de poucos segundos, não uma luta inteira.

Com a máquina ocupada (carga 15 a 25) tudo cai junto: a câmara fez 6 a 19 e a vila 8 a 19. Nessas rodadas a fase 3 chegou a ficar abaixo da vila (14 contra 19).

## Golpe crítico: teste em jogo

23/12, 17h29 a 17h41, no M1, um jogo por vez, carga da máquina entre 2 e 4, modo imortal ligado. A postura foi quebrada pelo roteiro (`postureBroken`), não por golpes; a tecla E foi simulada.

| O que | Resultado |
|---|---|
| Cena com a tecla E | termina em 3,9 s; tira 250 (1600 → 1350); arma e controle voltam |
| Morte por ele | com 200 de vida, a escora mata: cai, vai à porta, testa, vira, senta e morre uns 22 s depois; brasa em zero, 5.200 almas, vitória no save, a escora fica no corpo |
| Parede à frente | em `quebra`, encostado na parede: a escora não cai, o convite não aparece e E não faz nada, em 57 leituras de 0,96 a 5,6 s |
| Escora sozinha | parte aos 16 s de jogo depois de cravada, com ele lutando |
| Pausa no meio | a cena para, e termina normalmente ao voltar |
| Quadros por segundo na cena | 45, 44 e 40 de média; p95 de 28 a 31 ms; resolução automática entre 981×613 e 1065×666 |
| Máquina forçada a 13 quadros por segundo | a cena termina em 5,9 s, com o mesmo dano |

**Depois de juntar com a `main`** (17h50 e, com as roupas e armas novas, 18h08): o jogo abre sem erro de JavaScript, o golpe tira 250 e a morte vai até o fim, com ele na fase 3.

**A versão que foi para a `main`** (18h12, com roupas, armas e interiores de Aurelia): sem erro, mesmo dano, morte até o fim. A cena fez 30 na primeira vez depois de abrir o jogo, com um engasgo de 0,56 s, e 43 na segunda, a 1193×745.

**Entre as duas, os 30 FPS não se mantiveram.** Das 17h57 às 18h01, a 864×540, a versão antiga e a juntada foram medidas em sequência, na mesma vez da fila: na cena, 25 e 25; na luta, 23 e 24. A primeira cena depois de abrir o jogo fez 15 a 17, com um engasgo de 0,4 a 0,5 s. A junção, portanto, não pesou. Às 18h08, já com roupas e armas novas, a primeira cena fez 19 e a segunda 36. A queda daquela meia hora foi do Mac, não do jogo, mas a causa não foi achada: não havia outro jogo aberto pela fila nem aviso de calor. Uma das rodadas antigas fez 28 a 29.

**O defeito relatado antes não era da cena.** Ao receber uma tecla sem o mouse preso, o jogo pede a captura do mouse. Na janela de teste, sem foco, o pedido falha e `70-comandos.js` abre a pausa. A cena ficava parada em 0,05 s, com o jogo pausado. Foi reproduzido com o roteiro antigo. Nenhum código do golpe mudou. Com a janela em foco e o mouse preso, o caso não foi testado à mão.

**Não provado:** o golpe com uma pessoa jogando, nas fases 2 e 3, e a postura quebrada só por golpes. As fotos 5 a 8 de `no-jogo/` são destas rodadas; o "GOD" no canto é o modo de teste. Na carcaça, a escora fica clara demais depois que a brasa apaga.

## O que falta ou está abaixo do padrão

- **Sem trilha e sem goteira gravada.** Depende de Felipe autorizar cada som. Os outros sons são os que o jogo já tinha.
- **Bloqueio e esquiva** têm regra no código, mas não foram provados com alguém jogando. O equilíbrio (dano, vida, tempo) também não.
- **De perto**, o rosto ainda é escultura por fórmula: pele lisa, presas em gomos, cabelo em tiras.
- **Câmera, conferida na `main` em 23/12, 18h13:** em 165 leituras na luta, 55 com o jogador de costas para a parede e 42 depois de morto, ela não entrou na parede nem em Gundar. A morte foi provocada por código, num ponto só, não por um golpe dele. Com a parede atrás, ela fica a 0,9 m, por cima: nem o jogador nem o corpo caído aparecem no quadro.
- **Câmera:** na carga contra a parede ela fica perto demais e a cabeça dele sai do quadro quando o jogador cola nas pernas.

## Para decidir

Curvados, na postura de luta, Ambrósio fica em 1,9 vez o jogador, o Padroeiro em 2,1 e o Segundo Remador, sentado, em 1,6. Esticados, todos passam de 2,2.
