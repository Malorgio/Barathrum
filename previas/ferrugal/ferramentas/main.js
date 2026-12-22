/* Roda um script dentro de uma página da prévia, em janela oculta e com perfil próprio: não toca no jogo nem nos saves.
   Uso, com o Electron do projeto e o servidor no ar: PV="url|script.js" npx electron previas/ferrugal/ferramentas/main.js */
const {app,BrowserWindow}=require('electron');const fs=require('fs'),os=require('os'),path=require('path');
app.setName('PreviaFerrugal');app.setPath('userData',path.join(os.tmpdir(),'previa-ferrugal-perfil'));
const [url,js]=process.env.PV.split('|');
app.whenReady().then(async()=>{const w=new BrowserWindow({width:1600,height:900,show:false,useContentSize:true,webPreferences:{backgroundThrottling:false,contextIsolation:true,sandbox:true}});
 w.webContents.on('console-message',(e,l,m)=>{if(l>=2)console.log('[c]',m.slice(0,400));});
 w.webContents.on('render-process-gone',(e,d)=>{console.log('CAIU',d.reason);app.exit(3);});
 w.webContents.setAudioMuted(true);await w.loadURL(url);
 try{const r=await w.webContents.executeJavaScript(fs.readFileSync(js,'utf8'),true);console.log(typeof r==='string'?r:JSON.stringify(r,null,1));}catch(e){console.log('ERRO',e&&e.message||e);}
 app.exit(0);});
