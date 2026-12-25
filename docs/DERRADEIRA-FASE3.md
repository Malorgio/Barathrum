# Derradeira, a da Fronteira: fase 3, a cidade no jogo

A cidade da prévia está no jogo, no lugar da antiga, no fim da estrada do oeste. Branch `cidades/derradeira-fortificada`, sem push.

## Como funciona

A cidade não é um modelo pronto: o jogo a constrói com o mesmo código da prévia quando você chega a 900 m, uma peça por vez, sem parar o quadro. O pacote `mac/app/dados/derradeira.js` leva só as 7 fotos (6,5 MB).

| Arquivo | O que tem |
|---|---|
| `previas/derradeira/relevo.js` | Medidas, relevo, casas, pontes. É a fonte das medidas |
| `previas/derradeira/pecas.js`, `fase2/leve.js`, `fase2/vila.js` | Peças, materiais, níveis de detalhe, a cidade |
| `previas/derradeira/assar/index.html` | Monta a cidade e grava a grade de colisão, as luzes e as árvores em `ferramentas/assados/` |
| `ferramentas/derradeira-planta.js`, `derradeira-obra.js` | Moldes dos dois módulos do jogo |
| `ferramentas/derradeira.py` | Gera `src/v8/16g-derradeira.js` (planta, colisão) e `src/v8/88m-derradeira.js` (obra). **Não editar esses dois à mão** |

Para mudar a cidade: editar a prévia, `python3 ferramentas/servidor.py 8798`, abrir `/previas/derradeira/assar/index.html`, depois `python3 ferramentas/derradeira.py` e `python3 build.py`.

## O que mudou em relação à prévia aprovada

- A primeira casa à esquerda recuou 2,2 m e a torre de vigia encostou na paliçada: a escada da torre atravessava a fachada.
- Uma folha do portão do cemitério abre mais; antes não se passava.
- Sete casas abrem, com um cômodo de frente: a Casa de Receber e as de Dimas, Inês, Cosme, Berta, Joaquim e Matilde. Custódia e Lino moram na Casa de Receber.
- A igreja tem nave, bancos, altar e lanternas. A cripta do sineiro desce pelo pé da torre.
- O chão desenhado foi rebaixado sob os cômodos, porque a ladeira atravessava o soalho.
- Na borda, o chão da cidade se desfaz em mancha no pasto da ilha.

## O que a cidade exige da estrada e do terreno

- **Relevo:** `V8.cidadeW` modela o morro até 64 m além das casas. Corte de cerca de 157 mil m³ (máximo 6,3 m), aterro de 12 mil m³ (máximo 2,5 m), encosta de até 0,69.
- **Estrada:** nos últimos 70 m o leito desce até a cota da rua (`W.PH`) e o calçamento acaba em u −191 (`W.fim`). Dentro da cidade manda o chão dela (`V8.derradeiraDentro`, usado em `16f-oeste.js`).
- **Chão da ilha:** desce sob a cidade (`V8.derradeiraVis`). Mata, pedra e capim ficam a mais de 16 m das casas (`V8.derradeiraLivre`).
- **Ar:** bioma próprio em `12-ar.js`. Dentro da nave e das casas a névoa recua, inclusive a da manhã.

Quem mexer no relevo do oeste ou na estrada precisa refazer `previas/derradeira/planta-ilha.json` e assar a grade de novo.

## Provas no jogo

Rodadas numa cópia isolada do executável, com perfil próprio.

| Prova | Resultado |
|---|---|
| Estrada até o portão, a pé | Passa; maior degrau 0,30 m |
| Do portão ao altar, cripta, cemitério e às 7 casas | Todos alcançados; maior degrau 0,37 m |
| Rotas dos moradores | 39 de 39 trechos sem prender |
| Um dia dos 8 moradores, em quatro horários | Todos nos postos; nenhum dentro de parede; todos recolhidos à noite |
| 360 retas contra a muralha | Só entram pela porta |
| Acordar dentro de parede (save antigo) | O jogo leva ao ponto livre mais perto |
| Curativo, câmbio, bênção, cruzeiro, quadro, cripta | Funcionam |
| Porta trancada à noite, sair de casa | Funciona |
| Guardar e carregar curativo e bênção | Funciona, ida e volta dos dados |
| "Continuar" com save real, em perfil isolado | Volta ao mesmo ponto da nave, com bênção, curativo e almas |

**Não provado:** o som do sino na hora certa (ninguém ouviu), a missão da cripta até o fim (só a descida) e uma partida jogada à mão.

Fotos do jogo em `previas/derradeira/fase3/`.

## Desempenho

Apple M1, 16 GB, 22/12/2026, às 11 h do jogo. Janela de 1440 × 900, resolução interna travada em 1600 × 850, contexto gráfico válido, nenhuma outra sessão usando a placa (conferido a cada 2 s).

| Lugar | FPS | 95% dos quadros até | Pior quadro | Desenhos | Triângulos |
|---|---|---|---|---|---|
| Chegada | 34 | 51,9 ms | 72 ms | 185 | 838 mil |
| Rua, parado | 43 | 32,1 ms | 281 ms | 300 | 965 mil |
| Rua, andando | 42 | 33,0 ms | 336 ms | 220 | 769 mil |
| Largo | 56 | 21,1 ms | 23 ms | 257 | 814 mil |
| Pátio | 61 | 19,0 ms | 137 ms | 198 | 733 mil |
| Cemitério | 48 | 32,1 ms | 51 ms | 208 | 699 mil |
| Nave | 60 | 20,8 ms | 26 ms | 179 | 725 mil |
| Aldermere, praça (referência, mesma rodada) | 26 | 53,1 ms | 85 ms | 533 | 1,5 mi |

- Outra rodada limpa, antes de aquecer as peças, deu (chegada 38, rua 33, andando 29,5, largo 39, pátio 55, cemitério 44, nave 54). O piso visto em rodada limpa foi 29,5.
- A noite não foi medida.
- Os picos de cerca de 300 ms na rua são de uma fogueira do próprio jogo compilada na primeira vez. O teste entra direto na cidade e pula a tela de título, que em princípio já a prepara; não medi pela entrada normal.
- O ajuste automático de resolução do jogo também custa uma pausa de cerca de 300 ms quando troca de tamanho. É anterior a esta cidade.
- A montagem leva 2,3 s quando se chega já dentro da cidade (na tela de passagem) e de 7 a 15 s em fatias finas quando se chega pela estrada. As 1.028 peças passam uma vez pela placa antes de aparecer. A malha ocupa 55 MB.
- Os desenhos por quadro seguem acima do teto proposto na fase 1; aqui eles incluem o jogo inteiro.

## Ainda falta

- **Fase 4, primeira parte (25/12):** as seis casas de moradores têm móveis próprios, lareira e luz que sai do fogo (`88r2-derradeira-moveis.js`, fotos em `previas/derradeira/fase4/`, roteiro `ferramentas/foto/derradeira/casas.json`). Visitadas de dia e de noite, sem erro. Capim aparece dentro da primeira casa por instantes logo depois de uma viagem.
- Falta da fase 4: a estalagem por dentro, o padre que chegou depois, a noite de portão fechado.
- Sons próprios (corda, madeira, corvo): só gravados e licenciados; nenhum foi baixado.
- Contorno serrilhado intermitente visto na fase 2: não apareceu nas fotos do jogo, causa não provada.
