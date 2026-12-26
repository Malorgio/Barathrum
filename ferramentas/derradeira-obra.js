/* ---------- V8.42b — DERRADEIRA, A DA FRONTEIRA: A OBRA ----------
   A cidade da prévia, construída aqui pelo mesmo código (previas/derradeira/pecas.js, fase2/leve.js e
   fase2/vila.js), uma fatia por quadro, quando você chega perto. As fotos vêm no pacote `derradeira`;
   nada de malha assada. A planta e a colisão estão em 16g.
   Gerado por ferramentas/derradeira.py a partir de ferramentas/derradeira-obra.js. */
{
  const {ss,mix}=V8,D=V8.derradeira,{K,DH,mundo,local,IG,TORRE,CASAS,RECEBE,ADRO}=D,hyp=Math.hypot;
  const raiz=new THREE.Group();raiz.name='derradeira';raiz.userData.keep=true;raiz.position.set(D.F.x,DH,D.F.z);raiz.rotation.y=Math.atan2(-D.UZ,D.UX);raiz.visible=false;scene.add(raiz);raiz.updateMatrixWorld(true);D.obra=raiz;
  const folga=()=>new Promise(r=>setTimeout(r,0));let ATIVO=null;
  /* ================= PEÇAS (previas/derradeira/pecas.js) ================= */
  const PC=(()=>{const {ss,mix,noise,fbm}=K;
/*PECAS*/
    return{R,r_,V,geo,m4,noise,fbm,parede,tabua,tronco,pedra,lapide,tubo,arvore};})();
  /* ================= MATERIAIS, JUNÇÃO E NÍVEL DE DETALHE (fase2/leve.js) ================= */
  const LV=(()=>{const {R,V,geo,m4,noise}=PC,{base}=K;
/*LEVE*/
    return{/*NOMES_LEVE*/};})();
  LV.GIRO.value.setFromMatrix4(raiz.matrixWorld);
  /* ================= A CIDADE (fase2/vila.js) ================= */
  const VL=(()=>{const {R,r_,V,m4,geo,noise,fbm,parede,tabua,tronco,pedra,lapide,tubo,arvore}=PC,{/*USA_LEVE*/}=LV;
/*VILA*/
    return{passos,veus,veuM,LAMP,dados,poeO:o=>{O=o;}};})();
  /* ================= MONTAR ================= */
  let pronto=false,fase=0;
  /* quem já chega dentro espera na tela de passagem: ali a fatia pode ser grande */const perto=()=>D.d2(player.pos.x,player.pos.z)<460;
  const obra=async()=>{const T0=performance.now(),et=[];let t0=T0;const respira=async()=>{if(performance.now()-t0>(perto()?60:9)){await folga();t0=performance.now();}};
    await LV.fazMateriais();for(const m of Object.values(LV.M))if(m.isMaterial){m.userData.v8a=true;m.envMapIntensity=m===LV.M.agua||m===LV.M.chao?.9:.6;}
    const O={};for(const id of['barril','balde','lampiao','castical','cesto'])try{O[id]=[];V8.objeto(id).traverse(m=>{if(m.isMesh){m.updateMatrix();O[id].push({g:m.geometry,m:m.material});}});}catch(e){O[id]=[];}VL.poeO(O);
    D.solta(-20,2);await respira();
    for(const f of VL.passos()){const a=performance.now();f();et.push(performance.now()-a);await respira();}
    for(const q of LV.lotes()){LV.juntaUm(raiz,q);await respira();}
    D.preparaRota&&D.preparaRota();await respira();VL.veus();raiz.traverse(m=>{m.userData.keep=true;if(m!==raiz&&!m.isLight){m.matrixAutoUpdate=false;m.updateMatrixWorld(true);}});
    D.passosMs=et.map(x=>Math.round(x));D.obraMs=performance.now()-T0;};
  (V8.obras=V8.obras||[]).push({perto:(x,z)=>D.d2(x,z)<460,monta:()=>D.monta(),pronta:()=>pronto||!!D.erro});
  /* compilar não basta: a placa só liga o programa e recebe malha e foto no primeiro desenho. Cada peça passa por ela uma vez, poucas
     por quadro, numa camada que a câmera do jogo não vê; o quadro de verdade cobre o que sobrar na tela */
  const aquece=async()=>{const c=camera.clone(),L=[];c.layers.set(31);raiz.traverse(m=>{if(m.isMesh)L.push(m);});let i=0,n=4,pior=0;const T0=performance.now();
    while(i<L.length){const a=performance.now(),l=L.slice(i,i+=n),g=l.map(m=>[m.visible,m.frustumCulled]),luz=[],bg=scene.background,rv=raiz.visible,lm=l.map(m=>m.layers.mask);
      scene.traverseVisible(o=>{if(o.isLight&&!o.layers.test(c.layers)){o.layers.enable(31);luz.push(o);}});raiz.visible=true;scene.background=null;for(const m of l){m.visible=true;m.frustumCulled=false;m.layers.enable(31);}
      try{renderer.shadowMap.needsUpdate=true;V8.renderCru.call(renderer,scene,c);}catch(e){console.warn('aquece',e);}
      l.forEach((m,j)=>{m.visible=g[j][0];m.frustumCulled=g[j][1];m.layers.mask=lm[j];});for(const o of luz)o.layers.disable(31);scene.background=bg;raiz.visible=rv;
      const d=performance.now()-a;pior=Math.max(pior,d);const q=perto()?4:1;n=d<8*q?Math.min(40*q,n+3*q):d>16*q?Math.max(1,n>>1):n;await new Promise(r=>setTimeout(r,q>1?0:12));}
    renderer.shadowMap.needsUpdate=true;D.aqueceMs=[performance.now()-T0|0,pior|0,L.length];};
  D.monta=()=>{if(fase)return D.pronta;fase=1;return D.pronta=(async()=>{ATIVO=await __pacote('derradeira');await obra();ATIVO=null;olho.set(1e9,0,0);
      try{await renderer.compileAsync(raiz,camera,scene);}catch(e){}await aquece();pronto=true;})().catch(e=>{console.error('Derradeira',e);D.erro=String(e&&e.stack||e);});};
  /* ================= A CASA DE RECEBER, O ALTAR E O QUE SE LÊ ================= */
  const luzD=new THREE.PointLight(0xffb060,0,13,1.6);raiz.add(luzD);const luzI=new THREE.PointLight(0xffc27a,0,46,1.3);luzI.position.set(IG.u+12,IG.piso+6,-IG.v);raiz.add(luzI);
  {const[u,v]=[RECEBE.u+1.2,RECEBE.v],[x,z]=mundo(u,v),troca=(...q)=>V8.sis?V8.sis.trocarMoeda(...q):'O câmbio ainda não abriu.',la=()=>D.dentro===RECEBE;D.receber=RECEBE;
   addInteract('vila',x,z,3.4,'Pedir curativo',()=>{if(D.curou===(gameDay||1))return flashPrompt('Já curaram você hoje. Amanhã, se voltar.');D.curou=gameDay||1;player.hp=player.maxHp;showDialogue('A Casa de Receber','Lavam a ferida com água de chuva e amarram com pano limpo. Não perguntam de onde você vem, só se é a primeira vez. «Da segunda em diante, a gente anota.»');},{cond:la});
   addInteract('vila',x,z,3.4,'Trocar cobre por almas',()=>flashPrompt(troca('alma',3,true)),{cond:la});
   addInteract('vila',x,z,3.4,'Trocar as almas',()=>flashPrompt(troca('alma',player.moedas.alma||0,false)),{cond:()=>la()&&(player.moedas.alma||0)>0});}
  {const[x,z]=mundo(IG.u+20.5,IG.v);addInteract('vila',x,z,3.2,'Pedir a bênção',()=>{if(D.bencao===(gameDay||1))return flashPrompt('A bênção é uma por dia.');D.bencao=gameDay||1;showDialogue('O altar','O padre novo não passa da porta. Quem abençoa é quem está de pé, e hoje é você que está. Alguém atrás põe a mão no seu ombro e diz o seu nome, certo, sem nunca ter ouvido.');V8.lembra&&V8.lembra('custodia','recebeu a bênção de pé',1);},{cond:()=>{const[u,v]=local(player.pos.x,player.pos.z);return u>IG.u&&u<IG.u+IG.hu&&Math.abs(v-IG.v)<IG.hv;}});}
  {const[x,z]=mundo(ADRO.u,ADRO.v);addInteract('vila',x,z,3.6,'Ler o cruzeiro',()=>showDialogue('O cruzeiro','No pé da cruz: «Saímos juntos. Chegamos aqui. Daqui ninguém passou.» Embaixo, mais recente, a giz: «A porta fica aberta. Para todos.» E alguém sublinhou «todos» duas vezes.'));}
  {const q=K.QUADRO,[x,z]=mundo(q.u,q.v+1.1);addInteract('vila',x,z,2.8,'Ler o quadro',()=>showDialogue('Os que saíram','Dezessete papéis, um por cima do outro. Nome, idade, o dia em que passou o portão. Alguns têm um risco: voltou. Dois têm dois riscos. No mais novo a letra é de criança e não há nome, só a pergunta: «alguém viu?»'));}
  /* ================= TEMPO ================= */
  let tt=0,horaV=-1,un=0,confere=true;const sino=[],olho=new THREE.Vector3(1e9,0,0),lc=new THREE.Vector3(),cv=new THREE.Color();
  const toca=(n,dois)=>{for(let k=0;k<n;k++)sino.push([k*2.2,0],[k*2.2+.35,1]);if(dois)sino.push([n*2.2+3,0],[n*2.2+5.2,0]);};
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,d=D.d2(p.x,p.z),on=player.zone==='vila'&&d<1500;if(on&&d<900&&!fase)D.monta();raiz.visible=on&&pronto;if(!on)return;tt+=dt;
    /* quem guardou o jogo na cidade antiga não acorda dentro de parede nova */if(confere){confere=false;if(d<230){const q=local(p.x,p.z);if(D.sd(...q)<.3){const w=mundo(...D.solta(...q));p.x=w[0];p.z=w[1];}}}
    const h=dayCycle.hour,esc=ss(.25,.75,dayCycle.darkness||0),[u,v]=local(p.x,p.z);
    {let q=null;for(const c of CASAS)if(Math.abs(u-c.u)<c.ih[0]-.1&&Math.abs(v-c.v)<c.ih[1]-.05)q=c;D.dentro=q;
     if(q){const f=q.fogo;if(f){luzD.position.set(f[0],q.piso+f[1],-f[2]);luzD.intensity=(q.luz??1)*mix(30,8.5,esc)*(1+.05*Math.sin(tt*7)+.035*Math.sin(tt*17.3+1));}else{luzD.position.set(q.u,q.piso+2.5,-q.v);luzD.intensity=mix(15,8,esc)+.5*Math.sin(tt*7);}}else luzD.intensity=0;}
    const nave=Math.abs(u-IG.u)<IG.hu&&Math.abs(v-IG.v)<IG.hv;D.coberto=(D.coberto||0)+((nave||D.dentro?1:0)-(D.coberto||0))*Math.min(1,dt*2.5);luzI.intensity+=((nave?9+esc*5:0)-luzI.intensity)*Math.min(1,dt*2);
    if(pronto){camera.updateMatrixWorld();raiz.worldToLocal(lc.setFromMatrixPosition(camera.matrixWorld));un-=dt;if(un<=0||olho.distanceTo(lc)>.7){un=.5;olho.copy(lc);D.visiveis=LV.escolhe({position:lc});}
      LV.VID.value=.35+1.25*esc;LV.M.chama.emissiveIntensity=3+4*esc;
      /* a névoa do portão: a cor é a do ar desta hora; de manhã e ao cair da tarde ela sobe a rua */
      const U=VL.veuM.uniforms;if(scene.fog)U.cor.value.copy(cv.copy(scene.fog.color));U.f.value=.55+.45*Math.max(ss(9.5,6.5,h)*ss(3,5,h),ss(15.5,18.5,h),esc*.8);U.t.value=tt;}
    /* o ângelus: seis, doze e dezoito; à meia-noite, ninguém toca, e ele bate duas vezes */
    const hi=Math.floor(h);if(horaV<0)horaV=hi;if(hi!==horaV){horaV=hi;if(d<1100){if(hi===6||hi===12||hi===18)toca(3);else if(hi===0&&!(D.cripta&&(D.cripta.fim||D.cripta.recebeu)))toca(0,true);/* até alguém resolver o Ambrósio (88o) */}}
    for(let i=sino.length-1;i>=0;i--){sino[i][0]-=dt;if(sino[i][0]<=0){const k=sino[i][1];sino.splice(i,1);bellTone(k?117:110,3,.3*Math.max(.06,1-d/1100));}}};
  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),derradeira:{curou:D.curou||0,bencao:D.bencao||0}});
  const _ax=V8.applyExtra;V8.applyExtra=dd=>{_ax(dd);const q=dd&&dd.derradeira||{};D.curou=+q.curou||0;D.bencao=+q.bencao||0;confere=true;};
}
