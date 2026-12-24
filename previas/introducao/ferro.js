/* Segunda rodada: o mesmo ferro rachado do logo Barathrum, sobre preto e névoa. Três peças: lamparina, marca de ferreiro e porta.
   Palco: altura 1000, centro (0,0), y para baixo. */
import{dist,img}from'./relevo.js';
const pol=(g,L)=>{g.beginPath();L.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill();};
/* letra de talhadeira: só golpes retos, sem curva. Altura 1; cada golpe é um losango comprido de ponta em cunha */
const golpe=(g,x0,y0,x1,y1,w=.15,l0=1,l1=1)=>{const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),u=dx/L,v=dy/L,P=(t,s)=>[x0+dx*t-v*s,y0+dy*t+u*s],a=w/2;const c=.10/L,z=.035/L;pol(g,[...(l0?[P(-z,-a*1.6),P(c,-a)]:[P(0,-a)]),...(l1?[P(1-c,-a),P(1+z,-a*1.6),P(1-z*.4,0),P(1+z,a*1.6),P(1-c,a)]:[P(1,-a),P(1+a/L,0),P(1,a)]),...(l0?[P(c,a),P(-z,a*1.6),P(z*.4,0)]:[P(0,a),P(-a/L,0)])]);};
const T={M:[1.0,[[.10,0,.10,1],[.10,.03,.50,.66],[.90,.03,.50,.66],[.90,0,.90,1]]],A:[.86,[[.43,0,.08,1],[.43,0,.78,1],[.20,.70,.43,.56,.10],[.66,.70,.43,.56,.10]]],L:[.68,[[.10,0,.10,1],[.10,.94,.60,.80,.13]]],O:[.92,[[.46,0,.08,.40],[.08,.38,.08,.62],[.08,.60,.46,1],[.46,0,.84,.40],[.84,.38,.84,.62],[.84,.60,.46,1]]],R:[.80,[[.10,0,.10,1],[.10,.03,.66,.24],[.66,.22,.10,.54],[.26,.46,.72,1]]],G:[.90,[[.80,.20,.46,0,.13],[.46,0,.08,.40],[.08,.38,.08,.62],[.08,.60,.46,1],[.46,1,.80,.72],[.80,.76,.80,.50],[.82,.50,.52,.50,.11]]],I:[.20,[[.10,0,.10,1]]],S:[.68,[[.60,.16,.34,0,.13],[.34,0,.08,.26],[.08,.24,.60,.70],[.60,.68,.34,1],[.34,1,.06,.84,.13]]],T:[.76,[[.38,.06,.38,1],[.04,.14,.38,.02,.13],[.72,.14,.38,.02,.13]]],U:[.84,[[.10,0,.10,.66],[.10,.62,.42,1],[.74,.62,.42,1],[.74,0,.74,.66]]],D:[.84,[[.10,0,.10,1],[.10,.03,.74,.38],[.74,.34,.74,.66],[.74,.62,.10,.97]]]};
const escreve=(g,s,y,alt,e,w=1)=>{let l=-e;for(const c of s)l+=T[c][0]+e;let x=-l*alt/2;for(const c of s){g.save();g.translate(x,y);g.scale(alt,alt);const J=T[c][1],livre=(x,y,i)=>!J.some((q,j)=>j!==i&&(Math.hypot(q[0]-x,q[1]-y)<.09||Math.hypot(q[2]-x,q[3]-y)<.09))&&!(c==='A'&&i>1);J.forEach((q,i)=>golpe(g,q[0],q[1],q[2],q[3],(q[4]||.15)*w,livre(q[0],q[1],i),livre(q[2],q[3],i)));g.restore();x+=(T[c][0]+e)*alt;}};
/* a lamparina segue as medidas do ícone aprovado (tela de 900) */
const lamp=(g,k)=>{g.save();g.scale(1.07,1.07);g.translate(-450,-455);const anel=(x,y,r,w)=>{g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,7);g.stroke();},corpo=()=>{pol(g,[[262,352],[292,333],[608,333],[638,352],[616,378],[616,682],[638,700],[616,738],[284,738],[262,700],[284,682],[284,378]]);};
 if(k===0){/* rosácea: aro e rendilhado, atrás */anel(450,450,366,34);anel(450,450,328,9);for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;g.save();g.translate(450,450);g.rotate(a);g.lineWidth=15;g.beginPath();g.moveTo(120,0);g.lineTo(330,0);g.stroke();g.restore();const b=a+Math.PI/8,cx=450+Math.cos(b)*245,cy=450+Math.sin(b)*245;for(const[o,r,d]of[[0,44,44],[2*Math.PI/3,40,40],[-2*Math.PI/3,40,40]]){g.lineWidth=11;g.beginPath();g.arc(cx+Math.cos(b+o)*d,cy+Math.sin(b+o)*d,r,b+o-2.05,b+o+2.05);g.stroke();}}
  for(let i=0;i<16;i++){const a=i*Math.PI/8+.12;g.save();g.globalCompositeOperation='destination-out';g.translate(450,450);g.rotate(a);g.fillRect(346,-1.6,42,3.2);g.restore();}
  g.globalCompositeOperation='destination-out';g.lineWidth=16;g.lineJoin='round';corpo();g.beginPath();g.rect(262,333,376,405);g.stroke();pol(g,[[395,170],[505,170],[570,335],[330,335]]);g.beginPath();g.arc(450,105,62,0,7);g.fill();pol(g,[[270,738],[630,738],[540,800],[450,850],[360,800]]);}
 if(k===1){anel(450,106,42,13);g.beginPath();g.arc(450,158,17,0,7);g.fill();pol(g,[[424,176],[476,176],[508,206],[494,214],[406,214],[392,206]]);pol(g,[[418,214],[482,214],[486,246],[414,246]]);pol(g,[[400,244],[500,244],[512,262],[388,262]]);
  g.beginPath();g.moveTo(404,262);g.quadraticCurveTo(342,276,334,336);g.lineTo(566,336);g.quadraticCurveTo(558,276,496,262);g.closePath();g.fill();corpo();for(const x of[288,366,534,612])pol(g,[[x-11,736],[x+11,736],[x,778]]);g.beginPath();g.moveTo(396,736);g.quadraticCurveTo(404,782,450,790);g.quadraticCurveTo(496,782,504,736);g.closePath();g.fill();pol(g,[[436,786],[464,786],[450,838]]);
  g.globalCompositeOperation='destination-out';pol(g,[[450,278],[456,296],[474,302],[456,308],[450,326],[444,308],[426,302],[444,296]]);
  const jan=(a,b,t,s,c)=>{const m=(a+b)/2;g.beginPath();g.moveTo(a,c);g.lineTo(a,s);g.quadraticCurveTo(a,t+18,m,t);g.quadraticCurveTo(b,t+18,b,s);g.lineTo(b,c);g.lineTo(m+9,c);g.quadraticCurveTo(m+3,c-9,m,c-20);g.quadraticCurveTo(m-3,c-9,m-9,c);g.closePath();g.fill();};jan(388,512,392,462,668);jan(306,354,404,452,666);jan(546,594,404,452,666);}
 if(k===2){g.fillRect(296,384,308,292);}
 g.restore();};
