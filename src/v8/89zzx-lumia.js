/* ---------- V8.89zzx — LUMIA, A CIDADE DO PROFETA (docs/LUMIA-NO-JOGO.md) ----------
   Zona própria, acima do nevoeiro. Só se chega por "tp lumia"; depois da primeira vez, também pela fogueira azul.
   A obra é a mesma da prévia (previas/lumia/mundo.js): build.py junta os arquivos no pacote dados/lumia.js, que só abre na chegada.
   Cada quadro são dois desenhos: a cena de Lumia com a câmera do jogo, e por cima, na mesma profundidade, o corpo e o que ele leva.
   Quem sai devolve a memória. ?lumia=0 desliga tudo. */
lumia:{
  const Z='lumia',cx=-8000,cz=8000,hyp=Math.hypot,{clamp,mix}=V8;
  /* o nome existe mesmo desligada: um save que cite a zona continua abrindo */
  ZONES[Z]={name:'Lumia',sub:'o que você deve, e a quem, e desde quando?',fy:0,cx,cz};wallsByZone[Z]=[];
  if(/[?&]lumia=0/.test(location.search))break lumia;
  const LU=V8.lumia={pronta:false,erro:null,sabe:false,cx,cz};
  /* onde se pisa: x, z, altura, para onde se olha */
  const LUG={chegada:[1.6,54.6,0,Math.PI],praca:[0,20,0,Math.PI],templo:[2.6,-12,.6,Math.PI],oeste:[-28,-22.5,.6,-Math.PI/2],leste:[28,-22.5,.6,Math.PI/2],galeria:[2.4,43.2,-7,Math.PI],cisterna:[0,17,-14,Math.PI],camara:[0,16,-21,Math.PI],tampa:[0,31.9,0,0]};LU.LUG=LUG;
  let O=null,fase=0,chega=null,y=0,caiu=0,fim=0,ux=0,uz=0,fora=0,volta=null,T=0;

  /* ================= MONTAR E DEVOLVER ================= */
  const R=renderer,C0=window.__CHUNK0,CK=THREE.ShaderChunk,off=new THREE.Vector3(cx,0,cz),cor0=new THREE.Color();
  /* a obra foi feita com a luz e a névoa originais do three; o jogo troca pedaços delas. Lumia desenha com os originais e devolve os do jogo */
  const trocas=()=>Object.keys(C0).filter(k=>C0[k]!==CK[k]);let guarda=null,sombra=1;
  const entra=()=>{if(guarda)return;const c={};for(const k of trocas()){c[k]=CK[k];CK[k]=C0[k];}const s=R.shadowMap;guarda={c,exp:R.toneMappingExposure,tm:R.toneMapping,ty:s.type,nu:s.needsUpdate,au:s.autoUpdate,ac:R.autoClear,ca:R.getClearAlpha(),cl:R.getClearColor(cor0).getHex()};
    R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.18;R.autoClear=true;s.type=THREE.PCFShadowMap;s.autoUpdate=false;s.needsUpdate=!!sombra;};
  const sai=()=>{if(!guarda)return;const g=guarda,s=R.shadowMap;guarda=null;Object.assign(CK,g.c);R.toneMapping=g.tm;R.toneMappingExposure=g.exp;R.autoClear=g.ac;R.setClearColor(g.cl,g.ca);s.type=g.ty;s.needsUpdate=g.nu;s.autoUpdate=g.au;};
  const cam=new THREE.PerspectiveCamera(58,1,.1,400);cam.matrixAutoUpdate=true;
  const bin=t=>{const b=atob(t),a=new Uint8Array(b.length);for(let i=0;i<a.length;i++)a[i]=b.charCodeAt(i);return a.buffer;};
  const respira=async()=>{sai();await new Promise(r=>setTimeout(r,0));await new Promise(r=>requestAnimationFrame(r));entra();};
  const monta=()=>{if(fase)return;fase=1;const t0=performance.now();return LU.vem=(async()=>{const A=await __pacote('lumia');LU.t=[Math.round(performance.now()-t0)];entra();const W={};
      const q=await A.fabrica(T3)(T3,{R,cam,W,foto:u=>{const n=u.split('/').pop().replace('.jpg',''),f=A[n]||ILHA_TEX[n]||V8_PELE[n];if(!f)throw new Error('foto que falta no pacote: '+u);return f;},ler:async n=>bin(n==='manto'?A.manto:V8_GENTE),folga:respira});
      q.W=W;
      /* cada material com chave própria: sem isto um programa do jogo, com outra névoa, serviria aqui */
      const vistos=new Set();q.cena.traverse(o=>{for(const m of o.material?[].concat(o.material):[])if(!vistos.has(m)){vistos.add(m);const k=m.customProgramCacheKey;m.customProgramCacheKey=function(){return'lumia|'+k.call(m);};}});q.mats=vistos;
      /* a sombra do corpo: mancha macia no chão */
      q.pe=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.5).rotateX(-Math.PI/2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;void main(){float d=length(u);gl_FragColor=vec4(0.,0.,0.,.62*pow(max(0.,1.-d),1.5));}'}));q.pe.renderOrder=2;q.cena.add(q.pe);
      sombra=1;O=q;LU.O=q;luzes(q);
      /* tudo compila aqui, atrás da tela de carga */
      if(chega)poe(chega);cam.position.set(1.6,2,54.6);cam.lookAt(0,1.5,0);cam.updateMatrixWorld();q.pos.set(1.6,0,54.6);const vis=[];q.cena.traverse(o=>{if(!o.visible){o.visible=true;vis.push(o);}});R.compile(q.cena,cam);for(const o of vis)o.visible=false;
      sai();LU.pronta=true;LU.t.push(Math.round(performance.now()-t0));fase=2;})().catch(e=>{sai();LU.erro=e;fase=2;console.warn('lumia: '+(e&&e.stack||e));});};
  const solta=()=>{if(!O||fase!==2)return;const q=O;O=LU.O=null;LU.pronta=false;fase=0;const tx=new Set();q.cena.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.isInstancedMesh)o.dispose();if(o.shadow&&o.shadow.map){o.shadow.map.dispose();o.shadow.map=null;}});
    for(const m of q.mats){for(const k in m)if(m[k]&&m[k].isTexture)tx.add(m[k]);for(const k in m.uniforms||{}){const v=m.uniforms[k]&&m.uniforms[k].value;if(v&&v.isTexture)tx.add(v);}m.dispose();}if(q.cena.environment)tx.add(q.cena.environment);for(const t of tx)t.dispose();q.RT.dispose();for(const l of raizL.children.splice(0))l.parent=null;LU.soltas=(LU.soltas||0)+1;};
  LU.monta=monta;LU.solta=solta;
  V8.obras.push({zona:Z,perto:()=>true,monta,pronta:()=>!!O||!!LU.erro});

  /* ================= CHÃO, PAREDE, QUEDA ================= */
  const poe=q=>{y=q[2];caiu=0;fim=0;ux=q[0];uz=q[1];if(O)O.pos.set(q[0],y,q[1]);chega=null;};
  {const _f=floorYAt;floorYAt=function(zona,x,z){if(zona!==Z)return _f(zona,x,z);if(!O)return chega?chega[2]:y;if(player.dead)return fim;x-=cx;z-=cz;
      const eu=Math.abs(x+cx-player.pos.x)<.001&&Math.abs(z+cz-player.pos.z)<.001;if(caiu)return-1000;const q=O.piso(x,z,y);return eu&&q>-100?y:q;};}
  const vai=(a,b,c)=>{const q=O.piso(a,b,y);return O.livre(a,b,c)&&q-y<.36;};
  {const _c=collide;collide=function(pos,r,zona='vila'){_c(pos,r,zona);if(zona!==Z||pos!==player.pos||!O)return;let x=pos.x-cx,z=pos.z-cz;const d=hyp(x-ux,z-uz);
      if(caiu||d>4){ux=x;uz=z;return;}
      /* passos curtos: nem correndo nem rolando se atravessa parede */const n=Math.max(1,Math.ceil(d/.2)),px=(x-ux)/n,pz=(z-uz)/n,c=.32;O.pos.set(ux,y,uz);
      for(let i=0;i<n;i++){if(vai(ux+px,uz+pz,c)){ux+=px;uz+=pz;}else if(px&&vai(ux+px,uz,c))ux+=px;else if(pz&&vai(ux,uz+pz,c))uz+=pz;else if(!O.livre(ux,uz,c)){/* preso num canto por um empurrão: sai pelo lado mais perto */for(let k=0,ok=0;k<16&&!ok;k++)for(const e of[.12,.3,.6]){const a=k*Math.PI/8;if(vai(ux+Math.sin(a)*e,uz+Math.cos(a)*e,c)){ux+=Math.sin(a)*e;uz+=Math.cos(a)*e;ok=1;break;}}}const q=O.piso(ux,uz,y);if(q>-100&&q>y)y=Math.min(q,y+.36);O.pos.y=y;}
      pos.x=cx+ux;pos.z=cz+uz;};}
  const perto=()=>[player.pos.x-cx,player.pos.z-cz];
  /* onde estou, para luz, teto e distância da câmera */
  const lugar=()=>{const[x,z]=perto();if(y<-16)return'camara';if(y>-4.6&&y<-.1&&Math.abs(x)<1.1&&z>32.9&&z<38.6)return'poco';if(y<-1.3)return y<-7.4||y<-10.2?(y>-13.7&&x>4.4&&z>24?'escada':'cisterna'):'galeria';if(hyp(x,z+22.5)<15.4)return'templo';if(hyp(x+32,z+22.5)<8)return y>5?'oeste2':'oeste';if(hyp(x-32,z+22.5)<8)return y>5?'leste2':'leste';if(Math.abs(x)>15&&Math.abs(x)<25&&Math.abs(z+22.5)<3.3)return'colunata';return'fora';};LU.lugar=lugar;
  const TETO={fora:1e9,poco:1e9,templo:11.5,oeste:6.3,leste:6.3,oeste2:10.4,leste2:10.4,colunata:4.3,galeria:-2.5,cisterna:-8.7,camara:-14.9},LONGE={fora:6,poco:2.7,templo:5.4,colunata:3.2,galeria:4,cisterna:4,camara:4.6,oeste:2.9,leste:3.1,oeste2:3,leste2:3,escada:2.4};
  (V8.camTeto=V8.camTeto||{})[Z]=()=>{const l=lugar();return l==='escada'?y+2.5:TETO[l];};Object.defineProperty(V8.camDist=V8.camDist||{},Z,{get:()=>LONGE[lugar()]});
  /* a câmera só para no que é alto: parede, coluna, torre. Banco, canteiro e mesa passam por baixo dela */
  (V8.camZ=V8.camZ||{})[Z]=(X,Q,h)=>{if(!O||caiu)return false;const x=X-cx,z=Q-cz,l=lugar(),c=.16;/* no poço da escotilha a câmera fica no vão, ou acima da praça */if(l==='poco'){if(h>.12)return false;const u=Math.abs(x);return h>-1.75?u>.72||z<33.12||z>35.8+Math.max(0,-h-.12)*1.19-.12:u>.72&&h<O.ESC.alt(z)+1.1||h<O.ESC.alt(z)+.15;}
    if(l==='fora'||l==='colunata'||l==='templo'){const d=hyp(x,z+22.5);/* corpo dentro, câmera dentro: da porta para fora a sala é vista como de fora, no escuro */if(l==='templo'&&d>14.6&&hyp(perto()[0],perto()[1]+22.5)<13)return true;if(d>13.9&&d<16.4&&h<18&&!(z>-22.5&&Math.abs(x)<2.3&&h<5.4))return true;for(const s of[-32,32]){const q=hyp(x-s,z+22.5);if(q<8.4&&h<13)return true;}if(d<14)for(let k=0;k<12;k++){const a=k*Math.PI/6;if(hyp(x-11.35*Math.sin(a),z+22.5+11.35*Math.cos(a))<.72)return true;}
      if(l!=='templo'&&Math.abs(x)>15&&Math.abs(x)<25)for(const u of[15.97,18.55,21.45,24.03])for(const w of[-2.4,2.4])if(hyp(Math.abs(x)-u,z+22.5-w)<.42&&h<4.6)return true;if(l==='fora'&&Math.abs(x)>15&&Math.abs(x)<25&&Math.abs(z+22.5)<3.2&&h>4.1&&h<6.4)return true;return hyp(x,z-37.1)<.7&&h<1.8;}
    if(l[0]==='o'||l[0]==='l'){const s=l[0]==='o'?-32:32,q=hyp(x-s,z+22.5),dentro=Math.abs(x)<Math.abs(s);if(q>6.35&&hyp(perto()[0]-s,perto()[1]+22.5)<5)return true;if(q>6.35&&!(dentro&&Math.abs(z+22.5)<.55&&h<3))return true;return hyp(x-s-Math.sign(-s)*3.73,z+22.5-Math.sign(-s)*3.8)<.42;}
    if(l==='cisterna'&&hyp(x/15.6,(z+14.4)/9.8)<1)return false;if(l==='camara'&&hyp(x,z)<8.7)return false;O.pos.set(...[perto()[0],y,perto()[1]]);return!O.livre(x,z,c);};

  /* ================= LUZ DO CORPO ================= */
  /* as chamas de Lumia entram na mesma escolha de luz das do jogo: as seis mais perto do corpo valem */
  const raizL=new THREE.Group();raizL.name='luzes de Lumia';raizL.userData.keep=true;raizL.position.copy(off);raizL.visible=false;scene.add(raizL);
  const luzes=q=>{const G=Math.PI/180,p=(c,i,d,x,h,z)=>{const l=new THREE.PointLight(c,i,d,1.7);l.position.set(x,h,z);raizL.add(l);},P=q.P,f=0xffa552;
    for(const[x,z]of P.lampioes)p(f,16,15,x,3.0,z);for(let k=0;k<12;k++)p(f,15,15,44.9*Math.sin(k*30*G),-3.7,-44.9*Math.cos(k*30*G));for(let k=0;k<8;k++){const a=(22.5+k*45)*G;p(f,9,10,14*Math.sin(a),4.2,-22.5-14*Math.cos(a));}p(f,14,12,0,1.7,-22.5);
    p(f,9,8,-32+P.oeste.vela[0],2.0,-22.5+P.oeste.vela[2]);p(0xc9c2b4,16,9,-32+2.2,3.1,-22.5+5.4);for(const a of[45,135,225,315])p(f,8,9,32+5.6*Math.sin(a*G),3.4,-22.5-5.6*Math.cos(a*G));p(0xe0cba6,22,10,38,2.8,-22.5);
    for(const c of q.U.uCis.value)if(c.y>-90)p(f,12,11,c.x,c.y,c.z);for(let k=0;k<12;k+=2){const a=(15+k*30)*G;p(f,14,12,20.2*Math.sin(a),-18.4,-20.2*Math.cos(a));}for(const a of P.camara.janelas)p(0xb9c8d4,26,17,13*Math.sin(a*G),-15.6,-13*Math.cos(a*G));};
  /* céu, chão, força, sol */
  const AMB={fora:[0x8d7a68,0x2a211a,.95,1.5],colunata:[0x8a735c,0x2c2219,.75,.35],templo:[0x7c6b58,0x2a2018,.62,0],oeste:[0x8a806f,0x2c241b,.6,0],oeste2:[0x8d7f6c,0x2c241b,.85,.5],leste:[0x9a8a70,0x33291d,.8,0],leste2:[0x8d7f6c,0x2c241b,.85,.5],galeria:[0x85705a,0x30241a,.62,0],escada:[0x7a6750,0x2a2018,.55,0],cisterna:[0x7d7a66,0x2a271c,.62,0],camara:[0x7f8486,0x2c2620,.7,0]};LU.AMB=AMB;
  {const q=document.createElement('style');q.textContent='body.emLumia #dark{opacity:.04!important}';document.head.appendChild(q);}/* a noite do jogo escurece a tela; aqui a luz já vem pronta */
  const la={h:C(0),g:C(0),i:.8,s:1};function C(h){return new THREE.Color(h);}const cT=C(0);let dentro=false;
  {const _u=updateSky;updateSky=function(dt){_u(dt);if(player.zone!==Z)return;const a=AMB[lugar()]||AMB.fora,k=Math.min(1,dt*3);la.h.lerp(cT.setHex(a[0]),k);la.g.lerp(cT.setHex(a[1]),k);la.i=mix(la.i,a[2],k);la.s=mix(la.s,a[3],k);
      hemi.color.copy(la.h);hemi.groundColor.copy(la.g);hemi.intensity=la.i;celestialLight.color.setHex(0xffb06a);celestialLight.intensity=la.s;celestialLight.position.set(player.pos.x-36,P.g.position.y+30,player.pos.z-84);celestialLight.target.position.copy(P.g.position);celestialLight.target.updateMatrixWorld();
      scene.fog.density=.0012;scene.fog.color.setHex(0x2a2320);R.toneMappingExposure=1.18;};}

  /* ================= DESENHAR ================= */
  const nada=()=>{},some=[];LU.passa=3;/* 1 só Lumia, 2 só o corpo, 3 os dois */let lt=performance.now();
  const fica=o=>o===P.g||o.isLight||o===raizL||o===V8.loteFogo||o!==skyGroup&&o!==celestialGroup&&(o.position.x||o.position.z)&&hyp(o.position.x-player.pos.x,o.position.z-player.pos.z)<70&&!(o.geometry&&o.geometry.boundingSphere&&o.geometry.boundingSphere.radius>40);
  LU.fica=()=>scene.children.filter(o=>o.visible&&fica(o));
  const desenha=(rr)=>{const n=performance.now(),dt=(n-lt)/1000;lt=n;V8.poseAll(dt);V8.tickShadow();R.info.render.frame++;camera.updateMatrixWorld();
    cam.position.copy(camera.position).sub(off);cam.quaternion.copy(camera.quaternion);cam.scale.set(1,1,1);cam.fov=camera.fov;cam.aspect=camera.aspect;cam.near=camera.near;cam.far=camera.far;cam.projectionMatrix.copy(camera.projectionMatrix);cam.projectionMatrixInverse.copy(camera.projectionMatrixInverse);cam.updateMatrixWorld(true);
    const[x,z]=perto();O.pos.set(x,y,z);if(!V8.pausa)O.U.uT.value+=Math.min(.05,dt);O.ESC.gira(Math.min(.05,dt));if(O.ESC.a!==O.ESC.quer)sombra=1;O.pe.visible=!player.dead&&!caiu;const a=V8.pulo||0;O.pe.position.set(x,y+.02,z);O.pe.scale.setScalar(1+a*.4);
    if(LU.passa&1){entra();try{O.espelha();R.render(O.cena,cam);sombra=0;}finally{sai();}}if(!(LU.passa&2))return;
    /* por cima, na mesma profundidade: o corpo, a chama da tocha, o que caiu no chão */
    some.length=0;for(const o of scene.children)if(o.visible&&!fica(o)){o.visible=false;some.push(o);}const bg=scene.background,ac=R.autoClear,pa=V8.poseAll,ts=V8.tickShadow;scene.background=null;R.autoClear=false;V8.poseAll=nada;V8.tickShadow=nada;
    try{rr();}finally{V8.poseAll=pa;V8.tickShadow=ts;R.autoClear=ac;scene.background=bg;for(const o of some)o.visible=true;}};
  {const _r=R.render;R.render=function(s,c){if(s!==scene||c!==camera||player.zone!==Z)return _r.call(R,s,c);if(!O){/* ainda montando: a tela de carga está por cima */return;}desenha(()=>_r.call(R,s,c));};}

  /* ================= O QUE ACONTECE LÁ ================= */
  const vento=dt=>{const[x,z]=perto(),r=hyp(x,z);if(y<-.5||r<52)return;const k=clamp((r-52)/8,0,1),b=(hyp(player.vel.x,player.vel.z)>.4?1:.35)*(.18+.55*Math.max(0,Math.sin(T*.7)*Math.sin(T*.31+1)));player.pos.x+=x/r*k*b*dt;player.pos.z+=z/r*k*b*dt;};
  const morre=()=>{fim=P.g.position.y;V8.pulo=0;caiu=0;y=fim;if(V8.trapaca&&V8.trapaca.god||player.god){LU.vai('chegada');return;}
    /* não há chão embaixo: o corpo não para, e o Lume vai com ele */const tinha=Math.floor(player.souls||0);player.souls=0;player.hp=0;die();LU.quedas=(LU.quedas||0)+1;const s=document.querySelector('#death .sub');if(s)s.textContent=tinha>0?'Embaixo de Lumia não há chão. O seu Lume caiu com você, e continua caindo.':'Embaixo de Lumia não há chão.';};
  let molhado=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const on=player.zone===Z;raizL.visible=on;
    if(on!==dentro){dentro=on;document.body.classList.toggle('emLumia',on);molhado=player.wet;}
    if(!on){if(O&&!V8.viajando()){const n=performance.now();if(!fora)fora=n;else if(n-fora>20000){fora=0;solta();}}return;}fora=0;if(!O){if(!LU.erro)monta();else if(!V8.viajando()&&!transitioning){/* não montou: ninguém fica no escuro */LU.volta();flashPrompt('O caminho para Lumia não abriu.');}return;}T+=dt;
    if(player.dead)return;LU.sabe=true;
    /* molhado não seca sozinho; um pano ou o fogo tiram muito de uma vez, e isso vale */if(player.wet<molhado&&molhado-player.wet<1)player.wet=molhado;molhado=player.wet;
    const[x,z]=perto(),q=caiu?-1000:O.piso(x,z,y),py=P.g.position.y;if(q>-100)y+=(q-y)*Math.min(1,dt*14);else if(py<-.6)caiu=1;if(caiu){if(py<-26)morre();return;}vento(dt);};
  /* lajes molhadas, sem chuva; o frio da altura entra na conta de sempre */
  {const _t=terrainAt;terrainAt=function(zona,x,z){if(zona!==Z)return _t(zona,x,z);const l=lugar(),f=l==='fora';return{name:f?'lajes de Lumia':'pedra de Lumia',speed:1,stam:1,noise:1.25,shelter:true,cold:f?1.7:l==='colunata'?1.3:.75};};}

  /* ================= IR E VOLTAR ================= */
  LU.vai=n=>{const q=LUG[n]||LUG.chegada;if(V8.viajando()||player.dead)return false;if(player.zone!==Z)volta={x:player.pos.x,z:player.pos.z,yaw:player.yaw,zone:player.zone};chega=q;if(O&&player.zone!==Z)y=q[2];if(LU.erro){LU.erro=null;fase=0;}
    const dv=()=>{if(player.zone===Z&&!transitioning){poe(q);}else setTimeout(dv,30);};teleport(Z,cx+q[0],cz+q[1],q[3]);setTimeout(dv,30);return true;};
  LU.volta=()=>{const v=volta||{x:respawnPoint.x,z:respawnPoint.z,yaw:respawnPoint.yaw,zone:'vila'};teleport(v.zone,v.x,v.z,v.yaw);};
  /* o save guarda de onde se veio: quem continua acorda na ilha, e nenhuma versão antiga encontra uma zona que não conhece */
  {const _s=saveGame;saveGame=function(){const em=player.zone===Z,v=em&&(volta||{x:respawnPoint.x,z:respawnPoint.z,yaw:respawnPoint.yaw,zone:'vila'}),a=[player.zone,player.pos.x,player.pos.z,player.yaw];if(em){player.zone=v.zone;player.pos.x=v.x;player.pos.z=v.z;player.yaw=v.yaw;}let ok;try{ok=_s.apply(this,arguments);}finally{if(em){[player.zone,player.pos.x,player.pos.z,player.yaw]=a;}}
      if(ok&&LU.sabe)try{const d=JSON.parse(localStorage.getItem(SAVE_KEY));d.lumia=1;localStorage.setItem(SAVE_KEY,JSON.stringify(d));}catch(e){console.warn('lumia save',e);}return ok;};
    const _a=applySave;applySave=function(d){LU.sabe=!!(d&&d.lumia);return _a.apply(this,arguments);};}
  {const K=V8.console;if(K){const c=K.C.teleport,_f=c.f,_o=c.op,NOME={'':'chegada',praca:'praca',templo:'templo',oeste:'oeste',leste:'leste',galeria:'galeria',cisterna:'cisterna',camara:'camara'},f=function(a){if(K.sem(a[0]||'')!=='lumia')return _f.apply(this,arguments);const n=NOME[K.sem(a[1]||'')];if(!n){K.diz('Em Lumia: '+Object.keys(NOME).filter(Boolean).join(', ')+'.','e');return;}K.fecha();if(LU.vai(n))K.diz('→ Lumia');};
    for(const k in K.C)if(K.C[k].f===_f)K.C[k].f=f;const op=()=>[...(_o?_o():[]),'lumia'];for(const k in K.C)if(K.C[k].op===_o)K.C[k].op=op;}}
  {const o=openBonfire;openBonfire=function(){o();if(!LU.sabe||!BONFIRES.some(b=>b.azul&&hyp(b.x-bfSpot.x,b.z-bfSpot.z)<1))return;const L=document.getElementById('bfList'),b=document.createElement('button');b.className='bfBtn';b.dataset.bf='lumia';b.innerHTML='<span class="ic">➤</span><span><b>Lumia</b><small>Acima do nevoeiro. O fogo sabe o caminho.</small></span>';b.onclick=()=>{closeBonfire();LU.vai('chegada');};L.insertBefore(b,L.lastElementChild);};}

  /* ================= TECLA E =================
     nunca em luta; dez segundos depois dela, volta (89zzo) */
  const calmo=()=>!!O&&!caiu&&!lockTarget&&!(V8.perigo>0),E=(x,z,r,l,fn,cond)=>addInteract(Z,cx+x,cz+z,r,l,fn,{cond:()=>calmo()&&cond()}),noAlto=()=>y>-1&&y<3;
  E(0,37.1,2.8,'Falar com o Profeta',()=>showDialogue('O Profeta','O que você deve, e a quem, e desde quando?'),noAlto);
  /* ================= A LOJA DO PROFETA =================
     Decidido por Felipe em 28/12: todos os itens da lista, estoque infinito, o item sai de Lumia, preço normal de mercado pesado por poder e raridade.
     O preço é o da ficha: sem estação, sem pechincha, igual para todos. Dois pisos: o da raridade e o que a ilha paga pelo mesmo item, para ninguém enriquecer revendendo */
  if(V8.LOJAS&&V8.catalogo&&V8.abreLoja){const LO=V8.LOJAS,FALA='O que você deve, e a quem, e desde quando?',PISO={incomum:28,raro:90,epico:300,unico:700,lendario:700};
    LO.profeta=['O Profeta',FALA,()=>false,[],0,[0,24]];let na=false,cat='w',praca=null;
    const A=k=>k.split(':')[0],rar=k=>V8.raridadeItem?V8.raridadeItem(String(k).split('#')[0]):'comum'/* no lado vender a chave traz '#estado': sem cortar, a raridade da arma quebrava */,GR=[['w','Armas',k=>A(k)==='w'],['a','Armaduras',k=>A(k)==='a'],['p','Vestes e joias',k=>A(k)==='p'],['e','Escudos',k=>/^k:esc_/.test(k)],['m','Comida, cura e munição',k=>/^[cm]:|^k:(con_|prep_|st_|carne|sopa|racao|remedio|armadilha|sec_)/.test(k)],['d','Mercadoria e achados',()=>true]],grupo=k=>GR.find(g=>g[2](k))[0];
    const revenda=k=>{let m=0;for(const id in LO){if(id==='profeta')continue;let ok=false;try{ok=LO[id][2](k);}catch(e){}if(!ok)continue;let f=id==='nevoa'?1.2:id==='receptador'?.7:1;for(const[re,x]of LO[id][6]||[])if(re.test(k)){f*=x;break;}m=Math.max(m,f);}return m?_pr(k,true).p*m*1.25:0;};
    const _pr=V8.preco,justo=k=>{const r=rar(k),v=V8.valor(k);return Math.max(1,Math.round(v),/^[wap]:/.test(k)?PISO[r]||1:1,Math.ceil(revenda(k)));};
    V8.preco=function(k,vende,e){return na&&!vende?{p:justo(k),why:'',t:0}:_pr(k,vende,e);};
    const enche=()=>{V8.loja('profeta').st=Object.fromEntries(V8.catalogo.lista().filter(k=>grupo(k)===cat).sort((a,b)=>justo(a)-justo(b)).map(k=>[k,99]));};
    const _al=V8.abreLoja;V8.abreLoja=function(id){na=id==='profeta';if(na){praca={...market.prices};V8.loja('profeta');enche();}return _al.apply(this,arguments);};
    const _tm=toggleMarket;toggleMarket=function(){const r=_tm.apply(this,arguments);if(!marketOpen&&na){na=false;delete V8.lojas.profeta;}return r;};
    /* quem pergunta não afirma */const DIZ=[[/^Falta Lume/,'E com que Lume você ia pagar?'],[/^É seu/,'É seu. De quem era?'],[/^Levou (\d+)/,'Levou $1. Vai fazer falta a quem?'],[/^Você já tem/,'Você já tem uma igual. Para que duas?'],[/^Não cabe/,'Não cabe. O que você larga?']];
    const _rm=renderMarket;renderMarket=function(){if(na&&marketOpen){enche();/* comprar aqui não mexe no preço da praça da ilha */Object.assign(market.prices,praca);}_rm.apply(this,arguments);if(!na||!marketOpen)return;const el=document.getElementById('marketBox'),ab=el&&el.querySelector('.ab'),f=el&&el.querySelector('.ca p');if(!ab)return;
      if(f)for(const[re,s]of DIZ){const m=f.textContent.match(re);if(m){f.textContent=s.replace('$1',m[1]||'');break;}}
      for(const s of el.querySelectorAll('.v8l'))s.querySelectorAll('small').forEach((q,i)=>{q.textContent=i?'':NOMR[rar(s.dataset.k)]||'';});
      /* preserva as abas Na banca / Vender do seu (nos com handler do
         renderMarket); categorias entram depois, so no lado comprar */
      ab.style.flexWrap='wrap';const vendendo=!!ab.querySelector('[data-l="v"].on');
      if(!vendendo&&!ab.querySelector('[data-g]')){const sep=document.createElement('span');sep.textContent='·';sep.style.opacity='.5';ab.appendChild(sep);
        for(const g of GR){const b=document.createElement('button');b.className='v8f'+(g[0]===cat?' on':'');b.dataset.g=g[0];b.textContent=g[1];
          b.onclick=()=>{cat=g[0];renderMarket();const l=el.querySelector('.v8li');if(l)l.scrollTop=0;};ab.appendChild(b);}}};
    const NOMR={comum:'comum',incomum:'incomum',raro:'raro',epico:'épico',unico:'único',lendario:'único'};
    LU.loja={justo,grupo,GR,poe:c=>{cat=c;renderMarket();},revenda};
    E(0,37.1,2.8,'Ver o que o Profeta tem',()=>V8.abreLoja('profeta'),noAlto);}
  /* a escotilha: só se mexe com o vão livre; por baixo também abre, para ninguém ficar preso */
  const EV=()=>O.ESC,sobre=c=>EV().dentro(...perto(),c),gira=v=>{EV().quer=v;sombra=1;};
  E(0,34.4,2.7,'Abrir a escotilha',()=>sobre(.22)?flashPrompt('Você está em cima dela.'):gira(1),()=>noAlto()&&!EV().quer);
  E(0,34.4,2.7,'Fechar a escotilha',()=>{if(!sobre(.3))gira(0);},()=>y>-.05&&y<3&&!!EV().quer&&!sobre(.3));
  E(0,35.9,2.6,'Abrir a escotilha',()=>gira(1),()=>y<-1.3&&y>-4.6&&!EV().quer);
  E(-3.6,55.4,1.6,'Voltar',()=>LU.volta(),noAlto);
  /* fragmento, nunca o caderno inteiro; nome de afogado não se diz */
  const FR=['A tinta correu. Sobrou uma data, um barco sem remo e o começo de uma letra.','Três linhas riscadas por cima. Quem riscou voltou depois e escreveu de novo, mais fundo.','“…foi buscar o irmão e a maré trouxe só o chapéu.” O nome está ali. Você lê com a boca fechada.','A folha grudou na de baixo. Pelo avesso dá para ver que as duas têm o mesmo sobrenome.','Esta página está em branco. Alguém passou a mão nela muitas vezes.'];let fr=-1;
  E(-32.62,-22.3,2.6,'Ler o caderno dos nomes',()=>{fr=(fr+1)%FR.length;showDialogue('Caderno dos nomes',FR[fr]);},noAlto);
  E(32.25,-25.5,2.7,'Beber do cântaro de Mirem',()=>V8.faz('bebendo',2,()=>{player.thirst=100;flashPrompt('A água está fria e não acaba. Ninguém cobra.');}),noAlto);
}
