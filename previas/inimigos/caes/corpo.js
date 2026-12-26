/* Cães corrompidos. Escultura do projeto, por campo de distância, sobre anatomia de cão grande: escápula, cotovelo atrás, jarrete alto, peito fundo e ventre recolhido.
   Três corpos no mesmo esqueleto: Pestilenta (costela por fora do couro), Desafinada (a que conduz; garganta aberta) e Boca de fogo (a garganta inteira é mandíbula).
   Metros, 0,85 m na cernelha; a escala de cada um está em TIPOS.es. Olha para +z; a esquerda dele é +x. */
import {THREE,V,Corpo,cone,ovo,doisOssos,eul,vn,ss,mix,clamp} from '../../chefes/corpo.js';import {ESC} from '../../ferrugal/trecho/kit.js';
Object.assign(ESC,{couro:1,dente:1,garra:1,olho:1,tufo:1});
const PI=Math.PI,G=PI/180,H=Math.hypot,{abs,max,min,sin,cos}=Math;
/* gr = tronco, os = perna, pe = pescoço, cs = comprimento da cara, cw = largura da cara, es = escala no mundo */
export const TIPOS={pestilenta:{n:'Pestilenta',gr:.90,os:.92,pe:.86,cs:.90,cw:1.06,es:1},rouca:{n:'Desafinada',gr:.93,os:.98,pe:.92,cs:.94,cw:1.12,es:1.07},fogo:{n:'Boca de fogo',gr:1.20,os:1.30,pe:1.34,cs:.86,cw:1.32,es:1.12}};
export const PATAS=['FE','FD','TE','TD'];
export const OSSOS=(()=>{const o={bacia:[null,[0,.74,-.32]],lomba:['bacia',[0,.76,-.10]],torax:['lomba',[0,.76,.10]],n1:['torax',[0,.77,.32]],n2:['n1',[0,.87,.44]],cabeca:['n2',[0,.955,.545]],goela:['n1',[0,.645,.40]],queixo:['goela',[0,.905,.585]],orE:['cabeca',[.040,1.010,.565]],orD:['cabeca',[-.040,1.010,.565]],rabo0:['bacia',[0,.765,-.44]],rabo1:['rabo0',[0,.68,-.55]],rabo2:['rabo1',[0,.56,-.62]]};
  for(const[s,n]of[[1,'E'],[-1,'D']]){const f=(k,p,x,y,z)=>o[k]=[p,[s*x,y,z]];f('esc'+n,'torax',.060,.80,.21);f('braco'+n,'esc'+n,.092,.60,.375);f('ante'+n,'braco'+n,.100,.455,.225);f('canF'+n,'ante'+n,.092,.180,.262);f('casF'+n,'canF'+n,.092,.046,.292);
    f('coxa'+n,'bacia',.078,.705,-.335);f('perna'+n,'coxa'+n,.105,.475,-.225);f('canT'+n,'perna'+n,.092,.225,-.470);f('casT'+n,'canT'+n,.092,.046,-.425);}return o;})();
