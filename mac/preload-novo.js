/* Ponte mínima do Barathrum-novo: entrega um arquivo de dados/ como data URL.
   O redirect file:// -> cache falhava para a imagem central do loading mesmo
   com o PNG completo no disco; lendo pelo processo principal, a carta pinta
   sem depender desse redirect. Só rel dentro de dados/, sem caminho livre. */
const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('barathrumDados',{
  dataUrl:rel=>ipcRenderer.invoke('barathrum-dados-data-url',String(rel||''))
});
