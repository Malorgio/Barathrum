# Auditoria de UX/UI e game design, etapas 1 e 2

31/12/2026, branch `interface/auditoria-ux` (a partir da `main` fe49434, com o teto de 30 quadros). O Mac estava desconectado: as fotos são do jogo rodando na nuvem (Electron 33, swiftshader) em 1440×900 a 2x, o tamanho do MacBook Air M1 em tela cheia, e em 1440×847, a área útil de uma janela do app no mesmo Mac. Fotos de antes e depois em `previas/auditoria-ux/`. Design system em `docs/DESIGN-SYSTEM.md`.

O que só o Mac prova: tempo e sincronia da abertura (vídeo e logo vivo), som, quadros por segundo e arrastar com o mouse de verdade.

## Mapa das telas

Nota de 0 a 10, contra o piso de Dark Souls Remastered. "—" quer dizer que a tela não foi aberta nesta etapa.

| # | Tela | Antes | Depois | Situação |
|---|---|---:|---:|---|
| 1 | Abertura (Malorgio Games, logo em brasa, lago) | 8 | 8 | não mexida; o vídeo tem Malorgio Games de 0 a 5,5 s e o lago a partir de 12,5 s; a sincronia do logo vivo só se prova no Mac |
| 2 | Menu principal | 7,5 | 7,5 | foco legível e calmo; nomes do menu diferem do pedido (ver Decisões) |
| 3 | Criação de personagem | 7,5 | 8 | lista à esquerda, corpo no centro, teclas no pé; nome e classe passam à Alegreya |
| 4 | HUD de exploração | 3 | 8,5 | casas sem desenho, massa no canto, números cortados, × nas vazias: corrigido; 10 casas |
| 5 | HUD de combate | — | — | etapa 2 (o PR #33 mexe no aviso de golpe) |
| 6 | Inventário | 7 | 8,5 | ficha alinhada, montaria com borda, quantidades numa letra, Delete pergunta antes |
| 7 | Personagem | 7,5 | 7,5 | não mexida; letras de 11 px nas descrições dos atributos (ver Pendências) |
| 8 | Lojas e ferreiros | 4 | 8 | grade e ficha do inventário, preço único, vírgula, sem rolagem do navegador |
| 9 | Diálogo e fala solta | 4 | 7,5 | a fala caía em cima da barra; agora fica acima |
| 10 | Mapa | 7,5 | 7,5 | não mexido |
| 11 | Pausa | 8 | 8,5 | sem Vida, Lume e Mapa duplicados, como pedido; título passa à Alegreya |
| 12 | Configurações e comandos | 6,5 | 6,5 | campo de busca com cara de formulário; "Voltar" maior que "Restaurar padrão" (etapa 2) |
| 13 | Loading e carta de item | — | — | etapa 2 |
| 14 | Fogueira | 7 | 7,5 | lista clara; título passa à Alegreya |
| 15 | Fragmentos (diário) | 7 | 7,5 | título passa à Alegreya; tecla "J fechar" no pé |
| 16 | Receitas e ofício | 6,5 | 7,5 | "carga 17.9/90kg" virou "carga 17,9 de 90 kg" (também no baú e na mochila antiga); nome da receita em Alegreya |
| 17 | Bestiário | 7 | 7 | estado vazio claro; não mexido |
| 18 | Telas do título (Carregar, Vídeo, Áudio, Controles, Quem fez) | 7 | 7,5 | títulos em Alegreya; Controles em quatro colunas de letra pequena (ver Pendências) |
| 19 | Morte ("A névoa te levou") | — | — | refeita no PR #41, em Cinzel e caixa alta a pedido de Felipe: exceção à regra dos títulos; não mexida aqui |

## Traços de amadorismo e funções sem papel

| Achado | Prova | Decisão | Feito |
|---|---|---|---|
| Casas da barra sem fundo nem borda: as regras de desenho só valiam dentro dos recipientes antigos (`.cruz`, `.c2`, `.c4`), que ficaram vazios quando as casas mudaram para a barra | `antes/hud.jpg`, medida: fundo transparente em 9 das 12 casas | corrigir | todas as casas com o mesmo desenho |
| A "massa" no canto de baixo à direita: era o ícone do cinto (o frasco) no tamanho natural da imagem, sem nada que o prendesse à casa. As revisões 36, 37 e 38 culparam o canvas do loading e não pegaram a causa | `antes/hud.jpg` | corrigir | ícone preso a 82 % da casa |
| Números 0 e - sumiam: as casas da montaria e do Lume cortavam o que passava da borda | `antes/hud.jpg` | corrigir | número inteiro embaixo de todas |
| × grande na casa da munição vazia e cruzinha de segunda mão na espada e no escudo | `depois/hud-1.jpg` (primeira passada) | remover | casa vazia é só a casa |
| A barra prendia - e = e o minimapa nunca recebia as teclas | código de `89zzz33`, teste no jogo: `-` esconde o minimapa sem acionar casa | corrigir (pedido de Felipe, 31/12) | 10 casas, de 1 a 0; o Lume sai da barra e fica no cinto do inventário |
| Fala solta escrita por cima das casas | `antes/dialogo.jpg` | corrigir | o texto fica acima da barra; o escurecido nasce na base da tela e passa por trás de toda a interface (pedido de Felipe, 31/12; `depois/fala-escurecido-da-base.jpg`) |
| Losango em cima do modal de compra e venda | `depois/inventario-jogar-fora.jpg` | remover (pedido de Felipe, 31/12) | modal sem o losango; a pergunta não deixa palavra sozinha na segunda linha (`depois/modal-sem-losango.jpg`) |
| Título da Fogueira em minúscula ("a fogueira da vila") quando sai do Cinzel | `depois/titulo-fogueira.jpg` | corrigir | começa com maiúscula no título; o nome segue em minúscula no meio das frases |
| Loja em 5 colunas com rolagem, barra de rolagem cinza do navegador à direita, botão Comprar cortado na base | `antes/loja.jpg` | corrigir para as medidas do inventário | 6 colunas, casas de 92 px, ficha 526×722 no mesmo painel |
| Preço duplicado na loja: "Preço 72 Lume" na ficha e "Comprar por 79" no botão | `antes/loja.jpg` | remover o valor-base na loja | na loja vale só o preço do botão; no inventário continua "vale N Lume" |
| "1.6 kg" com ponto, enquanto o inventário escreve "2,2 kg" | `antes/loja.jpg` | corrigir | vírgula em todo peso da ficha e da carga ("12,3 de 43 kg") |
| Barra de conserva grossa e solta, parecendo um divisor torto | `antes/loja.jpg` | corrigir | barra fina de 120 px sob o valor, com trilho |
| Ficha do inventário 61 px acima da grade e 17 px abaixo do cinto; margem direita 18 px menor que a esquerda | medida no jogo | corrigir | ficha de 125 a 847, 131 px de margem dos dois lados |
| Casa da montaria sem a borda dourada das outras casas do cinto | `antes/inventario-cinto.jpg` | corrigir | mesma borda |
| Quantidade do Lume em Avenir Next 17 negrito; as outras em Alegreya Sans 15 | `antes/inventario-cinto.jpg` | unificar | Alegreya Sans 600, 16 em todas |
| Delete e Backspace jogavam a pilha inteira no chão sem perguntar e sem desfazer | código de `89zz7-mochila` | prevenir erro | modal pequeno, foco começa em "Não"; provado: Esc cancela, ← e Enter jogam fora (`depois/inventario-jogar-fora.jpg`) |
| Esc na loja com o modal de compra aberto fechava a loja e deixava o modal solto sobre o mundo, preso na tela | teste no jogo, antes e depois | corrigir | o modal recebe as teclas primeiro: o primeiro Esc só desfaz a compra, o segundo fecha a loja; provado sem gastar Lume |
| No modal, Sim e Não tinham o mesmo desenho: não se via qual estava em foco | `depois/inventario-jogar-fora.jpg` | corrigir | botão em foco com fio dourado e texto claro |
| Na janela do Mac (1440×847) o botão Comprar da loja ficava abaixo da borda (861 px) | `antes/janela-loja.jpg`, medida | corrigir | loja e inventário com as mesmas medidas na janela: grade 162,114 e ficha 779,118 nos dois (`depois/janela-*.jpg`) |
| Duas folhas de estilo reenviadas a cada 1,2 e 1,5 s refaziam o estilo da página inteira sem mudança | `89zzz37`, `89zzz38`; medida: 0 reenvios em 10 s depois | corrigir | `V8ui.porUltimo` só age quando outra folha entra |
| Uns 20 relógios de vigia (250 a 450 ms) tocando no DOM com a tela fechada | lista em `89zzz18` a `89zzz36` | etapa 2 | — |
| Módulos `89zzz2` a `89zzz9` carregam depois do `89zzz38` (ordem alfabética: "89zzz38" < "89zzz4") | `build.py` ordena por nome | não mexi: o que você aprovou foi visto nesta ordem; o PR #31 corrige isso na Muse | — |

## Decisões que são suas

1. **Títulos das telas.** Havia duas letras: Alegreya no Inventário, Personagem e lojas; Cinzel na Pausa, Fogueira, Fragmentos e Configurações. Prévia em `previas/auditoria-ux/previa-titulos.jpg`. **Decidido por Felipe em 31/12: Alegreya.** Aplicado na Pausa, Configurações e comandos, Fogueira, Fragmentos, Bestiário, Receitas, Baú e nas telas de dentro do título (Carregar, Vídeo, Áudio...). Ficam em Cinzel, por não serem títulos de tela: o logo, o nome do lugar no loading, as cartas de item e os rótulos pequenos de grupo nas Configurações.
2. **Nomes do menu principal.** O jogo tem Continuar (com save), Novo Jogo, Carregar, Opções (Vídeo, Áudio, Controles, Acessibilidade e Quem fez) e Sair. O pedido lista Personagem, Configurações e Créditos. Renomear Opções para Configurações e pôr Créditos na primeira lista é uma mudança pequena; "Personagem" no menu principal precisa de definição (hoje a escolha de vida fica em Carregar).

## Pendências honestas

- Etapa 2 feita só em parte: HUD de combate (aviso de golpe no PR #33), loading e carta de item (a foto chega depois da passagem: o swiftshader é lento demais para pegar a carta), livros, baús e estados de frio, fome e doença ainda sem prova em tela.
- Controles no título: quatro colunas com letra de 11 a 12 px; no Mac conferir se lê bem.
- Números da barra sobre areia clara: legíveis pela sombra, mas fracos; conferir no deserto no Mac.
- O PR #41 também mexe em `game-source.html`, em outras linhas (título da Fogueira e textos de carga aqui).

- Não provado em tela nesta etapa: criação de personagem, HUD de combate, loading e carta de item, livros e baús, morte, frio e doença, créditos.
- Não testado com mouse de verdade: arrastar no inventário, no cinto e na barra. O código de arrastar não mudou.
- A loja tem a mesma ficha do inventário, mas com mais linhas: quando o texto não cabe, a ficha rola por dentro (sem barra), com o botão de comprar preso embaixo.
- Inventário: as ações só existem por tecla e clique direito (Enter usa, clique direito usa, Delete joga fora, arrastar para fora larga). Não há "Jogar fora" visível nem dica de teclas. Pôr uma linha de teclas no pé é desenho novo: fica para a sua prévia.
- Personagem: as descrições dos atributos estão em 11 px, abaixo da legenda oficial de 13.

## Como provar no Mac

1. HUD: entrar no jogo. As 10 casas têm o mesmo quadrado, ícones dentro, números de 1 a 0 inteiros, nada no canto de baixo à direita. Apertar `-` e `=`: o minimapa esconde e amplia; nenhuma casa reage.
2. Fala: falar com alguém ou esperar uma fala solta. O texto fica acima das casas.
3. Inventário (I): a ficha começa na altura da grade e termina na altura do cinto. Selecionar um item e apertar Delete: pergunta antes; Esc cancela.
4. Loja: abrir o ferreiro. Seis colunas, preço no canto da casa, sem barra cinza, "1,6 kg", um preço só. Comprar abre o modal; Esc cancela sem gastar.
5. Janela: tirar o app da tela cheia e abrir a loja. Ela encolhe inteira como o inventário, com o botão Comprar à vista.
6. Modal: na loja, clicar Comprar e apertar Esc. O modal some e a loja continua aberta; um segundo Esc fecha a loja.

## Controles e Fogueira (pedidos de 31/12)

- **Controles** (antes "Configurações e comandos"): duas abas, Comandos e Ajustes, trocadas por clique ou Q/E. Três colunas de 330 px com 56 px entre elas; cada linha tem nome, tecla principal (58 px) e segunda tecla (84 px), todas na mesma coluna. A explicação miúda de cada linha saiu da lista e aparece no pé quando o mouse ou o foco passa por ela, para cada aba caber numa página sem rolar (provado em 1440×900: rolagem 649 de 649). Nota 5 → 8.
- **Fogueira**: cada opção virou uma placa com painel, borda fina e sombra interna; no foco, a placa esquenta, a borda fica dourada e uma faixa de brasa de 3 px aparece à esquerda; ao clicar, desce 1 px. Nota 7,5 → 8,5.
- Segundo acerto de Controles: três colunas de verdade, com cada bloco inteiro numa coluna, repartidos pela altura medida de cada bloco; teclas de 96 e 84 px, sem corte ("Clique esquerdo", "Clique direito", "Clique do meio" em vez de "Clique ..."); "Mouse" ocupa as duas casas e fica no meio; texto da tecla centrado; um só desenho de deslizante (ponta de lança); Sim e Não sempre na ponta direita, com maiúscula, na letra dos números, centrados na linha (desvio 0 px medido); números com vírgula e sem zeros sobrando (1, 0,35, 5,6 m); o painel apagava a unidade ao mexer no deslizante, agora volta. As duas abas cabem: rolagem 677 de 677.
- A seta → aparecia em Andar para a direita e em Trocar a arma. No código, a seta ficava só com Trocar a arma (o último vínculo vence), então a tela mentia; tirei a seta do padrão de Andar para a direita. Um save que já guarde comandos próprios não muda.
- O foco é repetido na classe `f` só para as fotos de prova (a nuvem não marca `:focus` com a janela em segundo plano); no Mac o foco real aparece igual.
