/* Céu, névoa e água do lago. Uma conta só de céu para o fundo, a névoa e o reflexo. */
import*as T from'../../three.module.js';
export const U={t:{value:0},G:{value:new T.Vector3(.30,.035,-1).normalize()},cZ:{value:new T.Color(.040,.056,.070)},cH:{value:new T.Color(.235,.285,.305)},cG:{value:new T.Color(.74,.60,.42)},nk:{value:new T.Vector3(.0019,.0088,4.6)},tR:{value:null},tN:{value:null},cl:{value:.5},est:{value:0},rai:{value:0},vt:{value:.12},amp:{value:.012},gel:{value:0},umi:{value:0},lnv:{value:1},amb:{value:new T.Color(1,1,1)},per:{value:new T.Vector4(0,0,1,0)},anel:{value:new T.Vector4(0,0,9,0)},cs:{value:[...Array(9)].map(()=>new T.Vector4(0,1,0,0))},ex:{value:new T.Vector4(0,1,0,0)}};
/* ruído de quatro oitavas assado numa textura que se repete a cada 16 unidades: a névoa custa uma leitura por ponto, não dezesseis contas */
{const n=512,D=new Uint16Array(n*n),h=(i,j,p,s)=>{i=(i%p+p)%p;j=(j%p+p)%p;let k=Math.imul(i+s*131,374761393)+Math.imul(j+s*57,668265263)|0;k=Math.imul(k^k>>>13,1274126177);return((k^k>>>16)>>>0)/4294967296;};for(let j=0;j<n;j++)for(let i=0;i<n;i++){let v=0,a=.5,p=16;for(let o=0;o<4;o++){const x=i/n*p,y=j/n*p,I=x|0,J=y|0;let u=x-I,w=y-J;u=u*u*(3-2*u);w=w*w*(3-2*w);v+=a*((h(I,J,p,o)*(1-u)+h(I+1,J,p,o)*u)*(1-w)+(h(I,J+1,p,o)*(1-u)+h(I+1,J+1,p,o)*u)*w);a*=.5;p*=2;}D[j*n+i]=T.DataUtils.toHalfFloat(v/.9375);}
 const t=new T.DataTexture(D,n,n,T.RedFormat,T.HalfFloatType);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;U.tN.value=t;}
export const RUI=`float h1_(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn_(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1_(i),h1_(i+vec2(1,0)),f.x),mix(h1_(i+vec2(0,1)),h1_(i+vec2(1,1)),f.x),f.y);}
uniform sampler2D tN;float fb_(vec2 p){return texture2D(tN,p*.0625).r;}`;
/* céu: base sem nuvem (a névoa usa) e nuvem baixa em faixa (só o fundo e a água usam) */
export const CEU=`uniform float t,cl,est,rai,vt,amp,gel,umi,lnv;uniform vec3 G,cZ,cH,cG,nk,amb;uniform vec4 cs[9],ex;${RUI}
vec3 ceuB(vec3 d){float y=max(d.y,0.);vec3 c=mix(cH,cZ,1.-exp(-y*4.2));float a=max(dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(G.x,0.,G.z))),0.);c+=vec3(.55,.62,.75)*rai*exp(-y*1.4);return c+cG*(pow(a,9.)*exp(-y*7.5)*.62+pow(a,60.)*exp(-y*13.)*.35);}
float ponto(vec3 d,vec4 s){float a=dot(d,s.xyz)-1.;return(exp(a*1.5e6)*1.5+exp(a*7e4)*.05)*s.w*(.72+.28*sin(t*.7+s.x*40.));}
vec3 estrelas(vec3 d){vec3 p=d*85.,i=floor(p),f=fract(p)-.5;vec3 h=fract(sin(vec3(dot(i,vec3(12.99,78.23,37.72)),dot(i,vec3(39.35,11.14,83.16)),dot(i,vec3(73.16,52.24,9.15))))*43758.5453);vec3 o=f-(h-.5)*.6;float s=step(.965,h.x)*exp(-dot(o,o)*190.)*(.25+h.y*1.1)*(.8+.2*sin(t*(1.+h.z*2.)+h.y*30.));vec3 c=mix(vec3(.75,.85,1.),vec3(1.,.90,.74),h.z)*s*.55;return c;}
vec3 afogado(vec3 d){vec3 c=vec3(0.);for(int k=0;k<9;k++)c+=vec3(.86,.93,1.)*ponto(d,cs[k]);return c;}
vec3 ceu(vec3 d){vec3 c=ceuB(d);float y=max(d.y,.015);vec2 q=d.xz/(y+.16);float n=fb_(q*vec2(.85,1.25)+vec2(t*.004,t*.0015)),m=fb_(q*vec2(2.6,3.4)-vec2(t*.006,0.)+n*1.7);float lo=.66-.6*cl;float k=smoothstep(lo,lo+.34,n*.72+m*.28);float s=smoothstep(.07,.26,d.y);
 c*=mix(1.,mix(1.32,.50,k),s);c+=cG*.10*pow(max(dot(d,G),0.),5.)*smoothstep(.40,.50,n)*smoothstep(.62,.5,n)*s;if(est>.01)c+=(estrelas(d)*smoothstep(.03,.22,d.y)+afogado(d))*est*(1.-k*.8);return c;}
/* névoa: ar geral + camada rasteira que anda sobre a água */
vec3 nevoa(vec3 c,vec3 p){vec3 C=cameraPosition;C.y=abs(C.y);vec3 v=p-C;float D=length(v);v/=D;float H=nk.z,dy=(p.y-C.y)/H,f=exp(-C.y/H)*(abs(dy)<.001?1.:(1.-exp(-dy))/dy);
 float w=fb_(p.xz*vec2(.011,.018)+vec2(t*.012,t*.004));f*=smoothstep(.22,.78,w)*1.9;float k=1.-exp(-D*nk.x-max(D-24.,0.)*nk.y*f);vec3 e=ceuB(vec3(v.x,max(v.y,.0)*.55+.02,v.z));return mix(c,e*.94,k);}`;
