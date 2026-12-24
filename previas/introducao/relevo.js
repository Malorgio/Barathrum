/* Relevo: letra ou brasão em pedra e ferro, revelado só por luz que se move. Uma passada de fragmento; a forma vem de um campo de distância.
   Coordenadas do palco: altura = 1000, centro = (0,0), y para baixo. */
import{escreve}from'./letras.js';
const R='../../assets/';
function edt1(f,d,v,z,n,o,p){let k=0;v[0]=0;z[0]=-1e20;z[1]=1e20;for(let q=1;q<n;q++){let s;do{const r=v[k];s=(f[o+q*p]-f[o+r*p]+q*q-r*r)/(q-r)/2;}while(s<=z[k]&&--k>-1);k++;v[k]=q;z[k]=s;z[k+1]=1e20;}k=0;for(let q=0;q<n;q++){while(z[k+1]<q)k++;const r=v[k];d[q]=f[o+r*p]+(q-r)*(q-r);}for(let q=0;q<n;q++)f[o+q*p]=d[q];}
export function dist(a,W,H){/* a: cobertura 0–255; devolve distância com sinal, dentro positivo */const N=W*H,F=new Float64Array(N),D=new Float64Array(N),m=Math.max(W,H),d=new Float64Array(m),v=new Int32Array(m),z=new Float64Array(m+1);
  for(let i=0;i<N;i++){const c=a[i]/255;F[i]=c>=1?0:c<=0?1e20:Math.max(0,.5-c)**2;D[i]=c>=1?1e20:c<=0?0:Math.max(0,c-.5)**2;}
  for(const g of[F,D]){for(let x=0;x<W;x++)edt1(g,d,v,z,H,x,W);for(let y=0;y<H;y++)edt1(g,d,v,z,W,y*W,1);}const o=new Float32Array(N);for(let i=0;i<N;i++)o[i]=Math.sqrt(D[i])-Math.sqrt(F[i]);return o;}
export const img=u=>new Promise((s,n)=>{const i=new Image();i.onload=()=>s(i);i.onerror=()=>n(new Error(u));i.src=u;});

/* ---- formas: cada camada é um desenho preto e branco ---- */
export const FORMAS={
 talhado:{modo:0,desenha:async(g,k)=>{if(k)return;g.font='700 196px Cinzel';g.textAlign='center';g.textBaseline='alphabetic';g.letterSpacing='12px';g.fillText('MALORGIO',6,32);g.font='700 70px Cinzel';g.letterSpacing='46px';g.fillText('STUDIO',23,146);}},
 ferro:{modo:1,desenha:async(g,k)=>{if(k)return;escreve(g,'MALORGIO',0,-128,182,.10);escreve(g,'STUDIO',0,104,58,.52);}},
 /* escudo com montanha partida, espada de ponta para baixo e o olho na guarda */
 brasao:{modo:2,desenha:async(g,k)=>{const esc=s=>{const w=292*s,t=-352*s-(1-s)*12;g.beginPath();g.moveTo(-w,t);g.quadraticCurveTo(-w*.5,t+26,0,t-8);g.quadraticCurveTo(w*.5,t+26,w,t);g.bezierCurveTo(w*1.02,40*s,w*.80,250*s,0,404*s);g.bezierCurveTo(-w*.80,250*s,-w*1.02,40*s,-w,t);g.closePath();};
   if(k===0){esc(1);g.fill();}
   if(k===1){/* borda e figuras altas */esc(1);g.fill();g.globalCompositeOperation='destination-out';esc(.905);g.fill();g.globalCompositeOperation='source-over';
     g.save();esc(.93);g.clip();/* serra: três picos com aresta */
     g.beginPath();g.moveTo(-300,150);g.lineTo(-214,20);g.lineTo(-180,52);g.lineTo(-118,-74);g.lineTo(-84,-28);g.lineTo(-52,-60);g.lineTo(-30,8);g.lineTo(-44,92);g.lineTo(-26,170);g.lineTo(-40,420);g.lineTo(-300,420);g.closePath();g.fill();
     g.beginPath();g.moveTo(300,168);g.lineTo(226,42);g.lineTo(196,70);g.lineTo(132,-44);g.lineTo(98,-6);g.lineTo(60,-52);g.lineTo(30,20);g.lineTo(42,96);g.lineTo(28,176);g.lineTo(40,420);g.lineTo(300,420);g.closePath();g.fill();g.restore();}
   if(k===2){/* espada */g.beginPath();g.moveTo(-17,-170);g.lineTo(17,-170);g.lineTo(13,250);g.lineTo(0,300);g.lineTo(-13,250);g.closePath();g.fill();g.beginPath();g.moveTo(-122,-196);g.quadraticCurveTo(-60,-176,0,-180);g.quadraticCurveTo(60,-176,122,-196);g.lineTo(128,-164);g.quadraticCurveTo(60,-150,0,-154);g.quadraticCurveTo(-60,-150,-128,-164);g.closePath();g.fill();g.fillRect(-11,-262,22,90);g.beginPath();g.arc(0,-282,27,0,7);g.fill();}
   if(k===3){/* olho aberto na lâmina: amêndoa em pé */g.beginPath();g.moveTo(0,-128);g.bezierCurveTo(50,-88,50,-22,0,18);g.bezierCurveTo(-50,-22,-50,-88,0,-128);g.fill();}}}};

