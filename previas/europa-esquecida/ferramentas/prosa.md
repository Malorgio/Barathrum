# Europa esquecida: lugares entre as cidades

**Ponto de retomada (23/12/2026).** Mapa, 43 fichas e prévias em 3D da primeira leva estão prontos na branch `lugares/europa-esquecida`. **Nada entrou no jogo.** O próximo passo é Felipe aprovar, corrigir ou cortar cada prévia. A aprovação automática não vale aqui: este trabalho exige o sim dele antes de mexer em `src/`, `game-source.html` ou `mac/app/`.

São lugares pequenos, inspirados na Europa medieval pouco conhecida, que dão dono, trabalho e perigo ao caminho entre as sete cidades. Não há oitava cidade.

## Ver

- Mapa de trabalho: [`1-mapa.jpg`](../previas/europa-esquecida/1-mapa.jpg). Por região, bioma e estrada: [`2-regioes.jpg`](../previas/europa-esquecida/2-regioes.jpg). O mapa do jogador não muda e não ganha legenda.
- Fotos das prévias, em 1920 por 1080, com uma pessoa de 1,80 m em cada uma: [`previas/europa-esquecida/fotos/`](../previas/europa-esquecida/fotos/).
- Como abrir e refazer: [`previas/europa-esquecida/LEIA.md`](../previas/europa-esquecida/LEIA.md).

## Onde fica cada lugar

{{TABELA}}

Os pontos foram conferidos contra o relevo, a costa e as estradas que o jogo lê hoje. Os lugares novos ficam a pelo menos 560 m uns dos outros, 330 m de masmorras e marcos, e 740 m das cidades.

Na margem do lago de Salmoura (3 e 30) o jogo não usa o relevo gravado, e sim a fórmula de `15-longe.js`, com água a -6 m. As prévias seguem essa fórmula para a margem; a serra em volta é aproximada e precisa ser conferida no jogo.

## Avaliação da primeira leva

Contra os sete critérios de reprovação: 1 cartão-postal; 2 aldeia genérica; 3 ruína sem camada; 4 igreja, torre ou cemitério sem povo; 5 paisagem sem sobrevivência; 6 parque temático; 7 entrar no jogo sem prévia aprovada. O julgamento é de quem fez; o de Felipe é o que vale. O critério 6 passa para todos por distância: cada lugar está num vale próprio. O 7 passa porque nada foi implementado.

| Lugar | Passa | Não passa ou fica devendo |
|---|---|---|
| Torre do Sino Torto (1a) | 1, 2, 3, 4 (muro, nave caída, covas, escada) e 5 (abrigo na estrada). Comparada com a foto de Kilmacduagh: fiada, porta alta e inclinação conferem | O sino mal se vê |
| Campo dos Sem-Povo (19) | 1, 2, 3 (figura cortada para vender, lasca nova), 4 e 5 (rebanho). Comparada com a foto de Radimlja | De longe, duas lajes de base aparecem sobre o chão em vez de enterradas |
| Igreja do Machado (13) | 1, 2, 4 (cruzes com nome, oficina) e 5 | O vão entre os dois telhados está preto demais. 3 não se aplica: é igreja em uso |
| Estrada de Tábua (6) | 1, 2, 3, 4 e 5 (água, corte, perigo). Comparada com a foto de Corlea | A borda da vala parece tábua, e não turfa; o corpo está escuro |
| Kulla dos Dremi (20) | 1, 2 (horta, pilão, varanda) e 5 | 3 não se aplica: é casa habitada |
| Aldeia dos Celeiros Altos (33) | 1, 2 (celeiros variados; casa de cal gasta, de pedra nua e de pedra amarelada), 3 (nome riscado), 4 e 5 (comida guardada, eira, medas) | Os telhados das quatro casas ainda são iguais |
| Capela do Barco Virado (3) | 1, 2, 3 (a pedra que falta no alto), 4 (remos no lugar de lápide, rodízio de vela) e 5. Comparada com a foto de Gallarus | A pedra que falta quase não se nota; as fiadas são mais regulares que as de Gallarus |
| Povoado da Estaca Baixa (30) | 1, 2 (nove casas com tamanho, telhado, parede e porta diferentes; uma abandonada), 3, 4 e 5 (peixe, rede, canoa) | A marca do dono ao lado da porta está escura e mal se lê |
| Casa da Fumaça Baixa (9) | 1, 2, 4 e 5 (ovelha, turfa seca, peixe, roupa) | 3 não se aplica: é casa habitada. A fumaça quase não se vê, e é ela que dá nome ao lugar |
| O Anel Vazio (31) | 1, 3 (marca das casas, porta queimada) e 5 (abrigo de vento) | As casas marcadas no chão têm cerca de 20 m; em Trelleborg tinham 29,4 m. De dentro, lê-se mais como campo do que como fortaleza |

