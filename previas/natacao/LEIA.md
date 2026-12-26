# Natação

**Aprovada por Felipe em 26/12/2026 e ligada no jogo** (`?nado=velho` volta ao nado antigo, para comparar). Ainda fora da main. Código em `src/v8/89zy-nado.js`. Vale na Lagoa da Revelação e no mar.

## Como se nada
- **Nado de peito**, cabeça fora d'água, por impulso e deslize. Parado, o corpo se sustenta com braços e pernas. Correr nada mais depressa e cansa.
- **Agachar** mergulha; agachar de novo, ou pular, sobe. No fundo, o rumo é o do olhar.
- **Ar:** cerca de 24 a 30 s, numa barra sem número que só aparece quando falta. Coração, bolhas e tosse avisam.
- **Leve e sem vigor:** boia de costas até se recompor.
- **De placa ou carregado demais:** cansa parado, recebe um aviso, afunda e anda no fundo. A lagoa tem 30 m no meio: ali a placa mata.
- **Espada e escudo** vão às costas e voltam à mão na margem. No fim do píer, a tecla de interagir sobe nele.
- Sons gravados que o jogo já tinha, com crédito em `docs/CREDITOS.md`. Nada foi baixado.

## Conferido em cópia do jogo, sem erros
Nado, mergulho, boiar, placa no fundo, perda de vida sem ar, píer, mar, save dentro d'água, primeira pessoa, dia, entardecer e noite. 58 quadros por segundo em cima e 55 embaixo, numa medida só.

## Falta
- Ouvir os sons no jogo; morte por afogamento até o fim; controle; barco.
- Rio, lago da vila e Salmoura seguem com o nado antigo.
- Debaixo d'água não há peixe nem o que colher.

## Consertos no jogo base
- Na lagoa, o corpo de quem nadava ia parar 25 m abaixo da água (`game-source.html`, nível do lago da vila aplicado longe dele).
- O píer empurrava para a água quem andava nele, e barris e postes não seguravam ninguém (`88z-lagoa.js`, altura do jogador lida como zero).
