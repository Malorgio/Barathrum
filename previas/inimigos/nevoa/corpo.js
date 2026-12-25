/* O que Anda na Névoa. Quatro pernas finas que terminam em mão de gente, tronco pequeno, sem rosto: onde seria a cara há uma pele esticada, um tambor, com que ele escuta o chão.
   Metros reais; ele olha para +z. Tudo é escultura do projeto, por campo de distância, com anatomia de braço, mão e costela de gente. */
import {THREE,V,Corpo,cone,ovo,leva,doisOssos,eul,vn,fb,ss,mix,clamp} from '../../chefes/corpo.js';import {ESC} from '../../ferrugal/trecho/kit.js';
Object.assign(ESC,{pele:1,haste:1,ferro:1});
const PI=Math.PI,G=PI/180,q2=Math.SQRT1_2,H=Math.hypot,{abs,max,min,sin,cos}=Math;
/* perna: nome, quadril, giro da mão, para onde o joelho dobra */
export const PERNAS=[['FE',.31,.50,24,-1,3],['FD',-.31,.50,-19,-1,11],['TE',.27,-.60,38,1,23],['TD',-.27,-.60,-44,1,37]].map(([n,x,z,g,s,k])=>({n,x,z,g,s,k,polo:V(Math.sign(x)*.55,.75,s*.85),p0:V(Math.sign(x)*.55,0,s*.85).normalize()}));
const yQ=4.72,yJ=2.92,yT=1.12,yP=.50;
const o={bacia:[null,[0,4.82,-.50]],lomba:['bacia',[0,4.86,-.20]],peito:['lomba',[0,4.86,.10]],nuca:['peito',[0,4.96,.66]],nuca2:['nuca',[0,5.00,1.00]],cabeca:['nuca2',[0,4.95,1.34]]};
for(const p of PERNAS){const f=p.n[0]==='F'?'peito':'bacia';o['coxa'+p.n]=[f,[p.x,yQ,p.z]];o['canela'+p.n]=['coxa'+p.n,[p.x,yJ,p.z]];o['tarso'+p.n]=['canela'+p.n,[p.x,yT,p.z]];o['mao'+p.n]=['tarso'+p.n,[p.x,yP,p.z]];o['dedos'+p.n]=['mao'+p.n,[p.x+sin(p.g*G)*.05,.25,p.z+cos(p.g*G)*.05]];}
export const OSSOS=o;
/* ---- perna ---- osso por baixo, músculo seco em cima, tendão solto atrás: é a silhueta que interessa */
const perna=p=>{const L=[],{x,z,s,n}=p,A='coxa'+n,B='canela'+n,C='tarso'+n,D='mao'+n,sx=Math.sign(x),b=-s,j=k=>(vn(k*3.1+p.k,p.k*.7,3)-.5),f=(o,F,k=.05)=>L.push({b:o,f:F,k,m:'pele'}),P=(dx,y,dz)=>[x+dx,y,z+dz];
  f(A,cone(P(0,yQ,0),P(0,yJ+.05,0),.070,.046),.06);f(A,ovo(P(sx*.022,4.42,s*.026),[.064,.38,.076]),.08);f(A,ovo(P(-sx*.03,4.20,b*.045),[.044,.44,.050]),.04);f(A,ovo(P(sx*.045,3.72,s*.035),[.029,.40,.034],[0,0,.05*sx]),.035);f(A,ovo(P(-sx*.012,3.55,s*.055),[.025,.44,.028]),.025);
  f(A,cone(P(sx*.055,4.0,b*.05),P(sx*.052,yJ-.10,b*.055),.012,.013),.028);f(A,cone(P(-sx*.045,3.9,b*.06),P(-sx*.05,yJ-.08,b*.05),.011,.013),.028);
  /* joelho: grande demais para a perna, com a rótula saltada */
  f(B,ovo(P(sx*.044,yJ,0),[.050,.078,.066]),.045);f(A,ovo(P(-sx*.044,yJ+.03,0),[.050,.080,.064]),.045);f(B,ovo(P(0,yJ+.035,s*.068),[.042,.060,.028]),.032);f(B,cone(P(0,yJ,s*.066),P(0,yJ-.26,s*.044),.018,.012),.03);
  f(B,cone(P(0,yJ,0),P(0,yT+.05,0),.050,.036),.05);f(B,ovo(P(sx*.012,2.50,b*.042),[.040,.33,.042]),.04);f(B,ovo(P(-sx*.022,2.36,b*.030),[.030,.36,.032]),.03);f(B,cone(P(sx*.004,2.72,s*.044),P(-sx*.012,1.30,s*.030),.015,.012),.022);
  /* tendão de Aquiles: descola da canela e deixa ver o vão */
  f(B,cone(P(0,2.10,b*.050),P(0,1.62,b*.086),.020,.0135),.02);f(B,cone(P(0,1.62,b*.086),P(0,yT-.01,b*.088),.0135,.021),.02);f(B,cone(P(sx*.030,2.0,s*.012),P(sx*.052,yT+.02,s*.01),.010,.012),.022);
  /* tornozelo: nó de osso, dois maléolos, calcanhar para trás */
  f(C,ovo(P(0,yT,0),[.062,.070,.062]),.04);f(B,ovo(P(sx*.058,yT+.022,.004),[.026,.036,.030]),.028);f(B,ovo(P(-sx*.056,yT+.040,.004),[.026,.036,.030]),.028);f(C,ovo(P(0,yT-.022,b*.070),[.038,.048,.036]),.035);
  const g=p.g*G,fx=sin(g),fz=cos(g),W=(w,y,h)=>[x+fz*w+fx*h,y,z-fx*w+fz*h];
  f(C,cone(P(0,yT,0),W(0,yP+.03,0),.046,.046),.05);
  /* mão: ossos do metacarpo em leque, nós saltados, dedos compridos em arco que tocam o chão com a ponta */
  const F='dedos'+n,lx=sx;f(D,ovo(W(0,yP-.01,-.004),[.056,.075,.038],[0,g,0]),.05);f(D,ovo(W(0,.36,.004),[.078,.110,.024],[0,g,0]),.05);
  const osso=(P,b,r,k=.022)=>{for(let i=0;i<P.length-1;i++){f(b[i],cone(W(...P[i]),W(...P[i+1]),r[i],r[i]*.82),k);const c=W(...P[i+1]);if(i<P.length-2)f(b[i+1],ovo(c,[r[i]*1.28,r[i]*1.22,r[i]*1.28]),.018);}};
  [[-.088,.92,-.05],[-.030,1.06,-.01],[.030,1.0,.02],[.084,.80,.10]].forEach(([w,c,a],i)=>{w*=lx;const y=j(i+5)*.02,q=t=>w*(1+.62*t)+lx*a*t,K=[w*1.12,.252+y-abs(w)*.18,.050];
    osso([[w*.48,yP-.03,.012],K,[q(.45),.226+y,.050+.165*c],[q(.80),.110,.050+.275*c],[q(1),.020,.050+.330*c]],[D,F,F,F],[.0175,.0190,.0158,.0128]);
    f(F,cone(W(q(1)-.0,.030,.050+.318*c),W(q(1.04),.006,.050+.368*c),.0095,.0035),.012);f(D,cone(W(w*.45,yP-.02,.036),W(w*1.05,.275+y,.066),.0072,.0068),.014);});
  for(const w of[-.058,0,.057])f(F,ovo(W(w*lx*1.1,.225,.052),[.022,.030,.013],[0,g,0]),.03);
  osso([[-.030*lx,yP-.02,-.004],[-.125*lx,.325,.020],[-.185*lx,.175,.075],[-.222*lx,.020,.125]],[D,D,D],[.0215,.0195,.0155]);f(D,cone(W(-.220*lx,.030,.120),W(-.232*lx,.006,.160),.0105,.004),.012);f(D,ovo(W(-.070*lx,.375,.004),[.038,.075,.020],[0,g,.55*lx*.0]),.04);
  return L;};
