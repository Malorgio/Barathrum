/* ---------- V8.40a — UKHUMAR, A DO ZIGURATE: A PLANTA ----------
   Via rebaixada com canal, mercado, escribas, oferendas, portão e zigurate, no terreno da ilha.
   x segue a estrada (de quem chega para dentro), z vai para o lado; 1 unidade = 1 m. A obra está em 88p. */
{
  const {ss,mix}=V8,U_=V8.sudeste,hyp=Math.hypot,F=U_.F,UX=U_.UX,UZ=U_.UZ,DX=28,RM=112;
  const mundo=(x,z)=>[F.x+UX*(x-DX)-UZ*z,F.z+UZ*(x-DX)+UX*z],local=(X,Z)=>{const a=X-F.x,b=Z-F.z;return[a*UX+b*UZ+DX,-a*UZ+b*UX];};
  const ang=(du,dv)=>Math.atan2(UX*du-UZ*dv,UZ*du+UX*dv),H0=Math.round(U_.PH[U_.N]*10)/10;
  const NP=15,XB=30,XA=-26,Y0=-3,PONTES=[-14,4,20];
  /* medidas tiradas da obra pronta (K.dados) */
  const {DEGR,CAIXAS,LANCES,PATAMAR,PE}=/*DADOS*/{"DEGR":[{"e":-22,"s":-1,"h":0.9,"n":6,"pi":0.36},{"e":2,"s":-1,"h":0.9,"n":6,"pi":0.36},{"e":24,"s":-1,"h":0.9,"n":6,"pi":0.36},{"e":-18,"s":1,"h":1.5,"n":8,"pi":0.28},{"e":17,"s":1,"h":2.4,"n":12,"pi":0.28}],"CAIXAS":[[-33.784,-28.884,-17.15,-14.25],[-33.537,-32.93,-17.954,-17.346],[-31.839,-31.228,-17.955,-17.345],[-30.118,-29.549,-17.934,-17.366],[-28.884,-28.284,-16.6,-16],[-17.397,-13.897,-16.6,-15.6],[-17.459,-17.035,-14.65,-14.226],[-16.411,-15.984,-14.525,-14.098],[-15.396,-14.898,-14.564,-14.066],[-14.377,-13.818,-14.407,-13.849],[-10.594,-6.394,-16.7,-14.5],[-6.094,-5.494,-15.1,-14.5],[-6.264,-5.724,-15.77,-15.23],[-5.644,-0.744,-17.35,-14.45],[-5.352,-4.836,-18.108,-17.592],[-3.719,-3.069,-18.175,-17.525],[-1.968,-1.42,-18.124,-17.576],[-0.744,-0.144,-16.8,-16.2],[6.984,11.784,-14.5,-13.9],[7.084,9.684,-16.55,-15.05],[10.634,11.734,-16.6,-14.8],[13.335,17.535,-17,-14.8],[17.835,18.435,-15.4,-14.8],[17.665,18.205,-16.07,-15.53],[27.293,30.793,-16.7,-15.7],[27.171,27.715,-14.479,-13.934],[28.231,28.755,-14.851,-14.327],[29.286,29.8,-14.697,-14.183],[30.334,30.852,-14.65,-14.133],[-31.865,-27.265,-23.9,-20.5],[-31.883,-31.247,-19.11,-18.474],[-30.492,-29.938,-19.445,-18.891],[-29.109,-28.621,-19.117,-18.629],[-27.828,-27.202,-19.238,-18.612],[-23.354,-18.554,-23.2,-22.6],[-23.254,-20.654,-22.05,-20.55],[-19.704,-18.604,-22.3,-20.5],[-14.878,-7.678,-24.3,-23.3],[-14.778,-7.778,-23.8,-21.2],[-14.978,-13.378,-23.8,-19.4],[-9.178,-7.578,-23.8,-19.4],[-14.648,-14.108,-23.47,-22.93],[-8.448,-7.908,-23.47,-22.93],[-4.693,-1.193,-21.7,-20.7],[-4.798,-4.287,-22.974,-22.463],[-3.737,-3.249,-23.122,-22.634],[-2.722,-2.163,-23.29,-22.731],[-1.609,-1.176,-23.251,-22.818],[3.876,8.476,-23.7,-20.3],[3.863,4.49,-19.115,-18.488],[5.242,5.81,-18.944,-18.376],[6.679,7.073,-18.823,-18.429],[7.9,8.553,-19.017,-18.365],[11.504,16.404,-23.55,-20.65],[11.773,12.335,-20.431,-19.869],[13.502,14.006,-20.402,-19.898],[15.125,15.783,-20.479,-19.821],[16.404,17.004,-21.8,-21.2],[19.925,27.125,-24.2,-23.2],[20.025,27.025,-23.7,-21.1],[19.825,21.425,-23.7,-19.3],[25.625,27.225,-23.7,-19.3],[20.155,20.695,-23.37,-22.83],[26.355,26.895,-23.37,-22.83],[29.509,33.709,-23,-20.8],[34.009,34.609,-23,-22.4],[33.839,34.379,-22.27,-21.73],[-27.925,-27.675,-21.025,-20.775],[-27.925,-27.675,-16.425,-16.175],[-23.525,-23.275,-21.025,-20.775],[-23.525,-23.275,-16.425,-16.175],[-8.825,-8.575,-21.025,-20.775],[-8.825,-8.575,-16.425,-16.175],[-3.825,-3.575,-21.025,-20.775],[-3.825,-3.575,-16.425,-16.175],[9.075,9.325,-21.025,-20.775],[9.075,9.325,-16.425,-16.175],[13.475,13.725,-21.025,-20.775],[13.475,13.725,-16.425,-16.175],[24.975,25.225,-21.025,-20.775],[24.975,25.225,-16.425,-16.175],[29.575,29.825,-21.025,-20.775],[29.575,29.825,-16.425,-16.175],[-31.4,-30.6,14,14.8],[-31.4,-30.6,18.4,19.2],[-29,-26.4,16.25,17.35],[-29.3,-26.1,21.05,21.75],[-30.3,-29.7,20.3,20.9],[-24.8,-24,14,14.8],[-24.8,-24,18.4,19.2],[-22.4,-19.8,16.25,17.35],[-22.7,-19.5,21.05,21.75],[-23.747,-23.253,20.152,20.647],[-18.2,-17.4,14,14.8],[-18.2,-17.4,18.4,19.2],[-15.8,-13.2,16.25,17.35],[-16.1,-12.9,21.05,21.75],[-17.1,-16.5,20.3,20.9],[-11.6,-10.8,14,14.8],[-11.6,-10.8,18.4,19.2],[-9.2,-6.6,16.25,17.35],[-9.5,-6.3,21.05,21.75],[-10.548,-10.053,20.152,20.647],[-5.0,-4.2,14,14.8],[-5.0,-4.2,18.4,19.2],[13.55,20.45,14.95,19.85],[10.95,12.05,15.05,16.15],[21.95,23.05,15.05,16.15],[12.65,14.15,13.65,15.15],[12.65,14.15,19.85,21.35],[19.85,21.35,13.65,15.15],[19.85,21.35,19.85,21.35],[26.5,31.1,19.7,23.1],[26.529,27.071,17.668,18.211],[27.855,28.445,18.056,18.645],[29.305,29.695,17.945,18.335],[30.522,31.178,17.938,18.593],[5.45,8.95,19.1,20.1],[5.382,5.818,21.295,21.731],[6.402,6.898,20.935,21.432],[7.466,7.934,21.015,21.482],[8.502,8.998,21.311,21.807],[25.75,30.65,13.45,16.35],[26.02,26.58,12.67,13.23],[27.742,28.258,12.692,13.208],[29.413,29.987,12.663,13.237],[30.65,31.25,14,14.6]],"LANCES":[{"x0":55.595,"n":33,"p":0.355,"e":0.345,"w":5.8,"y":0},{"x0":68.936,"n":26,"p":0.315,"e":0.328,"w":4.8,"y":11.4},{"x0":78.476,"n":20,"p":0.3,"e":0.35,"w":3.9,"y":19.9}],"PATAMAR":[{"x0":67.17,"x1":107.63,"z":22.23,"y":11.45},{"x0":76.895,"x1":104.705,"z":15.405,"y":19.95},{"x0":84.49,"x1":101.51,"z":9.51,"y":26.95}],"PE":[[-88,-46.5,15],[-47.5,49,28],[36,50.4,38.5],[-47.5,-37.5,39],[49,56,38.5],[54,110,25]]}/*FIM*/;
  const perto=(x,z,a,b,q)=>Math.hypot(x-a,z-b)<q;
const subida=(x,a)=>{for(const l of LANCES){const f=l.x0+l.n*l.p;if(x>=l.x0&&x<f&&a<l.w/2+1.15)return a<l.w/2-.25?PATAMAR[LANCES.indexOf(l)].x0-.25<x?PATAMAR[LANCES.indexOf(l)].y:l.y+Math.ceil((x-l.x0)/l.p)*l.e:null;}
  for(let i=2;i>=0;i--){const t=PATAMAR[i],b=PATAMAR[i+1];if(x>t.x0+(a<3.2?-.3:.1)&&x<t.x1-.7&&a<t.z-.7){if(x<t.x0+.7&&a>3.2)return null;if(b&&x>b.x0-1.4&&x<b.x1+1.4&&a<b.z+1.4)return null;if(i===2&&x>88.6&&x<100&&a<5.3)return null;if(i<2&&(perto(x,a,t.x0+2.2,t.z-2.6,.6)||perto(x,a,LANCES[i+1].x0-.4,LANCES[i+1].w/2+3.6,.75)))return null;return t.y;}}
  return x<LANCES[0].x0+.05&&a<2.2?0:null;};
const chao0=(x,z)=>{const a=Math.abs(z),s=z<0?-1:1;if(x<-45.6||x>102)return null;if(x>55.55)return subida(x,a);for(const c of CAIXAS)if(x>c[0]-.25&&x<c[1]+.25&&z>c[2]-.25&&z<c[3]+.25)return null;
  if(x>55.7&&a<4.4&&a>3.0||x>56.9&&a<3.3)return null;if(x>50.2&&x<52.6&&a>1.45)return null;if(x>49.1)return x<55.6?(a<(x>52.4&&x<53.6?1.5:2.2)?.02:null):(a<12?0:null);
  if(x>42.7&&a>6.1&&a<11.9)return null;
  if(x>37.4&&a>11.6)return a<30.8&&x<48.9&&(x>38.3||a<23.4)?0:null;
  if(x>=41)return a<11.7&&!perto(x,a,44,5.3,.8)?0:null;
  if(x<-36.9){return a<11.7&&!perto(x,a,-37,6.95,1.05)?0:null;}
  /* plataformas e suas escadas */
  if(a>11.55){if(x<-34.7||x>35.7||(s>0&&x>.3&&x<1.7))return null;const h=s<0?.9:x<1?1.5:2.4;for(const q of DEGR)if(q.s===s){const d=Math.abs(x-q.e),p=q.n*q.pi,a0=12.2-p;if(d<2.7&&a<12.2&&a>a0){if(d>1.9)return null;return h*Math.ceil((a-a0)/q.pi)/q.n;}}return a<12.2?null:a<24?h:null;}
  for(const q of DEGR)if(q.s===s){const d=Math.abs(x-q.e),p=q.n*q.pi,a0=12.2-p;if(d<2.75&&a>a0-.4){if(d>1.9)return null;if(a>a0-.02)return q.h*Math.ceil((a-a0)/q.pi)/q.n;}}
  if(a>7.75)return 0;if(a>5.8)return null;for(const p of PONTES)if(Math.abs(Math.abs(x-p)-1.42)<.35&&a>2.4&&a<3.1)return null;
  for(const[X,d]of[[XA,-1],[XB,1]]){const e=(x-X)*d;if(e>-.5){if(a<2.95&&e<1.5)return null;if(e<0)break;return e<4.2?Y0+Math.ceil(e/.42)*.15:e<6.8?-1.5:Math.min(0,-1.5+Math.ceil((e-6.8)/.42)*.15);}}
  if(a<2.75){const p=PONTES.find(q=>Math.abs(x-q)<1.15);if(p!==undefined)return Y0+.34*(1-(z/2.55)**2>0?1-(z/2.55)**2:0)+.05;return a>2.35&&!PONTES.some(q=>Math.abs(x-q)<1.8)?Y0:null;}return Y0;};
  const curva=x=>1.8*Math.sin((x+44)*.075);
  const chao=(x,z)=>x<=-45.4&&x>-88.5?(Math.abs(z-curva(x))<2.15?0:x>-46.6&&Math.abs(z)<2.4?0:null):chao0(x,z);
  /* a pegada da cidade: fora dela é areia livre */
  const pe=(x,z,f=0)=>{const a=Math.abs(z);for(const q of PE)if(x>q[0]+f&&x<q[1]-f&&a<q[2]-f)return true;return false;};
  {let fim=U_.N;for(let i=U_.N;i>0;i--){const[x,z]=local(U_.PX[i],U_.PZ[i]);if(hyp(x-DX,z)>RM+2){fim=i;break;}}U_.fim=fim+1;}
  for(let i=0;i<=U_.N;i++){const[x,z]=local(U_.PX[i],U_.PZ[i]),e=hyp(x-DX,z)-RM;if(e<60)U_.PH[i]=mix(H0,U_.PH[i],ss(0,60,e));}
  const r2=(x,z)=>{const a=x-F.x,b=z-F.z;return a*a+b*b;};
  /* o chão da ilha desce sob a cidade, que traz o seu */
  V8.ukhumarVis=(X,Z)=>{if(r2(X,Z)>130*130)return 0;const[x,z]=local(X,Z);return pe(x,z,2.6)?-7:pe(x,z,-1)?-.12:0;};
  V8.emUkhumar=(x,z)=>r2(x,z)<150*150;V8.ukhumarLivre=(x,z)=>r2(x,z)>124*124;V8.ukhumarPlano=(x,z)=>r2(x,z)<128*128;
  {const _nl=V8.nevoaLonge;V8.nevoaLonge=(x,z)=>(_nl?_nl(x,z):1)*(1-.88*ss(560,260,hyp(x-F.x,z-F.z)));}/* o ar seco: o zigurate se vê de longe */
  const DUNA=(x,z)=>{const a=x*.021+Math.sin(z*.013)*2.2,b=z*.017+Math.sin(x*.011+1.3)*1.6,c=(x+z)*.009,cr=q=>{const f=q-Math.floor(q);return f<.72?f/.72:(1-f)/.28;};
    return 4.8*cr(a*.55+Math.sin(b)*.6)*(.6+.4*Math.sin(c))+2.1*cr(b*.9+Math.sin(a*.7))*(.5+.5*Math.cos(c*1.7))+.35*Math.sin(x*.11+z*.07);};
  V8.cidadeU=(X,Z,h)=>{if(r2(X,Z)>(RM+175)**2)return h;const[x,z]=local(X,Z),e=hyp(x-DX,z)-RM;if(e<=0||pe(x,z)){const c=pe(x,z)?chao(x,z):0;return H0+(c||0);}return mix(H0,h,ss(0,60,e))+DUNA(X,Z)*ss(4,26,e)*ss(170,120,e);};
  /* ---- o que segura o passo: campo de distância até a parede ou o degrau alto, em malha de 25 cm ---- */
  const QU=/*QU*/[]/*FQ*/,CL=.25,X0=-94,Z0=-86,NX=836,NZ=688;let SD=null;
  const campo=()=>{const n=NX*NZ,H=new Float32Array(n),B=new Uint8Array(n);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=X0+i*CL,z=Z0+j*CL,h=pe(x,z)?chao(x,z):0,k=j*NX+i;H[k]=h===null?NaN:h;B[k]=h===null?1:0;}
    for(const[a,b,w,d]of QU)for(let j=Math.ceil((b-d/2-Z0)/CL);j<=(b+d/2-Z0)/CL;j++)for(let i=Math.ceil((a-w/2-X0)/CL);i<=(a+w/2-X0)/CL;i++)B[j*NX+i]=1;
    for(let j=1;j<NZ-1;j++)for(let i=1;i<NX-1;i++){const k=j*NX+i;if(B[k])continue;for(const d of[1,NX])if(!B[k+d]&&Math.abs(H[k]-H[k+d])>.62)B[k]=B[k+d]=1;}
    const edt=v=>{const D=new Float32Array(n);for(let k=0;k<n;k++)D[k]=B[k]===v?0:1e6;const a=1,b=1.4142;
      for(let j=1;j<NZ;j++)for(let i=1;i<NX-1;i++){const k=j*NX+i;D[k]=Math.min(D[k],D[k-1]+a,D[k-NX]+a,D[k-NX-1]+b,D[k-NX+1]+b);}
      for(let j=NZ-2;j>=0;j--)for(let i=NX-2;i>0;i--){const k=j*NX+i;D[k]=Math.min(D[k],D[k+1]+a,D[k+NX]+a,D[k+NX+1]+b,D[k+NX-1]+b);}return D;};
    const f=edt(1),d=edt(0);SD=new Float32Array(n);for(let k=0;k<n;k++)SD[k]=(B[k]?.5-d[k]:f[k]-.5)*CL;};
  const sd=(x,z)=>{if(!SD)campo();const a=(x-X0)/CL,b=(z-Z0)/CL,i=a|0,j=b|0;if(a<1||b<1||i>=NX-2||j>=NZ-2)return 9;const u=a-i,v=b-j,k=j*NX+i;return(SD[k]*(1-u)+SD[k+1]*u)*(1-v)+(SD[k+NX]*(1-u)+SD[k+NX+1]*u)*v;};
  V8.ukhumarBate=(pos,r)=>{if(r2(pos.x,pos.z)>130*130)return;let[x,z]=local(pos.x,pos.z),m=0;const q=Math.min(r,.42);
    for(let k=0;k<4;k++){const d=sd(x,z);if(d>=q)break;const e=.2,gx=sd(x+e,z)-sd(x-e,z),gz=sd(x,z+e)-sd(x,z-e),l=hyp(gx,gz);if(l<1e-4)break;x+=gx/l*(q-d);z+=gz/l*(q-d);m=1;}
    if(m){const w=mundo(x,z);pos.x=w[0];pos.z=w[1];}};
  /* ponto livre mais perto: ninguém nasce dentro de parede */
  const solta=(x,z,q=.6)=>{if(sd(x,z)>=q)return[x,z];for(let r=.25;r<9;r+=.25)for(let a=0;a<6.28;a+=.4){const p=x+Math.cos(a)*r,s=z+Math.sin(a)*r;if(chao(p,s)!==null&&sd(p,s)>=q)return[p,s];}return[x,z];};
  const _cb=V8.casasBatem;V8.casasBatem=(X,Y,Z)=>{if(r2(X,Z)<130*130){const[x,z]=local(X,Z);if(Y<H0+5.5&&(x<-46||Math.abs(z)>24.6)&&sd(x,z)<-.05&&pe(x,z))return true;}return!!(_cb&&_cb(X,Y,Z));};
  /* lugares de gente e de missão */
  const LUG={presentes:[-8,-20],oficina:[-28,18],agua:[9,2.6],sala:[30,22.6],portao:[41,0],oferenda:[17,16],praca:[-41,2]};
  const RUA=[-52,-57,-62,-67,-72,-77].map((x,i)=>[x,curva(x)+(i%2?1.2:-1.2)]);
  {const p=(x,z,dy,h,l,a)=>{const w=mundo(x,z);V8.fogosLonge.push([w[0],H0+dy,w[1],h,l,a]);};p(44,-5.3,1.7,.4,15,13);p(44,5.3,1.7,.4,15,13);p(94.4,0,34,2.6,40,30);}
  V8.ukhumar={F,H0,UX,UZ,mundo,local,ang,RM,CASAS:[],chao,pe,sd,solta,LUG,RUA,curva};
}
