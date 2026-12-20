# Comportamento: diagnóstico e proposta

20/12/2026. Medido rodando o jogo. As tabelas seguintes são de **antes**; o que entrou no jogo está em "Resultado", no fim. Fotos: `previas/24` (antes) e `previas/25` (depois).

## Feras e fogo

Teste: 4 lobos, noite, jogador parado ao lado do próprio acampamento aceso, 60 segundos, duas vezes em lugares diferentes.

| | Lugar 1 | Lugar 2 |
|---|---:|---:|
| Tempo com lobo a menos de 6 m do fogo | 91% | 89% |
| Menor distância da chama | 0,3 m | 0,2 m |
| Golpes recebidos | 6 | 12 |

Correção: os golpes podem incluir um condenado e O Conta-Olhos, que apareceram em testes parecidos. Não servem para medir só os lobos.

Causa: a alcateia só reconhece a fogueira da praça e a tocha na mão. Acampamento, fogueiras do mapa e lampiões não existem para ela. O urso às vezes cede à tocha na mão; o javali não tem regra nenhuma para o fogo.

## Moradores

Teste: 43 moradores, jogador parado perto da praça, 45 segundos depois de cada mudança de hora.

| Hora | Na rua | Parados | A menos de 10 m, encarando | Longe do destino e sem andar |
|---|---:|---:|---:|---:|
| 8 h | 43 | 40 | 4 de 5 | 11 |
| 10h30 | 43 | 25 | 2 de 3 | 6 |
| 12h20 | 43 | 38 | 3 de 4 | 17 |
| 15 h | 43 | 43 | 4 de 5 | 15 |
| 18 h | 41 | 36 | 12 de 13 | 18 |
| 20 h | 30 | 26 | 9 de 10 | 12 |
| 2 h | 25 | 24 | 9 de 10 | 10 |

A hora foi pulada, não vivida; num dia corrido há mais tempo para chegar. Mesmo assim, as causas estão no código:

- **Encarar é o estado padrão.** Quem está a menos de 10 m e parado vira para o jogador, sempre.
- **Presos.** Andam em linha reta até o destino, sem caminho. Batem em casa, banca ou poço e param. A lavradora não saiu do lugar em nenhuma das sete medições.
- **Cercas não têm colisão:** gente e jogador atravessam.
- **O resgate de hoje é teletransporte**, direto para o destino, quando o jogador está longe.

## Noite

- Às 2 h, 25 dos 44 seguem na rua, entre eles as 4 crianças e 10 pessoas presas no caminho de casa. Com causa: os 2 guardas e os errantes.
- Quem chega em casa some na porta. Só a casa da viúva tem tranca, batida e alguém dentro.
- Ladrões e gente sem casa ficam parados no posto; não rondam.

## Cercadinhos

| Cercado | Onde | Função | Decisão |
|---|---|---|---|
| Quintal de 13 casas, cerca a 2,2 m da parede | vila e arredores | horta de 2 canteiros, portão fixo | **remover em 7**; alargar em 3 com dono: viúva, moleiro, Teresa |
| 3 casas abandonadas, dentro dessas 13 | arredores | nenhuma | cerca caída, sem fechar |
| Cerca do celeiro | -25, 20 | fardos | remover |
| Cerca da plantação oeste | -34, -4 a 24 | campo | manter e abrir portão |
| Cercas do campo leste e sul | 34, 26 e 8, 42 | campo | manter, com passagem |
| Cerca solta | 38 a 76, 14 | nenhuma | remover |
| Curral do Jeremias, 9 × 7 m | -34, 8 | ovelhas | manter, com portão que abre |

## Proposta

1. **Cercados:** tabela acima. Os que ficam ganham colisão.
2. **Caminho:** malha de pontos por rua, porta e portão. Preso, a pessoa recua, contorna, pede passagem ou desiste e volta depois. Teletransporte só fora de vista.
3. **Fogo como regra:** raio de respeito por tamanho da chama, lenha que resta, fome e número. A alcateia gira na borda da luz, testa, espera baixar. Entrar, só com fome de inverno ou fera encurralada. Coisa da névoa segue regra própria.
4. **Olhar com causa:** arma na mão, sangue, doença, roupa molhada, roubo, fama. Um olhar curto, um comentário, volta ao trabalho.
5. **Noite:** às 19 h o sino recolhe; às 21 h, portas trancadas. Na rua ficam 2 guardas, sineiro, um bêbado, e os ladrões rondando com alvo.
6. **Multidão:** quem conversa olha para quem conversa; fila na banca.

Custo: hoje todos pensam em todo quadro. Proposta: perto, 10 vezes por segundo; longe, 1 vez.

## Resultado (no jogo, aprovado em 20/12/2026)

| Medida | Antes | Depois |
|---|---:|---:|
| Tempo com lobo a menos de 6 m do acampamento aceso | 91% e 89% | 0%, em 5 testes |
| Menor distância da chama | 0,2 m | 6,8 m |
| Encarando o jogador às 18 h | 12 de 13 | 0 ou 1 de 10 |
| Na rua às 2 h | 25 | 9 (2 guardas, gente de fora da vila, errantes) |
| Crianças na rua às 2 h | 4 | 0 |
| Presos no caminho, na mesma bateria | 433 | 13 |
| Saltos para o destino | 73 | 0 |

- Salvar às 22 h e recarregar devolve a mesma posição e 33 pessoas dentro de casa.
- Custo dos moradores: cerca de 0,2 ms por quadro.
- FPS desta rodada: 35 a 47 na vila, contra 51 a 56 medidos antes. O Mac estava na bateria, a 30%, com outros programas abertos. Sem nenhum morador à vista, a leitura foi a mesma. **Causa não provada**; repetir na tomada.
- Taverna e cabana mantêm a cerca de antes; não estavam na tabela aprovada.

**Não testado:** resposta de quem está dentro nas casas antigas, animação do portão do curral, arrombamento, ladrão em ação, tocha na água, chuva apagando o acampamento com lobos por perto, fera faminta no inverno.

| Fase | Estado |
|---|---:|
| Cercados, caminho, fogo, olhar e noite | 100% programado, testado com as faltas acima |
| Fila na banca | 0% |
| FPS repetido na tomada | 0% |
