# Prévia dos inimigos: 2, Vazios do charco

**Prévia aprovada por Felipe em 24/12.** Felipe aprovou a luta e mandou levar à `main` no mesmo dia. Desenho próprio. Felipe pediu três corpos diferentes, porque este inimigo vem em bando.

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
| Soldado | caveira de capuz e faixa, couraça e ombreiras comidas, tiras de couro, escudo alto com a roda d'água | alfanje | 243 mil |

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

## No jogo (na `main` desde 24/12)

Prévia aprovada por Felipe em 24/12.

- **Onde:** um charco de uns 20 m no Vale Afogado, a 45 m da estrada de Derradeira a Salmoura pelo brejo (x −3980, z 930), longe da Lagoa da Revelação e da Vila do Nevoeiro. Para abrir direto: `index.html?cena=-3980,939,3.14&auto&hora=11` (com `cena`, nada é salvo).
- **Como agem:** o Esfarrapado espera deitado na água; a Ossada e o Soldado vagam. Veem a 7 m e ouvem até 14 m, mais longe se quem joga corre ou pisa na água. O barulho da briga acorda os outros. Só o fogo os segura, a 4 m. Não passam de 25 m do charco. A lama tira 40% do passo.
- **Golpes:** os cinco da ficha, com o dano da ficha (o Esfarrapado bate com esse valor, a Ossada com 75% e o Soldado com 110%). A mão que fecha prende; o cuspe suja a vista por 3 s. Só o golpe descendente se apara.
- **Fim:** caem e levantam uma vez com 35% da vida, salvo com tocha acesa ou, na Ossada, golpe pesado. Mortos, afundam; dá para apalpar o lodo. O jogo guarda quem morreu.
- **Versão leve:** 36 mil triângulos cada um de perto (eram de 148 a 243 mil) e de 5 a 8 mil além de 22 m.
- **Som:** gravações que o jogo já tinha (lama, bolha, gargarejo, tosse).
- **Código:** `88y3-vazios-corpo.js` é gerado; `16p-charco.js` (chão), `88y4-charco.js` (água, junco, cerca) e `88y5-vazios-luta.js` são escritos à mão. Para refazer: servidor no ar, abrir `assar.html`, `python3 ferramentas/vazios.py`, `python3 build.py`.
- **Testado em tempo acelerado, sem erros:** os cinco golpes limpos, bloqueados, esquivados e de longe; espera, fogo, fuga, queda, morte, gravar e carregar. O Cavaleiro continua funcionando.
- **FPS inconclusivo e abaixo do alvo de 30:** outro Barathrum estava aberto na máquina, o que pode explicar parte da queda. Quatro trechos com o bando em cima e quatro sem ele, 1280×720: de dia, 22 com e 24 sem; à noite, 20 com e 25 sem. Na mesma hora, o posto do Cavaleiro, que antes dava 40, dava de 16 a 39. Medir de novo com a máquina livre.
- **Segunda medida, 24/12, 10h30, máquina menos ocupada, de dia:** antes de a Vila do Nevoeiro carregar, 34 com o bando e 39 sem (fora um trecho com o tranco abaixo); com a vila carregada, 24 com e 29 sem.
- **À noite, ainda sem medida boa:** só há a das 10h (20 com, 25 sem). As tentativas seguintes, de dia e de noite, caíram com outros testes ocupando o Mac e não valem.
- **Tranco de 0,6 a 1,75 s, uma vez:** não vem dos Vazios. A Vila do Nevoeiro se carrega a menos de 800 m e sobe umas 70 imagens de uma vez (`88w-nevoeiro.js`).
- **Fotos:** `../fotos/jogo-vazios-bando.jpg`, `jogo-vazios-luta.jpg`, `jogo-vazios-soldado.jpg`.

Ao levar ao jogo apareceu um erro da prévia: faltava o osso do braço do Soldado, entre a manga e o braçal. Corrigido nos dois.

## Falta

- Uma luta jogada por uma pessoa, com teclado ou controle, e o FPS com a máquina livre.
- Armas e escudo não se soltam da mão na morte.
- O jogador agarrado para e é puxado, mas não tem movimento próprio de se soltar.
- Outros charcos: por enquanto existe um só bando.
