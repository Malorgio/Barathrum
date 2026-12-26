/* Derradeira, fase 2: materiais finais e peças leves. A forma vem de ../pecas.js; aqui mudam material, junção e nível de detalhe. */
import * as B from '../pecas.js';
export * from '../pecas.js';
import {base} from '../relevo.js';
const {THREE,R,V,geo,m4,noise,nevoa}=B;
/* ================= FOTOS ================= */
const TL=new THREE.TextureLoader();
const foto=(url,cor,vez=0)=>new Promise((ok,nao)=>TL.load(url+(vez?'?'+vez:''),t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(cor)t.colorSpace=THREE.SRGBColorSpace;ok(t);},undefined,()=>vez<6?setTimeout(()=>foto(url,cor,vez+1).then(ok,nao),300):nao(new Error('foto '+url))));
/* ruído assado: uma leitura de textura no lugar de dezenas de contas por ponto. R: liso, G: três oitavas */
const ruido=()=>{const n=256,d=new Uint8Array(n*n*4),t=[16,32,64].map((p,k)=>{const a=new Float32Array(p*p);let s=77+k*131;for(let i=0;i<a.length;i++){s=(s*16807)%2147483647;a[i]=s/2147483647;}return(x,y)=>{x*=p;y*=p;const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);const q=(a_,b_)=>a[((b_%p+p)%p)*p+((a_%p+p)%p)];return(q(i,j)*(1-f)+q(i+1,j)*f)*(1-g)+(q(i,j+1)*(1-f)+q(i+1,j+1)*f)*g;};});
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=i/n,y=j/n,k=(j*n+i)*4,a=t[0](x,y);d[k]=a*255;d[k+1]=(a*.5+t[1](x,y)*.28+t[2](x,y)*.22)*255;d[k+3]=255;}
  const T=new THREE.DataTexture(d,n,n);T.wrapS=T.wrapT=THREE.RepeatWrapping;T.magFilter=THREE.LinearFilter;T.minFilter=THREE.LinearMipmapLinearFilter;T.generateMipmaps=true;T.needsUpdate=true;return T;};
/* ================= MATERIAIS =================
   Três materiais fazem quase toda a cidade: parede, misto (madeira, casca, ferro, escuro, vidro, bronze, papel) e telha. aK diz qual é qual, e tudo se junta num desenho só. */
export const M={},T={};
/* giro da raiz da cidade no jogo; na prévia, nenhum */
export const GIRO={value:new THREE.Matrix3()};
const CAB=`varying vec3 vMun;varying vec3 vNm;varying float vPe;varying vec3 vSem;varying float vK;uniform sampler2D fR;
 vec2 nq;vec2 pj(vec3 p){return p.xz*.0625+nq*p.y*.0625;}
 float mn(vec3 p){return texture2D(fR,pj(p)).r;}float fb(vec3 p){return texture2D(fR,pj(p)).g;}
 vec2 qq;vec3 nT,nB_,tn;uniform mat3 uG;`;
