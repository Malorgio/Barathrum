/* ---------- V8.16l — O FIORDE DE HRAFNVIK ----------
   GERADO por ferramentas/hrafnvik.py a partir de previas/hrafnvik/concept/planta.js: não editar aqui.
   Corta o fiorde, a bancada da cidade e a serra no relevo da ilha. X corre ao longo do fiorde, Z+ é a água; alturas sobre a água. */
{
  const I=V8.ilha,H=V8.hrafnvik={baixo:null},AG=I.MAR,g0=groundH;
  H.baixo=(X,Z)=>{const[x,z]=P.mundo(X,Z);I.semFiorde=1;const h=g0(x,z)-AG;I.semFiorde=0;return h;};
  const P=H.P=(()=>{/* HRAFNVIK, fase 1: a única fonte das medidas.
   Eixos da cidade: X corre ao longo do fiorde, da saída para o fundo; Z+ é a água, Z- é a montanha.
   Alturas em metros sobre a água (no jogo, a água está em y = -6).
   No mapa: x = 1640 + .7071 (X - Z), z = -3100 + .7071 (X + Z). */
const O=[1640,-3100],K=Math.SQRT1_2,mundo=(X,Z)=>[O[0]+K*(X-Z),O[1]+K*(X+Z)],local=(x,z)=>[K*(x-O[0]+z-O[1]),K*(z-O[1]-x+O[0])];
const clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u);};
const h2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);};
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return(h2(i,j)*(1-u)+h2(i+1,j)*u)*(1-v)+(h2(i,j+1)*(1-u)+h2(i+1,j+1)*u)*v;};
const fbm=(x,y,o=4)=>{let a=.5,s=0,n=0;for(let i=0;i<o;i++){s+=a*noise(x,y);n+=a;x=x*2.03+17.1;y=y*2.03+9.2;a*=.5;}return s/n;};
const hoje=(X,Z)=>H.baixo(X,Z);
const FIO=[[-500,-330,95],[-440,-225,62],[-400,-150,36],[-365,-95,25],[-325,-45,25],[-270,5,32],[-205,45,44],[-130,60,50],[-40,71,56],[60,73,57],[140,58,50],[205,42,38],[250,26,22],[280,14,8]];
const FN=(()=>{const o=[];for(let i=0;i<FIO.length-1;i++){const a=FIO[Math.max(0,i-1)],b=FIO[i],c=FIO[i+1],d=FIO[Math.min(FIO.length-1,i+2)];for(let k=0;k<8;k++){const t=k/8,f=q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t);o.push([f(0),f(1),f(2)]);}}o.push(FIO[FIO.length-1]);return o;})();
const r=[0,0,0];/* distância à água (+ terra), lado (-1 = cidade), posição no eixo 0..1 */
const fio=(X,Z)=>{let m=1e9,l=0,t=0;for(let i=0;i<FN.length-1;i++){const a=FN[i],b=FN[i+1],ux=b[0]-a[0],uz=b[1]-a[1],q=clamp(((X-a[0])*ux+(Z-a[1])*uz)/(ux*ux+uz*uz),0,1),dx=X-a[0]-ux*q,dz=Z-a[1]-uz*q,d=Math.hypot(dx,dz)-mix(a[2],b[2],q);if(d<m){m=d;l=(ux*dz-uz*dx)<0?-1:1;t=(i+q)/(FN.length-1);}}r[0]=m;r[1]=l;r[2]=t;return r;};
const N={cais:2.1,rua:2.6,t1:8.6,t2:15.4,t3:22.4,stave:34,estaleiro:1.2,entrada:15};
const BT=[];const beira=X=>{const u=clamp(X+160,0,419.9),i=u|0;const f=k=>{if(BT[k]===undefined){const x=k-160;let a=70-(x>150?(x-150)*.42:0),b=a-75;for(let e=0;e<18;e++){const c=(a+b)/2;fio(x,c)[0]>0?b=c:a=c;}BT[k]=(a+b)/2;}return BT[k];};return mix(f(i),f(i+1),u-i);};
const STAVE={x:-96,z:-58,r:23,y:N.stave},QUEDA={x:127,z:-96,y:215},JARL={x:12,z:-85};
const CANAL=[[127,-97,23.4],[125.5,-84,21.5],[124,-71,21.0],[122.5,-63.5,13.9],[121,-50,13.3],[119.5,-42.5,6.5],[116,-28,6.2],[114.5,-22,6.0],[113.5,-17,2.5],[112,-5,1.9],[109.5,1,1.1]];
const canal=(X,Z)=>{let m=1e9,y=0;for(let i=0;i<CANAL.length-1;i++){const a=CANAL[i],b=CANAL[i+1],ux=b[0]-a[0],uz=b[1]-a[1],q=clamp(((X-a[0])*ux+(Z-a[1])*uz)/(ux*ux+uz*uz),0,1),d=Math.hypot(X-a[0]-ux*q,Z-a[1]-uz*q);if(d<m){m=d;y=mix(a[2],b[2],q);}}return[m,y];};
const y1=X=>N.t1+1.3*Math.sin(X/33+1)+.5*Math.sin(X/11),y2=X=>N.t2+1.5*Math.sin(X/41+2.4)+.4*Math.sin(X/13),y3=X=>N.t3+1.4*Math.sin(X/37)+.5*Math.sin(X/15+1),yr=X=>N.rua+.45*Math.sin(X/19)+.25*Math.sin(X/7.3+1);
const ESC=[[-36,20.6,30.6,1.3],[25,20.6,30.6,1.3],[63,20.6,30.6,1.3],[-3,47.6,55.4,1.05],[47,47.6,55.4,1.05],[93,47.6,55.4,1.05],[-28,70.2,77.6,1.05],[36,70.2,77.6,1.05],[70,70.2,77.6,1.05]];
const F={rua:[0,10],arm:[10,24],m1:[25,30],t1:[30,50],m2:[50,55],t2:[55,72],m3:[72,78],t3:[78,97],pe:[97,112]};
const caisY=X=>N.cais+.10*Math.sin(X*.11)+.04;/* piso do tabuado */
const onda=X=>3.4*Math.sin(X/27+2)+1.8*Math.sin(X/12.5);
const cidadeY=(X,q)=>{const o=onda(X),u=q-o*ss(16,30,q);let h=yr(X)+ss(9,14,q)*.5;h=mix(h,y1(X),ss(25,29.5,u));h=mix(h,y2(X),ss(50,54.5,u));h=mix(h,y3(X),ss(72,76.5,u));return h+ss(95,113,u)*7;};
const SERRA={topo:262};const crista=X=>SERRA.topo+16*Math.sin(X/70+1)+9*Math.sin(X/23);
function alt(X,Z){
 const b=hoje(X,Z);if(X<-520||X>420||Z<-330||Z>330)return b;
 const[d,l,t]=fio(X,Z);const perto_=ss(330,230,Math.hypot(Math.max(0,Math.abs(X+40)-260),Z*.9));
 const n1=fbm(X*.021+4,Z*.021+9,4)-.5,n2=fbm(X*.075,Z*.075+3,3)-.5;
 if(d<=0&&t>.02){const f=-Math.min(38,1.2+Math.pow(-d,1.15)*1.15)-n2*2;return Math.min(b,mix(f,b,ss(.10,.02,t)));}
 const wall=(e,top,W)=>{const u=clamp((e+n1*22+n2*7)/W,0,1),fr=u*5+n1*1.4,de=(Math.floor(fr)+ss(.25,.85,fr-Math.floor(fr))-n1*1.4)/5;return Math.max(.4,mix(u,clamp(de,0,1),.62)*top);};
 const rec=l<0?66*ss(-292,-215,X)*ss(-60,-120,X):0,prat=rec?Math.max(0,.9+d*.10+n2*3+n1*4):0;
 let h=b;const W0=l<0?46:52,lim=ss(.03,.12,t);
 if(d<150){let w=wall(Math.max(0,d-rec),Math.max(b,60),W0);if(rec)w=mix(Math.max(.5,prat),w,ss(rec*.8,rec+3,d));h=mix(b,Math.min(w,Math.max(b,3)),lim*ss(150,90,d));}
 const q=-(Z)+beira(X);
 const kx=ss(-190,-150,X)*ss(330,250,X);
 {const c=-172+10*Math.sin(X/60),w=Z<c?ss(-268,c,Z):1;const topo=(crista(X)+n1*46+n2*10)*kx*w;if(Z<c+8)h=Math.max(h,topo);}
 const kc=ss(-148,-128,X)*ss(232,200,X);if(l<0&&kx>0&&q>0&&Z>-182){
  const pe=108+7*Math.sin(X/31)-(X>150?ss(150,230,X)*30:0),c0=cidadeY(X,q);
  let c=X>138?mix(c0,mix(N.estaleiro+Math.max(0,q-3)*.075,N.entrada+ (q-46)*.12,ss(30,46,q)),ss(138,152,X)):c0;
  const sobe=wall(q-pe,crista(X)-20+n1*40,56);c=q>pe-10?Math.max(c,(cidadeY(X,Math.min(q,pe)))+sobe*ss(pe-10,pe+4,q)):c;
  h=mix(h,c,Math.min(1,kc*ss(0,1.2,q)));}
 if(q>17&&q<92&&l<0)for(const[X0,u0,u1]of ESC){const dx=Math.abs(X-X0);if(dx<2.3){const u=q-onda(X)*ss(16,30,q);if(u>u0-.5&&u<u1+.5){const f=v=>cidadeY(X0,v+onda(X0)*ss(16,30,v)),t=clamp((u-u0)/(u1-u0),0,1);h=mix(h,Math.min(h,mix(f(u0),f(u1),t)-.10),ss(2.3,1.5,dx));}}}
 {const qk=beira(X)-Z;if(l<0&&X>-84&&X<136&&qk>-3&&qk<9){const k=ss(-84,-77,X)*ss(136,130.5,X),m=caisY(X)-.12,a=qk<1.6?Math.min(h,m-.06):mix(m,h,ss(1.6,9,qk));h=mix(h,a,k);}}
 {const dx=X-STAVE.x,dz=(Z-STAVE.z)*.92,a=Math.atan2(dz,dx),R=STAVE.r+2.4*Math.sin(a*3+1)+1.6*Math.sin(a*5),e=Math.hypot(dx,dz)-R;if(e<30){const y=e<=0?STAVE.y+.25*Math.sin(X*.4)*Math.cos(Z*.35):STAVE.y-wall(e*1.55,STAVE.y+2,34);if(e<=0)h=y;else if(y>h)h=y;}}
 {const dx=X-STAVE.x,dz=Z-STAVE.z,d=Math.hypot(dx,dz);if(d<44&&d>14){const a=Math.atan2(dz,dx),t=(a-SUB.a0)/(SUB.a1-SUB.a0),k=ss(-.34,-.18,t)*ss(.93,.88,t);if(k>0){const s=subida(clamp(t,0,1)),e=d-s[4];if(e>-2.6)h=mix(h,Math.min(h,s[1]-.14-clamp((e-1.2)*.25,0,.2)),k*ss(-2.6,-1.5,e));}}}
 if(X>95&&X<140&&Z<2&&Z>-103){const[cd,cy]=canal(X,Z);h=mix(cy-.75,h,ss(1.1,2.1,cd));}
 {const[ed,ey]=estrada(X,Z);if(ed<26)h=mix(ey,h,ss(2.6,24,ed));}
 return h;}