/* cara: w = lado, s = da nuca ao focinho, n = para fora da testa */
const hd=T=>(w,s,n)=>[w*T.cw,.985-.26*s*T.cs+.966*n*T.cw,.53+.966*s*T.cs+.26*n*T.cw];
/* tronco: [z, meio, meia largura, sobe, desce] */
const AN=[[-.47,.735,.030,.035,.040],[-.42,.735,.070,.075,.080],[-.32,.725,.092,.108,.105],[-.20,.722,.080,.100,.082],[-.08,.712,.088,.105,.098],[.05,.690,.108,.130,.140],[.17,.672,.117,.155,.172],[.28,.668,.108,.160,.172],[.37,.675,.082,.130,.135],[.45,.690,.040,.070,.070]];
const anel=(z,c)=>{let i=0;while(i<AN.length-2&&z>AN[i+1][0])i++;const A=AN[max(0,i-1)],B=AN[i],C=AN[i+1],D=AN[min(AN.length-1,i+2)],t=clamp((z-B[0])/(C[0]-B[0]),0,1),a=A[c],b=B[c],e=C[c],d=D[c];return .5*(2*b+(e-a)*t+(2*a-5*b+4*e-d)*t*t+(3*b-a-3*e+d)*t*t*t);};
const tronco=(a,b,g)=>(x,y,z)=>{const u=clamp(z,a,b),dz=z-u,dy=y-anel(u,1),rx=anel(u,2)*g,cima=dy>0,ry=cima?anel(u,3):anel(u,4)*mix(1,g,.35),e=cima?1.75:2.1,f=Math.pow(Math.pow(abs(x)/rx,e)+Math.pow(abs(dy)/ry,e),1/e),l=H(x,dy),d=f<1e-3?-min(rx,ry):l*(1-1/f);return dz===0?d:H(max(d,0),dz);};
const smin=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25;};
const exato=L=>{const P=L.filter(p=>!p.menos),N=L.filter(p=>p.menos);return(x,y,z)=>{let d=9;for(const p of P)d=d>8?p.f(x,y,z):smin(d,p.f(x,y,z),p.k||.1);for(const p of N)d=-smin(-d,p.f(x,y,z),p.k||.05);return d;};};
/* anda de fora para dentro até encostar na pele */
const pele=(F,o,d,r)=>{for(let i=0;i<70;i++){const q=F(o[0]+d[0]*r,o[1]+d[1]*r,o[2]+d[2]*r);if(q<.0008)break;r-=max(.0008,min(q*.8,.03));if(r<0)return 0;}return r;};
/* ===== boca ===== linha no plano do meio, do focinho para dentro: tudo à frente e abaixo dela é mandíbula */
const FENDA=t=>{const T=TIPOS[t],h=hd(T),p=(s,n)=>h(0,s,n).slice(1);return t==='fogo'?[p(.36,-.022),p(.22,-.028),p(.10,-.030),[.880,.592],[.800,.532],[.720,.482],[.655,.445]]:[p(.36,-.024),p(.24,-.026),p(.15,-.022),p(.105,-.014)];};
const fio=(P,y,z)=>{let m=9,s=0,L=0,la=0,A=0;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],dy=b[0]-a[0],dz=b[1]-a[1],l=H(dy,dz),t=((y-a[0])*dy+(z-a[1])*dz)/l/l,q=clamp(t,0,1),e=H(y-a[0]-dy*q,z-a[1]-dz*q);if(e<m){m=e;s=(z-a[1])*dy-(y-a[0])*dz;la=A+l*(i===P.length-2?t:q);}A+=l;}return{d:m,s:s<0?-1:1,falta:A-la,total:A};};
/* ===== carne ===== */
const carne=t=>{const T=TIPOS[t],L=[],os=T.os,pe=T.pe,fg=t==='fogo',h=hd(T),f=(b,F,k=.04,o={})=>L.push({b,f:F,k,m:'couro',...o}),cn=cone,ov=ovo,g0=Math.atan2(.26,.966),ho=(c,r,g=[0,0,0])=>ovo(h(...c),[r[0]*T.cw,r[1]*T.cw,r[2]*T.cs],[g0+g[0],g[1],g[2]]),hc=(a,b,r,s)=>cone(h(...a),h(...b),r*T.cw,s*T.cw);
  f('lomba',tronco(-.47,.45,T.gr),.02,{tr:1});
  /* cernelha e espinhaço */f('torax',cn([0,.805,.23],[0,.815,.10],.026,.018),.05);f('torax',cn([0,.800,.30],[0,.815,.20],.030,.026),.05);
  for(const s of[1,-1]){const n=s>0?'E':'D',p=(x,y,z)=>[s*x,y,z];
    /* anca, coxa seca, tendão do jarrete */
    f('bacia',ov(p(.062,.785,-.275),[.022,.032,.045]),.035);f('bacia',ov(p(.048,.742,-.430),[.026,.034,.030]),.03);f('coxa'+n,ov(p(.084,.660,-.330),[.044*os,.110,.080],[.05,0,0]),.045);f('coxa'+n,ov(p(.092,.580,-.290),[.036*os,.125,.066],[-.40,0,0]),.05);f('coxa'+n,ov(p(.086,.640,-.390),[.028*os,.090,.038],[.18,0,0]),.05);
    f('perna'+n,ov(p(.103,.480,-.232),[.028*os,.040,.032]),.035);f('perna'+n,cn(p(.101,.465,-.255),p(.092,.250,-.448),.036*os,.0165*os),.035);f('perna'+n,ov(p(.098,.415,-.335),[.026*os,.085,.034],[.75,0,0]),.03);f('perna'+n,cn(p(.092,.400,-.375),p(.092,.248,-.492),.014*os,.0085*os),.018);
    f('canT'+n,ov(p(.092,.232,-.476),[.0195*os,.030,.024*os]),.022);f('canT'+n,cn(p(.092,.220,-.470),p(.092,.065,-.432),.0165*os,.0165*os),.02);f('canT'+n,cn(p(.092,.205,-.486),p(.092,.080,-.450),.0070*os,.0070*os),.010);
    /* espádua, braço, antebraço, punho */
    f('esc'+n,ov(p(.078,.715,.265),[.032*os,.120,.062],[-.55,0,-s*.12]),.04);f('esc'+n,cn(p(.070,.805,.215),p(.104,.610,.360),.009,.014),.028);f('braco'+n,ov(p(.090,.600,.345),[.029*os,.050,.038]),.06);f('braco'+n,cn(p(.096,.590,.345),p(.102,.470,.240),.040*os,.028*os),.04);f('braco'+n,ov(p(.098,.555,.255),[.028*os,.080,.044],[.35,0,0]),.035);
    f('ante'+n,ov(p(.101,.462,.205),[.0155,.024,.017]),.018);f('ante'+n,cn(p(.101,.450,.232),p(.093,.200,.260),.0285*os,.0165*os),.03);f('ante'+n,ov(p(.105,.375,.248),[.022*os,.080,.026*os],[-.08,0,0]),.022);f('ante'+n,cn(p(.096,.400,.222),p(.092,.200,.240),.0085*os,.0065*os),.010);
    f('canF'+n,ov(p(.092,.180,.262),[.0200*os,.024,.0215*os]),.018);f('canF'+n,ov(p(.092,.172,.236),[.0095,.013,.010]),.010);f('canF'+n,cn(p(.092,.170,.264),p(.092,.062,.288),.0165*os,.0180*os),.02);
    /* pata: quatro dedos longos demais, almofada, polegar no lugar errado */
    for(const[c,z]of[['casF'+n,.292],['casT'+n,-.425]]){f(c,ov([s*.092,.036,z+.004],[.0255*os,.024,.028]),.022);for(let i=0;i<4;i++){const u=(i-1.5)/1.5,x=.092+u*.0215*os,z1=z+.048-abs(u)*.012,X=s*x;f(c,cn([X,.036,z+.012],[X+s*u*.004,.030,z1],.0110*os,.0095*os),.007);f(c,cn([X+s*u*.004,.030,z1],[X+s*u*.006,.013,z1+.020],.0095*os,.0085*os),.006);}L.push({b:c,menos:1,k:.004,f:(x,y)=>y-.001});}
    f('canF'+n,cn(p(.074,.120,.268),p(.062,.088,.290),.0085*os,.0062*os),.008);
    if(s>0){f('torax',ov([0,.610,.375],[.052*T.gr,.085,.060],[.35,0,0]),.06);}
    /* vão do flanco, vão da anca */L.push({b:'lomba',menos:1,k:.05,f:ov(p(.128,.700,-.165),[.044,.052,.060])});L.push({b:'bacia',menos:1,k:.03,f:ov(p(.118,.755,-.345),[.030,.030,.040])});}
  /* cauda */const R=fg?[.021,.017,.013,.007]:[.018,.013,.010,.005],c=[[0,.755,-.43],[0,.68,-.55],[0,.56,-.62],[0,.42,-.645]];for(let i=0;i<3;i++)f('rabo'+i,cn(c[i],c[i+1],R[i],R[i+1]),.018);
  /* pescoço */
  const N=[[.700,.335,.066,.100],[.790,.415,.056,.084],[.870,.480,.050,.068],[.940,.545,.046,.056]],nb=['n1','n1','n2'];
  for(let i=0;i<3;i++)for(let j=0;j<5;j++){const u=(j+.5)/5,l=k=>mix(N[i][k],N[i+1][k],u),q=fg?.70:1,dn=fg?.022:0;f(i===0&&j<2?'torax':nb[i],ov([0,l(0)+dn,l(1)-dn],[l(2)*pe,.062,l(3)*pe*q],[.72,0,0]),.035);}
  for(const s of[1,-1]){const n=s;f('n1',cn([n*.062*pe,.665,.375],[n*.040*pe,.850,.490],.022,.017),.03);f('n1',cn([n*.055*pe,.780,.315],[n*.036*pe,.915,.475],.024,.018),.03);}
  /* crânio: caixa pequena, crista, arco da face largo, focinho seco */
  f('cabeca',ho([0,.055,.004],[.047,.046,.066]),.03);f('cabeca',hc([0,.005,.040],[0,.095,.043],.010,.011),.022);f('cabeca',ho([0,.108,.012],[.045,.036,.045]),.028);
  f('cabeca',hc([0,.12,.004],[0,.290,-.002],.0330,.0250),.026);f('cabeca',hc([0,.115,.027],[0,.285,.012],.0125,.0095),.018);f('cabeca',ho([0,.308,-.001],[.0240,.0225,.022]),.016);f('cabeca',ho([0,.322,.012],[.0155,.0120,.0125]),.009);
  for(const s of[1,-1]){f('cabeca',hc([s*.050,.060,-.012],[s*.056,.105,-.006],.011,.011),.018);f('cabeca',hc([s*.056,.105,-.006],[s*.036,.165,-.006],.011,.010),.018);f('cabeca',hc([s*.028,.090,.036],[s*.043,.125,.026],.0095,.0070),.012);/* bochecha e lábio */f('cabeca',ho([s*.040,.060,-.028],[.020,.032,.036]),.022);f('cabeca',hc([s*.024,.160,-.010],[s*.014,.300,-.012],.0135,.0095),.012);
    L.push({b:'cabeca',menos:1,k:.008,f:ho([s*.050,.112,.012],[.016,.0105,.0150])});L.push({b:'cabeca',menos:1,k:.003,f:ho([s*.0100,.334,.011],[.0050,.0042,.0070])});L.push({b:'cabeca',menos:1,k:.014,f:ho([s*.045,.205,.020],[.014,.012,.050])});
    /* orelha */const b=s>0?'orE':'orD',e=(w,y,z)=>[s*(.040+w)*T.cw,1.006+y,.560+z];
    if(t==='rouca'&&s<0){f(b,cn(e(0,0,0),e(.010,.020,-.004),.016,.010),.012);}
    else if(fg){f(b,cn(e(0,0,0),e(.022,.040,-.040),.016,.0055),.014);L.push({b,menos:1,k:.006,f:ov(e(.020,.024,-.010),[.008,.020,.010],[-.6,0,-s*.4])});}
    else{f(b,cn(e(0,0,0),e(.012,.040,-.004),.0185,.0195),.014);f(b,cn(e(.012,.040,-.004),e(.018,.112,-.020),.0195,.0040),.010);L.push({b,menos:1,k:.006,f:ov(e(.020,.050,.012),[.0115,.044,.0135],[-.18,s*.35,-s*.10])});}}
  /* mandíbula */
  if(fg){const J=[[.640,.470,.044],[.735,.545,.043],[.820,.605,.039],[.862,.668,.031]];for(let i=0;i<3;i++)f(i<2?'goela':'queixo',cn([0,J[i][0],J[i][1]],[0,J[i+1][0],J[i+1][1]],J[i][2],J[i+1][2]),.03);for(const s of[1,-1]){f('goela',cn([s*.036,.665,.462],[s*.040,.790,.558],.026,.026),.03);f('goela',cn([s*.040,.790,.558],[s*.038,.858,.618],.026,.022),.025);const a=h(s*.022,.13,-.062),b=h(s*.010,.315,-.050);f('queixo',cn([s*.038,.858,.618],a,.022,.018),.022);f('queixo',cn(a,b,.018,.0135),.018);}}
  else{for(const s of[1,-1]){f('queixo',hc([s*.036,.060,-.050],[s*.022,.150,-.050],.0135,.0125),.016);f('queixo',hc([s*.022,.150,-.050],[s*.008,.290,-.044],.0125,.0095),.012);}f('queixo',hc([0,.17,-.050],[0,.285,-.045],.0110,.0095),.014);}
  /* a fenda da boca vai de lado a lado; por dentro abre um canal */
  const P=FENDA(t),th=fg?.0085:.0062;L.push({b:'cabeca',menos:1,k:.004,fenda:1,f:(x,y,z)=>{const q=fio(P,y,z);return q.d-th*ss(-.002,.030,q.falta+.004);}});for(let i=0;i<P.length-1;i++){const r=(fg?[.013,.020,.027,.030,.031,.027,.012]:[.008,.015,.017,.006]);L.push({b:'cabeca',menos:1,k:.006,fenda:1,f:cn([0,...P[i]],[0,...P[i+1]],r[i],r[i+1])});}
  if(t==='rouca'){/* garganta aberta: a ferida por onde o uivo desafina */L.push({b:'n1',menos:1,k:.012,f:ov([0,.735,.492],[.026,.062,.030],[.62,0,0])});}
  return L;};
