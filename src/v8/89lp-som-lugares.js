/* ---------- O SOM DA VINHA DE AURELIA E DA EUROPA ESQUECIDA ----------
   Só gravações que o jogo já tinha (Freesound, docs/CREDITOS.md). Laço: água, cais, brasa. Avulso: madeira que range, gota, bolha do brejo.
   Ofício não soa: esses lugares ainda não têm quem trabalhe. */
{
  const E=V8.europa,AU=V8.aurelia,ss=V8.ss,H=Math.hypot,A=Math.random,LA={},S=E.som={laco:{},n:{}};
  const p=(l,x,z)=>{const P=E.de[l];return[P.x+x,P.z+z];},v=(a,b)=>AU.mundo(a,b);
  /* gravação, lugar, longe, perto, volume */
  const LACO=[['margem',p('lacustre',3,10),95,22,.20],['pier1',p('lacustre',9,29),34,6,.16],['margem',p('oratorio',24,0),70,14,.15],['fornalha',p('casaturfa',0,4),13,2.5,.13],['fonte',v(-214,-60),24,4,.13]];
  /* gravação, lugar, alcance, espera, opções */
  const SOLTO=[['corda',p('torre',-2,2),42,13,{v:.26,rate:.72}],['guincho',p('torre',-2,2),46,37,{v:.14,rate:.6}],['tabua',p('horreos',4,-6),34,16,{v:.18,rate:.7}],['tabua',p('igreja',-3.7,0),36,12,{v:.24,rate:.62}],
    ['corda',p('oratorio',-3.2,-6.2),24,19,{v:.18,rate:.9}],['corda',p('lacustre',14,10),40,11,{v:.22,rate:.8}],['bolhas',p('turfa',9,-1),26,9,{v:.24,rate:.7}],['bolhas',p('turfa',-8,7),30,14,{v:.18,rate:.6}],
    ['galho',p('stecci',-6,-8),40,24,{v:.16}],['tabua',p('kulla',.1,4),30,21,{v:.18,rate:.66}],['ferroFundo',p('anel',0,-10),70,46,{v:.12,rate:.45}],
    ['gotaMina',v(-193,84),14,5,{v:.26}],['tabua',v(-226,96),28,17,{v:.18,rate:.75}],['galho',v(-190,12),30,23,{v:.16}]].map(q=>({q,t:2+A()*q[3]}));
  const laco=(i,n,alvo)=>{S.laco[n+i]=+alvo.toFixed(3);const L=LA[i]||(LA[i]={});if(!L.g){if(alvo<=.002||typeof audioCtx==='undefined'||!audioCtx||!realAudio.ready||!started)return;const b=realAudio.buffers[n]||realAudio.buffers[n+'1'];if(!b){S.falta=n;return;}
      const s=audioCtx.createBufferSource();s.buffer=V8.semEmenda(b);s.loop=true;L.g=audioCtx.createGain();L.g.gain.value=0;s.connect(L.g);L.g.connect(ambMaster||audioCtx.destination);s.start(0,A()*s.buffer.duration*.8);}
    L.g.gain.setTargetAtTime(alvo,audioCtx.currentTime,.5);};
  const passando=()=>{const e=document.getElementById('pas');return!!e&&e.classList.contains('on');},cala=()=>LACO.forEach((q,i)=>{if(S.laco[q[0]+i])laco(i,q[0],0);});setInterval(()=>{if(passando())cala();},250);
  let ac=0;const _t=V8.tickWorld;V8.tickWorld=function(dt){_t(dt);if((ac+=dt)<.25||passando())return;const q=ac;ac=0;if(player.zone!=='vila')return cala();const x=player.pos.x,z=player.pos.z;
    LACO.forEach(([n,c,longe,perto,vol],i)=>{const d=H(x-c[0],z-c[1]);if(d<longe||S.laco[n+i])laco(i,n,vol*ss(longe,perto,d));});
    for(const e of SOLTO){const[n,c,al,w,o]=e.q;if(H(x-c[0],z-c[1])>al)continue;if((e.t-=q)<=0){e.t=w*(.75+A()*.5);if(V8.som(n,c[0],c[1],{ref:6,max:al+8,...o}))S.n[n]=(S.n[n]||0)+1;}}};
}
