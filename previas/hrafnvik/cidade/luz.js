/* Luz e material em tempo real para o trecho. O mesmo material do concept, com três trocas: ruído lido de uma textura 3D (não calculado), oclusão por conta (armazém e embaixo do cais) e névoa por altura */
import*as K from'../concept/kit.js';import*as M from'./medidas.js';const{T,V}=K;
export function ruido(){const n=96,S=6,sd=[];/* período de 16 células */const R=K.rnd(77);for(let o=0;o<4;o++){const w=16<<o,a=new Float32Array(w*w*w);for(let i=0;i<a.length;i++)a[i]=R();sd.push([w,a]);}
 const N=128,D=new Uint8Array(N*N*N*2),am=[.5,.25,.125,.095];for(let o=0;o<4;o++){}
 const T1=sd.map(([w])=>{const i0=new Uint16Array(N),i1=new Uint16Array(N),f=new Float32Array(N);for(let i=0;i<N;i++){const x=i/N*w,k=Math.floor(x),t=x-k;i0[i]=k%w;i1[i]=(k+1)%w;f[i]=t*t*(3-2*t);}return[i0,i1,f];});
 const v=(o,x,y,z)=>{const[w,a]=sd[o],[i0,i1,f]=T1[o],X0=i0[x],X1=i1[x],Y0=i0[y]*w,Y1=i1[y]*w,Z0=i0[z]*w*w,Z1=i1[z]*w*w,fx=f[x],fy=f[y],fz=f[z];const a0=a[X0+Y0+Z0]*(1-fx)+a[X1+Y0+Z0]*fx,a1=a[X0+Y1+Z0]*(1-fx)+a[X1+Y1+Z0]*fx,b0=a[X0+Y0+Z1]*(1-fx)+a[X1+Y0+Z1]*fx,b1=a[X0+Y1+Z1]*(1-fx)+a[X1+Y1+Z1]*fx;return(a0*(1-fy)+a1*fy)*(1-fz)+(b0*(1-fy)+b1*fy)*fz;};
 let k=0;for(let z=0;z<N;z++)for(let y=0;y<N;y++)for(let x=0;x<N;x++){const b=v(0,x,y,z);D[k++]=b*255;D[k++]=(b*am[0]+v(1,x,y,z)*am[1]+v(2,x,y,z)*am[2]+v(3,x,y,z)*am[3])*255;}
 const t=new T.Data3DTexture(D,N,N,N);t.format=T.RGFormat;t.type=T.UnsignedByteType;t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.unpackAlignment=1;t.needsUpdate=true;return t;}
