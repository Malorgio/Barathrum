# Continuar daqui

Escrito em 22/12/2026 para quem assumir o projeto em outra conta do Claude. Leia este arquivo primeiro. **Todas as fases que faltam, frente por frente, estão em [FASES.md](FASES.md).** O detalhe miúdo está em [PENDENCIAS.md](PENDENCIAS.md).

**Primeira mensagem para o Claude da outra conta** (copie e cole):

> Clone https://github.com/Malorgio/Barathrum, leia `docs/CONTINUAR.md` e depois `docs/FASES.md`. Siga as regras de Felipe que estão lá. Me diga em que ponto está cada frente e o que espera a minha aprovação, e continue pelas telas, fase 2.

## Como começar

1. Clone o repositório. Tudo está na `main`: o trabalho de cada cidade foi juntado em 22/12.
2. `python3 build.py` monta `index.html` e `mac/app/index.html` a partir de `game-source.html`, `src/v8/*.js` (em ordem alfabética) e `assets/`. Nunca edite os dois `index.html` à mão; em conflito de merge, refaça com o `build.py`.
3. Para ver e fotografar o jogo sem tocar no app instalado: `ferramentas/foto/LEIA.md`.
4. As prévias das cidades são páginas em `previas/`, fora do jogo. Abra por um servidor local (`python3 -m http.server`), não por duplo clique.

## Regras de Felipe

- Responder em português. Felipe dirige e aprova; **nada entra no jogo sem prévia aprovada**, fase por fase.
- Enviar ao GitHub e juntar na `main` só com a ordem dele, com uma exceção que ele deixou como padrão em 22/12: **quando faltarem 5% da sessão de 5 horas**, cada sessão envia ao GitHub o que tem pronto e atualiza este arquivo e o `FASES.md` para a outra conta. Vale para código, prévias e documentos; não autoriza pôr prévia não aprovada dentro do jogo. No Claude do Mac, o uso se lê com `get_usage`; não há aviso automático, então confira entre uma etapa e outra.
- Nunca mexer em `/Applications/Barathrum.app` nem nos saves. Testar em cópia, com perfil separado.
- Alvo: MacBook Air M1 a 30 FPS. Não dizer "otimizado" sem medir.
- Texturas em foto CC0 ou pintura de qualidade, com licença registrada. Modelos do Sketchfab só CC BY ou CC0, com crédito em `CREDITOS.md` e `REFERENCIAS-EDIFICIOS.md`. Felipe deu permissão permanente para buscar e baixar lá sem perguntar caso a caso, relatando arquivo e tamanho; quem entra na conta do Sketchfab é ele. Prefira o GLB com textura de 1024. Depois de uns 16 pedidos seguidos o site bloqueia por um tempo.
- Som só gravado e licenciado, nunca gerado por código. Pedir antes de baixar.
- Interface: centro livre, sem caixa, sem painel preto, foco em faixa de luz, uma família de letra. Tela aprovada não se troca sem ordem.
- Não copiar jogo existente: Demon's Souls é referência de tratamento, não de conteúdo.
- Nomes oficiais em [NOMES.md](NOMES.md).
- Ordem de trabalho: primeiro a ilha e todas as cidades modeladas, com texturas certas e ambiente; depois gente e rotinas; FPS por último.

Os prompts-mestres de cada cidade, das telas e do som estão com Felipe, não no repositório. Ele tem todos num arquivo só, `PEDIDOS-DE-FELIPE.md`: peça esse arquivo antes de mudar o rumo de uma frente, e nunca o ponha no repositório, que é público.

## Espera decisão de Felipe

| Frente | O que decidir | Onde ver |
|---|---|---|
| Ilha | o Rio do Maciço acaba numa gruta, e não no lago de Salmoura como no mapa: chegar lá cortaria 160 m de serra aprovada (costa e relevo aprovados em 22/12) | `previas/ilha-fase2/` |
| Aldermere | o trecho da Rua do Sal, fase 2 (a planta está aprovada) | `VILA-NEVOEIRO.md`, `previas/vila-nevoeiro/rua/` |
| Ferrugal | o trecho da fase 2; anões próprios; galeria do Turno Perdido dentro da mina | `FERRUGAL-MONTES.md`, `previas/ferrugal/` |
| Ukhumar | a praça completa, para entrar no mundo | `UKHUMAR-BABILONIA.md`, `previas/ukhumar-praca/` |
| Derradeira | começar a fase 3 (a fase 2, poço e estalagem, está em prévia); portão com postigo destrancado; padre que chegou depois | `DERRADEIRA-FORTIFICADA.md` (seção "Estado para continuar"), `DERRADEIRA-FASE2.md`, `previas/derradeira/` |
| Salmoura | planta e clima; farol baixo ou alto; uma capela ou duas | `SALMOURA-LACUSTRE.md`, `previas/salmoura/` |
| Hrafnvik | planta; o lugar, entre três; como o barco chega a Salmoura; rampa de carroça | `HRAFNVIK.md`, `previas/hrafnvik/` |
| Telas | logo metálico em Cinzel (vale até ele mudar), Uncial Antiqua sem degradê ou ornamental; tocha no espaço de item | `AUDITORIA-TELAS.md` |
| Som | o mapa sonoro e o download de 14 gravações | `MAPA-SONORO.md` |