/* costelas por fora do couro: cada uma sai da pele no alto do costado e volta, ou quebra no ar */
const costelas=(t,F)=>{const R=[],q=7;for(const s of[1,-1])for(let i=0;i<q;i++){const z0=.205-i*.046,fim=(i*7+(s>0?2:5))%9===0?.62:i>5?.66:.93,P=[],m=9;for(let j=0;j<=m;j++){const u=j/m*fim,a=(16+u*132)*G,z=z0-.085*sin(PI*min(1,u*.92))-.02,y=anel(z,1),d=[s*sin(a),cos(a),0],r=pele(F,[0,y,z],d,.30),fo=-.010+.0165*ss(.10,.30,u)*(fim<.8?1:ss(1.02,.80,u))+(fim<.8?.010*ss(fim-.2,fim,u):0);P.push([d[0]*(r+fo),y+d[1]*(r+fo),z]);}for(let j=0;j<m;j++)R.push({f:cone(P[j],P[j+1],mix(.0062,.0074,ss(0,4,j)),mix(.0062,.0074,ss(0,4,j+1))),i,s});}
  /* espinhos das vértebras */for(let i=0;i<15;i++){const z=.30-i*.047,r=pele(F,[0,anel(z,1),z],[0,1,0],.30),y=anel(z,1)+r;R.push({f:cone([0,y-.012,z+.004],[0,y+(i<6?.011:.007),z-.007],.0085,.0045),v:1,z});}return R;};
