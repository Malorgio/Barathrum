/* Cavalo. Escultura do projeto, por campo de distância, com anatomia de cavalo de verdade: escápula, garupa, soldra, jarrete, canela, quartela, casco.
   Metros reais, porte de viagem (1,50 m na cernelha); os outros três saem da mesma forma com outra medida. Olha para +z; a esquerda dele é +x. */
import {THREE,V,Corpo,cone,ovo,leva,doisOssos,eul,vn,fb,ss,mix,clamp} from '../../chefes/corpo.js';import {ESC} from '../../ferrugal/trecho/kit.js';
Object.assign(ESC,{pelo:1,casco:1,olho:1,sola:1,couro:1,manta:1,ferro:1,lona:1});
import {arreia} from './arreio.js';
const PI=Math.PI,G=PI/180,H=Math.hypot,{abs,max,min,sin,cos}=Math;
/* gr = barriga, os = osso da perna, pe = pescoço, al = perna mais curta, es = escala do todo, cab = cabeça */
export const TIPOS={viagem:{n:'Viagem',gr:1,os:1,pe:1,al:1,es:1,cab:1},aldeia:{n:'Aldeia',gr:1.10,os:1.10,pe:1.10,al:.91,es:.945,cab:1.05},carga:{n:'Carga',gr:1.17,os:1.36,pe:1.30,al:.97,es:1.075,cab:1.07},guerra:{n:'Guerra',gr:1.07,os:1.12,pe:1.20,al:.99,es:1.055,cab:1}};
export const PATAS=['FE','FD','TE','TD'];
const Y=(y,al)=>y<.86?y*al:y-.86*(1-al);
export const ossos=t=>{const al=TIPOS[t].al,o={bacia:[null,[0,1.26,-.48]],lomba:['bacia',[0,1.28,-.16]],torax:['lomba',[0,1.25,.14]],n1:['torax',[0,1.27,.50]],n2:['n1',[0,1.50,.68]],n3:['n2',[0,1.72,.84]],cabeca:['n3',[0,1.90,.965]],queixo:['cabeca',[0,1.80,1.00]],orE:['cabeca',[.050,2.00,.965]],orD:['cabeca',[-.050,2.00,.965]],rabo0:['bacia',[0,1.385,-.80]],rabo1:['rabo0',[0,1.32,-.90]],rabo2:['rabo1',[0,1.18,-.945]],estE:['lomba',[.262,1.30,.13]],estD:['lomba',[-.262,1.30,.13]]};
  for(const[s,n]of[[1,'E'],[-1,'D']]){const f=(k,p,x,y,z)=>o[k]=[p,[s*x,y,z]];
    f('esc'+n,'torax',.105,1.42,.30);f('braco'+n,'esc'+n,.155,1.05,.565);f('anteF'+n,'braco'+n,.160,.885,.365);f('canF'+n,'anteF'+n,.148,.480,.395);f('quaF'+n,'canF'+n,.145,.205,.385);f('casF'+n,'quaF'+n,.145,.092,.452);
    f('coxa'+n,'bacia',.125,1.23,-.58);f('perna'+n,'coxa'+n,.178,.945,-.405);f('canT'+n,'perna'+n,.142,.590,-.785);f('quaT'+n,'canT'+n,.142,.215,-.765);f('casT'+n,'quaT'+n,.142,.092,-.700);}
  for(const k in o)o[k][1][1]=Y(o[k][1][1],al);return o;};
