# Lagoa da Revelação no Vale Afogado, prévia

Fora do jogo. O plano está em `docs/COMECO-NO-VALE.md`.

```bash
python3 previas/lago-da-revelacao/servidor.py 8791
```

- `http://localhost:8791/previas/lagoa-no-vale/index.html`: a abertura. Novo jogo leva ao afogado que acorda.
- `?modo=andar`: caminhar livre, da praia à portaria do mosteiro. H muda a hora, F mostra os números.
- `caminho.html`: planta e perfil, tirados das mesmas contas da cena.

`mundo.js` é a geografia daqui. O resto da cena vem de `../lago-da-revelacao/`, por mapa de importação. `dados/relevo-lago.json` é o relevo do jogo a cada 5 m; `dados/mosteiro-longe.bin` é o mosteiro de `../nevoeiro-mosteiro/` em malha leve.
