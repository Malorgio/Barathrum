# Prévia dos inimigos: 2, Vazios do charco

**Espera a aprovação de Felipe.** Nada disto está no jogo. Desenho próprio. Felipe pediu três corpos diferentes, porque este inimigo vem em bando.

## Abrir

```bash
python3 previas/inimigos/servidor.py 8961
```

Depois, `http://localhost:8961/previas/inimigos/vazio/index.html` no Safari. No alto da lista se escolhe um corpo ou os três juntos.

## Os três

Mesmo esqueleto, mesmos movimentos, fora de compasso entre si.

| Corpo | O que se vê de longe | Arma | Triângulos |
|---|---|---|---|
| Infante | chapéu de ferro, couraça furada, costelas de um lado, meio escudo | espada partida | 166 mil |
| Inchado | sem elmo, barriga d'água, malha curta | machado de lenha | 103 mil |
| Seco | elmo aberto comido, costelas dos dois lados, capa rasgada | maça de abas | 131 mil |

(Contagem da primeira montagem; os ajustes finos depois dela mudaram pouco.)

## Movimentos (13)

Parado na água, ouve, anda, vem para cima; agarrão, descendente que crava no lodo, investida que tropeça, cuspe de lama, mão no tornozelo; atingido, postura quebrada, cai e levanta uma vez, morte que afunda. Avisos, golpes e voltas seguem os tempos da ficha (`docs/INIMIGOS-COMBATE.md`, seção 2).

## Medido em 24/12, no M1, 1280×720, WebKit, dois trechos de 5 s cada

| Cena | FPS médio | Pior quadro |
|---|---|---|
| Um Vazio, dia | 55 | 71 ms |
| Três, dia | 44 | 116 ms |
| Três, noite | 39 | 148 ms |

- Pé apoiado: arrasto somado de até 7,7 cm (o andar, que arrasta de propósito).
- Ponta da espada: pico de 25 m/s no descendente.

## Arquivos

`corpo.js` (os três), `superficies.js` (ferro comido, pele, malha podre), `movimentos.js`, `cena.js` (charco, água com reflexo e onda, respingo). Reaproveita `../cavaleiro.js`, `../capa.js` e `../imagem.js`.

## Falta

- Versão leve para bando no jogo: aqui os três somam 400 mil triângulos.
- Som próprio, que depende de gravação licenciada.
- Escudo e arma não se soltam da mão na morte.
- O jogador é só régua: não é agarrado nem puxado pelo tornozelo.
