/* ---------- VILA DO NEVOEIRO: O SOM ----------
   Só gravações que o jogo já tinha (Freesound CC0, docs/CREDITOS.md); nada baixado, nada sintetizado.
   Laço: a nascente do lavadouro, a forja baixa e o salão da estalagem à noite. O ofício só soa com quem trabalha ali.
   O sino do mosteiro bate as cinco horas da casa; com névoa, o ferro da portaria responde de hora em hora. */
nevoeiroSom:{
  const {ss}=V8,S=V8.nevoeiro;if(!S||!S.gente){console.warn('som sem vila');break nevoeiroSom;}
  const [OX,,OZ]=S.O,PL=S.P,hyp=Math.hypot,A=Math.random,E=S.som={laco:{},n:{}},LA={},casa=id=>PL.CASAS.find(c=>c.id===id).c;
  const laco=(n,alvo,rate=1)=>{E.laco[n]=+alvo.toFixed(3);const L=LA[n]||(LA[n]={});if(!L.g){if(alvo<=.002||typeof audioCtx==='undefined'||!audioCtx||!realAudio.ready||!started)return;const b=realAudio.buffers[n]||realAudio.buffers[n+'1'];if(!b)return;const s=audioCtx.createBufferSource();s.buffer=V8.semEmenda(b);s.loop=true;s.playbackRate.value=rate;
      L.g=audioCtx.createGain();L.g.gain.value=0;s.connect(L.g);L.g.connect(ambMaster||audioCtx.destination);s.start(0,A()*s.buffer.duration*.8);}
    L.g.gain.setTargetAtTime(alvo,audioCtx.currentTime,.5);};
  const passando=()=>{const e=document.getElementById('pas');return!!e&&e.classList.contains('on');},cala=()=>{for(const n in LA)if(E.laco[n])laco(n,0);};setInterval(()=>{if(passando())cala();},250);
  const toca=(n,x,z,o)=>{const ok=V8.som(n,OX+x,OZ+z,o);if(ok)E.n[n]=(E.n[n]||0)+1;return ok;};
  const LAV=casa('lavadouro'),FER=casa('ferrador'),EST=casa('estalagem'),TORRE=PL.doM(3.5,0),PORT=[58.5,127];
  const OF={nvdamiao:['bigorna',4.2,{v:.5,rate:1.08,ref:6,max:65}],nvleonel:['tabua',7,{v:.3,rate:1.1}],nvgraca:['torce',6,{v:.34}],nvevaristo:['amolar',7,{v:.22,rate:.8}],nvgoncalo:['casco',13,{v:.24}]},ESP={};
  const SOL=[['cavalo',-22.4,-69.8,40,19,{v:.34}],['casco',-22.4,-66,30,23,{v:.2}],['cavalo',37,-87,38,27,{v:.3,rate:.94}],['galinha',-9,-68,30,14,{v:.24,dia:1}],['ovelha',-110,-22,60,31,{v:.24,ref:9,dia:1}],['fole',FER[0],FER[1],24,5.5,{v:.24,quem:'nvdamiao'}],['tabua',EST[0],EST[1],24,17,{v:.18,rate:.7}],['corrente',-133,1.2,18,15,{v:.18,rate:.9}]].map(q=>({q,t:1+A()*q[4]}));
  /* ---- as horas da casa ---- */
  const HORAS=[5.5,9,12,18,20.5],bat=[];let ha=null;
  const nevoa=()=>weather.kind==='nevoa'&&weather.cur.fog>.0105;
  const relogio=q=>{const h=dayCycle.hour;if(ha!==null){const d=((h-ha)%24+24)%24;if(d>0&&d<.5){const cruza=t=>((t-ha)%24+24)%24<d&&t!==ha||t===h;for(const T of HORAS)if(cruza(T))for(let k=0;k<2;k++)bat.push([k*4.2,'sinoIgreja',...TORRE,{v:.62,rate:.9,ref:30,max:320,prio:k?1:2}]);
        if(nevoa()&&Math.floor(ha)!==Math.floor(h))bat.push([1.5,'metal',...PORT,{v:.5,rate:.5,ref:12,max:140}]);}}ha=h;
    for(let i=bat.length-1;i>=0;i--){const b=bat[i];if((b[0]-=q)>0)continue;bat.splice(i,1);if(toca(b[1],b[2],b[3],b[4])&&b[4].prio===2&&V8.ouve)V8.ouve('o sino do mosteiro',OX+b[2],OZ+b[3],0);}};
  let ac=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if((ac+=dt)<.2||passando())return;const q=ac;ac=0;const p=player.pos,u=p.x-OX,v=p.z-OZ,d=hyp(u,v-30);
    if(player.zone!=='vila'||d>=340){ha=null;bat.length=0;cala();return;}relogio(q);
    const L=(c,longe,perto)=>ss(longe,perto,hyp(u-c[0],v-c[1])),h=dayCycle.hour,noite=h>=17.5&&h<22?1:h>=12&&h<14?.5:.18;
    laco('fonte',.24*L(LAV,30,4));laco('fornalha',S.gente.some(w=>w.p==='nvdamiao'&&!w.dentro&&!w.gelo)?.2*L(FER,18,3):0);laco('vozesCantina',.1*noite*L(EST,24,7));if(d>200)return;
    for(const w of S.gente){const o=OF[w.p];if(!o||w.dead||w.dentro||w.gelo)continue;const x=w.pos.x,z=w.pos.z;if(hyp(x-p.x,z-p.z)>(o[2].max||45))continue;const s=w.sc;
      if(!s||s.mode!=='trabalho'||hyp(s.x-x,s.z-z)>1.6||V8.conversando===w&&dlgOpen){ESP[w.p]=.6+A();continue;}
      if((ESP[w.p]=(ESP[w.p]??A()*2)-q)<=0){ESP[w.p]=o[1]*(.75+A()*.5);toca(o[0],x-OX,z-OZ,{ref:5,max:45,...o[2]});}}
    for(const e of SOL){const[n,a,b,al,w,op]=e.q;if(hyp(u-a,v-b)>al||op.dia&&(dayCycle.darkness||0)>.4)continue;if(op.quem){const g=S.gente.find(x=>x.p===op.quem);if(!g||g.dentro||g.gelo||g.schedMode!=='trabalho')continue;}if((e.t-=q)<=0){e.t=w*(.8+A()*.4);toca(n,a,b,{ref:5,max:al+8,...op});}}};
}