export const U={tN:{value:null},arm:{value:[]},armD:{value:[]},nv:{value:V(0,0,0)},nk:{value:new T.Vector4()},lp:{value:[...Array(5)].map(()=>new T.Vector4(0,-99,0,0))},armX:{value:[]},tB:{value:null}};
export const GLN=`precision highp sampler3D;uniform sampler3D tN;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec3 p){return texture(tN,p*.0625).r;}float fb(vec3 p){return texture(tN,p*.0625).g;}
uniform mat4 arm[11];uniform vec4 armD[11];uniform float armX[11];uniform sampler2D tB;uniform vec3 nv;uniform vec4 nk;uniform vec4 lp[5];
/* lampiões: difusa e um brilho curto, com alcance de 15 m. A luz física completa do three custava quase metade do quadro */
vec3 lampioes(vec3 p,vec3 n,vec3 dif,float rug){vec3 s=vec3(0.),v=normalize(cameraPosition-p);for(int i=0;i<5;i++){vec3 l=lp[i].xyz-p;float d2=dot(l,l);if(d2>225.||lp[i].w<=0.)continue;float d=sqrt(d2);l/=d;float k=d2/225.;k=1.-k*k;float e=lp[i].w*max(dot(n,l),0.)*k*k/max(pow(d,1.6),.05);float r=1.-rug;s+=e*(dif*.3183+vec3(.5*r*r)*pow(max(dot(n,normalize(l+v)),0.),mix(8.,60.,r)));}return s*vec3(1.,.445,.195);}
/* quanto céu chega: dentro do armazém cai com a distância da porta; embaixo do cais é escuro */
float ocl(vec3 p,vec3 n){float o=1.+1.1*(1.-abs(n.y));/* parede de fora recebe luz rebatida do chão e da rocha */vec3 q=p+n*.14;for(int i=0;i<11;i++){if(abs(p.x-armX[i])>7.6||p.z>9.||p.z<-26.)continue;vec3 l=(arm[i]*vec4(q,1.)).xyz;vec4 d=armD[i];float te=mix(${M.HE.toFixed(2)},d.z,1.-min(abs(l.x)/d.x,1.));if(abs(l.x)<d.x&&l.z>-d.y&&l.z<d.y+(l.y>3.5?.7:0.)&&l.y>-.3&&l.y<te){float a=length(vec3(max(abs(l.x)-1.4,0.),max(l.y-3.,0.),l.z-d.y)),b=length(vec3(l.x,l.y-5.6,l.z-d.y)),c=length(vec3(max(abs(l.x)-.8,0.),l.y-d.w-1.2,l.z+d.y));o=min(o,.17+.85*exp(-a*.27)+.40*exp(-b*.35)+.60*exp(-c*.36));}else{float b=smoothstep(.0,1.6,l.y)*.0;o*=1.-.35*smoothstep(1.4,.0,max(max(abs(l.x)-d.x,abs(l.z)-d.y),0.)+max(l.y-5.,0.));}}
 if(q.y<1.96&&p.x>-76.&&p.x<130.){float b=p.z-texture2D(tB,vec2((p.x+130.)/384.,.5)).r;if(b>-1.4&&b<6.7)o*=.22+.4*smoothstep(1.6,-.2,q.y);}return clamp(o,0.,2.1);}
vec3 veste(vec3 c,vec3 p){vec3 d=p-cameraPosition;float D=length(d);float y0=cameraPosition.y,y1=p.y,H=nk.z,m=abs(y1-y0)>.05?H*(exp(-max(y0,0.)/H)-exp(-max(y1,0.)/H))/(y1-y0):exp(-max(y0,0.)/H);float t=D*(nk.x+nk.y*max(m,0.));return mix(nv,c,exp(-t));}`;
/* rocha e chão do concept com três economias: só se calcula a camada que aparece; o grão miúdo some além de 70 m; a mistura contra repetição para longe */
const TXR=`
vec3 um(sampler2D t,vec2 u,float D){return D<45.?fo(t,u):texture2D(t,u).rgb;}
float triL(vec3 p,vec3 a,float s,float D){a=pow(a,vec3(4.));a/=a.x+a.y+a.z;float c=0.;if(a.x>.08)c+=a.x*lu(um(tRoc,p.zy*s,D));if(a.y>.08)c+=a.y*lu(um(tRoc,p.xz*s,D));if(a.z>.08)c+=a.z*lu(um(tRoc,p.xy*s,D));return c;}
vec3 rochaR(vec3 p,vec3 n,float D,out float H,out float mol){vec3 a=abs(n);float r=triL(p,a,.11,D),r2=D<70.?mix(triL(p+9.,a,.62,99.),.011,smoothstep(40.,70.,D)):.011;float ba=fb(vec3(p.x*.018,p.y*.16+fb(p*.02)*7.+.7,p.z*.018));
 vec3 c=mix(vec3(.135,.137,.138),vec3(.225,.219,.206),smoothstep(.30,.70,ba))*(.75+.5*vn(p*vec3(.4,.9,.4)));c*=.52+5.2*r+3.*r2;c*=.72+.55*fb(p*vec3(.05,.03,.05));float pe=1.-a.y,ve=fb(vec3(p.x*.55,p.y*.02,p.z*.55));mol=smoothstep(.52,.68,ve)*pe;c*=1.-.62*mol;
 float fe=0.;if(D<120.){fe=fb(vec3(p.x*.17,p.y*.022,p.z*.17)+5.);fe=smoothstep(.022,.0,abs(fe-.5))*pe;c*=1.-.22*fe;}if(D<90.)c=mix(c,vec3(.20,.205,.17)*(.7+4.8*r2),smoothstep(.6,.72,fb(p*.7+3.))*.28);H=r*.8+r2*.14-fe*.03;return c;}`;
const CHAO=`float D=distance(vP,cameraPosition),sl=vNW.y,b=fb(vP*.33),d=fb(vP*1.9),s=smoothstep(.87,.72,sl+.16*(b-.5)),kp=smoothstep(.35,.65,vC.x+(d-.5)*.5),kt=smoothstep(.30,.70,vC.y+(d-.5)*.7);rg=.98;c=vec3(0.);
 if(s<.995){if(kp<.995){if(kt<.995){float a=fb(vP*.05);vec3 gr=um(tGra,vP.xz*.23,D);gr=mix(vec3(lu(gr)),gr,.62)*vec3(.46,.50,.30);gr=mix(gr,vec3(.17,.125,.062)*(.5+4.4*lu(gr)),smoothstep(.42,.64,a)*.75);c=gr*(.5+.95*b);}
   if(kt>.005){vec3 te=um(tTer,vP.xz*.36,D);te=mix(vec3(lu(te)),te,.45)*vec3(.62,.54,.44)*(.6+.8*b);c=mix(c,te,kt);}}H=d*.03;
  if(kp>.005){vec3 pe=um(tPed,vP.xz*.34,D);float lp=lu(pe);pe=mix(vec3(lp),pe,.35)*vec3(.40,.405,.41)*(.55+.8*b);c=mix(c,pe,kp);H=mix(H,lp*.05,kp);}
  float mp=max(kp,smoothstep(.4,.8,vC.y)),po=mp>.01?smoothstep(.56,.66,fb(vP*.42+31.))*mp:0.;c*=1.-.45*po;rg=mix(mix(.95,.72,kp),.34,po);}
 if(s>.005){float Hr,mo;vec3 ro=rochaR(vP,vNW,D,Hr,mo);c=mix(c,ro,s);H=mix(H,Hr,s);rg=mix(rg,mix(.86,.34,mo),s);}
 if(vP.y<1.5){float ma=smoothstep(1.5,.2,vP.y);c*=1.-.68*ma;c=mix(c,vec3(.035,.042,.018),ma*.5*smoothstep(.4,.6,d));rg=mix(rg,.62,ma);}`;