const relevo=(x,y,z)=>{const q=(y-.985)*-.26+(z-.53)*.966,n=(y-.985)*.966+(z-.53)*.26,ru=ss(.12,.17,q)*ss(.29,.24,q)*ss(-.012,.004,n)*(z>.5&&y>.8?1:0);return .0010*sin(q*290+n*190+13*vn(x*46,q*26+n*30,2))*ru*vn(q*60+4,x*50,7)+rel0(x,y,z);};
const rel0=(x,y,z)=>.0016*(vn(x*34+3,y*30+z*22,5)-.5)+.0009*(vn(x*90,y*80+z*70,9)-.5);
/* dente: cone curvo */
const dente=(C,osso,b,d,l,r,mat='dente',cu=.25,tom=1)=>{const D=V(...d).normalize(),up=abs(D.z)>.9?V(0,1,0):V(0,0,1),X=up.clone().cross(D).normalize(),Z=X.clone().cross(D),n=6,m=4;C.peca(osso,o=>o.grade(mat,n,m,(s,t)=>{const a=-s*2*PI,q=r*Math.pow(1-t,.75)+.0002,k=l*t,e=-cu*l*t*t;return[b[0]+D.x*k+X.x*cos(a)*q+Z.x*(sin(a)*q+e),b[1]+D.y*k+X.y*cos(a)*q+Z.y*(sin(a)*q+e),b[2]+D.z*k+X.z*cos(a)*q+Z.z*(sin(a)*q+e)];},(s,t)=>[s,t],{tom}));};
/* tira os triângulos inteiros dentro da caixa e aperta a lista */
const recorta=(b,dentro)=>{const I=[],P=b.P;for(let i=0;i<b.I.length;i+=3){let k=0;for(let c=0;c<3;c++){const q=b.I[i+c]*3;if(dentro(P[q],P[q+1],P[q+2]))k++;}if(k<3)I.push(b.I[i],b.I[i+1],b.I[i+2]);}const m=new Map(),N={P:[],N:[],S:[],W:[],C:[],I:[],n:0};for(const i of I){let q=m.get(i);if(q===undefined){q=N.n++;m.set(i,q);for(const[k,l]of[['P',3],['N',3],['S',4],['W',4],['C',4]])for(let c=0;c<l;c++)N[k].push(b[k][i*l+c]);}N.I.push(q);}Object.assign(b,N);};
export const faz=(M,t,{st=.0056,stc=.0033,pelo=1}={})=>{const T=TIPOS[t],fg=t==='fogo',C=new Corpo(OSSOS),L0=carne(t),h=hd(T),P=FENDA(t),F0=exato(L0),R=fg?[]:costelas(t,F0),L=[...L0.filter(p=>!p.menos),...R.map(r=>({b:r.v?(r.z>.03?'torax':r.z>-.2?'lomba':'bacia'):'torax',f:r.f,k:.009,m:'couro'})),...L0.filter(p=>p.menos)];
  /* entre uma costela e outra a pele afunda */if(!fg)for(const r of R)if(!r.v&&r.i<6)L.push({b:'torax',menos:1,k:.022,f:(x,y,z)=>r.f(x*.965,y,z+.0265)+.0015});
  if(t==='rouca'){/* anéis da traqueia à mostra */for(let i=0;i<7;i++){const u=i/6,y=mix(.690,.785,u),z=mix(.440,.508,u);R.push({f:ovo([0,y,z],[.0165,.0050,.0165],[.62,0,0]),tq:1});L.unshift({b:'n1',f:R.at(-1).f,k:.004,m:'couro'});}const k=L.findIndex(p=>p.menos&&p.b==='n1');const w=L.splice(k,1)[0];L.push({...w,f:(x,y,z)=>max(w.f(x,y,z),-(cone([0,.68,.433],[0,.80,.518],.0165,.0165)(x,y,z)-.001))});}
  const F=exato(L),osso=(x,y,z)=>{let d=9;for(const r of R){const q=r.f(x,y,z);if(q<d)d=q;}return clamp(1-max(0,d)/.011,0,1);},forno=(x,y,z)=>{const q=fio(P,y,z);if(q.falta<-.03)return 0;const a=ss(.020,.001,q.d-.0085),b=ss(.045,.026,H(x,q.d)-.004);return clamp(max(a*.92,b),0,1);},calor=fg?forno:osso;
  const mol=.020,cx=fg?{a:[-.135,.585,.40],b:[.135,1.12,.93]}:{a:[-.115,.805,.455],b:[.115,1.155,.93]};C.esculpe({L,a:[-.21,-.012,-.70],b:[.21,1.16,.93],st,mole:mol,alcance:.10,relevo,calor});
  const q=st*3.4;recorta(C.cesto('couro'),(x,y,z)=>y>cx.a[1]+q&&z>cx.a[2]+q&&abs(x)<cx.b[0]-q);const n0=C.cesto('couro').n;C.esculpe({L,...cx,st:stc,mole:mol,alcance:.09,relevo,calor});
  /* na borda da caixa da cabeça o campo acaba: ali a normal vem do campo exato */{const b=C.cesto('couro'),e=.003,g=stc*3;for(let i=n0;i<b.n;i++){const x=b.P[i*3],y=b.P[i*3+1],z=b.P[i*3+2];if(y<cx.a[1]+g||z<cx.a[2]+g||abs(x)>cx.b[0]-g){const q=[F(x+e,y,z)-F(x-e,y,z),F(x,y+e,z)-F(x,y-e,z),F(x,y,z+e)-F(x,y,z-e)],l=H(...q)||1;for(let c=0;c<3;c++)b.N[i*3+c]=q[c]/l;}}}
  pesa(C,t,P);
  /* olhos */for(const s of[1,-1]){const c=h(s*(fg?.0385:.0400),.112,.0125);C.peca('cabeca',o=>o.esfera('olho',c[0],c[1],c[2],.0108*T.cw*(fg?.78:1),{nu:14,nv:10,am:0}));}
  /* dentes, seguindo a fenda pelos dois lados */
  {let sd=t.length*31;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;},A=[];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=H(b[0]-a[0],b[1]-a[1]);for(let u=0;u<l;u+=.0015)A.push([mix(a[0],b[0],u/l),mix(a[1],b[1],u/l),(b[0]-a[0])/l,(b[1]-a[1])/l]);}
   const ate=A.length-(fg?18:16);let i=Math.round(.030/.0015);while(i<ate){const[y,z,ty,tz]=A[i],u=i/A.length,nx=[-tz,ty];/* normal que aponta para cima da fenda */const cima=nx[0]>0?nx:[-nx[0],-nx[1]],can=i<30;
     for(const s of[1,-1])for(const lado of[1,-1]){const e=(fg?.012:.0085)*(lado<0?1.5:1),by=y+cima[0]*e*lado,bz=z+cima[1]*e*lado,xs=pele(F,[0,by,bz],[s,0,0],.14);if(xs<.008)continue;const l=(can?(fg?.036:.030):fg?mix(.022,.034,r())*(1-.35*u):mix(.010,.017,r()))*(lado<0?.85:1),d=[s*(fg?.22:.10)*(lado<0?1:.7),-cima[0]*lado,-cima[1]*lado+(can?.12:0)],b=lado>0?(fg&&u>.62?'n1':fg&&u>.45?'n2':'cabeca'):fg&&u>.48?'goela':'queixo';dente(C,b,[s*(xs-(fg?.0065:.0050)),by,bz+(lado<0?.007:0)],d,l,(can?.0052:.0040)*(fg?1.15:1),'dente',can?.22:.12,mix(.75,1.1,r()));}
     i+=Math.round((fg?mix(.011,.019,r()):mix(.010,.014,r()))/.0015);}
   for(const s of[1,-1])for(let k=0;k<3;k++)for(const lado of[1,-1]){const c=h(s*(.0032+k*(lado>0?.0058:.0040)),(lado>0?.312:.294)-k*.004,lado>0?-.017:-.037);dente(C,lado>0?'cabeca':'queixo',c,[0,-lado,.18],.0085,.0026);}}
  /* unhas */for(const n of['E','D'])for(const[c,z]of[['casF',.292],['casT',-.425]])for(let i=0;i<4;i++){const s=n==='E'?1:-1,u=(i-1.5)/1.5,x=.092+u*(.0215*T.os+.006),z1=z+.066-abs(u)*.012;dente(C,c+n,[s*x,.016,z1],[s*u*.1,-.42,1],fg?.026:.022,.0052,'garra',.3);}
  if(pelo)tufos(C,t,L,osso);if(M){C.fecha(M);}C.tipo=t;return C;};
