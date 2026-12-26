# Carmesim, o primeiro dragão: prévia

Feita e aprovada por Felipe em 26/12/2026. No jogo: `src/v8/16zd` (lugar), `88za` (corpo, gerado), `88zb` (torre e muros), `88zc` (luta). Abrir: servidor de `previas/inimigos/servidor.py` e `http://localhost:8961/previas/inimigos/carmesim/index.html`.

26 m do focinho à cauda, 34 m de asa. **A ideia:** o orgulho cresceu até furar. Dois chifres da coroa entram na testa; no peito, duas mãos pequenas postas em reza.

Referências de Felipe: William Blake, *O Grande Dragão Vermelho* (domínio público), um voo de peso real, um quadro de contornos e um de tipos. Delas vêm princípios (costas de homem, espinha em contas, chifre de carneiro, asa em leque, gola de espinhos, massa); o desenho é do projeto.

**Segunda versão (26/12, ajustes de Felipe: cabeça e chifres, mais peso, voo, fogo e bolsa).** Entraram três referências novas dele, só como princípio: placa de escama com sulco, leque de pele preso em espinhos, asa em tiras.

- **Cabeça:** crânio e mandíbula mais fundos, sobrancelha de osso, presas desiguais. Um chifre só entra na testa; o outro quebrou e a ponta ficou cravada.
- **Peso:** cada queda afunda o corpo, levanta pó e treme a câmera; a cabeça chega depois do peito.
- **Voo:** batida de 2,6 s com a ponta atrasada e a asa dobrada na subida. Decola em 5,2 s, de pé nas pernas; pousa em 5,6 s, pernas primeiro.
- **Bolsa:** enche em três goladas, com o óleo pesando embaixo.

**Terceira versão (26/12, só na prévia, espera Felipe).** O jogo ainda usa o corpo da segunda. Felipe apontou um modelo do Sketchfab como base; ele não tem licença nem download e é personagem de série. Nada dele foi baixado nem copiado; ficou só a direção:

- anda baixo, peito perto do chão, pescoço estendido; só ergue a cabeça para armar o golpe e encher a bolsa;
- cabeça em cunha, um terço mais longa; dois pares de chifres deitados para trás, um quebrado. O chifre que entra na testa fica;
- braço e dedo da asa mais grossos, pele com barriga quando dobra;
- escama miúda, corpo quase preto; vermelho na espinha, na crista e na pele da asa;
- crista rasgada no pescoço e da garupa à ponta da cauda. Agora 28 m;
- `poseK` levanta a cabeça quando o focinho encostaria no chão.

Se aprovada: refazer `assar.html` e `ferramentas/carmesim.py` e repetir as provas da luta (alcance do bote e altura da cabeça mudaram).

| Movimento | Aviso | Como escapar |
|---|---|---|
| Bote | 1,00 s | sair do lado; a cabeça fica no chão 0,7 s |
| Pancada de asa | 1,25 s | entrar por baixo |
| Cauda | 1,30 s | colar na perna |
| Incha e sopra | 1,70 s com a bolsa enchendo | furar a bolsa cheia: queima nele |

O óleo sai escuro e só acende fora da boca. Arquivos: `corpo.js`, `superficies.js`, `movimentos.js` (`imp` marca quando o peso bate no chão), `fogo.js`, `cena.js`; `montar.html` grava `pronto/carmesim.bin` (cerca de 400 mil triângulos; a do jogo tem 47 mil perto e 8 mil longe). Para levar ao jogo: `assar.html`, `ruina.html`, `python3 ferramentas/carmesim.py`, `python3 build.py`.

**Garganta:** com o bote no chão, quem fica ao lado da cabeça corta a bolsa (110 de dano); na próxima vez que encher, ela abre. Flecha na bolsa cheia faz o mesmo na hora.

Falta som próprio.
