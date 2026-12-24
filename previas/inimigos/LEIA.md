# Prévia dos inimigos: 1, Cavaleiro Errante

Segunda versão, **aprovada por Felipe em 24/12** e ligada ao jogo no mesmo dia. Na `main` desde 24/12, com o sim dele; a luta no jogo também foi aprovada por ele em 24/12. Desenho próprio; nenhum quadro, peça ou movimento foi copiado dos vídeos do estudo.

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
- Cavaleiro: 380 mil triângulos, 14 desenhos. O jogo usa a versão leve.
- Pé apoiado: arrasto somado de até 6,5 cm por movimento (o maior é no corte de cima).
- Ponta da espada: pico de 32 m/s no terceiro golpe, 28 no corte e 26 no pesado. Antes passava de 50.

## No jogo

- **Onde:** estrada de Salmoura, uns 80 m depois do primeiro sino, junto de um altar. Para abrir direto: `index.html?cena=-187,446,-2.3&auto&hora=11` (com `cena`, nada é salvo).
- **Como age:** vigia e não ataca quem passa. Luta com quem o fere, risca a arma perto dele, aceita o duelo na conversa ou leva as moedas do altar. Não passa de 48 m do posto.
- **Fim:** com 15% da vida ele se ajoelha. Dá para poupar ou matar; o jogo guarda a escolha.
- **Versão leve:** 74 mil triângulos de perto e 9 mil além de 17 m (o original tem 378 mil).
- **Código:** `src/v8/88y1-cavaleiro-corpo.js` é gerado; `src/v8/88y2-cavaleiro-luta.js` é escrito à mão. Para refazer: servidor no ar, abrir `assar.html`, `python3 ferramentas/cavaleiro.py`, `python3 build.py`.
- **Testado em tempo acelerado:** os sete golpes limpos, bloqueados, esquivados e aparados, com o dano da ficha; golpe de longe não pega; 40 s parado ao lado dele sem ataque; fuga, rendição, poupar, morte, salvar e carregar. Sem erros.
- **FPS em 24/12, M1, janela de 1280×720 (desenho interno 1600×900), quatro trechos de 2,6 s com ele e quatro sem:** de dia, 40 com e 45 sem; à noite, 48 com e 46 sem. O jogo varia mais que essa diferença. Uma medida anterior, ruidosa, teve um tranco de 1,9 s que não se repetiu.
- **Fotos:** `fotos/jogo-cavaleiro.jpg` e `fotos/jogo-luta.jpg`.

## Falta

- No jogo: largar o escudo e usar as duas mãos abaixo de 50% (não há movimento aprovado para isso), a rotina de viagem, visão e audição da ficha, e pegar a espada e o escudo caídos.
- No jogo: partida longa com teclado ou controle, jogada por uma pessoa.

- Som próprio: no jogo ele usa só gravações que já existiam. Precisa de gravação licenciada, com permissão para baixar.
- Rosto: a viseira articula, mas fica fechada. O rosto por baixo é só volume.
- Variantes de sino, vinha, mina e corvo.
- Atrito fino entre placas e capa: conferido só nos quadros fotografados.