/* cabeça: s = da nuca ao focinho, w = lado, n = para fora da testa */
const NU=[0,1.965,.985],E1=[-.815,.579],E2=[.579,.815];export const cab=(w,s,n)=>[w,NU[1]+E1[0]*s+E2[0]*n,NU[2]+E1[1]*s+E2[1]*n];
export const NP=[[0,1.235,.44,.155,.250],[0,1.395,.595,.120,.205],[0,1.560,.715,.093,.165],[0,1.715,.825,.077,.135],[0,1.850,.915,.070,.112]],CRISTA=[[0,1.462,.44],[0,1.625,.555],[0,1.785,.690],[0,1.905,.815],[0,1.970,.910]];
/* empurra um ponto do repouso para fora do pescoço: a largura de cada altura é medida na própria escultura */
export const PF={};export const foraPescoco=(v,t,fo=.012)=>{const T=TIPOS[t],a=NP[0],b=NP[4],dy=-.86*(1-T.al),uy=b[1]-a[1],uz=b[2]-a[2],l2=uy*uy+uz*uz,l=Math.sqrt(l2),NT=16,NM=20,M=.30;
  if(!PF[t]){const F=exato(corpoL(T)),W=PF[t]=new Float32Array((NT+1)*(NM+1));for(let i=0;i<=NT;i++)for(let j=0;j<=NM;j++){const u=mix(-.15,1.08,i/NT),m=mix(-M,M,j/NM),y=a[1]+uy*u-m*uz/l+dy,z=a[2]+uz*u+m*uy/l;let x=.36;for(let k=0;k<30;k++){const d=F(x,y,z);if(d<.003)break;x-=max(.004,min(d*.8,.06));if(x<0){x=0;break;}}W[i*(NM+1)+j]=x;}}
  const W=PF[t],y=v.y-dy-a[1],z=v.z-a[2],u=((y*uy+z*uz)/l2+.15)/1.23*NT,m=((z*uy-y*uz)/l+M)/(2*M)*NM;if(u<0||u>=NT||m<0||m>=NM)return;const i=u|0,j=m|0,f=u-i,g=m-j,n=NM+1,x=mix(mix(W[i*n+j],W[i*n+j+1],g),mix(W[(i+1)*n+j],W[(i+1)*n+j+1],g),f);if(x<=.004)return;const X=x+fo;if(abs(v.x)<X)v.x=v.x<0?-X:X;};