## TODO, na ordem

1. **Telas, fase 2: código escrito, teste incompleto.** Está no ramo `telas/fase2-no-jogo` (commit `63ad931`), **fora da `main` de propósito**. Prévia aprovada por Felipe em 22/12. Junte a `main` nesse ramo, rode `python3 build.py`, teste e só então leve para a `main`.
   - **Onde está:** `src/telas/carga.html` (carregamento em pedaços), `src/v8/89k-titulo.js` (título, Comandos, Configurações, Quem fez e passagem), `assets/telas/` (fotos, textos, créditos), `build.py`.
   - **Já visto funcionando a 1920×1080:** carregamento vira título na mesma cena; menu, Comandos, Configurações e Quem fez pelo teclado, com Esc voltando. A passagem até Ferrugal levou 8 s e chegou com o chão pronto e o jogo solto.
   - **Tempo de abertura, conferido:** 15,4 a 19,1 s com a máquina livre (antes 17,6 s). Os 81 s de antes eram a máquina ocupada.
   - **Continuar e passagem curta, conferidos:** Continuar mostra o lugar e o dia e volta ao save; entrar e sair da cabana leva 1,9 s cada, com o jogo solto no fim.
   - **Novo jogo, conferido:** criação, Voltar com Esc, classe e entrada na abertura, sem erro. O Voltar da criação deixava a tela sem menu; consertado em `89ma-criacao.js`.
   - **Corrigido, mas sem foto depois do conserto:** filtro e desfoque da cena nos submenus, e o nome da qualidade "para o M1", que aparecia "undefined".
   - **Não testado:** Guardar e Trazer, controle, 2880×1800 e FPS.
   - **Fotos da passagem a refazer:** Salmoura (escura e com o jogador na foto); Ferrugal, mina, cripta e masmorra (ângulos fracos).
   - **Frase proibida** ("eles não nos prendem…"): saiu das telas nesse ramo, mas ainda está em duas falas de `game-source.html` (perto das linhas 6062 e 9341). Perguntar a Felipe se sai delas também.
2. **Telas, fase 3:** HUD na ordem nova, fila única de mensagens, e tirar da tela a conta de dados da luta ("1+6=7 vs CA 12").
3. **Ilha** (relevo aprovado; rios e cor dos biomas escritos em 22/12, sem conferir por foto). Continue assim:
   1. Monte a prévia numa pasta vazia: `python3 previas/ilha-fase2/remenda.py` e depois `python3 previas/ilha-fase2/monta.py <pasta>` (a pasta é apagada antes).
   2. Fotografe a garganta do Degelo (−2900, −1300), o vau (1240, 906), a gruta (1652, 1513) e os biomas: brejo (−2520, 2200), cinza (5650, −2700), areia (5940, 2900), gelo (720, −2600). Olhe se a borda reta entre o chão de perto e o de longe sumiu, a partir de (3700, −2430).
      **Já visto em 22/12:** a garganta e a ponte natural estão boas (`r-garganta.jpg`). A gruta tem defeito (`r-gruta.jpg`): placas marrons e verdes do relevo grosso de longe atravessam o leito. Causa provável, ainda sem prova: as malhas de longe (24 e 28 m por ponto: `84b` a `84e` e `84f`) não acompanham o leito; conserto sugerido: baixar os pontos delas perto de rio, com `V8.ilha.rio(x,z)`. No vau de Ukhumar a água não aparece na foto; conferir de perto. Os biomas ainda não foram vistos.
   3. Meça de novo os cortes das estradas de Ferrugal e Ukhumar (eram 74 e 58 m) e ande as quatro estradas com a colisão do jogo.
   4. Mostre as fotos a Felipe. Só com o sim dele leve ao jogo.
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
