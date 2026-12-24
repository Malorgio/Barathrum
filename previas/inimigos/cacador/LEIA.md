# Prévia dos inimigos: 4, Caçador dos Bosques

**Prévia feita em 24/12/2026. Espera a aprovação de Felipe; nada entrou no jogo.** É o primeiro inimigo que luta de longe. Desenho próprio.

## Abrir

```bash
python3 previas/inimigos/servidor.py 8961
```

Depois, `http://localhost:8961/previas/inimigos/cacador/index.html` no Safari. O botão da câmera alterna entre o Caçador, a flecha (por cima do ombro) e o alvo.

## O corpo

Homem de 1,77 m, magro e barbado, rosto curtido de frio. Lã verde-parda, colete de couro com cordão, mantelete e capuz com tiras de pano e folha cosidas, cotoveleiras, braçadeira, perneiras de tira. Leva arco longo de teixo, aljava com oito flechas, faca, rolo de laços e bolsa. 338 mil triângulos.

O arco dobra de verdade: seis juntas nas lâminas e uma corda de comprimento fixo. A mão direita segue a corda; na soltura a corda treme.

## Movimentos (14)

Escuta, espreita agachado, corrida, tiro de aviso no chão, tiro mirado, flecha pesada, troca de árvore, faca, arma o laço, atingido, postura quebrada, queda e levantar, fuga, morte com o arco solto. Avisos e voltas seguem a ficha (`docs/INIMIGOS-COMBATE.md`, seção 6). A mão na aljava é o aviso do tiro.

A flecha sai da aljava, vai à corda, voa a 48 m/s e crava no chão ou no escudo.

## Cena

Mata de abeto, com carreiro, dois troncos de esconderijo, três riscos de faca na casca, um laço armado e um sino de fio.

## Medido em 24/12, no M1, 1280×720, WebKit

- **FPS inconclusivo:** o Mac estava sobrecarregado e na bateria. O Caçador deu 12 de dia e 13 à noite; na mesma hora, a prévia do Cavaleiro, que antes dava 51, deu 8 e 9. Medir de novo com a máquina livre.
- Mão direita a até 3,4 cm do entalhe da flecha em toda a puxada. Ponta da faca: pico de 15 m/s.
- Os 14 movimentos e todos os botões rodaram sem erro.

## Arquivos

`corpo.js` (tralha, arco, pose), `superficies.js`, `movimentos.js`, `cena.js`, `pronto/corpo.bin`. Reaproveita o corpo, o aço e a imagem dos inimigos anteriores e o abeto dos arredores de Ferrugal.

**Refazer o corpo:** `ferramentas/vazio.py` com a palavra `cacador` grava `cacador/bruto/cacador.bin` (fora do git); depois `montar.html` solta o pano (`M.monta()`) e grava em `pronto/`. Leva uns 5 minutos.

## Falta

- Versão leve para o jogo.
- O segundo caçador, o cão e o corvo de aviso.
- Buraco coberto; o laço e o sino são só cenário, ainda não prendem nem avisam.
- Som.
- Na puxada cheia, a manga ainda faz um canto no cotovelo direito.
