/* ---------- V8.25 — MESA DE SOM ----------
   Tudo que o jogo toca passa por aqui antes do alto-falante. Medido, não de ouvido.
   28/12: seis canais em vez de um. Antes o vento, o golpe e a música apertavam o mesmo freio, e o alto empurrava o baixo.
     perigo (criatura que ameaça) > corpo (a voz e o passo do protagonista) > efeito > ambiente > musica; tela é a interface.
   Perigo abre espaço: ambiente e música recuam. Cabeça debaixo d'água abafa tudo menos o corpo; dentro de casa abafa o ambiente. */
{
  const con=AudioNode.prototype.connect,mesas=new WeakMap(),A=SOM_ANTIGO;
  const G={perigo:2.3,corpo:2.1,efeito:2.0,ambiente:3.0,musica:1.5,tela:1.7};
  /* o que cada um regula nos Ajustes: ambiente, e efeito junto com o corpo */
  const volDe=n=>{const m=settings.mix||{};return n==='ambiente'?m.ambiente??1:n==='efeito'||n==='corpo'?m.efeito??1:1;};
  V8.volumeDe=k=>(settings.mix||{})[k]??1;/* não chamar de V8.mix: é a conta de mistura de 00-base, e trocar esse nome prendia a câmera no corpo */V8.poeVolume=(k,v)=>{settings.mix={...settings.mix,[k]:v};if(!A&&V8.mesa)for(const n in V8.mesa.bus)V8.mesa.bus[n].gain.setTargetAtTime(G[n]*volDe(n),V8.mesa.bus[n].context.currentTime,.05);};
  const mesa=ac=>{let m=mesas.get(ac);if(m)return m;const ent=ac.createGain(),cp=ac.createDynamicsCompressor(),tr=ac.createDynamicsCompressor(),saida=ac.createGain();
    ent.gain.value=A?3.2:1;cp.threshold.value=A?-20:-15;cp.knee.value=A?14:12;cp.ratio.value=A?3.5:2.2;cp.attack.value=A?.006:.012;cp.release.value=.28;
    tr.threshold.value=-4;tr.knee.value=0;tr.ratio.value=20;tr.attack.value=.001;tr.release.value=.12;saida.gain.value=.82;
    con.call(ent,cp);con.call(cp,tr);
    if(A)con.call(tr,saida);else{/* trava final: até .8 não mexe; daí para cima dobra devagar e nunca passa de .97 */const pre=ac.createGain(),w=ac.createWaveShaper(),K=new Float32Array(4097);for(let i=0;i<4097;i++){const x=(i/2048-1)*2,b=Math.abs(x);K[i]=Math.sign(x)*(b<.8?b:.8+.17*(1-Math.exp(-(b-.8)/.17)));}w.curve=K;pre.gain.value=.76/2;saida.gain.value=1;con.call(tr,pre);con.call(pre,w);con.call(w,saida);}con.call(saida,ac.destination);m={ent,saida,bus:{},agua:[],casa:null};
    if(!A){for(const n in G){const g=m.bus[n]=ac.createGain();g.gain.value=G[n]*volDe(n);let u=g;
        if(n!=='corpo'&&n!=='tela'){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=20000;f.Q.value=.3;con.call(u,f);u=f;m.agua.push(f.frequency);if(n==='ambiente')m.casa=f.frequency;}
        const r=ac.createGain();con.call(u,r);con.call(r,ent);g.recua=r.gain;}}
    mesas.set(ac,m);V8.mesa=m;return m;};
  V8.mesaDe=mesa;
  AudioNode.prototype.connect=function(d,...a){const ac=this.context;if(d===ac.destination&&!(ac instanceof OfflineAudioContext)){const m=mesa(ac);con.call(this,A?m.ent:m.bus[this.bus||(this===ambMaster?'ambiente':'efeito')],...a);return d;}return con.call(this,d,...a);};
  /* quem recua para quem; só mexe quando muda */
  let tM=0,ult='';V8.tickMesa=dt=>{if(A||!V8.mesa||!audioCtx||(tM-=dt)>0)return;tM=.1;const m=V8.mesa,t=audioCtx.currentTime,sub=V8.nado&&V8.nado.sub>.5,casa=V8.abrigo||0,d=V8.duck>.02?Math.round(V8.duck*10)/10:0,k=[sub,casa.toFixed(1),d].join();if(k===ult)return;ult=k;
    const fa=sub?430:20000;for(const f of m.agua)f.setTargetAtTime(f===m.casa&&!sub?20000*Math.pow(.035,casa):fa,t,sub?.05:.35);
    m.bus.musica.recua.setTargetAtTime(1-.85*d,t,d?.12:1.4);m.bus.efeito.recua.setTargetAtTime(1-.22*d,t,d?.12:.8);m.bus.ambiente.recua.setTargetAtTime(1-.4*casa,t,.6);};
  /* a tela inicial também tem ar: começa no primeiro toque, que é quando o sistema deixa */
  const acorda=()=>{try{startAmbient();}catch(e){}ensureAudio();};for(const e of['pointerdown','keydown'])addEventListener(e,acorda,{capture:true});
  const tit=setInterval(()=>{if(!realAudio.ready||!realAudio.loops||!realAudio.loops.wind)return;const n=audioCtx.currentTime;if(started){clearInterval(tit);return;}
    ambMaster.gain.value=settings.volume;realAudio.loops.wind.g.gain.setTargetAtTime(.16,n,1.2);if(realAudio.loops.fire)realAudio.loops.fire.g.gain.setTargetAtTime(.17,n,1.2);},400);
}