/* ---- tronco ---- caixa de costelas de gente, esvaziada, virada para baixo */
const tronco=()=>{const L=[],f=(b,F,k=.06)=>L.push({b,f:F,k,m:'pele'});
  const cz=.22,cy=4.70,a=.235,h=.315;f('peito',ovo([0,cy,cz],[a,h,.50]),.06);f('lomba',cone([0,4.86,-.05],[0,4.88,-.46],.125,.115),.12);f('lomba',ovo([0,4.74,-.20],[.12,.10,.24]),.10);
  for(let i=0;i<10;i++){const z=.62-.093*i,u=(z-cz)/.52,r=Math.sqrt(max(.06,1-u*u)),A=a*r+.018,B=h*r+.014,m=i>6?.62:.94;for(const s of[-1,1]){let q=null;for(let k=0;k<=9;k++){const t=k/9*m,g=PI*t,v=[s*sin(g)*A,cy+cos(g)*B,z-.16*sin(g*.5)-.03*t];if(q)f('peito',cone(q,v,.0155-.003*t,.0155-.003*t),.022);q=v;}}}
  f('peito',cone([0,cy-h-.005,.50],[0,cy-h*.92,-.05],.022,.014),.04);
  /* espinhaço: apófises altas nos ombros */
  for(let i=0;i<17;i++){const z=.70-i*.088,b=z>.0?'peito':z>-.35?'lomba':'bacia',y=5.00-.035*ss(.1,-.5,z)+.02*sin(i*2.3),al=.050+.060*Math.exp(-((z-.42)**2)/.03);f(b,cone([0,y-.03,z],[.006*sin(i*3.7),y+al,z-.035],.030,.0125),.030);for(const s of[-1,1])f(b,cone([s*.02,y-.01,z],[s*.070,y-.020,z-.01],.016,.013),.03);}
  for(const s of[-1,1]){f('peito',cone([s*.085,5.04,.42],[s*.31,yQ+.03,.50],.050,.082),.09);f('peito',cone([s*.075,5.07,.50],[s*.30,yQ+.05,.53],.014,.022),.03);f('peito',ovo([s*.15,4.96,.34],[.045,.15,.19],[.2,0,s*.75]),.05);f('peito',cone([s*.30,yQ-.02,.52],[s*.05,4.55,.62],.030,.030),.07);
    f('bacia',cone([s*.06,4.90,-.52],[s*.27,yQ+.03,-.60],.080,.082),.09);f('bacia',cone([s*.06,4.97,-.34],[s*.21,4.96,-.42],.024,.032),.045);f('bacia',cone([s*.21,4.96,-.42],[s*.22,4.80,-.60],.032,.030),.045);f('bacia',cone([s*.05,4.74,-.76],[s*.16,4.68,-.68],.034,.034),.06);}
  f('bacia',cone([0,4.92,-.62],[0,4.78,-.84],.045,.022),.07);
  /* pescoço de tendões */
  f('nuca',cone([0,4.88,.60],[0,4.95,1.02],.090,.060),.09);f('nuca2',cone([0,4.95,1.00],[0,4.91,1.40],.060,.066),.06);for(let i=0;i<7;i++){const t=i/6,z=mix(.72,1.30,t);f(t<.5?'nuca':'nuca2',cone([0,4.98,z],[0,5.035+.012*sin(i*2),z-.03],.028,.012),.03);}
  for(const s of[-1,1]){f('nuca',cone([s*.12,4.74,.66],[s*.062,4.90,1.10],.017,.012),.028);f('nuca2',cone([s*.062,4.90,1.10],[s*.100,4.87,1.42],.012,.018),.026);f('nuca',cone([s*.055,4.66,.68],[s*.030,4.86,1.12],.014,.014),.03);f('nuca2',cone([s*.030,4.86,1.12],[s*.03,4.76,1.46],.014,.012),.03);}
  /* cabeça: crânio, arco da face, queixo por baixo da pele; no meio, o tambor */
  const X=0,Y=4.86,Z=1.52;f('cabeca',ovo([X,Y+.035,Z-.03],[.158,.176,.215]),.05);f('cabeca',ovo([X,Y-.10,Z+.055],[.112,.145,.105]),.08);
  const N=22,aro=k=>{const g=k/N*2*PI;return[sin(g)*(.122-.030*max(0,-cos(g))),Y-.030+cos(g)*.185,Z+.150-.055*abs(sin(g))-.012*cos(g)];};for(let k=0;k<N;k++)f('cabeca',cone(aro(k),aro(k+1),.0175,.0175),.028);
  for(const s of[-1,1]){f('cabeca',cone([s*.125,Y-.02,Z+.10],[s*.150,Y-.015,Z-.03],.017,.014),.03);f('cabeca',cone([s*.090,Y-.17,Z+.095],[s*.128,Y-.085,Z-.045],.018,.022),.035);L.push({b:'cabeca',menos:1,f:ovo([s*.178,Y+.045,Z+.055],[.032,.055,.055]),k:.05});}
  L.push({b:'cabeca',menos:1,f:ovo([0,Y-.035,Z+.250],[.112,.160,.125]),k:.03});
  return L;};
