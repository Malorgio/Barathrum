/* LUMIA — a obra. x para leste, z para o sul, y para cima, metros; o zero é o eixo da haste, no nível da praça.
   As medidas de P saem da planta de Felipe; o resto se apoia nelas. Fora do jogo: só a prévia usa este arquivo. */
export const P={
  disco:60,anel:4,aneis:[16,32,46,56],raios:24,laje:1.2,
  templo:{x:0,z:-22.5,r:16,h:26,parede:1.8,porta:5,janelas:[35,70,110,145,215,250,290,325]},
  torres:[{x:-32,z:-22.5,lado:-1},{x:32,z:-22.5,lado:1}],torre:{r:8,h:17,parede:1.4},
  /* por dentro: raio do anel de colunas, lado do plinto, raio do octógono, altura das arandelas */nave:{anel:11.35,plinto:1.72,octo:2.35,luz:4.3},
  /* torre oeste: metros a partir do eixo dela, x leste, z sul. A planta põe o centro da escada em 4,13 e 4,21: com 3,9 m de diâmetro furaria a parede; veio 60 cm para dentro */
  oeste:{piso2:6.9,mesa:[6.05,2.35],tampo:1.40,caderno:[-.62,.12,-.22],vela:[-1.62,1.80,-.22],janela:157.5,estante:{apotema:6.5,passo:18,vaos:[-90,-72,-54,-36,-18,0,18,36,54,72]},
    escada:{x:3.73,z:3.80,r:1.95,passos:35,a0:265,giro:380,nicho:[120.9,150.1],arco:[77.3,192.7],furo:[245,425]},cadeiras:[[.35,1.62,.12],[-1.9,1.75,-.35],[2.2,-1.7,2.9]],tapete:[-.1,2.35,3.7,1.9],arca:[-.75,4.75,.25],armario:175},
  /* torre leste: a planta abre 3,1 m no lado de fora, e é a varanda; a porta fica na colunata. A escada é a da oeste girada meia volta. O cântaro foi 25 cm para leste, para a escada passar */
  leste:{piso2:6.9,vao:3.1,ys:3.15,cantaro:[.25,-3.0],degrau:2.05,agua:1.15,sino:[0,4.25],boca:1.8,peanha:2.0,
    baias:[0,22.5,45,135,157.5,180,202.5,225,247.5],colunas:[11.25,33.75,56.25,123.75,146.25,168.75,191.25,213.75,236.25,258.75],
    tochas:[11.25,33.75,56.25,123.75,146.25,168.75,213.75,236.25,258.75,281.25,343],braseiros:[[35,5.05],[145,5.05]]},
  /* nível -1: raios medidos na planta (4,32 px por metro). Altura da imposta e do fecho saem do corte: o disco acaba em -1,2 */
  galeria:{piso:-7,poco:23.1,aneis:[32.4,41.65],raio:48,imposta:-4.0,fecho:-1.65,candeias:44.9,candeia:[-3.95,-4.45],vao:8.7,janela:54.6,sobe:1.4,degraus:8,
    escada:{x:8.1,largo:3,sobe:{x:0,largo:2.18,n:32,h:.21875,p:.26,z0:41.32},desce:{n:20,h:.175,p:.34,z0:38.8,fundo:25.1}}},
  /* nível -2: disco, anel, cisterna, depósitos e escada medidos na planta (5,76 px por metro) */
  cisterna:{piso:-14,raio:36,anel:31.2,arco:25.5,poco:22.4,imposta:-10.9,fecho:-7.7,vao:4.7,nave:11.25,vaoN:8.5,zc:-14.4,a:15.2,b:9.4,nivel:-14.12,janela:{w:7,ys:-11.35,piso:-13.1,meia:5.2},
    dep:{x0:4.9,x1:22.7,z0:3.1,z1:16.7,e:.5,topo:-9.0,vao:2.6,porta:10.4},escada:{x:0,z:24.65,r:3.5,n:20,topo:-10.5,giro:200,pa:[104,160],pat:[1.2,4.87,26.95,29.75],porta:28.55}},
  /* nível -3: disco, círculo e pilares medidos na planta (9,41 px por metro). Janelas e arandelas vêm da imagem */
  camara:{piso:-21,raio:22,prumo:-19,teto:-14.4,circulo:6.85,borda:1.8,fundo:-22.05,furo:1.0,escada:[97,112],laje:236,pilares:{r:13.2,base:3.5,topo:-16.9,angulos:[30,90,150,210,270,330]},
    luz:{y:-18.55,sai:.42},janelas:[-30,0],janela:{w:1.7,yb:-17.75,ys:-16.65,fundo:6.2,sobe:3.0}},
  colunata:{x0:16,x1:24,larg:6},
  pinheiros:[-43,43].flatMap(x=>[-34.3,-24.1,-13.9,-3.7,6.4,16.6].map(z=>[x,z])),
  /* doze no anel de 51 m; o do sul cai no meio da chegada e foi para a beira dela, no mesmo anel */
  lampioes:Array.from({length:12},(_,i)=>{const a=(i===6?173.2:i*30)*Math.PI/180;return[51*Math.sin(a),-51*Math.cos(a)];}),
  chegada:{x:0,z:51,lado:10},profeta:{x:0,z:37.1},tampa:{x:0,z0:33,z1:35.8,vao:1.7,labio:.12},
  niveis:[{y0:-1.2,y1:-7,r0:57.15,r1:48},{y0:-7,y1:-14,r0:44.3,r1:36},{y0:-14,y1:-21,r0:28.5,r1:22},{y0:-21,y1:-28,r0:13.4,r1:3.6}],
  base:.6};