const VS=`#version 300 es
in vec2 p;out vec2 v;uniform float asp;void main(){v=vec2(p.x*500.*asp,-p.y*500.);gl_Position=vec4(p,0.,1.);}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2D;in vec2 v;out vec4 o;
uniform sampler2D S,PC,PN,FC,BC,BN;uniform vec3 L;uniform float I,t,brasa,asp,px,po;uniform vec2 rec;uniform int modo;uniform vec3 LC;
float h1(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 q){return n(q)*.5+n(q*2.03+7.1)*.27+n(q*4.1+3.7)*.15+n(q*8.3+1.3)*.08;}
vec4 sd(vec2 p){return texture(S,p/rec+.5);}
/* parede de blocos grandes, junta funda e quina comida */
vec2 junta(vec2 p){if(modo<2){/* uma pedra inteira atrás do nome: nenhuma junta corta letra */float y=abs(p.y)<185.?0.:sign(p.y)*(1.+floor((abs(p.y)-185.)/215.));bool c=y==0.;float A=c?185.:107.5,Lg=c?1640.:700.,cy=c?0.:sign(p.y)*(185.+(abs(y)-.5)*215.),x=p.x+Lg*.5+(c?0.:(mod(abs(y)+step(0.,y),2.)*.5+.09*sin(y*5.))*Lg);vec2 q=vec2(mod(x,Lg)-Lg*.5,p.y-cy),w=(vec2(fb(p*.021),fb(p*.021+9.))-.5)*13.;return vec2(min(Lg*.5-abs(q.x+w.x),A-abs(q.y+w.y)),h1(vec2(floor(x/Lg),y)));}
 float r=floor((p.y+140.)/280.),x=p.x+(mod(r,2.)*.5+.13*sin(r*5.))*620.;vec2 q=vec2(mod(x,620.)-310.,mod(p.y+140.,280.)-140.),w=(vec2(fb(p*.021),fb(p*.021+9.))-.5)*13.;float d=min(310.-abs(q.x+w.x),140.-abs(q.y+w.y));return vec2(d,h1(vec2(floor(x/620.),r)));}
float alt(vec2 p){vec2 j=junta(p);float g=texture(PC,p/760.).g,gr=fb(p*.012);float h=(gr-.5)*9.+(g-.5)*5.+(fb(p*.09)-.5)*3.2+j.y*5.-13.*(1.-smoothstep(1.,9.+7.*gr,j.x));
  vec4 s=sd(p);float gasto=(fb(p*.055)-.5)*4.2+(n(p*.23)-.5)*1.3;
  if(modo==0){float d=s.r+gasto*.55;h-=clamp(d*2.1,0.,44.);h-=2.2*smoothstep(-7.,0.,d)*(1.-smoothstep(0.,2.,d))*fb(p*.12);}
  else if(modo==1){float d=s.r+gasto*.22;float lasca=smoothstep(.70,.80,n(p*.085+3.))*3.;float c=min(d,11.5)*.95-lasca*step(d,9.);if(d>-1.2)h=mix(h,17.+c+(n(p*.4)-.5)*.7,smoothstep(-1.2,.6,d));else h-=5.*exp(d*.12);}
  else{float d=s.r+gasto*.4;if(d>0.)h=8.+min(d,10.)*.9+(fb(p*.05)-.5)*4.+(g-.5)*2.;else h-=6.*exp(d*.10);
    float e=s.g+gasto*.45;if(e>0.&&d>0.)h+=min(e,26.)*.95;float f=s.b+gasto*.2;if(f>0.)h=max(h,28.)+min(f,14.)*1.15;float q=s.a;if(q>-9.){h=max(h,30.)+9.*smoothstep(-9.,-3.,q)-26.*smoothstep(-3.,3.,q)+smoothstep(3.,34.,q)*24.;}}
  return h;}
float altS(vec2 p){/* sem o miúdo, para a sombra */vec4 s=sd(p);vec2 j=junta(p);float h=(fb(p*.012)-.5)*9.+j.y*5.-13.*(1.-smoothstep(1.,11.,j.x));if(modo==0)h-=clamp(s.r*2.1,0.,44.);else if(modo==1){if(s.r>-.5)h=17.+min(s.r,11.5)*.95;}else{if(s.r>0.)h=8.+min(s.r,10.)*.9;if(s.g>0.&&s.r>0.)h+=min(s.g,26.)*.95;if(s.b>0.)h=max(h,28.)+min(s.b,14.)*1.15;if(s.a>-9.)h=max(h,30.)+9.*smoothstep(-9.,-3.,s.a)-26.*smoothstep(-3.,3.,s.a)+smoothstep(3.,34.,s.a)*24.;}return h;}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 fogo(float k){return mix(vec3(.30,.018,.004),vec3(1.,.24,.035),smoothstep(.1,.75,k))*k+vec3(.9,.5,.16)*smoothstep(.72,1.2,k)*.6;}
void main(){vec2 p=v;float e=max(px*.8,.55);float h=alt(p),hx=alt(p+vec2(e,0.)),hy=alt(p+vec2(0.,e));vec4 s=sd(p);
  bool fe=modo==1&&s.r>-.4;bool ferro2=modo==2&&(s.b>-.3||(s.g>0.&&s.r>0.&&s.g<900.&&false));fe=fe||ferro2;
  vec3 tn=texture(PN,p/760.).xyz*2.-1.;vec3 N=normalize(vec3(-(hx-h)/e+tn.x*(fe?.12:.55),-(hy-h)/e-tn.y*(fe?.12:.55),1.));
  vec3 P=vec3(p,h),l=L-P;float D=length(l);l/=D;float q=I*1.55e6/(D*D+2.2e5);
  /* sombra: caminha para a luz rente à parede */float so=1.;{float j=h1(gl_FragCoord.xy+.5);vec2 dir=normalize(L.xy-p);float tg=l.z/max(.001,length(l.xy)),mx=min(length(L.xy-p),170.);for(int i=0;i<34;i++){float a=(float(i)+j)/34.;a=a*a*mx+1.2;float y=h+a*tg+.6,z=altS(p+dir*a);so=min(so,1.-clamp((z-y)/(2.4+a*.06),0.,1.));}}
  float ao=0.;for(int i=0;i<10;i++){float a=float(i)*2.4+h1(gl_FragCoord.yx)*6.28,r=3.+float(i)*2.6;ao+=clamp((altS(p+vec2(cos(a),sin(a))*r)-h)/r,0.,1.2);}ao=exp(-ao*.19);
  vec3 c=texture(PC,p/760.).rgb;float g=dot(c,vec3(.33));c=mix(vec3(g),c,.35);c*=c*vec3(.40,.385,.37)*(.62+.75*fb(p*.006+3.))*(.8+.4*junta(p).y);float rg=.82,F0=.035;
  /* fuligem e umidade nas partes fundas */c*=mix(.38,1.,ao);if(modo==0){c*=mix(1.,.55,smoothstep(1.,9.,s.r));c*=1.+1.5*smoothstep(-6.,-1.,s.r)*smoothstep(2.,-.5,s.r);c*=1.35;}
  if(fe){float f=texture(FC,p/330.).r,m=smoothstep(.35,.72,fb(p*.035));c=mix(vec3(.040,.040,.041),vec3(.115,.115,.114),f*f);c=mix(c,vec3(.085,.036,.018),m*.5*(1.-smoothstep(3.,12.,s.r+s.b)));rg=mix(.56,.36,f)+m*.16;F0=.25;}
  vec3 V=normalize(vec3(-p*.25,1500.)-P),H=normalize(l+V);float nl=max(dot(N,l),0.),nv=max(dot(N,V),.05),nh=max(dot(N,H),0.),a2=rg*rg*rg*rg,dn=nh*nh*(a2-1.)+1.,ds=a2/(3.1416*dn*dn),k=rg*rg*.5,vs=1./((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.),fr=F0+(1.-F0)*pow(1.-max(dot(H,V),0.),5.);
  vec3 lz=LC*q*so*nl;vec3 r=c*lz+vec3(ds*vs*fr)*lz*(fe?vec3(1.,.96,.9):vec3(.8));
  r+=c*vec3(.10,.12,.15)*I*.10*ao*(N.z*.7+.3-.35*N.y);
  if(fe)r+=vec3(.05,.058,.07)*I*.055*pow(1.-nv,2.)*ao;
  /* brasa contida: só no fundo do sulco, nas rachas */
  float vv=.72+.28*sin(t*.9+p.x*.013+2.*n(p*.01+t*.1));
  if(modo==0){float d=s.r;float m=smoothstep(.40,.66,fb(p*vec2(.020,.034)+vec2(0.,t*.02)));float fd=smoothstep(4.5,11.,d)*smoothstep(.35,.62,n(p*.16)*.6+fb(p*.06)*.6);r+=fogo(fd*m*vv*1.0)*brasa*.9;r+=vec3(.9,.16,.02)*c*smoothstep(-2.,6.,d)*m*1.6*brasa*vv;}
  if(modo==1){float d=s.r,rc=abs(fb(p*.030+5.)-.5),m=smoothstep(.013,.0,rc)*smoothstep(.47,.60,fb(p*.011+1.7));if(d>1.)r=mix(r,r*.25,m*.7),r+=fogo(m*vv*.95)*brasa;float hz=exp(min(d,0.)*.085)*step(d,0.);r+=vec3(1.,.20,.03)*c*hz*brasa*vv*.75*smoothstep(.45,.62,fb(p*.011+1.7));}
  if(modo==2){float d=s.a;if(d>0.){vec2 u=p-vec2(0.,-55.);float rr=length(u*vec2(1.,.72)),an=atan(u.y,u.x),ir=fb(vec2(an*5.,rr*.05-t*.12))*.7+.3*n(vec2(an*22.,rr*.09-t*.2));float fd=smoothstep(0.,16.,d);float pu=(6.+2.4*(n(vec2(u.y*.055,2.))-.5)*2.)*sqrt(max(0.,1.-pow(abs(u.y)/58.,2.)))-abs(u.x+3.*(n(vec2(u.y*.05,7.))-.5)*2.);float pup=smoothstep(-2.,2.2,pu);vec3 f=fogo((.26+.62*ir)*fd*smoothstep(50.,10.,rr)*vv)*vec3(1.,.50,.45);f=mix(f,vec3(.030,.001,.002)+vec3(.20,.003,.006)*smoothstep(2.,-1.,pu),pup);r=r*.25+f*brasa*1.0;}else{r+=vec3(1.,.21,.035)*exp(d*.055)*c*1.6*brasa*vv*max(0.,.35+.65*dot(N,normalize(vec3(-p.x,-55.-p.y,16.))));}}
  /* luz no pó: feixe lateral muito leve e cinza que cai */
  vec2 a=p-L.xy;float feixe=exp(-length(a*vec2(.55,1.4))*.0022);r+=LC*feixe*.010*I*(.6+.8*fb(p*.004+vec2(t*.05,-t*.03)));
  for(int c_=0;c_<3;c_++){float z=1.+float(c_)*.7;vec2 g2=p/z*vec2(1.,1.)+vec2(sin(t*.23+z)*14.,-t*(15.+9.*z));vec2 id=floor(g2/120.),f=fract(g2/120.)-.5;float r1=h1(id+z*17.);if(r1>.70){vec2 of=(vec2(h1(id+3.),h1(id+8.))-.5)*.8;vec2 dd=(f-of)*120.*vec2(1.,.7+.5*h1(id+1.));float tm=.55+1.25*h1(id+5.);float m=smoothstep(tm+px*.7,tm*.25,length(dd));r+=LC*m*po*(.15+.85*feixe*2.)*.20*I;}}
  float vg=1.-.42*smoothstep(.35,1.05,length(p/vec2(500.*asp,500.)));r*=vg;r=aces(r*1.12);r=pow(r,vec3(1./2.2));r+=(h1(gl_FragCoord.xy+fract(t)*91.)-.5)*.010*min(1.,I*2.);o=vec4(max(r,0.)*step(.0001,I+brasa),1.);}`;