/* heráldica aprovada por Felipe (heraldica-aprovada.jpg): forma e proporção vêm do próprio desenho; aqui só o material muda. EI = palco por pixel, 541 = meio da peça */
const EI=1.175;let HER=null;const silhueta=async()=>{const i=await img('heraldica-aprovada.jpg'),W=i.width,c=new OffscreenCanvas(W,W),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0,W,W);const D=g.getImageData(0,0,W,W),d=D.data,f=new Uint8Array(W*W),lum=k=>Math.max(d[k*4],d[k*4+1],d[k*4+2]),P=[0,W-1,W*W-1,Math.round(W*.234)*W+(W>>1)];
 for(const k of P)f[k]=1;while(P.length){const k=P.pop(),x=k%W;for(const n of[x?k-1:-1,x<W-1?k+1:-1,k-W,k+W])if(n>=0&&n<W*W&&!f[n]&&lum(n)<11){f[n]=1;P.push(n);}}/* fecha as frestas escuras do contorno: engorda 7 e emagrece 7 */let m=f.map(v=>v?0:1);const O=[];for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++)if(x*x+y*y<=52)O.push(y*W+x);const borda=v=>{const o=m.slice();for(let y=8;y<W-8;y++)for(let x=8;x<W-8;x++){const k=y*W+x;if(m[k]===v&&(m[k-1]!==v||m[k+1]!==v||m[k-W]!==v||m[k+W]!==v))for(const q of O)o[k+q]=v;}m=o;};borda(1);borda(0);
 for(let k=0;k<m.length;k++){d[k*4]=d[k*4+1]=d[k*4+2]=255;d[k*4+3]=m[k]?255:0;}g.putImageData(D,0,0);HER={i,c,W};};
