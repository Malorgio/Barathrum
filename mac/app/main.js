const {app,BrowserWindow,Menu,shell}=require('electron');
const path=require('path');
// Save próprio do app: perfil isolado em ~/Library/Application Support/Barathrum
app.setName('Barathrum');
let win=null;
function createWindow(){
  win=new BrowserWindow({
    width:1440,height:900,minWidth:960,minHeight:600,
    backgroundColor:'#0a0705',title:'Barathrum',
    fullscreenable:true,autoHideMenuBar:true,
    webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true}
  });
  win.loadFile(path.join(__dirname,'index.html'));
  const template=[
    {label:'Barathrum',submenu:[
      {role:'about',label:'Sobre o Barathrum'},
      {type:'separator'},
      {label:'Tela cheia',accelerator:'F11',
       click:()=>win.setFullScreen(!win.isFullScreen())},
      {label:'Tela cheia (Mac)',accelerator:'Ctrl+Cmd+F',
       click:()=>win.setFullScreen(!win.isFullScreen())},
      {type:'separator'},
      {role:'quit',label:'Sair do vale'}]},
    {label:'Jogo',submenu:[
      {label:'Recarregar',accelerator:'Cmd+R',click:()=>win.reload()},
      {label:'Abrir pasta do save',click:()=>shell.openPath(app.getPath('userData'))}]}
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}
app.whenReady().then(createWindow);
app.on('window-all-closed',()=>app.quit());
app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});
