# Aldermere: casas com dono

01/01/2027. Pedido de Felipe: "Revise texturas dos prédios de aldermere parecem genericas e reoetidias construcoes sem personalidade".

## A causa

- As 431 casas saíam de oito moldes (`MOL`, em `89zh3`), com a porta, a janela e a viga no mesmo lugar.
- Todas vestiam uma foto de pedra, uma de reboco e uma de tábua. O telhado era a foto do reboco tingida de azul.
- O lado e o fundo das casas não tinham janela nem viga, e são muito vistos nas esquinas.
- A porta das casas que abrem saía preta: o material lê a cor do vértice, e as caixas da porta não traziam nenhuma (`88f`).

## O que mudou

Código em `src/v8/89zh2-aldermere-casas.js`; fotos em `assets/aldermere-casas/`, feitas por `ferramentas/aldermere-casas.py`.

- **Moldes:** 16, de mercador com empena em degraus a armazém com guincho, varanda de secar pano, forno e casa de barco.
- **Fotos:** treze folhas numa textura de camadas. Doze são fotos CC0 da Poly Haven que o projeto já tinha; a última, com 16 emblemas de ofício, é desenho próprio.
- **Ficha da casa:** parede, telhado, cor da porta, tabuleta e o que fica na calçada vêm da rua e do ofício. Padaria, taverna, cervejaria, curtume e as outras casas com nome seguem o dono (`DONO`).
- **Vizinhas:** não repetem molde, parede nem telhado quando a rua oferece outro.
- **Calçada:** tina, barril, caixa, fardo e banco seguram o passo.

## Onde vale

| Lugar | Identidade |
|---|---|
| Rua dos Tintureiros | panos pendurados, tinas, reboco manchado de anil e ferrugem |
| Praça da Feira | comércio: tijolo, toldos, tabuletas, empenas altas |
| Cais do Norte | armazéns de tábua, guinchos, redes e barris |

São 79 casas. As outras ruas seguem nos moldes de `89zh3`; para levar a uma rua, escreve-se a ficha dela em `RUAS`.

## Custo

Mesma vista, mesma hora, na nuvem (contagem de desenhos e triângulos por quadro, com sombras):

| Vista | Antes | Depois |
|---|---|---|
| Rua dos Tintureiros, entrada | 420 e 1,09 mi | 322 e 0,91 mi |
| Rua dos Tintureiros, meio | 421 e 0,96 mi | 314 e 0,87 mi |
| Praça da Feira | 664 e 1,62 mi | 552 e 1,40 mi |
| Cais do Norte, do rio | 313 e 0,93 mi | 298 e 0,86 mi |
| Cais do Norte, de perto | 353 e 0,72 mi | 325 e 0,66 mi |

- Cada molde é um desenho só; antes eram até dez.
- A memória da placa sobe cerca de 90 MB com as fotos novas.
- **Falta:** quadros por segundo no M1, que só o Mac de Felipe mede.