/* o tronco é uma forma só: o peso dele se divide por z. E nenhum osso puxa a carne do outro lado da boca */
const pesa=(C,t,P)=>{const I=C.ids,l=I.lomba,b=C.cesto('couro'),MA=new Set([I.queixo,I.goela]),fg=t==='fogo',MB=new Set([I.cabeca,I.n2,...(fg?[I.n1]:[])]);for(let i=0;i<b.n;i++){const w=new Map(),so=(k,v)=>v>0&&w.set(k,(w.get(k)||0)+v),x=b.P[i*3],y=b.P[i*3+1],z=b.P[i*3+2];for(let c=0;c<4;c++){const k=b.S[i*4+c],v=b.W[i*4+c];if(!v)continue;if(k===l){const a=ss(-.10,-.32,z),e=ss(-.10,.08,z);so(I.bacia,v*a);so(I.torax,v*e);so(l,v*(1-a-e));}else so(k,v);}
    if(z>.40&&y>.6){const q=fio(P,y,z);if(q.falta>0&&q.d<.09){const k=ss(0,fg?.050:.028,q.falta),mau=q.s>0?MA:MB,bom=q.s>0?I.cabeca:I.queixo;let s=0;for(const[n,v]of w)if(mau.has(n)){w.set(n,v*(1-k));}for(const v of w.values())s+=v;if(s<.02)so(bom,1);}}
    const r=[...w].sort((p,q)=>q[1]-p[1]).slice(0,4),s=r.reduce((p,q)=>p+q[1],0);for(let c=0;c<4;c++){b.S[i*4+c]=r[c]?r[c][0]:0;b.W[i*4+c]=r[c]?r[c][1]/s:0;}}};
