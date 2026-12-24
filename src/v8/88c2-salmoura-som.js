/* ---------- V8.43d — O SOM DE SALMOURA ----------
   Só gravação licenciada (CC0, docs/CREDITOS.md): água batendo no píer, corda de amarra nos barcos parados,
   sino de boia no lago quando há névoa ou noite, e remo de quem volta. Nada sintetizado. */
{
  const S=V8.salmoura,{OX,OZ}=S,hyp=Math.hypot,{ss}=V8,R=Math.random,BOIA=[OX-62,OZ+186],B=(S.vagas||[]).map(b=>[b.u+OX,b.v+OZ]);let L=null,tS=0,tc=4,tb=3,tr=25;
  const E=S.som={pier:0,n:{corda:0,boia:0,remo:0}};
  const pier=(alvo,corte)=>{E.pier=alvo;if(!L){if(alvo<=.002||!audioCtx||!realAudio.ready||!started||!realAudio.buffers.pier1)return;const ac=audioCtx,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=V8.semEmenda(realAudio.buffers.pier1);s.loop=true;f.type='lowpass';g.gain.value=0;s.connect(f);f.connect(g);g.connect(ambMaster||ac.destination);s.start(0,R()*s.buffer.duration*.8);L={g,f};}
    L.g.gain.setTargetAtTime(alvo,audioCtx.currentTime,.7);L.f.frequency.setTargetAtTime(corte,audioCtx.currentTime,.4);};
  const toca=(n,x,z,o)=>{if(V8.som&&V8.som(n,x,z,o))E.n[n]++;};
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if((tS+=dt)<.25)return;const q=tS;tS=0;const p=player.pos,on=player.zone==='vila',d=on?hyp(p.x-OX,p.z-OZ-65):1e9;if(d>330){if(L)pier(0,900);return;}
    const casa=!!(S.casasDentro&&S.casasDentro.some(c=>c.vis&&c.s.id!=='afogada'&&c.dentro(p.x,p.z,.1))),k=ss(170,85,d);/* cheia bate na tábua; vazante só lambe a estaca */const mr=S.mare?S.mare.q:.5;pier(k*(casa?.12:.42)*(.55+.6*mr),casa?700:3800+5200*mr);
    if((tc-=q)<=0){tc=5+R()*8;const P=B.filter(b=>hyp(b[0]-p.x,b[1]-p.z)<24);if(P.length){const b=P[R()*P.length|0];toca('corda',b[0],b[1],{v:casa?.14:.38,ref:5,max:30,rate:.92});}}
    if((tb-=q)<=0){const h=dayCycle.hour,ruim=h>19.5||h<6||weather.kind==='nevoa'||weather.cur.storm>.3;tb=ruim?3.6+R()*3.4:24+R()*30;toca('boia',BOIA[0],BOIA[1],{v:(casa?.12:.5)*(ruim?1:.6),ref:34,max:320});}
    if((tr-=q)<=0){tr=45+R()*70;const h=dayCycle.hour;if(!casa&&h>5.5&&h<20.5&&weather.cur.storm<.4){const a=R()*1.6-.8;toca('remo',OX-10+Math.sin(a)*70,OZ+100+Math.cos(a)*50,{v:.4,ref:14,max:150});}}};
}