const tambor=(x,y,z)=>{const u=x/.112,v=(y-4.825)/.160;return z>1.56?ss(1.05,.55,H(u,v)):0;};
/* pele que já foi maior que o corpo: ruga funda nas juntas, fibra ao comprido */
const relevo=(x,y,z)=>{const J=Math.exp(-((y-yJ)**2)/.016)+Math.exp(-((y-yT)**2)/.010)+.5*ss(4.3,4.8,y);return .0055*(vn(x*21+3,y*17+z*13,5)-.5)*(1+J)+.0045*J*sin(y*120+vn(x*18,z*18,2)*9)*.5;};
/* ===== trapos ===== pele que soltou e cabelo comprido: corda de pontos, com peso e vento */
export class Trapos{
  constructor(tex,U){this.f=[];const A=(b,p,l,w,n=8)=>this.f.push({b,p,l,w,n});let k=1;const r=()=>{k=(k*16807)%2147483647;return k/2147483647;};
    for(let i=0;i<9;i++)A('peito',[(r()-.5)*.30,4.40+.05*r(),.42-i*.075],.30+.55*r(),.030+.055*r());for(let i=0;i<6;i++)A('lomba',[(r()-.5)*.18,4.66,-.02-i*.07],.35+.60*r(),.035+.055*r());for(let i=0;i<4;i++)A('bacia',[(r()-.5)*.22,4.70,-.55-r()*.2],.35+.4*r(),.03+.05*r());
    for(const p of PERNAS){for(let i=0;i<4;i++)A('coxa'+p.n,[p.x+(r()-.5)*.10,4.25-i*.30,p.z-p.s*.085],.16+.34*r(),.022+.040*r(),6);for(let i=0;i<2;i++)A('canela'+p.n,[p.x+(r()-.5)*.06,2.75-i*.35,p.z-p.s*.07],.12+.24*r(),.018+.028*r(),5);}
    for(let i=0;i<54;i++){const u=r(),s=r()<.5?-1:1;A('cabeca',[s*(.05+.09*r()),5.02-.05*r(),1.36+.16*u],.45+.65*r(),.0060,9);}for(let i=0;i<34;i++){const z=.75+.5*r();A(z<1?'nuca':'nuca2',[(r()-.5)*.05,5.03,z],.35+.55*r(),.0055,8);}
    let nv=0;const I=[],Q=[],Cc=[];for(const f of this.f){f.i=nv;f.P=[];f.O=[];f.s=f.l/(f.n-1);f.v=r()*9;const ca=f.w<.01;for(let j=0;j<f.n;j++){f.P.push(V(...f.p).add(V(0,-j*f.s,0)));f.O.push(f.P[j].clone());for(const s of[0,1]){Q.push(s*f.w*4+f.v,j*f.s*3);const c=ca?.05:1;Cc.push(c,c*.92,c*.8);}if(j<f.n-1){const a=nv+j*2;I.push(a,a+2,a+1,a+1,a+2,a+3);}}nv+=f.n*2;}
    const g=this.g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(nv*3),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(nv*3),3));g.setAttribute('uv',new THREE.Float32BufferAttribute(Q,2));g.setAttribute('color',new THREE.Float32BufferAttribute(Cc,3));g.setIndex(I);
    const m=new THREE.MeshStandardMaterial({map:tex.c,normalMap:tex.n,color:0xb9a68c,roughness:.72,side:THREE.DoubleSide,vertexColors:true});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uNev:U.nev,uDens:U.dens});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vM;').replace('#include <begin_vertex>','#include <begin_vertex>\nvM=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vM;uniform vec3 uNev;uniform float uDens;').replace('#include <fog_fragment>','{float ff=1.-exp(-length(vM-cameraPosition)*uDens);gl_FragColor.rgb=mix(gl_FragColor.rgb,uNev,ff*ff*.35+ff*.65);}');};
    this.m=new THREE.Mesh(g,m);this.m.frustumCulled=false;this.m.castShadow=this.m.receiveShadow=true;this.t=0;}
  raiz(C,f){return C.ponto(f.b,f.p).applyMatrix4(C.g.matrixWorld);}
  poe(C){for(const f of this.f){const r=this.raiz(C,f);f.P.forEach((p,j)=>{p.copy(r);p.y=max(.02,p.y-j*f.s);f.O[j].copy(p);});}this.anda(C,0);}
  anda(C,dt){this.t+=dt;const t=this.t,A=this.g.attributes.position.array,d=V(0,0,0);let k=0;const h=min(dt,.034),g2=9.8*h*h;for(const f of this.f){const r=this.raiz(C,f),n=f.n;if(h>0)for(let j=1;j<n;j++){const p=f.P[j],o=f.O[j],vx=(p.x-o.x)*.945,vy=(p.y-o.y)*.945,vz=(p.z-o.z)*.945;o.copy(p);const v=(sin(t*1.1+f.v+p.y)+.6*sin(t*2.7+f.v*2))*1.3*h*h;p.x+=vx+v+.5*h*h;p.y+=vy-g2;p.z+=vz+v*.5;}
      f.P[0].copy(r);for(let q=0;q<4;q++)for(let j=1;j<n;j++){const a=f.P[j-1],b=f.P[j];d.copy(b).sub(a);const l=d.length()||1e-6,e=(l-f.s)/l;if(j===1)b.addScaledVector(d,-e);else{a.addScaledVector(d,e*.5);b.addScaledVector(d,-e*.5);}if(b.y<.015)b.y=.015;}f.P[0].copy(r);
      const ca=f.w<.01,cx=cos(f.v),cz=sin(f.v);for(let j=0;j<n;j++){const u=j/(n-1),w=f.w*(ca?1-u*.7:(1-u*.88)*(.95+.22*sin(j*1.3+f.v*5)))*.5,p=f.P[j];A[k++]=p.x-cx*w;A[k++]=p.y;A[k++]=p.z-cz*w;A[k++]=p.x+cx*w;A[k++]=p.y;A[k++]=p.z+cz*w;}}
    this.g.attributes.position.needsUpdate=true;this.g.computeVertexNormals();}
}
/* arquivo pronto: a escultura leva 27 s, então a oficina (montar.html) grava e a prévia só lê */
const gz=async(b,m)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new m('gzip'))).arrayBuffer());
export const guarda=async C=>{const h=[],B=[];let z=0;const bota=a=>{const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);B.push(u);const i=z;z+=u.length;const f=(4-z%4)%4;if(f){B.push(new Uint8Array(f));z+=f;}return[i,a.length];};
  /* os quatro pesos têm de somar 255: a 5 m do chão, 1 a mais levanta o ponto 2 cm */const soma=q=>{for(let i=0;i<q.length;i+=4)q[i]=255-q[i+1]-q[i+2]-q[i+3];return q;};
  for(const m of C.malhas){const g=m.geometry.attributes,p=g.position.array,n=p.length/3,mi=[9,9,9],mx=[-9,-9,-9];for(let i=0;i<p.length;i++){mi[i%3]=min(mi[i%3],p[i]);mx[i%3]=max(mx[i%3],p[i]);}const s=Math.max(...mx.map((v,i)=>v-mi[i]))/65535,Q=k=>Uint8Array.from(k,v=>Math.round(clamp(v,0,1)*255));
    h.push({mat:m.name,mi,s,P:bota(Uint16Array.from(p,(v,i)=>Math.round((v-mi[i%3])/s))),N:bota(Int8Array.from(g.normal.array,v=>Math.round(v*127))),S:bota(Uint8Array.from(g.skinIndex.array)),W:bota(soma(Q(g.skinWeight.array))),C:bota(Q(Array.from(g.aC.array,(v,i)=>i%4?v:v*.5))),I:bota(Uint32Array.from(m.geometry.index.array))});}
  const t=new TextEncoder().encode(JSON.stringify(h)),o=new Uint8Array(4+t.length+z);new DataView(o.buffer).setUint32(0,t.length,true);o.set(t,4);let q=4+t.length;for(const b of B){o.set(b,q);q+=b.length;}return gz(o,CompressionStream);};
