# Céus: nuvens, nublado, noite estrelada e constelações

Pedido recebido em 20/12/2026, ainda não começado. Este arquivo resume o pedido e serve de roteiro; a lista marcável está em `PENDENCIAS.md`, seção Céus.

## O que se quer

O céu como sistema vivo: relógio, mapa, presságio e teto da prisão. Ele muda com a hora, o clima, a estação, o bioma e o estado do pacto. Inclui nuvem com volume e sombra, nublado e tempestade, entardecer, noite com Via Láctea e constelações próprias, e um céu estranho, no espírito de Shivering Isles, em noites de pacto. Tudo a 30 FPS sustentados no MacBook Air M1.

Critério final: o jogador sai da taverna, olha para cima e sabe a hora, a estação, o tempo que vem e a direção de casa, só pelo céu. Numa noite de pacto, a constelação errada olha de volta.

## Regras do pedido

- Transição contínua: a nuvem nasce, engorda, escurece, chove e abre; as estrelas aparecem uma a uma. Céu que troca de foto é defeito alto.
- Nuvem em camadas (baixa, média, alta e de tempestade), cada uma com velocidade, cor e sombra próprias. A sombra anda sobre vila, campo, lago e montanha.
- Constelações do Barathrum, desenhadas, nomeadas e contadas por moradores: o Sino Partido, o Dragão da Montanha, o Afogado, a Conta, o Lampião e o Rosto, para começar. Cada uma nasce, culmina e se põe na sua estação, e serve para se orientar, sem GPS.
- Lua com fase, halo e eclipse como evento do mundo, com reação de gente, sino e criatura. Estrela cadente rara e com significado.
- O arco solar do HUD usa o sol e a lua do mundo, sem número e sem mira.
- Trovão com atraso honesto depois do clarão. Som do céu gravado e licenciado, com crédito em `CREDITOS.md`.
- O céu pode ser a exceção de cor do jogo quando a cor significa algo (entardecer, aurora contida, noite de pacto). Carmesim só como assinatura.
- Prévia em tamanho real de tela de cada hora, clima, estação e bioma antes de implementar.
- Proibido: céu como foto de fundo, gradiente azul genérico, estrela sorteada sem constelação, nuvem de algodão repetida e sem sombra, Via Láctea como faixa branca pintada, lua sem fase, noite que é o dia com filtro escuro, saturação infantil ou cinza triste o jogo inteiro, som de vento e trovão procedural fingindo ser gravado.
- Referências: Demon's Souls vence os conflitos; Morrowind e Shivering Isles para o céu exótico e vivo; The Witcher 3 para lugar que trabalha sob esse céu. Nada copiado de nenhum deles.

## O que já existe (antes da auditoria)

- **Ciclo do dia** com sol, lua (malha e halo) e estrelas em pontos (`game-source.html`), além da luz e da névoa por hora (`src/v8/10-luz.js`, `src/v8/12-ar.js`).
- **Arco solar e bússola** no HUD (`src/v8/82-tela.js`), com o aviso de clima ("céu limpo estrelado, inverno").
- **Clima** com chuva, tempestade e névoa, que já muda luz e rotina.
- **Ainda não existem**: nuvem com volume ou sombra, Via Láctea, constelações, fase da lua visível, estrela cadente, eclipse, céu por bioma e céu de pacto.

A auditoria da fase 1 vai conferir e medir cada item acima.

## Fases

1. Auditoria do céu atual por hora, clima, estação e bioma.
2. Ciclo do dia e luz casados com o arco solar, o lampião e a névoa.
3. Nuvem com corpo: camada, volume, borda, sombra que anda e tempestade.
4. Nublado, chuva e trovão, com som real e atraso honesto.
5. Noite estrelada: Via Láctea, poeira estelar, lua com fase e estrela cadente.
6. Constelações do Barathrum, nomeadas, com história e navegação.
7. Céu estranho de pacto, contido e errado.
8. Céu por bioma e cidade, com assinatura própria.
9. Som do céu gravado, por clima, hora e lugar.
10. Auditorias, ciclo completo e desempenho no M1.

## Publicação

Segue a mesma regra decidida para as águas em 20/12/2026: cada etapa testada vai para o GitHub (branch `v8/corpo-luz-territorio`), e o app do Mac instalado é atualizado em seguida. Isso substitui a frase da fase 10 do pedido, que pedia para esperar a ordem a cada vez.
