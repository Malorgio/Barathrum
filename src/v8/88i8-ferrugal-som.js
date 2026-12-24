/* ---------- V8.63 — FERRUGAL: O SOM ----------
   Só gravação (Freesound CC0, docs/CREDITOS.md; cortes em ferramentas/ferrugal-sons.py); nada sintetizado.
   Laço: a roda, a água, os fornos, as gotas da mina e a conversa da cantina. O resto sai do ponto e da pessoa:
   o martelo soa quando a cabeça cai, o ofício só soa com quem trabalha ali, o sino manda nas três trocas.
   No portal da mina velha não soa nada: é isso que incomoda. */
{
  const {ss}=V8,C=V8.ferrugal,{mundo,LUG}=C,hyp=Math.hypot,A=Math.random,PI=Math.PI,E=C.som={laco:{},n:{},log:[]},LA={};
  const laco=(n,alvo,rate=1)=>{E.laco[n]=+alvo.toFixed(3);const L=LA[n]||(LA[n]={});if(!L.g){if(alvo<=.002||typeof audioCtx==='undefined'||!audioCtx||!realAudio.ready||!started)return;const b=realAudio.buffers[n]||realAudio.buffers[n+'1'];if(!b)return;const s=audioCtx.createBufferSource();s.buffer=V8.semEmenda(b);s.loop=true;s.playbackRate.value=rate;
      L.g=audioCtx.createGain();L.g.gain.value=0;s.connect(L.g);L.g.connect(ambMaster||audioCtx.destination);s.start(0,A()*s.buffer.duration*.8);}
    L.g.gain.setTargetAtTime(alvo,audioCtx.currentTime,.5);};
  /* na tela de passagem o mundo para, e com ele este relógio: quem cala os laços é o temporizador */
  const passando=()=>{const e=document.getElementById('pas');return!!e&&e.classList.contains('on');};setInterval(()=>{if(passando())for(const n in LA)if(E.laco[n])laco(n,0);},250);
  const toca=(n,x,z,o)=>{const ok=V8.som(n,x,z,o);if(ok){E.n[n]=(E.n[n]||0)+1;E.log.push([n,+dayCycle.hour.toFixed(2)]);if(E.log.length>40)E.log.shift();}return ok;};
  const noChao=(n,u,v,o)=>toca(n,...mundo(u,v),o);
  /* ================= OFÍCIOS: quem, onde, que som ================= */
  const OF={brigida:['bigorna','fundicao',3.4,{v:.62,ref:7,max:75}],isaura:['paCarvao','fundicao',5,{v:.42}],teodoro:['paCarvao',null,5.5,{v:.42}],jacinto:['paCarvao',null,4.6,{v:.42}],
    lurdes:['amolar',null,5,{v:.34}],crispim:['vagonete','plataforma',11,{v:.42,ref:7,max:60}],nicolau:['tabua',null,9,{v:.22,rate:.8}],saturnino:['corrente',null,8,{v:.26,rate:.8}],
    /* a picareta vem de dentro da galeria: mais grave e mais longe do que o homem na boca */
    firmo:['picareta','mina',7.5,{v:.30,rate:.86}],valdo:['picareta','mina',7.5,{v:.30,rate:.86}],bastiao:['picareta','mina',9,{v:.28,rate:.8}],justa:['picareta',null,8,{v:.2,rate:1.12}]},ESP={};
  /* ================= SOLTOS: [nome, u, v, alcance, espera, opções]. O portal (u 95) fica de fora ================= */
  const SOL=[['fole',13,-32,34,2.5,{v:.34,rate:.62,ref:6}],['fole',13,-24,34,2.9,{v:.34,rate:.66,ref:6}],['fole',13,-16,34,2.7,{v:.30,rate:.6,ref:6}],/* foles tocados pela roda: não param */
    ['tabua',17.6,13.6,26,5,{v:.16,rate:.66}],['corrente',55.4,44.2,38,12,{v:.24,rate:.7}],['tabua',55.4,44.2,34,9,{v:.2,rate:.72}],['corvo',62,-52,90,34,{v:.3,ref:14,dia:1}]].map(q=>({q,t:1+A()*q[4]}));
  const FORNOS=[[14.4,-33,1],[14.4,-25,.55],[14.4,-17,1],[20.3,26.5,.8],[15.3,-6.1,.5],[30.5,-14.4,.5]],BR=[[-15,-15],[47.6,4.4],[66.8,-6.4],[66.8,.6]];
  /* ================= SINO: seis, duas e dez; a sineta avisa um quarto de hora antes ================= */
  const TROCA=[6,14,22],bat=[];let ha=null;
  const relogio=q=>{const h=dayCycle.hour;if(ha!==null){const d=((h-ha)%24+24)%24;if(d>0&&d<.5)/* salto de hora não toca */for(const T of TROCA){const cruza=t=>((t-ha)%24+24)%24<d&&t!==ha||t===h;if(cruza(T))for(let k=0;k<3;k++)bat.push([k*2.6,'sinoTurno',30.4,-61.8,{v:.9,ref:34,max:300,prio:k?1:2}]);else if(cruza(T-.25))for(let k=0;k<4;k++)bat.push([k*.55,'sineta',...LUG.quadro,{v:.4,ref:9,max:60}]);}}ha=h;
    for(let i=bat.length-1;i>=0;i--){const b=bat[i];if((b[0]-=q)>0)continue;bat.splice(i,1);
      if(player.zone==='vila'){if(noChao(b[1],b[2],b[3],b[4])&&b[1]==='sinoTurno'&&b[4].prio===2)V8.ouve('o sino da troca',...mundo(b[2],b[3]),0);}
      else if(player.zone===C.salas.Z&&b[1]==='sinoTurno')toca(b[1],player.pos.x+14,player.pos.z,{v:.26,ref:9,max:30});}};/* das salas, por trás da parede */
  const naCantina=()=>{const p=C.portaDe&&C.portaDe.cantina;if(!p)return 0;let n=0;for(const v of C.gente){if(v.dead)continue;const s=villagerSchedule(v);if(s&&s.mode==='recolhido'&&hyp(s.x-p.x,s.z-p.z)<1.5)n++;}return n;};
  let ac=0,mt=null,nc=0,ncT=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if(E.para)return;const p=player.pos,emV=player.zone==='vila',dc=emV?hyp(p.x-C.F.x,p.z-C.F.z):1e9;
    /* martelo d'água: mesma conta do giro em 88g (w .574, quatro cames, cai em .80) */
    if(dc<140&&V8.ferrugalPronta){const m=((C.U.t.value*.574074074+.18)*4/(2*PI)%1+1)%1;if(mt!==null&&mt<.8&&m>=.8&&m-mt<.4)noChao('marteloAgua',18.4,22.05,{v:.62,rate:.56,ref:8,max:62});mt=m;}else mt=null;
    if((ac+=dt)<.2||passando())return;const q=ac;ac=0;const Zs=C.salas.Z,sala=player.zone===Zs?C.salas.sala():null,mina=player.zone==='minaferrugal';
    if(dc>=330&&!sala&&!mina){ha=null;bat.length=0;for(const n in LA)laco(n,0);return;}
    relogio(q);if((ncT-=q)<=0){ncT=2;nc=naCantina();}
    if(sala||mina){laco('rodaPerto',0);laco('rodaLonge',0);laco('fonte',0);laco('gotaMina',mina?.5:0);laco('fornalha',sala==='guilda'?.16:sala==='cantina'?.10:0);laco('vozesCantina',sala==='cantina'&&nc>1?Math.min(.34,.07*nc):0);return;}
    laco('gotaMina',0);const[u,v]=C.local(p.x,p.z),L=(a,b,longe,perto)=>ss(longe,perto,hyp(u-a,v-b));
    let f=0;for(const[a,b,k]of FORNOS)f=Math.max(f,k*.42*L(a,b,24,3));for(const[a,b]of BR)f=Math.max(f,.16*L(a,b,9,1.5));
    laco('fornalha',f,.8);laco('rodaPerto',.30*L(17.6,13.8,20,3));laco('rodaLonge',.26*Math.max(L(17.6,13.8,60,12),.6*L(-9.5,29.9,30,5)));
    laco('fonte',.26*Math.max(L(...LUG.levada,26,4),L(...LUG.lavagem,24,4)));const pc=LUG.cantina;laco('vozesCantina',nc>1?Math.min(.12,.024*nc)*L(pc[0],pc[1],15,2):0);
    if(dc<200){for(const w of C.gente){const o=OF[w.p];if(!o||w.dead||w.dentro)continue;const x=w.pos.x,z=w.pos.z;if(hyp(x-p.x,z-p.z)>(o[3].max||50))continue;const s=villagerSchedule(w);
        if(!s||s.mode!=='trabalho'||hyp(s.x-x,s.z-z)>1.6||V8.conversando===w&&dlgOpen){ESP[w.p]=.6+A();continue;}
        if((ESP[w.p]=(ESP[w.p]??A()*2)-q)<=0){ESP[w.p]=o[2]*(.75+A()*.5);const e=w.p==='brigida'||!o[1]?[x,z]:o[1]==='mina'?mundo(38.5,-55.5):[x,z];toca(o[0],...e,{ref:5,max:50,...o[3]});}}
      for(const e of SOL){const[n,a,b,al,w,op]=e.q;if(hyp(u-a,v-b)>al||op.dia&&(dayCycle.darkness||0)>.4)continue;if((e.t-=q)<=0){e.t=w*(.85+A()*.3);noChao(n,a,b,{ref:5,max:al+8,...op});}}}};
}
