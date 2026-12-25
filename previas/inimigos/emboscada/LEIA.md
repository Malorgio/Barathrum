# Prévia dos inimigos: 5, Assassinos de Emboscada

**Prévia de 24/12/2026, aprovada por Felipe no mesmo dia. Ele aprovou a luta no jogo em 25/12/2026. No mesmo dia mandou ligar no jogo normal e levar à `main`.** É o primeiro inimigo que luta em bando com papéis diferentes. Desenho próprio.

## Abrir

```bash
python3 previas/inimigos/servidor.py 8961
```

Depois, `http://localhost:8961/previas/inimigos/emboscada/index.html` no Safari. Em cima, escolha o corpo; embaixo, o movimento. O botão da câmera alterna entre de fora e a visão do jogador.

## Os três corpos

- **Chefe da adaga** (1,71 m): capuz, pano vermelho-escuro no rosto, gibão de couro em losangos, ombreira, facas na correia, saco de cinza e adaga.
- **Redeiro** (1,75 m): lenço na cabeça, barba, cicatriz, corda atravessada no peito, machadinha e rede com chumbos.
- **Besteira** (1,65 m): cabelo preso em trança, máscara, aljava de virotes, adaga na bainha e besta curta com lâmina que dobra.

A ficha pede bando de quatro a seis. A prévia tem três corpos; no jogo, o bando maior repetiria estes com outras cores.

## Movimentos (20)

- **Do bando:** emboscada (a isca chama, a rede cai, os dois cortam em tempos diferentes, a besta atira do barranco), cerco e resgate do corpo do chefe.
- **De todos:** espreita, rente ao chão, corrida, guarda, rolamento, atingido, queda e levantar, fuga, morte com a arma solta.
- **Do chefe:** corte, dois cortes, salto, cinza nos olhos, golpe pelas costas.
- **Do redeiro:** rede e machadinha. **Da besteira:** tiro e recarga com o pé no estribo.

No máximo dois atacam ao mesmo tempo. Avisos e voltas seguem a ficha (`docs/INIMIGOS-COMBATE.md`, seção 3). A rede é simulada nó a nó.

## Medido em 24/12, no M1, WebKit

- **42 FPS de dia e 43 à noite, com os três em cena**, com o Mac quase livre. Um tranco isolado de 0,39 s de dia. Na mesma hora, a prévia do Cavaleiro deu 48 e 46.
- 1,2 milhão de triângulos nos três. No jogo, precisam de versão leve.
- Pés afundam no máximo 0,2 cm. Lâminas até 18 m/s nos golpes de pé; 23,5 no salto.
- Os 20 movimentos e todos os botões rodaram sem erro.

## No jogo (24/12)

Estrada de Salmoura, a 1.580 m da vila, onde o barranco sobe de um lado só. Para ver: `index.html?cena=-205,1324,-0.95&auto&hora=11`; com `?cena=` nada é salvo.

- **Quatro:** chefe, redeiro, besteira e um cortador, que é o corpo do chefe com panos de outra cor.
- **Sinal antes:** um galho quebra ou um corvo levanta voo, sempre 4 s ou mais antes de o chefe vir pela estrada, de mão baixa.
- **Paz:** dar 12 moedas (o bando some até o dia seguinte), apontar a sombra no mato (a luta começa sem surpresa) ou seguir caminho.
- **Luta:** dois fecham pelos lados e a besta fica no barranco; no máximo dois atacam ao mesmo tempo, com 0,4 s entre eles. A rede prende por 2 s, menos se o jogador golpear. A cinza solta a trava de alvo por 2,5 s. O golpe nas costas só vem com o jogador ocupado.
- **Fim:** com dois caídos, fogem e voltam em outro dia. Se o chefe caiu, o redeiro volta e arrasta o corpo, que some com o que tinha nos bolsos, a não ser que o jogador fique perto.
- **Grava** mortos, revistados, pagamento, fuga e corpo levado.
- **Peso:** 28 a 38 mil triângulos cada um, de perto, e 4,6 a 5,9 mil de longe.
- **Testado** em roteiro automático: os cinco golpes (acerto, bloqueio e rolamento), rede, cinza, besta, fuga, resgate do corpo, pagamento, saque e gravação. **FPS no jogo, em 1280 por 720, no M1: 40 de dia e 41 à noite com o bando lutando; 53 e 52 sem ele.** Pior quadro com o bando: 50 ms. Medido de novo em 25/12, já com a `main` do dia e o Mac em uso: 32 de dia (29 a 33) e 34 à noite (32 a 35) com o bando; 41 e 46 sem ele; pior quadro, 85 ms.
- **Salto:** o chefe mede o alcance ao sair do chão e não corrige mais; acerta quem fica parado de 2,0 a 2,8 m e erra quem rola.
- **Máscara:** na versão leve, a pele coberta pelo pano sai e o pano da boca vira uma superfície só. **Arma caída** deita seguindo a inclinação da estrada.
- **Fotos do jogo:** [isca](../fotos/jogo-emboscada-isca.jpg), [chefe](../fotos/jogo-emboscada-chefe.jpg), [bando](../fotos/jogo-emboscada-bando.jpg), [redeiro](../fotos/jogo-emboscada-redeiro.jpg), [rede](../fotos/jogo-emboscada-rede.jpg), [besteira](../fotos/jogo-emboscada-besteira.jpg), [besta](../fotos/jogo-emboscada-besta.jpg), [morte](../fotos/jogo-emboscada-morte.jpg).
- **Refazer:** `assar.html?so=0`, `1` e `2` grava em `ferramentas/assados/emboscada-jogo/`; `python3 ferramentas/emboscada.py` gera `src/v8/88yc-emboscada-corpo.js` e `assets/emboscada/`; `python3 build.py`. À mão: `88yd-emboscada-luta.js`.

## Arquivos

`corpo.js` (tralha, armas, pose), `superficies.js`, `movimentos.js`, `cena.js`, `pronto/corpo-N.bin`.

**Refazer os corpos:** `ferramentas/vazio.py` com a palavra `emboscada` grava `emboscada/bruto/emboscada.bin` (fora do git); depois `montar.html` solta o pano (`M.monta(0)`, `1` e `2`) e grava em `pronto/`.

## Falta

- Som próprio.
- Acampamento a 200 m da estrada e a rotina da vila.
- O jogador da prévia é só régua: não reage à rede, à cinza nem aos golpes.