const EST=[[196,-48,15.2],[232,-38,21],[262,-26,27.5],[294,-14,34],[308,-22,37.5],[316,-90,54],[323,-98,56.5],[331,-90,59],[334,-10,77],[341,-2,79.5],[349,-10,82],[352,-90,100],[359,-98,102.5],[367,-90,105],[370,-20,121],[377,-12,123.5],[385,-20,126],[390,-90,142]];
const estrada=(X,Z)=>{let m=1e9,y=0;for(let i=0;i<EST.length-1;i++){const a=EST[i],b=EST[i+1],ux=b[0]-a[0],uz=b[1]-a[1],q=clamp(((X-a[0])*ux+(Z-a[1])*uz)/(ux*ux+uz*uz),0,1),d=Math.hypot(X-a[0]-ux*q,Z-a[1]-uz*q);if(d<m){m=d;y=mix(a[2],b[2],q);}}return[m,y];};
const sol=h=>{const a=(h-5.7)/13*Math.PI,x=Math.cos(a),y=Math.max(Math.sin(a),-.35)*1.25,z=-.38,l=Math.hypot(x,y,z);return[K*(x+z)/l,y/l,K*(z-x)/l];};
const zu=(X,u)=>beira(X)-u-onda(X)*ss(16,30,u),ang=X=>-Math.atan((beira(X+6)-beira(X-6))/12);
const RAMPA={X0:-113,u0:24.8,X1:-74,u1:31,m:1.7};
let _r;const rampa=t=>{const R=RAMPA;_r||(_r=[alt(R.X0,zu(R.X0,R.u0))+.05,alt(R.X1,zu(R.X1,R.u1))+.1]);const X=mix(R.X0,R.X1,t);return[X,mix(_r[0],_r[1],ss(0,1,t)*.35+t*.65),zu(X,mix(R.u0,R.u1,t))];};
const SUB={a0:-.36,a1:1.0,m:1.3,y:21.28};
const subida=t=>{const c=STAVE,a=mix(SUB.a0,SUB.a1,t),R=c.r+3.4+Math.sin(a*3+1)*2.4+1.6*Math.sin(a*5)-ss(.86,1,t)*6;return[c.x+Math.cos(a)*R,mix(SUB.y,c.y+.1,Math.min(1,t/.9)),c.z+Math.sin(a)*R,a,R];};
const canalPontos=()=>{const C=CANAL,pp=[];for(let i=0;i<C.length-1;i++){const l=Math.hypot(C[i+1][0]-C[i][0],C[i+1][1]-C[i][1]),n=Math.ceil(l/.7);for(let k=0;k<n;k++){const t=k/n;pp.push([0,1,2].map(q=>mix(C[i][q],C[i+1][q],t)));}}pp.push(C[C.length-1]);return pp;};
const pontes=()=>{const pp=canalPontos();return[6,33,57.5,80.5].map(u=>{let bz=0,bx=0,m=9;for(let i=0;i<pp.length;i++){const e=Math.abs(pp[i][1]-(u===6?beira(pp[i][0])-6:zu(pp[i][0],u)));if(e<m){m=e;bz=pp[i][1];bx=pp[i][0];}}return[bx,Math.max(alt(bx-2.6,bz),alt(bx+2.6,bz))+.12,bz];});};
  return{alt,O,K,mundo,local,clamp,mix,ss,noise,fbm,hoje,FIO,fio,N,beira,STAVE,QUEDA,JARL,CANAL,canal,y1,y2,y3,yr,ESC,F,caisY,onda,SERRA,crista,EST,estrada,sol,zu,ang,RAMPA,rampa,SUB,subida,canalPontos,pontes,FN};})();
  /* o corte é caro por ponto: guardado em ladrilhos de 32 por 32, um ponto por metro */
  const X0=-520,X1=420,Z0=-330,Z1=330,N=32,LA=new Map(),lad=(a,b)=>{const k=a*64+b;let t=LA.get(k);if(!t){t=new Float32Array((N+1)*(N+1));for(let j=0;j<=N;j++)for(let i=0;i<=N;i++)t[j*(N+1)+i]=P.alt(X0+a*N+i,Z0+b*N+j);LA.set(k,t);}return t;};
  const alt=H.alt=(X,Z)=>{const u=X-X0,v=Z-Z0,a=u/N|0,b=v/N|0,t=lad(a,b),p=u-a*N,q=v-b*N,i=p|0,j=q|0,f=p-i,g=q-j,k=j*(N+1)+i;return(t[k]*(1-f)+t[k+1]*f)*(1-g)+(t[k+N+1]*(1-f)+t[k+N+2]*f)*g;};
  const den=(X,Z)=>X>X0&&X<X1&&Z>Z0&&Z<Z1,perto=(x,z)=>Math.abs(x-P.O[0])<720&&Math.abs(z-P.O[1])<720;
  H.dentro=(x,z)=>{if(!perto(x,z))return false;const[X,Z]=P.local(x,z);return den(X,Z);};
  /* distância à água do fiorde, com sinal; longe dele, 1e9. A costa da ilha (16j) pergunta aqui */
  I.fiorde=(x,z)=>{if(I.semFiorde||!perto(x,z))return 1e9;const[X,Z]=P.local(x,z);if(!den(X,Z))return 1e9;const f=P.fio(X,Z);return f[0]<60&&f[2]>.02?f[0]:1e9;};
  groundH=(x,z)=>{if(!perto(x,z))return g0(x,z);const[X,Z]=P.local(x,z);return den(X,Z)?alt(X,Z)+AG:g0(x,z);};
  /* a cidade: nada nasce na bancada, na água nem na estrada */
  H.cidade=(x,z,m=0)=>{if(!perto(x,z))return false;const[X,Z]=P.local(x,z);if(!den(X,Z))return false;const q=P.beira(X)-Z;return P.fio(X,Z)[0]<3+m||X>-155-m&&X<238+m&&q>-1&&q<116+m||P.estrada(X,Z)[0]<5+m;};
  V8.hraJ=V8.hraJ||{value:0};
  /* a malha de longe passa por baixo do chão da cidade, que tem o seu próprio nível de longe */
  {const c=I.chaoDe;I.chaoDe=(x,z,st,longe)=>{const h=c(x,z,st);if(!longe||!perto(x,z))return h;const[X,Z]=P.local(x,z);return X>-160&&X<264&&Z>-196&&Z<28?h-14:h;};}
  /* no paredão a pique nada se segura: mato e pedra ali ficavam no ar quando vistos de longe */
  const pique=(x,z)=>H.dentro(x,z)&&Math.hypot(groundH(x+3,z)-groundH(x-3,z),groundH(x,z+3)-groundH(x,z-3))>5.4;
  I.cidade=(x,z)=>H.cidade(x,z,5);
  {const l=I.livre,b=I.bosque;I.livre=(x,z)=>!H.cidade(x,z,2)&&!pique(x,z)&&l(x,z);I.bosque=(x,z)=>H.cidade(x,z,1)||pique(x,z)?0:b(x,z);}
}
