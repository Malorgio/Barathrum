# Prévia dos inimigos: 1, Cavaleiro Errante

Espera a aprovação de Felipe. Não está no jogo. Desenho próprio; nenhum quadro, peça ou movimento foi copiado dos vídeos do estudo.

## Abrir

```bash
python3 previas/inimigos/servidor.py 8961
```

Depois, `http://localhost:8961/previas/inimigos/` no Safari. A lista troca o movimento; a barra mostra aviso (ocre), golpe (vermelho) e volta (azul). `?mov=tres` abre direto num movimento.

## O que há

- `cavaleiro.js`: corpo e arnês, peça por peça, com junta própria em ombro, cotovelo, joelho e escarcela.
- `movimentos.js`: 18 movimentos, escritos em segundos e metros. Os pés são fixados no chão.
- `capa.js`: pano com peso, colisão no corpo e no chão. `cena.js`: estrada, altar, luz, medidas.
- `visor.swift`: abre a página no WebKit do sistema e roda um roteiro (o painel do Claude estava sem WebGL em 24/12).
- `fotos/`: corpo, golpes, reações, tarde e noite.

A cena usa texturas que o projeto já tinha. O jogador ao lado é o boneco de escala da prévia dos chefes, não o corpo do jogo.

## Medido em 24/12, no M1, 1280×720, WebKit

- Quadro médio de 17,2 a 17,9 ms (cerca de 57 FPS), com a cena, um cavaleiro e o jogador. Processador 2 ms, desenho 11 ms.
- Cavaleiro: 281 mil triângulos, 13 desenhos. É pesado demais para o jogo: precisa de versão reduzida antes de entrar.
- Pé apoiado: arrasto somado de até 4,3 cm por movimento. Na queda (10 cm) e na morte (25 cm) as pernas arrastam porque o corpo cai.
- Ponta da espada: pico de 54 m/s no terceiro golpe e 48 m/s no corte. É mais rápido que uma espada real.

## Falta

- Som: nenhum. Precisa de gravação licenciada, com permissão para baixar.
- Rosto: a viseira articula, mas fica fechada. O rosto por baixo é só volume.
- O jogador da prévia só defende: não há impacto, dano nem decisão de combate.
- Variantes de sino, vinha, mina e corvo.
- Atrito fino entre placas e capa: conferido só nos quadros fotografados.
