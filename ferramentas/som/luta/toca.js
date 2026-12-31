/* Roda src/v8/89zz3e-musica-da-luta.js fora do jogo, com um relógio de mentira, e anota cada toque que ele manda ao áudio.
   Uso: node toca.js roteiro.json saida.json   (roteiro: {seg, passo, semente, cenas:[{t, js}]}; js mexe em J: player, enemies, V8, settings) */
const fs=require('fs'),path=require('path'),vm=require('vm');const[,,ROT,SAI]=process.argv,Q=JSON.parse(fs.readFileSync(ROT,'utf8')),RAIZ=path.join(__dirname,'../../..');
let se=Q.semente||7;const rnd=()=>{se=(se*1664525+1013904223)%4294967296;return se/4294967296;};
const dur=JSON.parse(fs.readFileSync(path.join(__dirname,'duracao.json'),'utf8')),ev=[];let agora=0,id=0;
/* AudioParam: guarda a lista de mudanças */
class P{constructor(v){this.v=v;this.L=[];}get value(){return this.v;}set value(x){this.v=x;this.L.push(['v',agora,x]);}setValueAtTime(x,t){this.v=x;this.L.push(['v',t,x]);return this;}linearRampToValueAtTime(x,t){this.v=x;this.L.push(['l',t,x]);return this;}setTargetAtTime(x,t,k){this.v=x;this.L.push(['e',t,x,k]);return this;}cancelScheduledValues(t){this.L.push(['c',Math.max(t,agora)]);return this;}cancelAndHoldAtTime(t){this.L.push(['h',t]);return this;}}
class N{constructor(t){this.tipo=t;this.id=id++;this.para=[];nos.push(this);}connect(d){this.para.push(d.id);return d;}disconnect(){}}
const nos=[],fontes=[];const no=(t,o)=>Object.assign(new N(t),o);
const ac={state:'running',sampleRate:44100,get currentTime(){return agora;},destination:no('saida',{}),createGain:()=>no('ganho',{gain:new P(1)}),createBiquadFilter:()=>no('filtro',{frequency:new P(350),Q:new P(1),gain:new P(0),type:''}),createStereoPanner:()=>no('lado',{pan:new P(0)}),
  createBufferSource(){const s=no('fonte',{playbackRate:new P(1),buffer:null,ini:null,fim:null});s.start=(t=agora,de=0)=>{s.ini=t;s.de=de;fontes.push(s);};s.stop=(t=agora)=>{if(s.ini===null)throw Error('stop antes de start');s.fim=Math.min(s.fim??1e9,Math.max(t,agora));};return s;},
  decodeAudioData:async u=>{const n=Buffer.from(u).toString();if(!dur[n])throw Error('sem gravação '+n);return{nome:n,duration:dur[n]};}};
const eco=no('eco',{gain:new P(.2)}),buf=n=>({nome:n,duration:dur[n]});
const J={player:{pos:{x:0,y:0,z:0},hp:100,maxHp:100,atkT:0,hurtT:0,dead:false,zone:'vila'},enemies:[],settings:{volume:.85},V8:{duck:0,calaT:0,ecoDe:()=>eco,abreSom:b=>b,console:{C:{},diz:s=>avisos.push(s)},trilha:{para(){J.calou=(J.calou||0)+1;}},musicaRara:{toca:null,para(){}}}},avisos=[];
const pac=new Proxy({},{get:(o,k)=>Buffer.from(String(k)).toString('base64')});
const ctx={...J,audioCtx:ac,realAudio:{ready:true,buffers:{armaMetalGrave1:buf('armaMetalGrave1'),armaMetalGrave2:buf('armaMetalGrave2')}},started:true,SOM_ANTIGO:false,narration:null,__pacote:async()=>pac,atob:s=>Buffer.from(s,'base64').toString('latin1'),localStorage:{getItem:()=>null,setItem(){}},console,Math:Object.assign({},Object.fromEntries(Object.getOwnPropertyNames(Math).map(k=>[k,Math[k]])),{random:rnd}),updateAmbient:()=>{},J};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(RAIZ,'src/v8/89zz3e-musica-da-luta.js'),'utf8'),ctx);
(async()=>{const passo=Q.passo||1/30,cenas=[...Q.cenas],L=J.V8.musicaLuta,log=[];let ant='';for(let i=0;agora<Q.seg;i++){while(cenas.length&&cenas[0].t<=agora)vm.runInContext(cenas.shift().js,ctx);const p=Q.trava&&agora>Q.trava[0]&&!Q.travou?(Q.travou=1,Q.trava[1]):passo;agora+=p;vm.runInContext('updateAmbient('+p+')',ctx);await new Promise(r=>setImmediate(r));for(const s of fontes)if(!s.acabou&&agora>Math.min(s.fim??1e9,s.ini+(s.buffer.duration-s.de)/s.playbackRate.v)){s.acabou=1;s.onended&&s.onended();}
    const e=[L.toca,L.nivel,L.fim].join();if(e!==ant){ant=e;log.push([+agora.toFixed(2),L.toca,L.nivel,L.fim]);}}
  if(SAI)fs.writeFileSync(SAI,JSON.stringify({seg:Q.seg,nos:nos.map(n=>({id:n.id,tipo:n.tipo,para:n.para,...(n.tipo!=='filtro'&&n.gain&&{g:n.gain.L}),...(n.frequency&&{f:n.frequency.v,ft:n.type,q:n.Q.v,db:n.gain.v}),...(n.pan&&{p:n.pan.v}),...(n.tipo==='fonte'&&n.ini!==null&&{b:n.buffer.nome,r:n.playbackRate.v,ini:n.ini,de:n.de,fim:n.fim})}))}));
  let mx=0;const pts=fontes.flatMap(s=>[[s.ini,1],[Math.min(s.fim??1e9,s.ini+(s.buffer.duration-s.de)/s.playbackRate.v),-1]]).sort((a,b)=>a[0]-b[0]);let n=0;for(const q of pts)mx=Math.max(mx,n+=q[1]);
  console.log(JSON.stringify({log,toques:fontes.length,juntas:mx,atrasos:L.atrasos,erro:L.erro,calou:J.calou,avisos}));})();
