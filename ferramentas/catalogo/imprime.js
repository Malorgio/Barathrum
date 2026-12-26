const {app,BrowserWindow}=require('electron'),fs=require('fs');const[E,S]=[process.env.CATHTML,process.env.CATPDF];
app.whenReady().then(async()=>{const w=new BrowserWindow({show:false,width:900,height:1200});await w.loadFile(E);console.log('>> '+await w.webContents.executeJavaScript('pagina()'));await new Promise(r=>setTimeout(r,800));
fs.writeFileSync(S,await w.webContents.printToPDF({printBackground:true,preferCSSPageSize:true,margins:{top:0,bottom:0,left:0,right:0}}));app.quit();}).catch(e=>{console.log('>> ERRO '+e);app.exit(1);});
