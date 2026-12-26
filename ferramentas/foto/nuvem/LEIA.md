# Teste na nuvem

O jogo é aberto e fotografado num Mac com chip M1 do GitHub, não no Mac de Felipe.

1. Ponha o roteiro em `ferramentas/foto/nuvem/<nome>.json` e escreva `<nome>` em `lote.txt`, um por linha.
2. Envie o commit para um branch `teste/<assunto>`. O teste começa sozinho, um Mac por roteiro.
3. Baixe as fotos: `gh run download <número> -D <pasta>`. Cada pasta traz as fotos, a `folha.jpg` e o `resultado.txt`.

**O tempo por quadro medido ali não vale:** a placa de vídeo é virtual. FPS só se declara medido no MacBook Air M1.