/* pelo ralo: fios em pé no espinhaço, na nuca, na cauda, atrás da coxa e do cotovelo */
const tufos=(C,t,L,osso)=>{const b=C.cesto('couro'),o=C.cesto('tufo'),fg=t==='fogo';let sd=77+t.length;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;},N=fg?1500:5200;let k=0,g=0;while(k<N&&g++<900000){const i=r()*b.n|0,x=b.P[i*3],y=b.P[i*3+1],z=b.P[i*3+2],n=V(b.N[i*3],b.N[i*3+1],b.N[i*3+2]);let d=0,l=.03;
    const nuca=ss(.22,.34,z)*ss(.60,.50,z)*ss(.1,.6,n.y-n.z*.5);d=max(d,nuca);l=mix(l,.062,nuca);const dor=ss(.75,.79,y)*ss(-.45,-.38,z)*ss(.30,.2,z)*ss(.45,.8,n.y);d=max(d,dor*.8);l=max(l,.042*dor);const rab=z<-.50?1:0;if(rab){d=.9;l=.050;}const coxa=ss(-.36,-.42,z)*ss(.40,.5,y)*ss(.76,.7,y);d=max(d,coxa*.5);const peito=ss(.38,.44,z)*ss(.78,.70,y)*ss(.52,.58,y)*(fg?0:1);d=max(d,peito*.6);l=max(l,.05*peito);if(!fg)d=max(d,.05*ss(.30,.45,y)*(z<.5?1:.3));if(z>.62||y<.12||y>1.0)d=0;if(vn(x*14+3,y*14+z*14,5)<.40)d*=.15;if(b.C[i*4+2]>.08)d=0;if(r()>d)continue;k++;
    const F=V((r()-.5)*.5,rab?-.9:-.30-(y<.7?.5:0),rab?-.5:-1).normalize();F.addScaledVector(n,-F.dot(n)).normalize().addScaledVector(n,(fg?.25:.42)+.35*r()).normalize();const e=F.clone().cross(n).normalize(),q=o.n,w=.0007+.0008*r(),ll=l*(.55+.8*r()),cor=.55+.9*r();const pt=(u,s)=>[x+F.x*ll*u+e.x*w*s*(1-u*.8)-n.x*.002,y+F.y*ll*u+e.y*w*s*(1-u*.8)-n.y*.002-.25*ll*u*u,z+F.z*ll*u+e.z*w*s*(1-u*.8)-n.z*.002];
    for(const[u,s]of[[0,-1],[0,1],[.55,-1],[.55,1],[1,0]]){o.P.push(...pt(u,s));o.N.push(n.x,n.y,n.z);for(let c=0;c<4;c++){o.S.push(b.S[i*4+c]);o.W.push(b.W[i*4+c]);}o.C.push(cor*(1+.5*u),1,0,1);o.n++;}o.I.push(q,q+1,q+3,q,q+3,q+2,q+2,q+3,q+4);}};