export const pronto=async M=>{const C=new Corpo(OSSOS),r=await fetch(new URL('pronto/corpo.bin',import.meta.url));if(!r.ok)throw Error('corpo.bin '+r.status);let b=new Uint8Array(await r.arrayBuffer());if(b[0]===31)b=await gz(b,DecompressionStream);const n=new DataView(b.buffer).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))),z=4+n,L=(T,[i,l])=>new T(b.slice(z+i,z+i+l*T.BYTES_PER_ELEMENT).buffer);C.tri=0;C.malhas=[];
  for(const p of h){const g=new THREE.BufferGeometry(),q=L(Uint16Array,p.P),P=new Float32Array(q.length);for(let i=0;i<q.length;i++)P[i]=p.mi[i%3]+q[i]*p.s;const c=L(Uint8Array,p.C),K=new Float32Array(c.length);for(let i=0;i<c.length;i++)K[i]=c[i]/255*(i%4?1:2);
    g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(L(Int8Array,p.N),3,true));g.setAttribute('skinIndex',new THREE.BufferAttribute(L(Uint8Array,p.S),4));g.setAttribute('skinWeight',new THREE.BufferAttribute(L(Uint8Array,p.W),4,true));g.setAttribute('aC',new THREE.BufferAttribute(K,4));g.setIndex(new THREE.BufferAttribute(L(Uint32Array,p.I),1));
    const m=new THREE.SkinnedMesh(g,M[p.mat]);m.name=p.mat;m.bind(C.esq,new THREE.Matrix4());m.frustumCulled=false;m.castShadow=m.receiveShadow=true;C.g.add(m);C.malhas.push(m);C.tri+=p.I[1]/3;}polos(C);return C;};
