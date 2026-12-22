/* Derradeira, fase 1: materiais e peças da prévia (fora do jogo). x = u, z = −v, y = altura do jogo. */
import * as THREE from '../../three.module.js';
import {base,ss,mix} from './relevo.js';
export {THREE};
let sem=5501;export const R=()=>{sem=(sem*16807)%2147483647;return(sem-1)/2147483646;},r_=(a,b)=>a+(b-a)*R();
const h2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);};
export const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return(h2(i,j)*(1-u)+h2(i+1,j)*u)*(1-v)+(h2(i,j+1)*(1-u)+h2(i+1,j+1)*u)*v;};
export const fbm=(x,y,o=4)=>{let a=.5,s=0,n=0;for(let i=0;i<o;i++){s+=a*noise(x,y);n+=a;x=x*2.03+17.1;y=y*2.03+9.2;a*=.5;}return s/n;};
/* ---- névoa com altura: pesa na baixada e afina no alto ---- */
export const NEV={d:{value:.0042},b:{value:.085},y0:{value:50},cor:{value:new THREE.Color(.42,.47,.52)}};
THREE.ShaderChunk.fog_pars_vertex='#ifdef USE_FOG\nvarying vec3 vFW;\n#endif';
THREE.ShaderChunk.fog_vertex='#ifdef USE_FOG\n{vec4 fw=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\nfw=instanceMatrix*fw;\n#endif\nvFW=(modelMatrix*fw).xyz;}\n#endif';
THREE.ShaderChunk.fog_pars_fragment='#ifdef USE_FOG\nvarying vec3 vFW;uniform float nD,nB,nY;uniform vec3 nC;float neblina(vec3 p){vec3 r=p-cameraPosition;float l=length(r),k=nB*r.y;float a=nD*exp(-nB*max(cameraPosition.y-nY,-6.0))*l*(abs(k)>1e-4?(1.0-exp(-k))/k:1.0);return 1.0-exp(-a-l*nD*.16);}\n#endif';
THREE.ShaderChunk.fog_fragment='#ifdef USE_FOG\ngl_FragColor.rgb=mix(gl_FragColor.rgb,nC,neblina(vFW));\n#endif';
export const nevoa=s=>{s.uniforms.nD=NEV.d;s.uniforms.nB=NEV.b;s.uniforms.nY=NEV.y0;s.uniforms.nC=NEV.cor;};
/* ---- fotos CC0 que já estão no jogo ---- */
const TL=new THREE.TextureLoader(),foto=(n,cor,vez=0)=>new Promise((ok,nao)=>{TL.load('../../assets/textures/'+n+'.jpg'+(vez?'?'+vez:''),t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(cor)t.colorSpace=THREE.SRGBColorSpace;ok(t);},undefined,()=>vez<6?setTimeout(()=>foto(n,cor,vez+1).then(ok,nao),300):nao(new Error('textura '+n)));});
export const M={},T={};
const RUI=`varying vec3 vMun;varying vec3 vNm;varying float vPe;varying vec3 vSem;
 float hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float mn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}
 float fb(vec3 p){return mn(p)*.5+mn(p*2.1+3.)*.28+mn(p*4.3+9.)*.22;}
 uniform sampler2D fD,fN;vec2 qq;vec3 nT,nB_;`;
const PLANO=(e)=>`{vec3 an=abs(vNm);vec3 w=vMun+vSem;
  if(an.y>.72){qq=w.xz;nT=vec3(1,0,0);nB_=vec3(0,0,-1);qq.y=-qq.y;}else if(an.x>an.z){qq=vec2(w.z,w.y);nT=vec3(0,0,1);nB_=vec3(0,1,0);}else{qq=vec2(w.x,w.y);nT=vec3(1,0,0);nB_=vec3(0,1,0);}qq/=${e.toFixed(2)};}`;