/* arquivo pronto */
const gz=async(b,m)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new m('gzip'))).arrayBuffer());
export const pronto=async(M,t)=>{const C=new Corpo(OSSOS),r=await fetch(new URL('pronto/'+t+'.bin',import.meta.url));if(!r.ok)throw Error(t+'.bin '+r.status);let b=new Uint8Array(await r.arrayBuffer());if(b[0]===31)b=await gz(b,DecompressionStream);const n=new DataView(b.buffer).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))),z=4+n,L=(A,[i,l])=>new A(b.slice(z+i,z+i+l*A.BYTES_PER_ELEMENT).buffer);C.tri=0;C.malhas=[];C.tipo=t;
  for(const p of h){const g=new THREE.BufferGeometry(),q=L(Uint16Array,p.P),P=new Float32Array(q.length);for(let i=0;i<q.length;i++)P[i]=p.mi[i%3]+q[i]*p.s;const c=L(Uint8Array,p.C),K=new Float32Array(c.length);for(let i=0;i<c.length;i++)K[i]=c[i]/255*(i%4?1:2);
    g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(L(Int8Array,p.N),3,true));g.setAttribute('skinIndex',new THREE.BufferAttribute(L(Uint8Array,p.S),4));g.setAttribute('skinWeight',new THREE.BufferAttribute(L(Uint8Array,p.W),4,true));g.setAttribute('aC',new THREE.BufferAttribute(K,4));g.setIndex(new THREE.BufferAttribute(L(Uint32Array,p.I),1));
    const m=new THREE.SkinnedMesh(g,M[p.mat]);m.name=p.mat;m.bind(C.esq,new THREE.Matrix4());m.frustumCulled=false;m.castShadow=m.receiveShadow=true;C.g.add(m);C.malhas.push(m);C.tri+=p.I[1]/3;}return C;};
