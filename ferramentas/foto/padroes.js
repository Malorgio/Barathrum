/* Que filtro de webRequest enxerga file:// neste Electron? */
const {app,BrowserWindow,session}=require('electron'),fs=require('fs'),path=require('path');const T=process.env.DIAG;
const log=s=>console.log('>> PADRAO '+s);setTimeout(()=>process.exit(0),40000);
app.whenReady().then(async()=>{fs.mkdirSync(T+'/a/dados',{recursive:true});fs.mkdirSync(T+'/c/dados',{recursive:true});
 fs.writeFileSync(T+'/a/p.html','<script src="dados/x.js" onload="document.title=\'chegou \'+window.X" onerror="document.title=\'erro\'"></script>');fs.writeFileSync(T+'/c/dados/x.js','window.X=1');
 const wr=session.defaultSession.webRequest;
 for(const f of ['file://*/dados/*','file:///*/dados/*','file://**/dados/*','*://*/*','<all_urls>',null]){let viu=0,erro='';
  const h=(d,cb)=>{if(d.url.includes('/dados/')&&d.url.includes('/a/')){viu++;return cb({redirectURL:require('url').pathToFileURL(T+'/c/dados/x.js').href});}cb({});};
  try{f?wr.onBeforeRequest({urls:[f]},h):wr.onBeforeRequest(h);}catch(e){erro=e.message;}
  const w=new BrowserWindow({show:false,webPreferences:{sandbox:true,contextIsolation:true}});let t='';try{await w.loadFile(T+'/a/p.html');await new Promise(r=>setTimeout(r,500));t=w.webContents.getTitle();}catch(e){t='nao abriu '+e.message;}
  log(JSON.stringify({f,viu,pagina:t,erro}));w.destroy();}
 process.exit(0);}).catch(e=>{log('ERRO '+e.stack);process.exit(0);});app.on('window-all-closed',()=>{});
