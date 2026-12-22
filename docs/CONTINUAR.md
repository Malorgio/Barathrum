# Continuar daqui

Escrito em 22/12/2026 para quem assumir o projeto em outra conta do Claude. Leia este arquivo primeiro; a lista completa de pendências está em [PENDENCIAS.md](PENDENCIAS.md).

## Como começar

1. Clone o repositório. Tudo está na `main`: o trabalho de cada cidade foi juntado em 22/12.
2. `python3 build.py` monta `index.html` e `mac/app/index.html` a partir de `game-source.html`, `src/v8/*.js` (em ordem alfabética) e `assets/`. Nunca edite os dois `index.html` à mão; em conflito de merge, refaça com o `build.py`.
3. Para ver e fotografar o jogo sem tocar no app instalado: `ferramentas/foto/LEIA.md`.
4. As prévias das cidades são páginas em `previas/`, fora do jogo. Abra por um servidor local (`python3 -m http.server`), não por duplo clique.

## Regras de Felipe

- Responder em português. Felipe dirige e aprova; **nada entra no jogo sem prévia aprovada**, fase por fase.
- Enviar ao GitHub e juntar na `main` só com a ordem dele.
- Nunca mexer em `/Applications/Barathrum.app` nem nos saves. Testar em cópia, com perfil separado.
- Alvo: MacBook Air M1 a 30 FPS. Não dizer "otimizado" sem medir.
- Texturas em foto CC0 ou pintura de qualidade, com licença registrada. Modelos do Sketchfab só CC BY ou CC0, com crédito em `CREDITOS.md` e `REFERENCIAS-EDIFICIOS.md`.
- Som só gravado e licenciado, nunca gerado por código. Pedir antes de baixar.
- Interface: centro livre, sem caixa, sem painel preto, foco em faixa de luz, uma família de letra. Tela aprovada não se troca sem ordem.
- Não copiar jogo existente: Demon's Souls é referência de tratamento, não de conteúdo.
- Nomes oficiais em [NOMES.md](NOMES.md).
- Ordem de trabalho: primeiro a ilha e todas as cidades modeladas, com texturas certas e ambiente; depois gente e rotinas; FPS por último.

Os prompts-mestres de cada cidade, das telas e do som estão com Felipe, não no repositório. Peça antes de mudar o rumo de uma frente.

## Espera decisão de Felipe

| Frente | O que decidir | Onde ver |
|---|---|---|
| Mapa da ilha | qual dos dois planos de cidades vale | `previas/ilha-mapa/` |
| Aldermere | planta e visual, para abrir a fase 2 | `VILA-NEVOEIRO.md`, `previas/vila-nevoeiro/` |
| Ferrugal | planta e volumes; anões próprios; galeria do Turno Perdido dentro da mina | `FERRUGAL-MONTES.md`, `previas/ferrugal/` |
| Ukhumar | a praça completa, para entrar no mundo | `UKHUMAR-BABILONIA.md`, `previas/ukhumar-praca/` |
| Derradeira | porta aberta ou portão; o padre | `DERRADEIRA-FORTIFICADA.md`, `previas/derradeira/` |
| Salmoura | planta e clima; farol baixo ou alto; uma capela ou duas | `SALMOURA-LACUSTRE.md`, `previas/salmoura/` |
| Hrafnvik | planta e concept; o lugar, entre três opções | `HRAFNVIK.md`, `previas/hrafnvik/` |
| Telas | logo metálico em Cinzel, ou Uncial Antiqua sem degradê, ou ornamental; tocha no espaço de item | `AUDITORIA-TELAS.md` |
| Som | o mapa sonoro e o download de 14 gravações | `MAPA-SONORO.md` |

## TODO, na ordem

1. **Telas, fase 2** (fichas aprovadas em 22/12): prévia de carregamento, título e passagem entre lugares. Direção já escolhida: uma cena só, St. Cuthbert ao anoitecer com luz perto, menu pequeno à esquerda, foco em faixa que some; a chama acende conforme carrega; foto do destino na passagem. Dois defeitos a mais no título atual: a névoa mostra emendas retas, e o contorno do logo revela os pedaços das letras.
2. **Telas, fase 3:** HUD na ordem nova, fila única de mensagens, e tirar da tela a conta de dados da luta ("1+6=7 vs CA 12").
3. **Mapa da ilha:** aplicar o plano escolhido (rios com leito, rampas das estradas, curva no trecho do brejo).
4. **Cidades:** seguir a fase aberta de cada uma e só depois encostar no terreno novo. Lugares combinados com a ilha: Aurelia perto de (4500, −2700), Derradeira perto de (−6950, 420). Usar `V8.nordeste.F`, `V8.oeste.F` e equivalentes, nunca coordenada fixa.
5. **Aurelia** (fase 4 aprovada em 22/12): reduzir o peso (374 MB de texturas, até 1,6 milhão de triângulos por vista) e levar para o jogo na Planície da Cinza, quando o chão da ilha estiver pronto. Reescrever as falas que citam o chafariz seco. Trocar o nome da pasta `previas/sete-selos-roma` quando ninguém mais estiver trabalhando nela.
6. **Mapa da província:** Ukhumar ainda é desenhada com rostos; a costa da ilha não aparece.
7. **Som, fase 2:** travessia de prova mata, planície, Aldermere, lago e Salmoura, em vídeo com áudio.
8. **Gente e rotinas** nas terras e cidades novas.
9. **Desempenho:** medir FPS e tempo de carregar no M1, com a máquina livre. O arquivo do jogo passou de 21 para 30 MB.
10. **Chão preto ao chegar de viagem rápida:** visto em Ferrugal em 22/12, com o Mac muito carregado. O terreno grosso cobre a praça até a fila de células finas acabar (`anda()` e `fecha()` em `84b-estrada-ferrugal.js`; as outras estradas usam o mesmo código). Leitura do código, ainda sem prova por medição. Conserto sugerido: abrir a janela `V8.janela` assim que a célula do jogador ficar pronta e aumentá-la conforme as vizinhas terminam. Conferir com a máquina livre.
11. **Título de lugar:** depois de dois teleportes seguidos, o nome novo aparece por cima do antigo.
12. **App instalado:** está na versão de 21/12. Reconstruir só com a ordem de Felipe; o `icon.png` antigo de dentro dele tem de sair.

## Branches antigas

Não precisam ser juntadas: `botanica/*`, `economia/caravana`, `salmoura/criancas`, `chefe-capela` e `casas-por-dentro` já chegaram à `main` por outros commits. `v8/corpo-luz-territorio` tem dois commits a mais (comandos no estilo Skyrim e souls) que não foram conferidos um a um.

## O que não foi conferido

- FPS e tempo de carregar com a ilha nova.
- Nuvens com corpo (vieram do PR 29) dentro da ilha nova.
- A luta inteira, a abertura do afogamento e as missões depois da troca de nomes.