/* outro do bando: mesma malha e mesmo material, esqueleto próprio */
export const irmao=(C0,M)=>{const C=new Corpo(OSSOS);C.tipo=C0.tipo;C.tri=C0.tri;C.malhas=C0.malhas.map(a=>{const m=new THREE.SkinnedMesh(a.geometry,M[a.name]);m.name=a.name;m.bind(C.esq,new THREE.Matrix4());m.frustumCulled=false;m.castShadow=m.receiveShadow=true;C.g.add(m);return m;});return C;};
/* ===== pose =====
   Giros em graus: b bacia, l lomba, t tórax, n1 n2 pescoço, c cabeça, q boca aberta; oE oD orelhas; rb rabo. r = deslocamento da bacia.
   F[pata] = {p: a partir do lugar de repouso, a: calcanhar levantado, s: dedos, g: giro}. deita = as patas seguem o corpo. */
const X0=V(1,0,0),E=a=>eul(a[0]*G,a[1]*G,a[2]*G),RX=g=>new THREE.Quaternion().setFromAxisAngle(X0,g*G);
export const poseK=(C,p)=>{C.zera();const R=n=>V(...C.def[n][1]);for(const n of['E','D']){C.polos['braco'+n]=V(0,0,-1);C.polos['coxa'+n]=V(0,0,1);}C.raiz=V(...p.r).add(R('bacia'));const q=E(p.b);C.gira('bacia',q.clone());for(const[n,k]of[['lomba','l'],['torax','t'],['n1','n1'],['n2','n2'],['cabeca','c']]){q.multiply(E(p[k]));C.gira(n,q.clone());}
  const fg=C.tipo==='fogo',a=p.q||0;C.gira('goela',C.rot.n1.clone().multiply(RX(fg?a*.62:0)));C.gira('queixo',q.clone().multiply(RX(a*(fg?.95:1))));for(const n of['oE','oD'])C.gira(n==='oE'?'orE':'orD',q.clone().multiply(E(p[n])));const z=C.rot.bacia.clone();for(let i=0;i<3;i++){z.multiply(E(p.rb[i]));C.gira('rabo'+i,z.clone());}
  let folga=0;const Rb=C.rot.bacia;for(const n of PATAS){const f=p.F[n],tr=n[0]==='T',e=n,cas=R('cas'+e),can=R('can'+e),pai=C.rot[tr?'bacia':'torax'],D=p.deita||0,Q0=new THREE.Quaternion().slerp(pai,D).multiply(eul(0,(f.g||0)*G,0)),Qm=Q0.clone().multiply(RX(f.a||0)),ch=V(cas.x+f.p[0],cas.y+f.p[1],cas.z+f.p[2]);
    if(D){const w=V(cas.x+f.p[0],cas.y+f.p[1],cas.z+f.p[2]).sub(R('bacia')).applyQuaternion(Rb).add(C.raiz);ch.lerp(w,D);}
    if(!tr)C.gira('esc'+n[1],pai.clone().multiply(RX(-clamp(f.p[2],-.4,.45)*52)));const K=ch.clone().add(can.sub(cas).applyQuaternion(Qm)),polo=V(0,0,tr?1:-1).applyQuaternion(pai),o=doisOssos(C,(tr?'coxa':'braco')+n[1],(tr?'perna':'ante')+n[1],'can'+e,K,polo);folga=max(folga,o.folga);C.gira('can'+e,Qm);C.gira('cas'+e,Q0.clone().multiply(RX(f.s||0)));}
  C.aplica();return folga;};
