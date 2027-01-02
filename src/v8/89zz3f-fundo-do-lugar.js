/* ---------- V8.89zz3f — O FUNDO DO LUGAR ----------
   Pedido de Felipe, 31/12/2026: trilhas de ambiente discretas mas presentes. A outra metade: o que se ouve por baixo da música, conforme a terra e a hora.
   1. Sons soltos: um por vez, de longe, de um lado qualquer, 25 a 70 s entre um e outro. Terra e hora escolhem quais. Onde tinha pouco, continua tendo pouco.
   2. Leonathar, Morkberath e Anathelion estavam sem som nenhum: água dos banhos, moinho que range, gota na cisterna, corrente do porto, vento nas frestas, e o sino da igreja de Morkberath.
   3. Grilo não canta em neve, areia nem cinza.
   Só gravações que o jogo já tinha (docs/CREDITOS.md). A coruja estava no banco desde sempre e nada a tocava. Sem gente, nada de ofício nem de voz. ?trilhas=antes desliga. */
fundo:{
  const F=V8.fundoLugar={n:{},laco:{},log:[],prox:18,ult:''};if(SOM_ANTIGO||!V8.trilhaLugar||/[?&]trilhas=antes/.test(location.search))break fundo;
  const R=Math.random,H=Math.hypot,{ss}=V8,L=V8.trilhaLugar;
  /* [gravação, peso, opções]; de/dur em segundos quando só um pedaço serve. longe: distância mínima */
  const SOLTO={
    mata:{noite:[['coruja',3,{v:.34,ref:26,max:120,longe:45}],['tabuaRange',1.4,{v:.3,rate:.55,ref:12}],['galho',1,{v:.2}]],tarde:[['coruja',1,{v:.24,ref:26,max:120,longe:55}],['tabuaRange',1.5,{v:.3,rate:.6,ref:12}],['galho',1,{v:.2}]],dia:[['tabuaRange',2,{v:.28,rate:.62,ref:12}],['galho',1.6,{v:.2}],['corvo',.8,{v:.2,ref:22,longe:50}]]},
    campo:{noite:[['coruja',1.4,{v:.24,rate:.95,ref:26,max:120,longe:60}]],manha:[['corvo',1.4,{v:.22,ref:22,longe:50}]],dia:[['corvo',1,{v:.2,ref:22,longe:50}]]},
    brejo:{noite:[['bolhas',2,{v:.24,rate:.6,ref:9}],['coruja',1,{v:.2,rate:.82,ref:24,max:120,longe:55}],['splash',.7,{v:.14,rate:.7,ref:10}]],dia:[['bolhas',2,{v:.2,rate:.72,ref:9}],['tabuaRange',1,{v:.26,rate:.55,ref:12}]]},
    gelo:{noite:[['ferroFundo',1,{v:.11,rate:.36,ref:26,longe:50}],['rola',1.2,{v:.3,rate:.7,ref:20,trecho:[30,5]}]],dia:[['rola',1.6,{v:.3,rate:.8,ref:20,trecho:[30,5]}],['corvo',.5,{v:.18,ref:22,longe:55}]]},
    areia:{noite:[['pedra',1.4,{v:.14,rate:.7,ref:10}],['rola',1,{v:.26,rate:.75,ref:16,trecho:[30,4]}]],dia:[['areia',1.6,{v:.34,rate:.8,ref:14,trecho:[35,4]}],['rola',1,{v:.26,rate:.85,ref:16,trecho:[30,4]}]]},
    cinza:{noite:[['tabuaRange',1,{v:.28,rate:.45,ref:12}],['pedra',.6,{v:.12,rate:.6,ref:10}]],dia:[['corvo',1.6,{v:.24,rate:.9,ref:24,longe:45}],['tabuaRange',1,{v:.26,rate:.5,ref:12}]]},
    lago:{noite:[['splash',1,{v:.16,rate:.8,ref:12}],['margem',1.5,{v:.3,rate:.85,ref:12,trecho:[20,5]}]],dia:[['margem',1.5,{v:.28,ref:12,trecho:[20,5]}],['corvo',.5,{v:.18,ref:22,longe:50}]]},
    cidade:{noite:[['tabua',1.4,{v:.16,rate:.6,ref:9}],['ventoFresta',1.2,{v:.22,rate:.85,ref:12}]],dia:[['tabua',1.4,{v:.15,rate:.66,ref:9}],['corvo',1,{v:.18,ref:22,longe:45}],['ventoFresta',.6,{v:.18,rate:.9,ref:12}]]}};
  const TERRA=n=>SOLTO[n]?n:n==='costa'||n===''||n==='lumia'?'':'cidade';
  const solta=()=>{const n=TERRA(L.daqui());if(!n)return false;const h=L.agora(dayCycle.hour),S=SOLTO[n],l=S[h]||S[h==='manha'?'dia':h==='tarde'?'dia':h]||[],B=realAudio.buffers,c=l.filter(q=>q[0]!==F.ult&&(B[q[0]]||B[q[0]+'1']));if(!c.length){F.ult='';return false;}
    let s=0;for(const q of c)s+=q[1];let r=R()*s,e=c[0];for(const q of c)if((r-=q[1])<=0){e=q;break;}const{longe=26,trecho,...o}=e[2],a=R()*6.283,d=longe+R()*24,x=player.pos.x+Math.sin(a)*d,z=player.pos.z+Math.cos(a)*d;
    if(trecho){const D=Math.min(trecho[0],(B[e[0]]||B[e[0]+'1']).duration||trecho[0]);o.dur=Math.min(trecho[1],D*.8);o.de=R()*Math.max(0,D-o.dur-.2);o.sobe=.35;}
    const ok=V8.som(e[0],x,z,{max:100,prio:-1,bus:'ambiente',...o,rate:(o.rate||1)*(.94+R()*.12)});if(ok){F.ult=e[0];F.n[e[0]]=(F.n[e[0]]||0)+1;F.log.push([n,h,e[0]]);if(F.log.length>60)F.log.shift();}return ok;};
  F.solta=solta;

  /* ================= AS TRÊS CIDADES MUDAS ================= laço: [gravação, x, z, longe, perto, volume, altura] · avulso: [gravação, x, z, alcance, espera, opções] */
  const LE=(x,z)=>[3800+x,-900+z],MO=(x,z)=>[-2160+x,3090+z],LACO=[['fonte',LE(-4,57),46,14,.13,1],['gotaMina',MO(-108,14),26,7,.22,.9],['gotaMina',[6000,-168],40,14,.24,.8],['fonte',[5922,-72],42,14,.12,.95]],
    AV=[['corda',MO(-218,62),70,9,{v:.34,rate:.62,ref:12}],['tabuaRange',MO(-238,88),70,12,{v:.4,rate:.5,ref:12}],['corda',MO(-210,112),70,13,{v:.3,rate:.7,ref:12}],['tabua',MO(-50,-94),34,19,{v:.18,rate:.7}],
      ['corrente',[6370,-262],80,17,{v:.16,rate:.6,ref:12}],['corda',[6172,-300],60,11,{v:.28,rate:.8,ref:10}],['tabua',[6350,-252],50,14,{v:.14,rate:.6,ref:9}],['rola',[5760,-20],520,58,{v:.8,rate:.42,ref:90,dur:7,sobe:.5}],
      ['corda',LE(-120,4),50,16,{v:.2,rate:.75,ref:8}],['tabua',LE(120,0),46,21,{v:.17,rate:.62,ref:8}]].map(q=>({q,t:3+R()*q[3]})),CID=[[3800,-900,300],[-2160,3090,420],[6140,-150,460]],TORRE=MO(58,-36),SINO=[6,12,18],bat=[];
  const G={},laco=(i,n,alvo,rate)=>{F.laco[n+i]=+alvo.toFixed(3);let q=G[i];if(!q){if(alvo<=.002||!ambMaster)return;const b=realAudio.buffers[n]||realAudio.buffers[n+'1'];if(!b)return;const g=audioCtx.createGain(),f=audioCtx.createBiquadFilter();g.gain.value=0;f.type='lowpass';f.frequency.value=n==='ventoFresta'?1900:9000;f.connect(g);g.connect(ambMaster);q=G[i]={g,fio:V8.fio(b,f,rate||1,g.gain)};}q.g.gain.setTargetAtTime(alvo,audioCtx.currentTime,.8);};
  const passando=()=>{const e=document.getElementById('pas');return!!e&&e.classList.contains('on');},cala=()=>{for(let i=0;i<LACO.length;i++)if(F.laco[LACO[i][0]+i])laco(i,LACO[i][0],0);if(F.laco.ventoFresta99)laco(99,'ventoFresta',0);};setInterval(()=>{if(audioCtx&&passando())cala();},250);
  let ha=null;const cidades=q=>{const p=player.pos,na=player.zone==='vila'&&CID.some(c=>H(p.x-c[0],p.z-c[1])<c[2]);if(!na){ha=null;bat.length=0;cala();return;}
    LACO.forEach(([n,[x,z],longe,perto,v,r],i)=>laco(i,n,v*ss(longe,perto,H(p.x-x,p.z-z)),r));
    /* o vento que passa entre as casas: só dentro dos muros, e anda com o tempo */const c=V8.cidadeEm&&V8.cidadeEm(p.x,p.z),w=Math.min(1.3,weather.cur.wind||0),t=audioCtx.currentTime;laco(99,'ventoFresta',c&&!V8.abrigo?(.05+.11*w)*(.45+.55*Math.abs(Math.sin(t*.043)*Math.sin(t*.0177+2))):0,.8);
    for(const e of AV){const[n,[x,z],al,esp,o]=e.q;if(H(p.x-x,p.z-z)>al)continue;if((e.t-=q)<=0){e.t=esp*(.7+R()*.7);if(V8.som(n,x,z,{max:al+10,prio:-1,bus:'ambiente',ref:7,...o}))F.n[n]=(F.n[n]||0)+1;}}
    const h=dayCycle.hour;if(ha!==null){const d=((h-ha)%24+24)%24;if(d>0&&d<.5&&H(p.x-TORRE[0],p.z-TORRE[1])<420)for(const T of SINO)if(((T-ha)%24+24)%24<=d&&T!==ha)for(let k=0;k<3;k++)bat.push([k*4.6,k]);}ha=h;
    for(let i=bat.length-1;i>=0;i--)if((bat[i][0]-=q)<=0){const k=bat.splice(i,1)[0][1];if(V8.som('sinoIgreja',...TORRE,{v:.55,rate:.82,ref:32,max:430,prio:1})&&!k&&V8.ouve)V8.ouve('o sino de Morkberath',...TORRE,0);}};

  let tq=0;const _ua=updateAmbient;updateAmbient=function(dt){_ua(dt);if(!audioCtx||!realAudio.ready||!started)return;
    /* o grilo é da relva e da mata */const c=realAudio.loops&&realAudio.loops.crickets;if((tq+=dt)<.25)return;const q=Math.min(tq,1);tq=0;
    if(c&&player.zone==='vila'){const T=V8.terras?V8.terras(player.pos.x,player.pos.z):{},k=1-Math.min(1,(T.gelo||0)+(T.areia||0)*.85+(T.cinza||0)+ss(150,210,groundH(player.pos.x,player.pos.z)));F.grilo=+k.toFixed(2);}else F.grilo=1;
    if(passando()||V8.pausa)return;cidades(q);
    if(V8.duck>.1||player.zone!=='vila'||V8.abrigo||(weather.cur.rainAmt||0)>.5){F.prox=Math.max(F.prox,12);return;}
    if((F.prox-=q)<=0)F.prox=solta()?(L.agora(dayCycle.hour)==='noite'?30:25)+R()*40:9;};
  /* o volume do grilo é mandado a cada quadro pelo jogo base; um ganho próprio, depois dele, fica com a terra */
  const liga=setInterval(()=>{const c=realAudio.loops&&realAudio.loops.crickets,W=V8.somVivo;if(!realAudio.ready||!W||!W.pronto||!c)return;clearInterval(liga);const g=audioCtx.createGain();c.g.disconnect();c.g.connect(g);g.connect(ambMaster);F.gGrilo=g;setInterval(()=>g.gain.setTargetAtTime(F.grilo??1,audioCtx.currentTime,1.2),700);},500);
}