const PECAS={
 heraldica:{modo:3,RW:620,RH:940,K:2,n:2,prep:silhueta,desenha:(g,k)=>{const e=EI*1024;if(k===0)g.drawImage(HER.c,-e/2,-541*EI,e,e);else{g.beginPath();g.ellipse(0,50*EI,48*EI,56*EI,0,0,7);g.fill();}}},
 lamparina:{modo:0,RW:900,RH:1000,K:2.2,n:3,desenha:lamp},
 marca:{modo:1,RW:1500,RH:640,K:1.6,n:2,desenha:(g,k)=>{if(k===0){pol(g,[[-655,-196],[-610,-214],[-300,-206],[60,-216],[420,-204],[628,-212],[662,-180],[654,-20],[666,150],[640,206],[300,214],[-40,204],[-420,216],[-640,206],[-668,170],[-656,10]]);}else{escreve(g,'MALORGIO',-128,176,.13);escreve(g,'STUDIO',98,58,.62,.95);}}},
 porta:{modo:2,RW:1640,RH:640,K:1.6,n:3,desenha:(g,k)=>{if(k===0)pol(g,[[-820,-168],[820,-168],[820,168],[-820,168]]);if(k===1){escreve(g,'MALORGIO',-110,150,.17,.92);escreve(g,'STUDIO',78,48,.80,.92);}if(k===2)for(const y of[-138,138])for(let x=-744;x<800;x+=186){g.beginPath();g.arc(x,y,15,0,7);g.fill();}}}};
