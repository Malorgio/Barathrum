/* ---------- V8.30 — O VALE DO RIO FRIO, EM MALHA PRÓPRIA ----------
   O vale de referência é o quadro que a vila olha ao norte. O anel do horizonte tem um
   vértice a cada 15 a 20 m e cor por vértice; aqui o chão tem 3 a 8 m entre vértices,
   estrato na rocha, textura de verdade (Poly Haven, CC0: aerial_grass_rock, rock_wall_08,
   forrest_ground_01) e neve que obedece à inclinação e à face norte.
   O anel deixa de desenhar este retângulo (20-territorio.js) e esta malha repete a altura e
   a cor dele nas bordas, para não haver emenda. Tudo é filho da serra: aparece e some com ela.
   Rumo do vale 8°; t ao longo do vale, l para o lado (16-dentes.js, V8.vale). */
{
  const {ss,mix,clamp,fbm}=V8,VL=V8.vale,hyp=Math.hypot,TX=V8.TX;
  const T0=200,T1=860,LM=560,NT=230,NL=170;
  const q01=r=>Math.pow(clamp((r-196)/854,0,1),1/1.35);
  /* ---- altura: a do anel, mais o estrato da rocha e o leito do rio ---- */
  const rioT0=228,rioT1=640,rioL=t=>VL.rioLat(t)*.8;
  const base=(x,z)=>{const D=V8.dentes(x,z);return[D.h+6*(1-q01(hyp(x,z))),D];};
  const detalhe=(x,z,b,g,t,l)=>{const e=ss(0,45,Math.min(t-T0,T1-t,LM-Math.abs(l)));if(e<=0)return 0;
    const ing=ss(.45,1.15,g),s=b/7.5+fbm(x*.008+2,z*.008+5,3)*1.6,f=s-Math.floor(s),deg=(ss(.55,.82,f)-.5)*2.4;
    const cr=(1-Math.abs(fbm(x*.035+1,z*.035+7,3)*2-1)-.5)*3.2,chao=(fbm(x*.07+4,z*.07+3,2)-.5)*.7;
    let d=(deg+cr)*ing+chao*(1-ing);
    /* o leito: o Rio Frio corre um palmo abaixo do pasto */
    if(t>rioT0-6&&t<rioT1+6){const dl=Math.abs(l-rioL(t));d-=1.5*ss(7.5,2.6,dl)*ss(rioT0-6,rioT0+10,t)*ss(rioT1+6,rioT1-10,t);}
    return d*e;};
  /* ---- a grade: fina no meio do vale, mais aberta nas cristas ---- */
  const LL=[];for(let j=0;j<=NL;j++){const u=j/NL*2-1;LL.push(Math.sign(u)*LM*Math.pow(Math.abs(u),1.3));}
  const N=(NT+1)*(NL+1),P=new Float32Array(N*3),H=new Float32Array(N),B=new Float32Array(N),DV=[];
  for(let i=0;i<=NT;i++){const t=T0+(T1-T0)*i/NT;for(let j=0;j<=NL;j++){const k=i*(NL+1)+j,l=LL[j],[x,z]=VL.ponto(t,l),[b,D]=base(x,z);P[k*3]=x;P[k*3+2]=z;B[k]=b;DV[k]=D;}}
  /* inclinação da base pela própria grade, sem recalcular a serra */
  const grad=(A,i,j)=>{const k=i*(NL+1)+j,i0=Math.max(0,i-1),i1=Math.min(NT,i+1),j0=Math.max(0,j-1),j1=Math.min(NL,j+1),
      a=i0*(NL+1)+j,c=i1*(NL+1)+j,d=i*(NL+1)+j0,e=i*(NL+1)+j1,dt=(i1-i0)*(T1-T0)/NT,dl=LL[j1]-LL[j0];
      return[(A[c]-A[a])/dt,(A[e]-A[d])/dl];};
  for(let i=0;i<=NT;i++){const t=T0+(T1-T0)*i/NT;for(let j=0;j<=NL;j++){const k=i*(NL+1)+j,[gt,gl]=grad(B,i,j);H[k]=B[k]+detalhe(P[k*3],P[k*3+2],B[k],hyp(gt,gl),t,LL[j]);P[k*3+1]=H[k];}}
  V8.valeH=(x,z)=>{const[t,l]=VL.em(x,z);if(t<T0||t>T1||Math.abs(l)>LM)return V8.valeAlt(x,z);
    const fi=(t-T0)/(T1-T0)*NT,i=Math.min(NT-1,Math.floor(fi));let j=0;while(j<NL-1&&LL[j+1]<l)j++;
    const fj=clamp((l-LL[j])/(LL[j+1]-LL[j]),0,1),a=fi-i,k=i*(NL+1)+j;return mix(mix(H[k],H[k+1],fj),mix(H[k+NL+1],H[k+NL+2],fj),a);};
  /* ---- o que cobre cada vértice: pasto, mata, rocha, neve; e a cor do anel para a borda ---- */
  const MIX=new Float32Array(N*4),COR=new Float32Array(N*3),BORDA=new Float32Array(N);
  for(let i=0;i<=NT;i++){const t=T0+(T1-T0)*i/NT;for(let j=0;j<=NL;j++){const k=i*(NL+1)+j,x=P[k*3],z=P[k*3+2],h=H[k],D=DV[k],l=LL[j];
    const[gt,gl]=grad(H,i,j),g=hyp(gt,gl),gz=(gt*VL.DZ+gl*VL.DX),norte=clamp(gz/Math.max(g,.05),-1,1);/* sobe para o sul = face para o norte */
    const acima=h-VL.piso(t),n1=V8.noise(x*.03,z*.03)-.5;
    const pasto=Math.max(D.verde*ss(.62,.38,g),(1-D.verde)*ss(.42,.24,g)*ss(250,170,acima+n1*60)*ss(40,90,acima));
    const mata=D.mata*ss(.95,.62,g)*(1-pasto*.6);
    /* neve: só onde ela para (pouca inclinação), mais na face norte, nunca no fundo */
    const neve=ss(150,220,h+n1*70+norte*35)*ss(.95,.55,g)*D.neve*ss(80,140,acima);
    MIX[k*4]=pasto;MIX[k*4+1]=mata;MIX[k*4+2]=neve;MIX[k*4+3]=(D.campo||0)-.35*(D.sebe||0);
    /* a cor que o anel teria aqui (mesma conta de 20-territorio.js) */
    const sh=.60+D.rid*.55,sp=(.75+.5*V8.noise(x*.09,z*.09))*(1+.45*(D.campo||0)-.35*(D.sebe||0)),vv=D.verde,mt=D.mata;
    const c0=[mix(mix(.105*sh,.205*sp,vv),.042*sp,mt),mix(mix(.108*sh,.190*sp,vv),.056*sp,mt),mix(mix(.112*sh,.108*sp,vv),.036*sp,mt)],sn=ss(118,196,h+(V8.noise(x*.03,z*.03)-.5)*80)*D.neve;
    COR[k*3]=mix(c0[0],.62,sn);COR[k*3+1]=mix(c0[1],.66,sn);COR[k*3+2]=mix(c0[2],.72,sn);
    BORDA[k]=ss(0,70,Math.min(t-T0,T1-t,LM-Math.abs(l)));}}
  const idx=[];for(let i=0;i<NT;i++)for(let j=0;j<NL;j++){const a=i*(NL+1)+j;idx.push(a,a+NL+1,a+NL+2,a,a+NL+2,a+1);}
  /* saia: a borda desce 14 m, para nenhuma fresta mostrar o céu entre esta malha e o anel */
  const sk=[];const borda=[];for(let j=0;j<=NL;j++)borda.push(j);for(let i=1;i<=NT;i++)borda.push(i*(NL+1)+NL);for(let j=NL-1;j>=0;j--)borda.push(NT*(NL+1)+j);for(let i=NT-1;i>=1;i--)borda.push(i*(NL+1));borda.push(0);
  const geo=new THREE.BufferGeometry(),NP=N+borda.length,P2=new Float32Array(NP*3),M2=new Float32Array(NP*4),C2=new Float32Array(NP*3),E2=new Float32Array(NP);
  P2.set(P);M2.set(MIX);C2.set(COR);E2.set(BORDA);
  borda.forEach((k,n)=>{const m=N+n;P2[m*3]=P[k*3];P2[m*3+1]=P[k*3+1]-14;P2[m*3+2]=P[k*3+2];for(let c=0;c<4;c++)M2[m*4+c]=MIX[k*4+c];for(let c=0;c<3;c++)C2[m*3+c]=COR[k*3+c];
    if(n)idx.push(borda[n-1],k,m,borda[n-1],m,m-1);});
  geo.setAttribute('position',new THREE.BufferAttribute(P2,3));geo.setAttribute('aMix',new THREE.BufferAttribute(M2,4));geo.setAttribute('aCor',new THREE.BufferAttribute(C2,3));geo.setAttribute('aBorda',new THREE.BufferAttribute(E2,1));
  for(let n=0;n<idx.length;n+=3){const q=idx[n+1];idx[n+1]=idx[n+2];idx[n+2]=q;}/* face para cima */
  geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingSphere();
  /* ---- material: triplanar, sem esticar textura em parede ---- */
  const capim=new THREE.TextureLoader().load(V8_TEX['aerial_grass_rock_diff']);capim.wrapS=capim.wrapT=THREE.RepeatWrapping;capim.colorSpace=THREE.SRGBColorSpace;capim.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  const chaoM=new THREE.MeshLambertMaterial({fog:false});chaoM.customProgramCacheKey=()=>'v8vale';
  chaoM.onBeforeCompile=sh=>{Object.assign(sh.uniforms,V8.serraNova?V8.serraU:{},{salJ:V8.salJ=V8.salJ||{value:0},hraJ:V8.hraJ=V8.hraJ||{value:0},jan:V8.janela,janC:V8.janCel.tx,uHor:V8.aerial.hor,uAk:V8.aerial.k,tRoc:{value:TX.rockD},tCap:{value:capim},tMat:{value:TX.gD}});
    sh.vertexShader=(V8.serraNova?'attribute float aDel;':'')+'attribute vec4 aMix;attribute vec3 aCor;attribute float aBorda;varying vec4 vMix;varying vec3 vCor;varying float vBorda;varying vec3 vWp;varying vec3 vWn;varying float vDs;\n'+sh.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvMix=aMix;vCor=aCor;vBorda=aBorda;'+(V8.serraNova?'transformed.y+=aDel*smoothstep(230.0,390.0,distance(position.xz,cameraPosition.xz));':'')+'vWp=transformed;vWn=normal;')
      .replace('#include <project_vertex>','#include <project_vertex>\nvDs=length(mvPosition.xyz);');
    sh.fragmentShader=(V8.serraNova?'uniform sampler2D tPele,tVeio;uniform float serOk,uFecha,uFn;uniform vec3 uNv;':'')+'uniform float salJ,hraJ;uniform vec4 jan;uniform vec3 uHor;uniform float uAk;uniform sampler2D tRoc,tCap,tMat,janC;varying vec4 vMix;varying vec3 vCor;varying float vBorda;varying vec3 vWp;varying vec3 vWn;varying float vDs;\n'+
      'vec3 tri(sampler2D s,vec3 p,vec3 w){return texture2D(s,p.zy).rgb*w.x+texture2D(s,p.xz).rgb*w.y+texture2D(s,p.xy).rgb*w.z;}\n'+sh.fragmentShader
      .replace('#include <map_fragment>',`
        if(salJ>.5&&vWp.x>-509.6&&vWp.x<-190.4&&vWp.z<2379.6&&(vWp.z>2198.4||vWp.x<-404.4&&vWp.z>2157.4))discard;/* sob Salmoura o lodo é o da própria obra */
        if(hraJ>.5){vec2 q=vWp.xz-vec2(1640.,-3100.),h=vec2(q.x+q.y,q.y-q.x)*.70710678;if(h.x>-155.&&h.x<259.&&h.y>-191.&&h.y<23.)discard;}/* sob Hrafnvik, idem */
        ${V8.JANELA}/* onde o chão de perto já está montado (estrada de Ferrugal), esta malha cede */
        vec3 n=normalize(vWn),bw=pow(abs(n),vec3(4.0));bw/=dot(bw,vec3(1.0));
        float mac=texture2D(tCap,vWp.xz/520.0).g*1.6+0.35;            /* mancha grande: quebra a repetição */
        vec3 pg=vec3(vWp.x*.86+vWp.z*.51,vWp.y*.62+vWp.x*.21,vWp.z*.86-vWp.x*.51);vec3 roc=mix(tri(tRoc,pg/61.0,bw),tri(tRoc,vWp/23.0,bw),0.34)*vec3(0.92,0.90,0.86);/* uma escala só, a 16 m, lia como parede de tijolo (27/12) */
        float est=vWp.y/7.3+texture2D(tCap,vWp.xz/140.0).r*2.2+texture2D(tCap,vWp.zx/37.0).g*0.6;
        roc*=0.90+0.14*smoothstep(0.2,0.8,fract(est))*(0.5+texture2D(tCap,vWp.xz/60.0).b);  /* estrato inclinado e quebrado, nunca régua */
        vec3 cap=texture2D(tCap,vWp.xz/42.0).rgb*mix(${V8.PALETA.g('valeCapimA')},${V8.PALETA.g('valeCapimB')},clamp(vMix.w,0.0,1.0))*(0.92+0.30*vMix.w);cap=mix(cap,vec3(dot(cap,vec3(.36,.50,.14))),.55)*vec3(3.9,3.65,3.6);/* o chão de perto é palha clara; o de longe era quase três vezes mais escuro e a emenda aparecia (medido na foto, 27/12) */
        vec3 mat=tri(tMat,vWp/11.0,bw)*${V8.PALETA.g('valeMata')};
        vec3 nev=vec3(0.80,0.84,0.90)*(0.90+0.10*dot(roc,vec3(0.6)));
        vec3 c=roc;c=mix(c,cap,clamp(vMix.x,0.0,1.0));c=mix(c,mat,clamp(vMix.y,0.0,1.0));c=mix(c,nev,clamp(vMix.z,0.0,1.0));
        c*=mix(1.0,mac,0.35);
        ${V8.serraNova?`if(serOk>.5){vec2 pu=(vWp.xz+1100.0)/2200.0;vec3 pe=texture2D(tPele,pu).rgb,ve=texture2D(tVeio,pu).rgb;float nz=texture2D(tCap,vWp.xz/37.0).g*2.2;
          /* a mesma pedra, a mesma neve e a mesma mata do resto da serra, acima do pasto do fundo */
          float al=smoothstep(0.25,0.0,clamp(vMix.x,0.0,1.0));vec3 q=roc*vec3(1.02,0.97,0.90)*mix(1.0,0.66,ve.r)*mix(0.55,1.42,ve.g);
          q=mix(q,mat,max(clamp(vMix.y,0.0,1.0),ve.b)*0.9);q=mix(q,nev*mix(0.80,1.04,ve.g),smoothstep(0.28,0.62,pe.b+(nz-0.5)*0.3));
          diffuseColor.rgb=mix(c,q,al);}else `:''}diffuseColor.rgb=mix(vCor,c,vBorda);`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        ${V8.serraNova?`if(serOk>.5){vec2 pe=texture2D(tPele,(vWp.xz+1100.0)/2200.0).rg*2.0-1.0;float al=smoothstep(0.35,0.0,clamp(vMix.x,0.0,1.0));normal=normalize(mix(normal,(viewMatrix*vec4(pe.x,sqrt(max(0.02,1.0-dot(pe,pe))),pe.y,0.0)).xyz,al));}`:''}`)
      .replace('#include <opaque_fragment>',`#include <opaque_fragment>
        float af=1.0-exp(-max(vDs-150.0,0.0)*uAk*0.35*mix(1.0,0.34,smoothstep(10.0,190.0,vWp.y)));af*=mix(1.0,.80,smoothstep(40.0,220.0,vWp.y));gl_FragColor.rgb=mix(gl_FragColor.rgb,${V8.serraNova?'mix(uHor*mix(1.0,uFecha,smoothstep(10.0,125.0,vWp.y)),uNv,uFn*(1.0-smoothstep(12.0,95.0,vWp.y)))':'uHor'},${V8.serraNova?'max(af,uFn*(1.0-smoothstep(12.0,95.0,vWp.y))*smoothstep(230.0,340.0,vDs)*0.94)':'af'});`);};
  const chao=new THREE.Mesh(geo,chaoM);chao.frustumCulled=true;/* fora do quadro, não desenha */chao.userData.keep=true;chao.userData.tag='vale';chao.receiveShadow=false;
  const G=new THREE.Group();G.add(chao);
  /* ---- coníferas: cones em três andares, a mata que sobe e espaça ---- */
  {const g=new V8Geo(),S=5,AND=6;/* 28/12: três cones lisos liam como papel dobrado. Seis andares de galho caído, com ponta e recorte, cada um torto do seu jeito */
   for(let k=0;k<AND;k++){const q=k/(AND-1),r=mix(2.75,.72,Math.pow(q,.85)),y0=mix(1.3,13.6,q),y1=y0+mix(4.6,3.2,q),cl=mix(.62,1,q),dx=Math.sin(k*2.4)*.16,dz=Math.cos(k*3.1)*.16,ap=g.v(dx*.4,y1,dz*.4,0,1,0,0,0,[.030*cl,.041*cl,.027*cl]),b0=g.count;
     for(let s=0;s<S*2;s++){const po=s%2===0,a=s/(S*2)*6.2832+k*1.13,e=r*(po?1+.16*Math.sin(s*3.7+k*5.1):.50),c=po?1.22:.55;g.v(dx+Math.cos(a)*e,y0+(po?-.55:.75),dz+Math.sin(a)*e,Math.cos(a)*.8,.6,Math.sin(a)*.8,0,0,[.034*cl*c,.047*cl*c,.031*cl*c]);}
     for(let s=0;s<S*2;s++)g.i.push(ap,b0+(s+1)%(S*2),b0+s);}
   const geoA=g.build(true),pos=[],R=V8.rnd(808);
   for(let i=0;i<=NT;i++)for(let j=0;j<=NL;j++){const k=i*(NL+1)+j,w=MIX[k*4+1];if(w<.3||R()>w*.42)continue;
     const x=P[k*3]+(R()-.5)*2.2,z=P[k*3+2]+(R()-.5)*2.2;pos.push([x,H[k]-.6,z,.75+R()*.75,R()*6.28,.8+R()*.4]);}
   if(pos.length){const m=new THREE.InstancedMesh(geoA,V8.serraMat(1),pos.length),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),U=new THREE.Vector3(0,1,0),C=new THREE.Color();
     pos.forEach((p,i)=>{M.compose(new THREE.Vector3(p[0],p[1],p[2]),Q.setFromAxisAngle(U,p[4]),new THREE.Vector3(p[3],p[3]*p[5],p[3]));m.setMatrixAt(i,M);m.setColorAt(i,C.setRGB(.8+R()*.4,.8+R()*.4,.8+R()*.35));});
     m.computeBoundingSphere();m.frustumCulled=true;m.userData.keep=true;m.userData.tag='vale';G.add(m);V8.valeArvores=pos.length;}}
  /* ---- o Rio Frio: água que devolve o céu, correndo para a vila ---- */
  {const g=new V8Geo(),pts=[];for(let t=rioT1;t>=rioT0;t-=3){const l=rioL(t),[x,z]=VL.ponto(t,l);pts.push([x,V8.valeH(x,z),z,t,l]);}
   /* a água fica no nível da margem menos 60 cm, sempre descendo */
   let yw=1e9;for(const p of pts){const[xb,zb]=VL.ponto(p[3],p[4]+8);yw=Math.min(yw,V8.valeH(xb,zb)-.6);p[1]=yw;}
   let p0=-1;pts.forEach((p,i)=>{const q=pts[Math.min(pts.length-1,i+1)],o=pts[Math.max(0,i-1)];let dx=q[0]-o[0],dz=q[2]-o[2];const L=hyp(dx,dz)||1;dx/=L;dz/=L;const w=mix(2.4,5.4,i/(pts.length-1));
     const a=g.v(p[0]-dz*w,p[1],p[2]+dx*w,0,1,0,0,i*.25),b=g.v(p[0]+dz*w,p[1],p[2]-dx*w,0,1,0,1,i*.25);if(p0>=0)g.q(p0,p0+1,b,a);p0=a;});
   const n=V8.waterN.clone();n.repeat.set(1.5,1);n.needsUpdate=true;
   const m=new THREE.MeshStandardMaterial({color:0x1a242a,roughness:.32,metalness:0,normalMap:n,normalScale:new THREE.Vector2(.5,.5),envMapIntensity:.55,fog:false,side:THREE.DoubleSide});
   m.customProgramCacheKey=()=>'v8rio';m.onBeforeCompile=sh=>{sh.uniforms.uHor=V8.aerial.hor;sh.uniforms.uAk=V8.aerial.k;
     sh.vertexShader='varying float vDs;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvDs=length(mvPosition.xyz);');
     sh.fragmentShader='uniform vec3 uHor;uniform float uAk;varying float vDs;\n'+sh.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\nfloat af=1.0-exp(-max(vDs-150.0,0.0)*uAk*0.35);gl_FragColor.rgb=mix(gl_FragColor.rgb,uHor,af);');};
   const rio=new THREE.Mesh(g.build(false),m);rio.frustumCulled=false;rio.userData.keep=true;rio.userData.tag='vale';
   let tp=performance.now();rio.onBeforeRender=()=>{const t=performance.now(),d=Math.min(.1,(t-tp)/1000);tp=t;n.offset.y+=d*.35;};G.add(rio);}
  /* ---- a cachoeira do Circo do Sino: lâmina que escorre o degrau, e o véu de água no pé ---- */
  {const cv=document.createElement('canvas');cv.width=64;cv.height=256;const c=cv.getContext('2d'),R=V8.rnd(91);c.fillStyle='#000';c.fillRect(0,0,64,256);
   for(let i=0;i<70;i++){const x=R()*64,w=1+R()*4;const gr=c.createLinearGradient(0,0,0,256);const a=.12+R()*.55;gr.addColorStop(0,`rgba(255,255,255,0)`);gr.addColorStop(R()*.5,`rgba(255,255,255,${a})`);gr.addColorStop(1,`rgba(255,255,255,${a*.6})`);c.fillStyle=gr;c.fillRect(x,0,w,256);}
   /* a borda morre em dente de serra: de borda reta a queda lia como fita de pano (Felipe, 27/12) */for(let y=0;y<256;y+=2)for(const l of[0,1]){const w=9+R()*13,g=c.createLinearGradient(l?64:0,0,l?64-w:w,0);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.35,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(l?64-w:0,y,w,2);}
   const tx=new THREE.CanvasTexture(cv);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(1,3);
   const g=new V8Geo();let p0=-1;const pts=[];for(let t=812;t>=rioT1-2;t-=2.5){const l=rioL(t),[x,z]=VL.ponto(t,l);pts.push([x,V8.valeH(x,z),z,t]);}
   /* o veio grande abre em degraus, bate na rocha e se parte; dois fios mais finos descem ao lado e não vão até o fim */
   const lx=-VL.DZ,lz=VL.DX,yv=(p,o)=>Math.min(p[1]+6,Math.max(p[1],V8.valeH(p[0]+lx*o,p[2]+lz*o)))+1.3/* a água assenta na rocha de cada lado; antes o fio de fora sumia dentro dela */,N=pts.length-1,veio=(de,ate,des,w0,w1,s0,lado)=>{p0=-1;for(let i=Math.round(de*N);i<=Math.round(ate*N);i++){const p=pts[i],u=i/N,f=u*5+s0,e=f-Math.floor(f),bate=Math.exp(-Math.pow((e-.06)*9,2)),fim=ate<1?Math.min(1,(ate-u)*9):1,w=mix(w0,w1,Math.pow(u,1.2))*(.72+.35*e+.55*bate)*fim+.05,o=des*(1+.5*Math.sin(u*7+s0))+lado*Math.sin(u*19+s0*3)*.9;
     const a=g.v(p[0]+lx*(o-w),yv(p,o-w),p[2]+lz*(o-w),-VL.DX,0,-VL.DZ,0,u+s0*.37),b=g.v(p[0]+lx*(o+w),yv(p,o+w),p[2]+lz*(o+w),-VL.DX,0,-VL.DZ,1,u+s0*.37);if(p0>=0)g.q(p0,p0+1,b,a);p0=a;}};
   veio(0,1,0,2.6,7.5,0,1);veio(.16,.72,-7,.8,2.2,1.3,1);veio(.34,1,8.5,.7,3.2,2.6,-1);
   const m=new THREE.MeshBasicMaterial({color:0x9ea6aa,opacity:.8,alphaMap:tx,transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false});
   const ca=new THREE.Mesh(g.build(false),m);ca.frustumCulled=false;ca.userData.keep=true;ca.userData.tag='vale';let tp=performance.now(),cQ=new THREE.Color(0x9ea6aa);ca.onBeforeRender=()=>{const t=performance.now();/* água não tem luz própria: de noite escurece com o céu */m.color.copy(cQ).multiplyScalar(1-.86*V8.ss(.15,.85,dayCycle.darkness||0));tx.offset.y-=(t-tp)/1000*1.1;tp=t;};G.add(ca);
   /* véu de água no pé da queda */
   const vc=document.createElement('canvas');vc.width=vc.height=64;const v=vc.getContext('2d'),rg=v.createRadialGradient(32,32,0,32,32,32);rg.addColorStop(0,'rgba(255,255,255,.75)');rg.addColorStop(1,'rgba(255,255,255,0)');v.fillStyle=rg;v.fillRect(0,0,64,64);
   const[xp,zp]=VL.ponto(rioT1+4,rioL(rioT1+4)),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(vc),color:0xd6dade,opacity:.38,transparent:true,depthWrite:false,fog:false}));
   sp.position.set(xp,V8.valeH(xp,zp)+9,zp);sp.scale.set(38,22,1);sp.userData.keep=true;G.add(sp);}
  /* ---- casas, capela, ponte, celeiros e ruína, agora no chão novo ---- */
  if(V8.valeMalhas)G.add(V8.valeMalhas(V8.valeH));
  V8.range.add(G);V8.valeG=G;
}