const PI=Math.PI,TAU=PI*2,G=PI/180,{sin,cos,hypot,max,min,abs,floor,ceil,round,sqrt}=Math;
const mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>max(a,min(b,x)),ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
export const semente=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};

export function erguer(THREE){
  const MT={},COL=[],LUZ=[],CHAMA=[],FAIXA={};let tag=null,uo=0;
  const monte=m=>MT[m]||(MT[m]={p:[],n:[],u:[],c:[],i:[]});
  const marca=(nome,f)=>{const ant=tag;tag=nome;const a={};for(const m in MT)a[m]=MT[m].p.length;f();const L=FAIXA[nome]||(FAIXA[nome]=[]);for(const m in MT)if(MT[m].p.length>(a[m]||0))L.push([m,a[m]||0,MT[m].p.length]);tag=ant;};
  /* ---- dois referenciais: reto, e em volta de um círculo. u ao longo, z para fora ---- */
  class Reta{constructor(x,z,a=0){this.x=x;this.z=z;this.c=cos(a);this.s=sin(a);this.du=99;}P(u,y,w){return[this.x+u*this.c+w*this.s,y,this.z+u*this.s-w*this.c];}D(u,a,b,c){return[a*this.c+c*this.s,b,a*this.s-c*this.c];}}
  class Volta{constructor(x,z,R,a=0){this.x=x;this.z=z;this.R=R;this.a=a;this.du=max(.35,R*.055);this.curva=1;}P(u,y,w){const a=this.a+u/this.R,r=this.R+w;return[this.x+r*sin(a),y,this.z-r*cos(a)];}D(u,p,q,r){const a=this.a+u/this.R;return[p*cos(a)+r*sin(a),q,p*sin(a)-r*cos(a)];}}
  const vert=(m,p,n,u,v,c)=>{m.p.push(p[0],p[1],p[2]);m.n.push(n[0],n[1],n[2]);m.u.push(u+uo,v);m.c.push(c,c,c);};
  /* quadrilátero em coordenadas do referencial; h = para onde olha */
  const quad=(F,mat,A,B,C,D,h,ton=1,uv=null)=>{const m=monte(mat),b=m.p.length/3,Q=[A,B,C,D],W=Q.map(q=>F.P(q[0],q[1],q[2])),a=W[0],e=[W[1][0]-a[0],W[1][1]-a[1],W[1][2]-a[2]],f=[W[2][0]-a[0],W[2][1]-a[1],W[2][2]-a[2]],g=[W[3][0]-a[0],W[3][1]-a[1],W[3][2]-a[2]];
    let n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]],l=hypot(...n);if(l<1e-7){n=[f[1]*g[2]-f[2]*g[1],f[2]*g[0]-f[0]*g[2],f[0]*g[1]-f[1]*g[0]];l=hypot(...n);if(l<1e-9)return;}const H=F.D((A[0]+C[0])/2,...h),s=n[0]*H[0]+n[1]*H[1]+n[2]*H[2]<0?-1:1;n=n.map(x=>x*s/l);
    const liso=F.curva&&!h[0]&&!h[1],pl=abs(h[1])>.72,la=abs(h[0])>.72;Q.forEach((q,i)=>{const N=liso?F.D(q[0],...h):n,T=uv?uv[i]:pl?[q[0],q[2]]:la?[q[2],q[1]]:[q[0],q[1]];vert(m,W[i],N,T[0],T[1],typeof ton==='function'?ton(q):ton);});s<0?m.i.push(b,b+2,b+1,b,b+3,b+2):m.i.push(b,b+1,b+2,b,b+2,b+3);};
  /* pano liso, partido para a curva e para a sombra assada */
  const pano=(F,mat,u0,u1,y0,y1,z,s=1,ton=1,dy=1.1)=>{if(u1-u0<1e-3||y1-y0<1e-3)return;const U=F.curva?max(1,ceil((u1-u0)/F.du)):max(1,ceil((u1-u0)/1.6)),V=max(1,ceil((y1-y0)/dy));for(let j=0;j<V;j++)for(let i=0;i<U;i++){const a=mix(u0,u1,i/U),b=mix(u0,u1,(i+1)/U),c=mix(y0,y1,j/V),d=mix(y0,y1,(j+1)/V);quad(F,mat,[a,c,z],[b,c,z],[b,d,z],[a,d,z],[0,0,s],ton);}};
  /* perfil [[z,y]...] corrido ao longo de u: cornija, degrau, friso */
  const corre=(F,mat,u0,u1,pf,ton=1,du)=>{const U=max(1,ceil((u1-u0)/(du||F.du))),sg=pf[pf.length-1][1]-pf[0][1]<-.01?-1:1;/* perfil que desce tem o lado de fora trocado */let s=0;const S=[0];for(let j=1;j<pf.length;j++)S.push(s+=hypot(pf[j][0]-pf[j-1][0],pf[j][1]-pf[j-1][1]));for(let j=1;j<pf.length;j++){const[za,ya]=pf[j-1],[zb,yb]=pf[j],l=S[j]-S[j-1];if(l<1e-5)continue;const h=[0,-sg*(zb-za)/l,sg*(yb-ya)/l];const k=typeof ton==='function'?ton(j):ton;for(let i=0;i<U;i++){const a=mix(u0,u1,i/U),b=mix(u0,u1,(i+1)/U);quad(F,mat,[a,ya,za],[b,ya,za],[b,yb,zb],[a,yb,zb],h,k,[[a,S[j-1]],[b,S[j-1]],[b,S[j]],[a,S[j]]]);}}};
  /* parede com vão em arco. yb = peitoril; prof = fundo do vão; fundo = matéria do que se vê lá atrás (null = aberto) */
  const vao=(F,mat,u0,u1,y0,y1,z,{cx=(u0+u1)/2,w=1.2,yb=y0,ys,ponta=0,prof=.5,fundo=null,intra=null,N=10,ton=1,volta=0})=>{const r=w/2,R=r*(1+ponta),al=t=>{const a=abs(t)*r;return ys+(ponta?sqrt(max(0,R*R-(a+R-r)**2)):sqrt(max(0,r*r-a*a)));},T=[];for(let i=0;i<=N;i++)T.push(-cos(PI*i/N));const I=intra||mat,zb=z-prof;
    pano(F,mat,u0,cx-r,y0,y1,z,1,ton);pano(F,mat,cx+r,u1,y0,y1,z,1,ton);if(yb>y0)pano(F,mat,cx-r,cx+r,y0,yb,z,1,ton);
    for(let i=0;i<N;i++){const a=cx+T[i]*r,b=cx+T[i+1]*r,ya=al(T[i]),yc=al(T[i+1]);const m=[(ya+y1)/2,(yc+y1)/2];quad(F,mat,[a,ya,z],[b,yc,z],[b,m[1],z],[a,m[0],z],[0,0,1],ton);quad(F,mat,[a,m[0],z],[b,m[1],z],[b,y1,z],[a,y1,z],[0,0,1],ton);
      const dy=yc-ya,dx=b-a,l=hypot(dx,dy)||1;quad(F,I,[a,ya,zb],[b,yc,zb],[b,yc,z],[a,ya,z],[dy/l,-dx/l,0],ton*.95,[[i*.2,0],[i*.2+.2,0],[i*.2+.2,prof],[i*.2,prof]]);if(fundo)quad(F,fundo,[a,yb,zb],[b,yb,zb],[b,yc,zb],[a,ya,zb],[0,0,1],ton*.9);}
    for(const s of[-1,1]){const V=max(1,ceil((ys-yb)/1.1));for(let j=0;j<V;j++){const c=mix(yb,ys,j/V),d=mix(yb,ys,(j+1)/V);quad(F,I,[cx+s*r,c,zb],[cx+s*r,c,z],[cx+s*r,d,z],[cx+s*r,d,zb],[-s,0,0],ton*.95);}}
    if(yb>y0||fundo)quad(F,I,[cx-r,yb,zb],[cx+r,yb,zb],[cx+r,yb,z],[cx-r,yb,z],[0,1,0],ton*.95);
    if(volta){/* o outro lado da parede, quando se vê */pano(F,mat,u0,cx-r,y0,y1,zb,-1,ton);pano(F,mat,cx+r,u1,y0,y1,zb,-1,ton);if(yb>y0)pano(F,mat,cx-r,cx+r,y0,yb,zb,-1,ton);for(let i=0;i<N;i++){const a=cx+T[i]*r,b=cx+T[i+1]*r;quad(F,mat,[a,al(T[i]),zb],[b,al(T[i+1]),zb],[b,y1,zb],[a,y1,zb],[0,0,-1],ton);}}};
  /* arquivolta: faixa em relevo em volta do arco, com fecho */
  const arq=(F,mat,cx,ys,r,z,{l=.26,e=.09,N=14,ponta=0,fecho=1,desce=0,ton=1.04}={})=>{const R=r*(1+ponta),pt=(k,o)=>{/* ângulo k 0..1 da esquerda à direita, afastado o do arco */const t=-cos(PI*k),a=abs(t)*r;if(!ponta){const g=PI*(1-k);return[cx+(r+o)*cos(g),ys+(r+o)*sin(g)];}const q=ys+sqrt(max(0,R*R-(a+R-r)**2)),nx=(a+R-r)*(t<0?-1:1),ny=q-ys,L=hypot(nx,ny)||1;return[cx+t*r+nx/L*o,q+ny/L*o];};
    const A=[[0,0,e*.75],[l*.42,e*.75,e*.75],[l*.42,e*.75,e*1.25],[l*.82,e*1.25,e*1.25],[l,e*.55,0]];
    const T=[[0,0],[0,e*.75],[l*.45,e*.75],[l*.45,e*1.25],[l*.85,e*1.25],[l,e*.5],[l,0]];for(let i=0;i<N;i++){const k0=i/N,k1=(i+1)/N;for(let j=1;j<T.length;j++){const[oa,za]=T[j-1],[ob,zb]=T[j],a=pt(k0,oa),b=pt(k1,oa),c=pt(k1,ob),d=pt(k0,ob),mx=(a[0]+c[0])/2-cx,my=(a[1]+c[1])/2-ys,L=hypot(mx,my)||1,dz=zb-za,dr=ob-oa,l2=hypot(dz,dr)||1;quad(F,mat,[a[0],a[1],z+za],[b[0],b[1],z+za],[c[0],c[1],z+zb],[d[0],d[1],z+zb],[-dz/l2*mx/L*1.0,-dz/l2*my/L,dr/l2+.001],ton*(.94+.12*((i*7%5)/4)),[[k0*4*r,oa],[k1*4*r,oa],[k1*4*r,ob],[k0*4*r,ob]]);}}
    if(desce>0)for(const s of[-1,1])prisma(F,mat,cx+s*(r+l/2),z+e*.4,[[0,ys-desce],[0,ys]],l*.92,e*.9,ton);
    if(fecho)prisma(F,mat,cx,z+e*.8,[[-.03,ys+R*(ponta?1.02:1)-(ponta?.12:.06)],[.05,ys+r*(1+ponta*.4)+l+.12]],.24,e*2.2,ton);};
  /* prisma de seção retangular com perfil: base, capital, pilar, consolo */
  const prisma=(F,mat,u,z,pf,wu,wz,ton=1,tampa=3)=>{for(let j=1;j<pf.length;j++){const[oa,ya]=pf[j-1],[ob,yb]=pf[j],ha=[wu/2+oa,wz/2+oa],hb=[wu/2+ob,wz/2+ob],V=max(1,ceil(abs(yb-ya)/1.3)),dy=yb-ya,dr=ob-oa,l=hypot(dy,dr)||1;for(let v=0;v<V;v++){const t0=v/V,t1=(v+1)/V,a=[mix(ha[0],hb[0],t0),mix(ha[1],hb[1],t0)],b=[mix(ha[0],hb[0],t1),mix(ha[1],hb[1],t1)],c=mix(ya,yb,t0),d=mix(ya,yb,t1);
      for(const s of[-1,1]){quad(F,mat,[u-a[0],c,z+s*a[1]],[u+a[0],c,z+s*a[1]],[u+b[0],d,z+s*b[1]],[u-b[0],d,z+s*b[1]],[0,-dr/l,s*dy/l+s*1e-4],ton);quad(F,mat,[u+s*a[0],c,z-a[1]],[u+s*a[0],c,z+a[1]],[u+s*b[0],d,z+b[1]],[u+s*b[0],d,z-b[1]],[s*dy/l+s*1e-4,-dr/l,0],ton);}}}
    const tp=(q,s)=>{const[o,y]=q,a=wu/2+o,b=wz/2+o;quad(F,mat,[u-a,y,z-b],[u+a,y,z-b],[u+a,y,z+b],[u-a,y,z+b],[0,s,0],ton);};if(tampa&1)tp(pf[pf.length-1],1);if(tampa&2)tp(pf[0],-1);};
  /* torno em volta de um eixo vertical: pf [[r,y]...]; canto com mais de 40 graus fica vivo */
  const torno=(x,z,mat,pf,N=16,{ton=1,a0=0,a1=TAU,uv=null,arr=.75,can=0,face=0}={})=>{if(face){for(let i=0;i<N;i++){const A=[i,i+1].map(k=>(k+.5)/N*TAU),h=(i+1)/N*TAU,o={P:(u,y,r)=>[x+r*sin(A[u]),y,z-r*cos(A[u])],D:(u,a,b,c)=>[c*sin(h),b,-c*cos(h)]};for(let j=1;j<pf.length;j++){const[ra,ya]=pf[j-1],[rb,yb]=pf[j],l=hypot(rb-ra,yb-ya)||1,w=TAU/N;quad(o,mat,[0,ya,ra],[1,ya,ra],[1,yb,rb],[0,yb,rb],[0,-(rb-ra)/l,(yb-ya)/l],ton,[[i*w*ra,ya],[(i+1)*w*ra,ya],[(i+1)*w*ra,yb+j*.2],[i*w*ra,yb+j*.2]]);}}return;}const m=monte(mat),n=[];for(let j=1;j<pf.length;j++){const a=pf[j-1],b=pf[j],l=hypot(b[0]-a[0],b[1]-a[1])||1;n.push([(b[1]-a[1])/l,-(b[0]-a[0])/l,l]);}let s=0;const giro=((x*13.7+z*7.1)%1+1)%1;
    for(let j=0;j<n.length;j++){const E=q=>{const k=n[q];return k&&k[0]*n[j][0]+k[1]*n[j][1]>arr?k:n[j];},na=[n[j][0]+E(j-1)[0],n[j][1]+E(j-1)[1]],nb=[n[j][0]+E(j+1)[0],n[j][1]+E(j+1)[1]],b=m.p.length/3;for(const[q,k,t]of[[pf[j],na,s],[pf[j+1],nb,s+n[j][2]]]){const l=hypot(k[0],k[1])||1;for(let i=0;i<=N;i++){const a=mix(a0,a1,i/N),f=can&&i%2?1-can:1,r=q[0]*f,S=sin(a),C=cos(a);vert(m,[x+r*S,q[1],z-r*C],[k[0]/l*S,k[1]/l,-k[0]/l*C],uv?i/N*uv:a*max(.15,(pf[j][0]+pf[j+1][0])/2)+giro,uv?t:q[1]+giro*3,typeof ton==='function'?ton(q[1]):ton);}}
      for(let i=0;i<N;i++){const p=b+i,q=p+N+1;m.i.push(p,q+1,p+1,p,q,q+1);}s+=n[j][2];}};
  /* vara por uma linha de pontos (mundo) */
  const vara=(mat,L,r,N=5,ton=1)=>{const m=monte(mat),b=m.p.length/3;let s=0,X=null;for(let j=0;j<L.length;j++){const a=L[max(0,j-1)],c=L[min(L.length-1,j+1)],t=new THREE.Vector3(c[0]-a[0],c[1]-a[1],c[2]-a[2]).normalize();X=X?X.addScaledVector(t,-X.dot(t)).normalize():new THREE.Vector3(abs(t.y)>.9?1:0,abs(t.y)>.9?0:1,0).cross(t).normalize();const Y=t.clone().cross(X),R=typeof r==='function'?r(j/(L.length-1)):r;if(j)s+=hypot(L[j][0]-L[j-1][0],L[j][1]-L[j-1][1],L[j][2]-L[j-1][2]);for(let i=0;i<=N;i++){const g=i/N*TAU,n=X.clone().multiplyScalar(cos(g)).addScaledVector(Y,sin(g));vert(m,[L[j][0]+n.x*R,L[j][1]+n.y*R,L[j][2]+n.z*R],[n.x,n.y,n.z],i/N*.4,s,ton);}}
    for(let j=0;j<L.length-1;j++)for(let i=0;i<N;i++){const p=b+j*(N+1)+i,q=p+N+1;m.i.push(p,p+1,q+1,p,q+1,q);}};
  const linha=(a,b,n=1)=>Array.from({length:n+1},(_,i)=>[mix(a[0],b[0],i/n),mix(a[1],b[1],i/n),mix(a[2],b[2],i/n)]);
  /* coluna: plinto, toro, fuste com barriga e gola, capital de folhas simples */
  const coluna=(F,u,z,y0,y1,r,{mat='talha',N=14,plinto=1,ton=1}={})=>{const[x,,w]=F.P(u,0,z),h=y1-y0,q=r*1.42;if(plinto)prisma(F,mat,u,z,[[0,y0],[0,y0+r*.42]],q*2,q*2,ton);const b=y0+(plinto?r*.42:0),c=y1-r*2.2;
    torno(x,w,mat,[[q*.98,b],[q,b+r*.14],[q*.97,b+r*.30],[r*1.12,b+r*.40],[r*1.16,b+r*.52],[r*1.26,b+r*.62],[r*1.22,b+r*.76],[r*1.02,b+r*.9],[r,b+r*1.2],[r*1.02,mix(b,c,.35)],[r*.95,mix(b,c,.75)],[r*.87,c-r*.12],[r*1.02,c-r*.08],[r*1.02,c+r*.06],[r*.88,c+r*.12]],N,{ton});
    torno(x,w,mat,[[r*.88,c+r*.12],[r*.93,c+r*.6],[r*1.10,c+r*1.15],[r*1.38,c+r*1.62],[r*1.30,c+r*1.70]],N,{ton});if(r>.16)for(let i=0;i<8;i++){const a=i*PI/4+PI/8;for(const[k,e]of[[.0,1.02],[.55,1.0]]){const g=a+(k?PI/8:0),R=t=>r*mix(.95,1.32*e,t*t),y=t=>c+r*(.15+k+t*.85),f=(t,d)=>[x+R(t)*sin(g+d),y(t),w-R(t)*cos(g+d)];const L=[0,.35,.7,1].map(t=>f(t,0));L.push([x+R(1)*1.16*sin(g),y(1)-r*.10,w-R(1)*1.16*cos(g)]);vara(mat,L,t=>r*.17*(1-.45*abs(t-.4)),4,ton);}}
    prisma(F,mat,u,z,[[-.02,y1-r*.5],[r*.10,y1-r*.32],[r*.10,y1]],q*1.96,q*1.96,ton);};
  const balaustre=(F,u,z,y,h,mat='talha')=>{const[x,,w]=F.P(u,0,z),k=h/1;torno(x,w,mat,[[.085,y],[.085,y+.08*k],[.05,y+.13*k],[.10,y+.34*k],[.085,y+.46*k],[.04,y+.66*k],[.055,y+.74*k],[.045,y+.80*k],[.085,y+.90*k],[.085,y+h]],7);};
  const fila=(u0,u1,passo,f)=>{const n=max(1,round((u1-u0)/passo));for(let i=0;i<n;i++)f(mix(u0,u1,(i+.5)/n),i,(u1-u0)/n);};
  /* entablamento: arquitrave, friso, dentículos, cimalha. y0 a y1; sai s para fora */
  const entabl=(F,u0,u1,y0,y1,s=.55,{dent=.34,cons=0,z=0}={})=>{const h=y1-y0,Y=t=>y0+h*t;corre(F,'talha',u0,u1,[[z-.05,y0],[z+.10,y0],[z+.10,Y(.13)],[z+.15,Y(.135)],[z+.15,Y(.26)],[z+.22,Y(.29)],[z+.22,Y(.32)],[z+.08,Y(.34)],[z+.08,Y(.56)],[z+.15,Y(.59)],[z+.15,Y(.72)],[z+s*.62,Y(.745)],[z+s*.72,Y(.80)],[z+s*.92,Y(.81)],[z+s*.92,Y(.90)],[z+s,Y(.95)],[z+s*1.02,y1],[z-.3,y1+.04]]);
    fila(u0,u1,dent,(u,i,p)=>prisma(F,'talha',u,z+.15+s*.18,[[0,Y(.60)],[0,Y(.735)]],p*.56,s*.36,.96,2));if(cons)fila(u0,u1,cons,(u,i,p)=>{prisma(F,'talha',u,z+.13,[[0,Y(.36)],[.02,Y(.54)]],p*.30,.16,1.05,0);});};
  /* degraus em volta */
  const degraus=(x,z,R,n,h,t,y0=0)=>{for(let i=0;i<n;i++){const r=R+t*(n-1-i),F=new Volta(x,z,r);corre(F,'lajeado',0,TAU*r,[[0,y0+i*h-(i?0:.05)],[0,y0+(i+1)*h-.03],[-.03,y0+(i+1)*h],[-t-.06,y0+(i+1)*h]],j=>1);}};
  const cupula=(x,z,R,y0,H,{gomos=24,N=96,exp=.92,dentro=0}={})=>{const pf=[],K=22;for(let k=0;k<=K;k++){const t=k/K*PI/2,c=cos(t);pf.push([max(.02,R*c**exp),y0+H*sin(t)**1.02]);}torno(x,z,'cobre',pf,N,{uv:gomos*4,arr:.3});
    for(let g=0;g<gomos*2;g++){const a=(g/gomos/2)*TAU,big=g%2===0,w=big?.13:.05,e=big?.17:.06,m=monte('cobre'),b=m.p.length/3,fim=big?K:K-4;for(let k=0;k<=fim;k++){const[r,y]=pf[k],[r2,y2]=pf[min(K,k+1)],[r1,y1]=pf[max(0,k-1)],l=hypot(r2-r1,y2-y1)||1,nr=(y2-y1)/l,ny=-(r2-r1)/l,wk=w*(.35+.65*min(1,r/R*1.5)),C=cos(a),S=sin(a);for(const[d,o,nx]of[[-1,-.02,-.9],[-.55,1,-.35],[.55,1,.35],[1,-.02,.9]]){const rr=r+nr*e*o,yy=y+ny*e*o;vert(m,[x+rr*S+d*wk*C,yy,z-rr*C+d*wk*S],[nr*S*.8+nx*C,ny*.8,-nr*C*.8+nx*S],g*2+d*.1,k*.6,1.12);}}for(let k=0;k<fim;k++)for(let i=0;i<3;i++){const p=b+k*4+i,q=p+4;m.i.push(p,q+1,p+1,p,q,q+1);}}
    if(dentro){const pd=pf.map(([r,y])=>[max(.01,r-.5),y-.45]).reverse();torno(x,z,'liso',pd.map(q=>q),48,{ton:.8});}};
  const agulha=(x,z,y,h,k=1)=>{const Y=t=>y+h*t;torno(x,z,'bronze',[[1.05*k,Y(-.02)],[1.0*k,Y(.02)],[.62*k,Y(.05)],[.42*k,Y(.10)],[.56*k,Y(.13)],[.58*k,Y(.16)],[.30*k,Y(.20)],[.20*k,Y(.27)],[.34*k,Y(.31)],[.40*k,Y(.345)],[.34*k,Y(.38)],[.16*k,Y(.42)],[.13*k,Y(.50)],[.22*k,Y(.53)],[.24*k,Y(.555)],[.12*k,Y(.59)],[.07*k,Y(.75)],[.035*k,Y(.9)],[.005,Y(1)]],14);};
  const ouro=(F,u0,u1,y,z,h=.10)=>corre(F,'ouro',u0,u1,[[z-.03,y],[z+.05,y],[z+.07,y+h*.5],[z+.05,y+h],[z-.03,y+h]]);
  /* lanterna de parede, com chama */
  const lanterna=(F,u,z,y,k=1)=>{const[x,,w]=F.P(u,0,z+.42*k),d=F.P(u,0,z);vara('ferro',[[d[0],y+.55*k,d[2]],[mix(d[0],x,.5),y+.78*k,mix(d[2],w,.5)],[x,y+.66*k,w],[x,y+.46*k,w]],.022*k);torno(x,w,'ferro',[[.02,y-.36*k],[.05*k,y-.30*k],[.13*k,y-.22*k],[.15*k,y-.18*k],[.12*k,y-.17*k]],6);torno(x,w,'ferro',[[.19*k,y+.20*k],[.20*k,y+.23*k],[.12*k,y+.36*k],[.05*k,y+.44*k],[.01,y+.56*k]],6);for(let i=0;i<6;i++){const a=i*TAU/6;vara('ferro',[[x+.125*k*sin(a),y-.18*k,w-.125*k*cos(a)],[x+.17*k*sin(a),y+.21*k,w-.17*k*cos(a)]],.011*k,4);}torno(x,w,'vidro',[[.112*k,y-.17*k],[.158*k,y+.20*k]],6);CHAMA.push([x,y-.02*k,w,.30*k]);LUZ.push([x,y+.02,w,3.2*k]);};
  const E={THREE,P,MT,COL,LUZ,CHAMA,FAIXA,monte,marca,Reta,Volta,quad,pano,corre,vao,arq,prisma,torno,vara,linha,coluna,balaustre,fila,entabl,degraus,cupula,agulha,ouro,lanterna,vert,PI,TAU,G,mix,clamp,ss,desloca:v=>uo=v};
  return E;
}
