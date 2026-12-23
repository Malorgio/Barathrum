# Logos aprovados por Felipe em 23/12/2026

`assets/telas/logo/original-branco.jpg` e `original-brasa.jpg` são os arquivos dele. `branco.png` e `brasa.png` saem deles sem o fundo preto e na mesma moldura, para um virar o outro sem pular:

```bash
swiftc -O ferramentas/logo/recorta.swift -o /tmp/recorta && /tmp/recorta assets/telas/logo/original-branco.jpg assets/telas/logo/original-brasa.jpg assets/telas/logo
```

Branco: carregamento e "Quem fez". Brasa: título. Os originais têm 1344×756; em tela de 2880 de largura o logo aparece ampliado cerca de 1,5 vez.
