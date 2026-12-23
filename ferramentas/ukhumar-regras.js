  /* ================= MONTAR AO CHEGAR PERTO ================= */
  let O=null,fase=0;K.obra=raiz;
  /* quem chega de passagem ou continua um save aqui perto espera a cidade pronta (89k-titulo) */
  (V8.obras=V8.obras||[]).push({perto:(x,z)=>hyp(x-V8.sudeste.F.x,z-V8.sudeste.F.z)<420,monta:()=>K.monta(),pronta:()=>!!V8.ukhObraPronta||!!K.erro});
  K.monta=async()=>{if(fase)return K.pronta;fase=1;K.pronta=(async()=>{const t0=performance.now(),_=0;ATIVO=await __pacote('ukhumar');
      const q=await obra();ATIVO=null;
      raiz.traverse(o=>{o.userData.keep=true;if(o.material)o.material.userData.v8a=true;});
      try{await renderer.compileAsync(raiz,camera,scene);}catch(e){}
      raiz.visible=true;O=K.kit=q;/* os arredores (88p2) usam os mesmos materiais e plantas */K.dados=q.dados;K.fogos=q.FOGOS.map(f=>f.map(v=>+v.toFixed(2)));K.ms=performance.now()-t0;V8.ukhObraPronta=1;})().catch(e=>{console.error('Ukhumar',e);K.erro=String(e&&e.stack||e);});return K.pronta;};
  /* ================= PRESENTE ANTES DE PREÇO ================= */
  const {LUG}=K,em=(n,r,f,o)=>{const[x,z]=mundo(LUG[n][0],LUG[n][1]);f(x,z,r,o);};
  em('presentes',2.4,(x,z,r)=>{const sis={trocarMoeda:(...q)=>V8.sis?V8.sis.trocarMoeda(...q):'O câmbio ainda não abriu.'};/* 89h carrega depois: pega na hora */
   addInteract('vila',x,z,r,'Oferecer um gesto',()=>{K.gesto=gameDay||1;showDialogue('A banca dos presentes','Você abre as duas mãos, como no Primeiro Rosto. O homem atrás da banca faz o mesmo e só então olha o que você traz. «Agora podemos falar de preço.»');},{cond:()=>K.gesto!==(gameDay||1)});
   addInteract('vila',x,z,r,'Comprar um presente de Ukhumar',()=>flashPrompt(sis.trocarMoeda('presente',1,true)),{cond:()=>K.gesto===(gameDay||1)});
   addInteract('vila',x,z,r,'Trocar os presentes',()=>flashPrompt(sis.trocarMoeda('presente',player.moedas.presente||0,false)),{cond:()=>K.gesto===(gameDay||1)&&(player.moedas.presente||0)>0});});
  em('oficina',2.4,(x,z,r)=>addInteract('vila',x,z,r,'Ver os rostos por fazer',()=>showDialogue('A oficina','Lajes encostadas nas estantes dos escribas, cada uma com um rosto começado. Alguns têm nome riscado no pé; um não tem nome nenhum e está mais adiantado que todos. No chão, um balde de água coberto com pano.')));
  em('agua',2,(x,z,r)=>addInteract('vila',x,z,r,'Olhar na água',()=>{if(K.rostoDado)return showDialogue('O canal','Você se inclina e para. O seu rosto não está mais aqui. Os de Ukhumar desviam os olhos de você, com respeito, e você entende: olhar seria tirar dele o que você deu.');
     showDialogue('O canal','Água escura e parada. Seu rosto aparece, cansado, e atrás dele, por um instante, outros rostos, de pedra, que não estão em volta.');}));
  /* ================= SONS: gravações (Freesound CC0) em laço ================= */
  const LACOS={ventodeserto:{},areia:{},bazar:{},fonte:{},rola:{}};
  const laco=(n,alvo)=>{const L=LACOS[n];if(!L.g){if(alvo<=.001||typeof audioCtx==='undefined'||!audioCtx||!realAudio.ready||!started||!realAudio.buffers[n+'1'])return;const ac=audioCtx,s=ac.createBufferSource();s.buffer=V8.semEmenda(realAudio.buffers[n+'1']);s.loop=true;
      L.g=ac.createGain();L.g.gain.value=0;s.connect(L.g);L.g.connect(typeof ambMaster!=='undefined'&&ambMaster?ambMaster:ac.destination);s.start(0,Math.random()*s.buffer.duration*.8);L.s=s;}
    L.g.gain.setTargetAtTime(alvo,audioCtx.currentTime,.6);};
  const sons=(on,p)=>{const[x,z]=local(p.x,p.z),fx=Math.max(-46-x,x-55,0),fz=Math.max(Math.abs(z)-24,0),f=hyp(fx,fz),r=hyp(x-28,z),dia=1-ss(.3,.75,dayCycle.darkness||0),vt=Math.min(1.4,.5+(weather.cur.wind||.4));
    laco('ventodeserto',on?.30*vt*(f<1?.45:1)*ss(370,190,r):0);laco('areia',on?.22*vt*ss(4,40,f)*ss(310,230,r):0);
    laco('bazar',on?.42*dia*ss(34,4,hyp(Math.max(-34-x,x-34,0),z+18)):0);laco('fonte',on?.3*ss(20,3,hyp(Math.max(-26-x,x-30,0),z)):0);laco('rola',on?.16*dia*ss(30,0,f):0);};
  /* do mais perto ao mais longe: o que está na frente poupa o que está atrás */
  let JT=null;const pv=new THREE.Vector3();
  const ordena=()=>{if(!JT){JT=[];raiz.traverse(o=>{if(!o.isMesh||!o.material.isMeshStandardMaterial||o.material.transparent)return;if(/^lod/.test(o.name))return;o.geometry.computeBoundingBox();const b=o.isInstancedMesh?(o.computeBoundingBox(),o.boundingBox):o.geometry.boundingBox;JT.push([o,b]);});for(const l of O.LODS)l.N.forEach((n,i)=>{const d=i?l.N[i-1].ate:0;for(const m of n.V)m.renderOrder=-500+Math.min(300,d+6);});}
    const e=O.uOlho.value;for(const[o,b]of JT)o.renderOrder=-500+Math.min(300,b.clampPoint(e,pv).distanceTo(e));};
  /* ================= TEMPO ================= */
  let tt=0,vento=8;const up=new THREE.Vector3(1e9,0,0),uq=new THREE.Quaternion();
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,d=hyp(p.x-K.F.x,p.z-K.F.z),on=player.zone==='vila'&&d<1500;
    if(on&&d<900&&!fase)K.monta();
    raiz.visible=on&&!!O;try{sons(on&&d<420,p);}catch(e){}if(!on)return;tt+=dt;
    if(O){O.uT.value=tt;O.uFd.value=scene.fog.density;O.uDia.value=Math.max(.05,1-(dayCycle.darkness||0));camera.updateMatrixWorld();raiz.worldToLocal(O.uOlho.value.setFromMatrixPosition(camera.matrixWorld));
      if(up.distanceTo(camera.position)>.6||uq.angleTo(camera.quaternion)>.05){up.copy(camera.position);uq.copy(camera.quaternion);O.atualizaLod(camera);ordena();}}
    vento-=dt;if(vento<=0){vento=12+Math.random()*16;if(d<360){const a=Math.PI+(Math.random()-.5)*1.2;V8.som('rajadadeserto',p.x+Math.cos(a)*25,p.z+Math.sin(a)*25,{v:.5,ref:20,max:80});}}};
  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),ukhumar:{gesto:K.gesto||0}});
  const _ax=V8.applyExtra;V8.applyExtra=dd=>{_ax(dd);K.gesto=+(dd&&dd.ukhumar&&dd.ukhumar.gesto)||0;};
}
