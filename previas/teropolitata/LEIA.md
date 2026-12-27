# Teropolitata: a obra

Fase 2, começada em 27/12/2026: terreno, casas e os lugares de todos. A planta que manda é a cotada em [`previas/cidades-novas/`](../cidades-novas/LEIA.md).

Esta página usa **o mesmo código do jogo** (`16zi`, `16zj`, `89zzk`) sobre o relevo medido da ilha, sem abrir o jogo: `python3 ferramentas/servidor.py 8806` e `http://localhost:8806/previas/teropolitata/`. Arraste para olhar, WASD para andar. O chão, a luz e o céu da prévia são simples; os do jogo são outros.

## O que existe

- **Borda:** fosso raso com terra jogada para fora, doze pedras sem nome, quatro entradas. Sem muro.
- **132 casas** de três feitios: pátio na frente com porta aberta, corpo na testada com quintal murado, terraço de barro com escada de fora. As casas são fechadas; nos pátios se entra.
- **Entra-se em:** pórtico, templo (pedestal vazio, bacia acesa), banhos (tanque frio e sala redonda de vapor), casa dos anciãos (28 lugares) e as oito mesas comuns.
- **Fechados:** casa dos cinco, celeiro e as quatro casernas, com varanda, escudos e lanças.
- **Aberto:** Praça da Formatura vazia, pista e campo de luta.
- **Usar:** fogueira de descanso na entrada do poente; ler o pedestal, a água e o caldo.

## Paleta, chão e região (27/12)

Pedido de Felipe: nada de Esparta dourada e vermelha, chão que não seja liso, colisão de tudo.

- **Cor:** cal cinza com a pedra aparecendo, soco de pedra seca, cunhais aparados. Pouco menos da metade das casas tem telhado de lasca com pedras de peso; o resto, telha de barro apagada. O pano é cru e escuro; o carmesim fica para o pacto.
- **Chão:** lombos e covas de 36, 15 e 8 m de comprimento, com até 1,2 m de desnível contra o terreno a 6 m em volta; ruas afundadas pelo uso. Perto de parede e na praça ele se acomoda. A malha do chão é mais fina só na cidade (`V8.finura`).
- **Região:** seis quadras muradas de pedra seca na chegada, duas plantadas; quebra-vento de pinheiro a poente e norte; aprisco com choça; sepulturas sem nome; farol de fogo do lado do mar; pilares com fogo nas entradas; poços, cochos, carroças, lenha, cavaletes de lança. O que cresce é plantado pela mata da ilha, por `V8.ambiente.plantio`.
- **Colisão:** `audita()` no console desta página varre toda a geometria entre 0,35 e 1,5 m do piso contra os círculos. Na última varredura, 34 pontos de 129.984 (células de 20 cm) deixavam passar, todos em beira de banco, pano ou quina; 3 círculos sem parede; todos os lugares de entrar e as 132 portas alcançáveis a pé; as portas públicas também em linha reta, com o corpo do jogo. Piso alto não se sobe mais pela lateral, e a câmera para em parede e em telhado.

## Mexer

A planta muda em `previas/cidades-novas/planta.py`; depois, `python3 ferramentas/teropolitata.py` grava `16zi`. Fotos em `assets/teropolitata/`, cópias menores de fotos Poly Haven (CC0) já creditadas.

## Falta

Gente e rotina, sons, interior das casas, FPS medido.
