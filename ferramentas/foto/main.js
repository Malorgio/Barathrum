const {app,BrowserWindow}=require('electron');const fs=require('fs');const os=require('os'),S=os.tmpdir();
app.setPath('userData',S+'/barathrum-foto-'+(process.env.PERFIL||'a'));app.commandLine.appendSwitch('mute-audio');
const D=process.env.DEST,[LW,LH,DS]=process.env.TAM.split('x').map(Number),log=s=>console.log('>> '+s);fs.mkdirSync(D,{recursive:true});
app.on('child-process-gone',(e,d)=>log('CAIU '+JSON.stringify(d)));const dorme=ms=>new Promise(r=>setTimeout(r,ms));
setTimeout(()=>{console.log(">> LIMITE");process.exit(1)},+process.env.LIMITE||300000);
app.whenReady().then(async()=>{const w=new BrowserWindow({show:false,x:40,y:40,width:960,height:600,backgroundColor:'#0a0705',webPreferences:{sandbox:true,contextIsolation:true,nodeIntegration:false,backgroundThrottling:false}});w.showInactive();
const wc=w.webContents;wc.on('console-message',(e,l,m)=>{if(l>=3)log('console '+m.slice(0,300));});const js=s=>wc.executeJavaScript(s,true);
await w.loadURL('about:blank');await dorme(300);const d=wc.debugger;d.attach('1.3');await d.sendCommand('Page.enable');await d.sendCommand('Emulation.setDeviceMetricsOverride',{width:LW,height:LH,deviceScaleFactor:DS,mobile:false});
const foto=async n=>{const r=await Promise.race([d.sendCommand('Page.captureScreenshot',{format:'jpeg',quality:90}),dorme(15000).then(()=>null)]);if(!r)return log('SEM FOTO '+n);fs.writeFileSync(D+'/'+n+'.jpg',Buffer.from(r.data,'base64'));};
const tecla=async(k,ms=60)=>{const [code,key]=k.split(':');const b={code,key:key||code,windowsVirtualKeyCode:{Escape:27,Enter:13,ArrowDown:40,ArrowUp:38,Tab:9}[code]||(/^Key/.test(code)?code.charCodeAt(3):0)};await d.sendCommand('Input.dispatchKeyEvent',{type:'keyDown',...b});await dorme(ms);await d.sendCommand('Input.dispatchKeyEvent',{type:'keyUp',...b});};
const t0=Date.now();const P=JSON.parse(fs.readFileSync(process.env.ROTEIRO));
try{const c=(/^http:/.test(process.env.PAGINA)?w.loadURL(process.env.PAGINA):w.loadFile(process.env.PAGINA,process.env.BUSCA?{search:process.env.BUSCA}:undefined)).catch(e=>log('load '+e));
if(P.boot){await dorme(150);for(const ms of P.boot){while(Date.now()-t0<ms)await dorme(10);await foto('00-boot-'+ms);log('boot '+ms+' tirada em '+(Date.now()-t0));}}
await c;for(let i=0;i<300;i++){if(await js('!!(window.PRONTO||window.__v8&&__v8.ready)'))break;await dorme(100);}log('pronto em '+(Date.now()-t0)+' ms');await dorme(P.antes||1500);
for(const p of P.passos){let r=null;try{if(p.js)r=await js('(async()=>{'+p.js+'})().catch(e=>"ERRO "+e.message)');if(p.tecla)await tecla(p.tecla,p.ms);}catch(e){r='FALHA '+e.message;}
 await dorme(p.t||700);if(p.n)await foto(p.n);if(p.v){try{r=await js('(async()=>{'+p.v+'})().catch(e=>"ERRO "+e.message)');}catch(e){r='FALHA '+e.message;}}log((p.n||'-')+' '+(r==null?'':typeof r==='string'?r:JSON.stringify(r)));}
}catch(e){log('ERRO '+e.stack);}app.quit();});