const polos=C=>{for(const n in OSSOS)C.polos[n]=V(0,0,1);for(const p of PERNAS)C.polos['coxa'+p.n]=p.p0;};
export const faz=async(M)=>{const C=new Corpo(OSSOS),PL=PERNAS.map(perna);
  C.esculpe({L:[...tronco(),...PL.flat()],a:[-.55,.62,-1.0],b:[.55,5.25,1.80],st:.0102,mole:.032,alcance:.13,relevo:(x,y,z)=>relevo(x,y,z)*(1-.9*tambor(x,y,z)),calor:tambor});
  /* as mãos têm osso fino: malha com o dobro do detalhe, encaixada no mesmo campo */
  PERNAS.forEach((p,i)=>{const h=sin(p.g*G)*.16,w=cos(p.g*G)*.16;C.esculpe({L:PL[i].filter(q=>/^(canela|tarso|mao|dedos)/.test(q.b)),a:[p.x+h-.34,-.02,p.z+w-.30],b:[p.x+h+.34,.66,p.z+w+.36],st:.0062,mole:.016,alcance:.13,relevo:(x,y,z)=>relevo(x,y,z)*mix(.45,1,ss(.46,.60,y))});});
  /* na borda de cada volume o campo acaba e a normal vira para baixo: ali a perna é um tubo em pé, então basta zerar o y */
  {const b=C.cesto('pele');for(let i=0;i<b.n;i++){const y=b.P[i*3+1];if(y>.605&&y<.675){const l=H(b.N[i*3],b.N[i*3+2])||1;b.N[i*3]/=l;b.N[i*3+1]=0;b.N[i*3+2]/=l;}}}
  /* o que tentaram contra ele: hastes velhas, uma ponta de lança */
  const haste=(b,p,d,l,r,pt)=>C.peca(b,q=>{const D=V(...d).normalize(),a=V(...p).addScaledVector(D,-.05),e=V(...p).addScaledVector(D,l);q.viga(a.toArray(),e.toArray(),r,r,{tom:.75,tosco:.002});if(pt)q.viga(a.toArray(),V(...p).addScaledVector(D,.07).toArray(),r*1.6,r*1.6,{tom:.4});});
  haste('peito',[.20,4.86,.10],[.8,.55,-.35],.52,.013,1);haste('peito',[-.215,4.66,.36],[-.9,.15,.1],.34,.012,1);haste('coxaTE',[.33,4.05,-.62],[.8,.35,-.5],.75,.024,1);haste('bacia',[-.10,4.96,-.55],[-.35,.9,-.4],.30,.011,1);
  polos(C);
  C.fecha(M);C.tri|=0;return C;};
