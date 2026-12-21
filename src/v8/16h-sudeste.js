/* ---------- V8.16h — O SUDESTE: CHÃO E TRAÇADO DA ESTRADA DE UKHUMAR ----------
   A rua de Ukhumar sai da vila para o sudeste e sobe reta até a Boca do Vento, uma sela
   larga onde o vento assobia na pedra. Do outro lado começa a Terra das Pedras em Pé:
   chão vermelho, seco, mesas de pedra e, no meio, a cidade dos rostos. Depois dela, só
   paredões. A cunha vai de 86° (encosta no nordeste, 16d) a 160° (o chão de Salmoura, 15).
   Mesmo molde de 16f: aqui as contas, em 84e o que se vê. */
{
  const {mix,ss,clamp,fbm}=V8,hyp=Math.hypot,R2D=180/Math.PI;
  const _den=V8.dentes,_gl=groundH;
  const rumo=(x,z)=>((Math.atan2(x,-z)*R2D)%360+360)%360;
  const qR=r=>Math.pow(clamp((r-196)/854,0,1),1/1.35);
  /* ---- caminhos: pontos a cada 2 m e uma grade para achar o mais perto ---- */
  const caminho=(pts,GS=16)=>{const N=pts.length-1,PX=new Float32Array(N+1),PZ=new Float32Array(N+1);pts.forEach((p,i)=>{PX[i]=p[0];PZ[i]=p[1];});
    let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<=N;i++){x0=Math.min(x0,PX[i]);x1=Math.max(x1,PX[i]);z0=Math.min(z0,PZ[i]);z1=Math.max(z1,PZ[i]);}
    x0-=700;z0-=700;x1+=700;z1+=700;const GW=Math.ceil((x1-x0)/GS),GH=Math.ceil((z1-z0)/GS),G=new Uint16Array(GW*GH);
    for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const x=x0+(i+.5)*GS,z=z0+(j+.5)*GS;let b=1e12,k=0;for(let n=0;n<=N;n+=5){const d=(PX[n]-x)**2+(PZ[n]-z)**2;if(d<b){b=d;k=n;}}G[j*GW+i]=k;}
    const out=[0,0,0];
    /* devolve [distância, índice fracionário, lado (+ à direita de quem anda)] */
    const perto=(x,z)=>{const i=clamp(Math.floor((x-x0)/GS),0,GW-1),j=clamp(Math.floor((z-z0)/GS),0,GH-1),k=G[j*GW+i];let b=1e12,m=k;
      for(let n=Math.max(0,k-14),e=Math.min(N,k+14);n<=e;n++){const d=(PX[n]-x)**2+(PZ[n]-z)**2;if(d<b){b=d;m=n;}}
      const a=Math.max(0,m-1),c=Math.min(N,m+1),ux=PX[c]-PX[a],uz=PZ[c]-PZ[a],l=ux*ux+uz*uz||1,t=clamp(((x-PX[a])*ux+(z-PZ[a])*uz)/l,0,1),qx=PX[a]+ux*t,qz=PZ[a]+uz*t;
      out[0]=hyp(qx-x,qz-z);out[1]=a+(c-a)*t;out[2]=Math.sign((x-qx)*uz-(z-qz)*ux)||1;return out;};
    return{N,PX,PZ,perto,box:[x0,z0,x1,z1]};};
  const spline=(P,passo=2)=>{const C=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(p[0],0,p[1])),false,'centripetal');C.arcLengthDivisions=Math.max(200,P.length*60);C.updateArcLengths();
    const L=C.getLength(),n=Math.max(2,Math.round(L/passo)),o=[];for(let i=0;i<=n;i++){const p=C.getPointAt(i/n);o.push([p.x,p.z]);}return o;};
  /* ---- a subida da Boca: eixo da rampa, de A (pé) a K (sela) ---- */
  const A={x:208,z:120},K={x:594,z:371};
  const AX=K.x-A.x,AZ=K.z-A.z,AL=hyp(AX,AZ),ex=AX/AL,ez=AZ/AL,nx=-ez,nz=ex;
  const eixo=(x,z)=>{const dx=x-A.x,dz=z-A.z;return[dx*ex+dz*ez,dx*nx+dz*nz];};
  const doEixo=(t,l)=>[A.x+ex*t+nx*l,A.z+ez*t+nz*l];
  const LE=14,LO=-14,RV=0;/* lances vão de LO (lado do Covil) a LE (lado do Ferreiro); curva de raio RV */
  const TL=AL,zig=[];/* a Boca: reta, com uma curva mansa de 14 m para cada lado */
  {const n=Math.round(AL/2);for(let k=0;k<=n;k++){const t=k/n*AL;if(t<8)continue;/* a chegada já passou do pé: sem voltar */zig.push(doEixo(t,14*Math.sin(t/AL*Math.PI*2)));}}
  /* ---- a Terra das Pedras em Pé: da Boca a Ukhumar ---- */
  const F={x:2560,z:1980};/* o lago dos retratos, no meio da praça */
  const UX=0.7739,UZ=0.6333;/* rumo do vale, de quem chega: sudeste */
  const VALE=spline([[555, 339],[594, 371],[861, 550],[1110, 845],[1477, 1029],[1736, 1344],[2090, 1543],[2323, 1812],[F.x,F.z],[F.x+UX*200,F.z+UZ*200],[F.x+UX*520,F.z+UZ*520]],4);
  const V=caminho(VALE,16);
  const VL=V.N*4;/* comprimento do vale em m (pontos a cada 4 m, aproximado) */
  const tF=V.perto(F.x,F.z)[1]*4;/* onde a cidade fica no vale */
  /* ---- traçado inteiro: rua da vila, chegada ao pé da rampa, zigue-zague, sela, vale ---- */
  const chegada=spline([[80,40],[98,52],[124,70],[152,88],[180,104],[A.x,A.z],doEixo(6,0)],2);
  while(chegada.length&&hyp(chegada[chegada.length-1][0]-A.x,chegada[chegada.length-1][1]-A.z)<5)chegada.pop();
  const descida=spline([K,[718, 457],[920, 604],[1078, 806],[1284, 949],[1512, 1065],[1681, 1253],[1853, 1438],[2083, 1551],[2253, 1739],[2447, 1896],[F.x,F.z]].map(p=>Array.isArray(p)?p:[p.x,p.z]),2);
  const TODOS=[...chegada.slice(0,-0||undefined),...zig,...descida.slice(1)];
  /* reamostra a 2 m: o zigue-zague tem pontos irregulares nas curvas */
  const pts=[TODOS[0]];{let acc=0;for(let i=1;i<TODOS.length;i++){const a=TODOS[i-1],b=TODOS[i],l=hyp(b[0]-a[0],b[1]-a[1]);let s=2-acc;while(s<=l){const u=s/l;pts.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]);s+=2;}acc=l-(s-2);}}
  const E=caminho(pts,16),N=E.N,PX=E.PX,PZ=E.PZ,LEN=N*2;
  /* índices onde cada parte começa: pé da rampa e sela */
  let iA=0,iK=0;{let bA=1e9,bK=1e9;for(let i=0;i<=N;i++){const a=hyp(PX[i]-A.x,PZ[i]-A.z),k=hyp(PX[i]-K.x,PZ[i]-K.z);if(a<bA){bA=a;iA=i;}if(k<bK){bK=k;iK=i;}}}
  /* ---- a forma da terra ---- */
  const HK=100;/* altura da estrada na Boca: a crista passa de 120 ali */
  /* fundo do vale: desce da Boca para a terra vermelha; a cidade fica numa mesa baixa */
  const fundo=t=>{t=Math.min(t,tF);return mix(HK-2,46,ss(0,800,t))-8*ss(900,tF*.9,t)+12*ss(tF-260,tF,t);};
  /* largura do fundo e altura das paredes do vale, por trecho */
  const meia=t=>mix(30,230,ss(60,900,t))+60*ss(1500,tF,t);
  /* as mesas de pedra vermelha em volta da planície */
  const MAC=[[3250,2350,230,560,400,Math.PI*.25,.6],[1700,2050,160,420,330,Math.PI*.9,.55],[2350,1150,190,470,360,-Math.PI*.6,.6],[1300,1000,150,380,300,-Math.PI*.7,.6]];/* expoente baixo: topo chato, paredão */
  const macico=(x,z)=>{let s=0,mx=0;for(const m of MAC){const dx=x-m[0],dz=z-m[1],d=hyp(dx,dz);if(d>m[3])continue;const c=d>1e-3?(dx*Math.cos(m[5])+dz*Math.sin(m[5]))/d:0,R=m[4]+(m[3]-m[4])*(1-c)*.5,u=1-d/R;if(u<=0)continue;const h=m[2]*Math.pow(u,m[6]);s+=Math.exp(h/30);mx=Math.max(mx,h);}
    if(mx<=0)return 0;const rv=1-Math.abs(fbm(x*.0062+11,z*.0062+4,4)*2-1);return Math.max(0,30*Math.log(s))*(.82+.3*rv);};
  const vale=(x,z)=>{const o=V.perto(x,z),la=o[0],t=o[1]*4,f=fundo(t),w=meia(t);
    const sobe=ss(w*.55,w+260,la),rid=1-Math.abs(fbm(x*.0045+5,z*.0045+2,5)*2-1),big=fbm(x*.0019+1,z*.0019+9,3);
    let h=f+.03*la+Math.pow(sobe,1.35)*(90+120*big)*(.7+.5*rid)*mix(1,.6,ss(800,tF,t))+(fbm(x*.03,z*.03,3)-.5)*3*ss(10,60,la);
    /* a parede não é lisa: espigões, estrato em degrau e cascalho no pé */
    const cr=1-Math.abs(fbm(x*.011+3,z*.011+8,4)*2-1),pa=ss(.04,.35,sobe),es=h/8.5+fbm(x*.006+1,z*.006+6,3)*1.6,fr=es-Math.floor(es);
    h+=pa*((cr-.5)*44+(ss(.55,.8,fr)-.5)*5.5*ss(.3,.7,sobe))+(1-pa)*(fbm(x*.08+2,z*.08+5,2)-.5)*1.4*ss(8,40,la);
    /* depois da cidade, os paredões */
    h+=Math.pow(ss(tF+160,tF+560,t),1.3)*170;
    return{h:Math.max(h,f+macico(x,z)*ss(w*.35,w+120,la)),t,la,w};};
  /* ---- setor que o sudeste comanda: a cunha entre o nordeste e Salmoura ---- */
  const setor=b=>ss(86,96,b)*ss(160,148,b);/* o nordeste (16d) acaba na linha z 40, que corta entre 91° e 96°: começa antes, sem fresta */
  const crista=V8.crista,rK=hyp(K.x,K.z);
  /* altura final que o anel desenha e o pé pisa, fora da vila (r>=196) */
  const alturaU=(x,z,cru)=>{const r=hyp(x,z),b=rumo(x,z),D=_den(x,z),q=qR(r),sz=ss(186,214,z);let h=mix(D.h+6*(1-q),_gl(x,z),sz);/* ao sul de z 186 a base é o chão de Salmoura (15) */
    const ws=setor(b);if(ws<=0&&r<1050)return h;
    /* longe, fora do setor: o planalto de trás da crista vira serra */
    if(r>1050&&sz<1){const rid=1-Math.abs(fbm(x*.0038+7,z*.0038+1,5)*2-1);h+=(rid-.45)*90*ss(1050,1500,r)*(1-sz);}
    if(ws>0){const C=crista(b),di=C.r-r,V_=vale(x,z),wv=Math.max(ss(-10,-190,di),ss(rK-70,rK+50,r))*ws;h=mix(h,V_.h,wv);}
    /* a rampa do Colo, escavada no flanco */
    const [t,l]=eixo(x,z);if(t>-80&&t<AL+90&&l>LO-RV-260&&l<LE+RV+260){const hr=rampa(t);/* a Boca é uma sela larga: o anel da serra é grosso demais para garganta estreita */
      const w=Math.pow(ss(LO-RV-240,LO-RV-20,l)*ss(LE+RV+240,LE+RV+20,l),.7)*ss(-70,8,t)*ss(AL+80,AL+5,t);if(w>0)h=mix(h,hr,w);}
    if(V8.cidadeU&&!cru)h=V8.cidadeU(x,z,h);/* Ukhumar: a mesa dos rostos (16i) */
    return h;};
  let hA=12;const rampa=t=>mix(hA,HK,clamp(t/AL,0,1))+(t>AL?-(t-AL)*.06:0)+(fbm(t*.04,3.3,2)-.5)*1.2;
  hA=_gl(A.x,A.z);
  /* ---- altura da estrada ---- */
  const PH=new Float32Array(N+1);
  {const R=new Float32Array(N+1);for(let i=0;i<=N;i++){const x=PX[i],z=PZ[i];
      if(i<=iA)R[i]=mix(_gl(x,z),hA,ss(iA-40,iA,i));else if(i<=iK){const [t]=eixo(x,z);R[i]=rampa(t);}else{const o=V.perto(x,z);R[i]=mix(HK,Math.min(HK,fundo(o[1]*4)),ss(0,60,i-iK));}}
    for(let i=0;i<=N;i++){let s=0,c=0;const w=Math.min(i<iK&&i>iA?3:10,i,N-i);for(let k=-w;k<=w;k++){s+=R[i+k];c++;}PH[i]=s/c;}}
  const piso=s=>{const i=clamp(Math.floor(s),0,N-1);return mix(PH[i],PH[i+1],s-i);};
  /* o chão que se pisa: alturaU, e perto da estrada o leito dela */
  const fora=(x,z)=>{const o=E.perto(x,z),d=o[0],s=o[1];let h=hyp(x,z)<196?_gl(x,z):alturaU(x,z);if(d<15)h=mix(piso(s)-.10*ss(2.2,.6,d),h,ss(2.4,15,d));return h;};
  /* onde o sudeste vale: na cunha; dentro do anel só perto da estrada */
  const noU=(x,z)=>{if(x<40)return 0;const r=hyp(x,z);if(r<120)return 0;const b=rumo(x,z);if(b<86||b>=160)return 0;return 1;};
  groundH=function(x,z){if(!noU(x,z))return _gl(x,z);const r=hyp(x,z);
    if(r<215&&Math.abs(x)<215&&Math.abs(z)<215){const o=E.perto(x,z);if(o[0]>40&&r<196)return _gl(x,z);
      const k=Math.max(ss(40,16,o[0])*ss(120,150,r),ss(186,214,r)*setor(rumo(x,z)));if(k<=0)return _gl(x,z);return mix(_gl(x,z),fora(x,z),k);}
    if(setor(rumo(x,z))<=0&&r<1050)return _gl(x,z);
    return fora(x,z);};
  /* o anel do horizonte lê V8.dentes: no setor ele passa a desenhar a rampa, o passo e o vale */
  V8.dentes=function(x,z){const D=_den(x,z),r=hyp(x,z),b=rumo(x,z);if(setor(b)<=0||r<120)return D;const q=qR(r);
    const o=E.perto(x,z);let h=alturaU(x,z);if(o[0]<15)h=mix(piso(o[1])-.1,h,ss(2.4,15,o[0]));if(o[0]<26)D.mata=(D.mata||0)*ss(9,26,o[0]);D.h=Math.max(0,h-6*(1-q)-(Math.abs(x)<218&&Math.abs(z)<218?2.2:0));/* dentro do quadrado o chão de base manda: o anel fica por baixo */
    const V_=vale(x,z);if(V_.la<V_.w+140&&r>crista(b).r){D.verde=Math.max(D.verde||0,ss(V_.w+60,V_.w*.6,V_.la)*.8);D.mata=Math.max(D.mata||0,ss(V_.w*.5,V_.w+40,V_.la)*ss(V_.w+260,V_.w+90,V_.la)*.9);D.neve*=ss(150,230,h);}
    return D;};
  const lado=(m,off)=>{const i=clamp(Math.round(m/2),0,N-1),dx=PX[i+1]-PX[i],dz=PZ[i+1]-PZ[i],l=hyp(dx,dz)||1;return{x:PX[i]-dz/l*off,z:PZ[i]+dx/l*off,yaw:Math.atan2(dx,dz),m};};
  V8.sudeste={UX,UZ,tF,em:E.perto,N,PX,PZ,PH,LEN,iA,iK,A,K,F,piso,altura:alturaU,vale,fundo,meia,eixo,doEixo,AL,noU,lado,setor,rumo,d:(x,z)=>E.perto(x,z)[0],valeEm:V.perto};
  V8.ladoU=lado;
  /* ---- o que segura o passo: encosta e nada mais, perto da estrada e no vale ---- */
  const solidos=V8.solidosU=new Map(),LIMQ=WORLD/2;
  const _col=collide;collide=function(pos,r,zone='vila'){
    if(zone!=='vila'||!noU(pos.x,pos.z))return _col(pos,r,zone);
    const d0=hyp(pos.x,pos.z),D=E.perto(pos.x,pos.z)[0],dentro=Math.abs(pos.x)<LIMQ&&Math.abs(pos.z)<LIMQ;
    if(dentro&&D>34&&d0<230)return _col(pos,r,zone);
    if(d0<230)for(const o of obstacles){const dx=pos.x-o.x,dz=pos.z-o.z,d=hyp(dx,dz),m=o.r+r;if(d<m&&d>.001){pos.x=o.x+dx/d*m;pos.z=o.z+dz/d*m;}}
    for(const L of solidos.values())if(pos.x>L.x0-3&&pos.x<L.x1+3&&pos.z>L.z0-3&&pos.z<L.z1+3)for(const o of L.l){const dx=pos.x-o.x,dz=pos.z-o.z;if(dx>4||dx<-4||dz>4||dz<-4)continue;const d=hyp(dx,dz),m=o.r+r;if(d<m&&d>.001){pos.x=o.x+dx/d*m;pos.z=o.z+dz/d*m;}}
    for(const L of V8.solidosLonge.values())if(pos.x>L.x0-3&&pos.x<L.x1+3&&pos.z>L.z0-3&&pos.z<L.z1+3)for(const o of L.l){const dx=pos.x-o.x,dz=pos.z-o.z;if(dx>4||dx<-4||dz>4||dz<-4)continue;const d=hyp(dx,dz),m=o.r+r;if(d<m&&d>.001){pos.x=o.x+dx/d*m;pos.z=o.z+dz/d*m;}}/* as árvores das células de Salmoura */
    if(V8.ukhumarBate)V8.ukhumarBate(pos,r);
    if(D>9&&!(V8.ukhumarPlano&&V8.ukhumarPlano(pos.x,pos.z))){const e=1.2,gx=(groundH(pos.x+e,pos.z)-groundH(pos.x-e,pos.z))/(2*e),gz=(groundH(pos.x,pos.z+e)-groundH(pos.x,pos.z-e))/(2*e),l=hyp(gx,gz);
      if(l>.95){const k=Math.min(.5,(l-.95)*.45);pos.x-=gx/l*k;pos.z-=gz/l*k;}}
    /* além de Ukhumar, os paredões: não se passa */
    {const du=(pos.x-F.x)*UX+(pos.z-F.z)*UZ;if(du>380){pos.x-=UX*(du-380);pos.z-=UZ*(du-380);}}};
  /* o aperto da névoa: na estrada para de crescer, como ao sul */
  const _dv=V8.distVila;V8.distVila=(x,z)=>{if(!noU(x,z))return _dv(x,z);const d=hyp(x,z),e=E.perto(x,z)[0];if(d<185&&e>30)return _dv(x,z);
    const a=ss(150,215,d);const L=V8.abrigosU&&V8.abrigosU.some(q=>hyp(q.x-x,q.z-z)<16),urb=V8.emUkhumar&&V8.emUkhumar(x,z);
    return mix(_dv(x,z),urb?40:L?50:104+34*ss(14,90,e)+(dayCycle.isNight?16*ss(5,30,e):0),a);};
}
/* abrigos e sinos da estrada de Ukhumar; 79 acende os fogos dos abrigos */
{const N=V8.sudeste,lado=N.lado,mK=N.iK*2;
 V8.abrigosU=[['O Abrigo da Boca',mK+40,-11],['O Abrigo das Pedras',Math.round(N.LEN*.66),11]].map(([n,m,o])=>({n,o,...lado(m,o)}));
 V8.sinosU=[N.iA*2+300,mK+700,N.LEN-600].map((m,i)=>({...lado(m,i%2?-4.6:4.6),i}));
 V8.marcoRosto=lado(mK,6.2);
 V8.fogosLonge.push(...V8.abrigosU.map(a=>[a.x,groundH(a.x,a.z)+.14,a.z,.8,24,22]));}
