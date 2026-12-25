# O que Anda na Névoa: estudo e prévia

Sétimo da ordem em `docs/INIMIGOS-COMBATE.md` (seção 7) e primeira criatura. Prévia aprovada por Felipe em 25/12. Ainda não está no jogo.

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

## No jogo

Só na branch, e **desligado no jogo normal**. Felipe aprovou a luta em 25/12; ligar e levar à `main` espera outro sim. Para ver: `index.html?nevoa&cena=-592,-745,3.6&auto&hora=11` (com `cena` nada é salvo). Para ligar de vez, tirar a condição de `src/v8/16t-baixada.js`.

- **Lugar:** baixada a 970 m de Aldermere e a 72 m da estrada de Ferrugal. Sino de aviso num esteio, carroça, marco e cerca caída. A névoa ali não sai.
- **Escuta:** correr, rolar e golpear dizem onde você está; devagar ou parado, você some. Ele pisa onde ouviu por último. Sem som, fica imóvel 40 s e recomeça a andar.
- **Pisão:** aviso de 1,24 s, desce em 0,24 s. Tira 38% da vida; bloqueado, 11% e muito fôlego; rolar ou sair do lugar escapa. Quem fica perto do baque perde fôlego. A mão que pousa ao andar também machuca.
- **Tornozelo:** só ele está ao alcance da espada. Cada perna aguenta 27% da vida; cortada, ele ajoelha e depois manca. Três cortadas, ou a vida toda, e ele cai.
- **Sino:** toque o do esteio e ele trava por 8 s, com dano 50% maior; tocar de novo em seguida prende menos da metade. **Fogo:** tocha a menos de 5 m o faz recuar, uma vez a cada 9 a 13 s.
- **Custo:** 16 s a menos de 7,5 m dão dor de ouvido até o dia seguinte: tudo soa abafado. **Deixa** o tendão longo. Um só; morto, não volta. Grava morto, revistado e a dor.
- **Peso:** 32 mil triângulos de perto, 6 mil de longe.
- **Fotos do jogo:** [vulto](../fotos/jogo-nevoa-vulto.jpg), [pisão](../fotos/jogo-nevoa-pisao.jpg), [baque](../fotos/jogo-nevoa-baque.jpg), [sino](../fotos/jogo-nevoa-sino.jpg), [tornozelo](../fotos/jogo-nevoa-tornozelo.jpg), [esteio](../fotos/jogo-nevoa-esteio.jpg), [morto](../fotos/jogo-nevoa-morto.jpg), [noite](../fotos/jogo-nevoa-noite.jpg).
- **FPS no jogo sem medida válida.** Em 25/12, com o Mac sobrecarregado (carga de 22 a 33), 1280 por 720: média de 16 de dia e 15 à noite com ele, 18 e 16 sem ele. A diferença é pequena, mas os 30 ainda não foram provados ali. Medir com o Mac livre.
- **Testado** em roteiro automático: andar, escuta, espera de 40 s, pisão (acerto, bloqueio, rolamento, saída), sino, fogo, cortes, morte, tendão, dor de ouvido e gravação.
- **Refazer:** `assar.html` e `assar.html?so=varzea` gravam em `ferramentas/assados/nevoa-jogo/`; `python3 ferramentas/nevoa.py` gera `src/v8/88yh-nevoa-corpo.js` e `assets/nevoa/`; `python3 build.py`. À mão: `varzea.js`, `16t-baixada.js`, `88yi-baixada.js` e `88yj-nevoa-luta.js`.

## Refazer o corpo

`montar.html` esculpe (cerca de 45 s) e grava `pronto/corpo.bin`. À mão: `corpo.js`, `superficies.js`, `movimentos.js`, `cena.js`.

## Falta

Sons próprios gravados (passo, tambor): hoje usa os que o jogo já tem, mais graves. As outras criaturas da ficha.
