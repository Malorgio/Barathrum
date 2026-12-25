/* ---------- V8.52a — AURELIA, OS ARREDORES: A VINHA, A PLANTA ----------
   A vinha da casa Aûre fora do portão, da prévia aprovada em 22/12 (previas/arredores-aurelia). O chão da ilha ali
   quase não mudou: cada lugar ficou onde foi aprovado. Só contas: chão em degraus, caminhos, o que segura o passo e
   onde nada nasce. A obra é assada por ferramentas/arredores-aurelia.py, que lê este mesmo arquivo; o jogo monta em 88j2.
   Medidas de Aurelia: u para dentro da cidade, v à direita de quem chega, altura sobre H0. */
{
  const {ss,mix,clamp}=V8,A=V8.aurelia,{H0,local,mundo}=A,hyp=Math.hypot,AR=V8.arredA={};
  const RG=AR.RG={u0:-500,u1:-62,v0:-262,v1:212};
  /* eixo da estrada do jogo, medido no chão */
  const EX=[[-520,-27.5],[-500,-26.2],[-400,-26],[-360,-25.2],[-300,-24.4],[-260,-22.4],[-220,-19.8],[-180,-17],[-140,-13.2],[-120,-10.8],[-100,-5],[-80,0],[-40,0]];
  const via=AR.via=u=>{if(u<=EX[0][0])return EX[0][1];for(let i=1;i<EX.length;i++)if(u<=EX[i][0])return mix(EX[i-1][1],EX[i][1],(u-EX[i-1][0])/(EX[i][0]-EX[i-1][0]));return 0;};
  const LOTE=AR.LOTE={casa:[[-400,-14],[-268,-6],[-268,112],[-196,114],[-200,190],[-392,176]],baixo:[[-395,-60],[-256,-42],[-124,-32],[-118,-96],[-150,-206],[-385,-222]],oliva:[[-186,14],[-96,14],[-88,60],[-70,100],[-100,160],[-186,160]]};
  const PATIO=AR.PATIO={u0:-262,u1:-181,v0:14,v1:106,y:2.7};
  /* a adega: o piso fica no nível do pátio e a terra sobe por cima dela (na prévia o piso descia 2,3 m) */
  const ADEGA=AR.ADEGA={u0:-206,u1:-184,v:84,b:3.1};
  const TANQUE=AR.TANQUE={u:-216,v:-56,a:15,b:9,y:1.25};
  AR.FORCA={u:-428,v:-9};AR.MARCO={u:-306};AR.ANCIA={u:-190,v:12};AR.MAUS={u:-150,v:120};AR.ESTAB={u:-116,v:-36};AR.MERC={u:-112,v:27};AR.GUARITA={u:-330,v:4};
  const AQ=AR.AQ=[[31,-82],[8,-112],[-46,-142],[-120,-160],[-210,-168],[-300,-196],[-420,-262]];
  const TRILHAS=[{l:4.2,p:[[-246,-20],[-240,-8],[-234,14],[-232,40]]},{l:3,p:[[-262,40],[-300,42],[-396,40]]},{l:2.6,p:[[-232,-19],[-222,-46],[-228,-64],[-226,-120],[-226,-215]]},{l:2.4,p:[[-202,60],[-186,64],[-150,66],[-96,60]]},{l:4,p:[[-420,-26],[-424,-6],[-440,60],[-470,140]]},{l:3.4,p:[[-420,-27],[-432,-80],[-470,-150]]},{l:2.2,p:[[-150,66],[-150,112]]}];
  const dPoli=AR.dPoli=(p,u,v)=>{let m=1e9;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],x=b[0]-a[0],y=b[1]-a[1],t=clamp(((u-a[0])*x+(v-a[1])*y)/(x*x+y*y),0,1);m=Math.min(m,hyp(u-a[0]-x*t,v-a[1]-y*t));}return m;};
  const dTrilha=AR.dTrilha=(u,v)=>{let m=1e9;for(const t of TRILHAS)m=Math.min(m,dPoli(t.p,u,v)-t.l/2);return m;};
  const dentro=(P,u,v)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>v)!==(b[1]>v)&&u<(b[0]-a[0])*(v-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;};
  const em=AR.em=(k,u,v)=>dentro(LOTE[k],u,v),FEC=AR.FEC=Object.fromEntries(Object.entries(LOTE).map(([k,p])=>[k,[...p,p[0]]]));
  const doPatio=(u,v)=>hyp(Math.max(PATIO.u0-u,0,u-PATIO.u1),Math.max(PATIO.v0-v,0,v-PATIO.v1)),doTanque=(u,v)=>hyp(Math.max(Math.abs(u-TANQUE.u)-TANQUE.a/2,0),Math.max(Math.abs(v-TANQUE.v)-TANQUE.b/2,0));
  /* degraus: cada faixa segue o chão alisado do meio dela; o muro de arrimo cobre a emenda */
  const DEG=AR.DEG={casa:[24,42,60,78,96,114,132,150,168,186],baixo:[-44,-62,-80,-98,-116,-134,-152,-170,-188,-206],oliva:[36,58,80,102,124,146]};
  const _g=groundH;AR.antes=(u,v)=>{const p=mundo(u,v);return _g(p[0],p[1])-H0;};
  const S0=20,NU=30,NV=32;let L=null;
  const lisa=AR.lisa=(u,v)=>{if(!L){const q=new Float32Array(NU*NV);for(let j=0;j<NV;j++)for(let i=0;i<NU;i++)q[j*NU+i]=AR.antes(-580+i*S0,-310+j*S0);L=new Float32Array(NU*NV);for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){let s=0,w=0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const x=i+a,y=j+b;if(x<0||y<0||x>=NU||y>=NV)continue;const k=a||b?1:2;s+=q[y*NU+x]*k;w+=k;}L[j*NU+i]=s/w;}}
    const a=clamp((u+580)/S0,0,NU-1.001),b=clamp((v+310)/S0,0,NV-1.001),i=a|0,j=b|0,f=a-i,g=b-j,k=j*NU+i;return mix(mix(L[k],L[k+1],f),mix(L[k+NU],L[k+NU+1],f),g);};
  const banda=(k,u,v)=>{const D=DEG[k],s=k==='baixo'?-1:1;let a=null,b=null;for(let i=0;i<D.length;i++)if(s*v>=s*D[i]){a=D[i];b=D[i+1]??D[i]+s*18;}if(a===null){a=D[0]-s*18;b=D[0];}const m=(a+b)/2;return lisa(u,m)+(v-m)*.012*s;};
  const DE=AR.DE=(u,v)=>{const e=Math.abs(v-via(u));let h=null;for(const k in LOTE)if(em(k,u,v)){const q=ss(0,7,dPoli(FEC[k],u,v))*ss(5,12,e);if(q>0)h=[k,q];break;}return h;};
  const chao=(u,v,h)=>{const l=DE(u,v);if(l)h=mix(h,banda(l[0],u,v),l[1]);const e=ss(4.5,10,Math.abs(v-via(u)));
    const p=doPatio(u,v);if(p<9)h=mix(PATIO.y,h,ss(0,9,p));const t=doTanque(u,v);if(t<7)h=mix(TANQUE.y,h,ss(1.4,7,t));
    for(const[q,r]of[[AR.MAUS,7],[AR.ESTAB,10]]){const d=hyp(u-q.u,v-q.v);if(d<r+7)h=mix(lisa(q.u,q.v),h,Math.max(ss(r,r+7,d),1-e));}return h;};
  const fora=(u,v)=>u<RG.u0||u>(v<-84?45:RG.u1)||v<RG.v0||v>RG.v1;
  const r2=(X,Z)=>{const p=mundo(-281,-25);return(X-p[0])**2+(Z-p[1])**2;},R2=330*330;
  groundH=(X,Z)=>{const h=_g(X,Z);if(r2(X,Z)>R2)return h;const[u,v]=local(X,Z);return fora(u,v)?h:H0+chao(u,v,h-H0);};
  AR.solo=(u,v)=>{const p=mundo(u,v);return groundH(p[0],p[1])-H0;};
  /* ---- chão batido, terra de vinha, e nada que nasça sozinho dentro dos lotes ---- */
  const obra=(u,v)=>doPatio(u,v)<2||doTanque(u,v)<2||hyp(u-AR.MAUS.u,v-AR.MAUS.v)<8||hyp(u-AR.ESTAB.u,v-AR.ESTAB.v)<11||hyp(u-AR.MERC.u,v-AR.MERC.v)<9||hyp(u-AR.FORCA.u,v-AR.FORCA.v-3)<7||hyp(u-AR.GUARITA.u,v-AR.GUARITA.v)<4||hyp(u-AR.ANCIA.u,v-AR.ANCIA.v)<7;
  AR.livreDe=(u,v)=>!obra(u,v)&&dPoli(AQ,u,v)>3.2;
  const vinha=(u,v)=>em('casa',u,v)||em('baixo',u,v);
  {const I=V8.ilha,l=I.livre,p=I.pele;
   I.livre=(X,Z)=>{if(r2(X,Z)<R2){const[u,v]=local(X,Z);if(!fora(u,v)&&(vinha(u,v)||em('oliva',u,v)||obra(u,v)||dTrilha(u,v)<1.5||dPoli(AQ,u,v)<5))return false;}return l(X,Z);};
   I.pele=(R,X,Z)=>{p(R,X,Z);if(r2(X,Z)>R2)return R;const[u,v]=local(X,Z);if(fora(u,v))return R;let t=0;const d=dTrilha(u,v);if(d<1.5)t=ss(1.4,-.5,d)*.95;if(obra(u,v))t=Math.max(t,.86);else if(vinha(u,v))t=Math.max(t,.62+.2*Math.sin(u*.21)*Math.sin(v*.17));else if(em('oliva',u,v))t=Math.max(t,.3);if(t>0){R.t=Math.max(R.t,t);R.g*=1-t;}return R;};
   const sc=V8.semCapim;V8.semCapim=(X,Z)=>{if(r2(X,Z)<R2){const[u,v]=local(X,Z);if(!fora(u,v)&&(vinha(u,v)||obra(u,v)||dTrilha(u,v)<.3))return true;}return!!(sc&&sc(X,Z));};}
  const _t=terrainAt;terrainAt=function(zn,X,Z){if(zn==='vila'&&r2(X,Z)<R2){const[u,v]=local(X,Z);if(!fora(u,v)&&dTrilha(u,v)<.4)return{name:'caminho batido',speed:1.03,stam:.95,noise:1};}return _t(zn,X,Z);};
  /* ---- o que segura o passo: caixas da obra [u0,u1,v0,v1] e pés de planta [u,v,raio] ---- */
  const CX=new Map(),grade=(k,o)=>(CX.get(k)||CX.set(k,[]).get(k)).push(o);
  AR.barra=B=>{for(const b of B)for(let j=Math.floor((b[2]-1)/12);j<=Math.floor((b[3]+1)/12);j++)for(let i=Math.floor((b[0]-1)/12);i<=Math.floor((b[1]+1)/12);i++)grade(i*1000+j,b);};
  AR.pes=P=>{for(const p of P)AR.barra([[p[0]-p[2],p[0]+p[2],p[1]-p[2],p[1]+p[2],p[2]]]);};
  AR.empurra=(u,v,r)=>{const l=CX.get(Math.floor(u/12)*1000+Math.floor(v/12));if(!l)return null;let m=0;for(let k=0;k<2;k++)for(const b of l){if(b.length===5){const x=(b[0]+b[1])/2,y=(b[2]+b[3])/2,d=hyp(u-x,v-y)||.01,q=b[4]+r;if(d<q){u=x+(u-x)/d*q;v=y+(v-y)/d*q;m=1;}continue;}
    const nu=clamp(u,b[0],b[1]),nv=clamp(v,b[2],b[3]),a=u-nu,c=v-nv,d=hyp(a,c);if(d>=r)continue;m=1;if(d>1e-4){u=nu+a/d*r;v=nv+c/d*r;}else{const e=[u-b[0],b[1]-u,v-b[2],b[3]-v],i=e.indexOf(Math.min(...e));if(i===0)u=b[0]-r;else if(i===1)u=b[1]+r;else if(i===2)v=b[2]-r;else v=b[3]+r;}}return m?[u,v]:null;};
  const _c=collide;collide=function(pos,r,zone='vila'){_c(pos,r,zone);if(zone!=='vila'||r2(pos.x,pos.z)>R2)return;const[u,v]=local(pos.x,pos.z);if(fora(u,v))return;const q=AR.empurra(u,v,r);if(q){const w=mundo(q[0],q[1]);pos.x=w[0];pos.z=w[1];}};
  AR.naAdega=(u,v)=>u>ADEGA.u0-.3&&u<ADEGA.u1&&Math.abs(v-ADEGA.v)<ADEGA.b;
}