const PLANO=`{vec3 an=abs(vNm);vec3 w=vMun+vSem;if(an.y>.72){qq=vec2(w.x,-w.z);nT=vec3(1,0,0);nB_=vec3(0,0,-1);}else if(an.x>an.z){qq=vec2(w.z,w.y);nT=vec3(0,0,1);nB_=vec3(0,1,0);}else{qq=vec2(w.x,w.y);nT=vec3(1,0,0);nB_=vec3(0,1,0);}}`;
const mat=(o,{sam={},uv=false,sem=0,chave,corpo,emi,relevo=true})=>{const m=new THREE.MeshStandardMaterial({roughness:.95,metalness:0,vertexColors:true,...o});m.defines={...(m.defines||{}),USE_UV:''};
  m.onBeforeCompile=s=>{nevoa(s);s.uniforms.fR={value:T.ruido};s.uniforms.uG=GIRO;for(const k in sam)s.uniforms[k]=sam[k].value!==undefined?sam[k]:{value:sam[k]};
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aPe;varying vec3 vMun;varying vec3 vNm;varying float vPe;varying vec3 vSem;varying float vK;').replace('#include <begin_vertex>',`#include <begin_vertex>
    {vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;vSem=vec3(0.);
    #ifdef USE_INSTANCING
     wq=instanceMatrix*wq;{mat3 im=mat3(instanceMatrix);wn=im*(wn/vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2])));}vec3 ip=instanceMatrix[3].xyz;vSem=fract(sin(vec3(dot(ip,vec3(12.9,78.2,3.1)),dot(ip,vec3(39.3,11.1,7.7)),dot(ip,vec3(5.3,41.7,19.1))))*437.5)*${sem.toFixed(1)};
    #endif
    vMun=wq.xyz;vNm=normalize(wn);vPe=aPe;vK=color.a*8.;vColor=vec4(vColor.rgb*2.55,1.);}`);
   const decl=Object.keys(sam).map(k=>`uniform ${sam[k].isTexture?'sampler2D':'float'} ${k};`).join('');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+CAB+decl).replace('#include <color_fragment>','#include <color_fragment>\nfloat rg=roughness,nk=1.;tn=vec3(0.,0.,1.);{vec3 an=abs(vNm);float jj=(texture2D(fR,vec2(vMun.x-(vNm.x*vNm.z<0.?-1.:1.)*vMun.z,vMun.y*1.4)*.045).r-.5)*.4;nq=an.y>.72?vec2(.6,.75):an.x+jj>an.z?vec2(1.,0.):vec2(0.,1.);}/* ruído sem esticar: a altura entra no eixo que a parede não usa */'+(uv?'qq=vUv;':PLANO)+corpo)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(rg,.04,1.);')
    .replace('#include <emissivemap_fragment>',emi||'')
    .replace('#include <normal_fragment_maps>',!relevo?'':uv?`{vec3 t=tn;t.xy*=nk;vec3 dx=dFdx(vMun),dy=dFdy(vMun);vec2 ux=dFdx(vUv),uy=dFdy(vUv);vec3 wn=normalize(vNm)*(gl_FrontFacing?1.:-1.);vec3 tt=dx*uy.y-dy*ux.y;tt=length(tt)>1e-9?normalize(tt-wn*dot(tt,wn)):vec3(1,0,0);vec3 bb=cross(wn,tt);if(dot(wn,wn)>.5)normal=normalize(mat3(viewMatrix)*uG*(tt*t.x+bb*t.y+wn*max(t.z,.2)));}`
      :`{vec3 t=tn;t.xy*=nk;vec3 wn=normalize(vNm);vec3 tt=normalize(nT-wn*dot(nT,wn)),bb=normalize(nB_-wn*dot(nB_,wn));normal=normalize(mat3(viewMatrix)*uG*(tt*t.x+bb*t.y+wn*max(t.z,.2)));}`);};
  m.customProgramCacheKey=()=>'der2_'+chave;return m;};
export const VID={value:.55};
export const fazMateriais=async()=>{T.ruido=ruido();const J='../../../assets/textures/',F='fotos/';
  const L={roD:[J+'rock_wall_08_diff.jpg',1],roN:[J+'rock_wall_08_nor_gl.jpg'],caD:[J+'bark_brown_02_diff.jpg',1],caN:[J+'bark_brown_02_nor_gl.jpg'],maD:[J+'madeira_diff.jpg',1],maN:[J+'madeira_nor.jpg'],grD:[J+'aerial_grass_rock_diff.jpg',1],meD:[J+'megalito_diff.jpg',1],reD:[F+'rough_plaster_broken_diff.jpg',1],reN:[F+'rough_plaster_broken_nor_gl.jpg'],teD:[F+'clay_roof_tiles_03_diff.jpg',1],teN:[F+'clay_roof_tiles_03_nor_gl.jpg'],laD:[F+'brown_mud_03_diff.jpg',1],laN:[F+'brown_mud_03_nor_gl.jpg'],laR:[F+'brown_mud_03_rough.jpg']};
  await Promise.all(Object.entries(L).map(async([k,a])=>T[k]=await foto(...a)));
  /* parede: reboco em foto, caiado; a caiação cai em placas e mostra a alvenaria. aK 0 cal, 1 cal velha, 2 ocre */
  M.parede=mat({},{sam:{fD:T.roD,fN:T.roN,fP:T.reD,fPN:T.reN},chave:'par',corpo:`
    float k1=step(.5,vK)*step(vK,1.5),k2=step(1.5,vK);float a=fb(vMun*.34+vec3(2.)),b=fb(vMun*1.7),c=mn(vMun*9.);
    vec2 q1=qq/2.35,q2=qq.yx*vec2(1.,-1.)/3.9+.37;float tr=smoothstep(.40,.60,fb(vMun*.62+vec3(11.)));vec3 r1=mix(texture2D(fP,q1).rgb,texture2D(fP,q2).rgb,tr);float lp=dot(r1,vec3(.33,.45,.22));
    vec3 ft=texture2D(fD,qq/2.6).rgb;float lu=dot(ft,vec3(.33,.45,.22));
    float pe=smoothstep(2.6,.15,vPe+b*1.2);float q=a*.62+b*.28+c*.06+pe*.17+(.22-lp)*.16-mix(mix(.105,.035,k1),.10,k2);float cai=smoothstep(.488,.502,q),bd=smoothstep(.452,.488,q)*(1.-cai);
    vec3 ped=ft*vec3(.92,.86,.76)*(.72+.5*b);vec3 tij=mix(vec3(.17,.10,.07),vec3(.24,.145,.10),mn(vMun*vec3(4.,11.,4.)));float jt=smoothstep(.0,.12,abs(fract(vMun.y*6.2+.5)-.5)-.06);ped=mix(ped,tij*(.45+1.65*lu)*mix(.6,1.,jt),smoothstep(.60,.64,fb(vMun*.55+vec3(31.)))*.8);
    vec3 ti=mix(mix(vec3(.50,.475,.415),vec3(.43,.405,.35),k1),vec3(.40,.325,.215),k2);vec3 cr=r1/max(lp,.02);vec3 cl=ti*mix(vec3(1.),cr,.30)*(.40+2.55*lp)*(.74+.52*b);
    float esc=smoothstep(.50,.78,mn(vMun*vec3(3.1,.16,3.1)+5.))*.40*smoothstep(.46,.66,fb(vMun*vec3(.37,.21,.37)+23.));cl*=1.-esc;cl=mix(cl,cl*vec3(.72,.62,.47),smoothstep(.48,.72,fb(vMun*.8+vec3(17.)))*.55);cl=mix(cl,vec3(.115,.105,.078)*(.4+3.*lp),pe*.66);cl*=1.-.42*bd;
    diffuseColor.rgb*=mix(cl,ped*mix(1.,.55,pe),cai);rg=mix(.94,.88,cai);tn=mix(texture2D(fPN,q1).xyz,texture2D(fN,qq/2.6).xyz,cai)*2.-1.;nk=mix(1.15*(1.-tr*.7)+bd,1.25,cai);`});
  M.rocha=mat({},{sam:{fD:T.roD,fN:T.roN,fE:T.meD,fL:T.reN,fM:T.laD,fMN:T.laN},sem:3,chave:'roc',corpo:`float b=fb(vMun*.9),c=fb(vMun*.23+5.);vec3 ft=texture2D(fD,qq/2.1).rgb;float lu=dot(ft,vec3(.33,.45,.22));
    if(vK<.5){diffuseColor.rgb*=mix(ft,vec3(lu),.25)*vec3(.80,.77,.70)*(.55+.75*b);float mu=smoothstep(.50,.68,c+.25*vNm.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.070,.076,.040)*(.5+2.5*lu),mu*.58);nk=1.35;}
    else if(vK>1.5){/* pedra solta: grão e trinca de foto, sem junta de alvenaria */float l1=dot(texture2D(fM,qq/.95).rgb,vec3(.33,.45,.22)),l2=dot(texture2D(fD,qq/3.4).rgb,vec3(.33,.45,.22)),d=fb(vMun*2.7),t=mn(vMun*.8+11.);float le=l1*.75+l2*.55;diffuseColor.rgb*=mix(vec3(.86,.81,.71),vec3(.74,.66,.55),t)*le*(.45+.85*d);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.070,.076,.040)*(.25+5.*le),smoothstep(.50,.68,c+.25*vNm.y)*.5);nk=1.7;}
    else{float le=dot(texture2D(fE,qq/1.1).rgb,vec3(.33));float d=fb(vMun*2.1);diffuseColor.rgb*=vec3(.165,.158,.135)*(.45+1.1*le)*(.34+1.1*d);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.185,.13),smoothstep(.50,.80,fb(vMun*5.+3.))*.30);nk=.7;}
    tn=(vK<.5?texture2D(fN,qq/2.1).xyz:vK>1.5?texture2D(fMN,qq/.95).xyz:texture2D(fL,qq/1.2).xyz)*2.-1.;rg=.90;`});
  /* misto: 0 madeira, 1 casca, 2 ferro, 3 escuro, 4 vidro aceso, 5 vidro apagado, 6 bronze, 7 papel e pano */
  M.misto=mat({side:THREE.DoubleSide},{sam:{fD:T.maD,fN:T.maN,fC:T.caD,fCN:T.caN,uV:VID},uv:true,chave:'mis',corpo:`float b=fb(vMun*.7),c=mn(vMun*vec3(5.,.6,5.));
    if(vK<.5){vec3 ft=texture2D(fD,qq).rgb;float lu=dot(ft,vec3(.33,.45,.22));diffuseColor.rgb*=mix(ft,vec3(lu)*vec3(1.05,.98,.88),.72)*(.42+.62*b)*(.75+.4*c)*mix(.45,1.,smoothstep(.0,.9,vPe+b*.3));rg=.88;nk=1.35;tn=texture2D(fN,qq).xyz*2.-1.;}
    else if(vK<1.5){vec3 ft=texture2D(fC,qq).rgb;float lu=dot(ft,vec3(.33,.45,.22));diffuseColor.rgb*=mix(ft,vec3(lu)*vec3(1.02,.93,.82),.62)*(.46+.72*b);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.05,.025),smoothstep(.9,.0,vPe)*.55);rg=.93;nk=1.4;tn=texture2D(fCN,qq).xyz*2.-1.;}
    else if(vK<2.5){float d=fb(vMun*5.);diffuseColor.rgb*=mix(vec3(.035,.033,.032),vec3(.12,.055,.028),smoothstep(.45,.72,d));rg=.55+.3*d;}
    else if(vK<3.5){diffuseColor.rgb*=vec3(.006,.005,.005);rg=1.;}else if(vK<4.5){diffuseColor.rgb=vec3(.02,.014,.008);rg=.35;}else if(vK<5.5){diffuseColor.rgb*=vec3(.011,.013,.015);rg=.2;}
    else if(vK<6.5){diffuseColor.rgb*=mix(vec3(.16,.115,.055),vec3(.09,.12,.09),smoothstep(.45,.65,fb(vMun*2.5)));rg=.5;}else{diffuseColor.rgb*=(.55+.7*fb(vMun*3.))*(.7+.5*mn(vMun*60.));}`,
    emi:'if(vK>3.5&&vK<4.5)totalEmissiveRadiance+=vec3(1.,.40,.10)*uV*.62*(.10+.95*smoothstep(.25,.75,fb(vMun*2.3)))*vColor.rgb;'});
  M.telha=mat({side:THREE.DoubleSide},{sam:{fD:T.teD,fN:T.teN},uv:true,chave:'tel',corpo:`vec3 ft=texture2D(fD,qq).rgb;float lu=dot(ft,vec3(.33,.45,.22));float b=fb(vMun*1.1),c=fb(vMun*.27+9.),v=mn(vMun*.9+20.);
    float li=floor((1.006-qq.y)*8.),fu=qq.x*12.-.5*mod(li,2.),ci=floor(fu),fx=abs(fract(fu)-.5);float az=fract(sin(dot(vec2(ci,li),vec2(12.99,78.23)))*4375.5),lon=clamp(1.-fwidth(fu)*1.6,0.,1.);
    float jt=smoothstep(.40,.49,fx)*lon;vec3 co=mix(ft,vec3(lu),.50+.25*step(.8,az))*mix(1.,.52+.95*az,.35+.65*lon)*(1.-.62*jt)*mix(vec3(.92,.78,.68),vec3(.62,.60,.60),smoothstep(.35,.75,v))*(.50+.72*b);float mu=smoothstep(.50,.70,c*.7+b*.35);co=mix(co,vec3(.060,.066,.034)*(.4+4.*lu),mu*.70);diffuseColor.rgb*=co*1.12;rg=.80+.14*b;tn=texture2D(fN,qq).xyz*2.-1.;nk=1.25;`});
  /* chão: lama em foto (cor, relevo e aspereza), mato ralo e poça. Cor do vértice: r lama, g poça, b sombra */
  M.chao=mat({},{sam:{fD:T.laD,fN:T.laN,fA:T.laR,fG:T.grD},chave:'chao',corpo:`/* a cidade acaba em mancha miúda, de tufo e torrão, e já na cor da relva da ilha: nada de linha entre os dois chãos */if(vK<.99&&vK<.03+.94*clamp((fb(vec3(vMun.x*.23,2.,vMun.z*.23))*.30+fb(vec3(vMun.x*3.1,4.,vMun.z*3.1))*.25+mn(vec3(vMun.x*11.,6.,vMun.z*11.))*.45-.5)*1.7+.5,0.,1.))discard;float bei=1.-smoothstep(.45,1.,vK);vec3 K=vColor.rgb;float a=fb(vec3(vMun.x*.16,3.,vMun.z*.16)),b=fb(vec3(vMun.x*.9,1.,vMun.z*.9)),c=fb(vec3(vMun.x*3.7,1.,vMun.z*3.7));
    vec2 q1=vMun.xz/1.3,q2=vMun.zx/2.1+.31;float tr=smoothstep(.38,.62,fb(vec3(vMun.x*.45,7.,vMun.z*.45)));vec3 ft=mix(texture2D(fD,q1).rgb,texture2D(fD,q2).rgb,tr);float ap=mix(texture2D(fA,q1).g,texture2D(fA,q2).g,tr);
    vec3 gr=mix(texture2D(fG,vMun.xz/3.1).rgb,texture2D(fG,vMun.zx/7.3).rgb,.45);gr=mix(gr,texture2D(fG,vMun.xz/3.1,9.).rgb*(.55+.9*fb(vec3(vMun.x*.031,5.,vMun.z*.031))),smoothstep(.04,.30,length(fwidth(vMun.xz))));gr=mix(gr,vec3(dot(gr,vec3(.33))),.5)*vec3(.60,.585,.42)*(.45+.75*a);
    vec3 la=mix(ft,vec3(dot(ft,vec3(.33))),.25)*vec3(.60,.55,.49)*(.50+.70*b);float m=smoothstep(.36,.60,K.r+(b-.5)*.55+(c-.5)*.25);gr*=mix(vec3(1.),vec3(1.55,1.72,1.40),bei);m*=1.-.7*bei;vec3 co=mix(gr,la,m);float um=m*K.r;float mo=um*smoothstep(.44,.72,b*.75+c*.25+.13-ap*.16);co*=mix(1.,.58,mo);rg=mix(.96,mix(.88,.46,mo),um);
    float p=smoothstep(.685,.735,K.g*.45+b*.42+a*.18);float bo=smoothstep(.62,.70,K.g*.45+b*.42+a*.18)*(1.-p);co*=1.-.35*bo;rg=mix(rg,.38,bo);co=mix(co,vec3(.020,.018,.014),p*.86);rg=mix(rg,.07,p);co*=mix(vec3(1.),vec3(1.95,2.02,1.75),smoothstep(.98,.10,vK)*(1.-m));/* na borda, o tom do pasto da ilha */diffuseColor.rgb=co*K.b;tn=texture2D(fN,q1).xyz*2.-1.;tn.y*=-1.;nk=mix(.35,.85,um)*(1.-p*.97)*(1.-tr*.45);`});
  M.agua=B.M.agua;const st=(o)=>{const m=new THREE.MeshStandardMaterial({vertexColors:true,...o});m.color.multiplyScalar(2.55);m.onBeforeCompile=nevoa;return m;};
  M.agua=st({color:0x0b0c09,roughness:.06,normalMap:T.roN,normalScale:new THREE.Vector2(.03,.03)});M.gente=st({roughness:.92,color:0x9a948c});M.gente.color.multiplyScalar(1/2.55);M.corvo=st({color:0x08080a,roughness:.6,side:THREE.DoubleSide});M.mato=st({roughness:1,side:THREE.DoubleSide});M.chama=st({color:0x120c06,emissive:0xffa040,emissiveIntensity:7});
  for(const[n,m,k]of[['cal','parede',0],['calVelha','parede',1],['ocre','parede',2],['pedra','rocha',0],['lapide','rocha',1],['seixo','rocha',2],['mad','misto',0],['tronco','misto',1],['ferro','misto',2],['breu','misto',3],['vidro','misto',4],['apagado','misto',5],['bronze','misto',6],['pano','misto',7]])M[n]={de:M[m],k};return M;};
const real=m=>m.de||m,tipo=m=>m.k||0;
/* ================= PEÇAS MAIS LEVES ================= */
export const viga=(a,b,w=.18,h=.18,torta=.02)=>{const d=b.clone().sub(a),l=d.length(),n=l>3.4&&torta?2:1,P=[],U=[],I=[],ox=R()*7,oy=R()*7,c=.18,Q=[[-1,-1+c],[-1+c,-1],[1-c,-1],[1,-1+c],[1,1-c],[1-c,1],[-1+c,1],[-1,1-c]];
  for(let i=0;i<=n;i++){const k=1+(R()-.5)*.1,tx=i&&i<n?(R()-.5)*torta*2:0,ty=i&&i<n?(R()-.5)*torta*2:0;for(let j=0;j<=8;j++){const q=Q[j%8];P.push(q[0]*w/2*k+tx,q[1]*h/2*k+ty,i/n*l);U.push(ox+j/8*(w+h)*1.6,oy+i/n*l*.42);}}
  for(let i=0;i<n;i++)for(let j=0;j<8;j++){const p=i*9+j;I.push(p,p+1,p+10,p,p+10,p+9);}
  for(const[o,s]of[[0,-1],[n*9,1]]){const z=P.length/3;for(let j=0;j<8;j++){P.push(P[(o+j)*3],P[(o+j)*3+1],P[(o+j)*3+2]);U.push(ox+Q[j][0]*w,oy+Q[j][1]*h);}for(let j=1;j<7;j++)s<0?I.push(z,z+j+1,z+j):I.push(z,z+j,z+j+1);}
  const g=geo(P,U,I),f=d.normalize(),up=Math.abs(f.y)>.95?V(1,0,0):V(0,1,0),x=up.clone().cross(f).normalize(),y=f.clone().cross(x);g.applyMatrix4(new THREE.Matrix4().makeBasis(x,y,f).setPosition(a));g.userData.fino=Math.max(w,h);return g;};
const sup=(g,c)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const v=[p.getX(i),p.getY(i),p.getZ(i)],q=v.map(a=>Math.max(-c,Math.min(c,a))),d=v.map((a,k)=>a-q[k]),l=Math.hypot(...d)||1,r=(1-c)*(1+.25*(noise(v[0]*2.1+9,v[1]*2.3+v[2])-.5));p.setXYZ(i,...q.map((a,k)=>a+d[k]/l*r));}g.computeVertexNormals();return g;};
export const bloco=()=>sup(new THREE.BoxGeometry(2,2,2,2,2,2),.80),blocoL=()=>new THREE.BoxGeometry(1.96,1.96,1.96);
export const pedraL=()=>{const g=new THREE.IcosahedronGeometry(.92,0);g.computeVertexNormals();return g;};
export const troncoL=(h,r)=>{const g=new THREE.CylinderGeometry(r*.84,r,h-r*3.4,5,1,true).toNonIndexed(),c=new THREE.ConeGeometry(r*.84,r*3.4,5,1,true).toNonIndexed();g.translate(0,(h-r*3.4)/2,0);c.translate(0,h-r*1.7,0);return une([g,c]);};
export const une=G=>{const o=G.map(g=>g.index?g.toNonIndexed():g),n=o.reduce((a,g)=>a+g.attributes.position.count,0),g=new THREE.BufferGeometry();for(const[k,q]of[['position',3],['normal',3],['uv',2]]){const a=new Float32Array(n*q);let z=0;for(const e of o){a.set(e.attributes[k].array,z);z+=e.attributes[k].array.length;}g.setAttribute(k,new THREE.BufferAttribute(a,q));}return g;};
/* ================= JUNTAR, COM NÍVEL DE DETALHE =================
   Tudo que é grande fica sempre; o que é fino ou miúdo só existe perto. Cada grupo pode ter uma zona, que o some quando algo o tapa. */
const LG=new Map();export const NIV=[];export const G={id:'geral',cel:40,zona:null};export const grupo=(id,cel=40,zona=null)=>{G.id=id;G.cel=cel;G.zona=zona;};
export const LOD={perto:26,pedra:18,pedraFim:58,sombra:46};
const bx=new THREE.Box3(),tm=V(0,0,0);
export const poe=(mt,g,m,tom=1,pe=null,nivel=null)=>{g.computeBoundingBox();bx.copy(g.boundingBox);if(m)bx.applyMatrix4(m);bx.getSize(tm);const e=bx.getCenter(V(0,0,0)),s=[tm.x,tm.y,tm.z].sort((a,b)=>b-a),fino=g.userData.fino??1;const pt=nivel??(s[0]<.85||fino<.105||s[1]<.12?1:0);
  const rm=real(mt),k=[rm.uuid,G.id,pt,Math.floor((e.x+400)/(pt?16:G.cel)),Math.floor((e.z+400)/(pt?20:G.cel))].join('|');if(!LG.has(k))LG.set(k,{mt:rm,pt,zona:G.zona,id:G.id,A:[]});LG.get(k).A.push([g,m,Array.isArray(tom)?tom:[tom,tom,tom],pe,tipo(mt)]);};
export const registra=(me,lo,hi,zona=null)=>{if(me.isInstancedMesh)me.computeBoundingSphere();else me.geometry.computeBoundingSphere();NIV.push({me,s:(me.isInstancedMesh?me.boundingSphere:me.geometry.boundingSphere).clone(),lo,hi,zona});return me;};
const b8=x=>Math.max(0,Math.min(255,Math.round(x*100)));
export const lotes=()=>{const L=[...LG.values()];LG.clear();return L;};
export const juntaUm=(cena,{mt,pt,zona,id,A})=>{const v=V(0,0,0),nm=new THREE.Matrix3(),I=new THREE.Matrix4();let n=0;const Q=A.map(([g,...r])=>{const q=g.index?g.toNonIndexed():g;n+=q.attributes.position.count;return[q,...r];}),P=new Float32Array(n*3),N=new Int8Array(n*4),U=new Float32Array(n*2),C=new Uint8Array(n*4),E=new Float32Array(n);let o=0;
   for(const[g,m0,t,pe,k]of Q){const m=m0||I;nm.getNormalMatrix(m);const p=g.attributes.position,q=g.attributes.normal,u=g.attributes.uv,c0=b8(t[0]),c1=b8(t[1]),c2=b8(t[2]),kk=Math.round(k/8*255);for(let i=0;i<p.count;i++,o++){v.fromBufferAttribute(p,i).applyMatrix4(m).toArray(P,o*3);E[o]=pe===null?v.y-base(v.x,-v.z):v.y-pe;v.fromBufferAttribute(q,i).applyMatrix3(nm).normalize();N[o*4]=Math.round(v.x*127);N[o*4+1]=Math.round(v.y*127);N[o*4+2]=Math.round(v.z*127);if(u){U[o*2]=u.getX(i);U[o*2+1]=u.getY(i);}C[o*4]=c0;C[o*4+1]=c1;C[o*4+2]=c2;C[o*4+3]=kk;}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,4,true));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('color',new THREE.BufferAttribute(C,4,true));g.setAttribute('aPe',new THREE.BufferAttribute(E,1));const me=new THREE.Mesh(g,mt);me.name=id;me.castShadow=!pt&&mt!==M.agua;me.receiveShadow=true;cena.add(me);return registra(me,0,pt?LOD.perto:1e9,zona);};
export const junta=cena=>{for(const q of lotes())juntaUm(cena,q);};
const pronta=(g,k)=>{const n=g.attributes.position.count,c=new Uint8Array(n*4);for(let i=0;i<n;i++){c[i*4]=c[i*4+1]=c[i*4+2]=100;c[i*4+3]=Math.round(k/8*255);}g.setAttribute('color',new THREE.BufferAttribute(c,4,true));if(!g.attributes.aPe){const e=new Float32Array(n);for(let i=0;i<n;i++)e[i]=g.attributes.position.getY(i);g.setAttribute('aPe',new THREE.BufferAttribute(e,1));}return g;};
/* níveis: [[geometria, de, até]]; o mesmo punhado de cópias troca de forma com a distância */
export const copias=(cena,niveis,mt,A,o={})=>{if(!A.length)return;const cel=o.cel||20,Z=new Map();if(!Array.isArray(niveis))niveis=[[niveis,0,1e9]];for(const a of A){const e=a[0].elements,k=Math.floor((e[12]+400)/cel)+'|'+Math.floor((e[14]+400)/cel);Z.has(k)?Z.get(k).push(a):Z.set(k,[a]);}
  const c=new THREE.Color();niveis.forEach(([g,lo,hi],q)=>{if(!o.cru)pronta(g,tipo(mt));for(const L of Z.values()){const im=new THREE.InstancedMesh(g,real(mt),L.length);L.forEach(([m,t],i)=>{im.setMatrixAt(i,m);const k=Array.isArray(t)?t:[t??1,t??1,t??1];im.setColorAt(i,c.setRGB(...k));});im.name=o.nome||'cop'+(copias.n=copias.n||new Map(),copias.n.has(A)||copias.n.set(A,copias.n.size),copias.n.get(A))+'.'+q;im.castShadow=o.sombra??true;im.receiveShadow=true;cena.add(im);registra(im,lo,hi,o.zona);}});};
/* escolhe o que se vê desta câmera; no jogo, roda a cada poucos quadros */
export const escolhe=cam=>{const p=cam.position,u=p.x,v=-p.z;let n=0;for(const q of NIV){const d=Math.max(0,p.distanceTo(q.s.center)-q.s.radius);q.me.visible=d>=q.lo&&d<q.hi&&!(q.zona&&q.zona(u,v,p.y,q.s));n+=q.me.visible;}return n;};
