# O que Anda na Névoa: estudo e prévia

Sétimo da ordem em `docs/INIMIGOS-COMBATE.md` (seção 7) e primeira criatura. Prévia de 25/12, à espera da aprovação de Felipe. Não está no jogo.

Abrir: servidor de `previas/inimigos/servidor.py` e `http://localhost:8961/previas/inimigos/nevoa/index.html`.

## Estudo

**A ideia:** ele não tem rosto porque escuta com o corpo. No lugar da cara há uma pele esticada, um tambor. Ele anda sobre quatro mãos de gente, com os dedos no chão, e sente por elas quem pisa perto. Tudo o que a ficha pede sai daí:

| Ficha | Por quê |
|---|---|
| fica imóvel 40 s | está escutando o chão; quem fica parado some para ele |
| pisa | não vê: pisa onde ouviu |
| o sino o faz parar | a onda entra pelo tambor e trava as pernas |
| tornozelo é o ponto fraco | é a junta que está à altura da espada, com o tendão solto da perna |
| dor de ouvido por um dia | o mesmo som que ele usa machuca quem chega perto |
| deixa tendão longo | o tendão da canela, visível em cada perna |

**Evitado:** tentáculo, olho, boca com dentes, brilho mágico. O medo vem de anatomia humana em lugar e tamanho errados. Desenho do projeto, sem referência de vídeo.

**Regra de luta proposta:** correr e bater no chão chamam o pisão; andar devagar ou parar confunde; tocar o sino dá alguns segundos para cortar o tornozelo.

## Movimentos

Imóvel na névoa, passo pesado, baixa e escuta, pisão (aviso de 1,24 s, desce em 0,24 s), pisa e espera, sino, fogo, tornozelo cortado, anda mancando e morte. Na prévia a espera entre dois pisões é curta; os 40 s ficam para o jogo.

## Medido em 25/12

- Corpo: 445 mil triângulos, 3,8 MB em `pronto/corpo.bin`. No jogo entra uma versão leve.
- Conferência de todos os movimentos: nenhum número inválido, mão plantada escorrega no máximo 2,1 cm entre quadros, nenhuma junta abaixo do chão. Com a mão no alto do pisão, a perna fica 12 cm aquém do ponto pedido, esticada.
- **FPS ainda sem medida válida.** Deu 3 a 4, mas com o Mac sobrecarregado (carga de 34 a 58) por outros programas; na mesma hora a prévia dos Mercenários nem terminou de carregar em 26 s. Medir de novo com o Mac livre.

## Refazer

`montar.html` esculpe (cerca de 45 s) e grava `pronto/corpo.bin`. À mão: `corpo.js`, `superficies.js`, `movimentos.js`, `cena.js`.

## Falta

Sons gravados (passo, tambor, sino), versão leve, lugar em Aldermere e a luta no jogo.
