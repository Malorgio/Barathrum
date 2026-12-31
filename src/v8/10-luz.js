/* ---------- V8.1 — LUZ: uma só autoridade ----------
   As camadas V6.1/V7/V7.2 multiplicavam exposição, hemisfério e névoa umas
   sobre as outras e os presets eram refeitos a cada quadro (efeito nulo).
   Aqui o resultado final é definido uma vez, a partir da hora, do clima e do
   lugar. O albedo também é corrigido: cor escura × textura escura deixava o
   chão refletindo ~0,3% da luz, e nenhuma exposição conserta isso. */
{
  const C=h=>new THREE.Color(h);
  /* hora, sol/lua cor, força, hemi céu, hemi chão, força, topo, meio, horizonte, exposição, densidade */
  const KEYS=[
   [0.0, 0x8fabd6,1.9,0x5f7699,0x262226,1.35,0x04070f,0x0c1626,0x1d2a3c,1.48,0.0064],
   [4.6, 0x92add4,1.8,0x63789a,0x282326,1.35,0x060b16,0x122036,0x2b3646,1.46,0.0072],
   [5.8, 0xff9a62,1.10,0x7c86a0,0x2c231e,0.80,0x1b2c48,0x5a6076,0xb07a5c,1.16,0.0088],
   [7.0, 0xffc08a,2.60,0xa2b0bf,0x4a3c2e,1.00,0x3b5a78,0x8c9aa4,0xd2b592,1.04,0.0070],
   [9.5, 0xffe2bd,3.50,0xb4c2cd,0x5a4b38,1.18,0x4c6c88,0x97a6ae,0xb9b9ac,0.98,0.0050],
   [12.5,0xfff1d8,3.90,0xbccad2,0x64543e,1.26,0x55758f,0xa0aeb4,0xbdbfb6,0.96,0.0044],
   [15.5,0xffe4b8,3.55,0xb4c0c8,0x5c4c37,1.16,0x4c6a84,0x99a5a8,0xc3b89f,0.98,0.0048],
   [17.4,0xffb877,2.70,0x9ea4ac,0x4c3a2a,0.96,0x34506c,0x84878c,0xd39d68,1.14,0.0060],
   [18.6,0xf0935e,1.70,0x848aa6,0x3a2c26,1.30,0x22304c,0x5c5a6c,0x9a7460,1.62,0.0074],
   [19.6,0x8ba4cc,1.5,0x607498,0x262226,1.35,0x0a1122,0x1c2840,0x443c4a,1.50,0.0074],
   [24.0,0x8fabd6,1.9,0x5f7699,0x262226,1.35,0x04070f,0x0c1626,0x1d2a3c,1.48,0.0064]
  ].map(k=>({h:k[0],dir:C(k[1]),dirI:k[2],sky:C(k[3]),gnd:C(k[4]),hemiI:k[5],
    top:C(k[6]),mid:C(k[7]),hor:C(k[8]),exp:k[9],fog:k[10]}));
  /* interiores: cor do ambiente, força, névoa, exposição — vela e fogo mandam */
  const ROOMS={
    catedral:[0x77809c,0x221c1c,0.58,0x0b0c12,0.0110,1.20],
    cripta:  [0x8e98a8,0x2c2622,3.10,0x0b0b0c,0.0200,1.55],
    mina:    [0x9a9488,0x3a3028,2.60,0x0c0b0a,0.0230,1.50],
    taverna: [0xb98a5a,0x3a2413,0.72,0x140c06,0.0060,1.10],
    cabana:  [0xb08a62,0x33210f,0.66,0x120b06,0.0060,1.10],
    masmorra:[0x8e96a6,0x2a2422,2.60,0x0b0b0c,0.0220,1.50],
    prisao:  [0x8e96a6,0x2a2422,2.40,0x0b0b0c,0.0180,1.45],
    casa:    [0xb08a62,0x33210f,0.66,0x120b06,0.0060,1.10],
    padrao:  [0x8a888c,0x2a221c,2.20,0x0b0a09,0.0160,1.40]};
  /* subterrâneo (fase 2 do ambiente): o escuro fica na distância e na névoa, não no chão sob os pés */
  /* território: pequena torção de cor e densidade, sempre com transição */
  const LANDS=[]; // substituído pela bíblia atmosférica (12-ar.js)

  /* ---- céu: gradiente + halo do astro + nuvens de uma textura de ruído ---- */
  const N=256,cv=document.createElement('canvas');cv.width=cv.height=N;
  {const g=cv.getContext('2d'),im=g.createImageData(N,N);
   const per=(x,y,p)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,h=y-j,u=f*f*(3-2*f),v=h*h*(3-2*h),
     w=(a,b)=>V8.hash2(((a%p)+p)%p+p*3.1,((b%p)+p)%p+p*1.7);
     return (w(i,j)*(1-u)+w(i+1,j)*u)*(1-v)+(w(i,j+1)*(1-u)+w(i+1,j+1)*u)*v;};
   for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0,a=0.5,p=4;
     for(let o=0;o<6;o++){s+=a*per(x/N*p,y/N*p,p);a*=0.5;p*=2;}
     const k=(y*N+x)*4,v=V8.clamp(s,0,1)*255;im.data[k]=im.data[k+1]=im.data[k+2]=v;im.data[k+3]=255;}
   g.putImageData(im,0,0);}
  const cloudTex=new THREE.CanvasTexture(cv);cloudTex.wrapS=cloudTex.wrapT=THREE.RepeatWrapping;
  V8.noiseTex=cloudTex;
  const dome=skyGroup.userData.dome;
  const U={topColor:{value:C(0)},midColor:{value:C(0)},horizonColor:{value:C(0)}, // lidos pela camada antiga
    top:{value:C(0)},mid:{value:C(0)},hor:{value:C(0)},sunCol:{value:C(0xffffff)},
    sunDir:{value:new THREE.Vector3(0,1,0)},sunVis:{value:1},cover:{value:0.4},t:V8.uTime,nz:{value:cloudTex}};
  dome.material=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:U,
    vertexShader:'varying vec3 vD;void main(){vD=(modelMatrix*vec4(position,0.0)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:`uniform vec3 top,mid,hor,sunCol,sunDir;uniform float sunVis,cover,t;uniform sampler2D nz;varying vec3 vD;
      void main(){vec3 d=normalize(vD);float h=d.y;
        vec3 c=mix(hor,mid,smoothstep(-0.02,0.26,h));c=mix(c,top,smoothstep(0.20,0.75,h));
        float s=max(dot(d,sunDir),0.0);
        c+=sunCol*sunVis*(pow(s,6.0)*0.10+pow(s,48.0)*0.22)*(1.0-cover*0.6);
        if(h>0.015){vec2 uv=d.xz/(h+0.16);
          float a=texture2D(nz,uv*0.055+vec2(t*0.0011,t*0.0004)).r;
          float b=texture2D(nz,uv*0.17-vec2(t*0.0017,0.0)).r;
          float n=a*0.72+b*0.28;
          float lo=mix(0.60,0.30,cover);
          float m=smoothstep(lo,lo+0.26,n)*smoothstep(0.015,0.22,h);
          vec3 lit=mix(hor,vec3(dot(mid,vec3(0.333)))*1.35+sunCol*0.10*sunVis,0.55);
          vec3 drk=mix(mid,hor,0.35)*0.50;
          vec3 cl=mix(lit,drk,smoothstep(lo+0.10,lo+0.42,n));
          cl+=sunCol*sunVis*pow(s,10.0)*0.22*(1.0-smoothstep(lo,lo+0.3,n));
          c=mix(c,cl,m*0.88);}
        gl_FragColor=vec4(c,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});
  dome.renderOrder=-20;
  skyGroup.scale.setScalar(5);celestialGroup.scale.setScalar(5); // astros atrás das montanhas

  /* ---- ambiente de reflexão por momento do dia (mesmo formato: sem recompilar) ---- */
  const envs=[];
  {const pm=new THREE.PMREMGenerator(renderer);
   const mk=(a,b,c,d)=>{const q=document.createElement('canvas');q.width=64;q.height=32;
     const g=q.getContext('2d'),gr=g.createLinearGradient(0,0,0,32);
     gr.addColorStop(0,a);gr.addColorStop(0.48,b);gr.addColorStop(0.53,c);gr.addColorStop(1,d);
     g.fillStyle=gr;g.fillRect(0,0,64,32);
     const tx=new THREE.CanvasTexture(q);tx.mapping=THREE.EquirectangularReflectionMapping;
     tx.colorSpace=THREE.SRGBColorSpace;const r=pm.fromEquirectangular(tx).texture;tx.dispose();return r;};
   envs.push(mk('#141b28','#20293a','#12100f','#090808'));  // noite
   envs.push(mk('#3c4a60','#8a6a58','#33261e','#15100d'));  // crepúsculo
   envs.push(mk('#7b8fa4','#a9aca8','#5a4e3e','#2a231b'));  // dia
   envs.push(mk('#1c1611','#3a2818','#1c130c','#0c0806'));  // interior quente
   envs.push(mk('#12141a','#23262e','#121110','#080707'));  // interior frio
   pm.dispose();
   scene.environment=envs[0];/* o tamanho do reflexo entra no programa de cada material: com o do jogo já aqui, o título prepara os certos (eram 41 recompilados no Novo jogo) */}
  scene.traverse(o=>{if(o.isMesh&&o.material&&o.material.isMeshStandardMaterial)o.material.envMapIntensity=0.8;});

  /* ---- albedo: levanta o que estava preto, sem lavar o que já estava certo ---- */
  const meanOf=new WeakMap(),meanIm=new WeakMap();/* por textura e por imagem: a mesma foto serve a muitas texturas */
  function texMean(tx){
    if(!tx||!tx.image)return 1;
    if(meanOf.has(tx))return meanOf.get(tx);
    const im=tx.image;if(im.complete===false||!(im.width>0))return null;
    const foto=im instanceof HTMLImageElement;if(foto&&meanIm.has(im)){meanOf.set(tx,meanIm.get(im));return meanIm.get(im);}
    const q=document.createElement('canvas');q.width=q.height=8;const g=q.getContext('2d',{willReadFrequently:true});
    let m=0.2;try{g.drawImage(im,0,0,8,8);const d=g.getImageData(0,0,8,8).data;let s=0;
      const c=new THREE.Color();for(let i=0;i<64;i++){c.setRGB(d[i*4]/255,d[i*4+1]/255,d[i*4+2]/255,THREE.SRGBColorSpace);s+=V8.lum(c);}
      m=s/64;}catch(e){}
    meanOf.set(tx,m);if(foto)meanIm.set(im,m);return m;}
  V8.fixAlbedo=function(m){
    if(!m||!m.isMeshStandardMaterial||m.userData.v8a)return true;
    const mean=texMean(m.map);if(mean===null)return false;
    m.userData.v8a=true;
    if(m.metalness>0.5){ // metal: cor é o próprio reflexo
      const L=V8.lum(m.color)*mean,want=Math.max(L,0.30);
      if(L>0)m.color.multiplyScalar(Math.min(want/L,6));
      m.metalness=Math.min(m.metalness,0.86);m.roughness=Math.max(m.roughness,0.34);return true;}
    const L=V8.lum(m.color)*mean;
    const want=0.026+Math.pow(Math.max(L,0.0002),0.54)*0.34;
    const g=V8.lum(m.color);{const c=m.color,az=c.b>c.r*1.12&&c.b>=c.g;c.lerp(new THREE.Color(g,g,g),az?0.80:0.42);} // mundo gasto: menos saturação
    if(L>0.0001&&want>L)m.color.multiplyScalar(want/L);
    return true;};
  let pend=true;
  const varreUm=o=>{let ok=true;
      if(o.isPointLight&&!o.userData.pool)regLight(o);
      if(!o.isMesh||!o.material)return ok;
      if(Array.isArray(o.material)){for(const m of o.material)ok=V8.fixAlbedo(m)&&ok;}
      else ok=V8.fixAlbedo(o.material)&&ok;return ok;};
  V8.sweep=function(){let ok=true;scene.traverse(o=>{ok=varreUm(o)&&ok;});pend=!ok;return ok;};

  /* ---- luz local: seis luzes fixas servem todas as fontes do mundo ----
     Antes, a quantidade de PointLight visíveis mudava ao andar e o three.js
     recompilava todos os shaders (52 → 134 programas, engasgos de 100+ ms). */
  const POOL=6,pool=[],sources=[];
  function regLight(l){if(l.userData.src)return;l.userData.src=true;l.visible=false;sources.push(l);}
  /* uma luz fora das vagas muda a conta de luzes, e todos os materiais são remontados: parada de 3 a 14 s (28/12) */V8.regLuz=regLight;V8.regLuzes=()=>scene.traverse(o=>{if(o.isPointLight&&!o.userData.pool)regLight(o);});
  for(let i=0;i<POOL;i++){const l=new THREE.PointLight(0xff8a3a,0,20,1.8);l.userData.pool=true;
    scene.add(l);pool.push({l,src:null,k:0,sombra:i===0});}V8.luzSombra=pool[0];
  const _wp=new THREE.Vector3();let selT=0;
  function shown(o){for(let p=o.parent;p;p=p.parent){if(p===scene)return true;if(!p.visible)return false;}return false;}
  V8.updateLights=function(dt){
    selT-=dt;
    if(selT<=0){selT=0.2;
      const cand=[];
      for(let i=sources.length-1;i>=0;i--){const s=sources[i];
        if(s.intensity<=0.01)continue;
        s.getWorldPosition(_wp);const d=_wp.distanceTo(player.pos)-(player.zone==='vila'?0:0);
        const dy=Math.abs(_wp.y-P.g.position.y);
        if(Math.hypot(_wp.x-player.pos.x,_wp.z-player.pos.z)>58||dy>30)continue;
        if(!shown(s))continue;
        cand.push([s,d-(s===playerLight?40:0)-Math.min(s.distance||20,30)*0.35]);}
      cand.sort((a,b)=>a[1]-b[1]);
      const want=cand.slice(0,POOL).map(c=>c[0]);
      /* a vaga com sombra segue o fogo de chão mais perto, não o primeiro que chegou */
      const sB=want.find(s=>s.userData.sombra);
      /* sem fogo de chão, a vaga da sombra fica vazia e sobram cinco: pedir seis deixava de fora quem chegasse por último, mesmo a luz mais perto */
      if(!sB&&want.length===POOL)want.pop();
      for(const p of pool)if(p.src&&(!want.includes(p.src)||p===pool[0]&&p.src!==sB))p.out=true;else p.out=false;
      /* a primeira luz é a única que projeta sombra: fica guardada para fogo de chão */
      for(const s of want)if(!pool.some(p=>p.src===s)){const f=s===sB?(pool[0].src?null:pool[0]):pool.find(p=>!p.src&&!p.sombra);if(f){f.src=s;f.k=0;f.out=false;}}}
    for(const p of pool){if(!p.src){p.l.intensity=0;continue;}
      p.k=V8.clamp(p.k+(p.out?-dt:dt)*3.2,0,1);
      if(p.out&&p.k<=0){p.src=null;p.l.intensity=0;continue;}
      p.src.getWorldPosition(p.l.position);p.l.color.copy(p.src.color);
      p.l.distance=p.src.distance;p.l.decay=p.src.decay;
      p.l.intensity=p.src.intensity*p.k*V8.fireGain*(V8.escuro??1);}
  };
  V8.fireGain=1;V8.lightInfo=()=>({pool:pool.filter(p=>p.src).length,sources:sources.length});
  const _add=scene.add;
  scene.add=function(...os){for(const o of os)if(o&&o.isObject3D)o.traverse(c=>{
      if(c.isPointLight&&!c.userData.pool)regLight(c);
      else if(c.isMesh&&c.material&&!Array.isArray(c.material)){V8.fixAlbedo(c.material);
        if(c.material.isMeshStandardMaterial)c.material.envMapIntensity=0.8;}});
    return _add.apply(scene,os);};

  /* ---- silhuetas distantes (marcos V7): recebem cor da hora, não cor fixa ---- */
  const farMats=new Map();V8.farMats=farMats;
  scene.traverse(o=>{const m=o.isMesh&&o.material;
    if(m&&m.isMeshBasicMaterial&&m.fog===false&&m.blending===THREE.NormalBlending&&!farMats.has(m)){
      if(o.parent&&(o.parent===skyGroup||o.parent===celestialGroup))return;
      const gp=o.geometry.parameters||{};if(o.geometry.type==='ConeGeometry'&&gp.height>=30){o.visible=false;o.userData.v8off=true;return;} // agulhas chapadas: a serra nova cobre
      o.getWorldPosition(_wp);const d=Math.hypot(_wp.x,_wp.z);
      if(d<120&&!o.isInstancedMesh)return;
      if(V8.lum(m.color)>0.3)return; // janela acesa
      farMats.set(m,{base:m.color.clone(),d:Math.max(d,300)});m.transparent=false;m.opacity=1;m.needsUpdate=true;}});

  /* ---- estado final ---- */
  const S={dir:C(0),sky:C(0),gnd:C(0),top:C(0),mid:C(0),hor:C(0),fog:C(0),dirI:1,hemiI:1,exp:1,dens:0.005};
  const tA=C(0),tB=C(0);let roomK=player.zone!=='vila'?1:0,land={k:0,fog:1,hemi:1,sun:1,tint:C(0x808080)},lastEnv=-1,flash=0,lastFl=0;
  V8.S=S;V8.aerial={hor:{value:C(0)},k:{value:0.0014}};
  const _us=updateSky;
  updateSky=function(dt){
    _us(dt);
    const indoor=player.zone!=='vila',w=weather.cur,h=dayCycle.hour;
    /* a tabela das oito fases do ciclo de 90 minutos (05b) manda; a tabela por hora fica para ?ciclo=antes */
    if(V8.ciclo&&V8.ciclo.ativo)V8.ciclo.amostra(S);else{
    let i=0;while(i<KEYS.length-2&&h>KEYS[i+1].h)i++;
    const a=KEYS[i],b=KEYS[i+1],f=V8.ss(0,1,(h-a.h)/(b.h-a.h));
    for(const k of['dir','sky','gnd','top','mid','hor'])S[k].copy(a[k]).lerp(b[k],f);
    for(const k of['dirI','hemiI','exp'])S[k]=V8.mix(a[k],b[k],f);
    S.dens=V8.mix(a.fog,b.fog,f);}
    const cover=indoor?0.5:V8.clamp(0.30+w.fog*9+w.rainAmt*0.45+w.storm*0.5+w.snow*0.35+w.dark*0.12-w.clear*0.34,0.04,1);
    V8.cover=cover;
    if(!indoor){
      /* território com transição */
      let best=null,bk=0;for(const L of LANDS){const k=V8.ss(L.r,L.r*0.45,Math.hypot(player.pos.x-L.x,player.pos.z-L.z));if(k>bk){bk=k;best=L;}}
      const r=Math.min(1,dt*0.9);
      land.k+=((best?best.k*bk:0)-land.k)*r;land.fog+=((best?V8.mix(1,best.fog,bk):1)-land.fog)*r;
      land.hemi+=((best?V8.mix(1,best.hemi,bk):1)-land.hemi)*r;land.sun+=((best?V8.mix(1,best.sun,bk):1)-land.sun)*r;
      if(best)land.tint.lerp(tA.setHex(best.tint),r);
      const day=dayCycle.daylight;
      /* nuvem: tira direção do sol, devolve parte como luz difusa */
      const gray=tA.copy(S.mid).lerp(S.hor,0.4);const L=V8.lum(gray);gray.setRGB(L*0.96,L,L*1.05);
      const ck=V8.ss(0.35,1,cover);
      S.top.lerp(gray,ck*0.75);S.mid.lerp(gray,ck*0.70);S.hor.lerp(gray,ck*0.80);
      const dim=1-ck*(0.30+w.storm*0.22);S.top.multiplyScalar(dim);S.mid.multiplyScalar(dim);S.hor.multiplyScalar(dim);
      S.dirI*=(1-ck*0.74)*land.sun;S.hemiI*=(1+ck*0.22*day)*(1-w.storm*0.22)*land.hemi;
      tB.copy(land.tint).multiplyScalar(V8.lum(S.hor)/Math.max(0.02,V8.lum(land.tint)));
      S.fog.copy(S.hor).lerp(S.mid,0.34).lerp(tB,land.k);
      S.dens=S.dens*land.fog+w.fog*0.34+w.rainAmt*0.0032+w.snow*0.0040;
      S.dens=Math.min(S.dens,0.034);
      /* relâmpago: clarão curto, azul-osso, nunca tela branca */
      if(weather.flashT>lastFl+0.5)flash=1;lastFl=weather.flashT||0;flash=Math.max(0,flash-dt*5);
      const fl=flash*flash;
      celestialLight.color.copy(S.dir);celestialLight.intensity=S.dirI+fl*2.4;
      hemi.color.copy(S.sky);hemi.groundColor.copy(S.gnd);hemi.intensity=S.hemiI+fl*1.6;
      scene.fog.color.copy(S.fog);scene.fog.density=S.dens;scene.background.copy(S.fog);
      renderer.toneMappingExposure=S.exp;
      U.top.value.copy(S.top);U.mid.value.copy(S.mid);U.hor.value.copy(S.fog).lerp(S.hor,0.5);
      U.cover.value+=(cover-U.cover.value)*Math.min(1,dt*0.5+(V8.ready?0:1));
      const sun=dayCycle.sunElev>-0.04;U.sunDir.value.copy(sun?dayCycle.sunDir:dayCycle.moonDir);
      U.sunCol.value.copy(S.dir);U.sunVis.value=(sun?V8.ss(-0.08,0.12,dayCycle.sunElev):V8.ss(0,0.2,dayCycle.moonElev)*0.16)*(1-ck*0.85);
      sunMesh.visible=sunMesh.visible&&ck<0.8;sunHalo.visible=sunHalo.visible&&ck<0.9;
      starMat.opacity=Math.min(starMat.opacity,V8.ss(0.10,-0.10,dayCycle.sunElev)*(1-V8.ss(0.35,0.8,cover)));
      milkyMat.opacity=starMat.opacity*0.45;
      V8.fireGain=V8.mix(1.9,0.55,day);
      V8.aerial.hor.value.copy(U.hor.value);V8.aerial.k.value=0.0011+S.dens*0.10+ck*0.0005;
      /* passo da sombra preso à grade de texels: sombra não treme ao andar */
      const sc=celestialLight.shadow.camera,tx=(sc.right-sc.left)/celestialLight.shadow.mapSize.x;
      const tg=celestialLight.target.position;
      const ddx=celestialLight.position.x-tg.x,ddy=celestialLight.position.y-tg.y,ddz=celestialLight.position.z-tg.z;
      const fx=player.pos.x-Math.sin(camYaw)*-14,fz=player.pos.z-Math.cos(camYaw)*-14; // foco à frente da câmera
      const gx=Math.round(fx/tx/8)*tx*8,gz=Math.round(fz/tx/8)*tx*8,gy=groundH(player.pos.x,player.pos.z);
      tg.set(gx,gy,gz);celestialLight.position.set(gx+ddx,gy+ddy,gz+ddz);celestialLight.target.updateMatrixWorld();
      for(const [m,v] of farMats){const k=1-Math.exp(-v.d*V8.aerial.k.value);
        m.color.copy(v.base).multiplyScalar(0.25+day*1.5).lerp(U.hor.value,k);}
    }else{
      const R=ROOMS[player.zone]||(player.zone.startsWith('casa')?ROOMS.casa:ROOMS.padrao);
      celestialLight.intensity=0;
      hemi.color.setHex(R[0]);hemi.groundColor.setHex(R[1]);hemi.intensity=R[2];
      scene.fog.color.setHex(R[3]);scene.background.setHex(R[3]);scene.fog.density=R[4];
      renderer.toneMappingExposure=R[5];V8.fireGain=1.0;
    }
    const en=indoor?(['taverna','cabana'].includes(player.zone)||player.zone.startsWith('casa')?3:4):
      dayCycle.sunElev>0.22?2:dayCycle.sunElev>-0.10?1:0;
    if(en!==lastEnv){lastEnv=en;scene.environment=envs[en];}
    const wet=indoor?0:V8.clamp(w.rainAmt*1.1,0,1);V8.wet+=(wet-V8.wet)*Math.min(1,dt*0.25);
    V8.uTime.value=t;V8.uWind.value=w.wind;
    V8.updateLights(dt);
  };
  /* nunca mais alternar castShadow/visible de luz: só intensidade */
  updateAdaptiveQuality=function(){};
  if(celestialLight.shadow){celestialLight.shadow.normalBias=0.04;celestialLight.shadow.radius=2.2;}
  /* sombra do sol em quadros alternados: metade do custo, atraso de 1 quadro */
  let sf_=0;renderer.shadowMap.autoUpdate=false;V8.tickShadow=()=>{renderer.shadowMap.needsUpdate=player.zone==='vila'&&(sf_^=1)===1;};
  /* a ronda pelo mundo inteiro num quadro só dava um tranco a cada 4 s: agora são 600 peças por quadro */
  let sw=0,ronda=null,rOk=true;V8.tickSweep=dt=>{if(!ronda){sw-=dt;if(sw>0)return;ronda=[scene];rOk=true;}
    for(let n=600;n&&ronda.length;n--){const o=ronda.pop();if(!varreUm(o))rOk=false;for(const c of o.children)ronda.push(c);}
    if(!ronda.length){ronda=null;pend=!rOk;sw=pend?0.5:4;}};

  /* ---- película: filtro CSS do canvas, vinheta tripla e grão fora ---- */
  const st=document.createElement('style');st.textContent=`
    canvas{filter:none!important}
    #grainFx{opacity:.022!important}
    #postFx{background:radial-gradient(ellipse at center,transparent 62%,rgba(3,3,4,.30) 100%)!important}
    .vignette{display:none!important}`;
  document.head.appendChild(st);
}