/* modo: corpo GLSL que lê a foto e escreve diffuseColor, rg (aspereza) e nk (força do relevo) */
const mat=(o,{d,n,e=2,uv=false,corpo,sem=0,chave})=>{const m=new THREE.MeshStandardMaterial({roughness:.95,metalness:0,vertexColors:true,...o});
  m.defines={...(m.defines||{}),USE_UV:''};
  m.onBeforeCompile=s=>{nevoa(s);s.uniforms.fD={value:d};s.uniforms.fN={value:n||d};
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aPe;varying vec3 vMun;varying vec3 vNm;varying float vPe;varying vec3 vSem;').replace('#include <begin_vertex>',`#include <begin_vertex>
    {vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;vSem=vec3(0.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;vec3 ip=instanceMatrix[3].xyz;vSem=fract(sin(vec3(dot(ip,vec3(12.9,78.2,3.1)),dot(ip,vec3(39.3,11.1,7.7)),dot(ip,vec3(5.3,41.7,19.1))))*437.5)*${sem.toFixed(1)};
    #endif
    vMun=(modelMatrix*wq).xyz;vNm=normalize(mat3(modelMatrix)*wn);vPe=aPe;}`);
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+RUI).replace('#include <color_fragment>','#include <color_fragment>\nfloat rg=roughness,nk=1.;'+(uv?'qq=vUv;':PLANO(e))+'vec3 ft=texture2D(fD,qq).rgb;float lu=dot(ft,vec3(.33,.45,.22));'+corpo)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(rg,.04,1.);')
    .replace('#include <normal_fragment_maps>',n?(uv?`{vec3 t=texture2D(fN,qq).xyz*2.-1.;t.xy*=nk;vec3 dx=dFdx(vMun),dy=dFdy(vMun);vec2 ux=dFdx(vUv),uy=dFdy(vUv);vec3 wn=normalize(vNm)*(gl_FrontFacing?1.:-1.);vec3 tt=dx*uy.y-dy*ux.y;tt=length(tt)>1e-9?normalize(tt-wn*dot(tt,wn)):vec3(1,0,0);vec3 bb=cross(wn,tt);normal=normalize(mat3(viewMatrix)*(tt*t.x+bb*t.y+wn*max(t.z,.2)));}`
      :`{vec3 t=texture2D(fN,qq).xyz*2.-1.;t.xy*=nk;vec3 wn=normalize(vNm);vec3 tt=normalize(nT-wn*dot(nT,wn)),bb=normalize(nB_-wn*dot(nB_,wn));normal=normalize(mat3(viewMatrix)*(tt*t.x+bb*t.y+wn*max(t.z,.2)));}`):'');};
  m.customProgramCacheKey=()=>'der_'+chave;return m;};
export const fazMateriais=async()=>{
  const L={roD:['rock_wall_08_diff',1],roN:['rock_wall_08_nor_gl'],muD:['brown_mud_leaves_01_diff',1],muN:['brown_mud_leaves_01_nor_gl'],caD:['bark_brown_02_diff',1],caN:['bark_brown_02_nor_gl'],maD:['madeira_diff',1],maN:['madeira_nor'],grD:['aerial_grass_rock_diff',1],grN:['aerial_grass_rock_nor_gl'],coD:['cobblestone_floor_04_diff',1],coN:['cobblestone_floor_04_nor_gl'],meD:['megalito_diff',1]};
  await Promise.all(Object.entries(L).map(async([k,a])=>T[k]=await foto(...a)));
  /* cal gasta: a caiação cai em placas e mostra a alvenaria; a umidade sobe do pé; a chuva escorre do beiral */
  const cal=(perda,claro)=>`float a=fb(vMun*.34+vec3(2.)),b=fb(vMun*1.7),c=mn(vMun*9.);float pe=smoothstep(2.6,.15,vPe+b*1.2);
    float q=a*.62+b*.28+c*.10+pe*.17-${perda};float cai=smoothstep(.485,.505,q),bd=smoothstep(.44,.487,q)*(1.-cai);
    vec3 ped=ft*vec3(.92,.86,.76)*(.72+.5*b);vec3 tij=mix(vec3(.20,.105,.07),vec3(.27,.15,.10),mn(vMun*vec3(4.,11.,4.)));float jt=smoothstep(.0,.12,abs(fract(vMun.y*6.2+.5)-.5)-.06);ped=mix(ped,tij*(.45+.75*lu*2.2)*mix(.6,1.,jt),smoothstep(.60,.64,fb(vMun*.55+vec3(31.)))*.85);
    vec3 cl=vec3(${claro});cl*=.60+.34*b+.16*c+.35*lu;float esc=smoothstep(.50,.78,mn(vMun*vec3(3.1,.16,3.1)+5.))*.40;cl*=1.-esc;cl=mix(cl,cl*vec3(.70,.60,.44),smoothstep(.48,.72,fb(vMun*.8+vec3(17.)))*.6);
    cl=mix(cl,vec3(.115,.105,.075)*(.6+b),pe*.72);cl*=1.-.35*bd;diffuseColor.rgb*=mix(cl,ped*mix(1.,.55,pe),cai);rg=mix(.93,.88,cai);nk=mix(.28+bd*1.4,1.25,cai);`;
  M.cal=mat({},{d:T.roD,n:T.roN,e:2.6,chave:'cal',corpo:cal('.115','.50,.47,.40')});
  M.calVelha=mat({},{d:T.roD,n:T.roN,e:3.0,chave:'calv',corpo:cal('.035','.44,.415,.36')});
  M.ocre=mat({},{d:T.roD,n:T.roN,e:2.6,chave:'ocre',corpo:cal('.10','.40,.32,.20')});
  M.pedra=mat({},{d:T.roD,n:T.roN,e:2.4,sem:3,chave:'ped',corpo:`float b=fb(vMun*.9),c=fb(vMun*.23+5.);diffuseColor.rgb*=ft*vec3(.80,.77,.70)*(.55+.75*b);float mu=smoothstep(.50,.68,c+.25*vNm.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.070,.078,.036)*(.5+1.6*lu*1.6),mu*.62);nk=1.3;rg=.90;`});
  M.seixo=mat({},{d:T.roD,n:T.roN,e:1.3,sem:3,chave:'sei',corpo:`float b=fb(vMun*1.3);diffuseColor.rgb*=ft*vec3(.62,.60,.56)*(.5+.7*b);rg=mix(.30,.72,b);nk=.8;`});
  M.lapide=mat({},{d:T.meD,e:1.1,sem:3,chave:'lap',corpo:`float b=fb(vMun*2.1),c=fb(vMun*6.+3.);diffuseColor.rgb*=vec3(.165,.158,.135)*(.45+1.1*lu)*(.34+1.1*b);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.185,.13),smoothstep(.56,.68,c)*.45);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.062,.068,.036),smoothstep(.56,.74,b+.25*vNm.y)*.55);
     float li=step(.35,fract(vMun.y*7.5))*step(fract(vMun.y*7.5),.62)*smoothstep(.42,.55,mn(vMun*vec3(24.,7.5,24.)));if(vPe>.45)diffuseColor.rgb*=1.-.20*li*step(abs(vNm.y),.4);rg=.93;`});
  M.mad=mat({},{d:T.maD,n:T.maN,uv:true,chave:'mad',corpo:`float b=fb(vMun*.7),c=mn(vMun*vec3(5.,.6,5.));vec3 cz=vec3(lu)*vec3(1.05,.98,.88);diffuseColor.rgb*=mix(ft,cz,.72)*(.42+.62*b)*(.75+.4*c);diffuseColor.rgb*=mix(.45,1.,smoothstep(.0,.9,vPe+b*.3));rg=.90;nk=1.2;`});
  M.tronco=mat({},{d:T.caD,n:T.caN,uv:true,chave:'tro',corpo:`float b=fb(vMun*.8);vec3 cz=vec3(lu)*vec3(1.02,.93,.82);diffuseColor.rgb*=mix(ft,cz,.62)*(.46+.72*b);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.05,.025),smoothstep(.9,.0,vPe)*.55);rg=.93;nk=1.4;`});
  M.telha=mat({},{d:T.roD,n:T.roN,e:1.1,sem:2,chave:'tel',corpo:`float b=fb(vMun*1.1),c=fb(vMun*.27+9.);diffuseColor.rgb*=(.42+1.25*lu)*(.62+.62*b);float mu=smoothstep(.52,.70,c*.7+b*.35);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.058,.064,.030)*(.6+1.4*lu),mu*.75);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.33))),.36)*vec3(.80,.74,.70);rg=.80+.16*b;nk=.7;`});
  M.ferro=mat({metalness:.55},{d:T.roD,n:T.roN,e:.7,chave:'fer',corpo:`float b=fb(vMun*5.);diffuseColor.rgb*=mix(vec3(.035,.033,.032),vec3(.12,.055,.028),smoothstep(.45,.72,b))*(.6+lu);rg=.62+.3*b;nk=.6;`});
  M.bronze=mat({metalness:.7},{d:T.roD,n:T.roN,e:1.2,chave:'bro',corpo:`float b=fb(vMun*2.5);diffuseColor.rgb*=mix(vec3(.16,.115,.055),vec3(.09,.12,.09),smoothstep(.45,.65,b));rg=.5+.3*b;nk=.5;`});
  M.pano=mat({side:THREE.DoubleSide},{d:T.roD,n:T.roN,e:.8,chave:'pan',corpo:`diffuseColor.rgb*=(.55+.7*fb(vMun*3.))*(.7+.5*mn(vMun*60.));nk=.25;`});
  M.breu=new THREE.MeshStandardMaterial({side:THREE.DoubleSide,color:0x060505,roughness:1,vertexColors:true});M.breu.onBeforeCompile=nevoa;
  const lz=(c,k)=>{const m=new THREE.MeshStandardMaterial({color:0x120c06,emissive:c,emissiveIntensity:k,roughness:.4,vertexColors:true});m.onBeforeCompile=nevoa;return m;};
  M.vidro=lz(0xff9a3c,.55);M.apagado=new THREE.MeshStandardMaterial({color:0x0b0d0f,roughness:.22,vertexColors:true});M.apagado.onBeforeCompile=nevoa;M.chama=lz(0xffa040,7);
  /* chão: mato ralo, lama de folha, trilho batido e poça. Cor do vértice: r lama, g poça, b sombra */
  M.chao=mat({},{d:T.muD,n:T.muN,e:2.7,chave:'chao',corpo:`vec3 K=vColor;diffuseColor.rgb=vec3(1.);float a=fb(vec3(vMun.xz*.16,3.)),b=fb(vec3(vMun.xz*.9,1.)),c=fb(vec3(vMun.xz*3.7,1.));vec3 f2=texture2D(fD,qq*.37+.31).rgb;
     vec3 gr=texture2D(fG,vMun.xz/3.1).rgb,g2=texture2D(fG,vMun.zx/7.3).rgb;gr=mix(gr,g2,.45);gr=mix(gr,vec3(dot(gr,vec3(.33))),.5)*vec3(.62,.60,.42)*(.45+.75*a);
     vec3 la=mix(ft,f2,.4);la=mix(la,vec3(dot(la,vec3(.33))),.45)*vec3(.50,.43,.35)*(.5+.7*b);float m=smoothstep(.36,.60,K.r+(b-.5)*.55+(c-.5)*.25);vec3 co=mix(gr,la,m);
     float um=m*K.r;co*=mix(1.,.62,um);rg=mix(.96,mix(.84,.56,c),um);nk=mix(1.,1.5,um);
     float p=smoothstep(.685,.735,K.g*.45+b*.42+a*.18);co=mix(co,vec3(.022,.019,.015),p*.86);rg=mix(rg,.09,p);nk*=1.-p*.97;diffuseColor.rgb=co*K.b;`});
  {const f=M.chao.onBeforeCompile;M.chao.onBeforeCompile=s=>{f(s);s.uniforms.fG={value:T.grD};s.fragmentShader=s.fragmentShader.replace('uniform sampler2D fD,fN;','uniform sampler2D fD,fN,fG;').replace('#include <color_fragment>\nfloat rg','\nfloat rg');};}
  M.agua=new THREE.MeshStandardMaterial({color:0x0b0c09,roughness:.07,normalMap:T.roN,normalScale:new THREE.Vector2(.03,.03),vertexColors:true});M.agua.onBeforeCompile=nevoa;
  M.gente=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92,color:0x9a948c});M.gente.onBeforeCompile=nevoa;
  M.corvo=new THREE.MeshStandardMaterial({color:0x08080a,roughness:.6,side:THREE.DoubleSide,vertexColors:true});M.corvo.onBeforeCompile=nevoa;
  M.mato=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,side:THREE.DoubleSide,vertexColors:true});M.mato.onBeforeCompile=nevoa;
  return M;};
/* ================= GEOMETRIA ================= */
export const m4=(x,y,z,ry=0,rx=0,rz=0,s=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),typeof s==='number'?new THREE.Vector3(s,s,s):s);
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const geo=(P,U,I)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U||new Array(P.length/3*2).fill(0),2));if(I)g.setIndex(I);g.computeVertexNormals();return g;};
/* parede com vãos de verdade: contorno, furos {x,y,w,h,arco} e espessura; a face de fora fica em z=0 */
export const parede=(P,furos,esp)=>{const s=new THREE.Shape(P.map(p=>new THREE.Vector2(p[0],p[1])));for(const f of furos){const h=new THREE.Path(),a=f.w/2,k=f.arco??0;h.moveTo(f.x-a,f.y);h.lineTo(f.x+a,f.y);h.lineTo(f.x+a,f.y+f.h-k);if(k>a*1.05){h.quadraticCurveTo(f.x+a*.95,f.y+f.h-k*.3,f.x,f.y+f.h);h.quadraticCurveTo(f.x-a*.95,f.y+f.h-k*.3,f.x-a,f.y+f.h-k);}else if(k>0){for(let i=1;i<8;i++){const t=i/8*Math.PI;h.lineTo(f.x+a*Math.cos(t),f.y+f.h-k+k*Math.sin(t));}h.lineTo(f.x-a,f.y+f.h-k);}else h.lineTo(f.x-a,f.y+f.h);h.closePath();s.holes.push(h);}
  const g=new THREE.ExtrudeGeometry(s,{depth:esp,bevelEnabled:false,curveSegments:5});g.translate(0,0,-esp);return g;};
/* viga: madeira lavrada a enxó — seção que engrossa e torce de leve, quina quebrada, veio no comprimento */
export const viga=(a,b,w=.18,h=.18,torta=.02)=>{const d=b.clone().sub(a),l=d.length(),n=Math.max(1,Math.min(5,Math.round(l/1.1))),P=[],U=[],I=[],ox=R()*7,oy=R()*7,c=.18;const Q=[[-1,-1+c],[-1+c,-1],[1-c,-1],[1,-1+c],[1,1-c],[1-c,1],[-1+c,1],[-1,1-c]];
  for(let i=0;i<=n;i++){const t=i/n,k=1+(R()-.5)*.10,tx=(R()-.5)*torta*(i&&i<n?1:0),ty=(R()-.5)*torta*(i&&i<n?1:0);for(let j=0;j<=8;j++){const q=Q[j%8];P.push(q[0]*w/2*k+tx*2,q[1]*h/2*k+ty*2,t*l);U.push(ox+j/8*(w+h)*1.6,oy+t*l*.42);}}
  for(let i=0;i<n;i++)for(let j=0;j<8;j++){const p=i*9+j;I.push(p,p+1,p+10,p,p+10,p+9);}
  for(const[o,s]of[[0,-1],[n*9,1]]){const z=P.length/3;for(let j=0;j<8;j++){P.push(P[(o+j)*3],P[(o+j)*3+1],P[(o+j)*3+2]);U.push(ox+Q[j][0]*w,oy+Q[j][1]*h);}for(let j=1;j<7;j++)s<0?I.push(z,z+j+1,z+j):I.push(z,z+j,z+j+1);}
  const g=geo(P,U,I),q=new THREE.Quaternion();const f=d.normalize(),up=Math.abs(f.y)>.95?V(1,0,0):V(0,1,0),x=up.clone().cross(f).normalize(),y=f.clone().cross(x);g.applyMatrix4(new THREE.Matrix4().makeBasis(x,y,f).setPosition(a));return g;};
/* tábua de pé, com ponta roída */
export const tabua=(w,h,e=.045,roi=.05)=>{const n=4,P=[],U=[],I=[],ox=R()*5,oy=R()*5;const y=[];for(let i=0;i<=n;i++)y.push(h-R()*roi);const L=[[-w/2,0],[w/2,0]];for(let i=n;i>=0;i--)L.push([-w/2+w*i/n,y[i]]);
  const s=new THREE.Shape(L.map(p=>new THREE.Vector2(...p))),g=new THREE.ExtrudeGeometry(s,{depth:e,bevelEnabled:false});g.translate(0,0,-e/2);const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,ox+(p.getX(i)+p.getZ(i))*1.3,oy+p.getY(i)*.42);return g;};
/* tronco de paliçada: afina, entorta, ponta talhada em faces */
export const tronco=(h,r,seg=9)=>{const P=[],U=[],I=[],n=6,bx=(R()-.5)*.16,bz=(R()-.5)*.16,ox=R()*4;const ab=[];for(let j=0;j<seg;j++)ab.push(.88+R()*.24);const an=[];for(let i=0;i<=n;i++)an.push([i/n*(h-r*3.4),1-.16*i/n]);an.push([h-r*3.3,.80],[h-r*.5,.20],[h,.02]);
  for(const[y,k]of an){const t=y/h,cx=bx*Math.sin(t*2.6),cz=bz*Math.sin(t*2.1);for(let j=0;j<=seg;j++){const a=j/seg*6.2832,q=r*k*(k<.85&&y>h-r*3.4?1:ab[j%seg]);P.push(cx+Math.cos(a)*q,y,cz+Math.sin(a)*q);U.push(ox+j/seg*.9,y*.5);}}
  for(let i=0;i<an.length-1;i++)for(let j=0;j<seg;j++){const p=i*(seg+1)+j;I.push(p,p+seg+1,p+1,p+1,p+seg+1,p+seg+2);}return geo(P,U,I);};
/* pedra lascada */
export const pedra=(s=1)=>{const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position,o=R()*50;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.70+.55*noise(x*1.6+o,y*1.6+z*1.3+o);const q=v=>Math.sign(v)*Math.pow(Math.abs(v),.72);p.setXYZ(i,q(x)*k*s,q(y)*k*s,q(z)*k*s);}g.computeVertexNormals();return g;};
/* lápides: contorno talhado, face que não é plana, base enterrada */
/* cunhal: bloco aparelhado, quina gasta */
export const bloco=()=>{const g=new THREE.BoxGeometry(2,2,2,4,4,4),p=g.attributes.position,c=.82;for(let i=0;i<p.count;i++){const v=[p.getX(i),p.getY(i),p.getZ(i)],q=v.map(a=>Math.max(-c,Math.min(c,a))),d=v.map((a,k)=>a-q[k]),l=Math.hypot(...d)||1,r=(1-c)*(1+.25*(noise(v[0]*2.1+9,v[1]*2.3+v[2])-.5));p.setXYZ(i,...q.map((a,k)=>a+d[k]/l*r));}g.computeVertexNormals();return g;};
export const lapide=t=>{const w=.62+R()*.18,h=.95+R()*.35,C=[];const k=8;C.push([-w/2,-.35],[w/2,-.35],[w/2,h*.72]);
  if(t===0)for(let i=0;i<=k;i++){const a=i/k*Math.PI;C.push([w/2*Math.cos(a),h*.72+h*.28*Math.sin(a)]);}
  else if(t===1){C.push([w*.36,h*.74],[w*.30,h*.86]);for(let i=1;i<k;i++){const a=i/k*Math.PI;C.push([w*.30*Math.cos(a),h*.84+h*.18*Math.sin(a)]);}C.push([-w*.30,h*.86],[-w*.36,h*.74]);}
  else if(t===2)C.push([w/2,h*.80],[w*.08,h],[-w*.2,h*.90],[-w/2,h*.83]);
  else C.push([w*.44,h*.88],[w*.12,h*.70],[-w*.18,h*.76],[-w*.4,h*.52]);/* quebrada */C.push([-w/2,h*(t===3?.5:.72)]);
  const g=new THREE.ExtrudeGeometry(new THREE.Shape(C.map(p=>new THREE.Vector2(...p))),{depth:.13,bevelEnabled:true,bevelThickness:.025,bevelSize:.022,bevelSegments:1,curveSegments:4});g.translate(0,0,-.065);const p=g.attributes.position,o=R()*30;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),q=noise(x*5+o,y*5)-.5;p.setZ(i,p.getZ(i)*(1+q*.5)+q*.02);p.setX(i,x+q*.03);}g.computeVertexNormals();return g;};
/* telha plana de ponta arredondada, a "solzi" saxônica: aba, ponta e espessura */
export const telhaG=(()=>{const w=.17,P=[],q=(...a)=>{for(const p of a)P.push(...p);},t=.022,C=[[-w,.42],[-w,.08],[-.10,0],[.10,0],[w,.08],[w,.42]],y=p=>[p[0],p[1],t+.030*(1-p[1]/.42)];for(let i=1;i<5;i++)q(y(C[0]),y(C[i]),y(C[i+1]));for(let i=1;i<4;i++){const a=y(C[i]),b=y(C[i+1]),c=[b[0],b[1],-.01],d=[a[0],a[1],-.01];q(a,d,b,b,d,c);}return geo(P);})();
/* tubo por pontos, para galho e corda */
export const tubo=(A,r0,r1,seg=6)=>{const P=[],U=[],I=[];let L=0;for(let i=0;i<A.length;i++){const d=(A[Math.min(i+1,A.length-1)]).clone().sub(A[Math.max(0,i-1)]).normalize(),x=(Math.abs(d.y)>.9?V(1,0,0):V(0,1,0)).cross(d).normalize(),y=d.clone().cross(x),r=mix(r0,r1,i/(A.length-1));if(i)L+=A[i].distanceTo(A[i-1]);for(let j=0;j<=seg;j++){const a=j/seg*6.2832;P.push(A[i].x+(x.x*Math.cos(a)+y.x*Math.sin(a))*r,A[i].y+(x.y*Math.cos(a)+y.y*Math.sin(a))*r,A[i].z+(x.z*Math.cos(a)+y.z*Math.sin(a))*r);U.push(j/seg*.8,L*.5);}}
  for(let i=0;i<A.length-1;i++)for(let j=0;j<seg;j++){const p=i*(seg+1)+j;I.push(p,p+1,p+seg+1,p+1,p+seg+2,p+seg+1);}return geo(P,U,I);};
export const arvore=()=>{const G=[];const galho=(o,d,l,r,n)=>{const A=[o.clone()],D=d.clone(),k=n>2?6:4;let p=o.clone();for(let i=0;i<k;i++){D.add(V((R()-.5)*.55,(R()-.42)*.40,(R()-.5)*.55)).normalize();p=p.clone().addScaledVector(D,l/k);A.push(p);if(n>0&&i>=(n>3?2:0)&&R()<(n>2?.95:.8)){const e=D.clone().add(V((R()-.5)*2.2,R()*.5-.05,(R()-.5)*2.2)).normalize();galho(p,e,l*(.50+R()*.26),mix(r,r*.4,i/k)*.60,n-1);}}G.push(tubo(A,r,r*.35,n>2?7:n>1?5:3));};galho(V(0,-.3,0),V((R()-.5)*.3,1,(R()-.5)*.3).normalize(),5.2,.34,4);return G;};
/* ================= JUNTAR ================= */
const L=new Map();export const conta={tri:{}};
export const poe=(mt,g,m,tom=1,pe=null)=>{const e=new THREE.Vector3().setFromMatrixPosition(m||new THREE.Matrix4());if(!m){g.computeBoundingBox();g.boundingBox.getCenter(e);}const k=mt.uuid+'|'+Math.floor((e.x+300)/64)+'|'+(e.z>38?1:0);if(!L.has(k))L.set(k,{mt,A:[]});L.get(k).A.push([g,m,Array.isArray(tom)?tom:[tom,tom,tom],pe]);};
export const junta=cena=>{for(const{mt,A}of L.values()){let n=0;const G=A.map(([g,m,t,pe])=>{const q=g.index?g.toNonIndexed():g;n+=q.attributes.position.count;return[q,m,t,pe];});const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),C=new Float32Array(n*3),E=new Float32Array(n);let o=0;const v=V(0,0,0),nm=new THREE.Matrix3(),I=new THREE.Matrix4();
   for(const[g,m0,t,pe]of G){const m=m0||I;nm.getNormalMatrix(m);const p=g.attributes.position,q=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++,o++){v.fromBufferAttribute(p,i).applyMatrix4(m).toArray(P,o*3);E[o]=pe===null?v.y-base(v.x,-v.z):v.y-pe;v.fromBufferAttribute(q,i).applyMatrix3(nm).normalize().toArray(N,o*3);if(u){U[o*2]=u.getX(i);U[o*2+1]=u.getY(i);}C.set(t,o*3);}}
   const g=new THREE.BufferGeometry();for(const[k,a,s]of[['position',P,3],['normal',N,3],['uv',U,2],['color',C,3],['aPe',E,1]])g.setAttribute(k,new THREE.BufferAttribute(a,s));const me=new THREE.Mesh(g,mt);me.castShadow=mt!==M.agua&&mt!==M.vidro&&mt!==M.chama;me.receiveShadow=true;cena.add(me);}L.clear();};
export const copias=(cena,g,mt,A,sombra=true)=>{if(!A.length)return;const Z=new Map();for(const a of A){const e=a[0].elements,k=Math.floor((e[12]+300)/64)+'|'+(e[14]>38?1:0);Z.has(k)?Z.get(k).push(a):Z.set(k,[a]);}
  const n=g.attributes.position.count;if(!g.attributes.color)g.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(n*3).fill(1),3));if(!g.attributes.aPe){const e=new Float32Array(n);for(let i=0;i<n;i++)e[i]=g.attributes.position.getY(i);g.setAttribute('aPe',new THREE.BufferAttribute(e,1));}
  const c=new THREE.Color();for(const B of Z.values()){const im=new THREE.InstancedMesh(g,mt,B.length);B.forEach(([m,t],i)=>{im.setMatrixAt(i,m);const k=Array.isArray(t)?t:[t??1,t??1,t??1];im.setColorAt(i,c.setRGB(...k));});im.castShadow=sombra;im.receiveShadow=true;im.computeBoundingSphere();cena.add(im);}};
/* pacote de objetos do jogo (barril, lampião, balde, cesto…) */
export const abre=async url=>{const b=new Uint8Array(await(await fetch(url)).arrayBuffer()),n=new DataView(b.buffer).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))),o0=4+n,O={};const tx=async(r,s)=>{if(!r)return null;const im=await createImageBitmap(new Blob([b.slice(o0+r[0],o0+r[0]+r[1])]),{colorSpaceConversion:'none'}),c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);const t=new THREE.CanvasTexture(c);t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;if(s)t.colorSpace=THREE.SRGBColorSpace;return t;};
  for(const q of h)O[q.id]=await Promise.all(q.pt.map(async p=>{const F=(T_,r)=>new T_(b.slice(o0+r[0],o0+r[0]+r[1]).buffer),a=F(Uint16Array,p.p),f=new Float32Array(a.length);for(let i=0;i<a.length;i++)f[i]=p.mi[i%3]+a[i]/65535*(p.ma[i%3]-p.mi[i%3]);const nn=F(Int8Array,p.n),nf=new Float32Array(nn.length);for(let i=0;i<nn.length;i++)nf[i]=nn[i]/127;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(f,3));g.setAttribute('normal',new THREE.BufferAttribute(nf,3));g.setAttribute('uv',new THREE.BufferAttribute(F(Float32Array,p.u),2));g.setIndex(new THREE.BufferAttribute(F(Uint16Array,p.i),1));
    const m=new THREE.MeshStandardMaterial({map:await tx(p.c,1),normalMap:await tx(p.r),roughness:.88,color:0x9a9088});m.onBeforeCompile=nevoa;return{g,m,nome:p.m};}));return O;};
