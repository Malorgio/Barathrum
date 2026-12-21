# Conferência: moradores das cidades contra as fichas do roteiro (21/12/2026)

As quatro cidades foram construídas depois do roteiro (`docs/ROTEIRO.md`, seções "cidade ainda não construída") e ganharam elenco próprio, com casa, agenda, relações e falas no código (`88h`, `88k`, `88n`, `88q`). Nenhum nome bate. Algumas fichas têm no código um morador com o mesmo papel; outras não têm ninguém.

**Legenda:** **casa** = mesmo papel, basta dar ao morador o nome e a ficha do roteiro (ou o contrário). **parcial** = papel parecido, com diferença de gênero, idade ou número de pessoas. **falta** = ninguém no código faz esse papel.

| Cidade | Ficha do roteiro | Morador no código | Veredito |
|---|---|---|---|
| Ferrugal | Hilda Escora, a da Cantina (`ferrugal.hilda`) | Dulce Panela-Funda, a Cantineira | casa |
| Ferrugal | Gorm Turno-Longo, chefe do turno, anão de 190 anos (`ferrugal.gorm`) | Agostinho Quatro-Riscos, o Mestre do Turno, humano de 61 anos | casa no papel; no código Ferrugal não tem nenhum anão, e o Gorm é anão de 190 anos |
| Sete Selos | Tibúrcio Lacre, o Escrivão (`seteselos.tiburcio`) | — | falta |
| Sete Selos | Os Vimeiro, família que dorme sob a arcada (`seteselos.vimeiro`) | Tobias Sem-Selo, "o homem que dorme do lado de fora" | parcial: no código é um homem só |
| Sete Selos | Joaquim Fiança, o Credor do Sino, velho de luvas (`seteselos.fianca`) | Eufêmia Balança, "a senhora de luvas que nunca tira" | parcial: gênero diferente |
| Ukhumar | Oru, o que Esculpe os Mortos, 74 anos (`ukhumar.oru`) | Ixa Mão-de-Pó, a Escultora | parcial: gênero diferente |
| Ukhumar | Ilen, a Aprendiz, 19 anos (`ukhumar.ilen`) | Kenu Talha-Torto, o Aprendiz | parcial: gênero diferente |
| Ukhumar | Ama do Pigmento (`ukhumar.ama`) | Nayra Ocre, a do Pigmento | casa |
| Derradeira | Madre Custódia, governa porque está de pé na missa (`derradeira.custodia`) | Inês de Pé, "a velha que nunca senta" | casa, mas o nome Custódia está com a Porteira no código |
| Derradeira | O Porteiro, sem sombra (`derradeira.porteiro`) | Custódia Porta-Aberta, a Porteira | parcial: gênero diferente e o nome trocado |
| Derradeira | O Homem da Roda (`derradeira.roda`) | — | falta |
| Derradeira | O Homem da Lenha (`derradeira.lenha`) | — | falta |
| Derradeira | Capitão Heitor (`derradeira.heitor`) | — | falta. O "sineiro que voltou duas vezes" do roteiro existe no código como Joaquim Duas-Cruzes |

**Resumo:** 4 casam, 5 são parciais e 4 faltam. O código tem ainda 25 moradores sem ficha no roteiro.

## Recomendação

O roteiro manda nas falas e nas quests (e nas 13 falas de áudio dessas cidades em `docs/voz/falas.jsonl`); o código manda na casa, na agenda e nas relações. Proposta:

1. **Casa:** o morador do código assume o nome e a ficha do roteiro (Dulce vira Hilda Escora, Agostinho vira Gorm, Nayra vira Ama, Inês de Pé vira Madre Custódia), mantendo a casa e a agenda. A Porteira de Derradeira perde o nome Custódia e vira O Porteiro.
2. **Parcial:** o roteiro se ajusta ao código onde a quest não depende do gênero ou do número de pessoas (Oru, Ilen e Joaquim Fiança). Os Vimeiro entram como família nova ao lado do Tobias Sem-Selo.
3. **Falta:** Tibúrcio, Homem da Roda, Homem da Lenha e Capitão Heitor entram como moradores novos junto com as quests que os pedem (pendência "Mecânicas novas dos eventos globais e das side quests").

A troca de nomes ficou para decisão de quem cuida do roteiro: muda falas e a geração de áudio.
