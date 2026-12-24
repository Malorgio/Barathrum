/* O logo vivo sobre os vídeos sem logo (prévia r15). Os tempos, o calor e o caminho são os aprovados em barathrum.html.
   A luz do lago vem de uma tabela de 62 miniaturas, uma por segundo (luz-do-lago.jpg, dos 16 aos 77 s): no jogo, a página aberta do disco não pode ler o vídeo. */
import{metal}from'./metal-r14.js';
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x);},GO=[[8.4,.8],[10.8,1],[13.2,.9],[15.6,.75]],FIM=37.25;
const esfria=t=>t<19.2?1:Math.pow(Math.max(0,1-(t-19.2)/15.6),.7);
const calor=t=>esfria(t)*(.17*ss(8.4,8.9,t)+.15*ss(9.2,10.7,t)*.5+.19*ss(10.8,11.3,t)+.10*ss(11.4,13.1,t)+.16*ss(13.2,13.7,t)+.13*ss(13.8,15.5,t)+.13*ss(15.55,16.1,t));
export async function logoVivo(cv,{intro,lago,onde}){
  const M=await metal(cv),tab=new Image();tab.src='luz-do-lago.jpg';await tab.decode();const am=document.createElement('canvas');am.width=256;am.height=160;const g=am.getContext('2d');
  const tira=(t,a)=>{const x=Math.min(61,Math.max(0,t-16)),i=Math.floor(x),f=x-i;for(const[k,o]of[[i,1],[Math.min(61,i+1),f]]){if(o<=0)continue;g.globalAlpha=a*o;g.drawImage(tab,(k%8)*64,(k>>3)*40,64,40,0,0,256,160);}};
  let W=0,H=0,op=0,fase='',relogio=0,ant=0,ultAm=-9,conta=0,custo=0,sai=0,tq=0;const L=performance;
  /* a tela do logo tem o tamanho do vídeo, com o mesmo corte (cover, 50% 20%) */
  const mede=()=>{const e=Math.max(innerWidth/2560,innerHeight/1600),w=2560*e,h=1600*e,d=Math.min(devicePixelRatio,3840/w);cv.style.cssText=`position:fixed;pointer-events:none;z-index:2;width:${w}px;height:${h}px;left:${(innerWidth-w)*.5}px;top:${(innerHeight-h)*.2}px`;W=cv.width=Math.round(w*d);H=cv.height=Math.round(h*d);ant=0;};mede();addEventListener('resize',mede);
  const desenha=(t,T,o,la)=>{const sobe=ss(13.3,15.6,t),perto=.94+.06*Math.min(1,Math.max(0,(t-6.2)/7)),go=GO.reduce((s,[a,f])=>s+(t>=a?f*Math.exp(-(t-a)*3.4)*ss(a,a+.05,t):0),0),q=calor(t),lg=ss(13.2,15.6,t);
    if(lg>0&&Math.abs(T-ultAm)>.12){ultAm=T;tira(la==null?t:FIM+la,1);if(la>38.5)tira(FIM-(40-la),(la-38.5)/1.5);g.globalAlpha=1;M.ambiente(am);}
    /* frio e parado, só a faixa do nome precisa de conta */M.faixa(q<.02&&sobe===1?[0,.06,1,.36]:null);
    M.desenha({cx:W/2,cy:H*(.5-.29*sobe),larg:W*(.80*perto*(1-sobe)+.72*sobe),t:T,calor:q,op:o*ss(6.2,7.8,t),lago:lg,golpe:go});};
  const anda=()=>{requestAnimationFrame(anda);const n=L.now(),E=onde();/* 'intro', 'lago' ou '' */if(document.hidden)return;
    if(E!==fase){/* pulo: o nome se apaga onde está e volta frio no lugar dele */if(E==='lago'&&fase==='intro'&&intro.currentTime<36){op=0;sai=.3;tq=intro.currentTime;}if(E==='lago'&&fase!=='intro')op=0;if(E==='intro')op=1;if(!E)op=0;fase=E;if(!E){cv.style.visibility='hidden';return;}cv.style.visibility='visible';ant=0;}
    if(!E||E==='lago'&&n-ant<30)return;const dt=Math.min(.1,ant?(n-ant)/1000:0);ant=n;op=Math.min(1,op+dt/.7);
    const a=L.now();if(E==='intro'){const t=intro.currentTime;relogio=t;desenha(t,t,1,null);}else if(sai>0){sai-=dt;op=0;desenha(tq,tq,Math.max(0,sai/.3),null);}else{relogio=(Math.max(FIM,relogio)+dt);if(relogio>3600)relogio=FIM;desenha(FIM+1,relogio,op,lago.currentTime);}
    conta++;custo+=(L.now()-a-custo)*.05;};
  requestAnimationFrame(anda);
  return{get estado(){return{fase,op:+op.toFixed(2),relogio:+relogio.toFixed(2),W,H,conta,custo:+custo.toFixed(2)};},
    /* custo com a placa incluída, em ms por quadro */mede(t=60,k=40){const gl=cv.getContext('webgl2'),p=new Uint8Array(4),f=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p);desenha(t,t,1,t>FIM?2:null);f();const a=L.now();for(let i=0;i<k;i++){desenha(t,t+i*.001,1,t>FIM?2:null);f();}return+((L.now()-a)/k).toFixed(2);}};
}
