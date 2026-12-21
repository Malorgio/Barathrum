/* ---------- V8.29 — A IGREJA DE ST. CUTHBERT (fase 4: massa e silhueta) ----------
   No lugar da capela de caixa e da fachada da Catedral Sitiada, a igreja inteira:
   torre sineira sobre o portal, nave alta com naves laterais e arcobotantes, transepto,
   coro e abside, que atravessa o anel de sinos e vira parte da defesa contra a névoa.
   Esta fase decide só forma, tamanho e lugar. Pedra entalhada, vitral, portal, sino e interior
   vêm nas fases 5 a 7 (docs/CATEDRAL-E-LOW-POLY.md). */
{
  const hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),{M4,relevo}=V8.oficina,R=V8.rnd(1187),r_=(a,b)=>a+(b-a)*R();
  /* eixo: u para leste, v para o norte a partir da fachada; o portal olha a rua norte */
  const Z0=-28.5,X=u=>u,Zv=v=>Z0-v;
  let MN=99,FL=-99;for(let u=-13;u<=13;u+=1)for(let v=0;v<=52;v+=1){const h=groundH(u,Zv(v));MN=Math.min(MN,h);FL=Math.max(FL,h);}
  FL=groundH(0,Z0+1)+.45;const B0=MN-.6-FL;/* base da fundação, abaixo do chão mais baixo */
  /* ---- tirar o que estava ali: capela de caixa, fachada, torres, barricadas, cerco, velas ---- */
  {const vivos=new Set((typeof villagers!=='undefined'?villagers:[]).map(v=>v.g)),fora=o=>{const p=o.position;return!(p.x>-17&&p.x<17&&p.z>-61&&p.z<-30.4)||hyp(p.x-7,p.z+34)<3;};
    for(const o of[...scene.children]){if(o.userData.keep||vivos.has(o)||o===camera||o.isDirectionalLight||o.isHemisphereLight||o.isAmbientLight)continue;if(!(o.isMesh||o.isGroup||o.isPointLight||o.isPoints))continue;if(fora(o))continue;scene.remove(o);}
    for(let i=obstacles.length-1;i>=0;i--){const b=obstacles[i];if(b.x>-17&&b.x<17&&b.z>-61&&b.z<-37)obstacles.splice(i,1);}
    const k=HOSTILE_ZONES.findIndex(z=>z.id==='catedralFora');if(k>=0)HOSTILE_ZONES.splice(k,1);
    const pl=PLACES.find(p=>p.id==='catedral');if(pl){pl.name='a Igreja de St. Cuthbert';pl.x=0;pl.z=-44;pl.r=30;}}
  /* ---- materiais: pedra da vila clareada para calcário; ardósia escura; vidro fosco ---- */
  const pedM=V8.rockM.clone();pedM.color.setRGB(1.55,1.47,1.33);pedM.userData.v8a=true;const ardM=new THREE.MeshStandardMaterial({color:0x4b4f57,roughness:.82,metalness:.05,bumpMap:relevo,bumpScale:1.1,vertexColors:true});ardM.userData.v8a=true;
  const vidM=new THREE.MeshStandardMaterial({color:0x1c2026,roughness:.35,metalness:.25,vertexColors:true});vidM.userData.v8a=true;
  const ceraM=new THREE.MeshStandardMaterial({color:0xcdbd98,roughness:.55,vertexColors:true});ceraM.userData.v8a=true;
  const lampVM=new THREE.MeshStandardMaterial({color:0x4a3c24,roughness:.25,metalness:.1,transparent:true,opacity:.42,emissive:0xff9a40,emissiveIntensity:.05,vertexColors:true,depthWrite:false});lampVM.userData.v8a=true;
  const chamaM=new THREE.MeshBasicMaterial({color:0xffb24a,side:THREE.DoubleSide,vertexColors:true,toneMapped:false});chamaM.userData.v8a=true;
  const bronzeM=new THREE.MeshStandardMaterial({color:0x5c4a2e,roughness:.5,metalness:.7,vertexColors:true});bronzeM.userData.v8a=true;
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
  pedM.customProgramCacheKey=()=>'stCuthbertPedra';
  /* vitral: losangos de chumbo, cor por vidro, gasto, quebrado aqui e ali; aceso por dentro à noite */
  const uLuz={value:0};
  vidM.onBeforeCompile=sh=>{VS(sh);sh.uniforms.uLuz=uLuz;sh.fragmentShader='uniform float uLuz;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+PLANO+`
    vec2 d=q*vec2(1./.16,1./.23);float a=(d.x+d.y)*.5,b=(d.x-d.y)*.5;vec2 cel=vec2(floor(a),floor(b));float fa=fract(a),fb=fract(b);
    float chumbo=1.-smoothstep(.035,.075,min(min(fa,1.-fa),min(fb,1.-fb)));float k=h21(cel+vec2(floor(q.x*.5)*13.,0.));
    vec3 vc=k<.14?vec3(.10,.14,.26):k<.24?vec3(.27,.08,.06):k<.33?vec3(.34,.25,.09):k<.39?vec3(.12,.18,.10):vec3(.30,.30,.26)*(.8+.3*h21(cel+3.));
    float gasto=.45+.4*vn(q*2.3)*vn(q*.6+4.),quebra=step(.955,h21(cel*1.31+5.));vc*=gasto*(1.-quebra*.85);
    diffuseColor.rgb=mix(vc*.42,vec3(.03,.028,.026),chumbo);float vit=(1.-chumbo)*(1.-quebra);`)
    .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vc*vec3(1.,.74,.46)*vit*uLuz*2.6;');};
  vidM.customProgramCacheKey=()=>'stCuthbertVitral';
  bronzeM.onBeforeCompile=sh=>{VS(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat pt=smoothstep(.45,.75,vn(vW.xy*3.1+vW.z*2.)*.7+vn(vec2(vW.x*9.,vW.y*1.5))*.3+(1.-smoothstep(uFL+18.,uFL+19.6,vW.y))*.0);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.32,.27),pt*.42);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=1.-pt*.7;');};
  bronzeM.customProgramCacheKey=()=>'stCuthbertBronze';
  const L=new Map(),em=m=>{let l=L.get(m);if(!l)L.set(m,l=[]);return l;},I4=new THREE.Matrix4();
  /* UV no tamanho do mundo: a pedra não estica em parede grande nem encolhe em pináculo */
  const mundoUV=(g,s)=>{g=g.index?g.toNonIndexed():g;g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,u=new Float32Array(p.count*2);
    for(let i=0;i<p.count;i++){const X_=Math.abs(n.getX(i)),Y_=Math.abs(n.getY(i)),Z_=Math.abs(n.getZ(i)),x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=Y_>X_&&Y_>Z_?[x,z]:X_>Z_?[z,y]:[x,y];u[i*2]=q[0]*s;u[i*2+1]=q[1]*s;}g.setAttribute('uv',new THREE.BufferAttribute(u,2));return g;};
  const poe=(m,g,M,t=1,s=.22)=>{g=g.clone().applyMatrix4(M);em(m).push([mundoUV(g,m===pedM?s:.5),I4,t]);};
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
  caixa(-4,4,0,11,0,8);caixa(-3.7,3.7,11,17,.3,7.7);
  /* sineira aberta: quatro pilares e o vão por onde se vê o sino partido */
  for(const[a,b]of[[-3.5,.5],[3.5,.5],[-3.5,7.5],[3.5,7.5]])caixa(a-.85,a+.85,17,22.5,b-.85,b+.85,pedM,.95);
  caixa(-3.7,3.7,17,17.5,.3,7.7,pedM,.9);caixa(-3.9,3.9,22.5,23.4,.1,7.9,pedM,.95);
  for(const f of[-1,1]){for(const k of[-1,1]){pinaculo(f*3.6,k>0?7.4:.6,23.4,2.8,.42);}}
  /* parapeito com ameia baixa */
  for(let i=0;i<8;i++){const a=-3.4+i*.97;caixa(a-.3,a+.3,23.4,24.1,.1,.6,pedM,.9);caixa(a-.3,a+.3,23.4,24.1,7.4,7.9,pedM,.9);caixa(-3.9,-3.3,23.4,24.1,.6+i*.85,.9+i*.85,pedM,.9);caixa(3.3,3.9,23.4,24.1,.6+i*.85,.9+i*.85,pedM,.9);}
  /* agulha octogonal com quatro bicos de transição e lucarnas */
  {const h=11.5,r=3.15,g=new THREE.LatheGeometry([V(0,h,0),V(.1,h-.4,0),V(r*.55,h*.42,0),V(r*.86,h*.12,0),V(r,0,0)],8);poe(ardM,g,M4(0,FL+23.4,Zv(4),0,Math.PI/8,0),1);
    for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const g2=new THREE.ConeGeometry(1.5,3.2,4,1);poe(ardM,g2,M4(a*2.45,FL+24.9,Zv(4+b*2.45),0,Math.PI/4,0),.95);}
    for(const[a,b,ry]of[[0,-1,0],[1,0,Math.PI/2],[0,1,Math.PI],[-1,0,-Math.PI/2]]){const M=M4(a*2.35,FL+26.6,Zv(4+b*2.35)+0,0,ry,0);poe(ardM,new THREE.BoxGeometry(1.2,1.6,1.4),M,.9);const s=new THREE.Shape();s.moveTo(-.75,0);s.lineTo(.75,0);s.lineTo(0,1);s.closePath();const g3=new THREE.ExtrudeGeometry(s,{depth:1.4,bevelEnabled:false});g3.translate(0,.8,-.7);poe(ardM,g3,M,.9);}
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
  {const g=new THREE.ShapeGeometry(ogiva(2.2,4.4),8);poe(V8.oficina.madF,g,M4(0,FL+.2,Zv(-.03)),.55);
    /* ferragem forjada: três braços em cada folha */for(const y of[.9,2.2,3.4])for(const sx of[-1,1])poe(V8.oficina.ferF,new THREE.BoxGeometry(.85,.09,.04),M4(sx*.5,FL+.2+y,Zv(-.06)),.38);}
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
  const NV0=8,NV1=30,NW=5,AW=8.4,HN=15.5,HA=7.2;
  caixa(-NW,NW,0,HN,NV0,NV1);telhado(-NW,NW,NV0,NV1,HN,7.4);empena(-NW-.4,NW+.4,HN,HN+7.4,NV0+.3,.7);
  for(const s of[-1,1]){caixa(s>0?NW:-AW,s>0?AW:-NW,0,HA,NV0+.4,NV1);
    {const w=AW-NW+.5,a=Math.atan2(2.6,w),g=new THREE.BoxGeometry(w/Math.cos(a),.28,NV1-NV0+.2);poe(ardM,g,M4(s*(NW+AW)/2+s*.1,FL+HA+1.4,Zv((NV0+NV1)/2+.2),0,0,s*-a*-1*-1),1);}
    /* frente das naves laterais, ao lado da torre */caixa(s>0?4:-AW,s>0?AW:-4,0,HA,7.4,8.4,pedM,.97);
    for(let v=NV0+2.6;v<NV1-1;v+=4.4){janela(s,s*AW,v+.2,1.6,1.3,3.6);janela(s,s*NW,v+.2,HA+2.7,1.4,4.6);
      contraforte(s*AW,v-1.3+.2,s,0,HA+3.4,1.0);pinaculo(s*(AW+.75),v-1.3+.2,HA+3.6,3.2,.34);
      /* arcobotante: do pilar à parede alta, um arco de pedras */
      const A=V(s*(AW+.5),HA+3.0,0),Bp=V(s*NW,HN-2.2,0),C=V(s*(AW-.2),HN-1.0,0);for(let i=0;i<7;i++){const t0=i/7,t1=(i+1)/7,P=t=>V((1-t)*(1-t)*A.x+2*(1-t)*t*C.x+t*t*Bp.x,(1-t)*(1-t)*A.y+2*(1-t)*t*C.y+t*t*Bp.y,0),p0=P(t0),p1=P(t1),l=p0.distanceTo(p1),an=Math.atan2(p1.y-p0.y,p1.x-p0.x);poe(pedM,new THREE.BoxGeometry(l+.05,.42,.55),M4((p0.x+p1.x)/2,FL+(p0.y+p1.y)/2,Zv(v-1.3+.2),0,0,an),.9);}}}

  /* ================= TRANSEPTO, CRUZEIRO, CORO E ABSIDE ================= */
  const T0=30,T1=38,TW=13;
  caixa(-TW,TW,0,HN,T0,T1);telhado(-TW,TW,T0,T1,HN,7.4,true);
  for(const s of[-1,1]){const g=new THREE.Shape();g.moveTo(-(T1-T0)/2-.4,0);g.lineTo((T1-T0)/2+.4,0);g.lineTo(0,7.4);g.closePath();const ge=new THREE.ExtrudeGeometry(g,{depth:.7,bevelEnabled:false});ge.translate(0,0,-.35);poe(pedM,ge,M4(s*(TW+.05),FL+HN,Zv((T0+T1)/2),0,Math.PI/2,0),1);
    rosa(s,s*TW,(T0+T1)/2,HN-3.6,2.2);janela(s,s*TW,(T0+T1)/2-2.3,2.2,1.3,5.2);janela(s,s*TW,(T0+T1)/2+2.3,2.2,1.3,5.2);
    for(const v of[T0,T1])contraforte(s*TW,v,s,0,HN-2,1.2),pinaculo(s*(TW+.8),v,HN-1.8,3.6,.4);}
  /* lanterna leve sobre o cruzeiro */
  {caixa(-1.6,1.6,HN+6.6,HN+9.4,T0+2.4,T0+5.6,pedM,.9);const g=new THREE.LatheGeometry([V(0,5.2,0),V(.4,3.8,0),V(1.8,.2,0),V(2.2,0,0)],8);poe(ardM,g,M4(0,FL+HN+9.4,Zv(T0+4),0,Math.PI/8,0),1);}
  const C1=46,CH=14.5;caixa(-NW,NW,0,CH,T1,C1);telhado(-NW,NW,T1,C1,CH,7.0);
  for(const s of[-1,1])for(let v=T1+2;v<C1;v+=3.6){janela(s,s*NW,v,2.8,1.3,6.4);contraforte(s*NW,v+1.8,s,0,CH-1.5,1.0);}
  /* abside: meia volta em sete faces, teto cônico de ardósia */
  {const r=NW,n=7,Hp=CH-.5;for(let i=0;i<n;i++){const a0=Math.PI*i/n,a1=Math.PI*(i+1)/n,am=(a0+a1)/2,l=2*r*Math.sin(Math.PI/n/2)+.05,cu=Math.cos(am)*r*Math.cos(Math.PI/n/2),cv=C1+Math.sin(am)*r*Math.cos(Math.PI/n/2);
      poe(pedM,new THREE.BoxGeometry(l,Hp,.9),M4(cu,FL+Hp/2,Zv(cv),0,-(am-Math.PI/2)+0,0).multiply(new THREE.Matrix4()),1);
      if(i>0){const ab=a0,bu=Math.cos(ab)*(r+.2),bv=C1+Math.sin(ab)*(r+.2);contraforte(bu,bv,0,0,Hp-1.5,1.0);caixa(bu-.55,bu+.55,0,Hp-2.5,bv-.55,bv+.55,pedM,.92);}
      const wj=1.1,ju=Math.cos(am)*(r*Math.cos(Math.PI/n/2)+.47),jv=C1+Math.sin(am)*(r*Math.cos(Math.PI/n/2)+.47);const M=M4(ju,FL+3.2,Zv(jv),0,Math.PI/2-am+Math.PI/2*0+(-Math.PI/2),0);poe(vidM,new THREE.ShapeGeometry(ogiva(wj,5.6),6),M4(ju,FL+3.2,Zv(jv),0,-(am-Math.PI/2)+Math.PI,0),1);}
    const g=new THREE.ConeGeometry(r+.5,6.4,14,1,true,0,Math.PI);poe(ardM,g,M4(0,FL+Hp+3.2,Zv(C1),0,Math.PI/2,0),1);}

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
  for(let i=0;i<CONT.length;i++){const a=CONT[i],b=CONT[(i+1)%CONT.length];V8.muro(a[0],a[1],b[0],b[1],.3);}
  const dentroC=(x,z)=>{let o=false;for(let i=0,j=CONT.length-1;i<CONT.length;j=i++){const a=CONT[i],b=CONT[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])o=!o;}return o;};
  const distC=(x,z)=>{let m=1e9;for(let i=0;i<CONT.length;i++){const[a,b]=CONT[i],[c,d]=CONT[(i+1)%CONT.length],dx=c-a,dz=d-b,t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));m=Math.min(m,hyp(x-a-dx*t,z-b-dz*t));}return dentroC(x,z)?-m:m;};
  V8.stCuthbert.dist=distC;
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
}
