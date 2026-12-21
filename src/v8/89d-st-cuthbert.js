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
  const brM=new THREE.MeshStandardMaterial({color:0x5a4a30,roughness:.5,metalness:.65,vertexColors:true});brM.userData.v8a=true;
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
  const ogiva=(w,h)=>{const s=new THREE.Shape(),r=w*.9;s.moveTo(-w/2,0);s.lineTo(-w/2,h-w*.62);s.absarc(w/2-r,h-w*.62,r,0,Math.acos((w/2-(w/2-r))/r)*0+Math.PI/3.2,false);s.lineTo(0,h);s.absarc(-w/2+r,h-w*.62,r,Math.PI-Math.PI/3.2,Math.PI,false);s.lineTo(-w/2,0);return s;};
  const janela=(face,a,b,y0,w,h)=>{const s=ogiva(w,h),gv=new THREE.ShapeGeometry(s,6),gm=new THREE.ExtrudeGeometry(ogiva(w+.5,h+.35),{depth:.18,bevelEnabled:false,curveSegments:6});
    let M;if(face==='s')M=M4(a,FL+y0,Zv(b)+.02,0,0,0);else if(face==='n')M=M4(a,FL+y0,Zv(b)-.02,0,Math.PI,0);else M=M4(a+face*.02,FL+y0,Zv(b),0,face*Math.PI/2,0);
    poe(vidM,gv,M,1);const Mm=M.clone().multiply(new THREE.Matrix4().makeTranslation(0,-.18,-.12));poe(pedM,gm,Mm,.82);};
  const rosa=(face,a,b,y,r)=>{const g=new THREE.CircleGeometry(r,24),gr=new THREE.TorusGeometry(r+.12,.22,6,28);let M;if(face==='s')M=M4(a,FL+y,Zv(b)+.03);else M=M4(a+face*.03,FL+y,Zv(b),0,face*Math.PI/2,0);poe(vidM,g,M);poe(pedM,gr,M,.85);
    for(let i=0;i<8;i++){const q=i/8*Math.PI*2;poe(pedM,new THREE.BoxGeometry(.12,r*2,.14),M.clone().multiply(new THREE.Matrix4().makeRotationZ(q)),.85);}};
  /* contraforte em degraus, com chapéu inclinado; dir = para onde sai da parede (u ou v) */
  const contraforte=(u,v,du,dv,h,larg=1.1)=>{let y=0;const passos=[[1,h*.45],[.78,h*.8],[.55,h]];for(const[k,yy]of passos){const pu=du?1.4*k:larg,pv=dv?1.4*k:larg,cu=u+du*pu/2,cv=v+dv*pv/2;caixa(cu-pu/2,cu+pu/2,y,yy,cv-pv/2,cv+pv/2,pedM,.95);y=yy;}
    poe(pedM,new THREE.BoxGeometry(du?1.0:larg+.1,.25,dv?1.0:larg+.1),M4(u+du*.4,FL+h+.05,Zv(v+dv*.4),dv?-.6:0,0,du?.6*du:0),.9);};
  const pinaculo=(u,v,y,h,r=.38)=>{const g=new THREE.LatheGeometry([V(0,h,0),V(r*.25,h*.7,0),V(r*.7,h*.25,0),V(r,h*.12,0),V(r,0,0)],8);poe(pedM,g,M4(u,FL+y,Zv(v)),1);poe(pedM,new THREE.BoxGeometry(r*2.1,.3,r*2.1),M4(u,FL+y,Zv(v)),.9);};

  /* ================= FUNDAÇÃO: a pedra antiga onde a igreja foi plantada ================= */
  caixa(-4.6,4.6,B0,.25,-.6,8.6,pedM,.7);caixa(-9.1,9.1,B0,.25,8,30.6,pedM,.7);caixa(-13.6,13.6,B0,.25,29.6,38.6,pedM,.7);caixa(-5.6,5.6,B0,.25,37.6,46,pedM,.7);
  for(let i=0;i<16;i++){const u=r_(-13,13),v=r_(8,46);const lado=Math.abs(u)>9?1:0;if(!lado&&Math.abs(u)<8.8)continue;const w=r_(1.2,2.2);caixa(u-w/2,u+w/2,B0,r_(.25,.7),v-.6,v+.6,pedM,.55);}
  /* degraus do adro até o portal */
  for(let i=0;i<4;i++)caixa(-3.4-i*.4,3.4+i*.4,-.45-i*.18-.2,.2-i*.18,-1.0-i*.8,-.2-i*.8+.8,pedM,.78);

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
  {const p=[V(0,1.5,0),V(.35,1.48,0),V(.55,1.3,0),V(.62,.9,0),V(.75,.35,0),V(1.0,.05,0),V(1.06,0,0)],g=new THREE.LatheGeometry(p,20,.5,Math.PI*2-.5);poe(brM,g,M4(0,FL+18.4,Zv(4),0,.3,0),1);caixa(-.15,.15,19.9,21.0,3.85,4.15,pedM,.6);poe(brM,new THREE.BoxGeometry(3.2,.3,.3),M4(0,FL+21.0,Zv(4)),.8);}
  /* contrafortes de canto da torre */
  for(const[a,b]of[[-1,0],[1,0]]){contraforte(a*4,.6,a,0,13);contraforte(a*2.9,0,0,-1,13,1.0);}
  /* portal fundo: três arquivoltas e a porta escura */
  for(let k=0;k<3;k++){const w=3.6-k*.55,h=6.2-k*.55,g=new THREE.ExtrudeGeometry(ogiva(w+.6,h+.4),{depth:.35,bevelEnabled:false,curveSegments:8});poe(pedM,g,M4(0,FL+.2,Zv(-.35+k*.32)),.9-k*.05);}
  {const g=new THREE.ShapeGeometry(ogiva(2.2,4.4),8);poe(vidM,g,M4(0,FL+.2,Zv(.62)),.35);}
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
  V8.stCuthbert={G,FL,Z0};
  /* ---- contorno da igreja: segura o passo e decide o recuo livre em volta ---- */
  const CONT=[[-4.6,-.6],[4.6,-.6],[4.6,8],[9.1,8],[9.1,29.6],[13.6,29.6],[13.6,38.6],[5.6,38.6],[5.6,46],[4,50],[0,51.6],[-4,50],[-5.6,46],[-5.6,38.6],[-13.6,38.6],[-13.6,29.6],[-9.1,29.6],[-9.1,8],[-4.6,8]].map(([u,v])=>[X(u),Zv(v)]);
  for(let i=0;i<CONT.length;i++){const a=CONT[i],b=CONT[(i+1)%CONT.length];V8.muro(a[0],a[1],b[0],b[1],.3);}
  const dentroC=(x,z)=>{let o=false;for(let i=0,j=CONT.length-1;i<CONT.length;j=i++){const a=CONT[i],b=CONT[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])o=!o;}return o;};
  const distC=(x,z)=>{let m=1e9;for(let i=0;i<CONT.length;i++){const[a,b]=CONT[i],[c,d]=CONT[(i+1)%CONT.length],dx=c-a,dz=d-b,t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));m=Math.min(m,hyp(x-a-dx*t,z-b-dz*t));}return dentroC(x,z)?-m:m;};
  V8.stCuthbert.dist=distC;
  /* recuo livre: 3 m em volta da igreja, e o chão das casas que se afastaram dela */
  const casasNovas=CASAS.filter(c=>/^(padaria|sobrado|sineiro)$/.test(c.id)).map(c=>[c.x,c.z,hyp(c.w,c.d)/2+1.6]);
  const livrar=(x,z)=>distC(x,z)<3||casasNovas.some(([cx,cz,r])=>hyp(x-cx,z-cz)<r);
  {const m4=new THREE.Matrix4(),p=new THREE.Vector3(),z0=new THREE.Matrix4().makeScale(0,0,0);
    scene.traverse(o=>{if(!o.isInstancedMesh||!/^(troncos|folhas|rocha|trigo|couve|marcos)$/.test(o.userData.tag))return;let mx=false;for(let k=0;k<o.count;k++){o.getMatrixAt(k,m4);p.setFromMatrixPosition(m4).applyMatrix4(o.matrixWorld);if(livrar(p.x,p.z)){o.setMatrixAt(k,z0);mx=true;}}if(mx){o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere&&o.computeBoundingSphere();}});}
}
