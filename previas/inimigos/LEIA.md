# Prévia dos inimigos: 1, Cavaleiro Errante

Segunda versão, refeita depois dos ajustes de Felipe em 24/12. Espera a aprovação. Não está no jogo. Desenho próprio; nenhum quadro, peça ou movimento foi copiado dos vídeos do estudo.

## Abrir

```bash
python3 previas/inimigos/servidor.py 8961
```

Depois, `http://localhost:8961/previas/inimigos/` no Safari. A lista troca o movimento; a barra mostra aviso (ocre), golpe (vermelho) e volta (azul). `?mov=tres` abre direto num movimento.

## O que há

- `cavaleiro.js`: corpo e arnês, peça por peça, com junta própria em ombro, cotovelo, joelho e escarcela.
- `superficies.js`: aço martelado, latão gravado, malha, lã, couro e o escudo pintado, tudo gerado no código. `imagem.js`: sombra de contato, brilho e cor.
- `movimentos.js`: 18 movimentos, escritos em segundos e metros. Os pés são fixados no chão.
- `capa.js`: capa e duas abas de tabardo, com peso e colisão no corpo e no chão. `cena.js`: estrada, altar, luz, medidas.
- `visor.swift`: abre a página no WebKit do sistema e roda um roteiro (o painel do Claude estava sem WebGL em 24/12).
- `fotos/`: corpo, perto, golpes, reações, tarde e noite.

A cena usa texturas que o projeto já tinha. O jogador ao lado é o boneco de escala da prévia dos chefes, não o corpo do jogo.

## Medido em 24/12, no M1, 1280×720, WebKit

- Quadro médio de 19 a 20 ms de dia (cerca de 51 FPS) e 24 ms à noite (cerca de 41 FPS, com um tranco de 0,4 s). Processador 6 ms, desenho 15 ms.
- Cavaleiro: 380 mil triângulos, 14 desenhos. É pesado demais para o jogo: precisa de versão reduzida antes de entrar.
- Pé apoiado: arrasto somado de até 6,5 cm por movimento (o maior é no corte de cima).
- Ponta da espada: pico de 32 m/s no terceiro golpe, 28 no corte e 26 no pesado. Antes passava de 50.

## Falta

- Som: nenhum. Precisa de gravação licenciada, com permissão para baixar.
- Rosto: a viseira articula, mas fica fechada. O rosto por baixo é só volume.
- O jogador da prévia só defende: não há impacto, dano nem decisão de combate.
- Variantes de sino, vinha, mina e corvo.
- Atrito fino entre placas e capa: conferido só nos quadros fotografados.
