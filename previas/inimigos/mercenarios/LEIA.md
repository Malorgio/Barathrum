# Mercenários: prévia

Sexto inimigo da ordem em `docs/INIMIGOS-COMBATE.md` (seção 5). Página isolada: nada daqui está no jogo. Espera a aprovação de Felipe.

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
- 1,14 milhão de triângulos nos três. No jogo, precisam de versão leve.
- Todos os movimentos conferidos: nenhum número inválido, pés não afundam, ponta das armas até 24 m/s, pé apoiado escorrega no máximo 2,5 cm entre quadros.

## Falta

Sons próprios (só gravados e licenciados), os outros cinco tipos da ficha, versão leve e luta no jogo.

## Refazer os corpos

`ferramentas/vazio.py … mercenarios` gera o cru em `bruto/` (fora do git); `montar.html` simula os panos e grava `pronto/corpo-N.bin`.