As fotos reais de Kilmacduagh, Radimlja, Corlea e Gallarus foram vistas e comparadas. **As de Maramureș, kulla, hórreo, casa de turfa, crannog e Trelleborg não carregaram**: esses seis seguiram só o texto e as medidas das páginas lidas. Falta comparar material e luz deles com foto.

### O que não foi testado, em nenhum lugar

- **FPS.** Não foi medido. As prévias desenham de 4 a 13 milhões de triângulos por quadro, sombra incluída, porque cada pedra é uma peça. Isso é demais para o alvo de 30 FPS no MacBook Air M1: para o jogo, cada lugar precisa de versão leve e medição.
- Andar, colisão, noite, chuva, som, diálogo e missão.
- Interiores: nenhum foi modelado.
- As pessoas são os moradores de malha simples de outra prévia, só para dar escala.

## O que foi cortado ou fundido

- Forno de carvão e cabana de caçador: já existem nos arredores de Ferrugal e Aldermere e no marco Forno Velho.
- Poço sagrado do interior: virou parte de A Laje (5).
- Segunda kulla isolada e segundo campo de pedras tumulares: fica um de cada.
- Segunda salina, em Ferrugal: batia com a Mina do Degelo.
- Ruína bizantina fora de Aurelia: batia com a catacumba, o anfiteatro e os arredores. Fica só a rocha (40), que absorveu também as torres de Mani.
- Celas em colmeia na costa oeste: fica só a ilhota (2).
- Três aldeias saxãs viraram uma.

## Conflitos com outras frentes

- O texto original escreve "Taurelia"; o jogo usa **Aurelia**, e foi o nome seguido.
- **Fiorde de Hrafnvik:** ainda não está no relevo do jogo. No mapa desenhado, 2 e 8 aparecem na água; no relevo de hoje são terra. Os pontos 2, 8, 9, 27 e 31 devem ser conferidos de novo quando o fiorde entrar.
- **Estradas propostas** em `ESTRADAS-E-RELEVO.md` divergem das do jogo, sobretudo a de Aurelia (até 1,1 km). Podem mudar a distância de 14, 36 e 37.
- **Relevo proposto** (Bacia dos Juncos e Lomba dos Enterrados) cobre 4a, 6, 7 e 17.
- Perto de marcos: 5 a 428 m do Carvalho dos Enforcados, 13 a 366 m da Torre dos Lenhadores, 18 a 384 m da Torre da Sentinela, 38 a 440 m d'A Mesa, 2 a 386 m do Barco sob o Monte.
- O corte de turfa (6) repete o ofício do que já existe nos arredores de Derradeira. Aqui o centro é a estrada e o corpo.
- A Capela do Barco Virado (3) não é a Capela dos Afogados, que é de Salmoura.
- 36 pede planície e ficou em ladeira leve; perto de x 2950, z -1000 pode servir melhor.

## Levas

1. **Primeira:** 1a, 3, 6, 9, 13, 19, 20, 30, 31, 33. É a que tem prévia.
2. **Segunda:** prévias prontas em 31/12/2026 ([Segunda leva](#segunda-leva)), esperando aprovação.
3. **Terceira:** prévias prontas em 31/12/2026 ([Terceira leva](#terceira-leva)), esperando aprovação.

## Fichas

As referências são páginas lidas para este trabalho. Donos, histórias e nomes são invenção para Barathrum.

{{FICHAS}}