/* tronco: [z, altura do mais largo, meia largura, sobe, desce, expoente de cima] */
const AN=[[-.90,1.21,.05,.08,.07,2],[-.82,1.215,.135,.155,.12,2],[-.70,1.205,.200,.245,.19,2],[-.56,1.185,.232,.288,.245,2],[-.42,1.155,.242,.318,.275,1.95],[-.24,1.115,.256,.332,.290,1.9],[-.05,1.085,.272,.342,.302,1.85],[.14,1.080,.268,.365,.300,1.7],[.28,1.090,.240,.398,.300,1.5],[.40,1.100,.205,.392,.280,1.5],[.52,1.105,.165,.300,.235,1.7],[.62,1.095,.115,.180,.165,2],[.70,1.085,.05,.08,.08,2]];
const anel=(z,c)=>{let i=0;while(i<AN.length-2&&z>AN[i+1][0])i++;const A=AN[max(0,i-1)],B=AN[i],C=AN[i+1],D=AN[min(AN.length-1,i+2)],t=clamp((z-B[0])/(C[0]-B[0]),0,1),q=(a,b,e,d)=>.5*(2*b+(e-a)*t+(2*a-5*b+4*e-d)*t*t+(3*b-a-3*e+d)*t*t*t);return q(A[c],B[c],C[c],D[c]);};
const fatia=(a,b,g)=>(x,y,z)=>{const u=clamp(z,a,b),dz=z-u,yc=anel(u,1),rx=anel(u,2)*(1+(g-1)*ss(.62,.1,abs(u+.05))),dy=y-yc,ry=dy>0?anel(u,3):anel(u,4)*(1+(g-1)*.55),e=dy>0?anel(u,5):2.15,f=Math.pow(Math.pow(abs(x)/rx,e)+Math.pow(abs(dy)/ry,e),1/e),l=H(x,dy),d=f<1e-3?-min(rx,ry):l*(1-1/f);return dz===0?d:H(max(d,0),dz);};
const corpoL=T=>{const L=[],al=T.al,yy=y=>Y(y,al),f=(b,F,k=.05,m='pelo',o={})=>L.push({b,f:F,k,m,...o}),q=p=>[p[0],yy(p[1]),p[2]],cn=(a,b,r,s)=>cone(q(a),q(b),r,s),ov=(c,r,g)=>ovo(q(c),r,g),os=T.os,pe=T.pe,gr=T.gr;
  /* sobe tudo junto quando a perna é mais curta */const dy=yy(1.2)-1.2,F0=fatia,sobe=F=>(x,y,z)=>F(x,y-dy,z);
  const todo=sobe(F0(-.90,.70,gr));f('lomba',todo,.02,'pelo',{peso:0});
  /* linha de cima: garupa com sulco, rim, cernelha */f('torax',cn([0,1.470,.36],[0,1.430,.06],.028,.018),.09);f('torax',cn([0,1.462,.36],[0,1.475,.47],.026,.032),.07);
  for(const s of[1,-1]){const n=s>0?'E':'D',p=(x,y,z)=>[s*x,y,z];
    /* garupa: glúteo, ponta da anca, ponta da nádega, semitendíneo com sulco */
    f('bacia',ov(p(.115,1.36,-.52),[.125,.130,.225],[.18,0,-s*.35]),.07);f('bacia',ov(p(.190,1.325,-.345),[.034,.050,.062]),.10);f('bacia',ov(p(.095,1.24,-.80),[.070,.120,.080]),.06);
    f('coxa'+n,ov(p(.155,1.13,-.60),[.110,.215,.185],[.10,0,0]),.08);f('coxa'+n,ov(p(.158,1.02,-.725),[.062,.235,.086],[-.10,0,0]),.055);f('coxa'+n,ov(p(.176,1.05,-.53),[.066,.220,.130],[-.45,0,0]),.075);f('coxa'+n,ov(p(.168,1.09,-.42),[.056,.175,.105],[-.28,0,0]),.10);
    f('perna'+n,ov(p(.170,1.005,-.430),[.050,.080,.062],[-.35,0,0]),.085);/* soldra */f('perna'+n,cn(p(.164,.985,-.490),p(.148,.640,-.742),.082*mix(1,os,.4),.040*os),.09);f('perna'+n,ov(p(.172,.830,-.575),[.050*os,.165,.066],[.82,0,0]),.06);f('perna'+n,ov(p(.150,.855,-.570),[.046,.140,.056],[.80,0,0]),.045);
    /* tendão do jarrete e vão atrás da perna */f('perna'+n,cn(p(.150,.870,-.640),p(.144,.668,-.836),.034*os,.019*os),.055);f('perna'+n,cn(p(.152,.80,-.645),p(.146,.66,-.775),.028*os,.020*os),.045);
    f('canT'+n,ov(p(.143,.585,-.780),[.043*os,.062,.052*os]),.035);f('canT'+n,cn(p(.143,.600,-.800),p(.143,.660,-.848),.026*os,.023*os),.025);f('canT'+n,ov(p(.118,.575,-.765),[.020*os,.036,.028]),.025);f('canT'+n,ov(p(.166,.580,-.775),[.018*os,.034,.028]),.022);
    f('canT'+n,cn(p(.142,.550,-.780),p(.142,.235,-.755),.0275*os,.0245*os),.03);f('canT'+n,cn(p(.142,.565,-.822),p(.142,.235,-.797),.0145*os,.0150*os),.014);
    f('quaT'+n,ov(p(.142,.212,-.768),[.0325*os,.043,.038*os]),.04);f('quaT'+n,ov(p(.142,.212,-.800),[.024*os,.024,.020*os]),.022);f('quaT'+n,cn(p(.142,.200,-.762),p(.142,.110,-.712),.0295*os,.033*os),.04);
    /* espádua: escápula com espinha, dois músculos, ponta do ombro */
    f('esc'+n,ov(p(.135,1.24,.420),[.062,.215,.110],[-.58,0,-s*.20]),.07);f('esc'+n,cn(p(.138,1.370,.335),p(.178,1.130,.505),.014,.020),.060);f('esc'+n,ov(p(.168,1.215,.480),[.034,.160,.050],[-.58,0,-s*.12]),.060);
    f('braco'+n,ov(p(.158,1.065,.540),[.056,.085,.066],[-.3,0,0]),.085);f('braco'+n,ov(p(.178,1.025,.385),[.054,.150,.115],[.55,0,0]),.080);f('braco'+n,ov(p(.166,.960,.450),[.052,.080,.105],[.75,0,0]),.075);
    f('torax',ov(p(.075,1.010,.590),[.072,.105,.066],[.25,0,0]),.045);f('torax',ov(p(.070,.880,.430),[.070,.070,.120]),.06);
    /* antebraço cheio em cima, joelho largo e chato, tendão atrás da canela */
    f('anteF'+n,ov(p(.162,.900,.335),[.034,.042,.036]),.035);f('anteF'+n,cn(p(.162,.880,.385),p(.150,.510,.396),.062*mix(1,os,.6),.0345*os),.06);f('anteF'+n,ov(p(.170,.780,.415),[.046*os,.125,.046],[.03,0,0]),.035);f('anteF'+n,ov(p(.150,.775,.355),[.040,.130,.040],[-.05,0,0]),.03);f('anteF'+n,cn(p(.158,.66,.425),p(.152,.52,.420),.014*os,.012*os),.02);
    f('canF'+n,ov(p(.148,.482,.400),[.0365*os,.062,.035*os]),.045);f('canF'+n,ov(p(.148,.492,.362),[.022*os,.030,.020]),.022);f('canF'+n,ov(p(.148,.445,.402),[.0325*os,.036,.030*os]),.035);
    f('canF'+n,cn(p(.147,.450,.398),p(.146,.225,.390),.0275*os,.0255*os),.035);f('canF'+n,cn(p(.147,.465,.360),p(.146,.225,.353),.0140*os,.0150*os),.013);
    f('quaF'+n,ov(p(.146,.204,.386),[.0310*os,.042,.036*os]),.04);f('quaF'+n,ov(p(.146,.206,.355),[.023*os,.023,.019*os]),.022);f('quaF'+n,cn(p(.146,.192,.392),p(.146,.108,.440),.0290*os,.0325*os),.04);
    /* cascos: tronco de cone, talão mais baixo, cortado no chão */
    for(const[c,z,zz]of[['casF'+n,.448,s*.146],['casT'+n,-.706,s*.142]]){const r=mix(1,os,.85),A=cone(q([zz,.078,z-.004]),q([zz,.004,z+.020]),.046*r,.0615*r),B=cone(q([zz,.055,z-.034]),q([zz,.010,z-.036]),.040*r,.047*r);f(c,(x,y,w)=>max(min(A(x,y,w),B(x,y,w)),-y,y-.088-.30*(w-z)*.8),.010);f(c,ov([zz,.100,z-.012],[.049*r,.016,.053*r],[-.28,0,0]),.02);}
    /* vão do flanco, sulco da jugular */L.push({b:'lomba',menos:1,f:ov(p(.335,1.235,-.215),[.085,.105,.090]),k:.10});}
  f('bacia',cn([0,1.41,-.72],[0,1.36,-.84],.050,.040),.07);f('rabo0',cn([0,1.375,-.80],[0,1.32,-.905],.036,.030),.04);f('rabo1',cn([0,1.32,-.905],[0,1.18,-.950],.030,.022),.02);f('rabo2',cn([0,1.18,-.950],[0,1.03,-.955],.022,.012),.02);
  /* pescoço: crina em cima, músculo dos lados, traqueia embaixo, sulco entre os dois */
  const nb=['n1','n1','n2','n3'];
  for(let i=0;i<4;i++){const a=NP[i],b=NP[i+1],m=6;for(let j=0;j<m;j++){const t=(j+.5)/m,l=k=>mix(a[k],b[k],t);f(nb[i],ov([0,l(1),l(2)],[l(3)*mix(1,pe,.7),.135,l(4)*mix(1,pe,.6)],[.62,0,0]),.07);}}
  const cr=CRISTA,cb=['n1','n1','n2','n3'];for(let i=0;i<4;i++)f(cb[i],cn(cr[i],cr[i+1],.034*pe,.030*pe),.05);
  for(const s of[1,-1]){const n=s>0?'E':'D';f('n1',cn([s*.085,1.10,.600],[s*.072,1.36,.745],.056,.044),.07);f('n2',cn([s*.072,1.36,.745],[s*.062,1.60,.865],.044,.036),.06);f('n3',cn([s*.062,1.60,.865],[s*.058,1.80,.945],.036,.032),.06);f('n1',cn([s*.095,1.36,.50],[s*.070,1.60,.64],.045,.040),.06);f('n2',cn([s*.070,1.60,.64],[s*.056,1.80,.80],.040,.034),.05);}
  f('n1',cn([0,1.12,.665],[0,1.34,.800],.040,.034),.045);f('n2',cn([0,1.34,.800],[0,1.62,.935],.034,.030),.035);f('n3',cn([0,1.62,.935],[0,1.745,.985],.030,.030),.04);
  cabeca(f,L,T,dy);return L;};
