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

### Engasgo e câmera, 23/12, 20h às 21h (na `main` desde 23/12, à noite, por ordem de Felipe)

**Engasgo da primeira cena: a causa era a vila.** Medido quadro a quadro com o jogo recém-aberto. Quando a câmera da cena virava para o oeste, o jogo desenhava a vila inteira, a 1.700 m, atrás da parede, e a placa preparava ali 24 programas que nunca tinha usado. A escora, que era a suspeita, pesava bem menos: 2 programas e um quadro de 96 a 129 ms no baque, antes da cena. Conserto: dentro da câmara o alcance da câmera é de 60 m (volta a 1.900 na saída, conferido na vila), e tudo o que é da câmara, com a escora, passa uma vez pela placa com a tela de passagem fechada.

Jogo recém-aberto em cada linha, áudio já ligado, rodadas de antes e depois alternadas:

| Versão | Pior quadro, 1ª cena | FPS, 1ª cena | Pior quadro, 2ª cena | FPS, 2ª cena | Largura | Passagem |
|---|---|---|---|---|---|---|
| antes | 445 ms | 25 | 51 ms | 28 | 864 | 9,0 s |
| antes | 415 ms | 22 | 44 ms | 32 | 864 | 9,1 s |
| depois (só alcance e escora) | 154 ms | 31 | 34 ms | 37 | 981 | 9,1 s |
| depois (só alcance e escora) | 82 ms | 37 | 32 ms | 41 | 981 | 9,1 s |
| depois (câmara inteira) | 104 ms | 37 | 37 ms | 38 | 1115 | 9,0 s |
| depois (câmara inteira) | 52 ms | 38 | 44 ms | 38 | 864 | 12,9 s |
| depois (câmara inteira) | 66 ms | 42 | 31 ms | 44 | 1440 | 9,0 s |
| depois (câmara inteira) | 60 ms | 43 | 29 ms | 44 | 1440 | 9,0 s |
| versão enviada | 101 ms | 37 | 31 ms | 39 | 1115 | 9,0 s |

O que sobra na primeira cena não tem programa novo nenhum: o pior quadro é quase sempre o primeiro som da partida (43 a 79 ms). Na rodada de 52 ms os sons já estavam prontos antes da cena. A passagem de 12,9 s foi numa abertura em que tudo demorou o dobro (46 s contra 23 s); não se repetiu. Parte do engasgo de 0,5 s medido antes era do próprio teste: a primeira tecla apertada na partida liga o áudio e custa de 35 a 100 ms, e o roteiro só apertava E. Na última linha havia processos de outro jogo abertos quando a fila começou.

**Câmera junto à parede** (`src/v8/88i7-gundar-camera.js`, só na câmara; `70-comandos.js` não mudou). Com espaço atrás, é a câmera de sempre. Sem espaço, ela vai para o lado, acha vão e vira só o bastante para o jogador ficar no quadro; se troca de lado, passa por cima; se Gundar fecha o caminho, corta para o vão. Enquanto ela está virada e não há alvo travado, a tecla de andar para a frente segue a tela.

- Caminhada de 12 s junto à parede com ele atacando, seis vezes: em 2.988 quadros, nenhum na parede nem dentro dele e 8 com o jogador oculto (0,2 s). A câmera antiga, na mesma caminhada, uma vez: oculto em 375 de 574 (7,7 s) e 282 dentro da folga de 5 cm da parede.
- Ele colado no jogador contra a parede, 22 posições: jogador sempre no quadro. Sorteio de 70 posições, numa versão pouco anterior: idem.
- Preço: A/B na cena, 39,8 e 38,9 FPS com ela, 39,6 e 40 sem.
- **Defeito que fica:** quando ele passa por cima do jogador, a câmera salta. Em cinco das seis caminhadas foram até 2 saltos de mais de 1 m entre dois quadros; na pior, 10.
- A cena do golpe crítico foi refeita com ela, no meio da câmara e perto da parede: jogador e escora no quadro.

**Morte do jogador por golpe dele**, modo imortal desligado, perfil de teste, vida posta em 12: três vezes, por `tres`, `turno` e `prende`, cada uma com um golpe só. O golpe foi escolhido por ele. O corpo ficou no quadro.

**Conferido na versão que foi para a `main`** (21h13, com Salmoura e os interiores da Vila do Nevoeiro): abre sem erro, golpe crítico tira 250, câmera fora da parede e jogador no quadro nas posições lidas, luta a 41 e 45 FPS. Repetido às 21h18, já com o último ajuste da Vila do Nevoeiro: 43 FPS. Numa rodada dois minutos antes a luta deu 27 FPS, medida logo na entrada.

Fotos em `no-jogo/`: `9-camera-parede-antes.jpg`, `10-camera-parede-depois.jpg` (mesma posição), `11-camera-morte-antes.jpg`, `12-camera-morte-depois.jpg` (posições diferentes). Não provado: uma pessoa jogando com a câmera nova, controle, primeira pessoa e mira de arco na câmara.


**O defeito relatado antes não era da cena.** Ao receber uma tecla sem o mouse preso, o jogo pede a captura do mouse. Na janela de teste, sem foco, o pedido falha e `70-comandos.js` abre a pausa. A cena ficava parada em 0,05 s, com o jogo pausado. Foi reproduzido com o roteiro antigo. Nenhum código do golpe mudou. Com a janela em foco e o mouse preso, o caso não foi testado à mão.

**Não provado:** o golpe com uma pessoa jogando, nas fases 2 e 3, e a postura quebrada só por golpes. As fotos 5 a 8 de `no-jogo/` são destas rodadas; o "GOD" no canto é o modo de teste. Na carcaça, a escora fica clara demais depois que a brasa apaga.

## O que falta ou está abaixo do padrão

- **Queda de postura logo depois do agarrão:** atrasa de 0,6 a 0,9 s, porque a luta a ignora enquanto o último golpe for o agarrão. Ela também falhou de todo em 3 rodadas de teste (23/12, 21h), todas com o roteiro cortando o golpe dele no meio, o que não acontece jogando. No meio da luta, sem cortar nada, quebrou em 5 de 5, em até 0,12 s. A causa das 3 falhas não foi achada; a postura foi sempre quebrada por código, não a golpes.

- **Sem trilha e sem goteira gravada.** Depende de Felipe autorizar cada som. Os outros sons são os que o jogo já tinha.
- **Bloqueio e esquiva** têm regra no código, mas não foram provados com alguém jogando. O equilíbrio (dano, vida, tempo) também não.
- **De perto**, o rosto ainda é escultura por fórmula: pele lisa, presas em gomos, cabelo em tiras.
- **Corpo do jogador depois de morto:** com a câmera nova ele aparece, e cerca de 4 s depois do golpe ainda está de pé, inclinado, em vez de caído. Visto em foto (`no-jogo/12-camera-morte-depois.jpg`); a causa não foi procurada, porque a animação dele é de outra frente.
- **Primeiro som da partida:** o jogo monta a reverberação no primeiro som com lugar no espaço e prende de 43 a 80 ms, em qualquer mapa (`eco()` em `src/v8/60-som.js`). Não é do Gundar e não foi mexido.

## Para decidir

Curvados, na postura de luta, Ambrósio fica em 1,9 vez o jogador, o Padroeiro em 2,1 e o Segundo Remador, sentado, em 1,6. Esticados, todos passam de 2,2.
