/* Céu, névoa e água do lago. Uma conta só de céu para o fundo, a névoa e o reflexo. */
import*as T from'../../three.module.js';
export const U={t:{value:0},G:{value:new T.Vector3(.30,.035,-1).normalize()},cZ:{value:new T.Color(.050,.060,.070)},cH:{value:new T.Color(.27,.30,.315)},cG:{value:new T.Color(.62,.55,.45)},nk:{value:new T.Vector3(.0021,.0125,5.5)},tR:{value:null},lamp:{value:new T.Vector4(0,0,0,1)}};
export const RUI=`float h1_(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn_(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1_(i),h1_(i+vec2(1,0)),f.x),mix(h1_(i+vec2(0,1)),h1_(i+vec2(1,1)),f.x),f.y);}
float fb_(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn_(p);a*=.5;p=mat2(1.6,1.2,-1.2,1.6)*p+7.7;}return s/.9375;}`;
/* céu: base sem nuvem (a névoa usa) e nuvem baixa em faixa (só o fundo e a água usam) */
export const CEU=`uniform float t;uniform vec3 G,cZ,cH,cG,nk;uniform vec4 lamp;${RUI}
vec3 ceuB(vec3 d){float y=max(d.y,0.);vec3 c=mix(cH,cZ,1.-exp(-y*4.2));float a=max(dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(G.x,0.,G.z))),0.);return c+cG*(pow(a,9.)*exp(-y*7.5)*.62+pow(a,60.)*exp(-y*13.)*.35);}
vec3 ceu(vec3 d){vec3 c=ceuB(d);float y=max(d.y,.015);vec2 q=d.xz/(y+.16);float n=fb_(q*vec2(.85,1.25)+vec2(t*.004,t*.0015)),m=fb_(q*vec2(2.6,3.4)-vec2(t*.006,0.)+n*1.7);float k=smoothstep(.36,.70,n*.72+m*.28);float s=smoothstep(.0,.10,d.y);
 c*=mix(1.,mix(1.32,.50,k),s);c+=cG*.10*pow(max(dot(d,G),0.),5.)*smoothstep(.40,.50,n)*smoothstep(.62,.5,n)*s;return c;}
/* névoa: ar geral + camada rasteira que anda sobre a água */
vec3 nevoa(vec3 c,vec3 p){vec3 C=cameraPosition;C.y=abs(C.y);vec3 v=p-C;float D=length(v);v/=D;float H=nk.z,dy=(p.y-C.y)/H,f=exp(-C.y/H)*(abs(dy)<.001?1.:(1.-exp(-dy))/dy);
 float w=fb_(p.xz*vec2(.011,.018)+vec2(t*.012,t*.004));f*=smoothstep(.22,.78,w)*1.9;float k=1.-exp(-D*nk.x-max(D-14.,0.)*nk.y*f);vec3 e=ceuB(vec3(v.x,max(v.y,.0)*.55+.02,v.z));return mix(c,e*.94,k);}`;
