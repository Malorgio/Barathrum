# Cavalo: estudo e prévia

Oitavo e último da ordem em `docs/INIMIGOS-COMBATE.md` (seção 8). Prévia de 25/12, aprovada por Felipe no mesmo dia. Ainda não está no jogo normal.

Abrir: servidor de `previas/inimigos/servidor.py` e `http://localhost:8961/previas/inimigos/cavalo/index.html`.

## Estudo

**A ideia:** animal de trabalho, não veículo. Tem peso, cansa e tem medo. O jogo não tem montaria.

| Tipo | Corpo | Arreio | Quem monta |
|---|---|---|---|
| Aldeia | baio com listra no dorso, 1,35 m na cernelha | manta e corda | Duelista |
| Viagem | castanho com estrela, 1,50 m | sela, alforje, rolo, bainha | Duelista |
| Carga | cinza rodado, 1,60 m | albarda com sacos | ninguém |
| Guerra | preto, 1,58 m | testeira de ferro, manta vermelha | Cavaleiro Errante |

Quem monta usa os corpos já aprovados. O jogador do jogo entra no lugar na etapa seguinte.

**Do vídeo:** montar, desmontar, galope, virar e parar do galope seguem os tempos da ficha. **Proposta minha, sem vídeo que confirme:** trote, recuo, susto, empinar, coice, golpe montado, queda e cuidado.

Corpo esculpido aqui, sem modelo de fora; nada foi baixado.

## Movimentos

Parado, comer, cuidado (escovar), montar, desmontar, passo (1,7 m/s), trote (3,6), galope (11, ciclo de 0,6 s), virar, parar do galope, recuo, susto, empinar, coice, golpe montado (só guerra) e queda. Crina, cauda e capa se movem com o corpo.

## Medido em 25/12

- Corpo: 259 a 375 mil triângulos, 2,4 a 3,3 MB cada em `pronto/`; crina 21 mil. No jogo entra uma versão leve.
- Conferência dos 16 movimentos no cavalo de viagem: nenhum número inválido; nas andaduras a pata plantada escorrega no máximo 0,8 cm. Na parada ela derrapa 11 cm, de propósito. Na queda, o focinho afunda 4 cm no chão.
- FPS: no M1, 1280 por 720, em 25/12, com outros programas abertos (carga de 3,6): **33,8** com o cavalo de viagem e **23,7** com o de guerra, que leva o Cavaleiro Errante inteiro em cima. O de guerra fica abaixo dos 30; no jogo entram as versões leves.

## Refazer

`montar.html?t=viagem,guerra` esculpe (cerca de 15 s por tipo) e grava `pronto/<tipo>.bin`. `olha.html` mostra a escultura em cinza. À mão: `corpo.js`, `arreio.js`, `superficies.js`, `crina.js`, `movimentos.js`, `cena.js`.

## Falta

Sons gravados (casco, relincho, respiração). Versão leve, montaria, fôlego, fome, confiança e medo no jogo.
