/* ---------- V8.89zwa — A SANTA CAUÇÃO: a igreja-forte ----------
   O interior é o da igreja da primeira vila, aprovado. Por fora é outra: igreja-fortaleza, na linha das do sul da França (Albi):
   muro liso e alto, torres redondas metidas na parede, janela funda, galeria de vigia no alto, telhado escondido, tudo sobre um
   terraço com escadaria. Quem devia a pena deixava aqui alguém da casa, como garantia. As torres vigiam o adro, não a estrada. */
if(V8.ilha&&V8.oficina&&V8.ambiente&&V8.rockM){
  const clamp=V8.clamp||((x,a,b)=>Math.max(a,Math.min(b,x))),hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),{M4,relevo}=V8.oficina,R=V8.rnd(1187),r_=(a,b)=>a+(b-a)*R(),SC=V8.caucao={};
  /* ---- o lugar: chão firme, livre de cidade, pena, ruína, rio e costa, à vista de uma trilha ---- */
  let OX=0,Z0=0;
  {const I=V8.ilha,r=V8.rnd(4417),t0=performance.now();let m=1e9;for(let t=0;t<2600;t++){const x=(r()-.5)*15000,z=(r()-.5)*12500;if(hyp(x,z)<1500||!I.livre(x,z)||I.costa(x,z)<140)continue;const T=I.trilha(x,z)[0];if(T<62||T>210||V8.destino&&V8.destino('vila',x,z)[0]!=='A província')continue;
      if([[0,0],[-40,0],[40,0],[0,45],[0,-45]].some(([a,b])=>I.cidade&&I.cidade(x+a,z+b)||V8.europa&&V8.europa.em(x+a,z+b))||(V8.seteDegraus?V8.seteDegraus.L:[]).some(P=>hyp(P.x-x,P.z-z)<190)||(V8.achados?V8.achados.L:[]).some(P=>hyp(P.x-x,P.z-z)<48)||V8.ambiente.livres.some(P=>hyp(P.x-x,P.z-z)<P.r+46))continue;
      let a=1e9,b=-1e9,ok=1;for(let j=-4;j<=4&&ok;j++)for(let i=-2;i<=2;i++){const X=x+i*8.7,Z=z+j*9,h=groundH(X,Z),o=I.rio(X,Z);if(o[0]<o[2]+6||terrainAt('vila',X,Z).water){ok=0;break;}a=Math.min(a,h);b=Math.max(b,h);}if(!ok||b-a>6)continue;
      /* pedra quente pede terra seca; a porta (+z) olha a trilha */const c=(b-a)*2.2-V8.relevo.peso('seco',x,z)*7+(I.trilha(x,z+40)[0]<T?0:5)+T*.012;if(c<m){m=c;OX=x;Z0=z+24;}}
    SC.nota=m;SC.busca=performance.now()-t0;}
  if(SC.nota<1e8){
  const X=u=>u,Zv=v=>Z0-v,PISO=.25,ESC={u0:9.5,u1:11.5,v0:32.5,v1:36};
  let MN=1e9,MX=-1e9;for(let u=-17;u<=17;u+=2.4)for(let v=-7;v<=55;v+=2.5){const h=groundH(OX+u,Zv(v));MN=Math.min(MN,h);MX=Math.max(MX,h);}
  /* o terraço passa do chão mais alto, e deixa a escada da cripta inteira acima da terra */
  let PO=-1e9;for(let u=9;u<=12;u+=1)for(let v=32;v<=37;v+=1)PO=Math.max(PO,groundH(OX+u,Zv(v)));const FL=Math.max(MX+.35,PO+3.15),B0=MN-1-FL;
  for(const[v,r]of[[-14,14],[2,21],[24,22],[44,21]])V8.ambiente.livres.push({x:OX,z:Zv(v),r});
  /* ---- materiais: pedra da vila clareada para calcário; ardósia escura; vidro fosco ---- */
  const pedM=V8.rockM.clone();pedM.color.setRGB(1.55,1.47,1.33);pedM.userData.v8a=true;const ardM=new THREE.MeshStandardMaterial({side:THREE.DoubleSide,color:0x4b4f57,roughness:.82,metalness:.05,bumpMap:relevo,bumpScale:1.1,vertexColors:true});ardM.userData.v8a=true;
  const vidM=new THREE.MeshStandardMaterial({side:THREE.DoubleSide,color:0x1c2026,roughness:.35,metalness:.25,vertexColors:true});vidM.userData.v8a=true;
  const ceraM=new THREE.MeshStandardMaterial({color:0xcdbd98,roughness:.55,vertexColors:true});ceraM.userData.v8a=true;
  const lampVM=new THREE.MeshStandardMaterial({color:0x4a3c24,roughness:.25,metalness:.1,transparent:true,opacity:.42,emissive:0xff9a40,emissiveIntensity:.05,vertexColors:true,depthWrite:false});lampVM.userData.v8a=true;
  const chamaM=new THREE.MeshBasicMaterial({color:0xffb24a,side:THREE.DoubleSide,vertexColors:true,toneMapped:false});chamaM.userData.v8a=true;
  const bronzeM=new THREE.MeshStandardMaterial({color:0x5c4a2e,roughness:.5,metalness:.7,vertexColors:true});bronzeM.userData.v8a=true;
  const extM=pedM.clone();extM.color.setRGB(2.75,2.15,1.62);extM.userData.v8a=true;
  const uIn={value:.5};
  const sombraDentro=m=>{const a=m.onBeforeCompile;m.onBeforeCompile=sh=>{a&&a.call(m,sh);sh.uniforms.uIn=uIn;sh.uniforms.uZ0={value:Z0};sh.uniforms.uOX={value:OX};if(!/varying vec3 vW;/.test(sh.vertexShader)){sh.vertexShader='varying vec3 vW;\n'+sh.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');sh.fragmentShader='varying vec3 vW;\n'+sh.fragmentShader;}
    sh.fragmentShader='uniform float uIn;uniform float uZ0;uniform float uOX;\nfloat stDentro(vec3 p,float z0){float u=p.x-uOX,v=z0-p.z;float d=0.;if(abs(u)<3.15&&v>.85&&v<7.15)d=1.;if(abs(u)<7.65&&v>8.0&&v<30.8)d=1.;if(abs(u)<12.25&&v>30.0&&v<37.25)d=1.;if(abs(u)<4.35&&v>30.0&&v<46.)d=1.;if(v>=46.&&length(vec2(u,v-46.))<4.45)d=1.;return d;}\n'+sh.fragmentShader.replace('#include <aomap_fragment>','#include <aomap_fragment>\nif(stDentro(vW,uZ0)>.5){reflectedLight.indirectDiffuse*=uIn;reflectedLight.indirectSpecular*=uIn*.5;}');};m.customProgramCacheKey=()=>'caucaoDentro'+(a?a.toString().length:0);return m;};
  const madI=sombraDentro(V8.oficina.madF.clone());madI.userData.v8a=true;
  const linhoM=sombraDentro(new THREE.MeshStandardMaterial({color:0xcfc6b2,roughness:.95,vertexColors:true}));linhoM.userData.v8a=true;
  const brM=new THREE.MeshStandardMaterial({color:0x5a4a30,roughness:.5,metalness:.65,vertexColors:true});brM.userData.v8a=true;
  /* ---- alvenaria no shader: fiada, junta, pedra de cada era, fuligem, escorrido e musgo ao norte ---- */
  const GLSL_H='varying vec3 vW;varying vec3 vWN;uniform float uFL;\nfloat h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nfloat vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}\n';
  const VS=sh=>{sh.uniforms.uFL={value:FL};sh.vertexShader='varying vec3 vW;varying vec3 vWN;\n'+sh.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;vWN=normalize(mat3(modelMatrix)*objectNormal);');sh.fragmentShader=GLSL_H+sh.fragmentShader;};
  /* plano da face: parede usa horizontal e altura; topo usa x e z */
  const PLANO='vec3 nW=normalize(vWN);float hy=vW.y-uFL;bool vert=abs(nW.y)<.7;bool eX=abs(nW.x)>abs(nW.z);vec2 q=vert?vec2(eX?vW.z:vW.x,hy):vW.xz;\n';
  pedM.onBeforeCompile=sh=>{VS(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+PLANO+`
    float CH=.46,row=floor(q.y/CH),L=.9+.55*h21(vec2(row,3.)),off=h21(vec2(row,7.))*1.7,col=floor((q.x+off)/L);vec2 cel=vec2(col,row);
    float fx=fract((q.x+off)/L)*L,fy=fract(q.y/CH)*CH,ex=min(fx,L-fx),ey=min(fy,CH-fy),e=min(ex,ey);
    float J=1.-smoothstep(.010,.028,e),bh=h21(cel+row*1.7),era=vn(q*.11+vec2(3.,9.));
    vec3 tt=vec3(.80+.32*bh);tt*=era>.66?vec3(1.07,.99,.86):era<.3?vec3(.84,.88,.91):vec3(1.);
    if(h21(cel*.37+2.)>.965)tt*=vec3(.78,.74,.70);
    diffuseColor.rgb*=tt;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.5+vec3(.045,.042,.038),J);
    float grime=(1.-smoothstep(0.,1.8,hy))*.42,est=vn(vec2(q.x*2.6,q.y*.12))*smoothstep(1.,7.,hy)*smoothstep(.45,.8,vn(vec2(q.x*.7,3.)));
    diffuseColor.rgb*=1.-grime-est*.28;
    float norte=clamp(-nW.z,0.,1.),cima=clamp(nW.y,0.,1.),mn=vn(q*1.4)*.6+vn(q*5.3)*.4;
    float musgo=smoothstep(.56,.78,mn*(.55*norte+.6*cima+.18)+(1.-smoothstep(0.,2.6,hy))*.38*norte+J*.12*norte);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.21,.12)*(.8+.4*mn),musgo*.7);
    float bev=1.-smoothstep(.02,.075,e);vec3 tW=vert?(eX?vec3(0,0,1):vec3(1,0,0)):vec3(1,0,0),bW=vert?vec3(0,1,0):vec3(0,0,1);
    vec3 dW=ex<ey?tW*(fx<L*.5?-1.:1.):bW*(fy<CH*.5?-1.:1.);dW*=bev*.55*(1.-musgo*.6);`)
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=min(1.,roughnessFactor+J*.04+musgo*.08);')
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+(viewMatrix*vec4(dW,0.)).xyz);');};
  extM.onBeforeCompile=pedM.onBeforeCompile;extM.customProgramCacheKey=()=>'caucaoFora';
  sombraDentro(pedM);
  /* vitral: losangos de chumbo, cor por vidro, gasto, quebrado aqui e ali; aceso por dentro à noite */
  const uLuz={value:0};
  vidM.onBeforeCompile=sh=>{VS(sh);sh.uniforms.uLuz=uLuz;sh.fragmentShader='uniform float uLuz;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+PLANO+`
    vec2 d=q*vec2(1./.16,1./.23);float a=(d.x+d.y)*.5,b=(d.x-d.y)*.5;vec2 cel=vec2(floor(a),floor(b));float fa=fract(a),fb=fract(b);
    float chumbo=1.-smoothstep(.035,.075,min(min(fa,1.-fa),min(fb,1.-fb)));float k=h21(cel+vec2(floor(q.x*.5)*13.,0.));
    vec3 vc=k<.14?vec3(.10,.14,.26):k<.24?vec3(.27,.08,.06):k<.33?vec3(.34,.25,.09):k<.39?vec3(.12,.18,.10):vec3(.30,.30,.26)*(.8+.3*h21(cel+3.));
    float gasto=.45+.4*vn(q*2.3)*vn(q*.6+4.),quebra=step(.955,h21(cel*1.31+5.));vc*=gasto*(1.-quebra*.85);
    diffuseColor.rgb=mix(vc*.42,vec3(.03,.028,.026),chumbo);float vit=(1.-chumbo)*(1.-quebra);`)
    .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vc*vec3(1.,.74,.46)*vit*uLuz*2.6;if(!gl_FrontFacing)totalEmissiveRadiance+=vc*vit*(1.-uLuz)*.6;');};
  vidM.customProgramCacheKey=()=>'caucaoVitral';
  ardM.onBeforeCompile=VS;ardM.customProgramCacheKey=()=>'caucaoTelha';
  bronzeM.onBeforeCompile=sh=>{VS(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat pt=smoothstep(.45,.75,vn(vW.xy*3.1+vW.z*2.)*.7+vn(vec2(vW.x*9.,vW.y*1.5))*.3+(1.-smoothstep(uFL+18.,uFL+19.6,vW.y))*.0);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.32,.27),pt*.42);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=1.-pt*.7;');};
  bronzeM.customProgramCacheKey=()=>'caucaoBronze';
  const L=new Map(),em=m=>{let l=L.get(m);if(!l)L.set(m,l=[]);return l;},I4=new THREE.Matrix4();
  /* UV no tamanho do mundo: a pedra não estica em parede grande nem encolhe em pináculo */
  const mundoUV=(g,s)=>{g=g.index?g.toNonIndexed():g;g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,u=new Float32Array(p.count*2);
    for(let i=0;i<p.count;i++){const X_=Math.abs(n.getX(i)),Y_=Math.abs(n.getY(i)),Z_=Math.abs(n.getZ(i)),x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=Y_>X_&&Y_>Z_?[x,z]:X_>Z_?[z,y]:[x,y];u[i*2]=q[0]*s;u[i*2+1]=q[1]*s;}g.setAttribute('uv',new THREE.BufferAttribute(u,2));return g;};
  const poe=(m,g,M,t=1,s=.22)=>{g=g.clone().applyMatrix4(M);em(m).push([mundoUV(g,m===pedM||m===extM?s:.5),I4,t]);};
  const PAR=[];/* retângulos (u0,u1,v0,v1) que seguram o passo, em coordenadas da igreja */
  const ogivaP=(w,h,dx=0,dy=0)=>{const q=ogiva(w,h,dy),P=new THREE.Path();const pts=q.getPoints(10);P.moveTo(pts[0].x+dx,pts[0].y);for(let i=1;i<pts.length;i++)P.lineTo(pts[i].x+dx,pts[i].y);P.closePath();return P;};
  /* parede: eixo 'v' = face olha para v (estende em u), eixo 'u' = face olha para u (estende em v); c0..c1 é a espessura */
  const parede=(eixo,c0,c1,a0,a1,y0,y1,furos=[],m=pedM,t=1)=>{
    if(!furos.length){if(eixo==='v')caixa(a0,a1,y0,y1,c0,c1,m,t);else caixa(c0,c1,y0,y1,a0,a1,m,t);}
    else{const sh=new THREE.Shape();sh.moveTo(a0,y0);sh.lineTo(a1,y0);sh.lineTo(a1,y1);sh.lineTo(a0,y1);sh.closePath();
      for(const f of furos){if(f.t==='c'){const P=new THREE.Path();P.absarc(f.a,f.y,f.r,0,Math.PI*2,false);sh.holes.push(P);}else sh.holes.push(ogivaP(f.w,f.h,f.a,f.y));}
      const g=new THREE.ExtrudeGeometry(sh,{depth:c1-c0,bevelEnabled:false,curveSegments:10});
      if(eixo==='v')poe(m,g,M4(0,FL,Zv(c1)),t);else poe(m,g,M4(c0,FL,Zv(0),0,Math.PI/2,0),t);}
    if(y0<2){const cs=furos.filter(f=>f.t!=='c'&&f.y<.6).map(f=>[f.a-f.w/2,f.a+f.w/2]).sort((p,q)=>p[0]-q[0]);let a=a0;
      for(const[b0,b1]of cs){if(b0>a)PAR.push(eixo==='v'?[a,b0,c0,c1]:[c0,c1,a,b0]);a=Math.max(a,b1);}if(a<a1)PAR.push(eixo==='v'?[a,a1,c0,c1]:[c0,c1,a,a1]);}};
  const caixa=(u0,u1,y0,y1,v0,v1,m=pedM,t=1)=>poe(m,new THREE.BoxGeometry(u1-u0,y1-y0,v1-v0),M4((u0+u1)/2,FL+(y0+y1)/2,Zv((v0+v1)/2)),t);
  /* empena: triângulo extrudado, em pedra */
  const empena=(u0,u1,y0,yt,v,e=.8,ao=0)=>{const s=new THREE.Shape();s.moveTo(-(u1-u0)/2,0);s.lineTo((u1-u0)/2,0);s.lineTo(0,yt-y0);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:e,bevelEnabled:false});g.translate(0,0,-e/2);poe(pedM,g,M4((u0+u1)/2,FL+y0,Zv(v),0,ao),1);};
  /* telhado de duas águas ao longo de v (ou de u) com beiral */
  const telhado=(u0,u1,v0,v1,y0,alt,eixoU=false)=>{const w=(eixoU?v1-v0:u1-u0)/2+.45,l=(eixoU?u1-u0:v1-v0)+.6,a=Math.atan2(alt,w-.45),s=Math.hypot(w,alt*w/(w-.45)),cu=(u0+u1)/2,cv=(v0+v1)/2;
    for(const lado of[-1,1]){const g=new THREE.BoxGeometry(s,.32,l),dx=lado*w/2,dy=alt/2;if(!eixoU)poe(ardM,g,M4(cu+dx,FL+y0+dy+.1,Zv(cv),0,0,-lado*a),1);else poe(ardM,g,M4(cu,FL+y0+dy+.1,Zv(cv)-dx,lado*-a,Math.PI/2,0),1);}
    /* cumeeira de pedra */const g=new THREE.BoxGeometry(eixoU?l:.4,.35,eixoU?.4:l);poe(pedM,g,M4(cu,FL+y0+alt+.12,Zv(cv)),.9);};
  /* janela ogival: vidro fosco recuado num marco de pedra; f = face (+1 leste, -1 oeste, 's' sul, 'n' norte) */
  /* arco quebrado: dois arcos de raio r que se encontram no fecho; nascença onde a altura total dá h */
  const ogiva=(w,h,dy=0)=>{const s=new THREE.Shape(),r=w*.8,c=r-w/2,ap=Math.sqrt(r*r-c*c),hs=Math.max(.05,h-ap),ta=Math.acos(c/r);
    s.moveTo(-w/2,dy);s.lineTo(-w/2,hs+dy);s.absarc(-w/2+r,hs+dy,r,Math.PI,Math.PI-ta,true);s.absarc(w/2-r,hs+dy,r,ta,0,true);s.lineTo(w/2,dy);s.closePath();return s;};
  const moldura=(wo,ho,wi,hi,dy)=>{const s=ogiva(wo,ho);s.holes.push(ogiva(wi,hi,dy));return s;};
  const janela=(face,a,b,y0,w,h)=>{const s=ogiva(w,h),gv=new THREE.ShapeGeometry(s,6),gm=new THREE.ExtrudeGeometry(moldura(w+.5,h+.35,w,h,.18),{depth:.18,bevelEnabled:false,curveSegments:6});
    let M;if(face==='s')M=M4(a,FL+y0,Zv(b)+.02,0,0,0);else if(face==='n')M=M4(a,FL+y0,Zv(b)-.02,0,Math.PI,0);else M=M4(a+face*.02,FL+y0,Zv(b),0,face*Math.PI/2,0);
    poe(vidM,gv,M,1);if(w>=1.2){const hm=h-w*.62;poe(pedM,new THREE.BoxGeometry(.13,hm+w*.25,.16),M.clone().multiply(new THREE.Matrix4().makeTranslation(0,(hm+w*.25)/2,.04)),.9);poe(pedM,new THREE.TorusGeometry(w*.17,.055,5,14),M.clone().multiply(new THREE.Matrix4().makeTranslation(0,hm+w*.28,.05)),.9);}
    const Mm=M.clone().multiply(new THREE.Matrix4().makeTranslation(0,-.18,-.12));poe(pedM,gm,Mm,.82);};
  const rosa=(face,a,b,y,r)=>{const g=new THREE.CircleGeometry(r,24),gr=new THREE.TorusGeometry(r+.12,.22,6,28);let M;if(face==='s')M=M4(a,FL+y,Zv(b)+.03);else M=M4(a+face*.03,FL+y,Zv(b),0,face*Math.PI/2,0);poe(vidM,g,M);poe(pedM,gr,M,.85);
    for(let i=0;i<8;i++){const q=i/8*Math.PI*2;poe(pedM,new THREE.BoxGeometry(.12,r*2,.14),M.clone().multiply(new THREE.Matrix4().makeRotationZ(q)),.85);}};
  /* contraforte em degraus, com chapéu inclinado; dir = para onde sai da parede (u ou v) */
  const contraforte=(u,v,du,dv,h,larg=1.1)=>{let y=0;const passos=[[1,h*.45],[.78,h*.8],[.55,h]];for(const[k,yy]of passos){const pu=du?1.4*k:larg,pv=dv?1.4*k:larg,cu=u+du*pu/2,cv=v+dv*pv/2;caixa(cu-pu/2,cu+pu/2,y,yy,cv-pv/2,cv+pv/2,pedM,.95);y=yy;}
    poe(pedM,new THREE.BoxGeometry(du?1.0:larg+.1,.25,dv?1.0:larg+.1),M4(u+du*.4,FL+h+.05,Zv(v+dv*.4),dv?-.6:0,0,du?.6*du:0),.9);};
  const CRO=new THREE.IcosahedronGeometry(1,0);
  const pinaculo=(u,v,y,h,r=.38)=>{const g=new THREE.LatheGeometry([V(0,h,0),V(r*.25,h*.7,0),V(r*.7,h*.25,0),V(r,h*.12,0),V(r,0,0)],8);poe(pedM,g,M4(u,FL+y,Zv(v)),1);
    /* crochê: folha enrolada nas quatro arestas, subindo; florão no topo */for(const t of[.3,.5,.7])for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/8,rr=t<.25?r:t<.7?r*(.7-(t-.25)/.45*.45):r*.25,k=r*.24*(1.1-t*.6);poe(pedM,CRO,M4(u+Math.cos(a)*(rr+k*.35),FL+y+h*t,Zv(v)+Math.sin(a)*(rr+k*.35),R()*.6,a,.5,k,k*1.7,k),.95);}
    {const k=r*.3;poe(pedM,CRO,M4(u,FL+y+h+k*.6,Zv(v),0,0,0,k,k*1.4,k),1);poe(pedM,new THREE.BoxGeometry(k*2.6,k*.6,k*.6),M4(u,FL+y+h+k*.3,Zv(v),0,Math.PI/4,0),1);}poe(pedM,new THREE.BoxGeometry(r*2.1,.3,r*2.1),M4(u,FL+y,Zv(v)),.9);};
  /* ---- o miolo da torre ---- */
  parede('v',0,.9,-4,4,0,6.4,[{a:0,y:.2,w:2.2,h:4.4}]);parede('v',7.1,8,-4,4,0,6.4,[{a:0,y:.25,w:3.4,h:5.9}]);
  parede('u',-4,-3.1,.9,7.1,0,6.4);parede('u',3.1,4,.9,7.1,0,6.4);caixa(-4,4,6.4,11,0,8);caixa(-3.7,3.7,11,17,.3,7.7);
  /* forro de tabuado sob a sala dos sinos, com três vigas */caixa(-3.1,3.1,6.05,6.4,.9,7.1,madI,.75);for(const v of[2.4,4,5.6])caixa(-3.1,3.1,5.75,6.05,v-.18,v+.18,madI,.6);
  /* o sino partido: bronze velho com pátina, cepo de carvalho com cintas de ferro, a lasca caída no piso da sineira */
  {const perfil=[V(0,1.56,0),V(.18,1.56,0),V(.30,1.50,0),V(.42,1.40,0),V(.50,1.22,0),V(.55,.98,0),V(.58,.72,0),V(.64,.46,0),V(.76,.24,0),V(.90,.10,0),V(1.0,.03,0),V(1.0,0,0),V(.93,0,0),V(.88,.08,0),V(.70,.22,0),V(.58,.46,0),V(.50,.80,0),V(.46,1.2,0),V(.34,1.40,0),V(0,1.44,0)];
    const by=FL+28.15,bz=Zv(4),fenda=.62,g=new THREE.LatheGeometry(perfil,28,.2,Math.PI*2-fenda);poe(bronzeM,g,M4(0,by,bz,0,.4,0),1);
    /* rachadura que sobe da boca até o ombro, do lado da lasca */for(let i=0;i<6;i++){const y=.05+i*.2,a=.4+.2+i*.012*(i%2?1:-1),rr=(i<2?.95:.6)+.02;poe(V8.oficina.ferF,new THREE.BoxGeometry(.03,.22,.03),M4(Math.sin(a)*rr,by+y+.1,bz+Math.cos(a)*rr,0,a,(i%2?.25:-.25)),.4);}
    /* coroa e asas */for(let i=0;i<3;i++)poe(bronzeM,new THREE.TorusGeometry(.13,.045,6,12),M4((i-1)*.16,by+1.66,bz,0,0,0),1);
    /* cepo, cintas e mancais nas paredes da sineira; badalo pendurado */
    poe(V8.oficina.madF,new THREE.BoxGeometry(5.4,.42,.46),M4(0,by+1.98,bz),.7);for(const x of[-.3,.3])poe(V8.oficina.ferF,new THREE.BoxGeometry(.07,.5,.52),M4(x,by+1.85,bz),.8);
    for(const x of[-2.85,2.85])caixa(x-.3,x+.3,27.5,28.15+1.77,3.7,4.3,pedM,.85);
    poe(V8.oficina.ferF,new THREE.CylinderGeometry(.035,.035,1.1,6),M4(0,by+.95,bz),.8);poe(V8.oficina.ferF,new THREE.SphereGeometry(.11,8,6),M4(0,by+.36,bz),.8);
    /* a lasca caída, de borco no piso */{const g2=new THREE.LatheGeometry(perfil.slice(6,15),6,0,fenda*.85);poe(bronzeM,g2,M4(1.5,FL+27.62,bz+.9,1.35,.8,.3),1);}
    /* a corda desce até o fundo da torre */poe(V8.oficina.madF,new THREE.CylinderGeometry(.025,.025,5.2,5),M4(.9,FL+25,bz+.2),.6);}
  /* as duas folhas abertas para dentro, encostadas na parede da torre; ferragem forjada nas tábuas */
  for(const sx of[-1,1]){const u=sx*1.04,v=.95+.55;poe(V8.oficina.madF,new THREE.BoxGeometry(.09,3.9,1.08),M4(u+sx*.05,FL+.25+1.95,Zv(v),0,0,0),.55);
    for(const y of[.7,1.9,3.1])poe(V8.oficina.ferF,new THREE.BoxGeometry(.03,.09,.86),M4(u-sx*.01,FL+.25+y,Zv(v),0,0,0),.38);}
  let lampada=null;
  /* lâmpada forjada à direita do portal: braço em voluta, gaiola, chama de pupila de lagarto */
  {const x=2.9,y=FL+3.35,z=Zv(-1.4)+.02,F=V8.oficina.ferF;poe(F,new THREE.BoxGeometry(.16,.5,.04),M4(x,y+.15,z),.38);poe(F,new THREE.BoxGeometry(.05,.05,.78),M4(x,y+.36,z+.39),.38);
    poe(F,new THREE.TorusGeometry(.12,.022,5,12,Math.PI*1.5),M4(x,y+.24,z+.28,0,Math.PI/2,0),.38);poe(F,new THREE.TorusGeometry(.07,.02,5,10,Math.PI*1.5),M4(x,y+.3,z+.56,0,Math.PI/2,Math.PI),.38);
    const lz=z+.74,ly=y-.02;poe(F,new THREE.CylinderGeometry(.006,.006,.12,4),M4(x,ly+.28,lz),.38);poe(F,new THREE.ConeGeometry(.17,.16,4),M4(x,ly+.17,lz,0,Math.PI/4,0),.38);poe(F,new THREE.BoxGeometry(.25,.03,.25),M4(x,ly-.24,lz),.38);
    for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])poe(F,new THREE.BoxGeometry(.022,.34,.022),M4(x+a*.11,ly-.07,lz+b*.11),.38);
    for(const[a,b,ry]of[[0,1,0],[1,0,Math.PI/2],[0,-1,Math.PI],[-1,0,-Math.PI/2]])poe(lampVM,new THREE.PlaneGeometry(.2,.3),M4(x+a*.105,ly-.07,lz+b*.105,0,ry,0),1);
    /* a chama: lente âmbar, e no meio a fenda escura em pé, como o olho do dragão da montanha */
    const olho=new THREE.Shape();olho.moveTo(0,-.075);olho.quadraticCurveTo(.045,0,0,.085);olho.quadraticCurveTo(-.045,0,0,-.075);const pu=new THREE.Shape();pu.moveTo(0,-.05);pu.quadraticCurveTo(.009,0,0,.06);pu.quadraticCurveTo(-.009,0,0,-.05);
    for(const ry of[0,Math.PI/2]){poe(chamaM,new THREE.ShapeGeometry(olho,6),M4(x,ly-.08,lz,0,ry,0),1);for(const d of[-1,1])poe(V8.oficina.ferF,new THREE.ShapeGeometry(pu,4),M4(x+(ry?d*.004:0),ly-.08,lz+(ry?0:d*.004),0,ry+(d<0?Math.PI:0),0),.15);}
    poe(F,new THREE.CylinderGeometry(.03,.035,.05,6),M4(x,ly-.2,lz),.38);lampada=[x+OX,ly,lz];}
  /* ex-votos à esquerda: tábua pregada, cera em forma de mão, perna, coração e criança; tabuinhas pintadas; tocos de vela */
  {const x=-2.9,z=Zv(-1.4)+.02,y=FL+1.35;poe(V8.oficina.madF,new THREE.BoxGeometry(.9,.06,.24),M4(x,y,z+.12),.7);poe(V8.oficina.ferF,new THREE.BoxGeometry(.04,.2,.12),M4(x-.36,y-.12,z+.06),.38);poe(V8.oficina.ferF,new THREE.BoxGeometry(.04,.2,.12),M4(x+.36,y-.12,z+.06),.38);
    const cera=[[-.36,[V(0,0,0),V(.05,.02,0),V(.06,.12,0),V(.035,.2,0),V(0,.22,0)]],[-.14,[V(0,0,0),V(.04,0,0),V(.035,.15,0),V(.05,.3,0),V(0,.32,0)]],[.1,[V(0,0,0),V(.07,.06,0),V(.075,.12,0),V(.04,.16,0),V(0,.13,0)]],[.32,[V(0,0,0),V(.04,0,0),V(.045,.1,0),V(.05,.16,0),V(.045,.2,0),V(0,.24,0)]]];
    for(const[dx,pf]of cera)poe(ceraM,new THREE.LatheGeometry(pf,7),M4(x+dx,y+.03,z+.13,0,0,R()*.08),1);
    for(let i=0;i<5;i++)poe(ceraM,new THREE.CylinderGeometry(.018,.02,r_(.03,.1),6),M4(x-.4+i*.05+r_(0,.45),y+.06,z+.2),.8);
    const cores=[.62,.5,.7,.55,.45,.66];for(let i=0;i<9;i++){const px=x+r_(-.38,.38),py=y+r_(.4,1.6);poe(V8.oficina.madF,new THREE.BoxGeometry(r_(.13,.2),r_(.16,.24),.02),M4(px,py,z+.012,0,0,r_(-.12,.12)),cores[i%6]*r_(.8,1.1));}
    addInteract('vila',OX+x+.4,Zv(-2.4),2.3,'Examinar as cauções',()=>showDialogue('As cauções','Mãos, uma perna e um coração de cera, e uma criança do tamanho de um palmo. Cada tabuinha diz quem ficou, por quem, e até quando. Nenhuma diz que vieram buscar.'));}
  const NV0=8,NV1=30,NW=5,AW=8.4,HN=15.5,HA=7.2,T0=30,T1=38,TW=13;
  const PIL=[NV0,13,17.4,21.8,26.2,NV1],JAN=[10.8,15.2,19.6,24,28.4],AB=13.3;/* pilares, janelas e arranque da abóbada */
  for(const s of[-1,1]){const fur=[];for(let i=0;i<PIL.length-1;i++){const a=(i?PIL[i]+.55:PIL[i]+.4),b=(i<PIL.length-2?PIL[i+1]-.55:PIL[i+1]-.1);fur.push({a:(a+b)/2,y:0,w:b-a,h:6.8});}
    for(const v of JAN)fur.push({a:v,y:HA+2.7,w:1.4,h:3.4});parede('u',s>0?4.3:-NW,s>0?NW:-4.3,NV0,NV1,0,HN,fur);}
  caixa(-NW,-3.6,6.4,HN,NV0-.35,NV0+.4);caixa(3.6,NW,6.4,HN,NV0-.35,NV0+.4);
  for(const s of[-1,1]){parede('u',s>0?AW-.8:-AW,s>0?AW:-AW+.8,NV0+.4,NV1,0,HA,JAN.map(v=>({a:v,y:1.6,w:1.3,h:3.6})));
    /* forro de tábua das naves laterais */caixa(s>0?NW:-AW+.8,s>0?AW-.8:-NW,HA-.2,HA,NV0+.4,NV1,madI,.7);for(const v of PIL.slice(1,-1))caixa(s>0?NW:-AW+.8,s>0?AW-.8:-NW,HA-.45,HA-.2,v-.15,v+.15,madI,.55);
    /* frente das naves laterais, ao lado da torre */caixa(s>0?4:-AW,s>0?AW:-4,0,HA,7.4,8.4,pedM,.97);
    for(let v=NV0+2.6;v<NV1-1;v+=4.4){janela(s,s*AW,v+.2,1.6,1.3,3.6);janela(s,s*NW,v+.2,HA+2.7,1.4,3.4);}}

  const TM=(T0+T1)/2;for(const s of[-1,1]){parede('u',s>0?TW-.8:-TW,s>0?TW:-TW+.8,T0,T1,0,HN,[{t:'c',a:TM,y:HN-3.6,r:2.2},{a:TM-2.3,y:2.2,w:1.3,h:5.2},{a:TM+2.3,y:2.2,w:1.3,h:5.2}]);
    parede('v',T0,T0+.8,s>0?AW:-TW+.8,s>0?TW-.8:-AW,0,HN);parede('v',T0,T0+.8,s>0?NW:-AW,s>0?AW:-NW,HA,HN);parede('v',T1-.8,T1,s>0?NW:-TW+.8,s>0?TW-.8:-NW,0,HN);}
  for(const s of[-1,1]){rosa(s,s*TW,(T0+T1)/2,HN-3.6,2.2);janela(s,s*TW,(T0+T1)/2-2.3,2.2,1.3,5.2);janela(s,s*TW,(T0+T1)/2+2.3,2.2,1.3,5.2);}
  const C1=46,CH=14.5;for(const s of[-1,1])parede('u',s>0?4.3:-NW,s>0?NW:-4.3,T1,C1,0,CH,[{a:40,y:2.8,w:1.3,h:6.4},{a:43.6,y:2.8,w:1.3,h:6.4},...(s>0?[{a:41.8,y:.25,w:1.1,h:2.5}]:[])]);
  for(const s of[-1,1])for(let v=T1+2;v<C1;v+=3.6){janela(s,s*NW,v,2.8,1.3,6.4);}
  /* abside: meia volta em sete faces, teto cônico de ardósia */
  {const r=NW,n=7,Hp=CH-.5;for(let i=0;i<n;i++){const a0=Math.PI*i/n,a1=Math.PI*(i+1)/n,am=(a0+a1)/2,l=2*r*Math.sin(Math.PI/n/2)+.05,cu=Math.cos(am)*r*Math.cos(Math.PI/n/2),cv=C1+Math.sin(am)*r*Math.cos(Math.PI/n/2);
      {const sh=new THREE.Shape();sh.moveTo(-l/2,0);sh.lineTo(l/2,0);sh.lineTo(l/2,Hp);sh.lineTo(-l/2,Hp);sh.closePath();sh.holes.push(ogivaP(1.1,5.6,0,3.2));const g=new THREE.ExtrudeGeometry(sh,{depth:.9,bevelEnabled:false,curveSegments:8});g.translate(0,0,-.45);
        poe(pedM,g,M4(cu,FL,Zv(cv),0,-(am-Math.PI/2),0),1);PAR.push({ab:1,cu,cv,an:-(am-Math.PI/2),l});}
      const wj=1.1,ju=Math.cos(am)*(r*Math.cos(Math.PI/n/2)+.47),jv=C1+Math.sin(am)*(r*Math.cos(Math.PI/n/2)+.47);const M=M4(ju,FL+3.2,Zv(jv),0,Math.PI/2-am+Math.PI/2*0+(-Math.PI/2),0);poe(vidM,new THREE.ShapeGeometry(ogiva(wj,5.6),6),M4(ju,FL+3.2,Zv(jv),0,-(am-Math.PI/2)+Math.PI,0),1);}
  }

  /* ================= POR FORA: A FORTALEZA ================= */
  const HM=18.4,HT=33;
  const cil=(u,v,r,y0,y1,t=1)=>{poe(extM,new THREE.CylinderGeometry(r,r*1.02,y1-y0,18,1),M4(u,FL+(y0+y1)/2,Zv(v)),t);if(y0<2)PAR.push([u-r*.82,u+r*.82,v-r*.82,v+r*.82]);};
  /* galeria de vigia sobre cachorros de pedra; (a→b) corre com o lado de fora à direita de quem vai */
  const galeria=(a,b,y)=>{const du=b[0]-a[0],dv=b[1]-a[1],l=hyp(du,dv),nu=dv/l,nv=-du/l,ry=Math.atan2(dv,du),p=(s,o)=>[a[0]+du*s/l+nu*o,a[1]+dv*s/l+nv*o],bx=(s,o,yy,L_,h,d,t)=>{const q=p(s,o);poe(extM,new THREE.BoxGeometry(L_,h,d),M4(q[0],FL+yy,Zv(q[1]),0,ry,0),t);};
    const n=Math.max(1,Math.round(l/1.15));for(let i=0;i<n;i++){const s=(i+.5)*l/n;bx(s,.2,y-1.05,.36,.42,.5,.82);bx(s,.36,y-.66,.36,.42,.8,.88);}
    bx(l/2,.32,y-.3,l+.3,.3,1.0,.95);bx(l/2,.6,y+.55,l+.9,1.45,.42,1.02);const k=Math.max(1,Math.round(l/1.9));for(let i=0;i<k;i++)bx((i+.5)*l/k,.6,y+1.65,l/k*.62,.8,.42,1.05-.1*R());};
  const coroa=(u,v,r,y)=>{poe(extM,new THREE.CylinderGeometry(r+.45,r,.9,18,1),M4(u,FL+y-.45,Zv(v)),.86);poe(extM,new THREE.CylinderGeometry(r+.45,r+.45,1.3,18,1),M4(u,FL+y+.65,Zv(v)),1.02);for(let i=0;i<7;i++){const a=i/7*6.283;poe(extM,new THREE.BoxGeometry(.8,.75,.4),M4(u+Math.sin(a)*(r+.22),FL+y+1.65,Zv(v)+Math.cos(a)*(r+.22),0,a,0),1);}};
  const vidro=(s,u,v,y,w,h)=>poe(vidM,new THREE.ShapeGeometry(ogiva(w,h),6),M4(s*u,FL+y,Zv(v),0,s*Math.PI/2,0),1);
  /* nave: um muro só, do chão à galeria, com fresta alta sobre cada janela */
  for(const s of[-1,1]){parede('u',s>0?AW:-AW-1.3,s>0?AW+1.3:-AW,7.6,29.2,0,HM,JAN.flatMap(v=>[{a:v,y:1.35,w:1.7,h:4.1},{a:v,y:8.4,w:1.0,h:6.6}]),extM,1);for(const v of JAN)vidro(s,AW+.3,v,8.3,1.2,6.9);
    for(const v of[8.4,13,17.4,21.8,26.2]){cil(s*(AW+1.3),v,1.15,-.2,HM+.6,.96+.08*R());}
    /* braços do transepto: dois torreões */
    parede('u',s>0?TW:-TW-1.2,s>0?TW+1.2:-TW,28.9,39.1,0,HM,[{t:'c',a:TM,y:HN-3.6,r:2.45},{a:TM-2.3,y:2,w:1.65,h:5.6},{a:TM+2.3,y:2,w:1.65,h:5.6}],extM,1);
    const[a,b]=s>0?[AW+1.2,TW+.1]:[-TW-.1,-AW-1.2],[c,d]=s>0?[NW+.9,TW+.1]:[-TW-.1,-NW-.9];parede('v',28.9,30,a,b,0,HM,[],extM,1);parede('v',38,39.1,c,d,0,HM,[],extM,.96);
    for(const v of[28.9,39.1]){cil(s*(TW+1.2),v,1.7,-.2,HM+3.4);coroa(s*(TW+1.2),v,1.7,HM+3.4);}
    /* coro */
    parede('u',s>0?NW:-NW-1,s>0?NW+1:-NW,39,C1+.1,0,HM,[{a:40,y:2.55,w:1.7,h:6.9},{a:43.6,y:2.55,w:1.7,h:6.9}],extM,.98);cil(s*(NW+1),41.8,.95,-.2,HM+.6);}
  /* porta falsa do coro, trancada por dentro */poe(V8.oficina.madF,new THREE.BoxGeometry(.1,2.6,1.15),M4(NW-.05,FL+1.5,Zv(41.8)),.5);
  /* abside: sete panos fundos entre torres redondas */
  {const n=7,ap=NW*Math.cos(Math.PI/n/2)+.95,l=2*(ap+.5)*Math.tan(Math.PI/n/2)+.1;for(let i=0;i<n;i++){const am=Math.PI*(i+.5)/n,cu=Math.cos(am)*ap,cv=C1+Math.sin(am)*ap,an=-(am-Math.PI/2),sh=new THREE.Shape();sh.moveTo(-l/2,0);sh.lineTo(l/2,0);sh.lineTo(l/2,HM);sh.lineTo(-l/2,HM);sh.closePath();sh.holes.push(ogivaP(1.5,6.1,0,2.95));
      const g=new THREE.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false,curveSegments:8});g.translate(0,0,-.5);poe(extM,g,M4(cu,FL,Zv(cv),0,an,0),1);PAR.push({ab:1,cu,cv,an,l});
      if(i)cil(Math.cos(Math.PI*i/n)*(ap+.75),C1+Math.sin(Math.PI*i/n)*(ap+.75),.9,-.2,HM+.6);
      const q=t=>{const a=Math.PI*t/n,r=(ap+.5)/Math.cos(Math.PI/n/2);return[Math.cos(a)*r,C1+Math.sin(a)*r];};galeria(q(i),q(i+1),HM);}}
  galeria([AW+1.3,8.4],[AW+1.3,28.9],HM);galeria([-AW-1.3,28.9],[-AW-1.3,8.4],HM);galeria([AW+1.3,28.9],[TW+1.2,28.9],HM);galeria([-TW-1.2,28.9],[-AW-1.3,28.9],HM);
  galeria([TW+1.2,28.9],[TW+1.2,39.1],HM);galeria([-TW-1.2,39.1],[-TW-1.2,28.9],HM);galeria([TW+1.2,39.1],[NW+1,39.1],HM);galeria([-NW-1,39.1],[-TW-1.2,39.1],HM);galeria([NW+1,39.1],[NW+1,C1],HM);galeria([-NW-1,C1],[-NW-1,39.1],HM);
  /* telhado baixo, atrás da galeria */
  telhado(-9,9,8,T1,HM-.2,3);telhado(-13.4,13.4,29.8,38.2,HM-.2,3,true);telhado(-5.6,5.6,T1,C1,HM-.2,3);poe(ardM,new THREE.ConeGeometry(6.3,3,14,1,true,0,Math.PI),M4(0,FL+HM+1.4,Zv(C1),0,Math.PI/2,0),1);
  caixa(-NW-3.6,NW+3.6,HA,HM+.4,7.3,8.1,extM,.97);
  /* a torre: um donjon sobre a porta */
  parede('v',-1.4,0,-5.2,5.2,0,8,[{a:0,y:.2,w:3.2,h:5.9}],extM,1);for(const s of[-1,1]){caixa(s>0?4:-5.2,s>0?5.2:-4,0,8,0,8.2,extM,1);PAR.push([s>0?4:-5.2,s>0?5.2:-4,0,8.2]);}
  caixa(-1.6,1.6,-.4,PISO,-1.4,0,pedM,.72);caixa(-5.2,5.2,8,27.5,-1.4,8.2,extM,1);
  for(const y of[8.4,17.8,27.2])caixa(-5.35,5.35,y,y+.3,-1.55,8.35,extM,.84);
  /* duas ordens lisas em volta da porta, e uma fresta só, no meio do muro */
  for(let k=0;k<2;k++){const w=3.3+k*.75,h=6+k*.42;poe(extM,new THREE.ExtrudeGeometry(moldura(w+.5,h+.3,w,h,0),{depth:.16+.12*(1-k),bevelEnabled:false,curveSegments:10}),M4(0,FL+.1,Zv(-1.4)),.8+k*.1);}
  janela('s',0,-1.42,11.5,.8,5);janela('s',0,-1.42,20.5,.6,4);
  for(const s of[-1,1])for(const[v,r]of[[-1.4,1.75],[7.8,1.5]]){cil(s*5.2,v,r,-.2,HT+2.2,.97+.06*R());coroa(s*5.2,v,r,HT+2.2);}
  /* sineira: duas frestas por face */
  parede('v',-1.4,-.5,-5,5,27.5,HT,[{a:-1.5,y:28.2,w:1.5,h:4},{a:1.5,y:28.2,w:1.5,h:4}],extM,1);parede('v',7.3,8.2,-5,5,27.5,HT,[{a:-1.5,y:28.2,w:1.5,h:4},{a:1.5,y:28.2,w:1.5,h:4}],extM,1);
  for(const s of[-1,1])parede('u',s>0?4.3:-5.2,s>0?5.2:-4.3,-.6,7.4,27.5,HT,[{a:1.7,y:28.2,w:1.5,h:4},{a:5,y:28.2,w:1.5,h:4}],extM,1);
  galeria([-5.2,-1.4],[5.2,-1.4],HT);galeria([5.2,-1.4],[5.2,8.2],HT);galeria([5.2,8.2],[-5.2,8.2],HT);galeria([-5.2,8.2],[-5.2,-1.4],HT);
  {const g=new THREE.ConeGeometry(5.1*Math.SQRT2,2.8,4,1,false,Math.PI/4);poe(ardM,g,M4(0,FL+HT+1.3,Zv(3.4)),1);poe(V8.oficina.ferF,new THREE.BoxGeometry(.12,1.7,.12),M4(0,FL+HT+3.3,Zv(3.4)),.6);poe(V8.oficina.ferF,new THREE.BoxGeometry(.85,.12,.12),M4(0,FL+HT+3.6,Zv(3.4)),.6);}
  /* o terraço, com o poço da cripta vazado, e o parapeito em volta */
  const TER=[[-13.2,13.2,-6.5,26.5],[-17.4,17.4,26.5,41.5],[-10,10,41.5,55.6]];
  for(const[a,b,c,d]of[TER[0],[-17.4,9.2,26.5,41.5],[11.8,17.4,26.5,41.5],[9.2,11.8,26.5,32.2],[9.2,11.8,36.3,41.5],TER[2]])caixa(a,b,B0,0,c,d,extM,.8);
  const PP=[[3.2,-6.5],[13.2,-6.5],[13.2,26.5],[17.4,26.5],[17.4,41.5],[10,41.5],[10,55.6],[-10,55.6],[-10,41.5],[-17.4,41.5],[-17.4,26.5],[-13.2,26.5],[-13.2,-6.5],[-3.2,-6.5]];
  for(let i=0;i<PP.length-1;i++){const[a,b]=PP[i],[c,d]=PP[i+1],e=.22,q=[Math.min(a,c)-e,Math.max(a,c)+e,Math.min(b,d)-e,Math.max(b,d)+e];caixa(q[0],q[1],-.1,.85,q[2],q[3],extM,.9);caixa(q[0]-.08,q[1]+.08,.85,1.0,q[2]-.08,q[3]+.08,extM,1.05);PAR.push(q);}
  /* a escadaria desce até achar o chão */
  let NE=4;while(NE<34){const v=-6.5-.44*NE,g=Math.min(groundH(OX-3,Zv(v)),groundH(OX,Zv(v)),groundH(OX+3,Zv(v)));if(FL-.24*NE<g-.1)break;NE++;}SC.degraus=NE;
  for(let i=0;i<NE;i++)caixa(-3.2,3.2,B0-3,-.24*(i+1),-6.5-.44*(i+1),-6.5-.44*i,extM,.8+.08*R());
  for(const s of[-1,1]){const L_=NE*.44,n=Math.ceil(L_/1.1);for(let i=0;i<n;i++){const v1=-6.5-i*L_/n,v0=v1-L_/n;caixa(s>0?3.2:-3.9,s>0?3.9:-3.2,B0-3,.75-.24*(i*L_/n/.44),v0,v1,extM,.92);}PAR.push([s>0?3.2:-3.9,s>0?3.9:-3.2,-6.5-L_,-6.5]);}

  /* ================= POR DENTRO ================= */

  /* abóbada de berço quebrado: faixa entre o arco de dentro e o de fora; t = espessura */
  const faixa=(w,t)=>{const r=w*.8,c=r-w/2,ap=Math.sqrt(r*r-c*c),ta=Math.acos(c/r),n=14,pt=(cx,rr,a)=>new THREE.Vector2(cx+rr*Math.cos(a),rr*Math.sin(a)),sh=new THREE.Shape();
    const A0=Math.PI,A1=Math.PI-ta,B0=ta,B1=0;sh.moveTo(-w/2,0);
    for(let i=1;i<=n;i++){const p=pt(c,r,A0+(A1-A0)*i/n);sh.lineTo(p.x,p.y);}for(let i=1;i<=n;i++){const p=pt(-c,r,B0+(B1-B0)*i/n);sh.lineTo(p.x,p.y);}
    sh.lineTo(w/2+t,0);for(let i=1;i<=n;i++){const p=pt(-c,r+t,B1+(B0-B1)*i/n);sh.lineTo(p.x,p.y);}for(let i=1;i<=n;i++){const p=pt(c,r+t,A1+(A0-A1)*i/n);sh.lineTo(p.x,p.y);}sh.closePath();return[sh,ap];};
  const abobV=(v0,v1,w,y,t=.3,m=pedM,tt=.95)=>{const[sh]=faixa(w,t);poe(m,new THREE.ExtrudeGeometry(sh,{depth:v1-v0,bevelEnabled:false}),M4(0,FL+y,Zv(v1)),tt);};
  const abobU=(u0,u1,vc,w,y,t=.3)=>{const[sh]=faixa(w,t);poe(pedM,new THREE.ExtrudeGeometry(sh,{depth:u1-u0,bevelEnabled:false}),M4(u0,FL+y,Zv(vc),0,Math.PI/2,0),.95);};
  abobV(NV0,C1,8.6,AB);for(const s of[-1,1])abobU(s>0?4.3:-TW+.8,s>0?TW-.8:-4.3,TM,T1-T0-1.6,HN-.55);
  /* arco diafragma entre cruzeiro e cada braço: vão em ogiva baixo, tímpano cheio até a abóbada do braço */
  {const w=T1-T0-1.6,yb=AB-w*.8*0-((w*.8)**2-(w*.8-w/2)**2)**.5,arco=(r,c,a0,a1,y0,n,out)=>{for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;out.push([c+r*Math.cos(a),y0+r*Math.sin(a)]);}};
    const r=w*.8,c=r-w/2,ta=Math.acos(c/r),P=[];arco(r,c,Math.PI,Math.PI-ta,yb,12,P);arco(r,-c,ta,0,yb,12,P);const ys=HN-.55,rt=r+.35;P.push([w/2,ys]);arco(rt,-c,0,ta,ys,12,P);arco(rt,c,Math.PI-ta,Math.PI,ys,12,P);P.push([-w/2,ys]);
    const sh=new THREE.Shape();sh.moveTo(P[0][0],P[0][1]);for(const q of P.slice(1))sh.lineTo(q[0],q[1]);sh.closePath();
    for(const s of[-1,1]){const g=new THREE.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:false,curveSegments:8});poe(pedM,g,M4(s*4.3+(s>0?0:-.5),FL,Zv(TM),0,Math.PI/2,0),.98);
      /* a aduela do arco, mais clara */const g2=new THREE.ExtrudeGeometry((()=>{const q=new THREE.Shape(),A=[];arco(r,c,Math.PI,Math.PI-ta,yb,12,A);arco(r,-c,ta,0,yb,12,A);const B=[];arco(r+.32,-c,0,ta,yb,12,B);arco(r+.32,c,Math.PI-ta,Math.PI,yb,12,B);q.moveTo(A[0][0],A[0][1]);for(const p of A.slice(1))q.lineTo(p[0],p[1]);q.lineTo(w/2+.32,yb);for(const p of B)q.lineTo(p[0],p[1]);q.closePath();return q;})(),{depth:.6,bevelEnabled:false,curveSegments:8});
      poe(pedM,g2,M4(s*4.3+(s>0?-.05:-.55),FL,Zv(TM),0,Math.PI/2,0),1.12);}}
  /* nervura de cumeeira: corre no fecho das abóbadas */caixa(-.2,.2,AB+6.12,AB+6.42,NV0,C1,pedM,1.12);for(const s of[-1,1])caixa(s>0?4.8:-TW+.8,s>0?TW-.8:-4.8,HN-.55+4.5,HN-.55+4.8,TM-.2,TM+.2,pedM,1.12);
  /* nervuras: arcos de pedra lavrada em cada pilar, mais claros */
  for(const v of[...PIL.slice(1,-1),T0+.8,T1-.8]){const[sh]=faixa(8.0,.32);poe(pedM,new THREE.ExtrudeGeometry(sh,{depth:.42,bevelEnabled:false}),M4(0,FL+AB,Zv(v+.21)),1.12);}
  /* meia cúpula da abside, e o crescente que fecha entre ela e o berço do coro */
  {const g=new THREE.SphereGeometry(4.3,16,8,0,Math.PI,0,Math.PI/2);g.scale(1,1,1);const ix=g.index.array;for(let i=0;i<ix.length;i+=3){const a=ix[i];ix[i]=ix[i+1];ix[i+1]=a;}const nn=g.attributes.normal;for(let i=0;i<nn.count;i++)nn.setXYZ(i,-nn.getX(i),-nn.getY(i),-nn.getZ(i));
    poe(pedM,g,M4(0,FL+AB,Zv(C1),0,Math.PI,0),.95);
    const sh=new THREE.Shape(),r=8.6*.8,c=r-4.3,ta=Math.acos(c/r),n=14;sh.moveTo(-4.3,0);for(let i=1;i<=n;i++){const a=Math.PI+((Math.PI-ta)-Math.PI)*i/n;sh.lineTo(c+r*Math.cos(a),r*Math.sin(a));}for(let i=1;i<=n;i++){const a=ta-ta*i/n;sh.lineTo(-c+r*Math.cos(a),r*Math.sin(a));}
    for(let i=1;i<n;i++){const a=Math.PI*i/n;sh.lineTo(4.3*Math.cos(a),4.3*Math.sin(a));}sh.closePath();poe(pedM,new THREE.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:false}),M4(0,FL+AB,Zv(C1)),.95);}
  /* pilares: meia coluna em cada face, capitel de folha; fuste da nervura sobe até a abóbada */
  for(const s of[-1,1])for(const v of PIL.slice(1,-1)){for(const f of[-1,1]){const u=s*4.65+f*.62;poe(pedM,new THREE.CylinderGeometry(.27,.3,4.6,10),M4(u,FL+PISO+2.3,Zv(v)),1.05);poe(pedM,new THREE.BoxGeometry(.7,.18,.7),M4(u,FL+PISO+.09,Zv(v)),.9);
      poe(pedM,CRO,M4(u,FL+PISO+4.55,Zv(v),0,R(),0,.42,.3,.42),1.05);poe(pedM,new THREE.BoxGeometry(.78,.14,.78),M4(u,FL+PISO+4.8,Zv(v)),1);}
    poe(pedM,new THREE.CylinderGeometry(.16,.16,AB-4.9,8),M4(s*4.15,FL+4.9+(AB-4.9)/2+PISO,Zv(v)),1.08);PAR.push([s*4.65-1.0,s*4.65+1.0,v-.3,v+.3]);}
  /* bancos gastos, alguns faltando, um torto */
  /* cabeceira do banco: perfil recortado (pé, braço e espaldar alto), uma peça para todos. Zv inverte: o espaldar fica em z menor */
  const cab=(()=>{const sh=new THREE.Shape();sh.moveTo(-.27,0);sh.lineTo(.27,0);sh.lineTo(.27,.98);sh.quadraticCurveTo(.27,1.08,.17,1.08);sh.lineTo(.12,1.08);sh.quadraticCurveTo(.06,1.0,.06,.9);
    sh.lineTo(.0,.62);sh.quadraticCurveTo(-.12,.6,-.2,.66);sh.quadraticCurveTo(-.27,.66,-.27,.56);sh.lineTo(-.27,.08);sh.quadraticCurveTo(-.2,.1,-.2,.04);sh.lineTo(-.27,0);
    const g=new THREE.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:5});g.translate(0,0,-.03);g.rotateY(Math.PI/2);return g;})();
  for(let v=10.2;v<25.5;v+=1.15)for(const s of[-1,1]){if(R()<.12)continue;const u0=s*.85,u1=s*3.85,cu=(u0+u1)/2,tw=R()<.08?r_(-.12,.12):0,t=r_(.62,.95);
    poe(madI,new THREE.BoxGeometry(2.9,.06,.40),M4(cu,FL+PISO+.46,Zv(v),0,tw,0),t);poe(madI,new THREE.BoxGeometry(2.9,.05,.05),M4(cu,FL+PISO+.44,Zv(v-.18),0,tw,0),t*.8);
    for(const y of[.62,.96])poe(madI,new THREE.BoxGeometry(2.9,.08,.045),M4(cu,FL+PISO+y,Zv(v+.2+(y-.62)*.12),-.12,tw,0),t*.8);
    poe(madI,new THREE.BoxGeometry(2.86,.3,.025),M4(cu,FL+PISO+.79,Zv(v+.22),-.12,tw,0),t*.95);
    poe(madI,new THREE.BoxGeometry(2.8,.07,.13),M4(cu,FL+PISO+.1,Zv(v-.55),0,tw,0),t*.7);
    for(const e of[-1,1])poe(madI,cab,M4(cu+e*1.47,FL+PISO,Zv(v+.05),0,tw,0),t*.85);PAR.push([Math.min(u0,u1),Math.max(u0,u1),v-.3,v+.32]);}
  /* lajeado: grandes lajes gastas, mais escuras no meio da nave onde se pisa há séculos */
  {const F=[[-3.1,3.1,.9,7.1],[-1.75,1.75,7.1,8.4],[-1.12,1.12,-.45,.9],[-7.6,7.6,8.4,30.8],[-12.2,9.5,30.8,37.2],[9.5,11.5,30.8,32.5],[9.5,11.5,36,37.2],[11.5,12.2,30.8,37.2],[-4.3,4.3,37.2,46]];
    for(const[a,b,c,d]of F)caixa(a,b,-.4,PISO,c,d,pedM,.74);poe(pedM,new THREE.CylinderGeometry(4.4,4.4,.65,16,1,false,-Math.PI/2,Math.PI),M4(0,FL+PISO-.325,Zv(46)),.74);
    for(let v=9;v<30;v+=1.6)caixa(-.8,.8,PISO,PISO+.004,v,v+1.5,pedM,.62);
    /* lápides no chão do transepto: nomes que ninguém mais lê */for(const[u,v]of[[-8,33],[-6,35.4],[-9.8,35.4],[6,33.2]])caixa(u-.45,u+.45,PISO,PISO+.01,v-.95,v+.95,pedM,.92);}
  /* presbitério: dois degraus, altar de pedra com toalha, castiçais de ferro, cruz contida de madeira */
  caixa(-4.3,4.3,PISO,PISO+.18,T1-.4,C1,pedM,.98);caixa(-4.3,4.3,PISO+.18,PISO+.36,T1,C1,pedM,1.02);{const g=new THREE.CylinderGeometry(4.3,4.3,.36,16,1,false,-Math.PI/2,Math.PI);poe(pedM,g,M4(0,FL+PISO+.18,Zv(C1),0,0,0),1.02);}
  const AL=43.6;caixa(-1.3,1.3,PISO+.36,PISO+1.36,AL-.5,AL+.5,pedM,1.05);caixa(-1.45,1.45,PISO+1.36,PISO+1.48,AL-.62,AL+.62,pedM,1.15);
  poe(linhoM,new THREE.BoxGeometry(2.7,.02,1.0),M4(0,FL+PISO+1.5,Zv(AL)),1);poe(linhoM,new THREE.BoxGeometry(2.7,.55,.02),M4(0,FL+PISO+1.22,Zv(AL-.62)),.95);
  for(const x of[-1.05,1.05]){poe(V8.oficina.ferF,new THREE.CylinderGeometry(.03,.09,.55,6),M4(x,FL+PISO+1.76,Zv(AL+.2)),.35);poe(ceraM,new THREE.CylinderGeometry(.035,.035,.32,8),M4(x,FL+PISO+2.2,Zv(AL+.2)),1);poe(chamaM,new THREE.ConeGeometry(.018,.07,6),M4(x,FL+PISO+2.4,Zv(AL+.2)),1);}
  poe(madI,new THREE.BoxGeometry(.09,1.1,.07),M4(0,FL+PISO+2.05,Zv(AL+.4)),.6);poe(madI,new THREE.BoxGeometry(.55,.08,.07),M4(0,FL+PISO+2.3,Zv(AL+.4)),.6);
  PAR.push([-1.6,1.6,AL-.75,AL+.75]);
  /* púlpito de pedra no pilar do lado do evangelho, com escadinha */
  {const u=-3.35,v=21.8;poe(pedM,new THREE.CylinderGeometry(.18,.25,1.5,8),M4(u,FL+PISO+.75,Zv(v)),1);poe(pedM,new THREE.CylinderGeometry(.62,.42,1.05,8,1,true),M4(u,FL+PISO+2.0,Zv(v)),1.02);poe(pedM,new THREE.CylinderGeometry(.42,.42,.12,8),M4(u,FL+PISO+1.5,Zv(v)),1);
    for(let i=0;i<6;i++)caixa(u-.95-.05,u-.6,PISO,PISO+.25*(i+1),v-1.6+i*.25,v-1.35+i*.25,pedM,.9);PAR.push([u-1.1,u+.7,v-1.7,v+.7]);}
  /* pia batismal na base da torre: bacia de pedra, tampa de madeira */
  {const u=-1.9,v=3.9;poe(pedM,new THREE.LatheGeometry([V(0,0,0),V(.35,0,0),V(.22,.15,0),V(.2,.6,0),V(.5,.75,0),V(.55,1.0,0),V(.48,1.02,0),V(0,.9,0)],10),M4(u,FL+PISO,Zv(v)),1.04);poe(madI,new THREE.CylinderGeometry(.56,.56,.06,10),M4(u,FL+PISO+1.05,Zv(v)),.7);PAR.push([u-.6,u+.6,v-.6,v+.6]);}
  /* boca da cripta no braço leste do transepto: parapeito, escada que desce, grade de ferro no fundo */

  for(const[a,b,c,d]of[[ESC.u0-.25,ESC.u0,ESC.v0,ESC.v1+.25],[ESC.u1,ESC.u1+.25,ESC.v0,ESC.v1+.25],[ESC.u0,ESC.u1,ESC.v1,ESC.v1+.25]]){caixa(a,b,PISO,PISO+.95,c,d,pedM,1.02);PAR.push([a,b,c,d]);}
  for(let i=0;i<9;i++){const y=PISO-(i+1)*.3;caixa(ESC.u0,ESC.u1,y-.3,y,ESC.v0+i*.38,ESC.v0+(i+1)*.38,pedM,.75-i*.04);}
  for(let i=0;i<7;i++)poe(V8.oficina.ferF,new THREE.CylinderGeometry(.018,.018,2.2,5),M4(ESC.u0+.15+i*.28,FL+PISO-2.0,Zv(ESC.v1-.05)),.3);caixa(ESC.u0,ESC.u1,-2.95,-2.7,ESC.v0,ESC.v1,pedM,.3);

  /* ================= FASE 7: O QUE QUEIMA LÁ DENTRO ================= */
  const CHAMAS=[];/* [x,y,z,força]: onde a luz nasce, para halo e luz do conjunto */
  const chama=(x,y,z,k=1)=>{poe(chamaM,new THREE.ConeGeometry(.022*k,.085*k,6),M4(x,y,z),1);CHAMAS.push([x,y+.03,z,k]);};
  /* coroa de luz no meio da nave: aro de ferro, oito velas, três correntes até o fecho */
  const CO=[0,FL+5.4,Zv(19.6)];{const[x,y,z]=CO,F=V8.oficina.ferF;poe(F,new THREE.TorusGeometry(1.15,.035,6,28),M4(x,y,z,Math.PI/2,0,0),.4);poe(F,new THREE.TorusGeometry(1.15,.02,5,28),M4(x,y-.14,z,Math.PI/2,0,0),.35);
    for(let i=0;i<8;i++){const a=i*Math.PI/4,cx=x+Math.cos(a)*1.15,cz=z+Math.sin(a)*1.15;poe(F,new THREE.CylinderGeometry(.045,.03,.06,6),M4(cx,y+.04,cz),.4);poe(ceraM,new THREE.CylinderGeometry(.028,.03,.2+((i*37)%5)*.03,7),M4(cx,y+.17,cz),1);chama(cx,y+.32+((i*37)%5)*.015,cz);}
    for(let i=0;i<3;i++){const a=i*Math.PI*2/3+.3,cx=x+Math.cos(a)*1.1,cz=z+Math.sin(a)*1.1,top=FL+AB+6.1,l=Math.hypot(top-y,1.1),an=Math.atan2(1.1,top-y);poe(F,new THREE.CylinderGeometry(.012,.012,l,4),M4((cx+x)/2,(y+top)/2,(cz+z)/2,0,-a,0).multiply(new THREE.Matrix4().makeRotationZ(an)),.35);}
    poe(F,new THREE.SphereGeometry(.09,8,6),M4(x,y+.5,z),.4);}
  /* chamas nas bandejas votivas, diante dos degraus */
  for(const[u,v]of[[-2.6,37.1],[2.6,37.1],[-3.4,33.4]])for(let i=0;i<3;i++){const x=X(u-.25+i*.25),z=Zv(v+(i%2?.12:-.1));poe(ceraM,new THREE.CylinderGeometry(.03,.034,.12,6),M4(x,FL+PISO+.12,z),.95);chama(x,FL+PISO+.21,z,.8);}
  /* chamas nos castiçais do altar */for(const x of[-1.05,1.05])CHAMAS.push([x,FL+PISO+2.43,Zv(AL+.2),1]);
  /* lamparina de pé junto à boca da cripta */
  const LE=[X(ESC.u0-.75),FL+PISO,Zv(ESC.v0-.2)];{const[x,y,z]=LE,F=V8.oficina.ferF;poe(F,new THREE.CylinderGeometry(.025,.035,1.75,6),M4(x,y+.88,z),.38);poe(F,new THREE.CylinderGeometry(.18,.22,.05,8),M4(x,y+.03,z),.38);
    poe(F,new THREE.ConeGeometry(.13,.12,4),M4(x,y+2.12,z,0,Math.PI/4,0),.38);poe(F,new THREE.BoxGeometry(.2,.025,.2),M4(x,y+1.77,z),.38);for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])poe(F,new THREE.BoxGeometry(.018,.28,.018),M4(x+a*.09,y+1.92,z+b*.09),.38);
    for(const[a,b,ry]of[[0,1,0],[1,0,Math.PI/2],[0,-1,Math.PI],[-1,0,-Math.PI/2]])poe(lampVM,new THREE.PlaneGeometry(.17,.26),M4(x+a*.088,y+1.92,z+b*.088,0,ry,0),1);chama(x,y+1.86,z,1.1);PAR.push([ESC.u0-1,ESC.u0-.5,ESC.v0-.45,ESC.v0+.05]);}

  /* ---- juntar por material: poucas chamadas de desenho ---- */
  const G=[];for(const[m,l]of L){const o=V8.junta(l,m,'caucao',true);o.position.x=OX;o.userData.keep=true;o.traverse(q=>{if(q.isMesh){q.castShadow=true;q.receiveShadow=true;}});scene.add(o);G.push(o);}
  const halo=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,190,110,1)');gr.addColorStop(.25,'rgba(255,150,60,.45)');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:0}));const[lx,ly,lz]=lampada;sp.position.set(lx,ly-.07,lz);sp.scale.set(1.3,1.3,1);sp.userData.keep=true;scene.add(sp);return sp;})();
  Object.assign(SC,{G,FL,Z0,OX});
  {const ch=G.find(o=>o.material===chamaM),lv=G.find(o=>o.material===lampVM);if(ch){ch.castShadow=false;ch.onBeforeRender=()=>{const t=performance.now()*.001,f=.82+.1*Math.sin(t*7.3)+.08*Math.sin(t*12.1+1.3);chamaM.color.setRGB(1.0*f,.70*f,.29*f);};}
    if(lv){lv.castShadow=false;lv.onBeforeRender=()=>{lampVM.emissiveIntensity=.08+uLuz.value*.9;halo.material.opacity=uLuz.value*.55;halo.visible=uLuz.value>.02;};}}
  {const vg=G.find(o=>o.material===vidM);if(vg)vg.onBeforeRender=()=>{const h=dayCycle.hour,n=Math.max(V8.ss(18.2,19.8,h),1-V8.ss(5.0,6.6,h));uLuz.value=n;};}
  /* ---- corpo: chão, parede e câmera, nas medidas da igreja ---- */
  const CONT=[[-5.2,-1.4],[5.2,-1.4],[5.2,8],[9.7,8],[9.7,28.9],[14.2,28.9],[14.2,39.1],[6,39.1],[6,46],[4.6,50.5],[0,52.4],[-4.6,50.5],[-6,46],[-6,39.1],[-14.2,39.1],[-14.2,28.9],[-9.7,28.9],[-9.7,8],[-5.2,8]];
  const dentroC=(u,v)=>{let o=false;for(let i=0,j=CONT.length-1;i<CONT.length;j=i++){const a=CONT[i],b=CONT[j];if((a[1]>v)!==(b[1]>v)&&u<(b[0]-a[0])*(v-a[1])/(b[1]-a[1])+a[0])o=!o;}return o;};
  const distC=(x,z)=>{const p=x-OX,q=Z0-z;let m=1e9;for(let i=0;i<CONT.length;i++){const[a,b]=CONT[i],[c,d]=CONT[(i+1)%CONT.length],dx=c-a,dz=d-b,t=Math.max(0,Math.min(1,((p-a)*dx+(q-b)*dz)/(dx*dx+dz*dz)));m=Math.min(m,hyp(p-a-dx*t,q-b-dz*t));}return dentroC(p,q)?-m:m;};SC.dist=distC;
  const dentroI=(u,v)=>Math.abs(u)<3.15&&v>.85&&v<7.15||Math.abs(u)<1.75&&v>=7.1&&v<=8.45||Math.abs(u)<1.5&&v>-1.45&&v<=.9||Math.abs(u)<4.3&&v>8&&v<30.8||Math.abs(u)<7.6&&v>8.4&&v<30.8||Math.abs(u)<12.2&&v>=30.8&&v<37.2||Math.abs(u)<4.3&&v>=30&&v<46||v>=46&&hyp(u,v-46)<4.4;
  const naEsc=(u,v)=>u>ESC.u0&&u<ESC.u1&&v>ESC.v0&&v<ESC.v1,noTer=(u,v)=>TER.some(q=>u>=q[0]&&u<=q[1]&&v>=q[2]&&v<=q[3]),longe=(u,v)=>u<-19||u>19||v<-23||v>58;
  V8.naIgreja=(x,z)=>dentroI(x-OX,Z0-z);
  const _ph=pisoH;pisoH=function(x,z){const u=x-OX,v=Z0-z;if(longe(u,v))return _ph(x,z);if(naEsc(u,v))return FL+PISO-Math.min(8,Math.floor((v-ESC.v0)/.38)+1)*.3;
    if(dentroI(u,v)){if(Math.abs(u)<4.3&&v>=T1)return FL+PISO+.36;if(Math.abs(u)<4.3&&v>=T1-.4)return FL+PISO+.18;return FL+PISO;}
    if(noTer(u,v))return FL;if(Math.abs(u)<=3.2&&v<-6.5&&v>-6.5-NE*.44)return Math.max(groundH(x,z),FL-.24*(Math.floor((-6.5-v)/.44)+1));return _ph(x,z);};
  const _ta=terrainAt;terrainAt=function(zone,x,z){if(zone==='vila'){const u=x-OX,v=Z0-z;if(!longe(u,v)){if(dentroI(u,v))return{name:'lajes da Santa Caução',speed:1,stam:1,noise:1.35,shelter:true,casa:true};if(noTer(u,v)||Math.abs(u)<3.2&&v<=-6.5&&v>-6.5-NE*.44)return{name:'terraço de pedra',speed:1,stam:1,noise:1.2};}}return _ta(zone,x,z);};
  const _sc=V8.semCapim;V8.semCapim=(x,z)=>{const u=x-OX,v=Z0-z;return!longe(u,v)&&(noTer(u,v)||Math.abs(u)<4.2&&v<0)||!!(_sc&&_sc(x,z));};
  const _colI=collide;collide=function(pos,r,zone='vila'){_colI(pos,r,zone);if(zone!=='vila')return;let u=pos.x-OX,v=Z0-pos.z;if(longe(u,v))return;const q=Math.min(r,.32);let mex=false;
    const bate=(a,b,c,d)=>{const cu=clamp(u,a,b),cv=clamp(v,c,d),du=u-cu,dv=v-cv,dd=hyp(du,dv);if(dd>=q)return;mex=true;if(dd>.0005){u=cu+du/dd*q;v=cv+dv/dd*q;}else{const e=[u-a,b-u,v-c,d-v],m=Math.min(...e);if(m===e[0])u=a-q;else if(m===e[1])u=b+q;else if(m===e[2])v=c-q;else v=d+q;}};
    for(let k=0;k<2;k++)for(const w of PAR){if(!w.ab){bate(w[0],w[1],w[2],w[3]);continue;}
      const co=Math.cos(w.an),si=Math.sin(w.an),dx=u-w.cu,dz=-(v-w.cv);let lx=dx*co-dz*si,lz=dx*si+dz*co;const ou=u,ov=v;u=lx;v=lz;bate(-w.l/2,w.l/2,-.45,.45);if(u!==lx||v!==lz){const X_=u*co+v*si,Z_=-u*si+v*co;u=w.cu+X_;v=w.cv-Z_;}else{u=ou;v=ov;}}
    /* o fundo da escada da cripta é grade */if(naEsc(u,v)&&v>ESC.v1-.45){v=ESC.v1-.45;mex=true;}
    if(mex){pos.x=u+OX;pos.z=Z0-v;}};
  const _cbI=V8.casasBatem;V8.casasBatem=(x,y,z)=>{if(_cbI&&_cbI(x,y,z))return true;const u=x-OX,v=Z0-z;if(longe(u,v))return false;
    if(dentroI(player.pos.x-OX,Z0-player.pos.z))return!dentroI(u,v)||y>FL+12.6;return distC(x,z)<-.2&&y<FL+(v<8.2?35:20)||noTer(u,v)&&y<FL-.05;};
  /* a cripta tem duas bocas: a de Aldermere e esta; quem desce sobe por onde entrou */
  {let por=0;const d=interactables.find(i=>i.zone==='vila'&&/^Descer à cripta/.test(i.label)),s=interactables.find(i=>i.zone==='cripta'&&/^Subir a St/.test(i.label));
    if(d&&s){const f=d.fn,g=s.fn;d.fn=()=>{por=0;f();};s.label='Subir';s.fn=()=>por?teleport('vila',OX+10.5,Zv(31.9),0):g();addInteract('vila',OX+10.5,Zv(ESC.v0+.6),1.8,'Descer à cripta',()=>{por=1;f();});}}
  addInteract('vila',OX,Zv(42.2),2,'Olhar o altar',()=>showDialogue('A Santa Caução','Quem devia uma pena deixava aqui alguém da casa, até pagar. O padre anotava o nome, a dívida e o prazo. As torres não têm fresta para a estrada: a galeria inteira foi feita para olhar o adro.'));
  addInteract('vila',OX+2.6,Zv(-7.4),2.4,'Ler a laje da escadaria',()=>showDialogue('A laje','"QUEM SOBE COM OUTRO E DESCE SÓ, DESÇA SEM OLHAR." O degrau de baixo está gasto no meio. Os de cima, só do lado direito.'));
  if(!PLACES.some(p=>p.id==='caucao'))PLACES.push({id:'caucao',name:'a Santa Caução',x:OX,z:Zv(20),r:46});
  /* a mata não planta no terraço nem na escadaria */
  {const I=V8.ilha,l=I.livre,b=I.bosque,c=I.cidade,meu=(x,z)=>{const u=x-OX,v=Z0-z;return Math.abs(u)<(v<-6?13:24)&&v>-34&&v<62;};I.livre=(x,z)=>!meu(x,z)&&l(x,z);I.bosque=(x,z)=>meu(x,z)?0:b(x,z);I.cidade=(x,z)=>meu(x,z)||!!(c&&c(x,z));}
  /* de longe, só o que se vê */
  {let t=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if((t-=dt)>0)return;t=.4;const on=player.zone==='vila'&&hyp(player.pos.x-OX,player.pos.z-Zv(22))<1100;for(const o of G)o.visible=on;halo.visible=on&&halo.visible;};}

  /* ================= FASE 7: LUZ, NOITE, NÉVOA E SOM ================= */
  {const ss=V8.ss,dentroCam=()=>V8.naIgreja(camera.position.x,camera.position.z)&&camera.position.y<FL+AB+6,perto=()=>distC(camera.position.x,camera.position.z)<14;
   /* luzes: entram no conjunto de seis luzes do mundo; quem está mais perto do jogador acende */
   const LZ=[[0,FL+PISO+2.6,Zv(AL-.4),0xffa04a,1.5,10],[CO[0],CO[1]-.3,CO[2],0xffa850,2.3,16],[0,FL+PISO+.6,Zv(36),0xff9442,1.0,7],[LE[0],LE[1]+1.9,LE[2],0xff9a48,1.2,7.5]].map(([x,y,z,c,i,d])=>{const l=new THREE.PointLight(c,i,d,1.7);l.position.set(x+OX,y,z);l.castShadow=false;l.userData.b=i;scene.add(l);return l;});
   /* halos das chamas: um só desenho em pontos, aditivo, cresce no escuro */
   const hg=new THREE.BufferGeometry();hg.setAttribute('position',new THREE.Float32BufferAttribute(CHAMAS.flatMap(c=>[c[0],c[1],c[2]]),3));hg.setAttribute('k',new THREE.Float32BufferAttribute(CHAMAS.map(c=>c[3]),1));
   const hm=new THREE.ShaderMaterial({uniforms:{uOp:{value:.5},uT:V8.uTime||{value:0},uPx:{value:innerHeight}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
     vertexShader:'attribute float k;uniform float uPx;uniform float uT;varying float vF;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;vF=.85+.1*sin(uT*7.+position.x*9.)+.05*sin(uT*13.+position.z*5.);gl_PointSize=k*uPx*.16/max(.6,-mv.z);}',
     fragmentShader:'uniform float uOp;varying float vF;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*5.)*.55+exp(-d*d*40.)*.6;gl_FragColor=vec4(vec3(1.,.66,.32)*a*uOp*vF,1.);}'});
   const halos=new THREE.Points(hg,hm);halos.frustumCulled=false;halos.userData.keep=true;halos.position.x=OX;scene.add(halos);
   /* feixes dos vitrais: luz de sol que entra pelas janelas do lado do sol e desce inclinada até o lajeado */
   const JW=[];for(const sd of[-1,1])for(const v of[10.8,15.2,19.6,24,28.4]){JW.push([sd*4.35,FL+HA+4.4,Zv(v),sd,1.3]);JW.push([sd*7.65,FL+3.4,Zv(v),sd,1.15]);}
   for(const sd of[-1,1])for(const v of[40,43.6])JW.push([sd*4.35,FL+6,Zv(v),sd,1.2]);
   const bg=new THREE.PlaneGeometry(1,1,1,8);bg.translate(0,.5,0);bg.rotateX(Math.PI/2);/* comprimento ao longo de +z */const bg2=bg.clone().rotateZ(Math.PI/2);
   const bgeo=V8.junta?null:null;const geo=new THREE.BufferGeometry().copy(bg);{const m=[bg,bg2],P=[],U=[];for(const g of m){P.push(...g.attributes.position.array);U.push(...g.attributes.uv.array);}geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));const I=[...bg.index.array],n=bg.attributes.position.count;for(const i of bg.index.array)I.push(i+n);geo.setIndex(I);geo.deleteAttribute&&geo.deleteAttribute('normal');}
   const fm=new THREE.ShaderMaterial({uniforms:{uOp:{value:0},uT:V8.uTime||{value:0}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
     vertexShader:'attribute float aF;varying vec2 vU;varying float vF;varying vec3 vP;void main(){vU=uv;vF=aF;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
     fragmentShader:'uniform float uOp;uniform float uT;varying vec2 vU;varying float vF;varying vec3 vP;void main(){float lado=smoothstep(0.,.35,vU.x)*smoothstep(1.,.65,vU.x);float ao=smoothstep(0.,.08,vU.y)*mix(1.,.25,vU.y);float p=.75+.25*sin(vP.y*2.3+vP.x*1.7+uT*.35)*sin(vP.z*1.9-uT*.27);gl_FragColor=vec4(vec3(1.,.9,.72)*lado*ao*p*vF*uOp*.50,1.);}'});
   const feixes=new THREE.InstancedMesh(geo,fm,JW.length);feixes.frustumCulled=false;feixes.userData.keep=feixes.userData.stDentro=true;feixes.position.x=OX;const aF=new THREE.InstancedBufferAttribute(new Float32Array(JW.length),1);geo.setAttribute('aF',aF);scene.add(feixes);
   const sd_=new THREE.Vector3(),q_=new THREE.Quaternion(),zA=new THREE.Vector3(0,0,1),m_=new THREE.Matrix4();let ultS='';
   const arruma=()=>{if(dayCycle.sunDir&&dayCycle.sunDir.isVector3)sd_.copy(dayCycle.sunDir).normalize();else sd_.copy(celestialLight.position).sub(celestialLight.target.position).normalize();/* para o sol */const k=sd_.x.toFixed(2)+sd_.y.toFixed(2)+sd_.z.toFixed(2);if(k===ultS)return;ultS=k;
     const d=sd_.clone().negate();if(d.y>-.08)d.y=-.08;d.normalize();q_.setFromUnitVectors(zA,d);
     JW.forEach(([x,y,z,sd,w],i)=>{const face=Math.max(0,sd_.x*sd);/* janela do lado do sol */const len=Math.min(22,(y-FL-PISO)/-d.y);m_.compose(new THREE.Vector3(x,y,z),q_,new THREE.Vector3(w,w,len));feixes.setMatrixAt(i,m_);aF.setX(i,.12+.88*ss(.05,.45,face));/* do lado da sombra, só o claro do céu */});
     feixes.instanceMatrix.needsUpdate=true;aF.needsUpdate=true;};
   /* poeira no ar da nave: só se vê de perto e na luz */
   const NP=420,pp=new Float32Array(NP*3),pr=V8.rnd(77);for(let i=0;i<NP;i++){pp[i*3]=(pr()-.5)*14;pp[i*3+1]=FL+1+pr()*11;pp[i*3+2]=Zv(9+pr()*36);}
   const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(pp,3));
   const pm=new THREE.ShaderMaterial({uniforms:{uT:V8.uTime||{value:0},uOp:{value:0},uPx:{value:innerHeight}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
     vertexShader:'uniform float uT;uniform float uPx;varying float vA;void main(){vec3 p=position;p.x+=sin(uT*.13+p.y*1.7)*.35;p.y+=sin(uT*.09+p.z*.8)*.4;p.z+=cos(uT*.11+p.x*1.3)*.35;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;float d=-mv.z;vA=smoothstep(14.,3.,d)*smoothstep(.3,1.2,d);gl_PointSize=uPx*.0045/max(.3,d)*3.;}',
     fragmentShader:'uniform float uOp;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.92,.78)*(1.-d)*vA*uOp,1.);}'});
   const poeira=new THREE.Points(pg,pm);poeira.frustumCulled=false;poeira.userData.keep=true;poeira.position.x=OX;scene.add(poeira);
   /* ---- som: eco de nave, silêncio de pedra, o sino da torre e o canto do coro ---- */
   let laco=null,lacoG=null,cantoT=40,cantoDia=-1;
   const liga=()=>{if(laco||!audioCtx||!realAudio.ready||!realAudio.buffers.naveSilencio)return;const ac=audioCtx;laco=ac.createBufferSource();laco.buffer=V8.semEmenda(realAudio.buffers.naveSilencio);laco.loop=true;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=3200;lacoG=ac.createGain();lacoG.gain.value=0;laco.connect(f);f.connect(lacoG);lacoG.connect(ac.destination);laco.start();};
   V8.naNave=()=>V8.naIgreja(player.pos.x,player.pos.z)&&player.zone==='vila';
   let t=0,eraD=false;const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);t+=dt;if(t<.1)return;const dd=t;t=0;
     const den=dentroCam(),pt=den||perto(),n=uLuz.value,dia=dayCycle.daylight||0;halos.visible=pt;feixes.visible=den&&dia>.3;poeira.visible=den;
     if(pt){hm.uniforms.uOp.value=.35+n*.55;hm.uniforms.uPx.value=pm.uniforms.uPx.value=innerHeight;}
     if(feixes.visible){arruma();const sol=Math.max(0,sd_.y);fm.uniforms.uOp.value=ss(.3,.7,dia)*ss(.04,.25,sol)*Math.min(1.3,celestialLight.intensity/1.05);}
     pm.uniforms.uOp.value=den?.22+.35*fm.uniforms.uOp.value:0;
     /* luz indireta: de dia meia, à noite quase nada; a vela manda */uIn.value=den?1.25-.55*n:1;
     for(const l of LZ)l.intensity=l.userData.b*(.55+.45*n);
     const na=V8.naNave();if(na)liga();if(lacoG){const alvo=na?.10*settings.volume:0;lacoG.gain.value+=(alvo-lacoG.gain.value)*Math.min(1,dd*1.5);}
     /* o canto: o coro do ofício. Ao entrar pela primeira vez no dia, nas Vésperas (18h) e nas Completas (21h) */
     if(na){const h=dayCycle.hour,dn=dayCycle.day??Math.floor((performance.now()/1000)/600);cantoT-=dd;const hora=(Math.abs(h-18)<.08||Math.abs(h-21)<.08);
       if(!eraD&&cantoDia!==dn||hora&&cantoT<=0||cantoT<-150){cantoDia=dn;cantoT=60;V8.som('canto',OX,Zv(42),{v:.7,ref:14,max:60,prio:1});}}
     eraD=na;};
   /* o eco: dentro da nave, a voz volta da pedra (60-som lê esta marca) */
   V8.ecoNave=()=>V8.naNave()?1.25:0;}

  /* ================= FASE 8: DE DENTRO, A VILA NÃO SE DESENHA ================= */
  /* Com a câmera na nave e sem olhar para a porta, nada lá fora aparece: paredes, vitrais e abóbada
     fecham a vista. Esconde só durante o desenho (sombra incluída) e devolve o estado logo depois,
     sem brigar com quem mais mexe na visibilidade. Só peças paradas; gente e bicho ficam. */
  {const CX0=OX-16,CX1=OX+16,CZ0=Z0-(C1+8.5),CZ1=Z0+8.5;/* caixa da igreja, com a torre e o adro curto */
   let lista=[],nFilhos=-1;const tmp=new THREE.Vector3(),m4=new THREE.Matrix4(),meus=new Set(G),LIVRE=/^(chao|grama|sombraCasas)$/;
   const naCaixa=(x,z,r)=>{const dx=Math.max(CX0-x,0,x-CX1),dz=Math.max(CZ0-z,0,z-CZ1);return dx*dx+dz*dz<r*r;};
   const dentroV=(x,y,z)=>V8.naIgreja(x,z)&&y<FL+AB+7;
   /* uma peça grande só fica se alguma parte dela (vértice ou instância) está de fato dentro da igreja */
   const tocaDentro=q=>{const g=q.geometry,P_=g.attributes.position;if(!P_)return true;q.updateWorldMatrix(true,false);
     if(q.isInstancedMesh){if(!g.boundingSphere)g.computeBoundingSphere();const rr=g.boundingSphere.radius;for(let k=0;k<q.count;k++){q.getMatrixAt(k,m4);m4.premultiply(q.matrixWorld);const sc=m4.getMaxScaleOnAxis();if(sc<1e-4)continue;tmp.setFromMatrixPosition(m4);if(naCaixa(tmp.x,tmp.z,rr*sc)&&V8.naIgreja(tmp.x,tmp.z))return true;}return false;}
     const e=q.matrixWorld.elements;for(let k=0;k<P_.count;k++){const x=P_.getX(k),y=P_.getY(k),z=P_.getZ(k),wx=e[0]*x+e[4]*y+e[8]*z+e[12],wy=e[1]*x+e[5]*y+e[9]*z+e[13],wz=e[2]*x+e[6]*y+e[10]*z+e[14];if(wx>CX0&&wx<CX1&&wz>CZ0&&wz<CZ1&&dentroV(wx,wy,wz))return true;}return false;};
   const ceu=q=>{const m=Array.isArray(q.material)?q.material[0]:q.material;return !m||m.side===THREE.BackSide||/ceu|sky|nuvem|neblina|fog/i.test((q.userData.tag||'')+(q.name||''));};
   const fora=(o)=>{let R=0;o.updateWorldMatrix(true,true);const op=new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);const acc=[];let sk=false;o.traverse(q=>{if(q.isSkinnedMesh)sk=true;else if((q.isMesh||q.isInstancedMesh)&&q.geometry)acc.push(q);});
     if(sk)return naCaixa(op.x,op.z,2.5)?0:2.5;/* gente e bicho: testados de novo pela posição a cada desenho */if(!acc.length)return 0;
     for(const q of acc){if(meus.has(q)||q.userData.stDentro||ceu(q))return 0;const g=q.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const bs=q.isInstancedMesh?(q.boundingSphere||(q.computeBoundingSphere&&(q.computeBoundingSphere(),q.boundingSphere))||g.boundingSphere):g.boundingSphere;
       tmp.copy(bs.center).applyMatrix4(q.isInstancedMesh&&q.boundingSphere?q.matrixWorld:q.matrixWorld);const r=bs.radius*q.matrixWorld.getMaxScaleOnAxis();
       if(naCaixa(tmp.x,tmp.z,r)){if(!LIVRE.test(q.userData.tag||q.name||'')&&tocaDentro(q))return 0;R=1e5;/* fica escondida sempre que se está dentro */}else R=Math.max(R,tmp.distanceTo(op)+r);}return R;};
   const pega=(o,d)=>{if(o.isLight||o.isCamera||meus.has(o)||o.userData.stDentro||o===P.g||o.isPoints||o.isSprite||o.isLine)return;const R=fora(o);if(R){lista.push([o,R>=1e5?0:R]);return;}
     if(d<4&&!o.isMesh&&o.children.length){let sk=false;o.traverse(q=>{if(q.isSkinnedMesh)sk=true;});if(!sk)for(const c of o.children)pega(c,d+1);}};
   const monta=()=>{lista=[];nFilhos=scene.children.length;for(const o of scene.children)pega(o,0);};
   const fwd=new THREE.Vector3();let fechado=false,olhaT=0;
   V8.igrejaFecha=()=>{if(player.zone!=='vila'||!V8.naIgreja(camera.position.x,camera.position.z)||camera.position.y>FL+AB+6)return false;
     camera.getWorldDirection(fwd);const vp=Z0-camera.position.z;/* olhando para a porta, e perto o bastante para vê-la? */const pz=Z0+.5-camera.position.z,px=OX-camera.position.x,dd=Math.hypot(px,pz);
     if((px*fwd.x+pz*fwd.z)/dd>Math.cos((camera.fov*camera.aspect*.5+18)*Math.PI/180))return false;return true;};
   const _r=renderer.render.bind(renderer),est=[];
   renderer.render=function(sc,cam){if(sc!==scene||cam!==camera||!V8.igrejaFecha())return _r(sc,cam);
     if(nFilhos!==scene.children.length)monta();let n=0;for(const[o,R]of lista){if(R&&naCaixa(o.matrixWorld.elements[12],o.matrixWorld.elements[14],R))continue;est[n]=o;est[n+1]=o.visible;n+=2;o.visible=false;}est.length=n;
     try{return _r(sc,cam);}finally{for(let i=0;i<est.length;i+=2)est[i].visible=est[i+1];}};
   V8.igrejaLista=()=>{if(nFilhos!==scene.children.length)monta();return lista.length;};}
  }
}
