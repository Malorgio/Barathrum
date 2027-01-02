/* ---------- V8.15 — O MUNDO ALÉM DO ANEL ----------
   A altura do chão deixa de acabar a 198 m da fogueira. Ao sul, a garganta da
   serra abre numa estrada de 2,4 km até o lago de Salmoura. Aqui moram só as
   contas: forma da terra, traçado, o que segura o passo. As malhas são em 84. */
{
  V8.ALDRIO=true;/* 31/12: Aldermere do rio, a da ilha com St. Cuthbert, é a única. A chave ?aldermere=antiga|torres saiu *//* a cidade do rio (16zf, 89zh3), no jogo desde 26/12; as estradas saem dos portões dela. A das torres, de antes, só abre com ?aldermere=torres e a vila velha com ?aldermere=antiga, para comparar */
  const {mix,ss,clamp,fbm}=V8,hyp=Math.hypot;
  const _g0=groundH,LIM=WORLD/2;
  /* a serra: a mesma conta da malha de horizonte, agora também chão de verdade */
  const serra=V8.serraH=(x,z)=>{const r=Math.max(196,hyp(x,z)),q=Math.pow(Math.min(1,(r-196)/854),1/1.35),a=Math.atan2(z,x);
    const sul=ss(.75,.15,Math.abs(Math.atan2(Math.sin(a-1.5708),Math.cos(a-1.5708))))*ss(1400,900,r);
    const rid=1-Math.abs(fbm(x*.0052+20,z*.0052+11,5)*2-1),big=fbm(x*.0021+3,z*.0021+8,3),env=ss(.02,.36,q)*(.62+.38*ss(.3,.8,q));
    return env*(Math.pow(rid,2.1)*(150+big*250)+big*70)*(1-sul*.86);};
  /* traçado: pontos do mapa-mestre, a cada 2 m */
  const C=new THREE.CatmullRomCurve3([...(V8.ALDRIO?[[-22,186],[-21,198],[-22,216]]:[[16,140],[9,172],[0,205]]),[-70,330],[-210,460],[-300,600],[-190,790],[10,930],[50,1050],[-40,1200],[-260,1370],[-350,1500],[-290,1690],[-130,1840],[-100,1950],[-190,2090],[-300,2196]].map(p=>new THREE.Vector3(p[0],0,p[1])),false,'centripetal');
  const LEN=C.getLength(),N=Math.round(LEN/2),PX=new Float32Array(N+1),PZ=new Float32Array(N+1),PH=new Float32Array(N+1);
  C.arcLengthDivisions=1200;C.updateArcLengths();for(let i=0;i<=N;i++){const p=C.getPointAt(i/N);PX[i]=p.x;PZ[i]=p.z;}
  /* grade de busca: em que trecho da estrada estou mais perto */
  const GX=-1100,GZ=100,GS=16,GW=120,GH=200,G=new Uint16Array(GW*GH);
  for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const x=GX+(i+.5)*GS,z=GZ+(j+.5)*GS;let b=1e12,k=0;for(let n=0;n<=N;n+=6){const d=(PX[n]-x)**2+(PZ[n]-z)**2;if(d<b){b=d;k=n;}}G[j*GW+i]=k;}
  const out=[0,0];
  const perto=(x,z)=>{const i=clamp(Math.floor((x-GX)/GS),0,GW-1),j=clamp(Math.floor((z-GZ)/GS),0,GH-1),k=G[j*GW+i];let b=1e12,m=k;
    for(let n=Math.max(0,k-12),e=Math.min(N,k+12);n<=e;n++){const d=(PX[n]-x)**2+(PZ[n]-z)**2;if(d<b){b=d;m=n;}}
    /* distância ao segmento, não ao ponto: a borda da estrada não serrilha */
    const a=Math.max(0,m-1),c=Math.min(N,m+1),ux=PX[c]-PX[a],uz=PZ[c]-PZ[a],l=ux*ux+uz*uz,t=clamp(((x-PX[a])*ux+(z-PZ[a])*uz)/l,0,1);
    out[0]=hyp(PX[a]+ux*t-x,PZ[a]+uz*t-z);out[1]=a+(c-a)*t;return out;};
  const AGUA=-6,LAGO={x:-300,z:2625,rx:1150,rz:420,y:AGUA};
  const lago=(x,z)=>{const a=Math.atan2(z-LAGO.z,x-LAGO.x);return hyp((x-LAGO.x)/LAGO.rx,(z-LAGO.z)/LAGO.rz)*(1+.035*Math.sin(a*5+1)+.02*Math.sin(a*11));};
  const larg=s=>mix(mix(mix(20,95,ss(180,420,s)),205,ss(1000,1350,s)),320,ss(1900,2200,s));
  /* a montanha: maciços desenhados (16-dentes.js) por cima de um pé de morro de ruído */
  const bruto=(x,z,d,s)=>{const r=hyp(x,z),q=Math.pow(clamp((r-196)/854,0,1),1/1.35),w=larg(s),le=lago(x,z);
    const mc=V8.macicos&&d>w?V8.macicos(x,z):0;/* o granulado de 70 m cede onde há maciço */
    const v=ss(w,w+230,d),col=(fbm(x*.008+4,z*.008+7,3)-.5)*24*ss(6,60,d)+(fbm(x*.034+1,z*.034,3)-.5)*4.2+(V8.noise(x*.16,z*.16)-.5)*.5;
    let h=mix(5,-3.2,ss(1300,2150,z))+6*(1-q)+col*ss(1,1.4,le)+(Math.max(serra(x,z)*.62,mc)+34*v+(1-Math.abs(fbm(x*.019+2,z*.019+6,4)*2-1)-.6)*70*v*(1-.75*ss(40,220,mc)))*v*ss(1,1.5,le);
    if(le<1.22)h=mix(AGUA-.35-11*ss(1,.82,le),h,ss(.985,1.22,le));return h;};
  /* perfil da estrada: o chão natural, alisado em 70 m */
  {const R=new Float32Array(N+1);for(let i=0;i<=N;i++)R[i]=PZ[i]<200?_g0(PX[i],PZ[i])*(1-ss(150,200,PZ[i]))+5*ss(150,200,PZ[i]):bruto(PX[i],PZ[i],0,i*2);
   for(let i=0;i<=N;i++){let s=0,c=0;const w=Math.min(18,i);for(let k=-w;k<=w;k++){const j=i+k;if(j<0||j>N)continue;s+=R[j];c++;}PH[i]=s/c;}}
  const piso=s=>{const i=Math.min(N-1,Math.floor(s));return mix(PH[i],PH[i+1],s-i);};
  const fora=(x,z)=>{const o=perto(x,z),d=o[0],i=o[1];let h=bruto(x,z,d,i*2);if(d<15)h=mix(piso(i)-.10*ss(2.2,.6,d),h,ss(2.4,15,d));return h;};
  groundH=function(x,z){if(z<150)return _g0(x,z);
    if(z>=LIM)return fora(x,z);
    const k=ss(186,LIM-1,z);let h=k<1?_g0(x,z):0;if(k>0)h=mix(h,fora(x,z),k);
    if(x>-60&&x<90){const o=perto(x,z);if(o[0]<15)h=mix(mix(_g0(x,z),piso(o[1]),ss(150,178,z)),h,ss(2.4,15,o[0]));}
    return h;};
  V8.sul={em:perto,N,PX,PZ,PH,LEN,LAGO,lago,larg,d:(x,z)=>perto(x,z)[0]};
  /* o que segura o passo: encosta, água funda, e mais nada. A cerca de 192 m segue
     valendo onde ainda não há terra construída do outro lado. */
  const solidos=V8.solidosLonge=new Map();
  const _col=collide;collide=function(pos,r,zone='vila'){
    if(zone!=='vila'||pos.z<150)return _col(pos,r,zone);
    const d0=hyp(pos.x,pos.z),D=perto(pos.x,pos.z)[0];if(d0<230&&D>46&&pos.z<LIM)return _col(pos,r,zone);
    if(pos.z<LIM+12)for(const o of obstacles){const dx=pos.x-o.x,dz=pos.z-o.z,d=hyp(dx,dz),m=o.r+r;if(d<m&&d>.001){pos.x=o.x+dx/d*m;pos.z=o.z+dz/d*m;}}
    for(const L of solidos.values())if(pos.x>L.x0-3&&pos.x<L.x1+3&&pos.z>L.z0-3&&pos.z<L.z1+3)for(const o of L.l){const dx=pos.x-o.x,dz=pos.z-o.z;if(dx>4||dx<-4||dz>4||dz<-4)continue;const d=hyp(dx,dz),m=o.r+r;if(d<m&&d>.001){pos.x=o.x+dx/d*m;pos.z=o.z+dz/d*m;}}
    if(D>14){const e=1.2,gx=(groundH(pos.x+e,pos.z)-groundH(pos.x-e,pos.z))/(2*e),gz=(groundH(pos.x,pos.z+e)-groundH(pos.x,pos.z-e))/(2*e),l=hyp(gx,gz);
      if(l>.95){const k=Math.min(.5,(l-.95)*.45);pos.x-=gx/l*k;pos.z-=gz/l*k;}}
    /* o fundo do lago empurrava quem estivesse nele, quase um metro por quadro. O jogador agora nada ali (16j); os outros seguem na margem */
    for(let i=0;i<6&&pos!==player.pos&&groundH(pos.x,pos.z)<AGUA-1.15;i++){const dx=LAGO.x-pos.x,dz=LAGO.z-pos.z,l=hyp(dx,dz)||1;pos.x-=dx/l*.16;pos.z-=dz/l*.16;}
  };
  /* o aperto da névoa: na estrada ele para de crescer; no mato e no escuro, cobra */
  V8.distVila=(x,z)=>{const d=hyp(x,z);if(z<150||d<190&&perto(x,z)[0]>30)return d;const e=perto(x,z)[0],a=ss(150,215,z);
    const L=V8.abrigos&&V8.abrigos.some(q=>hyp(q.x-x,q.z-z)<16);return mix(d,L?50:104+34*ss(14,90,e)+(dayCycle.isNight?16*ss(5,30,e):0),a);};
}
/* abrigos e sinos ficam em pontos da estrada; 79 acende os fogos deles */
{const S=V8.sul,lado=(m,off)=>{const i=Math.min(S.N-1,Math.round(m/2)),dx=S.PX[i+1]-S.PX[i],dz=S.PZ[i+1]-S.PZ[i],l=Math.hypot(dx,dz);return{x:S.PX[i]-dz/l*off,z:S.PZ[i]+dx/l*off,yaw:Math.atan2(dx,dz),m};};
 V8.ladoSul=lado;
 V8.abrigos=[['O Abrigo da Garganta',560,11],['O Abrigo do Lenhador',1210,-11],['O Abrigo das Redes',1900,11]].map(([n,m,o])=>({n,o,...lado(m,o)}));
 V8.sinosSul=[300,880,1560,2290].map((m,i)=>({...lado(m,i%2?-4.6:4.6),i}));
 V8.fogosLonge=V8.abrigos.map(a=>[a.x,groundH(a.x,a.z)+.14,a.z,.8,24,22]).concat([[-344.5,-4.42,2266,.85,24,20],[-377.86,-4.60,2278.69,.05,2.2,9]]);}
