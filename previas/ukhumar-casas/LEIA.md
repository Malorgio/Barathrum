# Ukhumar: as casas de quem mora

26/12/2026. **No jogo, com o sim de Felipe.** `?ukhumar=velha` mostra a rua de antes, só para comparar.

## Por que

Desde que a cidade virou a do zigurate, nenhuma casa de Ukhumar abria. A rua de entrada era de blocos maciços com porta pintada, e às 21h os oito moradores sumiam na rua.

## O que entra

Seis blocos da rua viram casa de pátio: sala, pátio aberto ao céu e quarto. A porta abre de dia e tranca à noite. De noite, quem mora está em casa e conversa.

| Casa | Quem | O que conta |
|---|---|---|
| Oficina | Ixa e Kenu | três lajes de rosto começadas, lascas no chão, balde coberto para não refletir |
| Guardião | Tumaq | tijolos verdes rachados do portão, em pilhas de dez, e a conta riscada na parede |
| Pigmento | Nayra e Yaru | bancada de cores, pilão virado, panos tingidos no pátio, rosto riscado no chão, cama de menino |
| Presentes | Achu | prateleiras de presentes e a mesa com o presente em que ninguém tocou |
| Retratada | Wila | bacia de água coberta, corda da porta à cama, conchas que avisam quem entra, sem espelho |
| Fala com as lajes | Sumi | rostos pequenos na parede, um banco e uma tigela para cada |

Nada disso é explicado em texto. Todas têm forno de barro, jarra de água tampada, escada para o terraço e lamparina.

## Conferido em 26/12, em cópia do jogo

- Um robô andou da rua até a cama nas seis casas, sem prender.
- Às 22h36, os oito moradores estavam cada um em sua casa.
- Mesma vista da rua, uma medida de cada: 16,6 ms por quadro sem as casas, 16,8 com elas (595 mil triângulos contra 524 mil).
- À noite, ninguém entra pela porta em nenhuma das seis; por dentro, "Destrancar e sair" leva à rua (provado em três).
- Save feito dentro de uma casa volta ao mesmo lugar.
- Os 46 objetos que o save guarda pela ordem ficam no mesmo lugar com e sem as casas: save de antes continua valendo.
- Depois de juntar a `main`, de novo a mesma vista da rua: 16,8 ms por quadro com e sem as casas.
- **Falta:** controle e som.

![Folha](folha.jpg)

## Arquivos

- `88p` é gerado por `ferramentas/ukhumar.py`; o que as casas pedem dele está no gerador.

- `src/v8/16i2-ukhumar-casas.js`: planta, chão livre e luz.
- `src/v8/88p4-ukhumar-casas.js`: obra e móveis.
- Mudanças pequenas em `16i`, `88p`, `88q` e `88s`, sem efeito quando a chave está desligada. A interação das portas entra no fim da lista, porque o save conta os objetos pela ordem.
