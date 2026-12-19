# Barathrum para Mac (Apple Silicon / M1)

## Instalar (um clique e arrastar)
1. Baixe e descompacte `Barathrum-mac-arm64.zip`.
2. Arraste **Barathrum.app** para a pasta **Aplicativos**.
3. Na primeira abertura: **clique com o botão direito** no app → **Abrir**
   → **Abrir** de novo. (O app não é assinado com certificado Apple —
   foi empacotado fora de um Mac; o macOS pede essa confirmação uma vez.
   Depois abre normal, com clique duplo.)
   Se o macOS disser que está "danificado", abra o Terminal e rode:
   `xattr -cr /Applications/Barathrum.app`
4. **F11** ou **Ctrl+Cmd+F** alterna tela cheia.

## Save
O save é próprio do app, guardado em
`~/Library/Application Support/Barathrum`. Autosave, Continuar e
Exportar/Importar save funcionam na tela inicial. Para trazer o save
do navegador: exporte lá, importe no app.

## Reconstruir
`npm install && npm run dist:mac` (Electron + @electron/packager).
