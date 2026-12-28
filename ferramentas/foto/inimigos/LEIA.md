# Inimigos no mapa: provas

- `monta.py 40 60` escreve `calor.json`: censo (sorteios inteiros da ilha pelo código do jogo, conta quem nasceu em cidade ou a menos de 50 m de portão, densidade por terra) e um mapa de calor por inimigo. Precisa de `TAM=1920x1300x1`.
- `variacoes.py vazio:areia urso:gelo ...` escreve um roteiro que acha um território com esse dono, espera o bando ganhar corpo e tira a foto.
- `custo.py brejo pinho`: tempo de quadro em pares, com e sem os bandos, no lugar mais cheio de cada terra.
- `travada.py`: maior parada da tela quando cada espécie ganha corpo pela primeira e pela segunda vez.

Rodam pela fila (`../fila.sh`). `calor.json` é gerado: não vai para o repositório.
