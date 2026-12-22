/* Passeio a pé pela prévia, com som. Um quadro por vez e luz direta: serve para andar e ouvir, a foto é que mostra o acabamento.
   Nenhum FPS é prometido aqui: a medida é da fase 5. */
import*as K from'../trecho/kit.js';import*as O from'../trecho/obra.js';import*as P from'../concept/planta.js';import*as C from'../concept/camadas.js';import*as X from'../trecho/colide.js';import*as I from'./dentro.js';import{som}from'./som.js';
const{T,V}=K,cl=(x,a,b)=>Math.min(b,Math.max(a,x));
const HORAS=[['dia','Manhã'],['noite','Noite'],['bruma','Névoa']],MARE=[[0,'maré média'],[.25,'maré alta'],[-.25,'maré baixa']];
const local=(c,u,v)=>{const x=u-c.u,y=v-c.v,s=Math.sin(c.ry),k=Math.cos(c.ry);return[x*k-y*s,x*s+y*k];};
const PRE=[...P.CASAS.filter(c=>c.antiga),{...P.ARMAZENS[1],id:'armazém'}];
export const casaEm=(u,v)=>PRE.find(c=>{const[x,z]=local(c,u,v);return Math.abs(x)<c.w/2&&Math.abs(z)<c.d/2;})?.id||null;
/* água mais perto: anéis em volta de quem ouve */export function beira(u,v){for(let r=.5;r<26;r+=r<4?.7:2)for(let i=0;i<12;i++){const a=i*Math.PI/6,x=u+Math.cos(a)*r,y=v+Math.sin(a)*r;if(C.agua(x,y).folga>.1)return[x,y,r];}return null;}
export async function passeio({E,rs,TEMPOS,W,H,inicio=[-3.2,47.5]}){
 X.carrega(await(await fetch('../dados/hoje.json')).json(),{solidos:O.SOLIDOS,vagas:O.VAGAS,portas:O.PORTAS});X.abre(I.DENTRO);
 /* pisa no lugar livre mais perto do pedido: assim ninguém nasce na água ou na parede */const livre=(u,v)=>{for(let r=0;r<9;r+=.25)for(let i=0;i<(r?16:1);i++){const a=i*Math.PI/8,x=u+Math.cos(a)*r,y=v+Math.sin(a)*r,h=X.piso(x,y);if(h!==null&&!X.barra(x,y,h)&&[[.4,0],[-.4,0],[0,.4],[0,-.4]].every(([p,q])=>X.piso(x+p,y+q)!==null))return{u:x,v:y,h};}throw Error('sem piso perto de '+u+' '+v);};
 const e=livre(...inicio),cam=new T.PerspectiveCamera(68,W/H,.12,2600),tecla={};let rumo=Math.atan2(-9,14),inc=-.02,h=0,m=0,mare=0,S=null,ult=null,sujo=1,oh=e.h,ant=performance.now(),pas=0,mudo=0,refaz=0,giro=0;
 const diz=document.createElement('div');diz.style.cssText='position:fixed;left:0;right:0;bottom:5vh;text-align:center;font:17px Georgia,serif;color:#e9e2d2;text-shadow:0 1px 5px #000,0 0 14px #000;pointer-events:none';document.body.append(diz);
 const escreve=()=>{diz.textContent=S?`${HORAS[h][1]}, ${MARE[m][1]}   ·   WASD anda   ·   Shift corre   ·   H hora   ·   M maré   ·   N som`:'Clique para entrar em Salmoura';};escreve();
 const olhos=()=>V(Math.sin(rumo)*Math.cos(inc),Math.sin(inc),Math.cos(rumo)*Math.cos(inc));
 E.cv.addEventListener('click',async()=>{E.cv.requestPointerLock?.()?.catch?.(()=>{});if(!S&&S!==0){S=0;try{const ac=new AudioContext();await ac.resume();S=await som(ac,{hora:HORAS[h][0]});S.beira=q=>beira(q[0],q[2]);S.mudo(mudo);}catch(x){console.error(x);S=null;diz.textContent='O som não abriu: '+x.message;return;}escreve();}});
 addEventListener('mousemove',q=>{if(document.pointerLockElement!==E.cv&&!q.buttons)return;rumo-=q.movementX*.0024;inc=cl(inc-q.movementY*.0022,-1.2,1.1);});
 addEventListener('keydown',q=>{const k=q.key.toLowerCase();if(tecla[k])return;tecla[k]=1;if(k==='h'){h=(h+1)%3;S&&S.hora(HORAS[h][0]);sujo=1;escreve();}if(k==='m'){m=(m+1)%3;escreve();}if(k==='n'&&S)S.mudo(mudo^=1);});addEventListener('keyup',q=>{delete tecla[q.key.toLowerCase()];});addEventListener('blur',()=>{for(const k in tecla)delete tecla[k];});
 const quadro=async()=>{const t=performance.now(),dt=Math.min(.25,(t-ant)/1000);ant=t;const fr=(tecla.w||tecla.arrowup?1:0)-(tecla.s||tecla.arrowdown?1:0),la=(tecla.d||tecla.arrowright?1:0)-(tecla.a||tecla.arrowleft?1:0),n=Math.hypot(fr,la);
  if(n){const v=(tecla.shift?5.4:2.5)*dt/n;X.anda(e,(Math.sin(rumo)*fr-Math.cos(rumo)*la)*v,(Math.cos(rumo)*fr+Math.sin(rumo)*la)*v);pas+=v;}
  oh+=(e.h-oh)*Math.min(1,dt*10);const alvo=MARE[m][0],d=cl(alvo-mare,-dt*.05,dt*.05);mare+=d;const corre=d?1:0;
  const casa=casaEm(e.u,e.v),o={...TEMPOS[HORAS[h][0]]};if(casa)Object.assign(o,{dentro:1,expo:h===1?2.6:2.9,luz:h===1?3:1.6,nevoaBaixa:0,nevoa:.003});
  cam.position.set(e.u,oh+1.66+.018*Math.sin(pas*4.2),e.v);cam.lookAt(cam.position.clone().add(olhos()));cam.updateMatrixWorld();
  /* a cena só se refaz quando muda de lugar, de casa, de hora ou de maré */const chave=[Math.round(e.u/4),Math.round(e.v/4),casa,h,Math.round(mare*40)].join();if(chave!==ult||sujo){ult=chave;sujo=0;K.MU.value=mare;const t2=performance.now();O.noite(o.noite);I.luzDia(o.noite?.02:1);K.monta(cam,{});o.sombra=1;giro=0;refaz=performance.now()-t2;}
  const L=O.LUZES.filter(l=>casa?l[4]===casa:!l[4]).map(l=>[Math.hypot(l[0]-e.u,l[1]-oh,l[2]-e.v)/Math.sqrt(l[3]),l]).sort((a,b)=>a[0]-b[0]).slice(0,rs.length);rs.forEach((l,i)=>{const q=L[i]?.[1];l.intensity=q?o.luz*q[3]:0;if(q)l.position.set(q[0],q[1]-.05,q[2]);});o.halos=L.map(([,q])=>[q[0],q[1],q[2],o.luz*q[3]]);
  /* dentro de casa seca não há espelho d’água para refazer */await E.foto(cam,1,{...o,semEspelho:casa&&casa!=='alagada'?1:giro++%3,direta:1,mare,tempo:t/1000,foco:V(Math.round(e.u/4)*4,3,Math.round(e.v/4)*4),raio:casa?14:46});E.mostra?.();
  if(S){const f=casa&&O.LUZES.filter(l=>l[4]===casa).sort((a,b)=>b[3]-a[3])[0];S.passo({p:cam.position.toArray(),d:olhos().toArray(),casa,fogo:f&&f[3]>.7?[f[0],f[1],f[2],Math.min(1,f[3]/2.6)]:null,agua:beira(e.u,e.v),corre});}
  window.EU={...e,casa,mare,hora:h,q:(window.EU?.q||0)+1,refaz,ms:performance.now()-t};requestAnimationFrame(quadro);};
 requestAnimationFrame(quadro);return{e,som:()=>S,vai(u,v,r=rumo){Object.assign(e,livre(u,v));oh=e.h;rumo=r;sujo=1;},hora(k){h=k;sujo=1;},mare(k){m=k;mare=MARE[k][0];sujo=1;}};}
