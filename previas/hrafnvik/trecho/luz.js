/* Luz e material em tempo real para o trecho. O mesmo material do concept, com três trocas: ruído lido de uma textura 3D (não calculado), oclusão por conta (armazém e embaixo do cais) e névoa por altura */
import*as K from'../concept/kit.js';import*as M from'./medidas.js';const{T,V}=K;
export function ruido(){const n=96,S=6,sd=[];/* período de 16 células */const R=K.rnd(77);for(let o=0;o<4;o++){const w=16<<o,a=new Float32Array(w*w*w);for(let i=0;i<a.length;i++)a[i]=R();sd.push([w,a]);}
 const N=128,D=new Uint8Array(N*N*N*2),am=[.5,.25,.125,.095];for(let o=0;o<4;o++){}
 const T1=sd.map(([w])=>{const i0=new Uint16Array(N),i1=new Uint16Array(N),f=new Float32Array(N);for(let i=0;i<N;i++){const x=i/N*w,k=Math.floor(x),t=x-k;i0[i]=k%w;i1[i]=(k+1)%w;f[i]=t*t*(3-2*t);}return[i0,i1,f];});
 const v=(o,x,y,z)=>{const[w,a]=sd[o],[i0,i1,f]=T1[o],X0=i0[x],X1=i1[x],Y0=i0[y]*w,Y1=i1[y]*w,Z0=i0[z]*w*w,Z1=i1[z]*w*w,fx=f[x],fy=f[y],fz=f[z];const a0=a[X0+Y0+Z0]*(1-fx)+a[X1+Y0+Z0]*fx,a1=a[X0+Y1+Z0]*(1-fx)+a[X1+Y1+Z0]*fx,b0=a[X0+Y0+Z1]*(1-fx)+a[X1+Y0+Z1]*fx,b1=a[X0+Y1+Z1]*(1-fx)+a[X1+Y1+Z1]*fx;return(a0*(1-fy)+a1*fy)*(1-fz)+(b0*(1-fy)+b1*fy)*fz;};
 let k=0;for(let z=0;z<N;z++)for(let y=0;y<N;y++)for(let x=0;x<N;x++){const b=v(0,x,y,z);D[k++]=b*255;D[k++]=(b*am[0]+v(1,x,y,z)*am[1]+v(2,x,y,z)*am[2]+v(3,x,y,z)*am[3])*255;}
 const t=new T.Data3DTexture(D,N,N,N);t.format=T.RGFormat;t.type=T.UnsignedByteType;t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.unpackAlignment=1;t.needsUpdate=true;return t;}