const VS=`#version 300 es
in vec2 p;out vec2 v;uniform float asp;void main(){v=vec2(p.x*500.*asp,-p.y*500.);gl_Position=vec4(p,0.,1.);}`;
const FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D S,FC,PN,WC,WN,IM;uniform vec3 L;uniform float I,t,B,Q,asp,px,nv;uniform vec2 rec;uniform int modo;
float h1(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 q){return n(q)*.5+n(q*2.03+7.1)*.27+n(q*4.1+3.7)*.15+n(q*8.3+1.3)*.08;}
vec4 sd(vec2 p){return texture(S,p/rec+.5);}
float racha(vec2 p){float a=abs(fb(p*.016+5.)-.5),b=abs(fb(p*.031+15.)-.5);return smoothstep(.011,.002,a)*smoothstep(.50,.60,fb(p*.008+1.7))+.6*smoothstep(.007,.001,b)*smoothstep(.60,.68,fb(p*.011+8.));}
/* metal quente em volta da racha: morre com a distância, sem mancha solta */float quente(vec2 p){float a=abs(fb(p*.016+5.)-.5),b=abs(fb(p*.022+31.)-.5);return exp(-min(a,b)*34.);}
/* fratura reta de ferro fundido: borda de célula, distância em palco */float fenda(vec2 p){p+=(vec2(n(p*.045),n(p*.045+9.))-.5)*7.+(vec2(n(p*.3),n(p*.3+4.))-.5)*2.4;vec2 q=p/92.,i=floor(q),f=q-i,mg,mr;float d=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=vec2(h1(i+g),h1(i+g+31.7)),z=g+o-f;float e=dot(z,z);if(e<d){d=e;mr=z;mg=g;}}d=9.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=mg+vec2(x,y),o=vec2(h1(i+g),h1(i+g+31.7)),z=g+o-f;if(dot(mr-z,mr-z)>1e-4)d=min(d,dot(.5*(mr+z),normalize(z-mr)));}return d*92.;}
float pin(vec2 p){vec3 c=texture(IM,vec2(p.x/1203.2+.5,p.y/1203.2+.52832)).rgb;return dot(c,vec3(.3,.5,.2));}
float pinb(vec2 p,float l){vec3 c=textureLod(IM,vec2(p.x/1203.2+.5,p.y/1203.2+.52832),l).rgb;return dot(c,vec3(.3,.5,.2));}
float alt(vec2 p,bool fino){vec4 s=sd(p);if(modo==3){if(s.r<0.)return -60.;return min(s.r,7.)*1.2+pin(p)*16.+(fino?(fb(p*.085)-.5)*1.6+(n(p*.33)-.5)*.7-3.*smoothstep(2.6,.4,fenda(p))*smoothstep(.10,.2,pin(p)):0.);}float g=fino?(fb(p*.085)-.5)*1.8+(n(p*.33)-.5)*.6:0.;
 if(modo==0){float h=-60.;if(s.b>0.)h=4.;if(s.r+g*.3>0.)h=max(h,min(s.r+g*.3,9.)*1.25);float d=s.g+g*.35;if(d>0.)h=max(h,24.+min(d,9.)*1.5+g-(fino?racha(p)*4.:0.));return h;}
 if(modo==1){float d=s.r+(fb(p*.03)-.5)*9.+g;if(d<0.)return -60.;float h=min(d,16.)*1.1+(fb(p*.011)-.5)*16.+g*1.4;float e=s.g+g*.2;h+=3.5*exp(-abs(e+3.)*.3)*step(e,0.);h-=clamp(e*2.4,0.,20.);return h;}
 float h=-26.+(fino?(texture(WC,p/540.).g-.4)*9.:0.);{float x=mod(p.x+90.,180.)-90.;h-=14.*smoothstep(5.,1.,abs(abs(x)-90.));}float d=s.r+(fb(p*.03)-.5)*5.;if(d>0.)h=min(d,9.)*1.1+(fb(p*.014)-.5)*8.+g*1.3-(fino?racha(p*.8)*2.:0.);if(s.b>0.)h+=sqrt(max(0.,min(s.b,15.)*(30.-min(s.b,15.))))*.95;if(s.g>0.)h=-40.;return h;}