const cabeca=(f,L,T,dy)=>{const k=T.cab,C=(w,s,n)=>{const c=cab(w*k,s*k,n*k);c[1]+=dy;return c;},cn=(a,b,r,s)=>cone(C(...a),C(...b),r*k,s*k),g0=Math.atan2(E1[1],-E1[0]),ov=(c,r,g=[0,0,0])=>ovo(C(...c),[r[0]*k,r[1]*k,r[2]*k],[-g0+g[0],g[1],g[2]]);/* raios do ovo: lado, comprimento da cara, fundo */
  const h='cabeca',q='queixo';
  f(h,ov([0,.085,-.005],[.074,.105,.088]),.05);f(h,ov([0,.165,.020],[.084,.110,.072]),.05);f(h,cn([0,.18,.026],[0,.48,.012],.058,.047),.06);f(h,cn([0,.22,-.040],[0,.48,-.020],.056,.044),.06);
  /* chanfro: osso do nariz reto e estreito */f(h,cn([0,.17,.074],[0,.43,.044],.026,.019),.035);f(h,ov([0,.085,.058],[.055,.070,.036]),.04);
  /* focinho macio, lábios, narina */f(h,ov([0,.520,.018],[.051,.056,.050]),.035);f(h,ov([0,.566,.004],[.041,.034,.044]),.028);f(q,ov([0,.545,-.050],[.036,.042,.026]),.016);f(q,ov([0,.512,-.066],[.028,.030,.022]),.02);
  for(const s of[1,-1]){/* ganacha redonda, crista da face, arcada do olho */
    f(q,ov([s*.046,.170,-.078],[.032,.125,.092]),.06);f(q,cn([s*.036,.25,-.098],[s*.024,.47,-.052],.027,.019),.035);f(h,cn([s*.072,.185,.008],[s*.054,.345,-.004],.012,.009),.035);
    f(h,cn([s*.060,.085,.050],[s*.079,.150,.054],.020,.019),.025);f(h,cn([s*.079,.150,.054],[s*.078,.205,.026],.018,.013),.02);f(h,ov([s*.072,.100,-.010],[.018,.045,.034]),.03);
    /* pálpebras: duas dobras em volta do globo */f(h,cn([s*.079,.142,.046],[s*.083,.192,.040],.0100,.0085),.014);f(h,cn([s*.080,.150,.016],[s*.081,.188,.018],.0070,.0065),.010);L.push({b:h,menos:1,k:.008,f:ov([s*.092,.168,.028],[.020,.0215,.0150])});
    /* veia e covas do focinho */f(h,cn([s*.046,.40,.000],[s*.040,.49,.026],.012,.015),.022);f(h,ov([s*.036,.522,.036],[.020,.030,.021]),.018);L.push({b:h,menos:1,k:.010,f:ov([s*.053,.535,.034],[.017,.020,.0115],[0,0,s*.55])});L.push({b:h,menos:1,k:.03,f:ov([s*.094,.300,.030],[.026,.090,.024])});
    /* boca */L.push({b:h,menos:1,k:.008,f:cn([s*.050,.480,-.034],[s*.012,.585,-.030],.0050,.0040)});
    /* orelha: concha pontuda, aberta para a frente */const n=s>0?'orE':'orD',e=(w,y,z)=>[s*(.048+w)*k,1.975+dy+y*k,.955+z*k],A=cone(e(0,.0,0),e(.012,.075,.006),.027*k,.0325*k),B=cone(e(.012,.075,.006),e(.004,.168,.022),.0325*k,.0050*k);f(n,(x,y,z)=>min(A(x,y,z),B(x,y,z)),.025);L.push({b:n,menos:1,k:.008,f:ovo(e(.020,.082,.030),[.0165*k,.064*k,.021*k],[.10,s*.45,-s*.06])});}
  f(h,ov([0,.02,.055],[.050,.034,.026]),.04);};
