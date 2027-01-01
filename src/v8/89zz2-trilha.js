/* ---------- V8.89zz2 — A TRILHA ----------
   Ordem de Felipe, 25/12/2026: a trilha "inicia sem chamar atenção, embala e depois dá lugar ao som natural"; e outra, dramática, quando o encontro começa.
   Mundo: cinco passagens curtas de orquestra gravada (previas/trilha). Toca uma, e o vale fica minutos só com vento, água e bicho. Nunca repete a última.
   Luta: três camadas do mesmo tamanho, sempre em fase. A ameaça traz a primeira, o golpe a segunda, o chefe a terceira; no fim, uma batida e a sala apaga.
   Cada peça só entra na memória para tocar, e sai depois. */
{
  const LC=38.4,PAD=.5,{ss,clamp}=V8,buf={},indo={},T=V8.trilha={modo:'mundo',nivel:0,toca:null,falta:5,ultima:'',tocadas:[],erro:''};let bus=null;
  const vol=()=>(settings.musica??.8)*settings.volume;
  const pega=n=>buf[n]?Promise.resolve(buf[n]):indo[n]||(indo[n]=(async()=>{try{const P=await __pacote('trilha-'+n),s=atob(P[n]),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);return buf[n]=await audioCtx.decodeAudioData(u.buffer);}catch(e){T.erro=n+': '+e.message;console.warn('trilha '+T.erro);return null;}finally{delete indo[n];}})());
  const abre=()=>{if(!bus){bus=audioCtx.createGain();if(!SOM_ANTIGO)bus.bus='musica';bus.gain.value=0;bus.connect(audioCtx.destination);}return bus;};
  const fio=(b,v,de=0,laco=false,quando=0)=>{const s=audioCtx.createBufferSource(),g=audioCtx.createGain();s.buffer=b;g.gain.value=v;if(laco){s.loop=true;s.loopStart=PAD;s.loopEnd=PAD+LC;}s.connect(g).connect(abre());s.start(quando,de);return{s,g,para(d){const a=g.gain;if(a.cancelAndHoldAtTime)a.cancelAndHoldAtTime(audioCtx.currentTime);else a.cancelScheduledValues(audioCtx.currentTime);g.gain.setTargetAtTime(0,audioCtx.currentTime,d/3);try{s.stop(audioCtx.currentTime+d*2);}catch(e){}}};};

  /* ---- o mundo ---- */
  const escolhe=()=>{const h=dayCycle.hour,te=V8.terras?V8.terras(player.pos.x,player.pos.z):{},P={e1:1,e2:1,e3:.5,e4:.6,e5:.4};
    if(!T.tocadas.length)return'e1';/* a primeira lembra o tema da abertura */if(h<5||h>20){P.e5=2.2;P.e3=1.2;P.e4=0;P.e1=.6;}else if(h<9){P.e4=2.4;}else if(h>16.5)P.e2=2;if(te.gelo>.4||te.cinza>.4){P.e3=3;P.e4*=.3;}
    for(const n of T.tocadas.slice(-2))P[n]=0;let s=0;for(const n in P)s+=P[n];let r=Math.random()*s;for(const n in P)if((r-=P[n])<=0&&P[n])return n;return'e3';};
  let mundo=null,pede=false;const sossega=(a,b)=>{T.falta=a+Math.random()*(b-a);};
  const comeca=async()=>{if(pede||mundo)return;pede=true;const n=escolhe(),b=await pega(n);pede=false;if(!b){sossega(60,90);return;}if(T.modo!=='mundo'||T.soMundo&&(P[0]>0||V8.musicaRara&&V8.musicaRara.toca||V8.trilhaLugar&&V8.trilhaLugar.toca)){sossega(60,90);return;}T.toca=T.ultima=n;T.tocadas.push(n);const m=mundo=fio(b,0),t=audioCtx.currentTime,V=T.soMundo?T.volume:.55;/* chega como quem já estava ali, e vai embora antes de a peça acabar */if(T.soMundo){const sobe=new Float32Array(33),cai=new Float32Array(33);for(let i=0;i<33;i++){sobe[i]=V*Math.pow(i/32,1.7);cai[i]=V*Math.pow(1-i/32,1.7);}m.g.gain.setValueCurveAtTime(sobe,t,11);m.g.gain.setValueCurveAtTime(cai,t+b.duration-15,14.8);}else{m.g.gain.setValueAtTime(0,t);m.g.gain.linearRampToValueAtTime(V,t+7);}m.s.onended=()=>{if(mundo===m){mundo=null;T.toca=null;sossega(150,330);}delete buf[n];};};

  /* ---- a luta ---- */
  let cam=null,t0=0,calmo=0,livre=0,abrindo=false;
  const perigo=()=>{let q=0,perto=0,chefe=0;if(player.dead)return[0,0];for(const e of enemies){if(e.dead||e.gone||e.zone!==player.zone||e.animal&&!/lobo|urso|javali|cão|cao/i.test((e.name||'')+(e.kind||'')))continue;const d=Math.hypot(e.pos.x-player.pos.x,e.pos.z-player.pos.z);
      if(d>(e.boss?55:36)||!(e.state==='chase'||e.alert>=1.5||e.atkT>0||e.slamT>0))continue;q+=1;if(d<11)perto=1;if(e.boss)chefe=1;}
    if(!q)return[0,0];return[clamp(.34+(q-1)*.12+perto*.30+(player.atkT>0||player.hurtT>0||player.blocking?.12:0),0,.84)*(chefe?.6:1)+(chefe?.45:0),chefe];};
  const camada=async(n,i)=>{const b=await pega(n);if(!b||!cam||cam[i])return;const ag=audioCtx.currentTime+.05;if(!t0)t0=ag;cam[i]=fio(b,0,PAD+(ag-t0)%LC,true,ag);};
  const luta=async()=>{if(cam||abrindo)return;abrindo=true;T.modo='luta';if(mundo){mundo.para(2);mundo=null;T.toca=null;}cam=[];t0=0;await camada('c1',0);await camada('c2',1);abrindo=false;};
  const acaba=async venceu=>{const c=cam;cam=null;T.modo='mundo';for(const k of c||[])if(k)k.para(venceu?1.6:4);sossega(110,220);livre=90;if(venceu&&c&&c[0]){const b=await pega('c4');if(b)fio(b,.6);}};
  let tq=0,P=[0,0],forte=0,forteC=0;
  /* 28/12, à noite (Felipe sentiu falta): a passagem calma do mundo voltou; as camadas de luta continuam fora. Uma música por vez: se a rara toca, esta espera */
  T.volume=.4;T.para=()=>{if(mundo){const m=mundo;mundo=null;T.toca=null;m.para(2.5);delete buf[T.ultima];sossega(120,240);}};T.ja=()=>{T.falta=0;};
  const soMundo=dt=>{const M=V8.musicaRara,ru=P[0]>0||V8.duck>.15;if(ru){T.para();T.falta=Math.max(T.falta,70);return;}if(M&&M.toca){T.para();T.falta=Math.max(T.falta,150);return;}if(player.dead){T.para();return;}if(!mundo&&!pede&&!V8.pausa&&(T.falta-=dt)<=0)comeca();};
  V8.tickTrilha=dt=>{if(!audioCtx||!started||audioCtx.state!=='running')return;abre();bus.gain.value+=(vol()*(V8.pausa?.35:1)*(narration&&narration.active?.3:1)*(V8.calaT>0?.05:1)-bus.gain.value)*Math.min(1,dt*3);
    if(vol()<=.001){return;}tq-=dt;if(tq<=0){tq=.25;P=perigo();}if(T.soMundo)return soMundo(dt);
    if(P[0]>0){calmo=0;if(T.modo==='mundo')luta();}else if(T.modo==='luta')calmo+=dt;
    T.nivel+=(P[0]-T.nivel)*Math.min(1,dt*(P[0]>T.nivel?1.1:.22));if(T.modo==='luta'){forte=Math.max(forte,T.nivel);
      if(cam){const n=T.nivel,a=audioCtx.currentTime,G=[.62*ss(.02,.25,n),.62*ss(.42,.72,n),P[1]||forteC?.60*ss(.60,.80,n):0];forteC=P[1]||P[0]<=0&&forteC;if(P[1]&&!cam[2]&&!indo.c3)camada('c3',2);cam.forEach((k,i)=>k&&k.g.gain.setTargetAtTime(G[i],a,.35));}
      if(!abrindo&&(calmo>5||player.dead)){acaba(forte>.55&&!player.dead);forte=forteC=0;calmo=0;}}
    else{if(livre>0&&(livre-=dt)<=0)for(const n of['c1','c2','c3','c4'])delete buf[n];if(!mundo&&!pede&&!V8.pausa&&(T.falta-=dt)<=0)comeca();}};
  T.luta=perigo;T.estado=()=>({modo:T.modo,nivel:+T.nivel.toFixed(2),toca:T.toca,falta:Math.round(T.falta),camadas:cam?cam.map(k=>k?+k.g.gain.value.toFixed(2):null):null,buf:Object.keys(buf),erro:T.erro});
  const _ua=updateAmbient;updateAmbient=function(dt){_ua(dt);V8.tickTrilha(dt);};
}
