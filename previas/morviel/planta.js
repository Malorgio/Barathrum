/* ANATHELION — planta cotada. Metros, nas coordenadas do mundo (x para leste, z para o sul). Mar em -6.
   Esta planta manda no desenho (index.html) e, depois de aprovada, na obra. Nomes de prédio são provisórios. */
{
  const hyp=Math.hypot,mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);};
  const R=RELEVO,Y=new Float32Array(R.w*R.h);{let p=0;R.d.split(' ').forEach((v,i)=>{p+=+v;Y[i]=p/10;});}
  const hoje=(x,z)=>{const u=clamp((x-R.x0)/R.passo,0,R.w-1.001),v=clamp((z-R.z0)/R.passo,0,R.h-1.001),i=u|0,j=v|0,a=u-i,b=v-j,q=j*R.w+i;return mix(mix(Y[q],Y[q+1],a),mix(Y[q+R.w],Y[q+R.w+1],a),b);};
  /* distância a uma linha: [d, comprimento até ali, lado, trecho, t] */
  const naLinha=(L,x,z)=>{let m=[1e9,0,0,0,0],s=0;for(let i=1;i<L.length;i++){const[a,b]=L[i-1],[c,e]=L[i],dx=c-a,dz=e-b,l=hyp(dx,dz),t=clamp(((x-a)*dx+(z-b)*dz)/(l*l),0,1),d=hyp(x-a-dx*t,z-b-dz*t);if(d<m[0])m=[d,s+l*t,Math.sign((x-a)*dz-(z-b)*dx),i-1,t];s+=l;}return m;};
  const comp=L=>{let s=0;for(let i=1;i<L.length;i++)s+=hyp(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);return s;};
  const ponto=(L,s)=>{for(let i=1;i<L.length;i++){const l=hyp(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);if(s<=l||i===L.length-1){const t=clamp(s/l,0,1),dx=(L[i][0]-L[i-1][0])/l,dz=(L[i][1]-L[i-1][1])/l;return[mix(L[i-1][0],L[i][0],t),mix(L[i-1][1],L[i][1],t),dx,dz];}s-=l;}};
  const dentro=(P,x,z)=>{let k=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>z)!==(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])k=!k;return k;};
  const area=P=>{let s=0;for(let i=0,j=P.length-1;i<P.length;j=i++)s+=P[j][0]*P[i][1]-P[i][0]*P[j][1];return Math.abs(s/2);};
  /* curva suave pelos pontos dados */
  const suave=(L,n=8)=>{const o=[];for(let i=0;i<L.length-1;i++){const a=L[Math.max(0,i-1)],b=L[i],c=L[i+1],d=L[Math.min(L.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,q=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push(b.map((_,j)=>q(j)));}}o.push(L[L.length-1]);return o;};

  /* ================= O BRAÇO: o mar dentro da caldeira. [x, z, meia largura] ================= */
  const BRACO=suave([[6790,-255,60],[6700,-255,38],[6610,-258,31],[6480,-275,40],[6360,-315,48],[6230,-360,50],[6100,-392,46],[5990,-408,36],[5925,-418,18]]);
  const CAIS={larga:12,y:-3.8};
  /* a beira sul do Braço, afastada k metros da água */
  const beira=(k,x0,x1,passo=12)=>{const o=[];for(let i=1;i<BRACO.length;i++){const a=BRACO[i-1],b=BRACO[i],l=hyp(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l,s=nz<0?-1:1,x=a[0]+nx*s*(a[2]+k),z=a[1]+nz*s*(a[2]+k);if(x<=x1&&x>=x0)o.push([x,z]);}return o;};
  /* o contorno da água: ao sul o cais, reto, feito por gente; o resto é a fenda que o mar invadiu */
  const CAISP=beira(0,5905,6402).filter((p,i,L)=>!i||p[0]!==L[i-1][0]).map(p=>[p[0],p[1],1]),
    NORTE_=suave([[5880,-408],[5896,-436],[5950,-446],[5996,-441],[6044,-452],[6084,-455],[6102,-437],[6126,-435],[6142,-450],[6160,-478],[6196,-490],[6236,-484],[6262,-452],[6284,-404],[6304,-402],[6330,-424],[6374,-420],[6402,-384],[6428,-378],[6462,-398],[6500,-376],[6528,-326],[6566,-294],[6600,-284],[6640,-282],[6676,-288],[6708,-310],[6752,-352],[6830,-390],[6900,-400]],5).map(p=>[p[0],p[1],0]),
    SUL_=suave([[6900,-110],[6830,-140],[6760,-176],[6712,-208],[6672,-230],[6636,-240],[6596,-238],[6562,-222],[6528,-205],[6492,-204],[6456,-222],[6428,-240]],5).map(p=>[p[0],p[1],0]),
    AGUA=[...NORTE_,...SUL_,...CAISP],/* CAISP vem de leste para oeste */T=TERRENO(AGUA),braco=(x,z)=>T.agua(x,z)[0];
  /* ================= MURO ================= */
  const MAR_M=beira(CAIS.larga,5912,6396),/* muralha do mar, no fim do cais, de leste para oeste */
    TERRA=[[5893,-300],[5886,-215],[5880,-110],[5880,0],[5900,74],[5970,88],[6065,90],[6140,76],[6216,50],[6294,14],[6362,-38],[6394,-100],[6404,-162]],
    MURO=[...MAR_M,...TERRA];
  const TORRES=[];{const L=[...TERRA],n=Math.round(comp(L)/52);for(let i=0;i<=n;i++){const p=ponto(L,comp(L)*i/n);TORRES.push([p[0],p[1],3.6]);}const N=Math.round(comp(MAR_M)/74);for(let i=0;i<=N;i++){const p=ponto(MAR_M,comp(MAR_M)*i/N);TORRES.push([p[0],p[1],3.2]);}}
  const ZP=MAR_M.reduce((m,q)=>Math.abs(q[0]-6122)<Math.abs(m[0]-6122)?q:m)[1],ZC=MAR_M.reduce((m,q)=>Math.abs(q[0]-6286)<Math.abs(m[0]-6286)?q:m)[1]-3,ZN=BRACO.reduce((m,q)=>Math.abs(q[0]-6116)<Math.abs(m[0]-6116)?q:m),NORTE=ZN[1]-ZN[2]-8;/* pés da ponte */
  /* ================= RUAS: larga = pista; portico = coberta de cada lado (abrigo da cinza) ================= */
  const RUAS=[
    {id:'coberta',nome:'Rua Coberta',larga:12,portico:4,p:[[5886,-215],[5960,-208],[6045,-200],[6130,-192],[6230,-178],[6330,-168],[6404,-162]]},
    {id:'ponte',nome:'Rua da Ponte',larga:10,portico:0,p:[[6122,ZP],[6126,-270],[6130,-192]]},
    {id:'cupulas',nome:'Escadaria das Cúpulas',larga:9,portico:0,escada:1,p:[[6130,-192],[6097,-124],[6060,-66],[6036,-26],[6040,2]]},
    {id:'carros',nome:'Ladeira dos Carros',larga:7,portico:0,p:[[6330,-168],[6339,-136],[6341,-96],[6322,-64],[6284,-32],[6248,2],[6212,30],[6186,40],[6162,20],[6138,-14],[6108,-38],[6086,-48],[6084,-36],[6098,-14],[6107,14],[6100,42],[6078,56],[6058,48]]},
    {id:'vidro',nome:'Rua do Vidro',larga:6,portico:0,p:[[5902,-298],[5960,-290],[6040,-280],[6126,-270],[6230,-238],[6330,-214],[6392,-206]]},
    {id:'alta',nome:'Rua Alta',larga:5,portico:0,escada:1,p:[[5884,-120],[5950,-128],[6020,-122],[6097,-124]]},
    {id:'w1',nome:'Escada do Tanque',larga:4,portico:0,escada:1,p:[[5960,-290],[5960,-208],[5950,-128],[5950,-60],[5955,-10],[5955,34]]},
    {id:'w2',nome:'Travessa das Pastilhas',larga:4,portico:0,escada:1,p:[[6040,-318],[6040,-280],[6045,-200],[6020,-122]]},
    {id:'e1',nome:'Travessa dos Cordoeiros',larga:6,portico:0,p:[[6286,ZC],[6283,-263],[6264,-247],[6230,-236],[6230,-178]]},
    {id:'e2',nome:'Travessa da Areia',larga:4,portico:0,p:[[6330,-214],[6331,-190],[6330,-168]]},
    {id:'meio',nome:'Rua do Meio',larga:5,portico:0,escada:1,p:[[5950,-76],[6004,-86],[6062,-69],[6086,-46]]},
    {id:'jardins',nome:'Rua dos Jardins',larga:5,portico:0,p:[[6212,30],[6247,23],[6288,4],[6322,-21],[6346,-48],[6354,-78],[6341,-100]]},
    {id:'velho',nome:'Rua do Cais Velho',larga:5,portico:0,p:[[5914,-333],[5966,-328],[6040,-318],[6123,-300]]},
    {id:'e3',nome:'Rua da Arena',larga:6,portico:0,p:[[6238,-177],[6238,-138]]}];
  RUAS.forEach(r=>r.l=suave(r.p,6));
  /* ================= MARCOS: centro, medidas, giro, cota do piso ================= */
  const M=[
    {id:'basilica',n:1,nome:'Basílica das Três Cúpulas',x:5996,z:34,w:64,d:34,rot:0,y:73.5,alt:46},
    {id:'adro',n:0,nome:'Adro',x:6048,z:20,w:34,d:44,rot:0,y:71,piso:1},
    {id:'forum',n:2,nome:'Praça da Coluna',x:6130,z:-192,w:66,d:50,rot:.10,y:9.4,piso:1,oval:1},
    {id:'arena',n:3,nome:'Hipódromo',x:6238,z:-108,w:164,d:54,rot:.05,y:14.5,alt:11,estadio:1},
    {id:'palacio',n:4,nome:'Palácio dos Mosaicos',x:5922,z:24,w:42,d:60,rot:0,y:66,alt:19},
    {id:'cisterna',n:5,nome:'Cisterna (embaixo da rua)',x:6000,z:-168,w:46,d:30,rot:.09,y:3,sob:1},
    {id:'banhos',n:6,nome:'Banhos quentes',x:5922,z:-72,w:30,d:40,rot:0,y:46,alt:14},
    {id:'arsenal',n:7,nome:'Arsenal, cinco galpões',x:6350,z:-252,w:0,d:0,rot:0,y:0,nota:1},
    {id:'mercado',n:8,nome:'Mercado das Especiarias',x:6172,z:-234,w:44,d:26,rot:.28,y:8,alt:12},
    {id:'ap1',n:9,nome:'Igreja do Porto',x:6278,z:-203,w:20,d:16,rot:.2,y:7.4,alt:19},
    {id:'ap2',n:9,nome:'Igreja dos Vidreiros',x:5994,z:-262,w:20,d:16,rot:.1,y:12.5,alt:19},
    {id:'ap3',n:9,nome:'Igreja da Porta',x:5914,z:-146,w:18,d:15,rot:0,y:31,alt:18}];
  const PORTAS=[{id:'cinza',nome:'Porta da Cinza',x:5886,z:-215},{id:'ponte',nome:'Porta da Ponte',x:6122,z:ZP},{id:'leste',nome:'Porta do Farol',x:6404,z:-162},{id:'porto',nome:'Porta do Porto',x:6286,z:ZC+3}];
  const PONTE={nome:'Ponte das Sete Luzes',larga:9,arcos:7,p:[[6122,ZP],[6114,NORTE]],y:5.2};
  const AQUEDUTO={nome:'Aqueduto',larga:3,alt:15,p:[[5728,-150],[5800,-158],[5886,-164],[5978,-168]]};
  const BOCA={nome:'Corrente do Braço',x:6634,torres:[[6634,-229],[6634,-293]]};
  const FAROL={nome:'Farol',x:6668,z:-196,alt:30};
  /* ================= O VULCÃO: cresce do pico que já existe ================= */
  const VULCAO={x:T.V.x,z:T.V.z,topo:346,cratera:T.V.cratera,fundo:T.V.fundo};
  /* ================= ESTRADA: do fim da subida que existe até a ponte ================= */
  const ESTRADA={larga:5.5,p:suave([[5665,-639],[5640,-570],[5612,-522],[5574,-488],[5556,-464],[5590,-474],[5665,-536],[5730,-620],[5790,-702],[5860,-730],[5930,-750],[6020,-770],[6070,-770],[6140,-756],[6186,-742],[6188,-728],[6150,-726],[6100,-728],[6040,-708],[5985,-665],[5940,-610],[5905,-550],[5892,-502],[5925,-482],[5990,-471],[6070,-469],[6110,-462],[6114,NORTE]],8)};
  /* cota de projeto: o chão alisado ao longo da linha, com as pontas presas; devolve [s, cota, chão de hoje] a cada 4 m */
  const perfil=(L,jan,y0,y1)=>{const c=comp(L),n=Math.max(2,Math.round(c/4)),g=[],o=[];for(let i=0;i<=n;i++){const p=ponto(L,c*i/n);g.push(hoje(p[0],p[1]));}const a=y0??g[0],b=y1??g[n];let q=g.slice();const k=Math.max(1,Math.round(jan/4));for(let v=0;v<3;v++){const r=q.slice();for(let i=0;i<=n;i++){let s=0,w=0;for(let j=-k;j<=k;j++){const m=i+j,h=m<0?2*a-q[Math.min(n,-m)]:m>n?2*b-q[Math.max(0,2*n-m)]:q[m];s+=h;w++;}r[i]=s/w;}r[0]=a;r[n]=b;q=r;}for(let i=0;i<=n;i++)o.push([c*i/n,q[i],g[i]]);return o;};
  const rampa=P=>{let m=0;for(let i=3;i<P.length;i++)m=Math.max(m,Math.abs(P[i][1]-P[i-3][1])/(P[i][0]-P[i-3][0]));return m;},mexe=P=>[Math.max(...P.map(q=>q[2]-q[1])),Math.max(...P.map(q=>q[1]-q[2]))];
  ESTRADA.comp=comp(ESTRADA.p);ESTRADA.perfil=perfil(ESTRADA.p,44,undefined,PONTE.y);
  RUAS.forEach(r=>{r.perfil=perfil(r.l,r.id==='carros'?72:r.id==='e1'?58:r.id==='cupulas'?34:r.escada?14:26,r.id==='ponte'?PONTE.y:r.id==='e1'?CAIS.y:undefined,r.id==='cupulas'?71:r.id==='carros'?70:undefined);});
  /* ================= RELEVO NOVO ================= */
  const novo=(x,z)=>{let h=T.comLava(x,z,T.monte(x,z,hoje(x,z)));const q=T.agua(x,z),b=q[0],c=q[1];
    if(c&&b>=0){if(b<CAIS.larga)h=CAIS.y;}else if(b<72&&T.lava(x,z)[0]>0)h=T.margem(x,z,b,h);return h;};
  /* ================= CASAS: lotes ao longo das ruas ================= */
  const canto=(o,m=0)=>{const c=Math.cos(o.rot),s=Math.sin(o.rot);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const u=a*(o.w/2+m),v=b*(o.d/2+m);return[o.x+u*c-v*s,o.z+u*s+v*c];});};
  const bate=(A,B)=>{for(const[P,Q]of[[A,B],[B,A]])for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],nx=b[1]-a[1],nz=a[0]-b[0];let m=-1e9,k=1e9;for(const p of P)m=Math.max(m,p[0]*nx+p[1]*nz);for(const p of Q)k=Math.min(k,p[0]*nx+p[1]*nz);if(k>=m-1e-6)return false;}return true;};
  let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};
  const CASAS=[],FIX=M.filter(m=>!m.sob&&!m.nota).map(m=>canto(m,2.2));
  const longe=(x,z,m)=>RUAS.every(r=>naLinha(r.l,x,z)[0]>r.larga/2+r.portico+m);
  const cabe=(o)=>{const c=canto(o,.35);const pts=[[o.x,o.z]];for(let i=0;i<=4;i++)for(let j=0;j<=4;j++)pts.push([mix(mix(c[0][0],c[1][0],i/4),mix(c[3][0],c[2][0],i/4),j/4),mix(mix(c[0][1],c[1][1],i/4),mix(c[3][1],c[2][1],i/4),j/4)]);for(const p of pts){if(!dentro(MURO,p[0],p[1])||naLinha([...MURO,MURO[0]],p[0],p[1])[0]<5||!longe(p[0],p[1],.25))return false;if(naLinha(AQUEDUTO.p,p[0],p[1])[0]<3.2)return false;}
    const ys=c.map(p=>hoje(...p));if(Math.max(...ys)-Math.min(...ys)>5.5)return false;
    if(FIX.some(f=>bate(f,c)))return false;for(const k of CASAS)if(hyp(k.x-o.x,k.z-o.z)<24&&bate(k.c,c))return false;o.c=c;return true;};
  const poe=(x,z,dx,dz,w,d,rua)=>{const o={x,z,w,d,rot:Math.atan2(dz,dx),rua,f:0,andar:1+(rnd()<.62)+(rnd()<.2)};if(!cabe(o))return false;const r=rnd();o.t=r<.10?'cupula':r<.34?'abobada':r<.58?'terraco':'telha';CASAS.push(o);return true;};
  for(const fila of[0,1])for(const r of RUAS){const L=comp(r.l);for(const lado of[-1,1])for(let s=5;s<L-4;){const w=7.5+rnd()*4.5,d=8+rnd()*3.5,p=ponto(r.l,s+w/2),k=lado*(r.larga/2+r.portico+.6+d/2+fila*(d+3.2+rnd()*2.5)),ok=poe(p[0]-p[3]*k,p[1]+p[2]*k,p[2],p[3],w,d,r.id);if(ok)CASAS[CASAS.length-1].f=-lado;s+=ok?w+(rnd()<.16?3.2:.5):3;}}
  /* ================= CONFERIDOR ================= */
  const confere=()=>{const E=[],I={ponte_m:Math.round(comp(PONTE.p))};const falta=(k,t)=>{if(k)E.push(t);};
    I.muro_m=Math.round(comp([...MURO,MURO[0]]));I.area_ha=+(area(MURO)/1e4).toFixed(1);I.larg=Math.round(Math.max(...MURO.map(p=>p[0]))-Math.min(...MURO.map(p=>p[0])));I.fundo=Math.round(Math.max(...MURO.map(p=>p[1]))-Math.min(...MURO.map(p=>p[1])));I.casas=CASAS.length;I.torres=TORRES.length;
    I.ruas=RUAS.map(r=>{const L=comp(r.l),k=rampa(r.perfil),m=mexe(r.perfil);falta(!r.escada&&k>.185,r.nome+': rampa de '+(k*100).toFixed(0)+'%');falta(Math.max(...m)>9,r.nome+': corte ou aterro de '+Math.max(...m).toFixed(0)+' m');return[r.nome,Math.round(L)+' m','pior rampa '+(k*100).toFixed(0)+'%'+(r.escada?' (degraus)':''),'corte '+m[0].toFixed(1),'aterro '+m[1].toFixed(1)];});
    {const k=rampa(ESTRADA.perfil),m=mexe(ESTRADA.perfil);I.estrada=[Math.round(ESTRADA.comp)+' m','pior rampa '+(k*100).toFixed(1)+'%','corte até '+m[0].toFixed(0)+' m','aterro até '+m[1].toFixed(0)+' m'];falta(k>.17,'estrada mais íngreme que 17%');falta(Math.max(...m)>14,'corte ou aterro da estrada acima de 14 m');}
    /* todo marco se alcança por uma rua, e nenhum pisa em rua */
    for(const m of M){if(m.sob||m.nota)continue;let d=1e9;const cc=canto(m);for(const p of cc.flatMap((a,i)=>[0,.25,.5,.75].map(t=>[mix(a[0],cc[(i+1)%4][0],t),mix(a[1],cc[(i+1)%4][1],t)])))for(const r of RUAS)d=Math.min(d,naLinha(r.l,p[0],p[1])[0]-r.larga/2-r.portico);falta(d>14,m.nome+' longe da rua: '+d.toFixed(0)+' m');if(!m.piso){let dd=1e9;for(let i=0;i<=20;i++)for(let j=0;j<=20;j++){const c=Math.cos(m.rot),s=Math.sin(m.rot),u=(i/20-.5)*m.w,v=(j/20-.5)*m.d,x=m.x+u*c-v*s,z=m.z+u*s+v*c;for(const r of RUAS){const q=naLinha(r.l,x,z)[0]-r.larga/2-r.portico;if(q<dd)dd=q;}if(!dentro(MURO,x,z))falta(!m._f&&(m._f=1),m.nome+' passa do muro');}falta(dd<0,m.nome+' em cima da rua: '+dd.toFixed(1)+' m');}
      const ys=canto(m).map(p=>hoje(...p));(I.marcos=I.marcos||[]).push([m.nome,m.w+'×'+m.d,'piso '+m.y,'chão hoje '+Math.min(...ys).toFixed(0)+' a '+Math.max(...ys).toFixed(0)]);}
    for(let i=0;i<M.length;i++)for(let j=i+1;j<M.length;j++)if(!M[i].sob&&!M[j].sob&&!M[i].nota&&!M[j].nota&&bate(canto(M[i]),canto(M[j])))E.push(M[i].nome+' bate em '+M[j].nome);
    for(const p of PORTAS)falta(naLinha([...MURO,MURO[0]],p.x,p.z)[0]>6,p.nome+' fora do muro');
    /* ruas ligadas entre si */
    const V=new Set(['coberta']);for(let k=0;k<6;k++)for(const r of RUAS)if(!V.has(r.id))for(const q of RUAS)if(V.has(q.id)&&(r.l.some(p=>naLinha(q.l,p[0],p[1])[0]<3)))V.add(r.id);falta(V.size<RUAS.length,'ruas soltas: '+RUAS.filter(r=>!V.has(r.id)).map(r=>r.nome));
    let v=0;for(let x=6440;x<6800;x+=5)for(let z=-340;z<-150;z+=5)v+=Math.max(0,hoje(x,z)-novo(x,z))*25;I.corte_da_boca_m3=Math.round(v);let mb=0;for(let x=6500;x<6720;x+=5){const q=ponto(BRACO,0);mb=Math.max(mb,hoje(x,-257));}I.serra_cortada_m=+mb.toFixed(0);
    return{erros:E,...I};};
  /* o que vai para o jogo (ferramentas/morviel.py): tudo já resolvido, com as cotas de rua a cada 4 m */
  const assa=()=>{const r1=v=>Math.round(v*10)/10,r2=v=>Math.round(v*100)/100,via=(L,P)=>P.map(q=>{const p=ponto(L,q[0]);return[r1(p[0]),r1(p[1]),r2(q[1])];});
    return JSON.stringify({AGUA:AGUA.map(p=>[r1(p[0]),r1(p[1]),p[2]]),BRACO:BRACO.map(p=>p.map(r1)),MURO:MURO.map(p=>p.map(r1)),MAR:MAR_M.length,TORRES:TORRES.map(p=>p.map(r1)),RUAS:RUAS.map(r=>({id:r.id,w:r.larga,po:r.portico,esc:r.escada||0,L:via(r.l,r.perfil)})),ESTRADA:{w:ESTRADA.larga,L:via(ESTRADA.p,ESTRADA.perfil)},
      M:M.map(({nome,n,nota,...m})=>m),CASAS:CASAS.map(c=>[r1(c.x),r1(c.z),r1(c.w),r1(c.d),Math.round(c.rot*1000)/1000,c.andar,c.t,c.f]),PORTAS:PORTAS.map(p=>[p.id,r1(p.x),r1(p.z)]),PONTE:{a:PONTE.p[0].map(r1),b:PONTE.p[1].map(r1),w:PONTE.larga,n:PONTE.arcos,y:PONTE.y},AQ:AQUEDUTO.p,BOCA:BOCA.torres,FAROL,VULCAO,CAIS});};
  window.ANATHELION={assa,T,BRACO,braco,CAIS,beira,MURO,MAR_M,TERRA,TORRES,RUAS,M,PORTAS,PONTE,perfil,AQUEDUTO,BOCA,FAROL,VULCAO,ESTRADA,CASAS,hoje,novo,naLinha,comp,ponto,dentro,area,canto,confere,mix,ss,clamp,R};
}
