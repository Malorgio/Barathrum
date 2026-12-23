/* CONCEPT DA IGREJA VELHA, em Metal. Imagem parada: não é o jogo e não mede FPS.
   Raio a raio, com as medidas de cripta.js (mudou lá, mude as constantes aqui).
   Eixos: x = u (para o altar), y a partir do piso do altar, z = v (direita de quem olha o altar). */
#include <metal_stdlib>
using namespace metal;
constexpr sampler sp(filter::linear,address::repeat,mip_filter::none);
struct Q{uint W,H,S,y0;float4 cam,alvo;float fov,exp,a,b;};
inline float gmod(float x,float y){return x-y*floor(x/y);}
inline float max(float a,int b){return max(a,float(b));}
constant float PI=3.14159265;
constant float2 PA=float2(-7.0848,2.6638),PB=float2(7.0848,-2.6638),EL=float2(6.0000,2.3500);
constant float CA=0.8988,SA=0.4384,AG=0.3000,TOPO=10.8000;
constant float3 FI=float3(-5.35,0.,-.62),TO=float3(-4.93,2.02,-.30),AL=float3(16.2,0,0);
constant float3 cT=float3(1.,.55,.24),cV=float3(1.,.55,.21),cS=float3(.60,.76,1.);
struct Cena{texture2d<float> t0;texture2d<float> t1;texture2d<float> t2;texture2d<float> t3;texture2d<float> t4;texture2d<float> t5;texture2d<float> t6;texture2d<float> t7;texture2d<float> t8;texture2d<float> t9;texture3d<float> tn;
uint sd;float R(){sd=sd*747796405u+2891336453u;uint w=((sd>>((sd>>28u)+4u))^sd)*277803737u;w=(w>>22u)^w;return float(w)/4294967296.;}
float h1(float3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float no(float3 x){return tn.sample(sp,x/32.,level(0)).r;}
float bx(float3 p,float3 b,float r){float3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cap(float3 p,float3 a,float3 b,float r0,float r1){float3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(r0,r1,h);}


float piso(float u){return 0.4000*(1.-smoothstep(-1.,7.,u));}
float2 gira(float2 p){return float2(CA*p.x-SA*p.y,SA*p.x+CA*p.y);}
/* 1 parede 2 abóbada 3 cantaria nova 4 piso 5 madeira 6 pano 7 ferro 8 pedra lavrada velha 9 raiz 10 terra 11 cera */
float M;void un(thread float& d,float e,float m){if(e<d){d=e;M=m;}}
float pilar(float3 p,float2 c){float lo=length(p.xz-c);if(lo>2.5)return lo-2.2;float2 g=gira(p.xz-c);float fi=floor(p.y/.44),b=.0;float2 a=abs(g);float t=a.x>a.y?g.y:g.x;float col=floor((t+(gmod(fi,2.)*.45))/.9);float r=(h1(float3(fi,col,c.x+(a.x>a.y?sign(g.x):sign(g.y)*3.)))-.5)*.05;float ju=min(abs(fract(p.y/.44)-.5)*-.44+.22,abs(fract((t+gmod(fi,2.)*.45)/.9)-.5)*-.9+.45);r-=.03*(1.-smoothstep(0.,.03,ju));float s=1.1+(p.y<1.?.28*(1.-smoothstep(.72,1.,p.y)):0.);return(bx(float3(g.x,0.,g.y),float3(s,9.,s),.05)-r)*.8;}
float map(float3 p){M=1.;
  float e=max(p.y-2.6,0.)*1.156,na=(length(float2(p.z,e))-3.7)*.86;na=max(na,max(p.x-9.,-13.-p.x));float ma=p.y>2.55?2.:1.;
  /* arcos de reforço: pedra velha, a cada tramo */float k=gmod(p.x+13.,3.667)-1.83;float ar=max(max(abs(k)-.24,length(float2(p.z,e))-3.9),-(length(float2(p.z*1.0,e))-3.42));ar=p.y<2.35?max(ar,2.0-p.y+abs(3.8-abs(p.z))*.4):ar;
  float cx=max(max(abs(p.x-14.4)-4.6,0.)>0.?abs(p.x-14.4)-4.6:abs(p.x-14.4)-4.6,(length(float2(p.z,max(p.y-1.7,0.)*1.1))-3.0)*.9);
  float vao=max(abs(p.x-9.4)-.9,length(float2(p.z,max(p.y-2.5,0.)))-1.6);
  float po=bx(p-float3(EL.x,9.,EL.y),float3(1.38,6.4,.88),.02);
  float ja=1e9;if(p.x<4.5){float u=clamp(floor((p.x+13.)/6.)*6.-10.,-10.,2.);float s=abs(p.z)-3.7;ja=max(s-.95,-s-.6);float2 q=float2(p.x-u,max(p.y-2.35,0.));ja=max(max(ja,length(q)-(.52+.18*(.5-s))),1.35-p.y);}
  float air=min(min(na,cx),min(vao,min(po,ja)));float d=-air-(-air<.4?no(p*1.7)*.09+no(p*5.)*.035-.06:.065);M=ma;if(-air<.4){if(ja<=air+.001){M=ja>-.02&&abs(p.z)>4.45?10.:8.;}else if(vao<=air+.001||po<=air+.001)M=8.;}
  if(p.x<9.&&p.x>-13.)un(d,ar<.3?ar-no(p*4.)*.05:ar-.05,8.);
  /* aduelas do arco do altar */{float a=atan2(p.y-2.5,p.z),r=length(float2(p.z,p.y-2.5)),v=p.y>2.5?max(abs(r-1.83)-.25,abs(p.x-8.98)-.17):max(abs(abs(p.z)-1.83)-.25,abs(p.x-8.98)-.17);float j=p.y>2.5?abs(fract(a/PI*13.)-.5)*.44:abs(fract(p.y/.42)-.5)*.42;un(d,v>.4?v*.8:(v+.035*smoothstep(.17,.21,j)-no(p*6.)*.03)*.8,8.);}
  /* terra e raiz nas janelas */
  if(p.x<4.5&&abs(p.z)<=2.7)un(d,3.0-abs(p.z),9.);
  if(p.x<4.5&&abs(p.z)>2.7){float u=clamp(floor((p.x+13.)/6.)*6.-10.,-10.,2.),s=sign(p.z);float3 l=float3(p.x-u,p.y,abs(p.z)-3.7);float te=max((l.z*.75+(l.y-1.75)*-.6-.18+no(p*4.)*.22)*-1.,abs(l.x)-.75);un(d,max(te*.7,l.y-2.9),10.);
    for(int i=0;i<4;i++){float f=float(i),x=(f-1.5)*.24+.10*sin(l.y*3.1+f*2.+u);float3 r=float3(l.x-x-.07*sin(l.y*7.+f),0.,l.z-.22+ .32*smoothstep(1.55,1.2,l.y)-.12*sin(l.y*2.3+f*1.7));float y0=.25+.5*fract(f*.37+u*.13);un(d,max(length(r.xz)-.034*smoothstep(y0-.3,2.6,l.y)-.006,max(y0-l.y,l.y-2.7))*.6,9.);}}
  /* pilares da igreja nova */un(d,pilar(p,PA),3.);un(d,pilar(p,PB),3.);
  /* piso */float fl=p.y-piso(p.x);fl-=fl<.4?no(p*float3(1.3,0.,1.3))*.06-.03:.03;un(d,fl,4.);
  /* entulho da abóbada em volta dos pilares */{float da=min(length(p.xz-PA),length(p.xz-PB));if(da<3.2&&p.y<1.4){float mo=(p.y-piso(p.x)-.38*smoothstep(2.7,1.3,da)*(.6+.8*no(p*1.6)))*.7;un(d,mo-no(p*9.)*.05,10.);for(int o=0;o<2;o++){float g=o==0?.62:.4;float3 b=p+float(o)*3.3;float2 id=floor(b.xz/g);float r=h1(float3(id,float(o)+2.)),r2=h1(float3(id.yx,7.));float2 ce=(id+.5+(float2(r,r2)-.5)*.3)*g-float(o)*3.3;float dc=min(length(ce-PA),length(ce-PB));if(r<.75&&dc<2.7){float3 z=float3(p.x-ce.x,p.y-piso(ce.x)-.38*smoothstep(2.7,1.3,dc)*(.6+.8*no(float3(ce.x,.5,ce.y)*1.6))-.05,p.z-ce.y);float a=r2*6.;z.xz=float2x2(cos(a),-sin(a),sin(a),cos(a))*z.xz;a=(r-.4)*1.4;z.xy=float2x2(cos(a),-sin(a),sin(a),cos(a))*z.xy;un(d,(bx(z,float3(.17,.10,.13)*(g/.62)*(.7+r2*.7),.03)-no(p*8.)*.02)*.8,r2<.45?3.:8.);}}}}
  /* sarcófagos */for(int i=0;i<4;i++){float3 c=i==0?float3(-7.3,0,-2.95):i==1?float3(-1.1,0,-2.9):i==2?float3(-2.6,0,2.9):float3(3.6,0,2.95);float3 z=p-float3(c.x,piso(c.x),c.z);if(length(z)<2.6){float a=i==1?.05:-.03;z.xz=float2x2(cos(a),-sin(a),sin(a),cos(a))*z.xz;float b=max(bx(z-float3(0,.33,0),float3(1.05,.40,.40),.03),-bx(z-float3(0,.5,0),float3(.92,.35,.28),.03));float3 t=z-float3(0,.80,0);if(i==1){t-=float3(.15,-.10,.42);t.yz=float2x2(.86,-.5,.5,.86)*t.yz;}t.y+=abs(t.z)*.28;un(d,min(b,bx(t,float3(1.12,.075,.47),.03)*.9)-no(p*9.)*.012,8.);}}
  /* prancha dos mortos, com caixão */{float3 z=p-float3(EL.x,.52,EL.y);un(d,bx(z,float3(1.25,.06,.75),.01),5.);un(d,bx(float3(abs(z.x)-.8,z.y+.14,z.z),float3(.08,.09,.75),.01),5.);float s=.34-.10*abs(z.x-.15);un(d,bx(z-float3(0,.30,0),float3(1.0,.21,s),.015)*.9,5.);float3 k=float3(abs(z.x)-1.17,z.y-5.,abs(z.z)-.67);un(d,max(length(k.xz)-.022-.008*sin(p.y*60.),-k.y-5.),7.);un(d,bx(float3(abs(z.x)-1.17,z.y-.9,z.z),float3(.05,.9,.05),.01),5.);un(d,bx(float3(abs(z.x)-1.17,z.y-1.8,z.z),float3(.06,.06,.75),.01),5.);}
  /* grade */if(p.x>8.5&&p.x<10.){float3 z=p-float3(9.45,0,0);z.z=gmod(z.z+.13,.26)-.13;float g=length(z.xz)-.019;float3 y=p-float3(9.45,0,0);y.y=gmod(y.y+.55,1.1)-.55;g=min(g,bx(y,float3(.012,.035,1.7),.004));un(d,g,7.);}
  /* altar do Bispo */if(p.x>13.){float3 z=p-AL;un(d,bx(z-float3(0,.72,0),float3(.55,.72,1.35),.04)-no(p*7.)*.02,8.);un(d,bx(z-float3(0,1.5,0),float3(.7,.07,1.55),.03),8.);un(d,bx(z-float3(.35,2.5,0),float3(.05,.95,.06),.01),5.);un(d,bx(z-float3(.35,2.75,0),float3(.05,.06,.5),.01),5.);for(int i=0;i<7;i++){float f=float(i);float3 v=z-float3(-.25+.18*sin(f*4.),1.57,(f-3.)*.40);float hh=.12+.22*fract(f*.618);un(d,max(length(v.xz)-.035,abs(v.y-hh*.5)-hh*.5),11.);}}
  /* quem desce: capuz e manto */{float3 z=p-FI-float3(0,piso(FI.x),0);if(length(z-float3(0,1.,0))<1.7){float y=clamp(z.y,0.,2.);float a=atan2(z.z,z.x);float r=mix(.40,.20,smoothstep(0.,1.55,y))+.022*sin(a*9.+y*2.)*smoothstep(1.5,.3,y);float co=max(length(z.xz*float2(1.12,.92))-r,abs(z.y-.79)-.76);float b=co*.7;b=min(b,cap(z,float3(0,1.52,-.17),float3(0,1.52,.17),.105,.105));float ca=length((z-float3(.02,1.80,0))*float3(1.,.86,1.08))-.155;ca=min(ca,length(z-float3(-.03,1.63,0))-.15);float kk=clamp(.5+.5*(ca-b)/.09,0.,1.);b=mix(ca,b,kk)-.09*kk*(1.-kk);float3 mao=TO-FI-float3(0,piso(FI.x)+.42,0);b=min(b,min(cap(z,float3(.03,1.48,.20),float3(.22,1.22,.36),.085,.07),cap(z,float3(.22,1.22,.36),mao,.07,.05)));un(d,b*.9,6.);un(d,cap(p,TO-float3(-.02,.62,-.0),TO-float3(0,.08,0),.018,.032),5.);}}
  return d;}
float3 nor(float3 p){float2 e=float2(.0025,-.0025);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
float anda(float3 o,float3 d,float mx){float t=.004;for(int i=0;i<96;i++){float h=map(o+d*t);if(h<.0014+t*.0005)return t;t+=h*.92;if(t>mx)return -1.;}return t;}
bool livre(float3 o,float3 d,float mx){float t=.02;for(int i=0;i<56;i++){float h=map(o+d*t);if(h<.0015)return false;t+=max(h,.012);if(t>mx)return true;}return false;}
float3 lin(float3 c){return pow(c,float3(2.2));}
void mat(float3 p,thread float3& n,float m,thread float3& al,thread float& ru){float3 a=abs(n);float2 uv;float3 T,B;if(a.y>.62){uv=p.xz;T=float3(1,0,0);B=float3(0,0,1);}else if(a.x>a.z){uv=p.zy;T=float3(0,0,1);B=float3(0,1,0);}else{uv=p.xy;T=float3(1,0,0);B=float3(0,1,0);}float3 nm=float3(.5,.5,1);ru=.85;
  if(m<1.5){uv/=2.4;al=lin(t0.sample(sp,uv,level(0)).rgb)*.95;nm=t1.sample(sp,uv,level(0)).rgb;}
  else if(m<2.5){float th=atan2(p.z,(p.y-2.6)*1.156)*3.5;uv=float2(p.x,th)/2.3;T=float3(1,0,0);B=normalize(cross(n,T));al=lin(t2.sample(sp,uv,level(0)).rgb)*.9;nm=t3.sample(sp,uv,level(0)).rgb;}
  else if(m<3.5){float2 g=gira(p.xz);float3 q=float3(g.x,p.y,g.y);uv=(a.y>.7?q.xz:abs(gira(n.xz).x)>.7?q.zy:q.xy)/1.9;al=lin(t9.sample(sp,uv*.6,level(0)).rgb)*.62*(.75+.5*h1(floor(float3(q.y/.44,q.x/.9,q.z/.9))));nm=t5.sample(sp,uv,level(0)).rgb;nm=mix(float3(.5,.5,1),nm,.35);}
  else if(m<4.5){uv/=2.6;al=lin(t6.sample(sp,uv,level(0)).rgb)*1.05;nm=t7.sample(sp,uv,level(0)).rgb;ru=.6;}
  else if(m<5.5){uv=float2(p.z+p.y*.7,p.x)/1.3;al=lin(t8.sample(sp,uv,level(0)).rgb)*.55;}
  else if(m<6.5){al=float3(.050,.036,.028)*(.7+.6*no(p*28.));ru=.95;}
  else if(m<7.5){al=float3(.07,.05,.038)*(.6+.8*no(p*14.));ru=.55;}
  else if(m<8.5){uv/=1.6;al=lin(t9.sample(sp,uv,level(0)).rgb)*.50;al*=.75+.5*no(p*3.);}
  else if(m<9.5)al=float3(.10,.066,.04)*(.6+.8*no(p*20.));
  else if(m<10.5)al=float3(.085,.060,.042)*(.45+no(p*11.));
  else al=float3(.75,.68,.52);
  if(m<5.||m>7.5&&m<8.5){float s=(m>2.5&&m<3.5)?.0:.65;n=normalize(n+((nm.x-.5)*T+(nm.y-.5)*B)*2.*s*.9);
    /* umidade que sobe do piso, limo junto da água, escorrido, fuligem no alto */float um=smoothstep(1.7,.0,p.y-AG*.6+(no(p*1.3)-.5)*1.5)*(.45+.55*smoothstep(-4.,4.,p.x));float es=smoothstep(.62,.8,no(float3(p.x*1.7,p.y*.12,p.z*1.7)))*step(a.y,.6);al*=mix(1.,.48,max(um,es*.7));al=mix(al,al*float3(.70,.92,.52),max(um*.65,es*.3));ru=mix(ru,.34,um);al*=mix(1.,.62,smoothstep(3.3,5.8,p.y));}}
float3 cosd(float3 n){float a=R()*2.*PI,z=R()*2.-1.;return normalize(n+float3(sqrt(1.-z*z)*float2(cos(a),sin(a)),z)*.999);}

/* luz direta: tocha, velas do altar, claridade que cai pelo poço da prancha */
float3 luz(float3 p,float3 n,bool vol){float3 C[4],D[4];float X[4],w[4];for(int i=0;i<4;i++){C[i]=float3(0);w[i]=0.;}
  {float3 q=TO+float3(R()-.5,(R()-.2)*1.9,R()-.5)*.13,d=q-p;float r=length(d);d/=r;C[0]=cT*27.*(vol?.25:max(dot(n,d),0.))/(r*r+.02);D[0]=d;X[0]=r-.16;}
  {float3 q=AL+float3(-.25+(R()-.5)*.3,1.95+R()*.2,(floor(R()*7.)-3.)*.40),d=q-p;float r=length(d);d/=r;C[1]=cV*45.*(vol?.25:max(dot(n,d),0.))/(r*r+.05);D[1]=d;X[1]=r-.05;}
  {float3 L=normalize(float3(-.055+(R()-.5)*.05,1.,-.02+(R()-.5)*.05));float t=(TOPO-p.y)/L.y;float3 q=p+L*t-float3(EL.x,TOPO,EL.y);if(abs(q.x)<1.36&&abs(q.z)<.86)C[2]=cS*26.*(vol?.5:max(dot(n,L),0.));D[2]=L;X[2]=t;}
  {float3 q=float3(EL.x+(R()-.5)*2.7,TOPO-.02,EL.y+(R()-.5)*1.7),d=q-p;float r2=dot(d,d),r=sqrt(r2);d/=r;C[3]=cS*20.*(vol?.25:max(dot(n,d),0.))*max(d.y,0.)*4.6/r2;D[3]=d;X[3]=r;}
  float W=0.;for(int i=0;i<4;i++){w[i]=dot(C[i],float3(.34));W+=w[i];}if(W<1e-5)return float3(0);float u=R()*W;int k=3;for(int i=0;i<3;i++){if(u<w[i]){k=i;break;}u-=w[i];}
  if(w[k]<=0.||!livre(p,D[k],X[k]))return float3(0);return C[k]*W/w[k];}
float3 chama(float3 o,float3 d,float mx,bool prim){float3 s=float3(0);float3 q=o-TO;float b=dot(q,d),t=-b;if(t>0.&&t<mx){float3 e=q+d*t;float y=e.y;float w=.075*smoothstep(-.10,.03,y)*smoothstep(.40,.0,y)+.004;float l=length(e.xz-float2(.02,.015)*sin(y*16.));s+=cT*mix(float3(1),float3(1,1.6,2.6),smoothstep(w,.0,l))*(prim?14.:3.)*smoothstep(w,w*.35,l)*step(-.1,y)*step(y,.4);}
  for(int i=0;i<7;i++){float f=float(i),hh=.12+.22*fract(f*.618);float3 c=AL+float3(-.25+.18*sin(f*4.),1.57+hh+.05,(f-3.)*.40);q=o-c;t=-dot(q,d);if(t>0.&&t<mx){float3 e=q+d*t;float l=length(e*float3(1.,.42,1.));s+=cV*16.*smoothstep(.024,.008,l);}}return s;}
float3 raio(uint2 G,constant Q&q){int2 P=int2(G.x,q.H-1-G.y);sd=uint(P.x)*1973u+uint(P.y)*9277u+q.S*26699u+1u;R();R();
  float3 o=q.cam.xyz,fw=normalize(q.alvo.xyz-o),rt=normalize(cross(fw,float3(0,1,0))),up=cross(rt,fw);float2 u=float2(P)+float2(R(),R());u=(u-.5*float2(q.W,q.H))/float(q.H);float3 d=normalize(fw*q.fov+rt*u.x+up*u.y);
  float3 L=float3(0),T=float3(1);bool ag=false;
  for(int b=0;b<4;b++){float t=anda(o,d,60.);if(t<0.)t=60.;float tw=1e9;if(!ag&&d.y<0.&&o.y>AG){tw=(AG-o.y)/d.y;}bool agua=tw<t;float te=min(t,tw);
    L+=T*chama(o,d,te,b==0);
    /* poeira: um ponto de luz ao longo do raio */if(b==0){float s=R()*te;float3 q=o+d*s;float den=.0022*(.55+.9*no(q*.9+7.));L+=T*luz(q,d,true)*den*te;T*=exp(-.0025*te);}
    if(agua){float3 q=o+d*tw;float2 g=float2(no(float3(q.xz*2.6,1.))-no(float3(q.xz*2.6+float2(.2,0),1.)),no(float3(q.xz*2.6,1.))-no(float3(q.xz*2.6+float2(0,.2),1.)))*.09;float3 n=normalize(float3(g.x,1.,g.y));float fr=.03+.97*pow(1.-max(dot(-d,n),0.),5.);if(R()<fr){d=reflect(d,n);d.y=abs(d.y);o=q+float3(0,.004,0);}else{o=q-float3(0,.004,0);d=normalize(d+float3(0,-.35,0));T*=float3(.50,.58,.44);ag=true;}continue;}
    if(t>=59.)break;float3 p=o+d*t,g=nor(p);map(p);float m=M;if(dot(g,d)>0.)g=-g;float3 n=g,al;float ru;mat(p,n,m,al,ru);if(dot(n,d)>-.02)n=g;float3 q=p+g*.006;
    if(m>10.5)L+=T*cV*.7;
    float fr=(.035+.965*pow(1.-max(dot(-d,n),0.),5.))*(1.-ru)*1.3;
    if(R()<fr){float3 r=reflect(d,n);d=normalize(r+ (cosd(n)-n)*ru*.5);if(dot(d,g)<0.)d=reflect(d,g);o=q;continue;}
    float3 li=luz(q,n,false);L+=T*al*li/PI;T*=al;if(b>1){float s=max(T.x,max(T.y,T.z));if(R()>s*2.)break;T/=min(1.,s*2.);}
    o=q;d=cosd(n);if(dot(d,g)<0.)d=reflect(d,g);}
  return clamp(L,0.,9.);}
};
kernel void traca(device float4*A[[buffer(0)]],constant Q&q[[buffer(1)]],array<texture2d<float>,10> t[[texture(0)]],texture3d<float> tn[[texture(10)]],uint2 g[[thread_position_in_grid]]){g.y+=q.y0;Cena c;c.tn=tn;c.t0=t[0];c.t1=t[1];c.t2=t[2];c.t3=t[3];c.t4=t[4];c.t5=t[5];c.t6=t[6];c.t7=t[7];c.t8=t[8];c.t9=t[9];c.M=0;A[g.y*q.W+g.x]+=float4(c.raio(g,q),1);}
inline float3 le(device float4*A,constant Q&q,int2 p){p=clamp(p,int2(0),int2(q.W-1,q.H-1));float4 c=A[p.y*q.W+p.x];return c.rgb/max(c.a,1.f);}
/* tira ponto solto, alisa o grão onde a cor é parecida, halo, curva de filme */
kernel void revela(device float4*A[[buffer(0)]],constant Q&q[[buffer(1)]],device uchar4*O[[buffer(2)]],uint2 g[[thread_position_in_grid]]){int2 P=int2(g);
 float3 mx=0,c=le(A,q,P);for(int j=-1;j<2;j++)for(int i=-1;i<2;i++)if(i||j)mx=max(mx,le(A,q,P+int2(i,j)));c=min(c,mx);
 float3 s=0;float w=0,l0=log(dot(c,float3(.33))+.004);for(int j=-2;j<3;j++)for(int i=-2;i<3;i++){float3 v=min(le(A,q,P+int2(i,j)),mx*1.5);float l=log(dot(v,float3(.33))+.004)-l0;float k=exp(-float(i*i+j*j)*.35-l*l*q.a);s+=v*k;w+=k;}c=s/w;
 float3 h=0;w=0;for(int i=0;i<72;i++){float f=float(i)+.5,r=sqrt(f/72.)*float(q.H)*.055,t=f*2.39996,k=exp(-3.*f/72.);h+=min(le(A,q,P+int2(float2(cos(t),sin(t))*r)),float3(4))*k;w+=k;}c+=h/w*.055;
 float2 v=(float2(g)+.5)/float2(q.W,q.H)-.5;c*=1.-.55*dot(v,v);c*=q.exp;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),float3(1./2.2));O[g.y*q.W+g.x]=uchar4(uchar3(c*255.+.5),255);}