/* vaga: três ondas que correm para a praia (altura, dx, dz). bojo: algo passa por baixo e só a água conta */
const ONDA=`vec3 onda(vec2 q){vec3 s=vec3(0.);vec4 A=vec4(.10,-.46,1.05,.50);for(int i=0;i<3;i++){float f=dot(q,A.xy)-t*A.z+sin(q.x*.07+float(i))*1.3;s+=A.w*vec3(sin(f),cos(f)*A.xy);A=vec4(A.x*-1.9-.05,A.y*1.75,A.z*1.38,A.w*.58);}return s;}
vec3 bojo(vec2 q,vec4 p){if(p.w<.001)return vec3(0.);vec2 u=normalize(vec2(p.z,sqrt(max(0.,1.-p.z*p.z))*-.35));vec2 d=q-p.xy;float a=dot(d,u),b=dot(d,vec2(-u.y,u.x));float g=exp(-a*a*.030-b*b*.22)*.34,k=max(-a,0.),w=abs(b)-k*.34;float v=exp(-w*w*.8)*exp(-k*.030)*step(0.,-a)*.16;return vec3(g+v,-g*a*.06-v*.25,-g*b*.44-v*w*2.4*sign(b))*p.w;}`;
export const VST=o=>{o.uniforms={...o.uniforms,...U};return o;};
/* veste um material comum: névoa própria no lugar da do three */
export const veste=(m,fr='',vt='',pre='')=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,m.userData.u||{});s.vertexShader='varying vec3 vW;\n'+(m.userData.vento?'uniform float t,vt;\n':'')+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+(m.userData.vento||'')).replace('#include <project_vertex>',`#include <project_vertex>
  {vec4 w_=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  w_=instanceMatrix*w_;
  #endif
  vW=(modelMatrix*w_).xyz;}`+vt);
  s.fragmentShader='varying vec3 vW;'+CEU+(m.userData.fp||'')+'\n'+s.fragmentShader.replace('#include <map_fragment>',pre||'#include <map_fragment>').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+fr).replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.rgb=nevoa(gl_FragColor.rgb,vW);');
  if(m.userData.nm)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',m.userData.nm);};m.customProgramCacheKey=()=>m.uuid;return m;};
