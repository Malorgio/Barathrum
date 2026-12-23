/* ---------- A CÂMARA ESQUECIDA, SOB A MINA DE FERRUGAL ----------
   O lugar onde lacraram Gundar: gruta alagada, assada da prévia (previas/chefes/assar-camara.html).
   Aqui ficam a zona, a luz, a água com reflexo, as partículas, as correntes com peso e o entulho.
   Quem manda na luta é 88i5. Tudo em coordenadas da câmara: centro em 0,0,0, quem desce chega por +z. */
{
  const C=V8.ferrugal,G=V8.gundar,{V,ss,mix,clamp,vn,uAg,COL,ARG}=G,H=Math.hypot,PI=Math.PI;
  const Z='camaragundar',cx=1700,cz=-150,fy=-60,R=V8.rnd?V8.rnd(6101):Math.random,r_=(a,b)=>a+(b-a)*R();
  ZONES[Z]={name:'A Câmara Esquecida',sub:'rasparam este lugar do mapa',fy,cx,cz};wallsByZone[Z]=[];
  const A=G.sala={Z,cx,cz,fy,PORTA:[4.7,-10.3],RAIO:11.35,caidas:[],colo:0,brasa:0,forca:1,pronta:false,quieto:0};
  const lo=A.lo=(x,z)=>[x-cx,z-cz],mu=A.mu=(x,z)=>[x+cx,z+cz],dentro=A.dentro=()=>player.zone===Z;
  {const _f=floorYAt;floorYAt=function(zone,x,z){return zone===Z?fy+G.chao(x-cx,z-cz)+A.colo:_f(zone,x,z);};}
  /* parede redonda e colunas; a que caiu vira entulho baixo e deixa passar */
  A.bate=(x,z,r)=>{let b=null;const q=H(x,z),L=A.RAIO-r;if(q>L){x*=L/q;z*=L/q;b='parede';}for(let i=0;i<4;i++){if(A.caidas.includes(i))continue;const c=COL[i],d=H(x-c[0],z-c[1]),l=c[2]*.95+r;if(d<l){const k=l/(d||.01);x=c[0]+(x-c[0])*k;z=c[1]+(z-c[1])*k;b=i;}}return b===null?null:[x,z,b];};
  {const _c=collide;collide=function(pos,r,zone='vila'){_c(pos,r,zone);if(zone!==Z)return;const q=A.bate(pos.x-cx,pos.z-cz,r);if(q){pos.x=q[0]+cx;pos.z=q[1]+cz;}if(A.empurra)A.empurra(pos,r);};}
  (V8.camZ=V8.camZ||{})[Z]=(x,z)=>!!A.bate(x-cx,z-cz,.15)||!!(A.corpoEm&&A.corpoEm(x-cx,z-cz));(V8.camTeto=V8.camTeto||{})[Z]=()=>7;(V8.camDist=V8.camDist||{})[Z]=6.2;
  const raiz=A.raiz=new THREE.Group();raiz.name='camaragundar';raiz.userData.keep=true;raiz.position.set(cx,fy,cz);raiz.visible=false;scene.add(raiz);raiz.updateMatrixWorld(true);
  const U=A.U=C.novoU(0);U.rel.value=2.4;U.luz.value=1.1;U.noite.value=1;

  /* ================= LUZ ================= a luz fria da gruta está assada nos vértices; vivos, só dois pontos (fornalha e tocha) e dois focos com sombra. As vagas de luz do jogo dormem enquanto se está aqui */
  const ponto=(c,i,d,x,y,z)=>{const l=new THREE.PointLight(c,i,d,1.5);l.userData.pool=l.userData.keep=true;l.position.set(x,y,z);raiz.add(l);return l;};
  const halo=ponto(0xff6a20,0,6,0,3,0),tocha=ponto(0xff8a3a,0,18,0,-9,0);
  const foco=(c,d,a,p,q,m,b)=>{const l=new THREE.SpotLight(c,0,d,a,p,q);l.userData.keep=true;l.castShadow=true;l.shadow.mapSize.set(m,m);l.shadow.bias=b;l.shadow.normalBias=.05;l.shadow.camera.near=.25;l.shadow.camera.far=d;l.shadow.autoUpdate=false;raiz.add(l,l.target);return l;};
  const forja=foco(0xff7a2c,20,1.30,.55,1.6,1024,-.0012),chave=foco(0xa9c2da,34,.50,.8,1.3,1024,-.0006);A.forja=forja;
  const ambiente=()=>{const s=new THREE.Scene(),m=(c,k)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.DoubleSide});s.add(new THREE.Mesh(new THREE.SphereGeometry(20,24,16),m(0x1a1d20,.5)));for(const[c,k,w,h,x,y,z]of[[0x9fb8d0,5,5,5,4,13,-8],[0xff7a30,1.6,9,4,0,-7,10],[0x7f98b0,.9,4,14,-14,3,2]]){const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m(c,k));q.position.set(x,y,z);q.lookAt(0,0,0);s.add(q);}
    const g=new THREE.PMREMGenerator(renderer),t=g.fromScene(s,.03).texture;g.dispose();return t;};

  /* material da gruta: duas projeções da foto em vez de três, água e luz fria por vértice. Uma fração do custo do material da cidade */
  const gruta=(k,{foto=k,esc=1,tri=0,ganho=1,sat=.4,tinta=[1,1,1],metal=0,rel=1,rug=[.92,.34]})=>{const f=x=>x.toFixed(3),m=new THREE.MeshStandardMaterial({map:C.FT[foto+'-c'],normalMap:C.FT[foto+'-n'],metalness:metal});m.userData.v8a=true;
    m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aA;attribute vec2 aL;varying vec4 vA;varying float vL;varying vec3 vM,vN0;').replace('#include <begin_vertex>','#include <begin_vertex>\nvA=aA;vL=aL.x;vM=transformed;vN0=objectNormal;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vA;varying float vL;varying vec3 vM,vN0;')
       .replace('#include <map_fragment>',`vec3 nw=normalize(vN0);${tri?`vec3 pt=vM/${f(esc)},dx=dFdx(pt),dy=dFdy(pt),an=abs(nw);
         ivec3 ma=(an.x>an.y&&an.x>an.z)?ivec3(0,1,2):(an.y>an.z)?ivec3(1,2,0):ivec3(2,0,1),mi=(an.x<an.y&&an.x<an.z)?ivec3(0,1,2):(an.y<an.z)?ivec3(1,2,0):ivec3(2,0,1),me=ivec3(3)-mi-ma;
         vec2 pw=vec2(an[ma.x],an[me.x]);pw=clamp((pw-.5773)/(1.-.5773),0.,1.);pw=pow(pw,vec2(.6))+vec2(.001,0.);pw/=pw.x+pw.y;
         vec2 ua=vec2(pt[ma.y],pt[ma.z]),ub=vec2(pt[me.y],pt[me.z])+.37;vec2 ax=vec2(dx[ma.y],dx[ma.z]),ay=vec2(dy[ma.y],dy[ma.z]),bx=vec2(dx[me.y],dx[me.z]),by=vec2(dy[me.y],dy[me.z]);
         vec3 cc=textureGrad(map,ua,ax,ay).rgb*pw.x+textureGrad(map,ub,bx,by).rgb*pw.y;`:`vec3 cc=texture2D(map,vMapUv).rgb;`}
         float mo=clamp(vA.z*(.75+.5*sin(vM.x*2.1+sin(vM.z*1.7)*1.3)*sin(vM.z*2.6+vM.y*.4)),0.,1.);cc=mix(vec3(dot(cc,vec3(.3,.55,.15))),cc,${f(sat)})*${f(ganho)}*vec3(${tinta.map(f)})*(vA.x*2.)*(1.-.48*mo);diffuseColor.rgb=cc;`)
       .replace('#include <roughnessmap_fragment>',`float roughnessFactor=mix(${f(rug[0])},${f(rug[1])},mo*.8);`)
       .replace('#include <normal_fragment_maps>',(tri?`{vec2 na=(textureGrad(normalMap,ua,ax,ay).xy*2.-1.)*pw.x,nb=(textureGrad(normalMap,ub,bx,by).xy*2.-1.)*pw.y;vec3 g=vec3(0.);g[ma.y]+=na.x;g[ma.z]+=na.y;g[me.y]+=nb.x;g[me.z]+=nb.y;normal=normalize(normal+(viewMatrix*vec4(g*${f(rel)},0.)).xyz);}`:'#include <normal_fragment_maps>'))
       /* o relevo da foto pega a luz assada como se ela viesse do alto e do fundo */
       .replace('#include <aomap_fragment>',`{float r=clamp(1.+1.5*dot(normal-normalize(vNormal),normalize((viewMatrix*vec4(.1,.75,-.45,0.)).xyz)),.25,2.);reflectedLight.indirectDiffuse*=vA.w;reflectedLight.indirectDiffuse+=vec3(.38,.58,.78)*pow(vL,.9)*20.*r*BRDF_Lambert(material.diffuseColor);reflectedLight.directDiffuse*=mix(1.,vA.w,.35);}`);};
    m.customProgramCacheKey=()=>'gruta'+k;return m;};

  /* ================= PARTÍCULAS ================= dois lotes: o que brilha e o que tapa */
  const nuvem=()=>{const n=128,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d'),d=g.createImageData(n,n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=i/n*2-1,y=j/n*2-1,q=vn(x*2.2+5,y*2.2+3,1)*.55+vn(x*5+2,y*5+9,2)*.3+vn(x*11,y*11,3)*.15,a=clamp(ss(1,.15,H(x,y)+.55*(q-.5)),0,1)*clamp(q*1.5,0,1),k=(j*n+i)*4;d.data[k]=d.data[k+1]=d.data[k+2]=190+65*q;d.data[k+3]=a*255;}g.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;};
  const bola=()=>{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(.45,'rgba(255,255,255,.9)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,32,32);return new THREE.CanvasTexture(c);};
  const cam=V(0,0,0),eX=V(1,0,0),eY=V(0,1,0);
  class Lote{constructor(n,mat,ordem){this.n=n;this.k=0;this.viva=0;const g=this.g=new THREE.BufferGeometry(),uv=new Float32Array(n*8),I=new Uint16Array(n*6);this.P=new Float32Array(n*12);this.C=new Float32Array(n*16);for(let i=0;i<n;i++){uv.set([0,0,1,0,1,1,0,1],i*8);I.set([i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3],i*6);}
      g.setAttribute('position',new THREE.BufferAttribute(this.P,3));g.setAttribute('color',new THREE.BufferAttribute(this.C,4));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(new THREE.BufferAttribute(I,1));this.m=new THREE.Mesh(g,mat);this.m.frustumCulled=false;this.m.renderOrder=ordem;this.m.userData.keep=true;raiz.add(this.m);
      /* x y z vx vy vz idade vida tam r g b alfa tipo cresce giro */this.D=new Float32Array(n*16);this.q=0;}
    nasce(x,y,z,vx,vy,vz,vida,tam,r,g,b,a,tipo,cresce=0){const o=this.q*16,D=this.D;this.q=(this.q+1)%this.n;D[o]=x;D[o+1]=y;D[o+2]=z;D[o+3]=vx;D[o+4]=vy;D[o+5]=vz;D[o+6]=0;D[o+7]=vida;D[o+8]=tam;D[o+9]=r;D[o+10]=g;D[o+11]=b;D[o+12]=a;D[o+13]=tipo;D[o+14]=cresce;D[o+15]=Math.random()*6.28;}
    quad(x,y,z,ax,ay,az,bx,by,bz,r,g,b,a){if(this.k>=this.n)return;const o=this.k*12,P=this.P,C=this.C;P[o]=x-ax-bx;P[o+1]=y-ay-by;P[o+2]=z-az-bz;P[o+3]=x+ax-bx;P[o+4]=y+ay-by;P[o+5]=z+az-bz;P[o+6]=x+ax+bx;P[o+7]=y+ay+by;P[o+8]=z+az+bz;P[o+9]=x-ax+bx;P[o+10]=y-ay+by;P[o+11]=z-az+bz;for(let i=0,c=this.k*16;i<4;i++,c+=4){C[c]=r;C[c+1]=g;C[c+2]=b;C[c+3]=a;}this.k++;}
    /* tipo 0 fagulha ou respingo (risco, cai) · 1 brasa que sobe · 2 fumaça · 3 brasa no chão */
    anda(dt){this.k=0;const D=this.D;for(let i=0;i<this.n;i++){const o=i*16,L=D[o+7];if(!L)continue;const t=D[o+6]+=dt;if(t>=L){D[o+7]=0;continue;}const f=1-t/L,tp=D[o+13];
        if(tp===0)D[o+4]-=9.8*dt;else if(tp===1){D[o+3]+=Math.sin(t*7+i)*1.2*dt;D[o+5]+=Math.cos(t*5+i*2)*1.2*dt;}const ar=Math.exp(-dt*(tp===2?1.3:tp===0?.9:.3));D[o+3]*=ar;D[o+5]*=ar;if(tp===2)D[o+4]*=Math.exp(-dt*.5);const x=D[o]+=D[o+3]*dt,y=D[o+1]+=D[o+4]*dt,z=D[o+2]+=D[o+5]*dt;if(tp===0&&y<0){D[o+7]=0;continue;}
        const s=D[o+8],r=D[o+9],g=D[o+10],b=D[o+11];
        if(tp===0){const vx=D[o+3],vy=D[o+4],vz=D[o+5],v=H(vx,vy,vz)||1,l=(v*.03*.5+.006)/v,cxx=cam.x-x,cy=cam.y-y,czz=cam.z-z;let ax=vy*czz-vz*cy,ay=vz*cxx-vx*czz,az=vx*cy-vy*cxx;const q=H(ax,ay,az)||1,e=s*Math.max(.55,H(cxx,cy,czz)/8)/q,h=f**.7;this.quad(x,y,z,vx*l,vy*l,vz*l,ax*e,ay*e,az*e,r*h,g*(r>1?h*h:h),b*(r>1?h*h:h),1);}
        else if(tp===2){const e=s*(1+D[o+14]*t),w=D[o+15]+t*.15,c=Math.cos(w)*e,n=Math.sin(w)*e,dx=x-forja.position.x,dy=y-forja.position.y,dz=z-forja.position.z,l=.4+A.brasa*3/(1+(dx*dx+dy*dy+dz*dz)*.55),al=D[o+12]*ss(0,.12,t/L)*f*ss(.8,2.4,H(x-cam.x,y-cam.y,z-cam.z));this.quad(x,y,z,eX.x*c+eY.x*n,eX.y*c+eY.y*n,eX.z*c+eY.z*n,eY.x*c-eX.x*n,eY.y*c-eX.y*n,eY.z*c-eX.z*n,r*(.5+l*.6),g*(.55+l*.4),b*(.6+l*.24),al);}
        else{const e=s*(tp===3?.6+.4*f:.4+.6*f),h=tp===3?Math.min(1,f*2.2)*(.75+.25*Math.sin(t*9+i)):f;this.quad(x,y,z,eX.x*e,eX.y*e,eX.z*e,eY.x*e*(tp===3?.55:1.6),eY.y*e*(tp===3?.55:1.6),eY.z*e*(tp===3?.55:1.6),r*h,g*h*h,b*h*h,1);}}}
    manda(){this.g.setDrawRange(0,this.k*6);const p=this.g.attributes.position,c=this.g.attributes.color;p.needsUpdate=c.needsUpdate=true;}}
  let F=null,Po=null;/* fagulha e fumaça */
  const jato=(o,n,{v=7,sobe=.6,vida=.9,esp=.012,dir=null,cor=[2.6,.85,.13]}={})=>{for(let i=0;i<n;i++){const a=Math.random()*2*PI,e=(Math.random()*(1-sobe*.4)+sobe*.35)*PI/2,q=v*(.25+.95*Math.random()**1.6);let x=Math.cos(a)*Math.cos(e)*q,y=Math.sin(e)*q*1.05,z=Math.sin(a)*Math.cos(e)*q;if(dir){x=x*.45+dir[0]*q;y=y*.55+dir[1]*q;z=z*.45+dir[2]*q;}F.nasce(o[0],Math.max(.03,o[1]),o[2],x,y,z,vida*(.4+.8*Math.random()),esp*(.6+.8*Math.random()),cor[0],cor[1],cor[2],1,0);}};
  Object.assign(A,{fagulha:(o,n,q)=>F&&jato(o,n,q),agua:(o,n,q)=>F&&jato(o,n,{v:7,sobe:1.1,vida:1.1,esp:.018,cor:[.27,.30,.33],...q}),
    sobe:(o,n,alt=3.2)=>{for(let i=0;i<n&&F;i++)F.nasce(o[0]+(Math.random()-.5)*.5,o[1],o[2]+(Math.random()-.5)*.3,0,alt/2.4*(.7+.6*Math.random()),0,1.6+1.8*Math.random(),.013*(.6+Math.random()),3.4,1.1,.18,1,1);},
    po:(o,n,{r=1,a=.2,s=.8,sy=.6,cor=[.15,.15,.15],vida=2.2,v=.6,cresce=.5,vy=.35}={})=>{for(let i=0;i<n&&Po;i++){const w=Math.random()*2*PI,q=r*Math.sqrt(Math.random());Po.nasce(o[0]+Math.cos(w)*q,o[1]+Math.random()*sy,o[2]+Math.sin(w)*q,Math.cos(w)*v,vy*(.4+Math.random()),Math.sin(w)*v,vida*(.6+.7*Math.random()),s*(.6+.7*Math.random()),cor[0],cor[1],cor[2],a*(.5+.7*Math.random()),2,cresce);}},
    brasaChao:(x,z,vida)=>F&&F.nasce(x,G.chao(x,z)+.05,z,0,0,0,vida*(.7+.5*Math.random()),.03+.05*Math.random(),3.2,.9,.12,1,3)});

  /* ================= CORRENTES ================= pontos com peso; os elos são cópias de uma malha só */
  const NC=5,NP=24,NE=40;let elos=null;const cor=A.cor=Array.from({length:NC},()=>({on:0,L:8,p:new Float32Array(NP*3),a:new Float32Array(NP*3),i:null,f:null,dorme:0}));
  A.estica=(k,a,b,L,barriga=.4)=>{const c=cor[k];c.on=1;c.L=L;c.dorme=0;for(let i=0;i<NP;i++){const t=i/(NP-1),o=i*3;c.p[o]=c.a[o]=mix(a.x,b.x,t);c.p[o+1]=c.a[o+1]=mix(a.y,b.y,t)-barriga*4*t*(1-t);c.p[o+2]=c.a[o+2]=mix(a.z,b.z,t);}return c;};
  const mE=new THREE.Matrix4(),qE=new THREE.Quaternion(),qR=new THREE.Quaternion(),vE=V(0,0,0),dE=V(0,0,0),um=V(1,1,1),cima=V(0,1,0);
  const correntes=dt=>{if(!elos)return;let n=0;const h=Math.min(dt,.033);for(const c of cor){if(!c.on)continue;const p=c.p,a=c.a,s=c.L/(NP-1);
      if(c.dorme<1.2){let mx=0;for(let i=0;i<NP;i++){const o=i*3;for(let k=0;k<3;k++){const v=(p[o+k]-a[o+k])*(p[o+1]<.08?.72:.992);a[o+k]=p[o+k];p[o+k]+=v-(k===1?9.8*h*h:0);mx=Math.max(mx,Math.abs(v));}if(c.puxa){p[o]+=c.puxa[0]*h*h*(i/NP);p[o+1]+=c.puxa[1]*h*h*(i/NP);p[o+2]+=c.puxa[2]*h*h*(i/NP);}}
        for(let j=0;j<14;j++){if(c.i){p[0]=c.i.x;p[1]=c.i.y;p[2]=c.i.z;}if(c.f){const o=(NP-1)*3;p[o]=c.f.x;p[o+1]=c.f.y;p[o+2]=c.f.z;}for(let i=0;i<NP-1;i++){const o=i*3,x=p[o+3]-p[o],y=p[o+4]-p[o+1],z=p[o+5]-p[o+2],d=H(x,y,z)||.001,e=(d-s)/d*.5;p[o]+=x*e;p[o+1]+=y*e;p[o+2]+=z*e;p[o+3]-=x*e;p[o+4]-=y*e;p[o+5]-=z*e;}
          for(let i=0;i<NP;i++){const o=i*3,g=H(p[o],p[o+2])<12?G.chao(p[o],p[o+2])+.05:.4;if(p[o+1]<g)p[o+1]=g;}}
        c.dorme=!c.i&&!c.f&&mx<.004?c.dorme+dt:0;}
      const m=Math.min(NE,Math.round(c.L/.30));for(let e=0;e<m;e++){const u=(e+.5)/m*(NP-1),i=Math.min(NP-2,u|0),t=u-i,o=i*3;vE.set(mix(p[o],p[o+3],t),mix(p[o+1],p[o+4],t),mix(p[o+2],p[o+5],t));dE.set(p[o+3]-p[o],p[o+4]-p[o+1],p[o+5]-p[o+2]).normalize();qE.setFromUnitVectors(cima,dE).multiply(qR.setFromAxisAngle(cima,(e%2)*PI/2+.2*Math.sin(e*3)));elos.setMatrixAt(n++,mE.compose(vE,qE,um));}}
    elos.count=n;elos.visible=n>0;elos.instanceMatrix.needsUpdate=true;};

  /* ================= ENTULHO QUE CAI ================= pedaços soltos com queda, quique e giro; param e ficam */
  const solto=[];const cheia=(g,a,l)=>{const n=g.attributes.position.count,A8=new Uint8Array(n*4),L=new Uint8Array(n*2);for(let i=0;i<n;i++)A8.set(a,i*4);g.setAttribute('aA',new THREE.BufferAttribute(A8,4,true));g.setAttribute('aL',new THREE.BufferAttribute(L.fill(l||0),2,true));return g;};
  A.cheia=cheia;let gP=null,gV=null,gQ=null;const geos=()=>{if(gP)return;gP=[0,1,2].map(s=>{const g=new THREE.IcosahedronGeometry(1,2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.72+.55*vn(x*1.3+s*7,z*1.3+y*1.7,s)+.2*vn(x*4,y*4+z*3,s+3);p.setXYZ(i,x*k,y*k*.8,z*k);}g.computeVertexNormals();return cheia(g,[120,0,150,190]);});gV=cheia(new THREE.BoxGeometry(1,1,1,1,1,1),[90,0,120,190]);gQ=cheia(new THREE.BoxGeometry(1,1,1),[150,0,60,210]);};
  A.pedra=(x,y,z,s,v=[0,0,0],o={})=>{geos();if(!A.M)return null;const m=new THREE.Mesh(o.viga?gV:o.lasca?gQ:gP[Math.random()*3|0],A.M[o.viga||o.lasca?'viga':'rocha']);m.userData.keep=true;m.castShadow=m.receiveShadow=true;if(o.viga||o.lasca)m.scale.set(...(o.viga||o.lasca));else m.scale.set(s,s*(.7+.5*Math.random()),s*(.8+.4*Math.random()));m.position.set(x,y,z);m.rotation.set(o.viga?0:Math.random()*6,o.giro??Math.random()*6,0);raiz.add(m);const e={m,s:o.viga||o.lasca?(o.viga||o.lasca)[1]*.5:s*.55,v:V(...v),w:V((Math.random()-.5)*4,(Math.random()-.5)*2,(Math.random()-.5)*(o.viga?1.5:4)),para:0,cai:o.cai};solto.push(e);if(solto.length>90){const k=solto.shift();raiz.remove(k.m);}return e;};
  const entulho=dt=>{const h=Math.min(dt,.033);for(const e of solto){if(e.para)continue;const p=e.m.position;e.v.y-=9.8*h;p.addScaledVector(e.v,h);e.m.rotation.x+=e.w.x*h;e.m.rotation.y+=e.w.y*h;e.m.rotation.z+=e.w.z*h;const g=G.chao(p.x,p.z)+e.s*.8;if(H(p.x,p.z)>12.2){e.v.x*=-.3;e.v.z*=-.3;p.multiplyScalar(1);const k=12.2/H(p.x,p.z);p.x*=k;p.z*=k;}
      if(p.y<g&&e.v.y<0){const f=-e.v.y;p.y=g;if(f>2){A.agua([p.x,.05,p.z],Math.min(40,8+e.s*60|0),{v:2+f*.45});if(e.s>.12)V8.som(Math.random()<.5?'rola':'splash',p.x+cx,p.z+cz,{v:Math.min(.7,e.s*1.3),rate:.75,ref:7});}if(e.cai){e.cai(p,f);e.cai=null;}e.v.y=f>1.6?f*.18:0;e.v.x*=.45;e.v.z*=.45;e.w.multiplyScalar(.35);if(f<=1.6&&H(e.v.x,e.v.z)<.25)e.para=1;}}};
  A.limpaSoltos=()=>{for(const e of solto)raiz.remove(e.m);solto.length=0;for(const c of cor)c.on=0;};
  /* coluna abaixo: o fuste some, os pedaços caem e ficam */
  let col=[];A.derruba=(i,quieto)=>{if(A.caidas.includes(i))return false;A.caidas.push(i);if(col[i])col[i].visible=false;const[x,z,r]=COL[i];
    for(let k=0;k<13;k++){const a=k*2.4,q=r*(k<8?.45:1.5),y=quieto?.2:.8+k*.45,e=A.pedra(x+Math.cos(a)*q,y,z+Math.sin(a)*q,r*(.62-.025*k)*(k%3?1:1.25),quieto?[0,0,0]:[-x*.10*Math.random(),0,-z*.10*Math.random()]);if(e&&quieto){e.m.position.y=G.chao(e.m.position.x,e.m.position.z)+.25*(k<5?2.4:1);e.para=1;}}
    for(const y of[.55,6.6]){const e=A.pedra(x,y,z,r*1.05);if(e){e.m.position.set(x,y===.55?.35:7.1,z);e.para=1;}}
    if(!quieto){A.po([x,1,z],34,{r:2,a:.34,s:1.5,sy:5,cor:[.17,.17,.17],vida:4,v:1.6});V8.som('rochedo',x+cx,z+cz,{v:1,rate:.7,ref:16,prio:2});camShake=Math.max(camShake,.7);}return true;};

  /* ================= ÁGUA ================= espelho a um terço da tela, refeito a cada dois quadros */
  let agua=null,alvo=null,meio=0,espelhando=false;const cE=new THREE.PerspectiveCamera(),dir=V(0,0,0),pl=new THREE.Plane(),pv=new THREE.Vector4(),qv=new THREE.Vector4(),YA=fy+G.AGUA,CAMADA=7;cE.layers.set(CAMADA);
  const espelho=()=>{const w=Math.max(200,renderer.domElement.width/3|0),h=Math.max(120,renderer.domElement.height/3|0);if(!alvo){alvo=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType});uAg.tR.value=alvo.texture;}else if(alvo.width!==w||alvo.height!==h)alvo.setSize(w,h);
    const p=camera.position,d=camera.getWorldDirection(dir);cE.fov=camera.fov;cE.aspect=camera.aspect;cE.near=camera.near;cE.far=60;cE.position.set(p.x,2*YA-p.y,p.z);cE.up.set(0,-1,0);cE.lookAt(p.x+d.x,2*YA-p.y-d.y,p.z+d.z);cE.updateProjectionMatrix();cE.updateMatrixWorld();uAg.uM.value.multiplyMatrices(cE.projectionMatrix,cE.matrixWorldInverse).multiply(raiz.matrixWorld);
    /* corta o que está abaixo da água pelo plano de perto, sem ligar recorte nos materiais */pl.set(cima,-(YA-.03)).applyMatrix4(cE.matrixWorldInverse);pv.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);const e=cE.projectionMatrix.elements;qv.set((Math.sign(pv.x)+e[8])/e[0],(Math.sign(pv.y)+e[9])/e[5],-1,(1+e[10])/e[14]);pv.multiplyScalar(2/pv.dot(qv));e[2]=pv.x;e[6]=pv.y;e[10]=pv.z+1;e[14]=pv.w;cE.projectionMatrixInverse.copy(cE.projectionMatrix).invert();
    espelhando=true;const _p=V8.poseAll;V8.poseAll=()=>{};const v=A.corpo?A.corpo.detalheAtual:0;if(A.corpo)A.corpo.detalhe(1);try{renderer.setRenderTarget(alvo);renderer.clear();renderer.render(scene,cE);}finally{renderer.setRenderTarget(null);if(A.corpo)A.corpo.detalhe(v);V8.poseAll=_p;espelhando=false;}};
  const noEspelho=o=>o.traverse(q=>{q.layers.enable(CAMADA);});A.noEspelho=noEspelho;

  /* ================= MONTAR ================= */
  let fase=0;const monta=A.monta=()=>{if(fase)return A.espera;fase=1;return A.espera=(async()=>{await C.monta();const P=await __pacote('gundar');if(!C.FT['pedra-c'])throw Error('sem fotos');
    const env=ambiente(),L=new THREE.TextureLoader(),TX={...C.FT};await Promise.all(['couro','feltro'].flatMap(a=>['c','n'].map(async b=>{const x=await L.loadAsync(P[a+'-'+b]);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=b==='c'?THREE.SRGBColorSpace:THREE.NoColorSpace;TX[a+'-'+b]=x;})));for(const b of'cn')TX['canhamo-'+b]=TX['feltro-'+b];
    const M=A.M={rocha:gruta('rocha',{esc:5.2,tri:1,ganho:1.45,sat:.32,tinta:[.97,1,1.06],rel:.9}),escoria:gruta('escoria',{foto:'terra',ganho:.5,sat:.3}),viga:gruta('viga',{ganho:.46,sat:.65,tinta:[1.05,.97,.9]}),ferro:gruta('ferro',{ganho:.55,sat:.4,metal:.35,rug:[.7,.4]}),bronze:gruta('bronze',{foto:'ferro',ganho:1.2,sat:.1,tinta:[1.1,.8,.5],metal:.3})};for(let i=0;i<4;i++)M['coluna'+i]=M.rocha;
    const q=await C.abre(P.camara,M,raiz);col=[0,1,2,3].map(i=>q.L.find(m=>m.name==='coluna'+i));A.caidas.forEach(i=>col[i]&&(col[i].visible=false));q.L.forEach(m=>{if(m.name==='rocha'||m.name==='escoria')m.castShadow=false;});
    /* a boca da galeria fica no salão do veio */const bo=await C.abre(P.boca,C.materiais(C.minaU,5.2),A.boca);bo.L.forEach(m=>{m.matrixAutoUpdate=false;});
    const bin=atob(P.corpo),by=new Uint8Array(bin.length);for(let i=0;i<by.length;i++)by[i]=bin.charCodeAt(i);const corpo=G.gundarPronto(TX,await G.desempacota(by));corpo.detalheAtual=0;corpo.g.scale.setScalar(G.TAM);corpo.g.traverse(o=>{o.userData.keep=true;if(o.material&&o.name!=='sombra'){o.material.envMap=env;o.material.userData.v8a=true;}});raiz.add(corpo.g);A.corpo=corpo;
    F=new Lote(1500,new THREE.MeshBasicMaterial({map:bola(),vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}),5);Po=new Lote(260,new THREE.MeshBasicMaterial({map:nuvem(),vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false}),4);
    {const g=new THREE.TorusGeometry(.145,.043,5,10);g.scale(.72,1.25,1);elos=new THREE.InstancedMesh(cheia(g,[150,0,90,190]),M.ferro,NC*NE);elos.frustumCulled=false;elos.castShadow=true;elos.receiveShadow=true;elos.count=0;elos.userData.keep=true;raiz.add(elos);}
    {const n=90,g=new THREE.PlaneGeometry(27,27,n,n);g.rotateX(-PI/2);const p=g.attributes.position,f=new Float32Array(p.count);for(let i=0;i<p.count;i++){p.setY(i,G.AGUA);f[i]=G.AGUA-G.chao(p.getX(i),p.getZ(i));}g.setAttribute('fundo',new THREE.BufferAttribute(f,1));agua=new THREE.Mesh(g,G.matAgua());agua.renderOrder=1;agua.userData.keep=true;}
    noEspelho(raiz);raiz.add(agua);for(const m of[F.m,Po.m])m.layers.disable(CAMADA);
    A.pronta=true;if(A.aoMontar)A.aoMontar();})().catch(e=>{console.error('Câmara esquecida',e);fase=0;A.erro=1;});};
  A.boca=new THREE.Group();A.boca.userData.keep=true;
  V8.obras.push({zona:Z,perto:()=>true,monta:()=>monta(),pronta:()=>A.pronta||!!A.erro});

  /* ================= CADA QUADRO ================= */
  const veu=document.getElementById('dark');let tt=0,ligada=false,guardou=[],fio=0;const lc=V(0,0,0);
  const liga=on=>{if(on===ligada)return;ligada=on;raiz.visible=on;if(on){guardou=[[scene,'environment',scene.environment]];scene.environment=null;/* quem é de metal traz o seu */scene.traverse(o=>{if(!o.isLight)return;o.layers.enable(CAMADA);if(o.userData.pool&&o.parent===scene){guardou.push([o,'visible',o.visible]);o.visible=false;}else if(o.castShadow&&o!==forja&&o!==chave){guardou.push([o.shadow,'autoUpdate',o.shadow.autoUpdate]);o.shadow.autoUpdate=false;}});noEspelho(P.g);}else for(const[o,k,v]of guardou)o[k]=v;};
  A.quadro=dt=>{/* antes de desenhar, com a câmera já no lugar */
    const T=U.t.value=G.U.t.value=tt+=dt;raiz.worldToLocal(lc.setFromMatrixPosition(camera.matrixWorld));cam.copy(lc);U.cam.value.copy(lc);uAg.uCam.value.copy(lc);eX.set(1,0,0).applyQuaternion(camera.quaternion);eY.set(0,1,0).applyQuaternion(camera.quaternion);
    hemi.color.setHex(0x4a5c70);hemi.groundColor.setHex(0x120d09);hemi.intensity=.95;scene.fog.color.setHex(0x05080b);scene.background.setHex(0x020303);scene.fog.density=.026;renderer.toneMappingExposure=1.75;if(veu)veu.style.opacity=.04;/* o breu daqui é luz de verdade, não véu na tela */
    /* a luz de quem joga, copiada da vaga que o jogo lhe daria */playerLight.getWorldPosition(vE);tocha.position.set(vE.x-cx,vE.y-fy,vE.z-cz);tocha.color.copy(playerLight.color);tocha.distance=playerLight.distance||18;tocha.intensity=playerLight.intensity;/* sem tocha, só o bastante para a silhueta de quem joga não virar um buraco */if(tocha.intensity<.5){const p=player.pos;tocha.position.set(p.x-cx-Math.sin(camYaw)*2.2,player.pos.y+3.4,p.z-cz-Math.cos(camYaw)*2.2);tocha.color.setHex(0x9db4ca);tocha.distance=6;tocha.intensity=7;}
    const g=A.corpo;if(g){const b=A.brasa,o=A.anima.forno();o.x-=cx;o.y-=fy;o.z-=cz;G.calor.value=.05+Math.min(1,b*3)*.65+.35*b;halo.position.copy(o);halo.intensity=3.4*b;forja.position.copy(o);dE.set(0,-.35,1).applyQuaternion(g.rotDe('peito')).applyQuaternion(g.g.quaternion);forja.target.position.copy(o).addScaledVector(dE,3);forja.target.updateMatrixWorld();forja.intensity=40*b*(.93+.07*Math.sin(T*11)*Math.sin(T*7.3));
      chave.position.set(2.0,12.4,-4.0);chave.intensity+=((G.luta.est==='morto'?170:380)-chave.intensity)*Math.min(1,dt*.5);chave.target.position.set(g.g.position.x,1.5,g.g.position.z+.6);chave.target.updateMatrixWorld();G.amb.a.value.setRGB(.12,.10,.088);G.amb.b.value.setRGB(.115,.155,.20);uAg.uLz.value.copy(o);uAg.uLi.value=9*b;if(b>.2&&Math.random()<dt*14*b)A.sobe(o.toArray(),1,3+b);
      const d=H(o.x-lc.x,o.z-lc.z);g.detalheAtual=d>13?1:0;g.detalhe(g.detalheAtual);}
    if(F){correntes(dt);entulho(dt);F.anda(dt);Po.anda(dt);
      /* goteiras: risco na queda, coroa quando bate */G.GOTAS.forEach((o,i)=>{const q=G.gota(o,T),u=uAg.uG.value[i],an=u.z;u.set(o[0],o[1],q.bateu??99,1);if(q.bateu===undefined){const d=.0045*Math.max(1,H(o[0]-lc.x,o[1]-lc.z)/7);F.quad(o[0],q.y,o[1],eX.x*d,eX.y*d,eX.z*d,0,.03+q.v*.014,0,.42,.50,.58,1);}else if(an>50||an>q.bateu){jato([o[0],.03,o[1]],7,{v:1.7,sobe:1,vida:.5,esp:.006,cor:[.40,.46,.52]});if(Math.random()<.5)V8.som('gota',o[0]+cx,o[1]+cz,{v:.3,ref:4});}});
      for(let i=0;i<34;i++){const k=(T*.9+i*.6180339)%1,y=12.2-12.2*k*k,x=2.2+.35*(((i*.7548)%1)-.5),z=-3.4+.3*(((i*.5698)%1)-.5);F.quad(x,y,z,eX.x*.006,eX.y*.006,eX.z*.006,0,.05+.28*k,0,.20,.25,.30,1);}
      if((fio-=dt)<0){fio=.55;A.po([0,.1,-2],1,{r:8,a:.05,s:2.4,sy:.6,cor:[.075,.095,.115],vida:8,v:.1,cresce:.05,vy:.03});}
      F.manda();Po.manda();}
    uAg.uGo.value.z=uAg.uGo.value.z<0?-1:uAg.uGo.value.z+dt>2.5?-1:uAg.uGo.value.z+dt;
    scene.updateMatrixWorld();renderer.shadowMap.needsUpdate=true;meio^=1;(meio?forja:chave).shadow.needsUpdate=true;if(primeiro){primeiro=0;forja.shadow.needsUpdate=chave.shadow.needsUpdate=true;}
    if(agua&&(meio||!alvo)&&!A.semEspelho)espelho();};
  let primeiro=1;const _sh=V8.tickShadow;let ut=performance.now();V8.tickShadow=()=>{if(espelhando)return;_sh();const n=performance.now(),dt=Math.min(.05,(n-ut)/1000);ut=n;const on=dentro()&&A.pronta;liga(on);if(on)A.quadro(V8.pausa?0:dt);};
}
