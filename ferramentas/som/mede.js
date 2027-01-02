/* Mede todas as gravações do jogo e escreve um JSON: duração, volume percebido (LUFS, peso K), pico, graves, agudos, corte de agudo e emenda.
   Uso: PASTAS="assets/sons,assets/trilha" SAIDA=medidas.json <electron> ferramentas/som/mede.js   (com BASE=game-source.html mede também as quinze antigas) */
const {app,BrowserWindow}=require('electron'),fs=require('fs'),path=require('path'),os=require('os');
app.setPath('userData',path.join(os.tmpdir(),'barathrum-mede'));app.commandLine.appendSwitch('mute-audio');setTimeout(()=>{console.log('LIMITE');process.exit(1);},55000);
const A=[];for(const p of(process.env.PASTAS||'').split(',').filter(Boolean))for(const f of fs.readdirSync(p).sort())if(/\.(m4a|mp3|wav|ogg|flac)$/i.test(f))A.push([f.replace(/\.\w+$/,''),fs.readFileSync(path.join(p,f)).toString('base64'),p]);
if(process.env.BASE){const m=fs.readFileSync(process.env.BASE,'utf8').match(/window\.__V6_AUDIO=(.*?)<\/script>/s)[1];for(const q of m.matchAll(/"?(\w+)"?\s*:\s*"([A-Za-z0-9+/=]{200,})"/g))A.push([q[1],q[2],'base']);}
const mede=async b64=>{const s=atob(b64),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);const SR=44100,b=await new OfflineAudioContext(1,1,SR).decodeAudioData(u.buffer),N=b.length;
 const passa=async fs=>{const o=new OfflineAudioContext(1,N,SR),q=o.createBufferSource();q.buffer=b;let n=q;for(const[t,f,Q,g]of fs){const k=o.createBiquadFilter();k.type=t;k.frequency.value=f;k.Q.value=Q;k.gain.value=g||0;n.connect(k);n=k;}n.connect(o.destination);q.start();return(await o.startRendering()).getChannelData(0);};
 const db=v=>+(10*Math.log10(v+1e-12)).toFixed(1),en=d=>{let s=0;for(const v of d)s+=v*v;return s/d.length;},K=await passa([['highshelf',1500,.7,4],['highpass',38,-6]]),x=await passa([]);
 const bl=(ms)=>{const L=Math.min(N,SR*ms/1000|0),P=Math.max(1,L>>2),r=[];for(let i=0;i+L<=N;i+=P){let s=0;for(let k=i;k<i+L;k++)s+=K[k]*K[k];r.push(s/L);}return r;};
 const g4=bl(400),v=g4.filter(q=>q>1e-7),m=v.reduce((a,c)=>a+c,0)/(v.length||1),w=v.filter(q=>q>m*.1),I=w.reduce((a,c)=>a+c,0)/(w.length||1),c=bl(100);
 let pico=0;for(const q of x)pico=Math.max(pico,Math.abs(q));const T=en(x),hp=async f=>db(en(await passa([['highpass',f,0],['highpass',f,0],['highpass',f,0]]))/T);
 let i0=0;while(i0<N&&Math.abs(x[i0])<pico*.02)i0++;const e=(a,z)=>en(x.subarray(Math.max(0,a),z)),M=SR*.1|0;
 const lo=en(await passa([['lowpass',120,0],['lowpass',120,0]]))/T;
 return{dur:+(N/SR).toFixed(2),canais:b.numberOfChannels,kbps:Math.round(u.length*8/(N/SR)/1000),lufs:+(db(I)-.7).toFixed(1),max100:+(db(Math.max(...c))-.7).toFixed(1),pico:+pico.toFixed(2),grave:Math.round(lo*100),a8k:await hp(8000),a14k:await hp(14000),comeca:+(i0/SR).toFixed(3),emenda:+(Math.abs(x[0]-x[N-1])/Math.sqrt(T)).toFixed(2),pontas:+(db(e(0,M))-db(e(N-M,N))).toFixed(1)};};
app.whenReady().then(async()=>{const w=new BrowserWindow({show:false,webPreferences:{sandbox:true}});await w.loadURL('about:blank');const o={};await w.webContents.executeJavaScript('window.mede='+mede.toString()+';0');
 for(let i=0;i<A.length;i+=8)await Promise.all(A.slice(i,i+8).map(async([n,b,p])=>{try{o[n]={de:p,...await w.webContents.executeJavaScript('mede("'+b+'")')};}catch(e){o[n]={de:p,erro:e.message};}}));
 fs.writeFileSync(process.env.SAIDA||'medidas.json',JSON.stringify(o,null,0).replace(/\},/g,'},\n'));console.log(Object.keys(o).length+' medidas');app.quit();});