export const U={tN:{value:null},arm:{value:[]},armD:{value:[]},nv:{value:V(0,0,0)},nk:{value:new T.Vector4()},lp:{value:[...Array(5)].map(()=>new T.Vector4(0,-99,0,0))},caisZ:{value:16}};
export const GLN=`precision highp sampler3D;uniform sampler3D tN;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec3 p){return texture(tN,p*.0625).r;}float fb(vec3 p){return texture(tN,p*.0625).g;}
uniform mat4 arm[2];uniform vec4 armD[2];uniform vec3 nv;uniform vec4 nk;uniform float caisZ;uniform vec4 lp[5];
/* lampiões: difusa e um brilho curto, com alcance de 15 m. A luz física completa do three custava quase metade do quadro */
vec3 lampioes(vec3 p,vec3 n,vec3 dif,float rug){vec3 s=vec3(0.),v=normalize(cameraPosition-p);for(int i=0;i<5;i++){vec3 l=lp[i].xyz-p;float d2=dot(l,l);if(d2>225.||lp[i].w<=0.)continue;float d=sqrt(d2);l/=d;float k=d2/225.;k=1.-k*k;float e=lp[i].w*max(dot(n,l),0.)*k*k/max(pow(d,1.6),.05);float r=1.-rug;s+=e*(dif*.3183+vec3(.5*r*r)*pow(max(dot(n,normalize(l+v)),0.),mix(8.,60.,r)));}return s*vec3(1.,.445,.195);}
/* quanto céu chega: dentro do armazém cai com a distância da porta; embaixo do cais é escuro */
float ocl(vec3 p,vec3 n){float o=1.+1.1*(1.-abs(n.y));/* parede de fora recebe luz rebatida do chão e da rocha */vec3 q=p+n*.14;for(int i=0;i<2;i++){vec3 l=(arm[i]*vec4(q,1.)).xyz;vec4 d=armD[i];float te=mix(${M.HE.toFixed(2)},d.z,1.-min(abs(l.x)/d.x,1.));if(abs(l.x)<d.x&&l.z>-d.y&&l.z<d.y+(l.y>3.5?.7:0.)&&l.y>-.3&&l.y<te){float a=length(vec3(max(abs(l.x)-1.4,0.),max(l.y-3.,0.),l.z-d.y)),b=length(vec3(l.x,l.y-5.6,l.z-d.y)),c=length(vec3(max(abs(l.x)-.8,0.),l.y-d.w-1.2,l.z+d.y));o=min(o,.17+.85*exp(-a*.27)+.40*exp(-b*.35)+.60*exp(-c*.36));}else{float b=smoothstep(.0,1.6,l.y)*.0;o*=1.-.35*smoothstep(1.4,.0,max(max(abs(l.x)-d.x,abs(l.z)-d.y),0.)+max(l.y-5.,0.));}}
 if(q.y<1.96&&p.z>caisZ-1.4+(p.x+20.)*.029&&p.z<caisZ+6.7+(p.x+20.)*.029)o*=.22+.4*smoothstep(1.6,-.2,q.y);return clamp(o,0.,2.1);}
vec3 veste(vec3 c,vec3 p){vec3 d=p-cameraPosition;float D=length(d);float y0=cameraPosition.y,y1=p.y,H=nk.z,m=abs(y1-y0)>.05?H*(exp(-max(y0,0.)/H)-exp(-max(y1,0.)/H))/(y1-y0):exp(-max(y0,0.)/H);float t=D*(nk.x+nk.y*max(m,0.));return mix(nv,c,exp(-t));}`;
export function prepara(){U.tN.value=ruido();U.arm.value=M.ARM.map(a=>new T.Matrix4().makeRotationY(a.a).setPosition(a.X,a.y,a.Z).invert());U.armD.value=M.ARM.map(a=>new T.Vector4(a.W/2-.02,a.D/2-.02,a.H,a.yl));U.caisZ.value=M.beira(-20);
 K.CFG.gl=GLN;K.CFG.u=U;K.CFG.oc='{float oc=ocl(vP,vNW);reflectedLight.directDiffuse+=lampioes(vP,normalize((vec4(normal,0.)*viewMatrix).xyz),diffuseColor.rgb,gR);reflectedLight.indirectDiffuse*=oc;reflectedLight.indirectSpecular*=oc;}';K.CFG.fim='gl_FragColor.rgb=veste(gl_FragColor.rgb,vP);';}
/* o mesmo tratamento para os modelos de fora (navio, corvo) */
export function vesteModelo(m){m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vPw,vNw;').replace('#include <begin_vertex>',`#include <begin_vertex>
 mat4 Wm=modelMatrix;
 #ifdef USE_INSTANCING
 Wm=modelMatrix*instanceMatrix;
 #endif
 vPw=(Wm*vec4(position,1.)).xyz;vNw=normalize(mat3(Wm)*normal);`);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vPw,vNw;'+GLN).replace('#include <aomap_fragment>','{float oc=ocl(vPw,vNw);reflectedLight.directDiffuse+=lampioes(vPw,normalize((vec4(normal,0.)*viewMatrix).xyz),diffuseColor.rgb,.8);reflectedLight.indirectDiffuse*=oc;reflectedLight.indirectSpecular*=oc;}').replace('#include <tonemapping_fragment>','gl_FragColor.rgb=veste(gl_FragColor.rgb,vPw);\n#include <tonemapping_fragment>');};m.customProgramCacheKey=()=>'fora';}
export const CEU=`uniform vec3 sol,cS,cA,cB;uniform float nub;float fb2(vec2 p){return texture(tN,vec3(p*.0625,.31)).g*.8+texture(tN,vec3(p*.21+.3,.67)).g*.2;}
vec3 ceu(vec3 d){float y=max(d.y,0.);vec3 c=mix(cB,cA,pow(y,.5));float s=max(dot(d,sol),0.);c+=cS*(.03*pow(s,6.)+.12*pow(s,90.));vec2 p=d.xz/(y+.22)*.9;float w=fb2(p*1.6)*.9;float a=fb2(p+vec2(3.,1.)+w)+nub,l=fb2(p+vec2(3.,1.)+w+sol.xz*.16)+nub;float k=smoothstep(.34,.60,a);vec3 nu=mix(cB*.50+cA*.12,cB*1.05+cS*.05,smoothstep(-.05,.12,a-l+.02));return mix(c,nu,k*.9*smoothstep(-.02,.10,y));}`;
