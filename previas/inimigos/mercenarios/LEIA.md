# Mercenários: prévia

Sexto inimigo da ordem em `docs/INIMIGOS-COMBATE.md` (seção 5). Prévia aprovada por Felipe em 25/12.

Abrir: servidor de `previas/inimigos/servidor.py` e `http://localhost:8961/previas/inimigos/mercenarios/index.html`. A primeira carga leva de 12 a 17 s.

## Os três

| Corpo | Como se reconhece | Como luta | Como negocia |
|---|---|---|---|
| Brutamontes de machado | careca, barba cheia, pele de lobo, 10% maior | machado erguido e segurado, varrida de lado, empurrão com o cabo | aceita a prata; rende-se de joelhos |
| Duelista de cidade | chapéu com pena, meia capa, gibão acolchoado | estocada longa, apara com a adaga e responde, finta e corte na perna, passo para o lado | recusa dinheiro em público; saúda quando perde |
| Caçador de recompensa | tapa-olho, casacão de couro, algemas e cartazes no cinto | laço que prende e puxa, depois a maça | mostra o cartaz: quer você vivo; larga a maça e recua |

Comuns: parado, andar, corrida, guarda, atingido, postura quebrada, queda, rendição e morte. "Os três contra um" junta tudo em 9,9 s.

## Medido em 25/12, no M1, WebKit

- **17 FPS de dia e de noite, com o Mac ocupado.** Na mesma hora a prévia dos Assassinos, que tinha dado 42 com o Mac quase livre, também deu 17 e 18. Falta medir com o Mac livre.
- 1,14 milhão de triângulos nos três. No jogo entra a versão leve.
- Todos os movimentos conferidos: nenhum número inválido, pés não afundam, ponta das armas até 24 m/s, pé apoiado escorrega no máximo 2,5 cm entre quadros.

## No jogo (25/12)

Luta aprovada por Felipe em 25/12 e ligada no jogo normal, com o sim dele.

Estrada de Aurelia, a 1.800 m da vila, num pouso com mural de contratos e fogo. Para ver: `index.html?cena=990,-1045,0&auto&hora=11`; com `?cena=` nada é salvo.

- **Aviso:** o brutamontes manda parar a 9 m e toma a frente. Passar sem acertar a conta começa a luta.
- **Pagar:** 60 de prata abrem a passagem por um dia, e ele avisa do próximo perigo.
- **Perguntar:** ele conta quem paga, quanto recebe e por que não morre por isso.
- **Duelo:** o duelista recusa prata e aceita um duelo por dia, ao primeiro sangue. Vencer rende 25 de prata; perder não mata.
- **Cartaz:** o caçador compara o rosto. Com boa fama, desiste; com má fama, ataca. 600 de prata encerram o caso.
- **Luta:** no máximo dois atacam ao mesmo tempo, com 0,5 s entre eles. O laço prende por quase 2 s e puxa 1,1 m; golpear solta, rolar escapa. O caçador não mata: com o jogador quase caído, amarra, vê que não é ele e cobra até 30% da prata.
- **Limites:** o brutamontes para com 20% da vida, o caçador com 30% e o duelista com 72%. Largam a arma e se rendem. Matar quem se rendeu custa fama. Os que se rendem voltam em 3 a 6 dias.
- **Grava** mortos, revistados, rendidos, pagamento, duelo e cartaz.
- **Peso:** 28 a 35 mil triângulos cada um, de perto, e 4,7 a 5,4 mil de longe.
- **Testado** em roteiro automático: os sete golpes a várias distâncias (acerto, bloqueio e rolamento), laço, pagamento, conversa, duelo ganho e perdido, limites, morte, captura, saque, gravação e fuga. **FPS no jogo, em 1280 por 720, no M1: 39 de dia (38 a 39) e 38 à noite (38 a 39) com os três lutando; 45 e 48 sem eles.** Pior quadro com eles: 59 ms. Medido de novo em 25/12, já com a `main` do dia, logo depois de o Mac reiniciar e sobrecarregado: cerca de 10 FPS tanto na versão de antes da junção quanto na nova, alternadas. A junção não pesou; falta repetir com o Mac livre.
- **Fotos do jogo:** [pouso](../fotos/jogo-mercenarios-pouso.jpg), [brutamontes](../fotos/jogo-mercenarios-brutamontes.jpg), [duelista](../fotos/jogo-mercenarios-duelista.jpg), [caçador](../fotos/jogo-mercenarios-cacador.jpg), [golpe](../fotos/jogo-mercenarios-golpe.jpg), [estocada](../fotos/jogo-mercenarios-estocada.jpg), [laço](../fotos/jogo-mercenarios-laco.jpg), [preso](../fotos/jogo-mercenarios-preso.jpg), [rendição](../fotos/jogo-mercenarios-rendicao.jpg).
- **Refazer:** `assar.html?so=0`, `1`, `2` e `pouso` grava em `ferramentas/assados/mercenarios-jogo/`; `python3 ferramentas/mercenarios.py` gera `src/v8/88ye-mercenarios-corpo.js` e `assets/mercenarios/`; `python3 build.py`. À mão: `16s-pouso.js`, `88yf-pouso.js` e `88yg-mercenarios-luta.js`.

## Falta

Sons próprios (só gravados e licenciados), os outros cinco tipos da ficha, a rotina de taverna e escolta, trocar de lado quando o patrão morre e voltar com dois amigos.

## Refazer os corpos

`ferramentas/vazio.py … mercenarios` gera o cru em `bruto/` (fora do git); `montar.html` simula os panos e grava `pronto/corpo-N.bin`.
