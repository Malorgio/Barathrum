/* Estúdio do concept, com a água do trecho: espelho, cor de chá de brejo que deixa ver o fundo na beira, nata e linha de espuma suja.
   op.direta = um sol e um céu só, sem soma de luz: o mais perto do que o jogo faz em tempo real.
   Foto do concept: soma N quadros, cada um com o sol e um pedaço do céu em posições sorteadas.
   O resultado tem sombra macia, oclusão e feixe de luz sem truque pintado. É luz de estúdio: o jogo, em tempo real, fica mais simples. */
import {T,V,rnd,raiz} from './kit.js';
const R=rnd(4242);
export const LUZ={sol:V(-.74,.40,.56).normalize(),corSol:[1,.72,.44],fSol:5.2,ceuAlto:[.17,.25,.37],ceuBaixo:[.60,.50,.38],fCeu:1.15,bounce:.12,corB:[.55,.40,.28],nevoa:.0016,nevoaBaixa:0,alturaN:6,baseN:0,expo:1,foco:null,raio:90,ambN:[.42,.40,.37]};
const CEU=`  float hh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
  float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*n2(p);p=p*2.07+11.;a*=.5;}return s;}
  vec3 ceu(vec3 d){float y=max(d.y,0.);vec3 c=mix(cB,cA,pow(y,.42));float s=max(dot(d,sol),0.);c+=cS*(.06*pow(s,5.)+.25*pow(s,60.));vec2 p=d.xz/(y+.16)*1.1;float a=fb(p+vec2(3.,1.)+fb(p*1.6)*.9);float k=smoothstep(.40,.62,a),l=fb(p+vec2(3.,1.)+fb(p*1.6)*.9+vec2(sol.x,sol.z)*.16);vec3 nu=mix(cB*.40+cA*.2,cB*.95+cS*.085,smoothstep(-.03,.10,a-l+.02));return mix(c,nu,k*.85*smoothstep(0.,.10,y));}
`;
/* água: espelho plano, quebrado pela marola; a cada quadro a marola é sorteada de novo, e a soma borra o reflexo */
export const AG={tR:{value:null},mR:{value:new T.Matrix4()},cam:{value:V(0,0,0)},sol:{value:V(0,1,0)},cS:{value:V(1,1,1)},cA:{value:V(1,1,1)},cB:{value:V(1,1,1)},sd:{value:0},tm:{value:0},cL:{value:V(1,1,1)}};
export const aguaMat=(cor,ond,fundo,jan)=>new T.ShaderMaterial({uniforms:{...AG,cor:{value:V(...cor)},ond:{value:ond},tF:{value:fundo},mar:{value:0},jF:{value:new T.Vector4(...jan)}},side:T.DoubleSide,transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:'varying vec3 P;void main(){vec4 w=modelMatrix*vec4(position,1.);P=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:`varying vec3 P;uniform sampler2D tR;uniform mat4 mR;uniform vec3 cam,sol,cS,cA,cB,cor,cL;uniform float sd,ond,mar,tm;uniform sampler2D tF;uniform vec4 jF;
  ${CEU}
  float fu(vec2 p){vec2 q=(p-jF.xy)/jF.zw;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return -2.;float tn=float(textureSize(tF,0).x);vec2 t=q*tn-.5,f=fract(t);t=floor(t);
   #define FF(a,b) texelFetch(tF,ivec2(clamp(t+vec2(a,b),0.,tn-1.)),0).r
   return mix(mix(FF(0,0),FF(1,0),f.x),mix(FF(0,1),FF(1,1),f.x),f.y);}
  float al(vec2 p){return n2(p*vec2(1.7,2.3))*.5+n2(p*vec2(4.1,3.3)+7.)*.27+n2(p*9.3+3.)*.13+n2(p*21.)*.05;}
  void main(){vec3 d=normalize(P-cam);float D=length(P-cam);vec2 p=P.xz;float ab=smoothstep(135.,175.,p.y)+smoothstep(95.,130.,p.x);float cal=smoothstep(.30,.68,fb(p*.09+4.));float A=ond*mix(.035,.105,cal)*(1.+1.6*ab);A*=1./(1.+D*.012);
   float e=.035+D*.0016;vec2 pw=p+tm*vec2(.10,.07);float h0=al(pw),hx=al(pw+vec2(e,0.)),hz=al(pw+vec2(0.,e));vec3 n=normalize(vec3(-(hx-h0)/e*A,1.,-(hz-h0)/e*A));
   vec2 j=fract(sin(vec2(dot(gl_FragCoord.xy+sd*91.7,vec2(12.9898,78.233)),dot(gl_FragCoord.xy+sd*37.1,vec2(39.346,11.135))))*43758.5453)-.5;n=normalize(n+vec3(j.x,0.,j.y)*.030*(1.+ab));
   vec3 r=reflect(d,n);r.y=abs(r.y)+.002;vec3 Q=P+r*mix(5.,26.,smoothstep(5.,90.,D));vec4 q=mR*vec4(Q,1.);vec2 u=q.xy/q.w*.5+.5;u=clamp(u,.001,.999);vec4 t=texture2D(tR,u);vec3 s=ceu(r);float g=pow(max(dot(r,sol),0.),900.);vec3 R=mix(s+cS*g*6.*(1.-t.a),min(t.rgb,vec3(8.)),t.a);
   float F=.022+.978*pow(1.-max(dot(-d,n),0.),5.);F*=.94;
   /* quanto de água o olho atravessa até o lodo */
   float hf=max(mar-fu(p),0.),cam_=hf/max(-d.y,.12)*.75+hf*.6;vec3 Tr=exp(-cam_*vec3(1.7,2.3,3.6));float tr_=dot(Tr,vec3(.4,.4,.2));
   vec3 luz=(cA+cB)*(.75+.5*fb(p*.35));vec3 b=cor*luz*(1.-tr_);
   /* nata e palha miúda: junta na beira e nos remansos, em fios */
   float fio=n2(p*vec2(9.,9.)+3.*fb(p*1.3)),rem=smoothstep(.56,.74,fb(p*vec2(.45,.4)+9.)),bei=smoothstep(.42,.04,hf);float nata=(rem*.65+bei*.8)*smoothstep(.52,.72,fio)*smoothstep(.35,.6,n2(p*31.));
   float a=1.-(1.-F)*tr_;vec3 o=mix(b,R*1.,F)+0.;o=b*(1.-F)+R*F;o=mix(o,luz*vec3(.085,.080,.050),nata*.55);a=mix(a,1.,nata*.55);
   gl_FragColor=vec4(o,a);}`});
/* vivo: um quadro por vez, para andar: luz direta, sem soma, com serrilha tratada pela placa */
export function estudio(W,H,vivo=0){
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const rr=new T.WebGLRenderer({canvas:cv,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});rr.setPixelRatio(1);rr.setSize(W,H,false);rr.shadowMap.enabled=true;rr.shadowMap.type=T.PCFShadowMap;rr.outputColorSpace=T.LinearSRGBColorSpace;rr.toneMapping=T.NoToneMapping;rr.info.autoReset=false;
 const cena=new T.Scene();cena.add(raiz);const sol=new T.DirectionalLight(0xffffff,1),ceu=new T.DirectionalLight(0xffffff,1),hemi=new T.HemisphereLight(0xffffff,0xffffff,1);
 for(const[l,n]of[[sol,4096],[ceu,2048]]){l.castShadow=true;l.shadow.mapSize.set(n,n);cena.add(l,l.target);}cena.add(hemi);
 /* rebate: a cada quadro, uma luz larga sai de um ponto sorteado do chão ou da parede que o sol acerta. É a segunda batida da luz, com sombra. */
 const reb=new T.SpotLight(0xffffff,0,0,1.36,.25,2);reb.castShadow=true;reb.shadow.mapSize.set(1024,1024);reb.shadow.bias=-.002;reb.shadow.normalBias=.05;reb.shadow.camera.near=.15;reb.visible=false;cena.add(reb,reb.target);
 const A=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:vivo?2:0,depthTexture:new T.DepthTexture(W,H,T.UnsignedIntType)}),B=new T.WebGLRenderTarget(W,H,{type:T.FloatType,depthBuffer:false});
 const RF=new T.WebGLRenderTarget(W>>1,H>>1,{type:T.HalfFloatType}),vc=new T.PerspectiveCamera(),mir=V(0,0,0),pl=[new T.Plane(V(0,1,0),-.01)];AG.tR.value=RF.texture;const aguas=[];
 const q=new T.Mesh(new T.PlaneGeometry(2,2)),qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);q.frustumCulled=false;qs.add(q);
 const U={tC:{value:A.texture},tD:{value:A.depthTexture},tS:{value:null},mS:{value:new T.Matrix4()},iPV:{value:new T.Matrix4()},cam:{value:V(0,0,0)},w:{value:1},sd:{value:0},sol:{value:V(0,1,0)},cS:{value:V(1,1,1)},cA:{value:V(1,1,1)},cB:{value:V(1,1,1)},aN:{value:V(1,1,1)},nv:{value:new T.Vector4()},dent:{value:0},fx:{value:new T.Vector4()},viv:{value:vivo?1:0},hL:{value:[...Array(8)].map(()=>new T.Vector4(0,-99,0,0))}};
 const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const soma=new T.ShaderMaterial({uniforms:U,vertexShader:VS,depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,fragmentShader:`#include <packing>
  varying vec2 v;uniform sampler2D tC,tD,tS;uniform mat4 mS,iPV;uniform vec3 cam,sol,cS,cA,cB,aN;uniform float w,sd,dent;uniform vec4 nv;uniform vec4 fx;uniform vec4 hL[8];uniform float viv;
  float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031+sd*.37);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  ${CEU}
  float rho(vec3 p){return nv.x+nv.y*exp(-max(p.y-nv.w,0.)/nv.z)*(.45+1.1*fb(p.xz*.045+p.y*.03));}
  void main(){vec3 c=texture2D(tC,v).rgb;float z=texture2D(tD,v).r;vec4 a=iPV*vec4(v*2.-1.,z*2.-1.,1.);vec3 P=a.xyz/a.w,d=normalize(P-cam);float D=length(P-cam);if(z>=1.){c=dent>.5?cB*.6:ceu(d);D=230.;}
   /* o ponto da névoa é sorteado conforme a luz se perde no caminho: longe não vira pontinho branco */float od=0.,ot=0.;for(int i=0;i<6;i++){float f=(float(i)+.5)/6.;od+=rho(cam+d*D*f)*D/6.;}float kk=max(od/D,1e-5),u0=1.-exp(-kk*D),t=-log(1.-(viv>.5?.45:h(gl_FragCoord.xy))*u0*.9999)/kk,ip=u0/(kk*exp(-kk*t));for(int i=0;i<6;i++){float f=(float(i)+.5)/6.;ot+=rho(cam+d*t*f)*t/6.;}
   vec3 X=cam+d*t;vec4 s=mS*vec4(X,1.);vec3 sc=s.xyz/s.w;float vis=1.;if(all(greaterThan(sc.xy,vec2(0.)))&&all(lessThan(sc.xy,vec2(1.)))&&sc.z<1.)vis=step(sc.z-.0002,unpackRGBAToDepth(texture2D(tS,sc.xy)));
   float mu=dot(d,sol),g=.55,ph=(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)*.08;/* andando: um ponto fixo e a conta fechada, sem chuvisco */vec3 in_=(viv>.5?1.-exp(-od):rho(X)*ip*exp(-ot))*(cS*vis*ph*fx.x+aN);
   /* halo de lamparina na névoa: integral de 1/d² ao longo do olhar, até onde a vista bate */vec3 ha=vec3(0.);for(int i=0;i<8;i++)if(hL[i].w>0.){vec3 q=hL[i].xyz-cam;float b=dot(q,d),h_=sqrt(max(dot(q,q)-b*b,.012));ha+=vec3(1.,.55,.24)*hL[i].w*.0796*rho(hL[i].xyz)*exp(-rho(hL[i].xyz)*.5*length(q))*(atan((D-b)/h_)+atan(b/h_))/h_;}
   gl_FragColor=vec4((min(c,vec3(30.))*exp(-od)+min(in_,vec3(20.))+min(ha,vec3(6.)))*w,1.);}`});
 const fim=new T.ShaderMaterial({uniforms:{t:{value:B.texture},e:{value:1}},vertexShader:VS,depthTest:false,fragmentShader:`varying vec2 v;uniform sampler2D t;uniform float e;
  vec3 aces(vec3 x){const mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
  void main(){vec3 c=aces(texture2D(t,v).rgb*e);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.06);vec2 p=v-.5;c*=1.-.35*dot(p,p);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c,1.);}`});
 const dir=(l,d,c,r)=>{l.target.position.copy(c);l.position.copy(c).addScaledVector(d,320);const k=l.shadow.camera;k.left=k.bottom=-r;k.right=k.top=r;k.near=1;k.far=700;k.updateProjectionMatrix();l.shadow.bias=-.00004-r*8e-7;l.shadow.normalBias=2*r/l.shadow.mapSize.x*2.8;l.target.updateMatrixWorld();l.updateMatrixWorld();};
 async function foto(cam,N,op={}){const Z={...LUZ,...op},MA=Z.mare||0;pl[0].constant=-(MA+.01);if(aguas[0]){aguas[0].position.y=MA;aguas[0].material.uniforms.mar.value=MA;}for(let i=0;i<8;i++){const l=(Z.halos||[])[i];l?U.hL.value[i].set(...l):U.hL.value[i].set(0,-99,0,0);}const c0=Z.foco||cam.position;const col=(l,c,f)=>{l.color.setRGB(c[0],c[1],c[2]);l.intensity=f;};
  rr.setRenderTarget(B);rr.setClearColor(0,0);rr.clear();hemi.color.setRGB(...Z.ambN);hemi.groundColor.setRGB(...Z.corB);hemi.intensity=Z.bounce*Math.PI;reb.visible=!!Z.rebate;let info=null;const ex=V(0,0,0),ey=V(0,0,0);ex.crossVectors(Z.sol,V(0,1,0)).normalize();ey.crossVectors(Z.sol,ex);
  const g2=1.324717957;for(let i=0;i<N;i++){const a=R()*6.283,r=vivo?0:Math.sqrt(R())*.011;ceu.visible=!Z.direta;const s=Z.sol.clone().addScaledVector(ex,Math.cos(a)*r).addScaledVector(ey,Math.sin(a)*r).normalize();dir(sol,Z.direta?Z.sol:s,c0,Z.raio);col(sol,Z.corSol,Z.fSol);
   const u1=(.5+i/g2)%1,u2=(.5+i/(g2*g2))%1,y=mix2(.03,1,u1),f=Math.sqrt(1-y*y),an=u2*6.283,d=V(Math.cos(an)*f,y,Math.sin(an)*f);dir(ceu,d,c0,Z.raio);const k=Math.pow(y,.42);col(ceu,[0,1,2].map(q=>Z.ceuBaixo[q]*(1-k)+Z.ceuAlto[q]*k),Z.direta?0:6.283*Z.fCeu*.62);if(Z.direta){hemi.color.setRGB(...[0,1,2].map(q=>(Z.ceuAlto[q]*.5+Z.ceuBaixo[q]*.5)));hemi.groundColor.setRGB(...Z.corB);hemi.intensity=Z.fCeu*2.3;}
   if(Z.rebate){const L_=Z.rebate,b=L_[i%L_.length],q=k_=>b.a[k_]+(b.b[k_]-b.a[k_])*R();reb.position.set(q(0),q(1),q(2));reb.target.position.copy(reb.position).add(V(...b.d));reb.target.updateMatrixWorld();reb.updateMatrixWorld();col(reb,b.c,b.f*L_.length);}
   AG.cam.value.copy(cam.position);AG.sol.value.copy(Z.sol);AG.cS.value.set(...Z.corSol).multiplyScalar(Z.fSol);AG.cA.value.set(...Z.ceuAlto);AG.cB.value.set(...Z.ceuBaixo);AG.sd.value=vivo?1:R()*100;AG.tm.value=Z.tempo||0;
   cam.clearViewOffset();cam.updateProjectionMatrix();cam.updateMatrixWorld();cam.getWorldDirection(mir);vc.position.set(cam.position.x,2*MA-cam.position.y,cam.position.z);vc.up.set(0,1,0);vc.lookAt(cam.position.x+mir.x,2*MA-cam.position.y-mir.y,cam.position.z+mir.z);vc.updateMatrixWorld();vc.projectionMatrix.copy(cam.projectionMatrix);vc.projectionMatrixInverse.copy(cam.projectionMatrixInverse);AG.mR.value.multiplyMatrices(vc.projectionMatrix,vc.matrixWorldInverse);
   rr.info.reset();rr.shadowMap.autoUpdate=!vivo;if(vivo)rr.shadowMap.needsUpdate=!!Z.sombra;if(!Z.semEspelho){for(const a of aguas)a.visible=false;rr.clippingPlanes=pl;rr.setRenderTarget(RF);rr.setClearColor(0,0);rr.clear();rr.render(cena,vc);rr.clippingPlanes=[];}for(const a of aguas)a.visible=true;rr.shadowMap.autoUpdate=false;
   if(!vivo)cam.setViewOffset(W,H,R()-.5,R()-.5,W,H);cam.updateMatrixWorld();cam.updateProjectionMatrix();rr.setRenderTarget(A);rr.setClearColor(0,1);rr.clear();rr.render(cena,cam);if(!i)info={tri:rr.info.render.triangles,des:rr.info.render.calls};
   U.tS.value=sol.shadow.map.texture;U.mS.value.copy(sol.shadow.matrix);U.iPV.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).invert();U.cam.value.copy(cam.position);U.w.value=1/N;U.sd.value=vivo?1:R()*100;U.sol.value.copy(Z.sol);U.cS.value.set(...Z.corSol).multiplyScalar(Z.fSol);U.cA.value.set(...Z.ceuAlto);U.cB.value.set(...Z.ceuBaixo);U.aN.value.set(...Z.ambN).multiplyScalar(Z.ambF??.9);U.nv.value.set(Z.nevoa,Z.nevoaBaixa,Z.alturaN,Z.baseN);U.dent.value=Z.dentro?1:0;U.fx.value.x=Z.feixe??1;
   q.material=soma;rr.setRenderTarget(B);rr.autoClear=false;rr.render(qs,qc);rr.autoClear=true;if(!vivo){rr.getContext().finish();await new Promise(z=>setTimeout(z,40));}if(rr.getContext().isContextLost())throw Error('contexto perdido em '+i);}
  cam.clearViewOffset();cam.updateProjectionMatrix();fim.uniforms.e.value=Z.expo;q.material=fim;rr.setRenderTarget(null);rr.render(qs,qc);return info;}
 const salva=async nome=>{const b=await new Promise(z=>cv.toBlob(z,'image/jpeg',.93));await fetch('/salva?n='+nome,{method:'POST',body:b});return b.size;};
 /* um quadro só, sem soma: custo cru do que a câmera vê (sem passe de sombra) */
 const conta_=cam=>{cam.updateMatrixWorld();const s1=sol.castShadow;sol.castShadow=ceu.castShadow=reb.castShadow=false;rr.info.reset();rr.setRenderTarget(A);rr.render(cena,cam);const o={tri:rr.info.render.triangles,des:rr.info.render.calls};sol.castShadow=ceu.castShadow=reb.castShadow=s1;return o;};
 return{cv,rr,cena,foto,salva,conta:conta_,aguas,sol,ceu};}
const mix2=(a,b,t)=>a+(b-a)*t;