/* tudo que está além de 44 m: cor média do material, já calculada por peça */
const LONGE=`c=vC*(.62+.76*fb(vP*.9));float ma=smoothstep(1.5,.3,vP.y);c*=1.-.6*ma;rg=mix(.88,.4,ma);H=0.;`;
const mx=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),ve=(a,k)=>a.map(v=>v*k);
export const corLonge={alcatrao:R=>ve(mx([.020,.0145,.011],[.135,.088,.055],.27*(.55+.8*R)),.90),cinza:R=>ve(mx([.062,.054,.045],[.30,.275,.235],.27*(.55+.8*R)),.97),pinho:R=>ve(mx([.17,.10,.052],[.46,.31,.165],.27*(.55+.8*R)),.97),casca:R=>ve([.042,.036,.030],.6+.8*R),pedra:R=>mx(ve(mx([.145,.147,.15],[.33,.315,.285],R),.53),[.079,.089,.036],.18),escama:R=>R>.93?[.13,.12,.105]:ve(mx([.028,.021,.016],[.115,.082,.056],R*R),.95),ferro:()=>[.085,.07,.06],osso:()=>[.42,.38,.30],peixe:()=>[.32,.26,.19],corda:()=>[.17,.13,.085]};
export function prepara(){U.tN.value=ruido();U.arm.value=M.ARM.map(a=>new T.Matrix4().makeRotationY(a.a).setPosition(a.X,a.y,a.Z).invert());U.armD.value=M.ARM.map(a=>new T.Vector4(a.W/2-.02,a.D/2-.02,a.H,a.yl));U.armX.value=M.ARM.map(a=>a.X);{const d=new Uint16Array(256*4);for(let i=0;i<256;i++)d[i*4]=T.DataUtils.toHalfFloat(M.beira(-130+(i+.5)*1.5));const t=new T.DataTexture(d,256,1,T.RGBAFormat,T.HalfFloatType);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;U.tB.value=t;}
 K.CFG.gl=GLN;K.CFG.tx=TXR;K.MATS.chao.g=CHAO;K.MATS.longe={r:.9,cor:1,g:LONGE};K.CFG.u=U;K.CFG.oc='{float oc=ocl(vP,vNW);reflectedLight.directDiffuse+=lampioes(vP,normalize((vec4(normal,0.)*viewMatrix).xyz),diffuseColor.rgb,gR);reflectedLight.indirectDiffuse*=oc;reflectedLight.indirectSpecular*=oc;}';K.CFG.fim='gl_FragColor.rgb=veste(gl_FragColor.rgb,vP);';}
/* o mesmo tratamento para os modelos de fora (navio, corvo) */
export function vesteModelo(m){m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vPw,vNw;').replace('#include <begin_vertex>',`#include <begin_vertex>
 mat4 Wm=modelMatrix;
 #ifdef USE_INSTANCING
 Wm=modelMatrix*instanceMatrix;
 #endif
 vPw=(Wm*vec4(position,1.)).xyz;vNw=normalize(mat3(Wm)*normal);`);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vPw,vNw;'+GLN).replace('#include <aomap_fragment>','{float oc=ocl(vPw,vNw);reflectedLight.directDiffuse+=lampioes(vPw,normalize((vec4(normal,0.)*viewMatrix).xyz),diffuseColor.rgb,.8);reflectedLight.indirectDiffuse*=oc;reflectedLight.indirectSpecular*=oc;}').replace('#include <tonemapping_fragment>','gl_FragColor.rgb=veste(gl_FragColor.rgb,vPw);\n#include <tonemapping_fragment>');};m.customProgramCacheKey=()=>'fora';}
export const CEU=`uniform vec3 sol,cS,cA,cB;uniform float nub;float fb2(vec2 p){return texture(tN,vec3(p*.0625,.31)).g*.8+texture(tN,vec3(p*.21+.3,.67)).g*.2;}
vec3 ceu(vec3 d){float y=max(d.y,0.);vec3 c=mix(cB,cA,pow(y,.5));float s=max(dot(d,sol),0.);c+=cS*(.03*pow(s,6.)+.12*pow(s,90.));vec2 p=d.xz/(y+.22)*.9;float w=fb2(p*1.6)*.9;float a=fb2(p+vec2(3.,1.)+w)+nub,l=fb2(p+vec2(3.,1.)+w+sol.xz*.16)+nub;float k=smoothstep(.34,.60,a);vec3 nu=mix(cB*.50+cA*.12,cB*1.05+cS*.05,smoothstep(-.05,.12,a-l+.02));return mix(c,nu,k*.9*smoothstep(-.02,.10,y));}`;
