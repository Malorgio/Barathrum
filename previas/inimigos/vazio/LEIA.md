# Prévia dos inimigos: 2, Vazios do charco

**Espera a aprovação de Felipe.** Nada disto está no jogo. Desenho próprio. Felipe pediu três corpos diferentes, porque este inimigo vem em bando.

## Abrir

```bash
python3 previas/inimigos/servidor.py 8961
```

Depois, `http://localhost:8961/previas/inimigos/vazio/index.html` no Safari. No alto da lista se escolhe um corpo ou os três juntos.

## Os três (segunda versão)

Felipe achou a primeira "muito procedual" e mandou referências. Os corpos deixaram de ser feitos por fórmula: agora são anatomia de verdade, com roupa solta por simulação. Desenho, armas, escudo e brasão são nossos. Mesmo esqueleto, mesmos movimentos, fora de compasso entre si.

| Corpo | O que se vê de longe | Arma | Triângulos |
|---|---|---|---|
| Esfarrapado | pele esticada no osso, túnica rasgada, faixas no braço e na perna, descalço | espada partida | 148 mil |
| Ossada | esqueleto inteiro, tendão seco, lenço no pescoço, trapo na cintura | foice de junco, longa e curva | 220 mil |
| Soldado | caveira de capuz e faixa, couraça e ombreiras comidas, tiras de couro, escudo alto com a roda d'água | alfanje | 212 mil |

O Inchado e o Infante da primeira versão saíram; estão no commit `0b71c6a`.

## Movimentos (13)

Parado na água, ouve, anda, vem para cima; agarrão, descendente que crava no lodo, investida que tropeça, cuspe de lama, mão no tornozelo; atingido, postura quebrada, cai e levanta uma vez, morte que afunda. Avisos, golpes e voltas seguem os tempos da ficha (`docs/INIMIGOS-COMBATE.md`, seção 2).

## Medido em 24/12, no M1, 1280×720, WebKit

O Mac estava ocupado com tarefas do próprio sistema e com pouca bateria; por isso as duas versões foram medidas alternadas, duas vezes cada. O número sozinho não vale como FPS final.

| Cena | Primeira versão | Esta versão |
|---|---|---|
| Três, dia | 34 e 38 | 31 e 34 |
| Três, noite | 7 e 23 | 17 e 18 |

- **Três à noite ficou abaixo do alvo de 30 FPS em todas as medidas** (antes de enxugar os ossos: um, dia, 47 a 51; três, dia, 31 a 39; três, noite, 28 e 29).
- Repetido às 9h35, com a bateria em 12%: um, dia, 17 e 31; três, dia, 13 e 16; três, noite, 13 e 19, com um tranco de 1,3 s. A mesma cena variou quase o dobro: inconclusivo. Medir de novo na tomada, com bateria cheia.
- Pé apoiado: arrasto somado de até 7,7 cm (o andar, que arrasta de propósito). Ponta da espada: pico de 25,5 m/s no descendente.

## Arquivos

`corpo.js` (monta os três: armadura, armas e amarras), `superficies.js`, `movimentos.js`, `cena.js`, `pronto/corpo-*.bin` (corpos prontos). Reaproveita `../superficies.js`, `../cavaleiro.js`, `../capa.js` e `../imagem.js`.

**Refazer os corpos:** `ferramentas/vazio.py` lê o MakeHuman, as roupas e os ossos do BodyParts3D e grava `vazio/bruto/mh.bin` (fora do git); depois `montar.html` encolhe a pele até o osso, solta o pano e grava em `pronto/`. Fontes e licenças em `docs/CREDITOS.md`.

## Falta

- Versão leve para bando no jogo: aqui os três somam 580 mil triângulos.
- Som próprio, que depende de gravação licenciada.
- Escudo e arma não se soltam da mão na morte.
- O jogador é só régua: não é agarrado nem puxado pelo tornozelo.
