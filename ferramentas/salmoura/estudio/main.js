const{app,BrowserWindow}=require('electron');const fs=require('fs');
app.setPath('userData',process.env.PERFIL);for(const s of['disable-backgrounding-occluded-windows','disable-renderer-backgrounding','ignore-gpu-blocklist'])app.commandLine.appendSwitch(s);
app.whenReady().then(async()=>{const w=new BrowserWindow({show:false,width:1000,height:600,webPreferences:{backgroundThrottling:false,offscreen:false}});w.webContents.on('console-message',(e,l,m)=>{if(l>=3||/Uncaught/.test(m))setTimeout(()=>app.exit(3),300);if(l>=1||/erro/i.test(m))console.log('[pág]',String(m).slice(0,2500));});
 w.webContents.on('render-process-gone',(e,d)=>{console.log('caiu',d.reason);app.exit(2);});await w.loadURL(process.env.URLP);const t=Date.now();
 for(;;){await new Promise(z=>setTimeout(z,700));const r=await w.webContents.executeJavaScript('JSON.stringify({p:window.PRONTO,j:window.NJ,f:window.FIM})').catch(e=>'{}');const o=JSON.parse(r);if(o.f){console.log(JSON.stringify(o));break;}if(Date.now()-t>+(process.env.MAXS||110)*1000){console.log('tempo',r);break;}}
 if(process.env.JS)console.log(await w.webContents.executeJavaScript(process.env.JS));app.exit(0);});
