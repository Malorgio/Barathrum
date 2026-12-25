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

## No jogo (25/12, só com `?cavalo` no endereço)

Abrir: `index.html?cena=626,368,-0.6&auto&cavalo` (nada é salvo). O abrigo fica a 640 m da vila, na estrada de Ukhumar, ao lado do Abrigo da Boca.

- **Comprar:** na arca sob a tábua. Aldeia 45 de prata, carga 90, viagem 120, guerra 260; um por vez; devolver rende metade.
- **Montar e descer:** E, ao lado do cavalo. **Andar:** trote largo; Shift galopa; agachar põe no passo. **Assobiar:** O; ele só vem se confia em você e se ouve.
- **Fôlego, fome e sede:** gastam com o andar e o peso. **Confiança:** sobe com feno, fruto, escova e trato de ferida; cai com susto e golpe.
- **Medo:** Vazios, fogo, sino e O que Anda na Névoa. Com pouca confiança ele empina, derruba e foge.
- **Golpe montado:** só o de guerra aceita. Parte do dano em quem monta pega no cavalo. Ele morre de verdade, e a carga fica com ele.
- **Tamanho:** 1,15 vez o da prévia, porque a gente do jogo é maior. **Crina:** no jogo cai dos dois lados, para não deixar falhas no lado curto.

Arquivos: `src/v8/16x-abrigo.js` (lugar), `88yk-cavalo-corpo.js` (gerado por `ferramentas/cavalo.py`), `88yl-abrigo.js` (peças), `89zl-montaria.js` (à mão). Versão leve: `assar.html?t=viagem|aldeia|carga|guerra` e `?so=abrigo`, depois `python3 ferramentas/cavalo.py` e `python3 build.py`.

**FPS no jogo** (M1, 1280 por 720, 25/12, carga de 3,9; quatro medidas de cada):

| | Quatro cavalos à vista | Sem eles | A galope |
|---|---|---|---|
| Dia | 45 (de 30 a 53) | 52 (de 43 a 57) | 53 |
| Noite | 53 (de 52 a 55) | 58 (de 57 a 60) | 53 |

Fotos: `previas/inimigos/fotos/jogo-cavalo-*.jpg`.

**Testado em roteiro automático, sem erros:** comprar e devolver, montar e descer, as andaduras, cansaço, assobio, susto e queda, cuidado, carga, gravação, ferida e morte; oito rumos de terreno sem ficar preso nem flutuar; golpe montado do de guerra (5 a 6 acertos em 6, parado e a galope). Sem `?cavalo`, nada disso existe no jogo. Menu e os outros sete inimigos continuam funcionando.

## Falta

Relincho e som de arreio; casco, bufo e respiração já usam gravações licenciadas do jogo. Inimigos montados.