const relevo=(x,y,z)=>{const pe=ss(.55,.35,y);return .0022*(vn(x*17+3,y*15,5)+vn(z*16,y*13+4,8)-1.)*(1-pe*.5)+.0012*(vn(x*60,y*44+z*52,9)-.5)+.0035*sin(z*46)*ss(.15,.21,abs(x))*ss(-.20,-.08,z)*ss(.27,.16,z)*ss(.82,.95,y)*ss(1.34,1.22,y);};
/* campo exato, para assentar correia onde a grade não chega */
const smin=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25;};
const exato=L=>{const P=L.filter(p=>!p.menos),N=L.filter(p=>p.menos);return(x,y,z)=>{let d=9;for(const p of P)d=d>8?p.f(x,y,z):smin(d,p.f(x,y,z),p.k||.1);for(const p of N)d=-smin(-d,p.f(x,y,z),p.k||.05);return d;};};
/* o tronco é uma forma só; aqui o peso dele se divide entre bacia, lomba e tórax conforme z */
const tronco=C=>{const I=C.ids,l=I.lomba;for(const b of C.bin.values())for(let i=0;i<b.n;i++)for(let c=0;c<4;c++)if(b.S[i*4+c]===l&&b.W[i*4+c]>0){const w=b.W[i*4+c],z=b.P[i*3+2],a=ss(-.22,-.50,z),t=ss(-.12,.16,z),m=1-a-t,ju=new Map();for(let q=0;q<4;q++)if(q!==c&&b.W[i*4+q]>0)ju.set(b.S[i*4+q],b.W[i*4+q]);const so=(k,v)=>v>0&&ju.set(k,(ju.get(k)||0)+v);so(I.bacia,w*a);so(l,w*m);so(I.torax,w*t);const r=[...ju].sort((x,y)=>y[1]-x[1]).slice(0,4),s=r.reduce((x,y)=>x+y[1],0);for(let q=0;q<4;q++){b.S[i*4+q]=r[q]?r[q][0]:0;b.W[i*4+q]=r[q]?r[q][1]/s:0;}break;}};
/* máscara do casco: vai por vértice, para a coroa sair lisa */const casco=t=>{const al=TIPOS[t].al;return(x,y,z)=>{if(y>.15)return 0;const c=z>0?.448:-.706;return ss(.004,-.004,y/al-.084-.24*(z-c));};};
export const faz=(M,t,{st=.0098,stc=.0060,arreio=1}={})=>{const T=TIPOS[t],C=new Corpo(ossos(t)),L=corpoL(T),r=C.esculpe({L,a:[-.40,-.02,-1.02],b:[.40,2.24,1.46],st,mole:.030,alcance:.16,relevo,calor:casco(t)});
  const dy=Y(1.2,T.al)-1.2,k=T.cab,F=exato(L);
  /* cabeça outra vez, com o dobro do detalhe, no mesmo campo */
  const n0=C.cesto('pelo').n,rc=C.esculpe({L:L.filter(p=>/^(cabeca|queixo|or.|n3|n2)$/.test(p.b)),a:[-.135,1.36+dy,.90],b:[.135,2.17+dy,1.42],st:stc,mole:.022,alcance:.13,relevo:(x,y,z)=>.0016*(vn(x*22,y*18+z*14,5)-.5)});
  /* na borda da caixa da cabeça o campo da grade acaba: ali a normal vem do campo exato */{const b=C.cesto('pelo'),e=.004;for(let i=n0;i<b.n;i++){const x=b.P[i*3],y=b.P[i*3+1],z=b.P[i*3+2];if(y<1.39+dy||z<.93){const g=[F(x+e,y,z)-F(x-e,y,z),F(x,y+e,z)-F(x,y-e,z),F(x,y,z+e)-F(x,y,z-e)],l=H(...g)||1;for(let c=0;c<3;c++)b.N[i*3+c]=g[c]/l;}}}
  for(const s of[1,-1]){const c=cab(s*.0760*k,.168*k,.026*k);C.peca('cabeca',o=>o.esfera('olho',c[0],c[1]+dy,c[2],.0225*k,{nu:20,nv:14,am:0}));}
  if(arreio)arreia(C,{t,T,L,F,campo:r.campo,campoC:rc.campo,dy,k,Y:y=>Y(y,T.al)});
  tronco(C);if(M){C.fecha(M);C.tri|=0;}C.tipo=t;return C;};
