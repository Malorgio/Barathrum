/* Grava em WAV as entradas de terra nova (src/v8/89zz3e-descoberta.js) pelo mesmo código e pela mesma mesa do jogo, sem abrir o jogo.
   Uso: DEST=/tmp/descoberta npx electron ferramentas/som/descoberta   (depois: afconvert ou ffmpeg para m4a)
   Imprime pico, volume e duração de cada uma. */
const{app,BrowserWindow}=require('electron'),fs=require('fs'),path=require('path'),R=path.resolve(__dirname,'../../..'),D=process.env.DEST||'/tmp/descoberta';fs.mkdirSync(D,{recursive:true});
app.commandLine.appendSwitch('mute-audio');
app.whenReady().then(async()=>{const w=new BrowserWindow({show:false,webPreferences:{nodeIntegration:true,contextIsolation:false,backgroundThrottling:false}}),js=s=>w.webContents.executeJavaScript(s,true);
  w.webContents.on('console-message',(e,l,m)=>{if(l>=2)console.log('>> '+m.slice(0,300));});await w.loadURL('data:text/html,<body></body>');
  const b64=p=>fs.readFileSync(p).toString('base64'),I=path.join(R,'assets/instrumentos'),P={},S={};for(const f of fs.readdirSync(I))P[f.replace('.m4a','')]=b64(path.join(I,f));
  const mod=fs.readFileSync(path.join(R,'src/v8/89zz3e-descoberta.js'),'utf8'),mesa=fs.readFileSync(path.join(R,'src/v8/60b-mesa.js'),'utf8').replace(/  const acorda=[\s\S]*$/,'}');
  for(const m of mod.matchAll(/'s:(\w+)'/g))S[m[1]]=1;for(const m of mod.matchAll(/mundo\([\d.]+,'(\w+)'/g))S[m[1]]=1;for(const k in S)S[k]=b64(path.join(R,'assets/sons',k+'.m4a'));
  await js(`var SOM_ANTIGO=false,V8={},settings={musica:.8,volume:1},player={pos:{x:0,z:0},zone:'vila'},started=false,audioCtx=null,ambMaster=null,updateAmbient=()=>{},realAudio={buffers:{}},dlgTimer=0,P=${JSON.stringify(P)},S=${JSON.stringify(S)};V8.abreSom=b=>b;
    const by=q=>{const s=atob(q),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);return u.buffer;};0`);
  await js(mesa+';0');await js(mod+';0');
  const nomes=process.env.SO?process.env.SO.split(','):null;
  const r=await js(`(async()=>{const o={},D=V8.descoberta,ac0=new OfflineAudioContext(1,1,44100);for(const k in S)realAudio.buffers[k]=await ac0.decodeAudioData(by(S[k]));
    const L=[];for(const q in D.TERRA){L.push([q+'-1',D.TERRA[q](0)],[q+'-2',D.TERRA[q](1)]);}L.push(['volta',D.VOLTA('serra')],['volta-purgatorio',D.VOLTA('purgatorio')]);
    for(const[n,t]of L){if(${JSON.stringify(nomes)}&&!${JSON.stringify(nomes)}.some(q=>n.startsWith(q)))continue;const ac=new OfflineAudioContext(2,44100*13,44100),B=await D.abreNotas(ac,t,P),m=V8.mesaDe(ac),q=(()=>{const g=ac.createGain();g.gain.value=D.nivel;g.connect(m.bus.efeito);return D.poe(ac,t,B,.05,g);})(),b=await ac.startRendering(),a=b.getChannelData(0),c=b.getChannelData(1);
      const falta=[...new Set(t.map(x=>x.k))].filter(k=>!B[k]),i16=new Int16Array(a.length*2);let pk=0,s=0,fim=0;for(let i=0;i<a.length;i++){const v=Math.max(Math.abs(a[i]),Math.abs(c[i]));pk=Math.max(pk,v);if(v>.01)fim=i;s+=a[i]*a[i];i16[i*2]=Math.max(-1,Math.min(1,a[i]))*32767;i16[i*2+1]=Math.max(-1,Math.min(1,c[i]))*32767;}
      o[n]={pico:+pk.toFixed(2),rms:+(10*Math.log10(s/fim)).toFixed(1),dur:+(fim/44100).toFixed(1),toques:t.length,falta,d:Buffer.from(i16.buffer).toString('base64')};}return o;})()`);
  for(const n in r){const d=Buffer.from(r[n].d,'base64'),h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+d.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(2,22);h.writeUInt32LE(44100,24);h.writeUInt32LE(176400,28);h.writeUInt16LE(4,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(d.length,40);fs.writeFileSync(path.join(D,n+'.wav'),Buffer.concat([h,d]));delete r[n].d;console.log('>> '+n+' '+JSON.stringify(r[n]));}
  app.quit();}).catch(e=>{console.log('>> ERRO '+e.stack);app.exit(1);});
