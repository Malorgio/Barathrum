# Aviso de golpe do inimigo (telegraph)

Proposta de 31/12/2026, **ainda não aprovada**. Protótipo em `src/v8/89zzzz-aviso-de-golpe.js`, ligado só ao Cavaleiro Errante. Fotos em `previas/aviso-de-golpe/`.

## Ideia

O corpo continua sendo o aviso de todo golpe (regra 1 de [INIMIGOS-COMBATE](INIMIGOS-COMBATE.md): aviso mínimo de 0,45 s, sempre visível no corpo). O sinal extra só aparece quando **a resposta certa não é bloquear**. Golpe comum, que o escudo segura, fica sem sinal: o jogador lê a postura, como sempre.

Cada sinal dura exatamente o preparo do golpe (da tabela `GOLPES` de cada luta) e chega ao máximo no instante em que a arma passa a ferir. Por isso também ensina o golpe atrasado: quem rola quando o sinal ainda está crescendo, rola cedo.

| Sinal | O que se vê | O que pede | Quando aparece |
|---|---|---|---|
| **Lampejo** | um ponto de luz fria, quase branco, na ponta da arma; abre em quatro raios no instante do golpe | aparar (ou bloquear) | golpe com `apara` |
| **Brasa** | o gume esquenta em vermelho, de dentro para fora, e a fresta do elmo acende | não bloquear: esquivar ou sair do eixo | golpe pesado, que quebra a guarda (`abre`), golpe atrasado, dano de 26% ou mais |
| **Chão** | cinza escura com fio de brasa que se enche do pé de quem ataca até a borda | sair de cima | investida (`joga`), golpe que cai num ponto, golpe de área de chefe |
| **Borda** | arco fino na beira da tela, do lado de quem ataca, na cor do sinal | virar ou rolar | quem ataca está fora da tela; soma ao som de 0,5 s que a ficha já pede |

**Por que essas cores:** o jogo já usa brasa e cinza (fogueira, Estação das Cinzas). O lampejo é a única luz fria em luta: lê-se de longe, de noite, na névoa. Nada de barra, texto, ícone ou símbolo na HUD: segue a [auditoria da interface](AUDITORIA-INTERFACE.md) ("o mundo vem primeiro").

## Cavaleiro Errante, golpe a golpe

| Golpe | Sinal |
|---|---|
| Corte de cima | lampejo |
| Três tempos: 1º · 2º · 3º | lampejo · nada · brasa (o atrasado) |
| Vertical pesado | brasa + chão no ponto onde a espada cai |
| Avanço com escudo | brasa no escudo + faixa no chão (o caminho do avanço) |
| Chute | brasa (abre a guarda) |
| Pomo, aparar e responder | nada (o corpo basta) |

## Para as outras lutas

Cada luta passa uma fonte: `V8.avisoGolpe.liga({golpes, estado, ponta, gume, olhos, escudo, sinais})`. `sinais` corrige a regra automática golpe a golpe. Bando: só o atacante mais perto mostra sinal, para a tela não virar árvore de Natal.

## Opção do jogador

`localStorage['b-aviso']`: `forte` (padrão), `sutil` (menor e mais fraco) ou `nao`. No console: `aviso forte|sutil|nao`. Proposta: virar linha nas opções de interface.

## Falta

- Aprovação de Felipe (cores, tamanho, quais golpes).
- Ligar às outras lutas (88y5 a 88zf, Gundar) e aos chefes.
- Testar no Mac: o protótipo só foi visto no SwiftShader, a ~1 quadro por segundo. Custo esperado: 11 sprites e 1 plano, só com golpe em preparo.