export async function relevo(cv,forma){const F=FORMAS[forma],gl=cv.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});if(!gl)throw new Error('sem WebGL2');
  gl.getExtension('OES_texture_float_linear');gl.getExtension('EXT_color_buffer_float');await document.fonts.load('600 100px Cinzel');await document.fonts.load('500 100px Cinzel');
  const prog=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));gl.attachShader(prog,o);}gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  /* campo de distância, em unidades do palco */const RW=F.modo===2?800:1400,RH=F.modo===2?1000:420,K=F.modo===2?2.6:1.8,W=RW*K|0,H=RH*K|0,dados=new Float32Array(W*H*4).fill(-999);
  for(let k=0;k<(F.modo===2?4:1);k++){const c=new OffscreenCanvas(W,H),g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.setTransform(K,0,0,K,W/2,H/2);await F.desenha(g,k);const d=g.getImageData(0,0,W,H).data,a=new Uint8Array(W*H);for(let i=0;i<a.length;i++)a[i]=d[i*4+3];let s=dist(a,W,H);for(let v=0;v<(F.modo===2?9:3);v++){const m=new Float32Array(s);for(let y=1;y<H-1;y++)for(let x=1,i=y*W+1;x<W-1;x++,i++)m[i]=(s[i]*4+(s[i-1]+s[i+1]+s[i-W]+s[i+W])*2+s[i-W-1]+s[i-W+1]+s[i+W-1]+s[i+W+1])/16;s=m;}for(let i=0;i<s.length;i++)dados[i*4+k]=s[i]/K;}
  let u=0;const T=(n,f)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());f();gl.uniform1i(gl.getUniformLocation(prog,n),u++);};
  T('S',()=>{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,W,H,0,gl.RGBA,gl.FLOAT,dados);for(const q of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,q,gl.LINEAR);for(const q of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);});
  const af=gl.getExtension('EXT_texture_filter_anisotropic');for(const[n,s]of[['PC','ukhumar-nova/basalto-c.jpg'],['PN','ferrugal-nova/pedra-n.jpg'],['FC','textures/item_ferro.jpg']]){const i=await img(R+s);T(n,()=>{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(af)gl.texParameterf(gl.TEXTURE_2D,af.TEXTURE_MAX_ANISOTROPY_EXT,4);});}
  const U=n=>gl.getUniformLocation(prog,n);
  return{gl,desenha({L=[-560,-430,300],I=1,t=0,brasa=0,po=1,cor=[1,.86,.70]}){const w=cv.width,h=cv.height;gl.viewport(0,0,w,h);gl.uniform1f(U('asp'),w/h);gl.uniform1f(U('px'),1000/h);gl.uniform2f(U('rec'),RW,RH);gl.uniform1i(U('modo'),F.modo);gl.uniform3f(U('L'),...L);gl.uniform3f(U('LC'),...cor);gl.uniform1f(U('I'),I);gl.uniform1f(U('t'),t);gl.uniform1f(U('brasa'),brasa);gl.uniform1f(U('po'),po);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}};}