export const domo=()=>{const o=new T.Mesh(new T.SphereGeometry(2600,32,16),new T.ShaderMaterial(VST({side:T.BackSide,depthWrite:false,uniforms:{},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}',fragmentShader:`varying vec3 d;${CEU}void main(){gl_FragColor=vec4(ceu(normalize(d)),1.);}`})));o.frustumCulled=false;o.renderOrder=-10;return o;};
/* água de turfa: onda curta de vento em manchas, reflexo do mundo, fundo que some em meio metro */
export const agua=(g,onda)=>{const m=new T.ShaderMaterial(VST({transparent:true,uniforms:{vPV:{value:new T.Matrix4()},on:{value:onda}},vertexShader:'attribute float fundo;varying float vF,vH;varying vec3 p;uniform float t,amp;uniform vec4 per;'+ONDA+'void main(){p=position;float D=length(p-cameraPosition),a=amp*smoothstep(170.,50.,D)*smoothstep(-.2,2.6,fundo);vH=onda(p.xz).x*a+bojo(p.xz,per).x;p.y+=vH;vF=fundo+vH;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
 fragmentShader:`varying float vF,vH;varying vec3 p;uniform sampler2D tR,on;uniform mat4 vPV;uniform vec4 per,anel;${CEU}${ONDA}
 void main(){vec3 d=p-cameraPosition;float D=length(d);d/=D;vec2 q=p.xz;float vento=smoothstep(.30,.72,fb_(q*vec2(.020,.034)+vec2(t*.02,t*.008)));
  vec2 n=(texture2D(on,q*.043+vec2(t*.011,t*.017)).xy-.5)*1.15+(texture2D(on,q*.131+vec2(-t*.021,t*.026)).xy-.5)*.8+(texture2D(on,q.yx*.41+vec2(t*.034,-t*.05)).xy-.5)*.55*smoothstep(60.,8.,D);
  float raso=smoothstep(.02,.9,vF);n*=mix(.030,.125,vento)*mix(.45,1.,raso)/(1.+D*.0045)*(.45+vt*4.6);
  float ge=0.;if(gel>.01){float b=fb_(q*.35)*.9+fb_(q*2.1)*.25;ge=gel*smoothstep(b+.34,b+.06,vF)*step(-.1,vF);n*=1.-ge*.93;}
  if(D<170.){float a=amp*smoothstep(170.,50.,D)*smoothstep(-.2,2.6,vF-vH);n-=onda(q).yz*a;}if(per.w>.001)n-=bojo(q,per).yz*1.6;
  if(anel.w>0.){vec2 e=q-anel.xy;float R=length(e)+.001,z=R-anel.z*.75;n+=e/R*sin(z*16.)*exp(-z*z*9.)*.16*anel.w;}
  if(umi>.4){vec2 g=q*3.2,i=floor(g);float h=h1_(i),k=fract(t*1.4+h);vec2 e=fract(g)-.5;float R=length(e);n+=e/(R+.01)*sin((R-k*.5)*42.)*exp(-pow((R-k*.5)*13.,2.))*(1.-k)*.30*smoothstep(26.,5.,D)*umi;}
  vec3 N=normalize(vec3(n.x,1.,n.y));
  vec3 r=reflect(d,N);r.y=abs(r.y)+.004;vec4 c=vPV*vec4(p+vec3(N.x,0.,N.z)*min(D*.9+3.,70.)*1.25,1.);vec2 u=c.xy/c.w*.5+.5;vec4 e=texture2D(tR,clamp(u,.002,.998));vec3 R=mix(ceu(normalize(r)),e.rgb,e.a);
  float f=.02+.98*pow(1.-max(dot(-d,N),0.),5.);R*=mix(.58,.96,smoothstep(20.,160.,D));if(est>.01)R+=vec3(1.,.93,.82)*ponto(normalize(r),ex)*est*1.6;/* a estrela que só existe na água */
  vec3 turfa=vec3(.0062,.0058,.0046);float o=1.-exp(-max(vF,0.)*3.4);/* o fundo some depressa */
  float l=p.x*.35+fb_(q*.7)*5.;float lam=sin(t*.55+l*.6)*.035+.05;float esp=smoothstep(.028,.0,abs(vF-lam))*smoothstep(.45,.7,vn_(q*9.+t*.2))*.5+smoothstep(.016,.0,abs(vF-lam*.35-.012))*.25;
  float a=clamp(mix(o,1.,f)+esp,0.,1.);vec3 k=(turfa*o*(1.-f)+R*f)/max(mix(o,1.,f),.001);k=mix(k,cH*.62,clamp(esp,0.,1.));
  {float cr=0.,br=0.;if(amp>.05){float z=smoothstep(.05,.25,amp);cr=smoothstep(.42,.95,vH/amp)*smoothstep(.40,.66,fb_(q*1.9+t*.25))*smoothstep(150.,40.,D)*z*.75;vec2 w=q+vec2(fb_(q*.8+t*.10),fb_(q*.8+7.-t*.08))*1.1;float re=smoothstep(.055,.0,abs(fb_(w*2.1)-.5))*.75+smoothstep(.035,.0,abs(fb_(w*4.7+3.)-.5))*.45;br=smoothstep(.95,.05,vF)*(re*smoothstep(.30,.60,fb_(q*.5-t*.10))+smoothstep(.10,.0,abs(vF-.05))*.5)*z*.75;cr*=.45+re;}cr=max(cr,br);k=mix(k,cH*.95+cZ*.2,cr);a=max(a,cr);}
  if(ge>0.){float ra=smoothstep(.035,.0,abs(fb_(q*.9+3.)-.5))*.5+smoothstep(.02,.0,abs(fb_(q*2.3)-.52))*.25;vec3 g=mix(R*.55+cH*.20,cH*.95,clamp(ra+fb_(q*5.)*.35,0.,1.));k=mix(k,g,ge*.82);a=max(a,ge*.72);}
  gl_FragColor=vec4(nevoa(k,p),a*smoothstep(-.004,.012,vF));}`}));const o=new T.Mesh(g,m);o.frustumCulled=false;o.renderOrder=2;return o;};
/* lençóis de névoa: poucas folhas largas de pé, uma atrás da outra, que andam devagar */
export const lencois=L=>{const P=[],Q=[],I=[];L.forEach(([x,z,w,h,s],i)=>{const b=P.length/3;P.push(x-w/2,-.2,z,x+w/2,-.2,z,x+w/2,h,z,x-w/2,h,z);for(const[a,c]of[[0,0],[1,0],[1,1],[0,1]])Q.push(a,c,i*7.3,s);I.push(b,b+1,b+2,b,b+2,b+3);});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('q',new T.Float32BufferAttribute(Q,4));g.setIndex(I);
 const o=new T.Mesh(g,new T.ShaderMaterial(VST({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{},vertexShader:'attribute vec4 q;varying vec4 v;varying vec3 p;void main(){v=q;p=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:`varying vec4 v;varying vec3 p;${CEU}void main(){vec2 q=p.xy*vec2(.021,.085)+vec2(v.z+t*.018,v.z);float n=fb_(q+fb_(q*1.7-t*.01)*.8);float a=smoothstep(.36,.80,n)*smoothstep(1.,.12,v.y+(1.-n)*.35)*smoothstep(0.,.16,v.x)*smoothstep(1.,.84,v.x)*smoothstep(0.,.05,v.y)*v.w*lnv;vec3 d=p-cameraPosition;{float D=length(d);a*=smoothstep(4.,18.,D)*mix(smoothstep(8.,3.2,abs(cameraPosition.y)),1.,smoothstep(90.,220.,D));}d=normalize(d);gl_FragColor=vec4(ceuB(vec3(d.x,.03,d.z))*.96,a);}`})));o.frustumCulled=false;o.renderOrder=3;return o;};
/* normal de onda que se repete sem emenda */
export const ondaTex=()=>{const n=256,H=new Float32Array(n*n);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let k=0;k<70;k++){const fx=Math.round((r()-.5)*2*(4+k*.42)),fy=Math.round((r()*.9+.1)*(4+k*.42)),a=1/(2+Math.hypot(fx,fy)),f=r()*6.283;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const v=Math.sin((fx*i+fy*j)/n*6.28318+f);H[j*n+i]+=a*(1-Math.abs(v)*1.4);}}
 const d=new Uint8Array(n*n*4);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const g=(a,b)=>H[((b+n)%n)*n+(a+n)%n],o=(j*n+i)*4;d[o]=Math.max(0,Math.min(255,128+(g(i+1,j)-g(i-1,j))*150));d[o+1]=Math.max(0,Math.min(255,128+(g(i,j+1)-g(i,j-1))*150));d[o+2]=255;d[o+3]=255;}
 const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t;};
/* cascalho assado uma vez na placa: seixo sobre seixo, três tamanhos, sem emenda. xy = inclinação, z = sombra entre pedras, w = tom de cada pedra */
export const cascalho=rr=>{const rt=new T.WebGLRenderTarget(1024,1024,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});rt.texture.anisotropy=8;
 const m=new T.ShaderMaterial({depthTest:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 v;vec3 h3(vec2 p){vec3 q=vec3(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)),dot(p,vec2(419.2,371.9)));return fract(sin(q)*43758.5453);}
 vec2 cam(vec2 u,float n,float s){vec2 p=u*n,i=floor(p);float H=0.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=i+vec2(x,y);vec3 r=h3(mod(c,n)+s),q=h3(mod(c,n)+s+31.);vec2 d=p-c-.15-r.xy*.7;float a=q.x*6.283;d=mat2(cos(a),-sin(a),sin(a),cos(a))*d;d.x*=1.+q.y*.8;float R=.36+.26*r.z,k=dot(d,d)/(R*R);if(k<1.){float h=sqrt(1.-k)*R*(.7+.6*q.z);if(h>H){H=h;id=q.z;}}}return vec2(H/n,id);}
 vec2 f(vec2 u){vec2 a=cam(u,13.,3.),b=cam(u,31.,57.),c=cam(u,74.,91.);b.x*=1.35;c.x*=1.7;vec2 r=a.y>.45&&a.x>.008?a:vec2(0.);if(b.x>r.x)r=b;if(c.x>r.x)r=c;return r;}
 void main(){float e=1./1024.;vec2 a=f(v),x=f(fract(v+vec2(e,0.))),y=f(fract(v+vec2(0.,e)));gl_FragColor=vec4((a.x-x.x)/e,(a.x-y.x)/e,smoothstep(0.,.014,a.x),a.y);}`}),q=new T.Mesh(new T.PlaneGeometry(2,2),m);q.frustumCulled=false;const s=new T.Scene();s.add(q);rr.setRenderTarget(rt);rr.render(s,new T.Camera());rr.setRenderTarget(null);return rt.texture;};
