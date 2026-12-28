# Nomes oficiais

Ordem de Felipe, 22/12/2026. Barathrum é a **província**, nunca a vila. São sete cidades e a Vila do Nevoeiro.

| Nome | Alcunha | Era |
|---|---|---|
| Aldermere | a das Torres | A Vila do Nevoeiro, A Vila, Vila da Neblina, A Vila dos Sinos, Barathrum |
| Aurelia | a Imperial | Sete Selos, a do comércio |
| Ferrugal | a da Forja | — |
| Ukhumar | a do Zigurate | a dos rostos |
| Derradeira | a da Fronteira | — |
| Salmoura | a do Sal | a do lago |
| Hrafnvik | a dos Corvos | cidade nova |
| Vila do Nevoeiro | a do Cruzamento | lugar novo, no cruzamento (x −4000, z 320); no jogo desde 23/12 |

**Trocados por Felipe em 28/12/2026:**

| Nome | Era | No código |
|---|---|---|
| Leonathar | Teropolitata | `teropolitata` |
| Anathelion | Morviel | `morviel` |
| Morkberath | Elysum | `elysum` |

A chave em minúscula fica no código, porque o jogo salvo guarda por ela os lugares conhecidos.

**Decidido por Felipe em 23/12/2026:** "Vila do Nevoeiro" deixa de ser alcunha de Aldermere e passa a ser um lugar próprio, a vila do cruzamento, com o mosteiro dos escribas de Cuthbert. Aldermere não sai do lugar e passa a ser "a das Torres". Ver [VILA-MOSTEIRO.md](VILA-MOSTEIRO.md).

**Lagoa da Revelação:** mantém o nome e muda de lugar, por ordem de Felipe em 23/12/2026: Vale Afogado, x −3690, z 660, começo do jogo. Ver [COMECO-NO-VALE.md](COMECO-NO-VALE.md).

**Capela da Espera:** a ruína no promontório da Lagoa da Revelação, batizada em 27/12/2026. Ver [ficha](../previas/capela-da-espera/LEIA.md).

**Fundo do Seixo, Claustro Afogado e Nau do Seixo:** os lugares debaixo d'água da baía de Seixo, no sul, batizados em 27/12/2026. Dentro deles: Campo de Fita, Rochedo Vivo, Gruta da Luz e O Escuro. Ver [ficha](SUBMERSO.md).
**Bioma frio, 27/12/2026:** Serra da Geada Velha (a serra ao norte de Aldermere), Dentes Brancos (o braço do noroeste, nome que já existia) e Altos de Hrafnvik. Os lugares de cada terra estão na [ficha](SERRA-DA-GEADA-VELHA.md).

**Falta trocar no jogo** a alcunha antiga de Aldermere, em `game-source.html` (linha 1577) e `src/v8/89k-titulo.js` (linha 133). Fazer junto com a entrada da vila nova.

- **Basílica de Aurelia:** era a Casa dos Selos. Os sete selos das guildas continuam dentro dela: selo é elemento da cidade, não o nome dela.
- **Círculo Ancestral:** era Stonerange. **Igreja de St. Cuthbert:** era Catedral Sitiada.
- "A vila", em minúscula e na fala do povo, continua: é nome popular.
- "Sete selos", em minúscula, continua onde fala dos selos de bronze ou dos contratos.

## No código

`seteSelos` virou `aurelia`, `V8.selos` virou `V8.aurelia` e `stonerange` virou `circulo`. Os arquivos `*-selos*.js` viraram `*-aurelia*.js`.
Saves antigos são convertidos ao abrir e ao importar (`nomesNovos`, em `game-source.html`).

## Ainda com o nome antigo, de propósito

- `docs/voz/falas.jsonl` e os códigos de fala `…seteselos…` do `ROTEIRO.md`: são chaves da gravação de voz.
- `docs/estudos/mapa.html`: estudo do mapa, fora do jogo.
- `docs/CATEDRAL-E-LOW-POLY.md`: conta a história da troca de nome da igreja.
- Branches e prévias das outras sessões, até cada uma juntar esta mudança.

## Onde estavam os nomes antigos

Contado no commit f7eb23f, antes da troca.

| Arquivo | O que havia |
|---|---|
| `README.md` | Catedral Sitiada ×2, Stonerange ×5 |
| `docs/CATEDRAL-E-LOW-POLY.md` | Catedral Sitiada ×4 |
| `docs/CIDADES.md` | Sete Selos ×14, Casa dos Selos ×9 |
| `docs/CONFERENCIA-ELENCO-CIDADES.md` | Sete Selos ×3 |
| `docs/FOGO-SOM-BIOMAS-SPAWN.md` | Sete Selos ×4 |
| `docs/HORIZONTE.md` | Sete Selos ×1 |
| `docs/MAPA-COLOSSAL.md` | Sete Selos ×8 |
| `docs/PENDENCIAS.md` | Sete Selos ×7, Casa dos Selos ×2, Vila da Neblina ×2 |
| `docs/REFERENCIAS-EDIFICIOS.md` | Sete Selos ×2, Stonerange ×2 |
| `docs/RELATORIO-V8.md` | Sete Selos ×1, Vila da Neblina ×1 |
| `docs/ROTEIRO-INVENTARIO.md` | Sete Selos ×3, Vila da Neblina ×3, Catedral Sitiada ×7, A Vila / A Vila dos Sinos ×1 |
| `docs/ROTEIRO.md` | Sete Selos ×33, Catedral Sitiada ×1 |
| `game-source.html` | Catedral Sitiada ×8, Stonerange ×17, A Vila / A Vila dos Sinos ×3 |
| `src/v8/16d-nordeste.js` | Sete Selos ×6 |
| `src/v8/16e-selos.js` | Sete Selos ×1, Casa dos Selos ×3 |
| `src/v8/16j-ilha.js` | Sete Selos ×2 |
| `src/v8/35-elenco.js` | Sete Selos ×1, Stonerange ×1 |
| `src/v8/82-tela.js` | Stonerange ×1 |
| `src/v8/84c-estrada-selos.js` | Sete Selos ×4, seteSelos (código) ×2 |
| `src/v8/85b-salmoura-gente.js` | Vila da Neblina ×2 |
| `src/v8/88j-selos.js` | Sete Selos ×2, Casa dos Selos ×1, seteSelos (código) ×3 |
| `src/v8/88k-selos-gente.js` | Sete Selos ×4, Casa dos Selos ×2 |
| `src/v8/88l-selos-porao.js` | Sete Selos ×3, Casa dos Selos ×1, seteSelos (código) ×2 |
| `src/v8/88o-derradeira-cripta.js` | Sete Selos ×1 |
| `src/v8/88s-cidades-dentro.js` | Sete Selos ×1 |
| `src/v8/89-vila.js` | Sete Selos ×1 |
| `src/v8/89d-st-cuthbert.js` | Catedral Sitiada ×2 |
| `src/v8/89h-sistemas.js` | Sete Selos ×4, Vila da Neblina ×1, seteSelos (código) ×5 |
| `src/v8/89n-mapa.js` | Sete Selos ×1 |
| `src/v8/89sy-circulo.js` | Stonerange ×1 |
| `src/v8/89n-mapa.js` | a vila com o nome Barathrum e as alcunhas antigas das cidades |
