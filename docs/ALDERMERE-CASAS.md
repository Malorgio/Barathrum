# Aldermere: casas com dono

01/01/2027. Pedido de Felipe: "Revise texturas dos prédios de aldermere parecem genericas e reoetidias construcoes sem personalidade".

## A causa

- As 431 casas saíam de oito moldes (`MOL`, em `89zh3`), com a porta, a janela e a viga no mesmo lugar.
- Todas vestiam uma foto de pedra, uma de reboco e uma de tábua. O telhado era a foto do reboco tingida de azul.
- O lado e o fundo das casas não tinham janela nem viga, e são muito vistos nas esquinas.
- A porta das casas que abrem saía preta: o material lê a cor do vértice, e as caixas da porta não traziam nenhuma (`88f`).

## O que mudou

Código em `src/v8/89zh2-aldermere-casas.js`; fotos em `assets/aldermere-casas/`, feitas por `ferramentas/aldermere-casas.py`.

- **Moldes:** 25, de mercador com empena em degraus a armazém com guincho, varanda de secar pano, forno, casa de barco, casa de colmo, casa do clero com janela em ponta, casa de escriba e três casas da ponte.
- **Fotos:** treze folhas numa textura de camadas. Doze são fotos CC0 da Poly Haven que o projeto já tinha; a última, com 16 emblemas de ofício, é desenho próprio.
- **Ficha da casa:** parede, telhado, cor da porta, tabuleta e o que fica na calçada vêm da rua e do ofício. Padaria, taverna, cervejaria, curtume e as outras casas com nome seguem o dono (`DONO`).
- **Vizinhas:** não repetem molde, parede nem telhado quando a rua oferece outro.
- **Calçada:** tina, barril, caixa, fardo e banco seguram o passo.

## Onde vale

Na cidade inteira: 431 casas, 421 combinações diferentes de molde, parede, telhado, viga e porta. Felipe viu primeiro três lugares e respondeu "Levar ao resto".

| Lugar | Identidade |
|---|---|
| Rua dos Tintureiros | panos pendurados, tinas, reboco manchado de anil e ferrugem |
| Praça da Feira | comércio: tijolo, toldos, tabuletas, empenas altas |
| Cais do Norte | armazéns de tábua, guinchos, redes e barris |
| Cais do Sul | pescador: casa caiada, rede e barco |
| Praça da Fonte | gente de posse: reboco rosado e de mel, telha nova |
| Rua do Sino | um sino em cada porta, pedra cinza e ardósia |
| Rua de Aurelia | pedra clara e telha de barro, como em Aurelia |
| Rua do Poente | fim da cidade: roça, tosquia e colmo |
| Ilha e Adro de St. Cuthbert | igreja: pedra, janela em ponta, pouca cor |
| Rua da Lã e Beco do Fuso | janela corrida para o tear, fardo e meada na porta |
| Beco dos Fornos | tijolo e parede tisnada |
| Beco do Couro, Beco da Cera, Rua dos Copistas e Rua dos Livros | couro esticado, vela, folha e pena na tabuleta |

As outras vias também têm ficha. Para mudar uma rua, muda-se a linha dela em `RUAS`. Os moldes de `89zh3` só voltam se as fotos não abrirem.

## Custo

Mesma vista, mesma hora, na nuvem (desenhos e triângulos por quadro, com sombras), contra a main `a115de5`:

| Vista | Antes | Depois |
|---|---|---|
| Rua do Sino, sul | 414 e 1,30 mi | 313 e 1,33 mi |
| Rua do Poente | 677 e 1,89 mi | 566 e 1,97 mi |
| Ponte do Sino | 512 e 1,84 mi | 396 e 1,48 mi |
| Adro de St. Cuthbert | 310 e 0,90 mi | 210 e 0,90 mi |
| Praça da Fonte | 346 e 1,40 mi | 284 e 1,65 mi |
| Beco do Couro | 413 e 0,83 mi | 284 e 1,09 mi |
| Rua de Aurelia | 300 e 1,04 mi | 193 e 0,86 mi |
| Rua dos Livros | 361 e 1,01 mi | 285 e 1,08 mi |
| Praça da Feira | 545 e 1,57 mi | 458 e 1,63 mi |
| Cais do Norte | 303 e 0,98 mi | 238 e 1,00 mi |
| Cidade do alto | 477 e 1,35 mi | 427 e 1,40 mi |

- Os desenhos caem de 10% a 36% em todas as vistas: cada molde é um desenho só.
- Os triângulos sobem um pouco em oito das onze vistas; o pior caso é o Beco do Couro, com 31% a mais.
- A memória da placa sobe cerca de 90 MB com as fotos novas.
- **Falta:** quadros por segundo no M1, que só o Mac de Felipe mede.

## Passo

Os pontos em que as ruas seguram o passo são os mesmos 108 de antes, em 25.395 conferidos. As tinas, os barris e os bancos novos não fecham nenhuma rua.

Fotos de antes e depois em `previas/aldermere-casas/`.
