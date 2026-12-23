/* ---------- V8.41c — UKHUMAR, OS ARREDORES: O SOM ----------
   Só gravação que já estava no jogo (Freesound CC0, docs/CREDITOS.md); nada sintetizado, nada novo.
   Laço: o vento do deserto onde o da cidade já não chega, a água do canal, a margem do oásis, a rola nas
   tamareiras e o silêncio de dentro do mausoléu. O resto é som solto, no ponto de onde sai. */
{
  const {ss,mix}=V8,AR=V8.arredU,F=V8.ukhumar.F,LU=AR.LU,hyp=Math.hypot,A=Math.random,E=AR.som={laco:{},n:{}},LA={};
  const laco=(n,alvo)=>{E.laco[n]=alvo;const L=LA[n]||(LA[n]={});if(!L.g){if(alvo<=.002||typeof audioCtx==='undefined'||!audioCtx||!realAudio.ready||!started)return;const b=realAudio.buffers[n]||realAudio.buffers[n+'1'];if(!b)return;const s=audioCtx.createBufferSource();s.buffer=V8.semEmenda(b);s.loop=true;
      L.g=audioCtx.createGain();L.g.gain.value=0;s.connect(L.g);L.g.connect(ambMaster||audioCtx.destination);s.start(0,A()*s.buffer.duration*.8);}
    L.g.gain.setTargetAtTime(alvo,audioCtx.currentTime,.6);};
  const noite=()=>dayCycle.hour>19.5||dayCycle.hour<5.5,sol=()=>1-ss(.3,.75,dayCycle.darkness||0),vento=()=>Math.min(1.4,.5+(weather.cur.wind||.4));
  /* som solto: [nome, x, z, alcance, espera de dia, espera à noite, opções]. Espera 0: não toca nessa hora */
  const S=[['corda',LU.oasis[0]+17,LU.oasis[1]-7,38,11,0,{v:.34,rate:.85}],/* o cambão do poço */
    ['tabua',-385,-165,48,16,0,{v:.2,rate:1.1}],/* escada de mão */
    ['queda',-399,-150,55,46,60,{v:.22,rate:.72,ref:9,legenda:'a terra cede na cova'}],
    ['tabua',LU.comporta[0],LU.comporta[1],42,19,13,{v:.32,rate:.7}],/* a comporta abre fora da hora, de noite */
    ['corrente',LU.jaula[0]+7,LU.jaula[1]-1,36,17,8,{v:.26}],
    ['rosnado',LU.jaula[0]-7,LU.jaula[1],40,52,20,{v:.3,rate:.62,ref:7,legenda:'algo respira debaixo do pano'}],
    ['tosse',-185.9,-289.4,34,44,58,{v:.24}],
    ['corvo',LU.osso[0]+4,LU.osso[1]-3,80,26,0,{v:.4,ref:12}],
    ['corda',LU.nomes[0]-29,LU.nomes[1]+2,40,14,14,{v:.2,rate:1.15}],/* os cordões dos nomes */
    ['tabua',221,-36,34,20,0,{v:.28,rate:.8}],/* o guindaste do fosso */
    ['queda',236,-20,40,60,70,{v:.14,rate:.95,ref:7}],
    ['baleia',LU.porta[0]+6,LU.porta[1]+8,70,75,34,{v:.2,rate:.42,ref:16,max:90,legenda:'a areia canta, de baixo'}]].map(q=>({q,t:3+A()*12}));
  /* o eco do mausoléu entra com o jogo já montado: 89d (a igreja) vem depois na ordem dos nomes e troca esta marca */
  let igreja=null;const eco=()=>{if(player.zone==='vila'){const s=AR.sala(player.pos.x-F.x,player.pos.z-F.z);if(s&&s.n==='tumba')return 1.1;}return igreja?igreja():0;};
  let ac=0,cv=9;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if((ac+=dt)<.25)return;const q=ac;ac=0;if(V8.ecoNave!==eco){igreja=V8.ecoNave;V8.ecoNave=eco;}const p=player.pos,x=p.x-F.x,z=p.z-F.z,on=player.zone==='vila'&&V8.arredUPronta&&AR.perto(x,z);
    if(!on){for(const n in LA)laco(n,0);return;}
    const s=AR.sala(x,z),d=s?(s.n==='tumba'?.12:.35):1,o=hyp(x-LU.oasis[0],z-LU.oasis[1]),r=hyp(x-28,z),borda=ss(0,60,Math.min(x+830,370-x,z+620,340-z)),c=AR.doCanal(x,z)[0],boca=AR.CANAL[0],b=hyp(x-boca.x,z-boca.z),g=hyp(x-LU.comporta[0],z-LU.comporta[1]);
    laco('ventodeserto',.30*vento()*ss(190,370,r)*borda*d);laco('areia',.15*vento()*ss(230,310,r)*borda*d);
    laco('fonte',Math.max(.2*ss(15,2,c),.4*ss(24,3,b),(noite()?.42:.3)*ss(26,3,g))*d);laco('margem',.3*ss(34,13,o)*d);
    laco('rola',.17*sol()*ss(58,20,o)*d);laco('naveSilencio',s&&s.n==='tumba'?.35:0);
    if((cv-=q)<=0){cv=13+A()*16;if(r>360){const a=A()*6.28;V8.som('rajadadeserto',p.x+Math.cos(a)*24,p.z+Math.sin(a)*24,{v:.45*d,ref:20,max:80});}}
    const nt=noite();for(const e of S){const[n,a,b,al,di,no,op]=e.q,w=nt?no:di;if(!w||hyp(a-x,b-z)>al){if(e.t<2)e.t=2+A()*3;continue;}if((e.t-=q)<=0){e.t=w*(.6+A()*.8);if(V8.som(n,F.x+a,F.z+b,{ref:5,max:al+10,...op,v:op.v*d}))E.n[n]=(E.n[n]||0)+1;}}};
}