/* arquivo pronto, como na Névoa */
const gz=async(b,m)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new m('gzip'))).arrayBuffer());
export const pronto=async(M,t)=>{const C=new Corpo(ossos(t)),r=await fetch(new URL('pronto/'+t+'.bin',import.meta.url));if(!r.ok)throw Error(t+'.bin '+r.status);let b=new Uint8Array(await r.arrayBuffer());if(b[0]===31)b=await gz(b,DecompressionStream);const n=new DataView(b.buffer).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))),z=4+n,L=(A,[i,l])=>new A(b.slice(z+i,z+i+l*A.BYTES_PER_ELEMENT).buffer);C.tri=0;C.malhas=[];C.tipo=t;
  for(const p of h){const g=new THREE.BufferGeometry(),q=L(Uint16Array,p.P),P=new Float32Array(q.length);for(let i=0;i<q.length;i++)P[i]=p.mi[i%3]+q[i]*p.s;const c=L(Uint8Array,p.C),K=new Float32Array(c.length);for(let i=0;i<c.length;i++)K[i]=c[i]/255*(i%4?1:2);
    g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(L(Int8Array,p.N),3,true));g.setAttribute('skinIndex',new THREE.BufferAttribute(L(Uint8Array,p.S),4));g.setAttribute('skinWeight',new THREE.BufferAttribute(L(Uint8Array,p.W),4,true));g.setAttribute('aC',new THREE.BufferAttribute(K,4));g.setIndex(new THREE.BufferAttribute(L(Uint32Array,p.I),1));
    const m=new THREE.SkinnedMesh(g,M[p.mat]);m.name=p.mat;m.bind(C.esq,new THREE.Matrix4());m.frustumCulled=false;m.castShadow=m.receiveShadow=true;C.g.add(m);C.malhas.push(m);C.tri+=p.I[1]/3;}return C;};