/* marca e heráldica: brasa e ferro com as cores medidas em original-brasa.jpg */
vec3 fogo(float k){k=max(k,0.);if(modo==1||modo==3){vec3 c=mix(vec3(.26,.014,.004),vec3(.95,.105,.018),smoothstep(.05,.60,k));c=mix(c,vec3(1.15,.30,.065),smoothstep(.60,1.15,k));c=mix(c,vec3(1.35,.62,.22),smoothstep(1.15,1.9,k));return c*min(k*1.6,1.35);}vec3 c=mix(vec3(.20,.012,.003),vec3(1.,.20,.025),smoothstep(.05,.55,k));c=mix(c,vec3(1.35,.62,.16),smoothstep(.55,1.05,k));c=mix(c,vec3(1.7,1.25,.70),smoothstep(1.05,1.6,k));return c*min(k*1.7,1.6);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float nevoa(vec2 p,float z){vec2 q=p*.0023*z+vec2(t*.035,t*-.012)*z;vec2 w=vec2(fb(q*1.6+t*.02),fb(q*1.6+vec2(5.2,1.3)-t*.017))-.5;float a=n(q+w*.9)*.55+n(q*2.1+w*1.3+3.)*.28+n(q*4.3+w+8.)*.12+n(q*9.+5.)*.05;return pow(smoothstep(.22,.92,a),1.5);}
void main(){vec2 p=v;vec4 s=sd(p);float e=max(px*.8,.5);float h=alt(p,true);vec3 N=normalize(vec3(-(alt(p+vec2(e,0.),true)-h)/e,-(alt(p+vec2(0.,e),true)-h)/e,1.));
 bool vazio=h<-55.;bool mad=modo==2&&s.r<=0.;bool furo=modo==2&&s.g>0.;vec3 r=vec3(0.);vec2 olho=modo==3?vec2(0.,58.7):vec2(2.,96.);
 vec3 P=vec3(p,h),l=L-P;float D=length(l);l/=D;float q=I*1.35e6/(D*D+3.0e5);
 float so=1.;{float j=h1(gl_FragCoord.xy+.5);vec2 d2=normalize(L.xy-p);float tg=l.z/max(.001,length(l.xy)),mx=min(length(L.xy-p),130.);for(int i=0;i<26;i++){float a=(float(i)+j)/26.;a=a*a*mx+1.5;so=min(so,1.-clamp((alt(p+d2*a,false)-(h+a*tg+1.2))/(2.4+a*.06),0.,1.));}}
 float ao=0.;for(int i=0;i<8;i++){float a=float(i)*2.4+h1(gl_FragCoord.yx)*6.28,R=4.+float(i)*3.2;ao+=clamp((alt(p+vec2(cos(a),sin(a))*R,false)-h)/R,0.,1.2);}ao=exp(-ao*.20);
 float vida=.72+.28*sin(t*1.1+p.x*.011+2.*n(p*.01+t*.13))*1.;
 if(!vazio&&!furo){
  /* ferro do logo: cinza de fundição, quina gasta clara, poro escuro */
  float f=texture(FC,p/300.).r,f2=texture(FC,p.yx/95.+.3).r;vec3 c=mix(vec3(.010,.010,.0105),vec3(.105,.102,.098),pow(f*.55+f2*.45,1.5));c*=.55+.9*smoothstep(.35,.70,fb(p*.020+4.));float rg=mix(.58,.38,f),F0=.17;
  float bd=modo==0?(s.g>0.?s.g:s.r):s.r;c*=1.+1.7*smoothstep(3.4,.6,bd)*smoothstep(.3,.7,fb(p*.05));c*=1.-.75*racha(p);
  if(mad){vec3 w=texture(WC,p/540.).rgb;c=w*w*vec3(.13,.115,.105);rg=.85;F0=.03;vec3 wn=texture(WN,p/540.).xyz*2.-1.;N=normalize(N+vec3(wn.x,-wn.y,0.)*.5);}
  if(modo==0&&s.g<=0.&&s.r<=0.){c=vec3(.012,.010,.009);rg=.35;F0=.05;}
  vec3 V=normalize(vec3(-p*.25,1600.)-P),H=normalize(l+V);float nl=max(dot(N,l),0.),nvv=max(dot(N,V),.05),nh=max(dot(N,H),0.),a2=pow(rg,4.),dn=nh*nh*(a2-1.)+1.,k=rg*rg*.5,sp=a2/(3.1416*dn*dn)/((nl*(1.-k)+k)*(nvv*(1.-k)+k)*4.)*(F0+(1.-F0)*pow(1.-max(dot(H,V),0.),5.));
  vec3 lz=vec3(1.,.93,.86)*q*so*nl*1.5;r=c*lz*1.35+sp*lz;r+=c*vec3(.11,.12,.14)*I*ao*(.55-.45*N.y);
  if(modo==0){/* o fogo de dentro ilumina o vidro, a quina da janela e o aro; a brasa mora nas rachas de baixo, como nas letras */
   vec2 u=p-olho;float R=length(u);vec3 lf=vec3(1.,.27,.05)*B*vida;vec3 dl=normalize(vec3(-u,40.-h));
   r+=c*lf*max(dot(N,dl),0.)*2.0e4/(R*R+5.0e3)*2.4;
   float hot=smoothstep(250.,60.,R)*.35+smoothstep(90.,330.,p.y)*1.15;hot*=.35+.9*smoothstep(.34,.58,fb(p*.013+vec2(0.,-t*.03)));
   if(s.g>0.){r+=fogo(racha(p)*hot*1.5*vida)*B;r+=fogo(quente(p)*hot*(.62+.45*smoothstep(12.,2.,s.g))*vida)*B*.9;}
   else if(s.r>0.){float hb=smoothstep(20.,340.,p.y)*(.35+.8*smoothstep(.36,.60,fb(p*.012+3.)));r+=fogo((racha(p)*1.3+1.0*quente(p))*hb*vida)*B;}
   if(s.g<=0.&&s.b>0.&&s.r<=0.){/* vidro e o olho: labareda que gira em volta da pupila rasgada */
    float an=atan(u.y,u.x),el=length(u*vec2(1.,.84));vec2 fl=vec2(an*1.6+el*.012,el*.030-t*.30);float lab=fb(fl*2.2+vec2(fb(p*.02+t*.2)*1.6,0.))*.7+.45*fb(vec2(an*5.,el*.05-t*.55));
    float corpo=smoothstep(112.,20.,el+40.*(lab-.55));float py=u.y/80.,lg=(15.*sqrt(max(0.,1.-py*py))*(.72+.55*n(vec2(u.y*.055,3.))))-abs(u.x+5.*(n(vec2(u.y*.045,9.+t*.05))-.5)*2.);float pup=smoothstep(-1.5,2.5,lg)*step(abs(py),1.);
    vec3 fo=fogo(corpo*(.35+1.35*lab)*vida*.98);fo=mix(fo,vec3(.020,.0008,.0010),pup);fo+=vec3(.75,.012,.012)*exp(-abs(lg+1.5)*.42)*smoothstep(1.15,.7,abs(py))*.9;
    float vd=fb(p*vec2(.02,.03)+9.);r+=fo*B;r+=vec3(1.,.24,.04)*B*vida*(.020+.13*vd*vd)*exp(-R*.0075);r+=vec3(.5,.45,.38)*I*.02*smoothstep(.012,.0,abs(fb(p*.014+21.)-.5));}
  }
  if(modo==3){/* regras lidas em original-brasa.jpg: ferro cinza de grão miúdo, quina fina clara, face de sombra cinza-escura, vão preto; brasa só em poucas rachas retas, onde elas chegam à borda, e um fio vermelho na borda de baixo e da direita */
   vec2 u=p-olho;float R=length(u),m0=pin(p),mb=pinb(p,2.2),m=mix(mb,m0,.45),met=smoothstep(.10,.20,m0*.6+mb*.4);float dl=clamp(1.18-length(p-L.xy*vec2(.45,.55))/1250.,.45,1.1);
   float y=smoothstep(-60.,390.,p.y);
   float d=mix(.045,.23,smoothstep(.10,.25,m));d=mix(d,.47,smoothstep(.24,.48,m));d=mix(d,.55,smoothstep(.50,.80,m));d+=.40*smoothstep(.05,.22,m0-mb);
   float gr=(n(p*.62)-.5)*.42+(n(p*1.15+7.)-.5)*.40+(fb(p*.055)-.47)*.95+(f2-.45)*.40;d*=max(1.+gr,.25);d*=dl;
   float fd=fenda(p),zona=smoothstep(.47,.55,fb(p*.0085+vec2(2.3,6.1))),rc=smoothstep(2.1,.7,fd)*zona*met;d*=1.-.88*rc;
   r=vec3(1.,.935,.885)*pow(max(d,0.),2.2)*1.05*I;
   float bo=met*(1.-smoothstep(.09,.20,pinb(p+vec2(6.,4.),1.)*step(0.,sd(p+vec2(6.,4.)).r))),mancha=smoothstep(.40,.60,fb(p*.014+vec2(3.,-t*.02)));
   float br=smoothstep(.50,.64,fb(p*.011+vec2(8.,1.-t*.015)));
   r+=vec3(1.,.13,.022)*B*vida*pow(max(d,.12),1.4)*(y*y*(.25+1.1*mancha)+.9*exp(-R*.017));
   r+=fogo(bo*(.14+.72*br*y)*smoothstep(.12,.7,y)*vida)*B*.95;
   r+=fogo((rc*1.75+exp(-fd*.16)*zona*met*.85*(.4+br))*smoothstep(.22,.75,y)*vida)*B;
   r+=vec3(1.,.13,.02)*(1.-met)*B*vida*(.030*exp(-R*.011)+.035*y*y*mancha)*step(4.,s.r);
   float dentro=smoothstep(-1.5,1.5,s.g);if(dentro>0.){float an=atan(u.y,u.x),lab=fb(vec2(an*2.2,length(u)*.05-t*.35));vec3 fo=fogo(smoothstep(.12,1.0,m0)*(.42+1.05*lab)*vida*1.1);r=mix(r,fo*B+vec3(pow(m0,2.2))*.10*I*(1.-min(B,1.)),dentro);}
  }
  if(modo==1){/* o ferro aprovado na heráldica: cinza, grão miúdo, rachas retas */
   float g=s.g+(n(p*.3)-.5)*1.2,lu=dot(r,vec3(.3,.5,.2)),d=pow(max(lu,0.),.4545);
   float gr=(n(p*.62)-.5)*.42+(n(p*1.15+7.)-.5)*.40+(fb(p*.055)-.47)*.80;d=mix(d,smoothstep(.0,.62,d)*.60,.6)*max(1.+gr,.25);d+=.22*I*smoothstep(4.5,1.,s.r)+.20*I*exp(-abs(g+1.6)*.9)*smoothstep(-.2,.5,-N.y-N.x*.4);
   float fd=fenda(p),zona=smoothstep(.49,.57,fb(p*.0085+vec2(5.3,1.1)))*smoothstep(0.,40.,max(abs(p.x)-250.,abs(p.y-127.)-62.))*smoothstep(-122.,-92.,p.y)*(1.-smoothstep(34.,52.,p.y)*step(-420.,p.x)),rc=smoothstep(2.1,.7,fd)*zona*step(g,0.);d*=1.-.88*rc;
   r=vec3(1.,.935,.885)*pow(max(d,0.),2.2);
   float fundo=smoothstep(0.,7.,g),frio=fb(p*.018)*.5+fb(p*.05)*.5;float cal=fundo*(Q*1.5+B*.62*smoothstep(.40,.62,frio+.04*sin(t*.8)))*(.65+.6*smoothstep(1.,11.,g))*(p.y>70.?1.9:1.)*vida;r=mix(r,r*.30,fundo*.85)+fogo(cal);
   r+=vec3(1.,.15,.025)*pow(max(d,.10),1.5)*exp(min(g,0.)*.06)*step(g,0.)*(Q*1.6+B*.55)*vida;
   r+=fogo((rc*1.5+exp(-fd*.16)*zona*step(g,0.)*.6)*smoothstep(-46.,-4.,g)*vida)*B*.9;}
  if(modo==2){float g=s.g;/* luz do fogo de dentro da fortaleza, que vaza pelo vão das letras */r+=vec3(1.,.27,.05)*c*exp(min(g,0.)*.045)*(mad?0.:1.)*B*2.6*vida;}
 }
 if(furo){float g=s.g;float lb=fb(vec2(p.x*.010,p.y*.012+t*.35)+fb(p*.012-t*.1));r=fogo((.22+.85*lb)*smoothstep(-.5,8.,g)*vida)*B;r*=mix(.35,1.,smoothstep(0.,7.,g));}
 /* névoa: fria, lenta, atrás e na frente da peça; perto do fogo pega cor */
 float m1=nevoa(p,1.),m2=nevoa(p*vec2(.8,1.1)+400.,1.9);vec2 u=p-olho;float R=length(u);vec3 cor=vec3(.050,.054,.060);vec3 q1=cor*m1*(.55+.45*smoothstep(-500.,400.,p.y));
 vec3 calor=vec3(1.,.24,.05)*B*vida*(modo==0||modo==3?exp(-R*.0058)*.13:modo==1?exp(-length(p*vec2(.42,1.))*.010)*(.05+.16*Q):0.);
 float fora=modo==2?.25:1.;if((modo==0||modo==3)&&vazio){float b=modo==3?s.r:max(s.r,s.g);calor+=vec3(1.,.17,.02)*B*vida*exp(b*.085)*smoothstep(40.,330.,p.y)*.30*smoothstep(.30,.60,fb(p*.012+3.));}if(vazio)r=(q1*1.25+calor*(.35+.9*m1))*nv*fora;else{float vi=modo==0&&s.g<=0.&&s.r<=0.?.18:modo==3?.35:1.;vec3 mt=(q1*1.25+calor*(.35+.9*m1))*nv;r=r*(1.-.30*m2*nv*fora*vi)+(q1*.30+cor*m2*.50+calor*m2*.6)*nv*fora*vi;if(modo==3)r=mix(mt+vec3(1.,.17,.02)*B*vida*smoothstep(40.,330.,p.y)*.10,r,smoothstep(.0,1.3,s.r));}
 /* fagulhas soltas */for(int c_=0;c_<3;c_++){float z=.8+float(c_)*.5;vec2 g2=p/z+vec2(sin(t*.7+z*3.)*16.+t*9.,t*(46.+20.*z));vec2 id=floor(g2/150.),f=fract(g2/150.)-.5;float r1=h1(id+z*17.);if(r1>.80){vec2 of=(vec2(h1(id+3.),h1(id+8.))-.5)*.7;vec2 dd=(f-of)*150.;float a=h1(id+2.)*1.2-.6;dd=mat2(cos(a),-sin(a),sin(a),cos(a))*dd;float tm=1.0+1.5*h1(id+5.);float m=smoothstep(tm,tm*.2,length(dd*vec2(1.,.42)));float pt=modo==0||modo==3?smoothstep(520.,120.,length(p-olho)):modo==1?smoothstep(330.,80.,abs(p.y)):0.;r+=fogo(1.25*m)*m*B*pt*(.5+.5*sin(t*7.+r1*90.))*1.4;}}
 r*=1.-.35*smoothstep(.55,1.15,length(p/vec2(500.*asp,500.)));r=aces(r*1.15);r=pow(r,vec3(1./2.2));r+=(h1(gl_FragCoord.xy+fract(t)*91.)-.5)*.010*min(1.,(I+B+nv)*2.);o=vec4(max(r,0.)*step(.0001,I+B+nv),1.);}`;
export async function ferro(cv,nome){const F=PECAS[nome];if(F.prep)await F.prep();const gl=cv.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});gl.getExtension('OES_texture_float_linear');
 const pr=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));gl.attachShader(pr,o);}gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 const{RW,RH,K}=F,W=RW*K|0,H=RH*K|0,D=new Float32Array(W*H*4).fill(-999);for(let k=0;k<F.n;k++){const c=new OffscreenCanvas(W,H),g=c.getContext('2d',{willReadFrequently:true});g.fillStyle=g.strokeStyle='#fff';g.setTransform(K,0,0,K,W/2,H/2);F.desenha(g,k);const d=g.getImageData(0,0,W,H).data,a=new Uint8Array(W*H);for(let i=0;i<a.length;i++)a[i]=d[i*4+3];let s=dist(a,W,H);for(let v=0;v<3;v++){const m=new Float32Array(s);for(let y=1;y<H-1;y++)for(let x=1,i=y*W+1;x<W-1;x++,i++)m[i]=(s[i]*4+(s[i-1]+s[i+1]+s[i-W]+s[i+W])*2+s[i-W-1]+s[i-W+1]+s[i+W-1]+s[i+W+1])/16;s=m;}for(let i=0;i<s.length;i++)D[i*4+k]=s[i]/K;}
 let u=0;const X=(n,f)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());f();gl.uniform1i(gl.getUniformLocation(pr,n),u++);};
 X('S',()=>{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,W,H,0,gl.RGBA,gl.FLOAT,D);for(const q of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,q,gl.LINEAR);for(const q of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);});
 for(const[n,s]of[['FC','textures/item_ferro.jpg'],['PN','ferrugal-nova/pedra-n.jpg'],['WC','ferrugal-nova/viga-c.jpg'],['WN','ferrugal-nova/viga-n.jpg']]){const i=await img('../../assets/'+s);X(n,()=>{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);});}
 if(HER)X('IM',()=>{const c=new OffscreenCanvas(2048,2048),g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(HER.i,0,0,2048,2048);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);});
 const U=n=>gl.getUniformLocation(pr,n);return{gl,desenha({L=[-420,-620,420],I=1,t=0,B=1,Q=0,nv=1}){gl.viewport(0,0,cv.width,cv.height);gl.uniform1f(U('asp'),cv.width/cv.height);gl.uniform1f(U('px'),1000/cv.height);gl.uniform2f(U('rec'),RW,RH);gl.uniform1i(U('modo'),F.modo);gl.uniform3f(U('L'),...L);for(const[k,x]of Object.entries({I,t,B,Q,nv}))gl.uniform1f(U(k),x);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}};}
