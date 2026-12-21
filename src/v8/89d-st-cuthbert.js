/* ---------- V8.29 — A IGREJA DE ST. CUTHBERT (fase 4: massa e silhueta) ----------
   No lugar da capela de caixa e da fachada da Catedral Sitiada, a igreja inteira:
   torre sineira sobre o portal, nave alta com naves laterais e arcobotantes, transepto,
   coro e abside, que atravessa o anel de sinos e vira parte da defesa contra a névoa.
   Esta fase decide só forma, tamanho e lugar. Pedra entalhada, vitral, portal, sino e interior
   vêm nas fases 5 a 7 (docs/CATEDRAL-E-LOW-POLY.md). */
{
  const clamp=V8.clamp||((x,a,b)=>Math.max(a,Math.min(b,x))),hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),{M4,relevo}=V8.oficina,R=V8.rnd(1187),r_=(a,b)=>a+(b-a)*R();
  /* eixo: u para leste, v para o norte a partir da fachada; o portal olha a rua norte */
  const Z0=-28.5,X=u=>u,Zv=v=>Z0-v;
  let MN=99,FL=-99;for(let u=-13;u<=13;u+=1)for(let v=0;v<=52;v+=1){const h=groundH(u,Zv(v));MN=Math.min(MN,h);FL=Math.max(FL,h);}
  FL=groundH(0,Z0+1)+.45;const B0=MN-.6-FL;/* base da fundação, abaixo do chão mais baixo */
  /* ---- tirar o que estava ali: capela de caixa, fachada, torres, barricadas, cerco, velas ---- */
  {const vivos=new Set((typeof villagers!=='undefined'?villagers:[]).map(v=>v.g)),fora=o=>{const p=o.position;return!(p.x>-17&&p.x<17&&p.z>-61&&p.z<-30.4)&&!(hyp(p.x-7,p.z+34)<3&&false);};
    for(const o of[...scene.children]){if(o.userData.keep||vivos.has(o)||o===camera||o.isDirectionalLight||o.isHemisphereLight||o.isAmbientLight)continue;if(!(o.isMesh||o.isGroup||o.isPointLight||o.isPoints))continue;if(fora(o))continue;scene.remove(o);}
    for(let i=obstacles.length-1;i>=0;i--){const b=obstacles[i];if(b.x>-17&&b.x<17&&b.z>-61&&b.z<-37)obstacles.splice(i,1);}
    const k=HOSTILE_ZONES.findIndex(z=>z.id==='catedralFora');if(k>=0)HOSTILE_ZONES.splice(k,1);
    const pl=PLACES.find(p=>p.id==='catedral');if(pl){pl.name='a Igreja de St. Cuthbert';pl.x=0;pl.z=-44;pl.r=30;}}
  /* ---- materiais: pedra da vila clareada para calcário; ardósia escura; vidro fosco ---- */
  const pedM=V8.rockM.clone();pedM.color.setRGB(1.55,1.47,1.33);pedM.userData.v8a=true;const ardM=new THREE.MeshStandardMaterial({side:THREE.DoubleSide,color:0x4b4f57,roughness:.82,metalness:.05,bumpMap:relevo,bumpScale:1.1,vertexColors:true});ardM.userData.v8a=true;
  const vidM=new THREE.MeshStandardMaterial({side:THREE.DoubleSide,color:0x1c2026,roughness:.35,metalness:.25,vertexColors:true});vidM.userData.v8a=true;
  const ceraM=new THREE.MeshStandardMaterial({color:0xcdbd98,roughness:.55,vertexColors:true});ceraM.userData.v8a=true;
  const lampVM=new THREE.MeshStandardMaterial({color:0x4a3c24,roughness:.25,metalness:.1,transparent:true,opacity:.42,emissive:0xff9a40,emissiveIntensity:.05,vertexColors:true,depthWrite:false});lampVM.userData.v8a=true;
  const chamaM=new THREE.MeshBasicMaterial({color:0xffb24a,side:THREE.DoubleSide,vertexColors:true,toneMapped:false});chamaM.userData.v8a=true;
  const bronzeM=new THREE.MeshStandardMaterial({color:0x5c4a2e,roughness:.5,metalness:.7,vertexColors:true});bronzeM.userData.v8a=true;
  const uIn={value:.5};
  const sombraDentro=m=>{const a=m.onBeforeCompile;m.onBeforeCompile=sh=>{a&&a.call(m,sh);sh.uniforms.uIn=uIn;sh.uniforms.uZ0={value:Z0};if(!/varying vec3 vW;/.test(sh.vertexShader)){sh.vertexShader='varying vec3 vW;\n'+sh.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');sh.fragmentShader='varying vec3 vW;\n'+sh.fragmentShader;}
    sh.fragmentShader='uniform float uIn;uniform float uZ0;\nfloat stDentro(vec3 p,float z0){float u=p.x,v=z0-p.z;float d=0.;if(abs(u)<3.15&&v>.85&&v<7.15)d=1.;if(abs(u)<7.65&&v>8.0&&v<30.8)d=1.;if(abs(u)<12.25&&v>30.0&&v<37.25)d=1.;if(abs(u)<4.35&&v>30.0&&v<46.)d=1.;if(v>=46.&&length(vec2(u,v-46.))<4.45)d=1.;return d;}\n'+sh.fragmentShader.replace('#include <aomap_fragment>','#include <aomap_fragment>\nif(stDentro(vW,uZ0)>.5){reflectedLight.indirectDiffuse*=uIn;reflectedLight.indirectSpecular*=uIn*.5;}');};m.customProgramCacheKey=()=>'stDentro'+(a?a.toString().length:0);return m;};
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
  vidM.customProgramCacheKey=()=>'stCuthbertVitral';
  /* a água do transepto não entra no cruzeiro: dentro do volume da abóbada da nave, a ardósia some */
  ardM.onBeforeCompile=sh=>{VS(sh);sh.uniforms.uZ0={value:Z0};sh.fragmentShader='uniform float uZ0;\n'+sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n{float u=abs(vW.x),v=uZ0-vW.z;if(u<4.7&&v>29.5&&v<38.5){float e=uFL+13.3+sqrt(max(0.,51.6-(u+2.58)*(u+2.58)));if(vW.y<e+.05)discard;}}');};ardM.customProgramCacheKey=()=>'stArdosia';
  bronzeM.onBeforeCompile=sh=>{VS(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat pt=smoothstep(.45,.75,vn(vW.xy*3.1+vW.z*2.)*.7+vn(vec2(vW.x*9.,vW.y*1.5))*.3+(1.-smoothstep(uFL+18.,uFL+19.6,vW.y))*.0);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.32,.27),pt*.42);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=1.-pt*.7;');};
  bronzeM.customProgramCacheKey=()=>'stCuthbertBronze';
  const L=new Map(),em=m=>{let l=L.get(m);if(!l)L.set(m,l=[]);return l;},I4=new THREE.Matrix4();
  /* UV no tamanho do mundo: a pedra não estica em parede grande nem encolhe em pináculo */
  const mundoUV=(g,s)=>{g=g.index?g.toNonIndexed():g;g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,u=new Float32Array(p.count*2);
    for(let i=0;i<p.count;i++){const X_=Math.abs(n.getX(i)),Y_=Math.abs(n.getY(i)),Z_=Math.abs(n.getZ(i)),x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=Y_>X_&&Y_>Z_?[x,z]:X_>Z_?[z,y]:[x,y];u[i*2]=q[0]*s;u[i*2+1]=q[1]*s;}g.setAttribute('uv',new THREE.BufferAttribute(u,2));return g;};
  const poe=(m,g,M,t=1,s=.22)=>{g=g.clone().applyMatrix4(M);em(m).push([mundoUV(g,m===pedM?s:.5),I4,t]);};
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

  /* ================= FUNDAÇÃO: a pedra antiga onde a igreja foi plantada ================= */
  caixa(-4.6,4.6,B0,.25,-.6,8.6,pedM,.7);caixa(-9.1,9.1,B0,.25,8,30.6,pedM,.7);caixa(-13.6,13.6,B0,.25,29.6,38.6,pedM,.7);caixa(-5.6,5.6,B0,.25,37.6,46,pedM,.7);
  /* blocos megalíticos ao pé das paredes: a igreja foi plantada sobre a pedra antiga */
  {const OUT=[[-4.6,-.6],[4.6,-.6],[4.6,8],[9.1,8],[9.1,29.6],[13.6,29.6],[13.6,38.6],[5.6,38.6],[5.6,46],[-5.6,46],[-5.6,38.6],[-13.6,38.6],[-13.6,29.6],[-9.1,29.6],[-9.1,8],[-4.6,8]];
    for(let i=0;i<OUT.length;i++){const[a0,b0]=OUT[i],[a1,b1]=OUT[(i+1)%OUT.length],l=hyp(a1-a0,b1-b0),n=Math.max(1,Math.round(l/2.3)),ry=Math.atan2(a1-a0,b1-b0)+Math.PI/2;
      const nx=(b1-b0)/l,nz=-(a1-a0)/l;/* para fora do contorno */
      for(let k=0;k<n;k++){const t=(k+.5)/n,u=a0+(a1-a0)*t+nx*.3,v=b0+(b1-b0)*t+nz*.3,x=X(u),z=Zv(v),g=groundH(x,z),w=l/n*r_(.92,1.04),hh=r_(.8,1.25);
        if(g>FL+.15)continue;V8.oficina.pedra(em(V8.rockM),x,(g+FL)/2-.1,z,w,Math.max(hh,FL-g+.55),r_(.9,1.2),r_(.62,.8),ry);}}}
  /* cunhais: pedra lavrada mais clara, alternando comprido e curto nos cantos */
  const cunhal=(u,v,su,sv,h)=>{for(let y=0,k=0;y<h-.3;y+=.92,k++){const lu=k%2?.95:.5,lv=k%2?.5:.95;caixa(u-(su>0?lu:0)-.04*-su,u+(su<0?lu:0)+.04*su,y,y+.44,v-(sv>0?lv:0)-.04*-sv,v+(sv<0?lv:0)+.04*sv,pedM,1.13);}};
  for(const s_ of[-1,1]){cunhal(s_*4,0,s_,-1,17);cunhal(s_*4,8,s_,1,11);cunhal(s_*13.6,29.6,s_,-1,15);cunhal(s_*13.6,38.6,s_,1,15);cunhal(s_*9.1,8,s_,-1,7);}
  /* degraus do adro até o portal */
  for(let i=0;i<4;i++){const u0=-3.4-i*.4,u1=3.4+i*.4,y0=-.45-i*.18-.2,y1=.2-i*.18,v0=-1.0-i*.8,v1=-.2-i*.8+.8,m=1.1;
    caixa(u0,-m,y0,y1,v0,v1,pedM,.8);caixa(m,u1,y0,y1,v0,v1,pedM,.8);caixa(-m,m,y0,y1-.045,v0+.06,v1,pedM,.72);
    for(let k=0;k<3;k++){const uu=r_(u0+.4,u1-.4);if(Math.abs(uu)<m+.1)continue;caixa(uu-.22,uu+.22,y1-.05,y1+.004,v0-.01,v0+.12,pedM,.6);}}

  /* ================= TORRE SINEIRA SOBRE O PORTAL ================= */
  parede('v',0,.9,-4,4,0,6.4,[{a:0,y:.2,w:2.2,h:4.4}]);parede('v',7.1,8,-4,4,0,6.4,[{a:0,y:.25,w:3.4,h:5.9}]);
  parede('u',-4,-3.1,.9,7.1,0,6.4);parede('u',3.1,4,.9,7.1,0,6.4);caixa(-4,4,6.4,11,0,8);caixa(-3.7,3.7,11,17,.3,7.7);
  /* forro de tabuado sob a sala dos sinos, com três vigas */caixa(-3.1,3.1,6.05,6.4,.9,7.1,madI,.75);for(const v of[2.4,4,5.6])caixa(-3.1,3.1,5.75,6.05,v-.18,v+.18,madI,.6);
  /* sineira aberta: quatro pilares e o vão por onde se vê o sino partido */
  for(const[a,b]of[[-3.5,.5],[3.5,.5],[-3.5,7.5],[3.5,7.5]])caixa(a-.85,a+.85,17,22.5,b-.85,b+.85,pedM,.95);
  caixa(-3.7,3.7,17,17.5,.3,7.7,pedM,.9);caixa(-3.9,3.9,22.5,23.4,.1,7.9,pedM,.95);
  /* agulha de quatro águas: cada aresta nasce de um canto da cornija, com um leve beiral no pé */
  {const h=12.5,r=3.98*Math.SQRT2,pf=[V(0,h,0),V(r*.06,h*.94,0),V(r*.84,h*.07,0),V(r*.97,.12,0),V(r,0,0)];
    let g=new THREE.LatheGeometry(pf,4,Math.PI/4);g=g.toNonIndexed();g.computeVertexNormals();poe(ardM,g,M4(0,FL+23.4,Zv(4)),1);
    /* cruz contida no topo */poe(brM,new THREE.BoxGeometry(.12,1.4,.12),M4(0,FL+23.4+h+.6,Zv(4)),1);poe(brM,new THREE.BoxGeometry(.75,.12,.12),M4(0,FL+23.4+h+.85,Zv(4)),1);}
  /* o sino partido, visto pelo vão */
  /* o sino partido: bronze velho com pátina, cepo de carvalho com cintas de ferro, a lasca caída no piso da sineira */
  {const perfil=[V(0,1.56,0),V(.18,1.56,0),V(.30,1.50,0),V(.42,1.40,0),V(.50,1.22,0),V(.55,.98,0),V(.58,.72,0),V(.64,.46,0),V(.76,.24,0),V(.90,.10,0),V(1.0,.03,0),V(1.0,0,0),V(.93,0,0),V(.88,.08,0),V(.70,.22,0),V(.58,.46,0),V(.50,.80,0),V(.46,1.2,0),V(.34,1.40,0),V(0,1.44,0)];
    const by=FL+18.15,bz=Zv(4),fenda=.62,g=new THREE.LatheGeometry(perfil,28,.2,Math.PI*2-fenda);poe(bronzeM,g,M4(0,by,bz,0,.4,0),1);
    /* rachadura que sobe da boca até o ombro, do lado da lasca */for(let i=0;i<6;i++){const y=.05+i*.2,a=.4+.2+i*.012*(i%2?1:-1),rr=(i<2?.95:.6)+.02;poe(V8.oficina.ferF,new THREE.BoxGeometry(.03,.22,.03),M4(Math.sin(a)*rr,by+y+.1,bz+Math.cos(a)*rr,0,a,(i%2?.25:-.25)),.4);}
    /* coroa e asas */for(let i=0;i<3;i++)poe(bronzeM,new THREE.TorusGeometry(.13,.045,6,12),M4((i-1)*.16,by+1.66,bz,0,0,0),1);
    /* cepo, cintas e mancais nas paredes da sineira; badalo pendurado */
    poe(V8.oficina.madF,new THREE.BoxGeometry(5.4,.42,.46),M4(0,by+1.98,bz),.7);for(const x of[-.3,.3])poe(V8.oficina.ferF,new THREE.BoxGeometry(.07,.5,.52),M4(x,by+1.85,bz),.8);
    for(const x of[-2.85,2.85])caixa(x-.3,x+.3,17.5,18.15+1.77,3.7,4.3,pedM,.85);
    poe(V8.oficina.ferF,new THREE.CylinderGeometry(.035,.035,1.1,6),M4(0,by+.95,bz),.8);poe(V8.oficina.ferF,new THREE.SphereGeometry(.11,8,6),M4(0,by+.36,bz),.8);
    /* a lasca caída, de borco no piso */{const g2=new THREE.LatheGeometry(perfil.slice(6,15),6,0,fenda*.85);poe(bronzeM,g2,M4(1.5,FL+17.62,bz+.9,1.35,.8,.3),1);}
    /* a corda desce até o fundo da torre */poe(V8.oficina.madF,new THREE.CylinderGeometry(.025,.025,5.2,5),M4(.9,FL+15,bz+.2),.6);}
  /* contrafortes de canto da torre */
  for(const[a,b]of[[-1,0],[1,0]]){contraforte(a*4,.6,a,0,13);contraforte(a*2.9,0,0,-1,13,1.0);}
  /* portal fundo: três arquivoltas e a porta escura */
  for(let k=0;k<3;k++){const w=3.6-k*.55,h=6.2-k*.55,g=new THREE.ExtrudeGeometry(moldura(w+.6,h+.4,w,h,0),{depth:.36,bevelEnabled:false,curveSegments:10});poe(pedM,g,M4(0,FL+.2,Zv(-1.08+k*.36)),.92-k*.05);}
  /* as duas folhas abertas para dentro, encostadas na parede da torre; ferragem forjada nas tábuas */
  for(const sx of[-1,1]){const u=sx*1.04,v=.95+.55;poe(V8.oficina.madF,new THREE.BoxGeometry(.09,3.9,1.08),M4(u+sx*.05,FL+.25+1.95,Zv(v),0,0,0),.55);
    for(const y of[.7,1.9,3.1])poe(V8.oficina.ferF,new THREE.BoxGeometry(.03,.09,.86),M4(u-sx*.01,FL+.25+y,Zv(v),0,0,0),.38);}
  /* arquivoltas entalhadas: folhagem na de fora, figuras gastas na do meio, dentes na de dentro; colunelos com capitel */
  for(let k=0;k<3;k++){const w=3.6-k*.55,h=6.2-k*.55,zf=Zv(-1.08+k*.36)+.36+.04,pts=ogiva(w+.3,h+.2).getPoints(24).filter(p=>p.y>h*.55-.2);
    for(let i=0;i<pts.length;i+=k===1?2:1){const p=pts[i];if(i&&p.distanceTo(pts[i-(k===1?2:1)])<.05)continue;const x=p.x,y=FL+.2+p.y,an=Math.atan2(p.y-(h*.55),p.x);
      if(k===0)poe(pedM,CRO,M4(x,y,zf,R()*.5,R()*.5,an,.13,.2,.09),1.12);
      else if(k===1){poe(pedM,new THREE.CylinderGeometry(.07,.1,.36,6),M4(x,y,zf,0,0,an-Math.PI/2),1.1);poe(pedM,new THREE.SphereGeometry(.075,6,5),M4(x+Math.cos(an)*.22,y+Math.sin(an)*.22,zf,0,0,0),1.1);}
      else poe(pedM,new THREE.ConeGeometry(.07,.13,4),M4(x,y,zf-.02,Math.PI/2,0,0),.85);}
    const sh=h*.55-.2;for(const sx of[-1,1]){const x=sx*(w/2+.15);poe(pedM,new THREE.CylinderGeometry(.09,.1,sh,8),M4(x,FL+.2+sh/2,zf-.12),.98);
      poe(pedM,new THREE.BoxGeometry(.3,.12,.3),M4(x,FL+.2+.06,zf-.12),.85);poe(pedM,CRO,M4(x,FL+.2+sh-.05,zf-.1,0,R(),0,.2,.16,.2),.92);poe(pedM,new THREE.BoxGeometry(.32,.08,.32),M4(x,FL+.2+sh+.08,zf-.12),.9);}}
  /* tímpano sobre a porta: pedra lisa e gasta, com a cruz contida em relevo */
  {const s=moldura(2.5,5.0,2.2,4.4,0);const g=new THREE.ShapeGeometry(s,8);poe(pedM,g,M4(0,FL+.2,Zv(-.02)),.82);poe(pedM,new THREE.BoxGeometry(.09,.5,.05),M4(0,FL+.2+4.55,Zv(-.05)),1);poe(pedM,new THREE.BoxGeometry(.3,.08,.05),M4(0,FL+.2+4.65,Zv(-.05)),1);}
  /* lâmpada forjada à direita do portal: braço em voluta, gaiola, chama de pupila de lagarto */
  {const x=2.9,y=FL+3.35,z=Zv(-1.4)+.02,F=V8.oficina.ferF;poe(F,new THREE.BoxGeometry(.16,.5,.04),M4(x,y+.15,z),.38);poe(F,new THREE.BoxGeometry(.05,.05,.78),M4(x,y+.36,z+.39),.38);
    poe(F,new THREE.TorusGeometry(.12,.022,5,12,Math.PI*1.5),M4(x,y+.24,z+.28,0,Math.PI/2,0),.38);poe(F,new THREE.TorusGeometry(.07,.02,5,10,Math.PI*1.5),M4(x,y+.3,z+.56,0,Math.PI/2,Math.PI),.38);
    const lz=z+.74,ly=y-.02;poe(F,new THREE.CylinderGeometry(.006,.006,.12,4),M4(x,ly+.28,lz),.38);poe(F,new THREE.ConeGeometry(.17,.16,4),M4(x,ly+.17,lz,0,Math.PI/4,0),.38);poe(F,new THREE.BoxGeometry(.25,.03,.25),M4(x,ly-.24,lz),.38);
    for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])poe(F,new THREE.BoxGeometry(.022,.34,.022),M4(x+a*.11,ly-.07,lz+b*.11),.38);
    for(const[a,b,ry]of[[0,1,0],[1,0,Math.PI/2],[0,-1,Math.PI],[-1,0,-Math.PI/2]])poe(lampVM,new THREE.PlaneGeometry(.2,.3),M4(x+a*.105,ly-.07,lz+b*.105,0,ry,0),1);
    /* a chama: lente âmbar, e no meio a fenda escura em pé, como o olho do dragão da montanha */
    const olho=new THREE.Shape();olho.moveTo(0,-.075);olho.quadraticCurveTo(.045,0,0,.085);olho.quadraticCurveTo(-.045,0,0,-.075);const pu=new THREE.Shape();pu.moveTo(0,-.05);pu.quadraticCurveTo(.009,0,0,.06);pu.quadraticCurveTo(-.009,0,0,-.05);
    for(const ry of[0,Math.PI/2]){poe(chamaM,new THREE.ShapeGeometry(olho,6),M4(x,ly-.08,lz,0,ry,0),1);for(const d of[-1,1])poe(V8.oficina.ferF,new THREE.ShapeGeometry(pu,4),M4(x+(ry?d*.004:0),ly-.08,lz+(ry?0:d*.004),0,ry+(d<0?Math.PI:0),0),.15);}
    poe(F,new THREE.CylinderGeometry(.03,.035,.05,6),M4(x,ly-.2,lz),.38);V8.stLampada=[x,ly,lz];}
  /* ex-votos à esquerda: tábua pregada, cera em forma de mão, perna, coração e criança; tabuinhas pintadas; tocos de vela */
  {const x=-2.9,z=Zv(-1.4)+.02,y=FL+1.35;poe(V8.oficina.madF,new THREE.BoxGeometry(.9,.06,.24),M4(x,y,z+.12),.7);poe(V8.oficina.ferF,new THREE.BoxGeometry(.04,.2,.12),M4(x-.36,y-.12,z+.06),.38);poe(V8.oficina.ferF,new THREE.BoxGeometry(.04,.2,.12),M4(x+.36,y-.12,z+.06),.38);
    const cera=[[-.36,[V(0,0,0),V(.05,.02,0),V(.06,.12,0),V(.035,.2,0),V(0,.22,0)]],[-.14,[V(0,0,0),V(.04,0,0),V(.035,.15,0),V(.05,.3,0),V(0,.32,0)]],[.1,[V(0,0,0),V(.07,.06,0),V(.075,.12,0),V(.04,.16,0),V(0,.13,0)]],[.32,[V(0,0,0),V(.04,0,0),V(.045,.1,0),V(.05,.16,0),V(.045,.2,0),V(0,.24,0)]]];
    for(const[dx,pf]of cera)poe(ceraM,new THREE.LatheGeometry(pf,7),M4(x+dx,y+.03,z+.13,0,0,R()*.08),1);
    for(let i=0;i<5;i++)poe(ceraM,new THREE.CylinderGeometry(.018,.02,r_(.03,.1),6),M4(x-.4+i*.05+r_(0,.45),y+.06,z+.2),.8);
    const cores=[.62,.5,.7,.55,.45,.66];for(let i=0;i<9;i++){const px=x+r_(-.38,.38),py=y+r_(.4,1.6);poe(V8.oficina.madF,new THREE.BoxGeometry(r_(.13,.2),r_(.16,.24),.02),M4(px,py,z+.012,0,0,r_(-.12,.12)),cores[i%6]*r_(.8,1.1));}
    addInteract('vila',x+.4,Zv(-2.4),2.3,'Examinar os ex-votos',()=>showDialogue('Ex-votos no portal','Mãos, uma perna e um coração de cera, e uma criança do tamanho de um palmo. Cada tabuinha tem um nome riscado a prego e uma data. As mais velhas a névoa já apagou. Na mais nova: "Beatriz, nove anos. Volta."'));}
  janela('s',0,-.03,11.8,1.5,4.2);rosa('s',0,-.04,8.6,1.25);

  /* ================= NAVE, NAVES LATERAIS E ARCOBOTANTES ================= */
  const NV0=8,NV1=30,NW=5,AW=8.4,HN=15.5,HA=7.2,T0=30,T1=38,TW=13;
  const PIL=[NV0,13,17.4,21.8,26.2,NV1],JAN=[10.8,15.2,19.6,24,28.4],AB=13.3;/* pilares, janelas e arranque da abóbada */
  for(const s of[-1,1]){const fur=[];for(let i=0;i<PIL.length-1;i++){const a=(i?PIL[i]+.55:PIL[i]+.4),b=(i<PIL.length-2?PIL[i+1]-.55:PIL[i+1]-.1);fur.push({a:(a+b)/2,y:0,w:b-a,h:6.8});}
    for(const v of JAN)fur.push({a:v,y:HA+2.7,w:1.4,h:3.4});parede('u',s>0?4.3:-NW,s>0?NW:-4.3,NV0,NV1,0,HN,fur);}
  caixa(-NW,-3.6,6.4,HN,NV0-.35,NV0+.4);caixa(3.6,NW,6.4,HN,NV0-.35,NV0+.4);
  telhado(-NW,NW,NV0,T1,HN,7.4);empena(-NW-.4,NW+.4,HN,HN+7.4,NV0+.3,.7);
  for(const s of[-1,1]){parede('u',s>0?AW-.8:-AW,s>0?AW:-AW+.8,NV0+.4,NV1,0,HA,JAN.map(v=>({a:v,y:1.6,w:1.3,h:3.6})));
    /* forro de tábua das naves laterais */caixa(s>0?NW:-AW+.8,s>0?AW-.8:-NW,HA-.2,HA,NV0+.4,NV1,madI,.7);for(const v of PIL.slice(1,-1))caixa(s>0?NW:-AW+.8,s>0?AW-.8:-NW,HA-.45,HA-.2,v-.15,v+.15,madI,.55);
    {const w=AW-NW+.5,a=Math.atan2(2.6,w),g=new THREE.BoxGeometry(w/Math.cos(a),.28,NV1-NV0+.2);poe(ardM,g,M4(s*(NW+AW)/2+s*.1,FL+HA+1.4,Zv((NV0+NV1)/2+.2),0,0,s*-a*-1*-1),1);}
    /* frente das naves laterais, ao lado da torre */caixa(s>0?4:-AW,s>0?AW:-4,0,HA,7.4,8.4,pedM,.97);
    for(let v=NV0+2.6;v<NV1-1;v+=4.4){janela(s,s*AW,v+.2,1.6,1.3,3.6);janela(s,s*NW,v+.2,HA+2.7,1.4,3.4);
      contraforte(s*AW,v-1.3+.2,s,0,HA+3.4,1.0);pinaculo(s*(AW+.75),v-1.3+.2,HA+3.6,3.2,.34);
      /* arcobotante: do pilar à parede alta, um arco de pedras */
      const A=V(s*(AW+.5),HA+3.0,0),Bp=V(s*NW,HN-2.2,0),C=V(s*(AW-.2),HN-1.0,0);for(let i=0;i<7;i++){const t0=i/7,t1=(i+1)/7,P=t=>V((1-t)*(1-t)*A.x+2*(1-t)*t*C.x+t*t*Bp.x,(1-t)*(1-t)*A.y+2*(1-t)*t*C.y+t*t*Bp.y,0),p0=P(t0),p1=P(t1),l=p0.distanceTo(p1),an=Math.atan2(p1.y-p0.y,p1.x-p0.x);poe(pedM,new THREE.BoxGeometry(l+.05,.42,.55),M4((p0.x+p1.x)/2,FL+(p0.y+p1.y)/2,Zv(v-1.3+.2),0,0,an),.9);}}}

  /* ================= TRANSEPTO, CRUZEIRO, CORO E ABSIDE ================= */
  const TM=(T0+T1)/2;for(const s of[-1,1]){parede('u',s>0?TW-.8:-TW,s>0?TW:-TW+.8,T0,T1,0,HN,[{t:'c',a:TM,y:HN-3.6,r:2.2},{a:TM-2.3,y:2.2,w:1.3,h:5.2},{a:TM+2.3,y:2.2,w:1.3,h:5.2}]);
    parede('v',T0,T0+.8,s>0?AW:-TW+.8,s>0?TW-.8:-AW,0,HN);parede('v',T0,T0+.8,s>0?NW:-AW,s>0?AW:-NW,HA,HN);parede('v',T1-.8,T1,s>0?NW:-TW+.8,s>0?TW-.8:-NW,0,HN);}
  telhado(-TW,TW,T0,T1,HN,7.4,true);
  for(const s of[-1,1]){const g=new THREE.Shape();g.moveTo(-(T1-T0)/2-.4,0);g.lineTo((T1-T0)/2+.4,0);g.lineTo(0,7.4);g.closePath();const ge=new THREE.ExtrudeGeometry(g,{depth:.7,bevelEnabled:false});ge.translate(0,0,-.35);poe(pedM,ge,M4(s*(TW+.05),FL+HN,Zv((T0+T1)/2),0,Math.PI/2,0),1);
    rosa(s,s*TW,(T0+T1)/2,HN-3.6,2.2);janela(s,s*TW,(T0+T1)/2-2.3,2.2,1.3,5.2);janela(s,s*TW,(T0+T1)/2+2.3,2.2,1.3,5.2);
    for(const v of[T0,T1])contraforte(s*TW,v,s,0,HN-2,1.2),pinaculo(s*(TW+.8),v,HN-1.8,3.6,.4);}
  /* lanterna leve sobre o cruzeiro */
  {caixa(-1.6,1.6,HN+6.6,HN+9.4,T0+2.4,T0+5.6,pedM,.9);const g=new THREE.LatheGeometry([V(0,5.2,0),V(.4,3.8,0),V(1.8,.2,0),V(2.2,0,0)],8);poe(ardM,g,M4(0,FL+HN+9.4,Zv(T0+4),0,Math.PI/8,0),1);}
  const C1=46,CH=14.5;for(const s of[-1,1])parede('u',s>0?4.3:-NW,s>0?NW:-4.3,T1,C1,0,CH,[{a:40,y:2.8,w:1.3,h:6.4},{a:43.6,y:2.8,w:1.3,h:6.4},...(s>0?[{a:41.8,y:.25,w:1.1,h:2.5}]:[])]);
  telhado(-NW,NW,T1,C1,CH,7.0);
  for(const s of[-1,1])for(let v=T1+2;v<C1;v+=3.6){janela(s,s*NW,v,2.8,1.3,6.4);contraforte(s*NW,v+1.8,s,0,CH-1.5,1.0);}
  /* abside: meia volta em sete faces, teto cônico de ardósia */
  {const r=NW,n=7,Hp=CH-.5;for(let i=0;i<n;i++){const a0=Math.PI*i/n,a1=Math.PI*(i+1)/n,am=(a0+a1)/2,l=2*r*Math.sin(Math.PI/n/2)+.05,cu=Math.cos(am)*r*Math.cos(Math.PI/n/2),cv=C1+Math.sin(am)*r*Math.cos(Math.PI/n/2);
      {const sh=new THREE.Shape();sh.moveTo(-l/2,0);sh.lineTo(l/2,0);sh.lineTo(l/2,Hp);sh.lineTo(-l/2,Hp);sh.closePath();sh.holes.push(ogivaP(1.1,5.6,0,3.2));const g=new THREE.ExtrudeGeometry(sh,{depth:.9,bevelEnabled:false,curveSegments:8});g.translate(0,0,-.45);
        poe(pedM,g,M4(cu,FL,Zv(cv),0,-(am-Math.PI/2),0),1);PAR.push({ab:1,cu,cv,an:-(am-Math.PI/2),l});}
      if(i>0){const ab=a0,bu=Math.cos(ab)*(r+.2),bv=C1+Math.sin(ab)*(r+.2);contraforte(bu,bv,0,0,Hp-1.5,1.0);caixa(bu-.55,bu+.55,0,Hp-2.5,bv-.55,bv+.55,pedM,.92);}
      const wj=1.1,ju=Math.cos(am)*(r*Math.cos(Math.PI/n/2)+.47),jv=C1+Math.sin(am)*(r*Math.cos(Math.PI/n/2)+.47);const M=M4(ju,FL+3.2,Zv(jv),0,Math.PI/2-am+Math.PI/2*0+(-Math.PI/2),0);poe(vidM,new THREE.ShapeGeometry(ogiva(wj,5.6),6),M4(ju,FL+3.2,Zv(jv),0,-(am-Math.PI/2)+Math.PI,0),1);}
    const g=new THREE.ConeGeometry(r+.5,6.4,14,1,true,0,Math.PI);poe(ardM,g,M4(0,FL+Hp+3.2,Zv(C1),0,Math.PI/2,0),1);}

  /* ================= POR DENTRO ================= */
  const PISO=.25;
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
  const ESC={u0:9.5,u1:11.5,v0:32.5,v1:36};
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
  const G=[];for(const[m,l]of L){const o=V8.junta(l,m,'stCuthbert',true);o.traverse(q=>{if(q.isMesh){q.castShadow=true;q.receiveShadow=true;}});scene.add(o);G.push(o);}
  const halo=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,190,110,1)');gr.addColorStop(.25,'rgba(255,150,60,.45)');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:0}));const[lx,ly,lz]=V8.stLampada;sp.position.set(lx,ly-.07,lz);sp.scale.set(1.3,1.3,1);sp.userData.keep=true;scene.add(sp);return sp;})();
  V8.stCuthbert={G,FL,Z0,uLuz};
  {const ch=G.find(o=>o.material===chamaM),lv=G.find(o=>o.material===lampVM);if(ch){ch.castShadow=false;ch.onBeforeRender=()=>{const t=performance.now()*.001,f=.82+.1*Math.sin(t*7.3)+.08*Math.sin(t*12.1+1.3);chamaM.color.setRGB(1.0*f,.70*f,.29*f);};}
    if(lv){lv.castShadow=false;lv.onBeforeRender=()=>{lampVM.emissiveIntensity=.08+uLuz.value*.9;halo.material.opacity=uLuz.value*.55;halo.visible=uLuz.value>.02;};}}
  {const vg=G.find(o=>o.material===vidM);if(vg)vg.onBeforeRender=()=>{const h=dayCycle.hour,n=Math.max(V8.ss(18.2,19.8,h),1-V8.ss(5.0,6.6,h));uLuz.value=n;};}
  /* ---- contorno da igreja: segura o passo e decide o recuo livre em volta ---- */
  const CONT=[[-4.6,-.6],[4.6,-.6],[4.6,8],[9.1,8],[9.1,29.6],[13.6,29.6],[13.6,38.6],[5.6,38.6],[5.6,46],[4,50],[0,51.6],[-4,50],[-5.6,46],[-5.6,38.6],[-13.6,38.6],[-13.6,29.6],[-9.1,29.6],[-9.1,8],[-4.6,8]].map(([u,v])=>[X(u),Zv(v)]);
  for(let i=0;i<CONT.length;i++){const a=CONT[i],b=CONT[(i+1)%CONT.length];if(i===0){V8.muro(a[0],a[1],-1.35,a[1],.3);V8.muro(1.35,b[1],b[0],b[1],.3);continue;}V8.muro(a[0],a[1],b[0],b[1],.3);}
  const dentroC=(x,z)=>{let o=false;for(let i=0,j=CONT.length-1;i<CONT.length;j=i++){const a=CONT[i],b=CONT[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])o=!o;}return o;};
  const distC=(x,z)=>{let m=1e9;for(let i=0;i<CONT.length;i++){const[a,b]=CONT[i],[c,d]=CONT[(i+1)%CONT.length],dx=c-a,dz=d-b,t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));m=Math.min(m,hyp(x-a-dx*t,z-b-dz*t));}return dentroC(x,z)?-m:m;};
  V8.stCuthbert.dist=distC;
  /* ================= ENTRAR SEM TELA PRETA ================= */
  const dentroI=(u,v)=>Math.abs(u)<3.15&&v>.85&&v<7.15||Math.abs(u)<1.75&&v>=7.1&&v<=8.45||Math.abs(u)<1.12&&v>-.45&&v<=.9||Math.abs(u)<4.3&&v>8&&v<30.8||Math.abs(u)<7.6&&v>8.4&&v<30.8||Math.abs(u)<12.2&&v>=30.8&&v<37.2||Math.abs(u)<4.3&&v>=30&&v<46||v>=46&&hyp(u,v-46)<4.4;
  const naEsc=(u,v)=>u>ESC.u0&&u<ESC.u1&&v>ESC.v0&&v<ESC.v1;
  V8.naIgreja=(x,z)=>dentroI(x,Z0-z);
  /* o chão do vale sobe sob o coro: a malha do terreno desce para baixo do lajeado, só dentro das paredes */
  {const alvo=FL+PISO-.2,w=new THREE.Vector3();scene.traverse(o=>{if(!o.isMesh||o.userData.tag!=='chao')return;o.updateMatrixWorld();const P=o.geometry.attributes.position;let mx=false;
    for(let i=0;i<P.count;i++){w.set(P.getX(i),P.getY(i),P.getZ(i)).applyMatrix4(o.matrixWorld);if(w.y<=alvo||Math.abs(w.x)>14||w.z>Z0+2||w.z<Z0-52)continue;const u=w.x,v=Z0-w.z;let d=false;for(const[a,b]of[[0,0],[.7,0],[-.7,0],[0,.7],[0,-.7]])if(dentroI(u+a,v+b))d=true;
      if(d){P.setY(i,P.getY(i)-(w.y-alvo));mx=true;}}if(mx){P.needsUpdate=true;o.geometry.computeBoundingSphere();o.geometry.computeBoundingBox();}});}
  /* capim não nasce no lajeado: zera a densidade (canal azul) sob a igreja */
  {const gU=V8.grassU,c=gU&&gU.padrao[1].image;if(c&&c.getContext){const W=gU.gJ.value.z,H=W/2,N=c.width,px=x=>Math.floor((x+H)/W*N),x0=px(-15),x1=px(15),z0=px(Z0-52),z1=px(Z0+1.5),cx=c.getContext('2d'),im=cx.getImageData(x0,z0,x1-x0+1,z1-z0+1),d=im.data;
    for(let j=0;j<=z1-z0;j++)for(let i=0;i<=x1-x0;i++){const wx=(x0+i+.5)/N*W-H,wz=(z0+j+.5)/N*W-H,u=wx,v=Z0-wz;let dd=false;for(const[a,b]of[[0,0],[.8,0],[-.8,0],[0,.8],[0,-.8]])if(dentroI(u+a,v+b))dd=true;if(dd)d[(j*(x1-x0+1)+i)*4+2]=0;}
    cx.putImageData(im,x0,z0);gU.padrao[1].needsUpdate=true;}}
  const _ph=pisoH;pisoH=function(x,z){const u=x,v=Z0-z;if(Math.abs(u)>14||v<-1||v>51)return _ph(x,z);if(naEsc(u,v))return FL+PISO-Math.min(8,Math.floor((v-ESC.v0)/.38)+1)*.3;
    if(!dentroI(u,v))return _ph(x,z);if(Math.abs(u)<4.3&&(v>=T1||v>=46))return FL+PISO+.36;if(Math.abs(u)<4.3&&v>=T1-.4)return FL+PISO+.18;return FL+PISO;};
  const _ta=terrainAt;terrainAt=function(zone,x,z){if(zone==='vila'&&dentroI(x,Z0-z))return{name:'lajes de St. Cuthbert',speed:1,stam:1,noise:1.35,shelter:true,casa:true};return _ta(zone,x,z);};
  const _colI=collide;collide=function(pos,r,zone='vila'){_colI(pos,r,zone);if(zone!=='vila')return;let u=pos.x,v=Z0-pos.z;if(u<-15||u>15||v<-2||v>52)return;const q=Math.min(r,.32);let mex=false;
    const bate=(a,b,c,d)=>{const cu=clamp(u,a,b),cv=clamp(v,c,d),du=u-cu,dv=v-cv,dd=hyp(du,dv);if(dd>=q)return;mex=true;if(dd>.0005){u=cu+du/dd*q;v=cv+dv/dd*q;}else{const e=[u-a,b-u,v-c,d-v],m=Math.min(...e);if(m===e[0])u=a-q;else if(m===e[1])u=b+q;else if(m===e[2])v=c-q;else v=d+q;}};
    for(let k=0;k<2;k++)for(const w of PAR){if(!w.ab){bate(w[0],w[1],w[2],w[3]);continue;}
      const co=Math.cos(w.an),si=Math.sin(w.an),dx=u-w.cu,dz=-(v-w.cv);let lx=dx*co-dz*si,lz=dx*si+dz*co;const ou=u,ov=v;u=lx;v=lz;bate(-w.l/2,w.l/2,-.45,.45);if(u!==lx||v!==lz){const X_=u*co+v*si,Z_=-u*si+v*co;u=w.cu+X_;v=w.cv-Z_;}else{u=ou;v=ov;}}
    /* o fundo da escada da cripta é grade */if(naEsc(u,v)&&v>ESC.v1-.45){v=ESC.v1-.45;mex=true;}
    if(mex){pos.x=u;pos.z=Z0-v;}};
  const _cbI=V8.casasBatem;V8.casasBatem=(x,y,z)=>{if(_cbI&&_cbI(x,y,z))return true;const u=x,v=Z0-z;if(Math.abs(u)>16||v<-3||v>53)return false;
    if(dentroI(player.pos.x,Z0-player.pos.z))return!dentroI(u,v)||y>FL+12.6;return distC(x,z)<-.2&&y<FL+HN+6;};
  /* o que era da Catedral Sitiada e da capela velha, e a descida à cripta que vem para a escada */
  for(let i=interactables.length-1;i>=0;i--){const it=interactables[i];if(it.zone!=='vila'||distC(it.x,it.z)>2.5)continue;if(/cripta/i.test(it.label)){it.x=X((ESC.u0+ESC.u1)/2);it.z=Zv(ESC.v0+.6);it.r=1.8;it.label='Descer à cripta';continue;}
    if(/catedral|vitral|barricad|capela/i.test(it.label))interactables.splice(i,1);}
  /* velas votivas: três bandejas de areia ao pé dos degraus do presbitério, onde a Benzedeira manda acender */
  {const VT=[[-2.6,37.1],[2.6,37.1],[-3.4,33.4]];let k=0;for(const it of interactables)if(it.zone==='vila'&&it.label==='Acender a vela'&&k<3){const[u,v]=VT[k++];it.x=X(u);it.z=Zv(v);it.r=1.8;}
    for(const[u,v]of VT){caixa(u-.45,u+.45,PISO,PISO+.06,v-.3,v+.3,pedM,.8);for(let i=0;i<4;i++)poe(ceraM,new THREE.CylinderGeometry(.03,.035,r_(.06,.16),6),M4(u+r_(-.35,.35),FL+PISO+.1,Zv(v+r_(-.2,.2))),.7);}}
  /* caixa das esmolas no pé da torre, ao lado da porta: carvalho com cintas de ferro e fenda */
  {const u=2.4,v=1.6;poe(madI,new THREE.BoxGeometry(.5,.8,.4),M4(u,FL+PISO+.4,Zv(v)),.6);for(const y of[.15,.65])poe(V8.oficina.ferF,new THREE.BoxGeometry(.52,.05,.42),M4(u,FL+PISO+y,Zv(v)),.35);PAR.push([u-.3,u+.3,v-.25,v+.25]);
    for(const it of interactables)if(it.zone==='vila'&&/^Doar 30/.test(it.label)&&hyp(it.x-3.2,it.z+31)<.5){it.x=X(u);it.z=Zv(v)-.5;it.r=1.6;it.label='Doar 30 cobres na caixa das esmolas';}}
  /* archote no suporte da parede da torre: o que se pega ao entrar */
  {const u=3.05,v=4;poe(V8.oficina.ferF,new THREE.BoxGeometry(.06,.3,.12),M4(u,FL+PISO+1.7,Zv(v)),.35);poe(madI,new THREE.CylinderGeometry(.03,.04,.6,6),M4(u-.12,FL+PISO+1.9,Zv(v),0,0,.25),.5);
    for(const it of interactables)if(it.zone==='vila'&&it.label==='Pegar tocha'&&hyp(it.x-2,it.z+31)<.5){it.x=X(u-.5);it.z=Zv(v);}}
  /* a Benzedeira atende no posto dela, no adro */
  for(const it of interactables)if(it.zone==='vila'&&/^Benzedeira:/.test(it.label)){it.x=-6.5;it.z=-25.5;}
  /* recuo livre: 3 m em volta da igreja, e o chão das casas que se afastaram dela */
  const casasNovas=CASAS.filter(c=>/^(padaria|sobrado|sineiro)$/.test(c.id)).map(c=>[c.x,c.z,hyp(c.w,c.d)/2+1.6]);
  const livrar=(x,z)=>distC(x,z)<3||casasNovas.some(([cx,cz,r])=>hyp(x-cx,z-cz)<r);
  /* pedra solta, laje e ruína que caíram a menos de 4 m das paredes saem (a igreja já é a pedra do lugar) */
  {const vivos=new Set((typeof villagers!=='undefined'?villagers:[]).map(v=>v.g)),sp=new THREE.Sphere(),out=[];
    for(const o of scene.children){if(o.userData.keep||vivos.has(o)||o===camera||o.isLight||!(o.isMesh||o.isGroup))continue;const p=o.position;if(distC(p.x,p.z)>=4)continue;
      if(o.isMesh){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();sp.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld);if(sp.radius>14)continue;}out.push(o);}
    for(const o of out)scene.remove(o);
    for(let i=obstacles.length-1;i>=0;i--){const b=obstacles[i];if(b.x!=null&&distC(b.x,b.z)<3.5&&distC(b.x,b.z)>-60)obstacles.splice(i,1);}}
  {const m4=new THREE.Matrix4(),p=new THREE.Vector3(),z0=new THREE.Matrix4().makeScale(0,0,0);
    scene.traverse(o=>{if(!o.isInstancedMesh||!/^(troncos|folhas|rocha|trigo|couve|marcos)$/.test(o.userData.tag))return;let mx=false;for(let k=0;k<o.count;k++){o.getMatrixAt(k,m4);p.setFromMatrixPosition(m4).applyMatrix4(o.matrixWorld);if(livrar(p.x,p.z)){o.setMatrixAt(k,z0);mx=true;}}if(mx){o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere&&o.computeBoundingSphere();}});}

  /* ================= FASE 7: LUZ, NOITE, NÉVOA E SOM ================= */
  {const ss=V8.ss,dentroCam=()=>V8.naIgreja(camera.position.x,camera.position.z)&&camera.position.y<FL+AB+6,perto=()=>distC(camera.position.x,camera.position.z)<14;
   /* luzes: entram no conjunto de seis luzes do mundo; quem está mais perto do jogador acende */
   const LZ=[[0,FL+PISO+2.6,Zv(AL-.4),0xffa04a,1.5,10],[CO[0],CO[1]-.3,CO[2],0xffa850,2.3,16],[0,FL+PISO+.6,Zv(36),0xff9442,1.0,7],[LE[0],LE[1]+1.9,LE[2],0xff9a48,1.2,7.5]].map(([x,y,z,c,i,d])=>{const l=new THREE.PointLight(c,i,d,1.7);l.position.set(x,y,z);l.castShadow=false;l.userData.b=i;scene.add(l);return l;});
   /* halos das chamas: um só desenho em pontos, aditivo, cresce no escuro */
   const hg=new THREE.BufferGeometry();hg.setAttribute('position',new THREE.Float32BufferAttribute(CHAMAS.flatMap(c=>[c[0],c[1],c[2]]),3));hg.setAttribute('k',new THREE.Float32BufferAttribute(CHAMAS.map(c=>c[3]),1));
   const hm=new THREE.ShaderMaterial({uniforms:{uOp:{value:.5},uT:V8.uTime||{value:0},uPx:{value:innerHeight}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
     vertexShader:'attribute float k;uniform float uPx;uniform float uT;varying float vF;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;vF=.85+.1*sin(uT*7.+position.x*9.)+.05*sin(uT*13.+position.z*5.);gl_PointSize=k*uPx*.16/max(.6,-mv.z);}',
     fragmentShader:'uniform float uOp;varying float vF;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*5.)*.55+exp(-d*d*40.)*.6;gl_FragColor=vec4(vec3(1.,.66,.32)*a*uOp*vF,1.);}'});
   const halos=new THREE.Points(hg,hm);halos.frustumCulled=false;halos.userData.keep=true;scene.add(halos);
   /* feixes dos vitrais: luz de sol que entra pelas janelas do lado do sol e desce inclinada até o lajeado */
   const JW=[];for(const sd of[-1,1])for(const v of[10.8,15.2,19.6,24,28.4]){JW.push([sd*4.35,FL+HA+4.4,Zv(v),sd,1.3]);JW.push([sd*7.65,FL+3.4,Zv(v),sd,1.15]);}
   for(const sd of[-1,1])for(const v of[40,43.6])JW.push([sd*4.35,FL+6,Zv(v),sd,1.2]);
   const bg=new THREE.PlaneGeometry(1,1,1,8);bg.translate(0,.5,0);bg.rotateX(Math.PI/2);/* comprimento ao longo de +z */const bg2=bg.clone().rotateZ(Math.PI/2);
   const bgeo=V8.junta?null:null;const geo=new THREE.BufferGeometry().copy(bg);{const m=[bg,bg2],P=[],U=[];for(const g of m){P.push(...g.attributes.position.array);U.push(...g.attributes.uv.array);}geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));const I=[...bg.index.array],n=bg.attributes.position.count;for(const i of bg.index.array)I.push(i+n);geo.setIndex(I);geo.deleteAttribute&&geo.deleteAttribute('normal');}
   const fm=new THREE.ShaderMaterial({uniforms:{uOp:{value:0},uT:V8.uTime||{value:0}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
     vertexShader:'attribute float aF;varying vec2 vU;varying float vF;varying vec3 vP;void main(){vU=uv;vF=aF;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
     fragmentShader:'uniform float uOp;uniform float uT;varying vec2 vU;varying float vF;varying vec3 vP;void main(){float lado=smoothstep(0.,.35,vU.x)*smoothstep(1.,.65,vU.x);float ao=smoothstep(0.,.08,vU.y)*mix(1.,.25,vU.y);float p=.75+.25*sin(vP.y*2.3+vP.x*1.7+uT*.35)*sin(vP.z*1.9-uT*.27);gl_FragColor=vec4(vec3(1.,.9,.72)*lado*ao*p*vF*uOp*.50,1.);}'});
   const feixes=new THREE.InstancedMesh(geo,fm,JW.length);feixes.frustumCulled=false;feixes.userData.keep=feixes.userData.stDentro=true;const aF=new THREE.InstancedBufferAttribute(new Float32Array(JW.length),1);geo.setAttribute('aF',aF);scene.add(feixes);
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
   const poeira=new THREE.Points(pg,pm);poeira.frustumCulled=false;poeira.userData.keep=true;scene.add(poeira);
   /* ---- som: eco de nave, silêncio de pedra, o sino da torre e o canto do coro ---- */
   const _toca=V8.tocaSino;V8.tocaSino=function(x,z,forte=1){if(Math.hypot(x,z+42)<14&&player.zone==='vila'){V8.sinoT=Math.max(V8.sinoT||0,22*forte);const bx=0,bz=Zv(4),d=Math.hypot(player.pos.x-bx,player.pos.z-bz);
       if(d<220&&V8.som('sinoIgreja',bx,bz,{v:1.0*forte,ref:30,max:230,prio:3})){if(d>18)V8.ouve&&V8.ouve('o sino de St. Cuthbert, '+(d>70?'longe':'perto'),bx,bz);return;}}return _toca(x,z,forte);};
   let laco=null,lacoG=null,cantoT=40,cantoDia=-1;
   const liga=()=>{if(laco||!audioCtx||!realAudio.ready||!realAudio.buffers.naveSilencio)return;const ac=audioCtx;laco=ac.createBufferSource();laco.buffer=V8.semEmenda(realAudio.buffers.naveSilencio);laco.loop=true;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=3200;lacoG=ac.createGain();lacoG.gain.value=0;laco.connect(f);f.connect(lacoG);lacoG.connect(ac.destination);laco.start();};
   V8.naNave=()=>V8.naIgreja(player.pos.x,player.pos.z)&&player.zone==='vila';
   let t=0,eraD=false;const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);t+=dt;if(t<.1)return;const dd=t;t=0;
     const den=dentroCam(),pt=den||perto(),n=uLuz.value,dia=dayCycle.daylight||0;halos.visible=pt;feixes.visible=den&&dia>.3;poeira.visible=den;
     if(pt){hm.uniforms.uOp.value=.35+n*.55;hm.uniforms.uPx.value=pm.uniforms.uPx.value=innerHeight;}
     if(feixes.visible){arruma();const sol=Math.max(0,sd_.y);fm.uniforms.uOp.value=ss(.3,.7,dia)*ss(.04,.25,sol)*Math.min(1.3,celestialLight.intensity/1.05);}
     pm.uniforms.uOp.value=den?.22+.35*fm.uniforms.uOp.value:0;
     /* luz indireta: de dia meia, à noite quase nada; a vela manda */uIn.value=den?.5-.25*n:.5;
     for(const l of LZ)l.intensity=l.userData.b*(.55+.45*n);
     const na=V8.naNave();if(na)liga();if(lacoG){const alvo=na?.10*settings.volume:0;lacoG.gain.value+=(alvo-lacoG.gain.value)*Math.min(1,dd*1.5);}
     /* o canto: o coro do ofício. Ao entrar pela primeira vez no dia, nas Vésperas (18h) e nas Completas (21h) */
     if(na){const h=dayCycle.hour,dn=dayCycle.day??Math.floor((performance.now()/1000)/600);cantoT-=dd;const hora=(Math.abs(h-18)<.08||Math.abs(h-21)<.08);
       if(!eraD&&cantoDia!==dn||hora&&cantoT<=0||cantoT<-150){cantoDia=dn;cantoT=60;V8.som('canto',0,Zv(42),{v:.7,ref:14,max:60,prio:1});}}
     eraD=na;};
   /* o eco: dentro da nave, a voz volta da pedra (60-som lê esta marca) */
   V8.ecoNave=()=>V8.naNave()?1.25:0;}

  /* ================= FASE 8: DE DENTRO, A VILA NÃO SE DESENHA ================= */
  /* Com a câmera na nave e sem olhar para a porta, nada lá fora aparece: paredes, vitrais e abóbada
     fecham a vista. Esconde só durante o desenho (sombra incluída) e devolve o estado logo depois,
     sem brigar com quem mais mexe na visibilidade. Só peças paradas; gente e bicho ficam. */
  {const CX0=-14.5,CX1=14.5,CZ0=Z0-(C1+8.5),CZ1=Z0+8.5;/* caixa da igreja, com a torre e o adro curto */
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
     camera.getWorldDirection(fwd);const vp=Z0-camera.position.z;/* olhando para a porta, e perto o bastante para vê-la? */const pz=Z0+.5-camera.position.z,px=-camera.position.x,dd=Math.hypot(px,pz);
     if((px*fwd.x+pz*fwd.z)/dd>Math.cos((camera.fov*camera.aspect*.5+18)*Math.PI/180))return false;return true;};
   const _r=renderer.render.bind(renderer),est=[];
   renderer.render=function(sc,cam){if(sc!==scene||cam!==camera||!V8.igrejaFecha())return _r(sc,cam);
     if(nFilhos!==scene.children.length)monta();let n=0;for(const[o,R]of lista){if(R&&naCaixa(o.matrixWorld.elements[12],o.matrixWorld.elements[14],R))continue;est[n]=o;est[n+1]=o.visible;n+=2;o.visible=false;}est.length=n;
     try{return _r(sc,cam);}finally{for(let i=0;i<est.length;i+=2)est[i].visible=est[i+1];}};
   V8.igrejaLista=()=>{if(nFilhos!==scene.children.length)monta();return lista.length;};}
}