/* ===== pose =====
   Giros em graus: b bacia, l lomba, t tórax, n1 n2 n3 pescoço, c cabeça, q queixo; oE oD orelhas; rb rabo. r = deslocamento da bacia.
   F[pata] = {p:[x,y,z] a partir do lugar de repouso, a: calcanhar levantado, s: quartela, k: joelho dobrado (só na frente), g: giro}.
   Na perna de trás soldra e jarrete dobram juntos: é o aparelho recíproco do cavalo, e é o que faz a passada parecer dele. */
const X0=V(1,0,0),E=a=>eul(a[0]*G,a[1]*G,a[2]*G),RX=g=>new THREE.Quaternion().setFromAxisAngle(X0,g*G);
const acha=(f,a,b,alvo)=>{/* f cresce→encolhe */for(let i=0;i<20;i++){const m=(a+b)/2;f(m)>alvo?a=m:b=m;}return(a+b)/2;};
export const poseC=(C,p)=>{C.zera();const R=n=>V(...C.def[n][1]),rb=R('bacia');C.raiz=V(...p.r).add(rb);const q=E(p.b);C.gira('bacia',q.clone());for(const[n,k]of[['lomba','l'],['torax','t'],['n1','n1'],['n2','n2'],['n3','n3'],['cabeca','c']]){q.multiply(E(p[k]));C.gira(n,q.clone());}
  C.gira('queixo',q.clone().multiply(RX(p.q||0)));for(const n of['oE','oD'])C.gira(n==='oE'?'orE':'orD',q.clone().multiply(E(p[n])));const z=C.rot.bacia.clone();for(let i=0;i<3;i++){z.multiply(E(p.rb[i]));C.gira('rabo'+i,z.clone());}
  let folga=0;const inv=C.rot.torax.clone();for(const n of PATAS){const f=p.F[n],tr=n[0]==='T',e=n[0]+n[1],cas=R('cas'+e),fet=R('qua'+e),cz=cas.z-.004*(tr?1:1),yw=eul(0,(f.g||0)*G,0),Q0=p.deita?C.rot[tr?'bacia':'torax'].clone():new THREE.Quaternion();Q0.multiply(yw);const Qh=Q0.clone().multiply(RX(f.a||0)),Qp=Q0.clone().multiply(RX((f.a||0)*.55+(f.s||0))),pz=(f.a||0)>0?.062:-.050,ch=V(cas.x+f.p[0],f.p[1],cz+f.p[2]),pv=V(0,0,pz);
    const K=ch.clone().add(pv.clone().applyQuaternion(Q0)).add(V(0,cas.y,cas.z-cz-pz).applyQuaternion(Qh)),W=K.clone().sub(cas.clone().sub(fet).applyQuaternion(Qp));
    const pai=C.rot[tr?'bacia':'torax'],Xw=X0.clone().applyQuaternion(pai);let v1,v2,v3,n1,n2,n3,S;const rx=(v,g)=>{const c=cos(g*G),s=sin(g*G);return V(v.x,v.y*c-v.z*s,v.y*s+v.z*c);};
    if(tr){n1='coxa'+n[1];n2='perna'+n[1];n3='canT'+n[1];const A=C.junta(n1);v1=R(n2).sub(R(n1));v2=R(n3).sub(R(n2));v3=fet.clone().sub(R(n3));S=d=>v1.clone().add(rx(v2,d)).add(rx(v3,-d*.06));const T=W.clone().sub(A),l=T.length(),d=acha(m=>S(m).length(),-26,100,l);folga=max(folga,l-S(d).length());const Q=leva(S(d),X0,T,Xw);C.gira(n1,Q);C.gira(n2,Q.clone().multiply(RX(d)));C.gira(n3,Q.clone().multiply(RX(-d*.06)));}
    else{n1='braco'+n[1];n2='anteF'+n[1];n3='canF'+n[1];const zl=clamp(f.p[2],-.7,.9);C.gira('esc'+n[1],pai.clone().multiply(RX(-zl*17)));const A=C.junta(n1),k=f.k||0;v1=R(n2).sub(R(n1));v2=R(n3).sub(R(n2));v3=fet.clone().sub(R(n3));S=d=>v1.clone().add(rx(v2,-d)).add(rx(v3,-d+k));const T=W.clone().sub(A),l=T.length(),d=acha(m=>S(m).length(),-42,95,l);folga=max(folga,l-S(d).length());const Q=leva(S(d),X0,T,Xw);C.gira(n1,Q);C.gira(n2,Q.clone().multiply(RX(-d)));C.gira(n3,Q.clone().multiply(RX(-d+k)));}
    C.gira('qua'+e,Qp);C.gira('cas'+e,Qh);}
  if(C.ids.estE!==undefined){const L=C.rot.lomba;for(const[n,s]of[['estE',1],['estD',-1]])C.gira(n,L.clone().multiply(E(p[n]||[0,0,0])));}
  C.aplica();return folga;};
