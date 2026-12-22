/* BARATHRUM, MAPA DA FASE 1: as contas. Metros; x cresce para leste, z para o sul; a praça de Aldermere é [0,0].
   Tudo aqui é desenhado e travado (costa, bioma, cidade, estrada); o ruído de semente fixa só recorta a borda.
   plano 'A' = as cidades ficam onde estão no jogo; plano 'B' = vão para os lugares do desenho de referência. */
window.GEO=(D,plano)=>{
  const hyp=Math.hypot,cl=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t);},mix=(a,b,t)=>a+(b-a)*t;
  const hs=(i,j)=>{let n=Math.imul(i,374761393)+Math.imul(j,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296;};
  const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return mix(mix(hs(i,j),hs(i+1,j),u),mix(hs(i,j+1),hs(i+1,j+1),u),v);};
  const fbm=(x,y,o)=>{let a=.5,s=0,n=0;while(o--){s+=a*noise(x,y);n+=a;a*=.5;x=x*2.03+17.1;y=y*2.03+9.2;}return s/n;};
  const curva=(P,f,n=7)=>{const N=P.length,o=[];for(let i=0;i<(f?N:N-1);i++){const g=k=>f?P[(k+N)%N]:P[cl(k,0,N-1)],a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);for(let k=0;k<n;k++){const t=k/n,q=e=>.5*(2*b[e]+(c[e]-a[e])*t+(2*a[e]-5*b[e]+4*c[e]-d[e])*t*t+(3*b[e]-a[e]-3*c[e]+d[e])*t*t*t);o.push([q(0),q(1)]);}}if(!f)o.push(P[N-1]);return o;};
  const sdP=(P,x,z)=>{let m=1e18,d=0;for(let k=0,q=P.length-1;k<P.length;q=k++){const ax=P[q][0],az=P[q][1],ux=P[k][0]-ax,uz=P[k][1]-az,wx=x-ax,wz=z-az,t=cl((wx*ux+wz*uz)/(ux*ux+uz*uz||1),0,1),e=(wx-ux*t)**2+(wz-uz*t)**2;if(e<m)m=e;if((az>z)!==(P[k][1]>z)&&x<ux*(z-az)/uz+ax)d^=1;}return(d?1:-1)*Math.sqrt(m);};
  const A=plano==='A';
  /* ---- a costa: sentido do relógio ---- */
  const COSTA=[[/* nordeste, falésia */[2500,-3480],[3050,-3900],[3700,-3950],[4100,-4350],[4900,-4300],[5250,-3850],[6050,-3750],[6650,-3150],[6450,-2550],[6750,-2100],[6100,-1750],[5300,-1800],
    /* o estreito */[4600,-1350],[4500,-650],[4000,-250],[4150,350],[4750,900],
    /* a costa das dunas */[5500,1150],[6000,1000],[6550,1500],[7300,1900],[7550,2550],[7250,2950],[7350,3450],[6750,3700],[6000,3450],[5450,3750],[4750,3500],[4350,3750],[4300,4200],[3750,4400],[3250,4050],[3050,3600],
    /* a baía de seixo */[2500,3420],[2150,3700],[1800,4150],[1450,4100],[1350,3650],[800,3430],[150,3520],[-250,3850],[-600,3900],[-800,3560],[-1300,3600],
    /* a perna do sudoeste e a ria */[-1750,4250],[-2500,4500],[-3200,4350],[-3500,4500],[-4000,4150],[-3850,3750],[-3350,3450],[-2950,3050],[-3350,2850],[-3950,3150],[-4450,3650],[-5100,3750],[-5400,3400],[-6050,3350],[-6300,2750],
    /* a costa baixa do oeste */[-6000,2350],[-6550,2050],[-6500,1500],[-7050,1250],[-7350,750],[-7550,250],[-7050,-50],[-6350,150],[-5750,-250],[-5150,-350],[-4850,-900],[-5250,-1250],[-5150,-1650],[-6050,-1650],[-6300,-2050],
    /* o braço dos Dentes Brancos */[-6900,-2350],[-7050,-3050],[-6550,-3450],[-6500,-3950],[-5700,-4350],[-5450,-4850],[-4800,-4700],[-4350,-5150],[-3500,-5400],[-2900,-4950],[-2300,-5150],[-1500,-5550],[-600,-5500],[-250,-5350],[350,-5450],[900,-5500],[1500,-5350],[2150,-4950],[2900,-4900],[3000,-4600],
    /* a baía gelada de Hrafnvik */[2100,-4400],[1300,-4550],[400,-4350],[-600,-4400],[-1600,-4350],[-2500,-4400],[-3150,-4000],[-3000,-3600],[-2300,-3350],[-1500,-3600],[-900,-3300],[-100,-3400],[500,-3700],[1100,-3500],[1500,-3650],[1950,-3350]],
    /* a ilha da cinza, com a caldeira */[[4950,-900],[5500,-1250],[6200,-1200],[6800,-1500],[7350,-900],[7250,-250],[7500,250],[6900,750],[6200,600],[5700,800],[5150,350],[5000,-250]],
    /* ilhas menores */[[6700,4000],[7300,3950],[7500,4300],[7000,4500],[6600,4350]],[[-5250,4050],[-4850,4100],[-4650,4400],[-5100,4550],[-5600,4400]],[[-6950,-1100],[-6500,-1200],[-6300,-850],[-6750,-650],[-7100,-800]],[[4050,-5050],[4650,-5150],[4850,-4850],[4300,-4750]]].map(P=>curva(P,1));
  const ILHOTAS=[[-1900,-3950,95],[-1250,-4100,60],[700,-3980,80],[1500,-4050,55],[2350,-4000,70],[3300,-4450,60],[-4700,-5350,70],[-6950,-4200,90],[600,-5750,60],[2400,-5350,80],[6900,-3850,70],[7450,-2700,80],[7200,1150,95],[4450,250,40],[7850,3000,70],[5300,4250,90],[2300,4050,80],[700,4150,70],[-700,4200,60],[-2900,3750,45],[-4100,4650,60],[-6500,3700,100],[-7250,2100,90],[-7650,-250,55],[-5700,-900,60],[-7600,-3300,60]];
  /* cada trecho de costa tem o seu dente: fiorde fundo, falésia, duna, praia mansa, brejo que esgarça */
  const dente=(x,z)=>{const n=ss(-2200,-3200,z),su=ss(3100,3500,z)*ss(-1500,-1000,x)*ss(3100,2600,x),o=ss(-3800,-5200,x)*ss(-300,500,z);return mix(mix(mix(300,440,n),110,su),330,o);};
  /* a ilha cabe em 15 por 10 km: as pontas apertam, o miolo não se mexe */
  const aperta=(v,a,k)=>Math.abs(v)<a?v:Math.sign(v)*(a+(Math.abs(v)-a)*k);
  const costa0=(x,z)=>{x=aperta(x,4500,1.105);z=z>0?aperta(z,3400,1.18):aperta(z,4300,1.23);let m=-1e9;for(const P of COSTA){const d=sdP(P,x,z);if(d>m)m=d;}if(m>900)return m;
    const a=dente(x,z);let s=m+(fbm(x*.0016+3,z*.0016+7,3)-.5)*a*1.25+(fbm(x*.0062+5,z*.0062+1,3)-.5)*a*.62+(noise(x*.022,z*.022)-.5)*46;
    /* rias e enseadas: mordidas estreitas que entram terra adentro, cada costa com a sua fundura */
    const v=1-Math.abs(fbm(x*.00105+21,z*.00105+5,3)*2-1);s-=ss(.80,.97,v)*a*1.35*ss(650,150,m)*(1-.8*ss(-3950,-4500,z)*ss(3400,3000,x));/* o braço do norte é estreito: morde menos, para não partir */
    for(const[i,j,r]of ILHOTAS){const d=hyp(x-i,z-j);s=Math.max(s,r*(.45+1.3*fbm(x*.012+i,z*.012,3))-d);}return s;};
  /* grade de 30 m: de -8400 a 8400 por -6200 a 5200 */
  const G=30,GX=-8400,GZ=-6200,NX=561,NZ=381,grade=f=>{const a=new Float32Array(NX*NZ);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)a[j*NX+i]=f(GX+i*G,GZ+j*G,j*NX+i);return a;};
  const ler=(a,x,z)=>{const u=cl((x-GX)/G,0,NX-1.001),v=cl((z-GZ)/G,0,NZ-1.001),i=u|0,j=v|0,p=u-i,q=v-j,k=j*NX+i;return mix(mix(a[k],a[k+1],p),mix(a[k+NX],a[k+NX+1],p),q);};
  const S=grade(costa0),costa=(x,z)=>ler(S,x,z);
  const LAGO=curva([[-1450,2560],[-1000,2300],[-600,2330],[-250,2270],[250,2310],[760,2480],[800,2780],[300,3010],[-350,3050],[-1000,2980]],1);
  /* ---- o relevo de hoje, com o norte e o sul apertados para a ilha caber em 10 km ---- */
  const raw=Uint8Array.from(atob(D.A),c=>c.charCodeAt(0)),HA=new Int16Array(raw.buffer);
  const zAntigo=z=>z<-3500?-3500+(z+3500)*1.77:z>3100?3100+(z-3100)*2.1:z,zNovo=z=>z<-3500?-3500+(z+3500)/1.77:z>3100?3100+(z-3100)/2.1:z;
  const hoje=(x,z)=>{z=zAntigo(z);const u=cl((x-D.X0)/D.P,0,D.NX-1.001),v=cl((z-D.Z0)/D.P,0,D.NZ-1.001),i=u|0,j=v|0,p=u-i,q=v-j,k=j*D.NX+i;return mix(mix(HA[k],HA[k+1],p),mix(HA[k+D.NX],HA[k+D.NX+1],p),q)+6;};
  const VULCAO=[6200,-250];
  /* a planície é plana: a serra que a primeira versão da ilha pôs atrás de Aurelia desce, menos perto da cidade e na ponta norte */
  const PLANO=[[2900,-2700],[3700,-3300],[5000,-3700],[6700,-3300],[7000,-1900],[5200,-900],[4300,0],[3300,-100],[2750,-700]];
  const H=grade((x,z,k)=>{const s=S[k];if(s<=0)return s*.2;const v=hyp(x-VULCAO[0],z-VULCAO[1]),c=230*Math.exp(-(((v-760)/260)**2))*(.7+.6*noise(x*.004,z*.004));const pl=ss(-250,450,sdP(PLANO,x,z)+(fbm(x*.0015,z*.0015+3,3)-.5)*700)*ss(650,1300,hyp(x-2000,z+1680));const hj=hoje(x,z);/* só onde hoje é mar o chão é inventado */return Math.max(Math.max(1.5,Math.min(4+s*.05,34)*ss(7,1,hj)*(sdP(LAGO,x,z)<250&&hyp(x,z)>2600?1:0)),hj*ss(0,260,s)*(1-.88*pl),c*ss(0,220,s));});
  const alt=(x,z)=>ler(H,x,z);
  /* ---- os biomas: manchas desenhadas; a borda treme e cada troca tem faixa de mistura ---- */
  const Z={
    gelo:[[[-7600,-2750],[-6300,-2500],[-5200,-2750],[-4200,-2900],[-3300,-3250],[-2700,-3900],[-1500,-4050],[1800,-4100],[3400,-4300],[3300,-5900],[-7600,-5900]],[[-1750,-2350],[-1550,-1650],[-950,-1050],[-350,-620],[350,-600],[850,-1050],[1150,-1800],[1500,-2450],[2150,-2650],[2550,-3500],[1700,-3900],[-300,-3700],[-1100,-3000]],[[3900,-5400],[5100,-5400],[5000,-4720],[3950,-4680]]],
    pinho:[[[-6700,-2300],[-5000,-2650],[-3300,-3050],[-1900,-3300],[-1700,-2200],[-1500,-1200],[-2100,-650],[-3300,-500],[-4600,-750],[-5400,-1500]]],
    mata:[[[-2900,150],[-1900,-150],[-900,100],[-350,650],[-420,1500],[-1100,2000],[-1700,1500],[-2300,900]],[[350,450],[900,200],[1650,150],[1900,750],[1500,1500],[900,2100],[300,1700]]],
    cinza:[[[1450,-1350],[2300,-2000],[3000,-3000],[3900,-4100],[5200,-4400],[7000,-3300],[6900,-1900],[5200,-1250],[4300,-250],[3300,-150],[2300,-350],[1600,-750]],[[4800,-1500],[7700,-1700],[7700,1000],[4900,900]]],
    brejo:[A?[[-7800,-200],[-5600,-350],[-4100,-150],[-3850,450],[-2900,800],[-2100,1300],[-1750,2300],[-2050,3400],[-1900,4700],[-7000,4700],[-7800,1500]]:[[-7300,900],[-5600,750],[-3900,700],[-2900,800],[-2100,1300],[-1750,2300],[-2050,3400],[-1900,4700],[-7000,4700],[-7800,1500]]],
    areia:[[[1950,1550],[2500,1050],[3300,750],[4300,900],[5600,800],[8000,1700],[8000,4700],[3300,4700],[2700,3300],[2150,2600]]]};
  const BI=['gelo','pinho','mata','capim','seco','cinza','brejo','areia'];
  const zona=(n,x,z)=>{let m=-1e9;for(const P of Z[n]){const d=sdP(P,x,z);if(d>m)m=d;}return m;};
  const W={};BI.forEach(n=>W[n]=new Float32Array(NX*NZ));
  for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const k=j*NX+i;if(S[k]<-60)continue;const x=GX+i*G,z=GZ+j*G,t=(fbm(x*.0011+9,z*.0011+4,4)-.5)*1150,t2=(fbm(x*.0014+30,z*.0014+14,4)-.5)*900,q={};
    const g=zona('gelo',x,z)+t*.8+(H[k]-90)*1.1,ci=zona('cinza',x,z)+t2,ar=zona('areia',x,z)+t,br=zona('brejo',x,z)+t2;
    /* a ordem é a da causa: o frio manda; depois a água; depois a falta dela */
    q.gelo=ss(-160,260,g);let r=1-q.gelo;
    q.brejo=r*ss(-200,320,br);r-=q.brejo;
    const cq=hyp(x-VULCAO[0],z-VULCAO[1])+t*.25;/* o miolo velho da caldeira já virou terra boa */
    const c=ss(-260,380,ci)*ss(-650,-1250,g)*ss(430,640,cq),a=ss(-260,420,ar)*ss(-900,-1500,ci)*ss(-900,-1500,g)*ss(-500,-900,br);
    q.cinza=r*c;q.areia=r*a*(1-c);r-=q.cinza+q.areia;
    /* faixa de pinheiro em volta do gelo e mata sem fundo; mata de folha larga; o resto é capim, que seca perto da cinza e da areia */
    const p=Math.max(ss(-1000,-420,g)*ss(60,-260,ci),ss(-260,300,zona('pinho',x,z)+t));q.pinho=r*p;r-=q.pinho;
    const m=ss(-220,320,zona('mata',x,z)+t2);q.mata=r*m;r-=q.mata;
    const s=Math.max(ss(-1500,-450,ci),ss(-1500,-450,ar))*ss(380,700,cq);q.seco=r*s;q.capim=r-q.seco;
    for(const n of BI)W[n][k]=q[n];}
  const peso=(n,x,z)=>ler(W[n],x,z),bioma=(x,z)=>{let b='capim',m=-1;for(const n of BI){const v=peso(n,x,z);if(v>m){m=v;b=n;}}return b;};
  /* ---- as cidades ---- */
  const C={Aldermere:[0,0],Ferrugal:A?[-1885,-1595]:[-4250,-2700],Aurelia:A?[2000,-1680]:[4500,-2700],Derradeira:A?[-3350,62]:[-6950,420],Salmoura:[-300,2280],Ukhumar:A?[2560,1980]:[4600,2650],Hrafnvik:[1560,-3130]};
  const noLago=(x,z)=>sdP(LAGO,x,z);
  /* ---- água doce ---- */
  const RIOS=[['Rio do Degelo',curva([[-2350,-2450],[-2700,-1950],[-2500,-1350],[-2250,-750],[-2450,-150],[-2250,450],[-2500,950],[-2350,1500]])],['Rio do Maciço',curva([[700,-1450],[1150,-1000],[1020,-450],[1350,50],[1230,600],[1500,1100],[1330,1600],[1000,2050],[700,2480]])]];
  const CANAL=curva(A?[[1500,1130],[1820,1420],[2100,1620],[2470,1900]]:[[1500,1130],[2100,1500],[2900,1750],[3700,2250],[4480,2580]]);
  /* ---- estradas: as de hoje são as do jogo; as novas são achadas pelo menor esforço no relevo ---- */
  const PG=60,PX=281,PZ=191;const custo=new Float32Array(PX*PZ),dq=(P,x,z)=>{let m=1e9;for(const p of P){const d=hyp(p[0]-x,p[1]-z);if(d<m)m=d;}return m;};
  for(let j=0;j<PZ;j++)for(let i=0;i<PX;i++){const x=GX+i*PG,z=GZ+j*PG,s=costa(x,z);custo[j*PX+i]=s<45||noLago(x,z)>-110?1e6:1+2.6*peso('brejo',x,z)+.6*peso('areia',x,z)+.5*peso('gelo',x,z)+3*ss(.42,.62,fbm(x*.0019+2,z*.0019,3))+2*ss(330,90,s);}
  /* o ponto de passagem que cair na água vai para o chão firme mais perto */
  const firme=p=>{for(let d=0;d<1500;d+=40)for(let t=0;t<6.28;t+=.4){const x=p[0]+Math.cos(t)*d,z=p[1]+Math.sin(t)*d;if(costa(x,z)>110)return[x,z];}return p;};
  const caminho=(a,b)=>{a=firme(a);b=firme(b);const n=p=>Math.round((p[1]-GZ)/PG)*PX+Math.round((p[0]-GX)/PG),A0=n(a),B=n(b),d=new Float32Array(PX*PZ).fill(1e12),pr=new Int32Array(PX*PZ).fill(-1),q=[[0,A0]];d[A0]=0;const bx=B%PX,bz=B/PX|0;
    const poe=e=>{let i=q.push(e)-1;while(i){const p=(i-1)>>1;if(q[p][0]<=e[0])break;q[i]=q[p];i=p;}q[i]=e;},tira=()=>{const t=q[0],e=q.pop();if(q.length){let i=0;for(;;){let c=2*i+1;if(c>=q.length)break;if(c+1<q.length&&q[c+1][0]<q[c][0])c++;if(q[c][0]>=e[0])break;q[i]=q[c];i=c;}q[i]=e;}return t;};
    while(q.length){const[f,k]=tira();if(k===B)break;const i=k%PX,j=k/PX|0;if(f>d[k]+hyp(i-bx,j-bz)*PG+1e-3)continue;for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){if(!x&&!y)continue;const u=i+x,v=j+y;if(u<0||v<0||u>=PX||v>=PZ)continue;const m=v*PX+u,l=hyp(x,y)*PG,g=Math.abs(alt(GX+u*PG,GZ+v*PG)-alt(GX+i*PG,GZ+j*PG))/l,e=d[k]+l*(m===B?1:custo[m])*(1+14*g*g+3*g);if(e<d[m]){d[m]=e;pr[m]=k;poe([e+hyp(u-bx,v-bz)*PG,m]);}}}
    const o=[];for(let k=B;k>=0;k=pr[k])o.push([GX+(k%PX)*PG,GZ+(k/PX|0)*PG]);o.reverse();o[0]=a;o[o.length-1]=b;let r=o.filter((p,i)=>i%4===0||i===o.length-1).map((p,i,q)=>i&&i<q.length-1&&costa(p[0],p[1])>220&&noLago(p[0],p[1])<-260?[p[0]+(noise(p[0]*.004+3,p[1]*.004)-.5)*190,p[1]+(noise(p[0]*.004,p[1]*.004+8)-.5)*190]:p);return curva(r,0,5);};
  /* quem vem depois aproveita a estrada que já passa ali */
  const gasto=p=>{for(const q of p){const k=Math.round((q[1]-GZ)/PG)*PX+Math.round((q[0]-GX)/PG);if(custo[k]<1e5)custo[k]=Math.min(custo[k],.92);}};
  const E=[];const nova=(n,...P)=>{let r=[];for(let i=0;i<P.length-1;i++)r=r.concat(caminho(P[i],P[i+1]));E.push({n,p:r,nova:1});gasto(r);};
  for(const[n,p]of Object.entries(D.R)){let q=p.slice();const N=n[0].toUpperCase()+n.slice(1),c=C[N];
    if(!A&&n!=='salmoura'){/* no plano B a estrada de hoje serve até passar a serra; dali em diante é obra nova */const i=q.findIndex(a=>hyp(a[0],a[1])>1500);q=q.slice(0,i+1);E.push({n:'Aldermere a '+N,p:q});gasto(q);nova('Aldermere a '+N,q[q.length-1],c);}else{E.push({n:'Aldermere a '+N,p:q});gasto(q);}}
  /* ramal: sai da estrada que já existe, no ponto mais perto de p */
  const ramal=(n,p)=>{let m=1e9,o=p;for(const q of E)if(q.n===n)for(const a of q.p){const d=hyp(a[0]-p[0],a[1]-p[1]);if(d<m){m=d;o=a;}}return o;};
  if(A){nova('Aurelia a Hrafnvik',C.Aurelia,[2250,-2550],C.Hrafnvik);nova('Aurelia a Ukhumar',C.Aurelia,[3150,-700],[3150,700],C.Ukhumar);nova('Salmoura a Ukhumar',[-300,2196],[900,2200],[1650,2750],C.Ukhumar);nova('Derradeira a Ferrugal',C.Derradeira,[-3000,-800],C.Ferrugal);nova('Derradeira a Salmoura, pelo brejo',C.Derradeira,[-2600,1900],[-300,2196]);}
  else{nova('Aurelia a Hrafnvik',C.Aurelia,[2250,-2550],C.Hrafnvik);nova('Aurelia a Ukhumar',ramal('Aldermere a Aurelia',[3450,-1900]),[3500,-100],ramal('Aldermere a Ukhumar',[3900,1300]));nova('Salmoura a Ukhumar',[-300,2196],[900,2200],C.Ukhumar);nova('Derradeira a Ferrugal',ramal('Aldermere a Derradeira',[-3500,100]),C.Ferrugal);nova('Derradeira a Salmoura, pelo brejo',ramal('Aldermere a Derradeira',[-4300,300]),[-2600,1900],[-300,2196]);}
  const T=[];const trilha=(n,...P)=>{let r=[];for(let i=0;i<P.length-1;i++)r=r.concat(caminho(P[i],P[i+1]));T.push({n,p:r});gasto(r);};
  trilha('trilha do gelo',C.Ferrugal,[-4287,-3900],[-2400,-4750],[-300,-4850],[1700,-5000]);trilha('trilha da baía de seixo',[-300,2196],[-1650,2700],[-1200,3520]);trilha('trilha do farol',C.Ukhumar,[5246,2900],[6700,3350]);trilha('estrada da ponte',C.Aurelia,[4420,-900]);
  /* a ponte do estreito e a subida à caldeira */
  const PONTE=[[4420,-900],[5120,-760]];trilha('subida da caldeira',PONTE[1],[5700,-700]);
  const RU=D.RU.map(([n,x,z])=>n==='capela'?[n,1650,3780]:[n,x,Math.round(zNovo(z))]).concat([['torre quebrada',900,-5000],['mina velha',-5700,-3150],['capela afundada',-4300,1500],['naufrágio',3050,3980],['ruína enterrada',6050,2350],['naufrágio',-6700,-1500]]).map(q=>q[0]==='naufrágio'?q:[q[0],...firme([q[1],q[2]])]);
  const comp=p=>{let l=0;for(let i=1;i<p.length;i++)l+=hyp(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return l;};
  return{plano,hoje,hyp,ss,mix,cl,noise,fbm,hs,G,GX,GZ,NX,NZ,S,H,W,BI,Z,COSTA,ILHOTAS,costa,alt,peso,bioma,C,LAGO,noLago,RIOS,CANAL,E,T,PONTE,RU,VULCAO,comp,grade,ler,zNovo,sdP,dq};
};