/* ===== pose =====  y,x,z do quadril; b,l,p,n,n2,c = giros em graus; F[perna] = {p:[x,y,z] do pulso no chão, a: mão levanta o calcanhar, d: dedos, k: quanto o tarso aponta para o quadril} */
const E=(a)=>eul(a[0]*G,a[1]*G,a[2]*G),D0=V(0,-1,0);
export const poseN=(C,p)=>{C.zera();C.raiz=V(p.r[0],OSSOS.bacia[1][1]+p.r[1],OSSOS.bacia[1][2]+p.r[2]);const q=E(p.b);C.gira('bacia',q.clone());for(const[n,k]of[['lomba','l'],['peito','p'],['nuca','n'],['nuca2','n2'],['cabeca','c']]){q.multiply(E(p[k]));C.gira(n,q.clone());}
  const sobra=[];for(const P of PERNAS){const f=p.F[P.n],qm=eul((f.a||0)*G,((f.g||0)+P.g)*G,0).multiply(eul(0,P.g*G,0).invert()),W=V(...f.p).add(V(0,yP,0).applyQuaternion(qm)),h=C.junta('coxa'+P.n),u=h.clone().sub(W).normalize().multiplyScalar(f.k??.6).add(V(0,1-(f.k??.6),0)).normalize(),A=W.clone().addScaledVector(u,yT-yP);
    const polo=P.polo.clone().applyAxisAngle(V(0,1,0),(p.b[1])*G),r=doisOssos(C,'coxa'+P.n,'canela'+P.n,'tarso'+P.n,A,polo);sobra.push(r.folga);const pp=polo.clone().addScaledVector(u,-polo.dot(u)).normalize();C.gira('tarso'+P.n,leva(D0,P.p0,W.clone().sub(r.E),pp));C.gira('mao'+P.n,qm);C.gira('dedos'+P.n,eul((f.g||0)*0,((f.g||0))*G,0).multiply(eul(0,P.g*G,0).multiply(eul((f.d||0)*G,0,0)).multiply(eul(0,-P.g*G,0))));}
  C.aplica();return Math.max(...sobra);};
