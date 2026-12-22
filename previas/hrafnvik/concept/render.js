/* Estúdio do concept: soma N quadros com sol e céu sorteados (sombra macia, oclusão, névoa atravessada pela luz) e reflete a cena na água.
   É luz de estúdio: no jogo, em tempo real, fica mais simples. Base: concept de Sete Selos. */
import{T,V,rnd,raiz,SEM,LV,GL}from'./kit.js';
const R=rnd(4242),mix2=(a,b,t)=>a+(b-a)*t;
export const LUZ={sol:V(0,1,0),corSol:[1,.93,.82],fSol:4,ceuAlto:[.30,.36,.42],ceuBaixo:[.52,.55,.57],fCeu:1,bounce:.10,corB:[.20,.21,.19],nevoa:.0008,nevoaBaixa:.004,alturaN:9,baseN:0,expo:1,raio:120,ambN:[.42,.46,.50],ambF:.9,nub:0,feixe:1};
const CEU=`float hh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
  float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
  float fb2(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*n2(p);p=p*2.07+11.;a*=.5;}return s;}
  uniform vec3 sol,cS,cA,cB;uniform float nub;
  vec3 ceu(vec3 d){float y=max(d.y,0.);vec3 c=mix(cB,cA,pow(y,.5));float s=max(dot(d,sol),0.);c+=cS*(.03*pow(s,6.)+.20*pow(s,90.));vec2 p=d.xz/(y+.22)*.9;float a=fb2(p+vec2(3.,1.)+fb2(p*1.6)*.9)+nub;float k=smoothstep(.34,.60,a);float l=fb2(p+vec2(3.,1.)+fb2(p*1.6)*.9+sol.xz*.16)+nub;vec3 nu=mix(cB*.50+cA*.12,cB*1.05+cS*.05,smoothstep(-.05,.12,a-l+.02));return mix(c,nu,k*.9*smoothstep(-.02,.10,y));}`;
