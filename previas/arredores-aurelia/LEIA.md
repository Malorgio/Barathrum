# Prova da vinha de Aurelia: em construção

**Estado em 22/12/2026: ainda não abre.** Só existem o terreno e as plantas em código. A sintaxe foi conferida; nada foi desenhado, fotografado nem medido. Não há número de FPS.

| Arquivo | Estado |
|---|---|
| `lugar.js` | Escrito, não testado. Alturas, degraus, pátio, buraco da adega, tanque, estrada, trilhas e lotes. Fonte única: desenho e passo leem daqui |
| `campo.js` | Escrito, não testado. Chão, muro de pedra seca, videira em cova, oliveira, Oliveira da Primeira Dívida, árvore morta, capim, pedra; plantas em três distâncias |
| `tex/` | Fotos CC0, com crédito em `docs/CREDITOS.md` |
| `servidor.py` | Pronto: `python3 previas/arredores-aurelia/servidor.py PORTA PASTA_DAS_FOTOS` |
| `obra.js` | Falta. Casa Aûre com ala trancada, lagar com pisa e prensa de viga, adega escavada com barris, moinho de azeite, muro do pátio, marco do selo, forca com altar, mausoléu, estábulo, mercado de gente, guarita, tanque e canal, aqueduto pelo caminho `AQ`, cidade ao fundo só em volume |
| `gente.js` | Falta. Os dez moradores de `sete-selos-roma/concept/dados/gente.bin` têm um corpo só, braços caídos e rosto para +z. Plano: duas poses por pessoa e a placa mistura as duas (colher, pisar, empurrar a mó, andar) |
| `index.html` | Falta. Céu, sol, sombra que segue a câmera, passo, colisão, vistas, `foto`, `mede`, `custo` e `MEMORIA`, no molde de `sete-selos-roma/trecho/index.html` |

## Decisões

- Aurelia fica na Planície da Cinza. A vinha é plantada em cova de cinza vulcânica, com meia-lua de pedra contra o vento.
- O terreno sobe cerca de 4% dos dois lados da estrada; os degraus têm 18 m, com muro de arrimo.
- As construções usam as peças de `concept/kit.js` e a fusão de `trecho/leve.js`.
- Não há modelo de cavalo nem de boi no projeto: a carroça da colheita será puxada por gente, até haver animal com licença.

## Para abrir

O navegador embutido do Claude não tem WebGL. Use uma cópia do app com perfil separado, como em `ferramentas/foto/LEIA.md`, com a trava `mkdir /tmp/barathrum-teste`.
