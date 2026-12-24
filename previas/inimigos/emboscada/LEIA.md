# Prévia dos inimigos: 5, Assassinos de Emboscada

**Só prévia, de 24/12/2026. Espera a aprovação de Felipe; nada entrou no jogo.** É o primeiro inimigo que luta em bando com papéis diferentes. Desenho próprio.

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

## Arquivos

`corpo.js` (tralha, armas, pose), `superficies.js`, `movimentos.js`, `cena.js`, `pronto/corpo-N.bin`.

**Refazer os corpos:** `ferramentas/vazio.py` com a palavra `emboscada` grava `emboscada/bruto/emboscada.bin` (fora do git); depois `montar.html` solta o pano (`M.monta(0)`, `1` e `2`) e grava em `pronto/`.

## Falta

- Som próprio.
- Versão leve e lugar no jogo.
- O jogador da prévia é só régua: não reage à rede, à cinza nem aos golpes.