export function estudio(W,H){
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const rr=new T.WebGLRenderer({canvas:cv,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});rr.setPixelRatio(1);rr.setSize(W,H,false);rr.shadowMap.enabled=true;rr.shadowMap.type=T.PCFShadowMap;rr.outputColorSpace=T.LinearSRGBColorSpace;rr.toneMapping=T.NoToneMapping;rr.info.autoReset=false;rr.clippingPlanes=[new T.Plane(V(0,1,0),1e6)];
 const cena=new T.Scene();cena.add(raiz);const sol=new T.DirectionalLight(0xffffff,1),ceu=new T.DirectionalLight(0xffffff,1),hemi=new T.HemisphereLight(0xffffff,0xffffff,1);
 for(const[l,n]of[[sol,4096],[ceu,2048]]){l.castShadow=true;l.shadow.mapSize.set(n,n);cena.add(l,l.target);}cena.add(hemi);
 const w2=W>>1,h2=H>>1,A=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(W,H,T.UnsignedIntType)}),E=new T.WebGLRenderTarget(w2,h2,{type:T.HalfFloatType}),B=new T.WebGLRenderTarget(W,H,{type:T.FloatType,depthBuffer:false});
 const q=new T.Mesh(new T.PlaneGeometry(2,2)),qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);q.frustumCulled=false;qs.add(q);
 const UC={sol:{value:V(0,1,0)},cS:{value:V(1,1,1)},cA:{value:V(1,1,1)},cB:{value:V(1,1,1)},nub:{value:0}};
 const U={...UC,tC:{value:A.texture},tD:{value:A.depthTexture},tS:{value:null},mS:{value:new T.Matrix4()},iPV:{value:new T.Matrix4()},cam:{value:V(0,0,0)},w:{value:1},sd:{value:0},aN:{value:V(1,1,1)},nv:{value:new T.Vector4()},fx:{value:1},boca:{value:0}};
 const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
 /* ---- água preta: espelha a cena; de cima mostra só o fundo escuro ---- */
 const vPV={value:new T.Matrix4()},ond={value:1},tempo={value:0};
 const agua=new T.Mesh(new T.PlaneGeometry(6000,6000,1,1).rotateX(-Math.PI/2),new T.ShaderMaterial({uniforms:{...UC,tE:{value:E.texture},vPV,ond,s:tempo,amb:U.aN},vertexShader:'varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:`varying vec3 p;uniform sampler2D tE;uniform mat4 vPV;uniform float ond,s;uniform vec3 amb;${GL}${CEU}
  float ho(vec2 q){return vn(vec3(q*vec2(.55,.9),s))*.55+vn(vec3(q*vec2(1.7,2.4)+3.,s*1.6))*.25+vn(vec3(q*vec2(5.,6.5),s*2.))*.085+vn(vec3(q*.13,s*.4))*1.1;}
  void main(){vec3 d=p-cameraPosition;float D=length(d);d/=D;float e=.05+D*.0012;float a=ho(p.xz),bx=ho(p.xz+vec2(e,0.)),bz=ho(p.xz+vec2(0.,e));float zona=.35+.9*smoothstep(.35,.7,fb(vec3(p.xz*.02,2.)));vec2 g=vec2(bx-a,bz-a)/e*.075*ond*zona/(1.+D*.006);vec3 n=normalize(vec3(-g.x,1.,-g.y));
   vec3 r=reflect(d,n);r.y=abs(r.y)+.002;vec4 c=vPV*vec4(p+vec3(n.x,0.,n.z)*min(D,70.)*.9,1.);vec2 u=c.xy/c.w*.5+.5;vec4 t=texture2D(tE,clamp(u,.002,.998));vec3 re=mix(ceu(normalize(r)),min(t.rgb,vec3(20.)),t.a);
   float f=.02+.98*pow(1.-max(dot(-d,n),0.),5.);vec3 fundo=vec3(.0045,.0075,.0085)*(amb*2.+.25);gl_FragColor=vec4(mix(fundo,re,clamp(f*.96,0.,1.)),1.);}`}));agua.receiveShadow=false;agua.frustumCulled=false;cena.add(agua);
 const soma=new T.ShaderMaterial({uniforms:U,vertexShader:VS,depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,fragmentShader:`#include <packing>
  varying vec2 v;uniform sampler2D tC,tD,tS;uniform mat4 mS,iPV;uniform vec3 cam,aN;uniform float w,sd,fx,boca;uniform vec4 nv;${CEU}
  float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031+sd*.37);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float n3(vec3 p){float k=floor(p.y),f=fract(p.y);f=f*f*(3.-2.*f);return mix(n2(p.xz+k*17.3),n2(p.xz+k*17.3+17.3),f);}
  float rho(vec3 p){float a=n3(p*vec3(.018,.05,.018))*.55+n3(p*vec3(.05,.11,.05)+7.)*.3+n3(p*.14)*.15;float b=nv.y*exp(-max(p.y-nv.w,0.)/nv.z)*smoothstep(.22,.74,a)*2.;b+=boca*exp(-max(p.y,0.)/26.)*smoothstep(-95.,-250.,p.x)*(.5+a);return nv.x+b;}
  void main(){vec3 c=texture2D(tC,v).rgb;float z=texture2D(tD,v).r;vec4 a=iPV*vec4(v*2.-1.,z*2.-1.,1.);vec3 P=a.xyz/a.w,d=normalize(P-cam);float D=length(P-cam);if(z>=1.){c=ceu(d);D=700.;}
   float t0=h(gl_FragCoord.xy),t=t0*D,od=0.,ot=0.;for(int i=0;i<6;i++){float f=(float(i)+h(gl_FragCoord.yx+float(i)*7.))/6.;od+=rho(cam+d*D*f)*D/6.;ot+=rho(cam+d*t*f)*t/6.;}
   vec3 X=cam+d*t;vec4 s=mS*vec4(X,1.);vec3 sc=s.xyz/s.w;float vis=1.;if(all(greaterThan(sc.xy,vec2(0.)))&&all(lessThan(sc.xy,vec2(1.)))&&sc.z<1.)vis=step(sc.z-.0004,unpackRGBAToDepth(texture2D(tS,sc.xy)));
   float mu=dot(d,sol),g=.55,ph=(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)*.08;vec3 in_=rho(X)*D*exp(-ot)*(cS*vis*ph*fx+aN);
   gl_FragColor=vec4((min(c,vec3(24.))*exp(-od)+min(in_,vec3(12.)))*w,1.);}`});
 const fim=new T.ShaderMaterial({uniforms:{t:{value:B.texture},e:{value:1},px:{value:new T.Vector2(1/W,1/H)}},vertexShader:VS,depthTest:false,fragmentShader:`varying vec2 v;uniform sampler2D t;uniform float e;uniform vec2 px;
  vec3 aces(vec3 x){const mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
  void main(){vec3 k=texture2D(t,v).rgb;/* halo curto em volta do fogo */vec3 b=vec3(0.);float n=0.;for(int i=0;i<40;i++){float a=float(i)*2.4,r=sqrt(float(i)+.5)*3.2;vec3 q=texture2D(t,v+vec2(cos(a),sin(a))*r*px).rgb*e;float g=exp(-r*.11);b+=max(q-1.6,0.)*g;n+=g;}vec3 c=aces(k*e+min(b/n,vec3(3.))*.5);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,.90);vec2 p=v-.5;c*=1.-.32*dot(p,p);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c,1.);}`});
 const dir=(l,d,c,r)=>{l.target.position.copy(c);l.position.copy(c).addScaledVector(d,520);const k=l.shadow.camera;k.left=k.bottom=-r;k.right=k.top=r;k.near=1;k.far=1000;k.updateProjectionMatrix();l.shadow.bias=-.00005-r*8e-7;l.shadow.normalBias=2*r/l.shadow.mapSize.x*2.6;l.target.updateMatrixWorld();l.updateMatrixWorld();};
 /* sombra da serra que fica fora do quadro de sombra: a página informa quanto sol chega (op.fSol já vem com isso) */
 const vc=new T.PerspectiveCamera(),corte=[new T.Plane(V(0,1,0),.02)],semcorte=[new T.Plane(V(0,1,0),1e6)];
 const reflete=cam=>{cam.updateMatrixWorld();const p=V(0,0,0).setFromMatrixPosition(cam.matrixWorld),f=V(0,0,0);cam.getWorldDirection(f);const up=V(0,1,0).applyQuaternion(cam.quaternion);vc.position.set(p.x,-p.y,p.z);vc.up.set(up.x,-up.y,up.z).negate();vc.up.set(-up.x,up.y,-up.z).multiplyScalar(-1);vc.up.set(up.x,-up.y,up.z);vc.lookAt(p.x+f.x,-p.y-f.y,p.z+f.z);vc.near=cam.near;vc.far=cam.far;vc.projectionMatrix.copy(cam.projectionMatrix);vc.projectionMatrixInverse.copy(cam.projectionMatrixInverse);vc.updateMatrixWorld();vPV.value.multiplyMatrices(vc.projectionMatrix,vc.matrixWorldInverse);
  agua.visible=false;rr.clippingPlanes=corte;rr.setRenderTarget(E);rr.setClearColor(0,0);rr.clear();rr.render(cena,vc);rr.clippingPlanes=semcorte;agua.visible=true;};
 async function foto(cam,N,op={}){const Z={...LUZ,...op},c0=Z.foco||cam.position;const col=(l,c,f)=>{l.color.setRGB(c[0],c[1],c[2]);l.intensity=f;};
  rr.setRenderTarget(B);rr.setClearColor(0,0);rr.clear();hemi.color.setRGB(...Z.ambN);hemi.groundColor.setRGB(...Z.corB);hemi.intensity=Z.bounce*Math.PI;LV.value.set(...Z.ambN).multiplyScalar(Z.veu??1.25);ond.value=Z.onda??1;
  UC.sol.value.copy(Z.sol);UC.cS.value.set(...Z.corSol).multiplyScalar(Z.fSol);UC.cA.value.set(...Z.ceuAlto);UC.cB.value.set(...Z.ceuBaixo);UC.nub.value=Z.nub;U.aN.value.set(...Z.ambN).multiplyScalar(Z.ambF);U.nv.value.set(Z.nevoa,Z.nevoaBaixa,Z.alturaN,Z.baseN);U.fx.value=Z.feixe;U.boca.value=Z.boca||0;
  const ex=V(0,0,0).crossVectors(Z.sol,V(0,1,.01)).normalize(),ey=V(0,0,0).crossVectors(Z.sol,ex),g2=1.324717957;let info=null;
  for(let i=0;i<N;i++){const a=R()*6.283,r=Math.sqrt(R())*(Z.maciez??.02);SEM.value=R();tempo.value=i/N*.35;dir(sol,Z.sol.clone().addScaledVector(ex,Math.cos(a)*r).addScaledVector(ey,Math.sin(a)*r).normalize(),c0,Z.raio);col(sol,Z.corSol,Z.fSol);
   const u1=(.5+i/g2)%1,u2=(.5+i/(g2*g2))%1,y=mix2(.05,1,u1),f=Math.sqrt(1-y*y),an=u2*6.283;dir(ceu,V(Math.cos(an)*f,y,Math.sin(an)*f),c0,Z.raio);const k=Math.pow(y,.42);col(ceu,[0,1,2].map(q=>Z.ceuBaixo[q]*(1-k)+Z.ceuAlto[q]*k),6.283*Z.fCeu*.62);
   cam.setViewOffset(W,H,R()-.5,R()-.5,W,H);cam.updateMatrixWorld();cam.updateProjectionMatrix();rr.info.reset();rr.shadowMap.autoUpdate=true;reflete(cam);rr.shadowMap.autoUpdate=false;
   rr.setRenderTarget(A);rr.setClearColor(0,1);rr.clear();rr.render(cena,cam);if(!i)info={tri:rr.info.render.triangles,des:rr.info.render.calls};
   U.tS.value=sol.shadow.map.texture;U.mS.value.copy(sol.shadow.matrix);U.iPV.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).invert();U.cam.value.copy(cam.position);U.w.value=1/N;U.sd.value=R()*100;
   q.material=soma;rr.setRenderTarget(B);rr.autoClear=false;rr.render(qs,qc);rr.autoClear=true;rr.getContext().finish();if(i<2)console.log('quadro',i,performance.now()|0);await new Promise(z=>setTimeout(z,15));if(rr.getContext().isContextLost())throw Error('contexto perdido em '+i);}
  cam.clearViewOffset();cam.updateProjectionMatrix();fim.uniforms.e.value=Z.expo;q.material=fim;rr.setRenderTarget(null);rr.render(qs,qc);return info;}
 const salva=async nome=>{const b=await new Promise(z=>cv.toBlob(z,'image/jpeg',.93));await fetch('/salva?n='+nome,{method:'POST',body:b});return b.size;};
 /* um quadro cru, sem sombra nem reflexo: o que a câmera vê */
 const conta=cam=>{cam.updateMatrixWorld();rr.shadowMap.autoUpdate=false;rr.info.reset();rr.setRenderTarget(A);rr.render(cena,cam);return{tri:rr.info.render.triangles,des:rr.info.render.calls};};
 return{cv,rr,cena,foto,salva,conta};}
