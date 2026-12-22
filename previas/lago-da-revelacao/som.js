/* Som do lago em camadas, só gravação (assets/sons, créditos em docs/CREDITOS.md). Cada camada tem lugar no mundo, volume por hora e passagem longa.
   O laço não se ouve: duas leituras da mesma gravação, em pontos sorteados, que se cruzam por seis segundos. Faltam gravações de chuva, trovão e vento em pinheiro: a tempestade fica sem elas até haver, nada é fingido. */
const DIR=new URL('../../assets/sons/',import.meta.url).href;
/* fundo: arquivo, corte de agudo (Hz), lugar [x,y,z] ou nada, alcance em metros */
const FUNDO={agua:['margem',9000,'beira',7],vaga:['praia1',5200,'beira',12],rocha:['rochedo1',3800,[22,1,-62],26],vento:['ventodeserto1',900],alto:['ventodeserto1',2600,[0,16,-30],40],quieto:['naveSilencio',700]};
const N={agua:0,vaga:0,rocha:0,vento:0,alto:0,quieto:0,corvo:0,coruja:0,sino:0,tabua:0,rajada:0};
/* volume de cada camada por hora */
export const MESA={madrugada:{agua:.50,vento:.07,quieto:.10,corvo:.5,sino:.5,tabua:.5},dia:{agua:.55,vento:.13,alto:.10,corvo:.8,tabua:.6},tarde:{agua:.45,vento:.08,alto:.05,quieto:.05,corvo:.6,sino:.4,tabua:.5},
 noite:{agua:.30,vento:.04,quieto:.14,coruja:.6,tabua:.5},tempestade:{agua:.35,vaga:1.5,rocha:1.3,vento:.8,alto:.8,tabua:1,rajada:.9},nevoa:{agua:.26,vento:.02,quieto:.16,corvo:.25,sino:.7,tabua:.7},inverno:{agua:.10,vento:.12,alto:.04,quieto:.14,corvo:.35,tabua:.4}};
