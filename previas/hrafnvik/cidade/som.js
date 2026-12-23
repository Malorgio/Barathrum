/* Só sons gravados que já estão no jogo (CC0, em assets/sons/creditos.json). Começa no primeiro clique ou tecla.
 Faltam gravações: sino de madeira, martelo, machado e fogo. Ficam mudos até haver arquivo licenciado; o aviso escrito da Boca não depende deles */
import*as P from'../concept/planta.js';import*as G from'./gente.js';import*as M from'./medidas.js';
let A=null,mar=null,filtro=null,B={},prox=3;const D='../../../assets/sons/';
const le=async n=>{B[n]=await A.decodeAudioData(await(await fetch(D+n+'.m4a')).arrayBuffer());};
export async function liga(){if(A)return;A=new AudioContext();filtro=A.createBiquadFilter();filtro.type='lowpass';filtro.frequency.value=9000;filtro.connect(A.destination);await Promise.all(['margem','rochedo1','corvo1','corvo2','corvos1','tabua1','tabua2'].map(le));
 mar=['margem','rochedo1'].map(n=>{const s=A.createBufferSource(),g=A.createGain();s.buffer=B[n];s.loop=true;g.gain.value=0;s.connect(g).connect(filtro);s.start();return g;});}
const toca=(n,x,y,z,v)=>{const s=A.createBufferSource(),p=A.createPanner(),g=A.createGain();s.buffer=B[n];s.playbackRate.value=.92+Math.random()*.16;p.panningModel='equalpower';p.refDistance=7;p.rolloffFactor=1.1;p.positionX.value=x;p.positionY.value=y;p.positionZ.value=z;g.gain.value=v;s.connect(g).connect(p).connect(filtro);s.start();};
export const porta=(x,y,z)=>{if(mar)toca(Math.random()<.5?'tabua1':'tabua2',x,y,z,.7);};
export function passo(dt,p,yaw,dentro){if(!mar)return;const L=A.listener,b=G.EST.h==='boca',t=G.EST.t;if(L.positionX){L.positionX.value=p.x;L.positionY.value=p.y;L.positionZ.value=p.z;L.forwardX.value=-Math.sin(yaw);L.forwardZ.value=-Math.cos(yaw);L.forwardY.value=0;}
 const d=Math.max(0,P.beira(p.x)-p.z),a=A.currentTime,ab=dentro?.35:1,k=b?.45:1;mar[0].gain.setTargetAtTime(.55*Math.exp(-(d+Math.max(0,p.y-4))/26)*ab*k,a,1.2);mar[1].gain.setTargetAtTime((.10+.10*Math.exp(-d/60))*ab*k,a,1.2);filtro.frequency.setTargetAtTime(b?320:dentro?900:9000,a,b?2.2:.4);
 /* corvos são o relógio: muitos de dia, poucos à noite, nenhum na Boca depois de 6 s */
 prox-=dt;if(prox<0){const h=G.EST.h;prox=h==='dia'?3+Math.random()*7:h==='tarde'?2+Math.random()*5:18+Math.random()*22;if(!b||t<4){const s=Math.random()<.65?[M.SV.X,M.SV.y+22,M.SV.Z]:[p.x+Math.random()*60-30,p.y+16,p.z-20];toca(h!=='noite'&&Math.random()<.25?'corvos1':Math.random()<.5?'corvo1':'corvo2',s[0]+Math.random()*16-8,s[1],s[2]+Math.random()*16-8,.8);}}}
