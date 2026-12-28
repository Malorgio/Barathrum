/* ---------- V8.16k — OS RIOS DA ILHA ----------
   Dois rios, traçados por grava.js no fundo dos vales do mapa: o do Degelo desce do gelo até o brejo; o do
   Maciço desce a vertente e some numa gruta ao pé da serra de Salmoura, que não se corta.
   Aqui moram o leito, a margem, o vau onde a estrada cruza e quem responde "isto é água".
   rio(x,z) = [distância ao eixo, nível da água, meia largura]; longe de rio a distância é 1e9. */
{
  const {mix,ss,clamp,noise}=V8,hyp=Math.hypot,I=V8.ilha,PASSO=4,ALC=190;
  const DADO=/*RIOS*/[["Rio do Degelo",[[-2340,-2450],[-2370,-2420],[-2400,-2390],[-2430,-2360],[-2463,-2330],[-2500,-2300],[-2540,-2270],[-2577,-2240],[-2610,-2210],[-2640,-2176],[-2670,-2136],[-2696,-2090],[-2716,-2044],[-2726,-2004],[-2730,-1970],[-2733,-1937],[-2741,-1900],[-2753,-1860],[-2771,-1823],[-2793,-1787],[-2817,-1749],[-2839,-1707],[-2857,-1662],[-2872,-1617],[-2887,-1573],[-2899,-1531],[-2907,-1493],[-2910,-1460],[-2910,-1430],[-2910,-1400],[-2907,-1367],[-2900,-1329],[-2894,-1287],[-2897,-1240],[-2910,-1190],[-2923,-1140],[-2925,-1093],[-2916,-1047],[-2899,-999],[-2877,-947],[-2853,-893],[-2831,-840],[-2817,-790],[-2811,-740],[-2813,-694],[-2818,-653],[-2822,-617],[-2827,-576],[-2825,-530],[-2810,-484],[-2779,-443],[-2740,-407],[-2703,-366],[-2670,-320],[-2640,-274],[-2610,-233],[-2580,-197],[-2550,-160],[-2524,-120],[-2504,-83],[-2494,-50],[-2490,-20],[-2490,10],[-2490,40],[-2490,70],[-2490,100],[-2490,130],[-2490,160],[-2490,190],[-2490,220],[-2490,250],[-2490,280],[-2490,310],[-2490,340],[-2493,374],[-2497,414],[-2496,463],[-2487,517],[-2473,566],[-2463,607],[-2457,643],[-2446,684],[-2427,733],[-2403,787],[-2384,836],[-2374,876],[-2370,910],[-2367,943],[-2360,980],[-2350,1020],[-2343,1057],[-2340,1090],[-2340,1120],[-2340,1150],[-2340,1180],[-2340,1210],[-2340,1240],[-2340,1270],[-2340,1300],[-2340,1330],[-2340,1360],[-2340,1390],[-2340,1420],[-2340,1450],[-2340,1480],[-2340,1510]]],["Rio do Maciço",[[1230,610],[1230,640],[1230,670],[1230,700],[1230,730],[1227,763],[1220,800],[1211,840],[1207,880],[1215,920],[1238,960],[1274,997],[1320,1030],[1366,1060],[1406,1090],[1440,1120],[1470,1154],[1500,1194],[1530,1244],[1560,1300],[1587,1357],[1610,1410],[1630,1460],[1650,1510]]]];
  const EST=[V8.noroeste,V8.nordeste,V8.oeste,V8.sudeste],dE=(x,z)=>{let m=1e9;for(const R of EST){const b=R.box;if(b&&(x<b[0]||z<b[1]||x>b[2]||z>b[3]))continue;m=Math.min(m,R.em(x,z)[0]);}return Math.min(m,I.trilha(x,z)[0]);};/* os caminhos novos também não se cortam */
  const g0=groundH;
  const PR=DADO.map(([nome,p],q)=>{const C=new THREE.CatmullRomCurve3(p.filter((_,i)=>i%2===0||i===p.length-1).map(a=>new THREE.Vector3(a[0],0,a[1])),false,'centripetal');C.arcLengthDivisions=p.length*20;C.updateArcLengths();
    const L=C.getLength(),n=Math.round(L/PASSO),P=[];for(let i=0;i<=n;i++){const a=C.getPointAt(i/n),t=C.getTangentAt(i/n),o=(noise(i*.045+q*9,3)-.5)*26*ss(0,12,i)*ss(n,n-12,i);P.push([a.x-t.z*o,a.z+t.x*o]);}
    return{nome,P,n,q,E:V8.relevo.caminho(P)};});
  /* o ruído da serra (16j) se cala perto do leito: sem isso cada buraco dele puxava o rio para baixo */
  const perto=(x,z)=>{let m=1e9;for(const R of PR){const b=R.E.box;if(x<b[0]+510||z<b[1]+510||x>b[2]-510||z>b[3]-510)continue;m=Math.min(m,R.E.perto(x,z)[0]);}return m;};V8.rioCala=(x,z)=>ss(25,170,perto(x,z));
  const RI=PR.map(({nome,P,n,q,E})=>{const gruta=q===1,A=new Float32Array(n+1),W=new Float32Array(n+1),F=new Float32Array(n+1),b=P.map(a=>g0(a[0],a[1]));
    let y=1e9;for(let i=0;i<=n;i++){const d=dE(...P[i]);F[i]=mix(.35,.95,ss(7,18,d));let s=0,c=0;if(d<9){s=b[i];c=1;}else for(let k=-6;k<=6;k++){const j=clamp(i+k,0,n);s+=b[j];c++;}
      y=Math.min(y,s/c-.8);A[i]=y;W[i]=mix(2.6,gruta?4.2:6.5,i/n)+(noise(i*.11,q*7+2)-.5)*1.6;if(!gruta)W[i]+=17*ss(n-26,n-8,i);}
    /* onde a estrada cruza: vau quando ela passa rente, ponte natural de pedra quando passa alta */
    const X=[];for(let i=0;i<=n;i++){const d=dE(...P[i]);if(d>9)continue;const u=X[X.length-1];if(u&&i-u.f<12){u.f=i;if(d<u.d){u.d=d;u.i=i;}}else X.push({a:i,f:i,i,d});}for(const u of X){u.alto=b[u.i]-A[u.i];u.ponte=u.alto>5;}
    return{nome,E,n,A,W,F,gruta,P,X};});
  V8.rios=RI;
  const o_=[1e9,0,0],q_={R:null,i:0};
  const rio=(x,z)=>{o_[0]=1e9;for(const R of RI){const b=R.E.box;if(x<b[0]+700-ALC||z<b[1]+700-ALC||x>b[2]-700+ALC||z>b[3]-700+ALC)continue;const e=R.E.perto(x,z);if(e[0]>=o_[0])continue;const u=clamp(e[1],0,R.n-.001),i=u|0,f=u-i;o_[0]=e[0];o_[1]=mix(R.A[i],R.A[i+1],f);o_[2]=mix(R.W[i],R.W[i+1],f);q_.R=R;q_.i=u;}return o_;};
  groundH=(x,z)=>{const h=g0(x,z),o=rio(x,z),d=o[0];if(d>ALC)return h;const R=q_.R,i=q_.i,w=o[2],y=o[1],fu=mix(R.F[i|0],R.F[Math.min(R.n,(i|0)+1)],i%1);
    /* a estrada não se corta, a não ser no vau */
    const de=dE(x,z);let fica=1-ss(13,50,de);if(fica>0)for(const u of R.X)if(!u.ponte&&Math.abs(i-u.i)<30)fica*=ss(28,60,Math.hypot(x-R.P[u.i][0],z-R.P[u.i][1]));if(fica>=1)return h;
    if(d<w){const u=d/w;return mix(y-fu*(1-u*u*u)+(noise(x*.7,z*.7)-.5)*.12,h,fica);}
    /* margem: praia de seixo, depois a encosta do vale; na gruta a parede é a pique */
    const e=d-w,pq=R.gruta?ss(R.n-9,R.n-2,i):0,ro=noise(x*.045+4,z*.045)-.5,k=mix(mix(.62,.25,ss(18,7,de)),2.8,pq)*(1+ro*.7),up=y+.10*Math.min(e,4)+Math.max(0,e-3-ro*3)*k,dn=y+.28-Math.max(0,e-5)*.30;
    return h>up?mix(up,h,Math.max(fica,ss(ALC*.7,ALC,d))):h<dn?mix(dn,h,Math.max(fica,ss(ALC*.5,ALC,d))):h;};
  const _t=terrainAt;terrainAt=function(zn,x,z){if(zn==='vila'){const o=rio(x,z);if(o[0]<o[2]+1&&o[1]-groundH(x,z)>.12)return{name:'água rasa',speed:.62,stam:1.3,noise:1.1,wet:1,vadeia:true};}return _t(zn,x,z);};
  /* nada nasce no leito; a margem é de seixo */
  {const l=I.livre,b=I.bosque,p=I.pele,c=I.cinza;
   I.livre=(x,z)=>{const o=rio(x,z);return o[0]>o[2]+3&&l(x,z);};
   I.bosque=(x,z)=>{const o=rio(x,z);return o[0]<o[2]+4?0:b(x,z);};
   I.pele=(R,x,z)=>{p(R,x,z);const o=rio(x,z);if(o[0]<60){const k=ss(7,2,o[0]-o[2]+(noise(x*.2,z*.2)-.5)*4);R.g*=1-k;R.t*=1-k;}return R;};
   I.cinza=(x,z)=>{const o=rio(x,z);return o[0]>60?c(x,z):Math.max(c(x,z),1.9*ss(7,1.5,o[0]-o[2]+(noise(x*.2,z*.2)-.5)*4));};}
  I.rio=rio;I.RI=RI;I.semRio=g0;
  /* malha grossa não cabe no leito: um triângulo de 24 m atravessava a água. Perto do rio ela afunda, e quem aparece é a malha fina */
  I.chaoDe=(x,z,st)=>{const h=groundH(x,z);if(st<12)return h;const o=rio(x,z);return o[0]>o[2]+st*1.5?h:Math.min(h,o[1]-2.5);};
}