for(const k in MESA)MESA[k]={...N,...MESA[k]};
export async function som({cam,hora,beira,ac=new AudioContext()}){
 const saida=ac.createGain(),lim=ac.createDynamicsCompressor(),abafa=ac.createBiquadFilter();abafa.type='lowpass';abafa.frequency.value=16000;saida.gain.value=0;abafa.connect(saida);saida.connect(lim);lim.connect(ac.destination);
 const B={},abre=async n=>B[n]??=await ac.decodeAudioData(await(await fetch(DIR+n+'.m4a')).arrayBuffer());
 await Promise.all(['margem','praia1','rochedo1','ventodeserto1','naveSilencio','rajadadeserto1','corvo1','corvo2','corvos1','coruja1','coruja2','sinoIgreja1','sinoIgreja2','tabua1','tabua2','torce1','splash1','submerso'].map(abre));
 const lugar=(p,al)=>{const o=ac.createPanner();o.panningModel='HRTF';o.distanceModel='inverse';o.refDistance=al;o.rolloffFactor=1.1;if(p)[o.positionX.value,o.positionY.value,o.positionZ.value]=p;return o;};
 /* cada gravação de fundo é trazida à mesma altura (-20 dB), para a mesa valer o que diz */
 const altura=b=>{const d=b.getChannelData(0);let q=0,n=0;for(let i=0;i<d.length;i+=7){q+=d[i]*d[i];n++;}return Math.min(12,.1/Math.max(1e-4,Math.sqrt(q/n)));};
 const F={},X=6;for(const k in FUNDO){const[n,hz,p,al]=FUNDO[k],g=ac.createGain(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=hz;g.gain.value=0;f.connect(g);let pn=null;if(p){pn=lugar(Array.isArray(p)?p:null,al);g.connect(pn);pn.connect(abafa);}else g.connect(abafa);F[k]={g,f,pn,b:B[n],al:altura(B[n]),beira:p==='beira',prox:0};}
 /* uma leitura: começa num ponto sorteado, entra e sai devagar */
 const le=(c,t)=>{const s=ac.createBufferSource(),e=ac.createGain(),L=c.b.duration,x=Math.min(X,L*.3),d=Math.min(L-.1,18+Math.random()*16);s.buffer=c.b;s.playbackRate.value=.97+Math.random()*.06;const cv=v=>Float32Array.from({length:33},(_,i)=>Math.sin((v?i:32-i)/32*Math.PI/2));e.gain.setValueCurveAtTime(cv(1),t,x);e.gain.setValueCurveAtTime(cv(0),t+d-x-.05,x);s.connect(e);e.connect(c.f);s.start(t,Math.random()*Math.max(0,L-d*1.05),d);c.prox=t+d-x-.05;};
 const toca=(n,p,v,al=8,vel=1,hz=0)=>{const s=ac.createBufferSource(),g=ac.createGain(),o=lugar(p,al);s.buffer=B[n];s.playbackRate.value=vel*(.96+Math.random()*.08);g.gain.value=v;s.connect(g);if(hz){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=hz;g.connect(f);f.connect(o);}else g.connect(o);o.connect(abafa);s.start();log.push([+ac.currentTime.toFixed(1),n]);if(log.length>60)log.shift();};
 const log=[],de=(...a)=>a[Math.random()*a.length|0],esp={corvo:5,coruja:9,sino:24,tabua:4,rajada:3},ritmo={corvo:[14,26],coruja:[18,30],sino:[70,80],tabua:[7,15],rajada:[12,14]},V={...N};let cala=0;
 const faz={corvo:v=>toca(de('corvo1','corvo2','corvo1','corvos1'),de([11.5,3,-24],[29,18,-76],[-34,14,-52]),v,9),coruja:v=>toca(de('coruja1','coruja2'),de([-30,9,-30],[34,10,-14]),v,12),sino:v=>toca(de('sinoIgreja1','sinoIgreja2'),[60,12,150],v*.5,40,.86,900),tabua:v=>toca(de('tabua1','tabua2','tabua1','torce1'),[10+Math.random()*2,.8,-12-Math.random()*12],v*.5,5,.85),rajada:v=>toca('rajadadeserto1',[-20+Math.random()*40,14,-30],v,26)};
 const api={ac,saida,F,V,log,toca,evento(q,x,z,m){if(q==='peixe')toca('splash1',[x,0,z],.30,6,1.5,3200);if(q==='perturba'){cala=26;toca('submerso',[-20,0,-60],.55,30,.6,260);}},
  /* clarão sem trovão gravado fica mudo */
  anda(dt){const t=ac.currentTime,p=cam.position,l=ac.listener,q=cam.matrixWorld.elements;if(l.positionX){l.positionX.value=p.x;l.positionY.value=p.y;l.positionZ.value=p.z;l.forwardX.value=-q[8];l.forwardY.value=-q[9];l.forwardZ.value=-q[10];l.upX.value=0;l.upY.value=1;l.upZ.value=0;}
   const M=MESA[hora()],k=1-Math.exp(-dt/3.2);cala=Math.max(0,cala-dt);for(const n in V)V[n]+=(M[n]-V[n])*k;/* algo passou: os bichos calam */
   for(const n in F){const c=F[n];if(t>=c.prox-.25&&(V[n]>.004||M[n]>0))le(c,Math.max(t,c.prox));c.g.gain.setTargetAtTime(c.al*V[n]*(n==='quieto'||!cala?1:.55),t,.4);if(c.beira){const b=beira(p);c.pn.positionX.setTargetAtTime(b[0],t,.3);c.pn.positionY.value=0;c.pn.positionZ.setTargetAtTime(b[1],t,.3);}}
   for(const n in esp){if(cala&&n!=='tabua')continue;if((esp[n]-=dt)<0){const[a,b]=ritmo[n];esp[n]=a+Math.random()*b;if(V[n]>.08)faz[n](V[n]);}}
   abafa.frequency.setTargetAtTime(hora()==='nevoa'?2400:16000,t,2.5);},
  liga(v=1,d=4){ac.resume();saida.gain.cancelScheduledValues(ac.currentTime);saida.gain.setTargetAtTime(v,ac.currentTime,d/3);}};api.alturas=Object.fromEntries(Object.entries(F).map(([k,c])=>[k,+c.al.toFixed(2)]));return api;}