export const VST=o=>{o.uniforms={...o.uniforms,...U};return o;};
/* veste um material comum: névoa própria no lugar da do three */
export const veste=(m,fr='',vt='',pre='')=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,m.userData.u||{});s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
  {vec4 w_=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  w_=instanceMatrix*w_;
  #endif
  vW=(modelMatrix*w_).xyz;}`+vt);
  s.fragmentShader='varying vec3 vW;'+CEU+(m.userData.fp||'')+'\n'+s.fragmentShader.replace('#include <map_fragment>',pre||'#include <map_fragment>').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+fr).replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.rgb=nevoa(gl_FragColor.rgb,vW);');
  if(m.userData.nm)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',m.userData.nm);};m.customProgramCacheKey=()=>m.uuid;return m;};
export const domo=()=>{const o=new T.Mesh(new T.SphereGeometry(2600,32,16),new T.ShaderMaterial(VST({side:T.BackSide,depthWrite:false,uniforms:{},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}',fragmentShader:`varying vec3 d;${CEU}void main(){gl_FragColor=vec4(ceu(normalize(d)),1.);}`})));o.frustumCulled=false;o.renderOrder=-10;return o;};
/* água de turfa: onda curta de vento em manchas, reflexo do mundo, fundo que some em meio metro */
export const agua=(g,onda)=>{const m=new T.ShaderMaterial(VST({transparent:true,uniforms:{vPV:{value:new T.Matrix4()},on:{value:onda}},vertexShader:'attribute float fundo;varying float vF;varying vec3 p;void main(){vF=fundo;p=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
 fragmentShader:`varying float vF;varying vec3 p;uniform sampler2D tR,on;uniform mat4 vPV;${CEU}
 void main(){vec3 d=p-cameraPosition;float D=length(d);d/=D;vec2 q=p.xz;float vento=smoothstep(.30,.72,fb_(q*vec2(.020,.034)+vec2(t*.02,t*.008)));
  vec2 n=(texture2D(on,q*.043+vec2(t*.011,t*.017)).xy-.5)*1.15+(texture2D(on,q*.131+vec2(-t*.021,t*.026)).xy-.5)*.8+(texture2D(on,q.yx*.41+vec2(t*.034,-t*.05)).xy-.5)*.55*smoothstep(60.,8.,D);
  float raso=smoothstep(.02,.9,vF);n*=mix(.030,.125,vento)*mix(.45,1.,raso)/(1.+D*.0045);vec3 N=normalize(vec3(n.x,1.,n.y));
  vec3 r=reflect(d,N);r.y=abs(r.y)+.004;vec4 c=vPV*vec4(p+vec3(N.x,0.,N.z)*min(D*.9+3.,70.)*1.25,1.);vec2 u=c.xy/c.w*.5+.5;vec4 e=texture2D(tR,clamp(u,.002,.998));vec3 R=mix(ceu(normalize(r)),e.rgb,e.a);
  float f=.02+.98*pow(1.-max(dot(-d,N),0.),5.);
  vec3 turfa=vec3(.0062,.0058,.0046);float o=1.-exp(-max(vF,0.)*3.4);/* o fundo some depressa */
  float l=p.x*.35+fb_(q*.7)*5.;float lam=sin(t*.55+l*.6)*.035+.05;float esp=smoothstep(.028,.0,abs(vF-lam))*smoothstep(.45,.7,vn_(q*9.+t*.2))*.5+smoothstep(.016,.0,abs(vF-lam*.35-.012))*.25;
  float a=clamp(mix(o,1.,f)+esp,0.,1.);vec3 k=(turfa*o*(1.-f)+R*f)/max(mix(o,1.,f),.001);k=mix(k,cH*.62,clamp(esp,0.,1.));
  gl_FragColor=vec4(nevoa(k,p),a*smoothstep(-.004,.012,vF));}`}));const o=new T.Mesh(g,m);o.frustumCulled=false;o.renderOrder=2;return o;};
/* lençóis de névoa: poucas folhas largas de pé, uma atrás da outra, que andam devagar */
export const lencois=L=>{const P=[],Q=[],I=[];L.forEach(([x,z,w,h,s],i)=>{const b=P.length/3;P.push(x-w/2,-.2,z,x+w/2,-.2,z,x+w/2,h,z,x-w/2,h,z);for(const[a,c]of[[0,0],[1,0],[1,1],[0,1]])Q.push(a,c,i*7.3,s);I.push(b,b+1,b+2,b,b+2,b+3);});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('q',new T.Float32BufferAttribute(Q,4));g.setIndex(I);
 const o=new T.Mesh(g,new T.ShaderMaterial(VST({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{},vertexShader:'attribute vec4 q;varying vec4 v;varying vec3 p;void main(){v=q;p=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:`varying vec4 v;varying vec3 p;${CEU}void main(){vec2 q=p.xy*vec2(.021,.085)+vec2(v.z+t*.018,v.z);float n=fb_(q+fb_(q*1.7-t*.01)*.8);float a=smoothstep(.36,.80,n)*smoothstep(1.,.12,v.y+(1.-n)*.35)*smoothstep(0.,.16,v.x)*smoothstep(1.,.84,v.x)*smoothstep(0.,.05,v.y)*v.w;vec3 d=normalize(p-cameraPosition);gl_FragColor=vec4(ceuB(vec3(d.x,.03,d.z))*.96,a);}`})));o.frustumCulled=false;o.renderOrder=3;return o;};
/* normal de onda que se repete sem emenda */
export const ondaTex=()=>{const n=256,H=new Float32Array(n*n);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let k=0;k<70;k++){const fx=Math.round((r()-.5)*2*(4+k*.42)),fy=Math.round((r()*.9+.1)*(4+k*.42)),a=1/(2+Math.hypot(fx,fy)),f=r()*6.283;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const v=Math.sin((fx*i+fy*j)/n*6.28318+f);H[j*n+i]+=a*(1-Math.abs(v)*1.4);}}
 const d=new Uint8Array(n*n*4);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const g=(a,b)=>H[((b+n)%n)*n+(a+n)%n],o=(j*n+i)*4;d[o]=Math.max(0,Math.min(255,128+(g(i+1,j)-g(i-1,j))*150));d[o+1]=Math.max(0,Math.min(255,128+(g(i,j+1)-g(i,j-1))*150));d[o+2]=255;d[o+3]=255;}
 const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t;};
