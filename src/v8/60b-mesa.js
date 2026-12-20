/* ---------- V8.25 — MESA DE SOM ----------
   Tudo que o jogo toca passa por aqui antes do alto-falante. O vento e o fogo
   sobem até se ouvir; sino, golpe e trovão não estouram. Medido, não de ouvido. */
{
  const con=AudioNode.prototype.connect,mesas=new WeakMap();
  const mesa=ac=>{let m=mesas.get(ac);if(m)return m;const ent=ac.createGain(),cp=ac.createDynamicsCompressor(),tr=ac.createDynamicsCompressor(),saida=ac.createGain();
    ent.gain.value=3.2;cp.threshold.value=-20;cp.knee.value=14;cp.ratio.value=3.5;cp.attack.value=.006;cp.release.value=.28;
    tr.threshold.value=-4;tr.knee.value=0;tr.ratio.value=20;tr.attack.value=.001;tr.release.value=.12;saida.gain.value=.82;
    con.call(ent,cp);con.call(cp,tr);con.call(tr,saida);con.call(saida,ac.destination);m={ent,saida};mesas.set(ac,m);V8.mesa=m;return m;};
  AudioNode.prototype.connect=function(d,...a){const ac=this.context;if(d===ac.destination&&!(ac instanceof OfflineAudioContext)){con.call(this,mesa(ac).ent,...a);return d;}return con.call(this,d,...a);};
  /* a tela inicial também tem ar: começa no primeiro toque, que é quando o sistema deixa */
  const acorda=()=>{try{startAmbient();}catch(e){}ensureAudio();};for(const e of['pointerdown','keydown'])addEventListener(e,acorda,{capture:true});
  const tit=setInterval(()=>{if(!realAudio.ready||!realAudio.loops||!realAudio.loops.wind)return;const n=audioCtx.currentTime;if(started){clearInterval(tit);return;}
    ambMaster.gain.value=settings.volume;realAudio.loops.wind.g.gain.setTargetAtTime(.16,n,1.2);if(realAudio.loops.fire)realAudio.loops.fire.g.gain.setTargetAtTime(.17,n,1.2);},400);
}
