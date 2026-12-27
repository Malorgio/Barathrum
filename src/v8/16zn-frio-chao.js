/* ---------- V8.16zn — A SERRA DA GEADA VELHA: O CHÃO ----------
   A serra ao norte de Aldermere, esculpida fora do jogo (ferramentas/frio: vales, passos, prateleiras, picos com encosta mansa, erosão)
   e gravada a cada 5 m. Aqui moram só as contas: altura, trilha, gelo do rio e do lago, o que se pisa e o que segura o passo.
   O que se vê está em 89yd. ?frio=antigo abre com a serra de antes. Ficha: docs/SERRA-DA-GEADA-VELHA.md */
serra:{
  if(new URLSearchParams(location.search).get('frio')==='antigo')break serra;
  const {mix,ss,clamp,noise,fbm}=V8,hyp=Math.hypot,I=V8.ilha;
  /* cada serra é um quadro: a da Geada Velha (5 m por ponto) e as que vieram depois. Os quadros não se sobrepõem onde mandam */
  const RG=ILHA_FRIO.map((F,n)=>{const{X0,Z0,NX,NZ,ST}=F.t.g,N=NX*NZ,H=new Float32Array(N),W=new Uint8Array(N),A=new Uint8Array(N),P=new Uint8Array(N);
    {const u=Uint8Array.from(atob(F.r),c=>c.charCodeAt(0)),d=new DataView(u.buffer),a=d.getUint32(0,true),b=d.getUint32(4,true),q=new Int32Array(N);let p=12;
      for(let j=0,k=0;j<NZ;j++)for(let i=0;i<NX;i++,k++){let v=0,s=0,c;do{c=u[p++];v|=(c&127)<<s;s+=7;}while(c>127);v=v&1?-(v+1>>1):v>>1;q[k]=v+(i?q[k-1]:0)+(j?q[k-NX]:0)-(i&&j?q[k-NX-1]:0);H[k]=q[k]*.05;}
      for(const[f,o,m]of[[W,12+a,b],[A,12+a+b,u.length-12-a-b]])for(let i=o,k=0;i<o+m;i+=2){f.fill(u[i],k,k+u[i+1]);k+=u[i+1];}}
    /* onde é paredão (0 a 255): o próprio relevo diz */
    for(let j=1;j<NZ-1;j++)for(let i=1;i<NX-1;i++){const k=j*NX+i;P[k]=ss(.62,1.15,hyp(H[k+1]-H[k-1],H[k+NX]-H[k-NX])/(2*ST))*255;}
    return{n,X0,Z0,NX,NZ,ST,H,W,A,P,xa:X0+ST*2,za:Z0+ST*2,xb:X0+(NX-3)*ST,zb:Z0+(NZ-3)*ST,LX:(NX-1)*ST,LZ:(NZ-1)*ST,t:F.t};});
  const bil=(R,F,x,z)=>{const NX=R.NX,u=(x-R.X0)/R.ST,v=(z-R.Z0)/R.ST,i=u|0,j=v|0,a=u-i,b=v-j,k=j*NX+i;return(F[k]*(1-a)+F[k+1]*a)*(1-b)+(F[k+NX]*(1-a)+F[k+NX+1]*a)*b;};
  let calada=false;
  /* o quadro que manda em (x, z), ou nulo */
  const reg=(x,z)=>{let m=null,w=0;for(let i=0;i<RG.length;i++){const R=RG[i];if(x<R.xa||z<R.za||x>R.xb||z>R.zb)continue;const q=bil(R,R.W,x,z);if(q>w){w=q;m=R;}}pR=w;return m;};let pR=0;
  /* quanto a serra nova manda: 0 fora, 1 dentro */
  const peso=(x,z)=>calada||z>-900||!reg(x,z)?0:Math.min(1,pR/248);
  /* metros até a margem do gelo; negativo em cima dele; 40 = longe */
  const margem=(x,z)=>{const R=reg(x,z);return R?(bil(R,R.A,x,z)-128)/3:40;};
  const alt=(x,z)=>{const R=reg(x,z)||RG.find(R=>x>=R.xa&&z>=R.za&&x<=R.xb&&z<=R.zb);if(!R)return 0;const NX=R.NX,H=R.H,u=(x-R.X0)/R.ST,v=(z-R.Z0)/R.ST,i=u|0,j=v|0,t=u-i,q=v-j,s=1-t,r=1-q,a0=s*s*s/6,a1=(3*t*t*t-6*t*t+4)/6,a2=(3*s*s*s-6*s*s+4)/6,a3=t*t*t/6,b0=r*r*r/6,b1=(3*q*q*q-6*q*q+4)/6,b2=(3*r*r*r-6*r*r+4)/6,b3=q*q*q/6;let k=(j-1)*NX+i-1,h=0;
    h+=b0*(a0*H[k]+a1*H[k+1]+a2*H[k+2]+a3*H[k+3]);k+=NX;h+=b1*(a0*H[k]+a1*H[k+1]+a2*H[k+2]+a3*H[k+3]);k+=NX;h+=b2*(a0*H[k]+a1*H[k+1]+a2*H[k+2]+a3*H[k+3]);k+=NX;return h+b3*(a0*H[k]+a1*H[k+1]+a2*H[k+2]+a3*H[k+3]);};
  /* ---- trilhas e rio, guardados por quadro de 24 m ---- */
  const LUG=RG.flatMap(R=>(R.t.lugares||[]).map(l=>({...l,reg:R.n}))),TR=RG.flatMap(R=>R.t.trilhas.map(t=>({...t,reg:R.n}))),RIOS=RG.flatMap(R=>R.t.rios||[R.t.rio]),RIO=RIOS[0],Q=24,mapa=(L,alc)=>{const M=new Map();L.forEach(([p,t])=>{for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];for(let v=Math.floor((Math.min(a[1],b[1])-alc)/Q);v<=Math.floor((Math.max(a[1],b[1])+alc)/Q);v++)for(let u=Math.floor((Math.min(a[0],b[0])-alc)/Q);u<=Math.floor((Math.max(a[0],b[0])+alc)/Q);u++){const k=u*4096+v;M.has(k)?M.get(k).push(p,i,t):M.set(k,[p,i,t]);}}});return M;};
  const MT=mapa(TR.map(t=>[t.p,t]),20),MR=mapa(RIOS.map(r=>[r,null]),26),oT=[1e9,0,null,0],oR=[1e9,0,0,0];
  const perto=(M,o,x,z)=>{o[0]=1e9;const L=M.get(Math.floor(x/Q)*4096+Math.floor(z/Q));if(!L)return o;for(let n=0;n<L.length;n+=3){const p=L[n],i=L[n+1],a=p[i],b=p[i+1],ux=b[0]-a[0],uz=b[1]-a[1],t=clamp(((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz||1),0,1),d=hyp(a[0]+ux*t-x,a[1]+uz*t-z);if(d<o[0]){o[0]=d;o[1]=mix(a[2],b[2],t);o[2]=L[n+2]||mix(a[3],b[3],t);o[3]=i+t;}}return o;};
  /* [distância ao eixo, cota, trilha, posição]; [distância ao eixo, cota, meia largura, posição] */
  const trilha=(x,z)=>perto(MT,oT,x,z),rio=(x,z)=>perto(MR,oR,x,z);
  const LAGOS=[{x:-370,z:-2285,y:185,r:235},{x:-1232,z:-2015,y:318,r:75},...RG.flatMap(R=>R.t.lagos||[])];
  const nivel=(x,z)=>{for(const L of LAGOS)if(hyp(x-L.x,z-L.z)<L.r)return L.y;const r=rio(x,z);return r[0]<1e8?r[1]:null;};
  /* ---- gelo fino: onde a corrente passa por baixo. A cor avisa (89yd); quem insiste cai na água rasa ---- */
  const FINO=[{x:-545,z:-2318,r:17},{x:-236,z:-2262,r:14},{x:-1218,z:-2003,r:12},{x:-395,z:-2235,r:11},...RG.flatMap(R=>R.t.fino||[])].map(f=>({...f,roto:0}));
  const fino=(x,z)=>{let m=0,q=null;for(const f of FINO){const d=hyp(x-f.x,z-f.z)*(1+.35*(noise(x*.13+f.x,z*.13)-.5)*2),k=1-d/f.r;if(k>m){m=k;q=f;}}return[m,q];};
  /* ---- o chão ---- */
  const calma=(x,z)=>{/* o miúdo que 5 m não mostram */const a=noise(x*.045+3,z*.045)-.5,b=noise(x*.14,z*.14+9)-.5;return a*1.5+b*.55+(noise(x*.42+5,z*.42)-.5)*.16;};
  /* rocha: camadas inclinadas de 5 a 8 m que se partem em degrau, fenda na vertical e aresta */
  const rocha=(x,z,h)=>{const T=6.5,t=(h+x*.11-z*.07+(noise(x*.03,z*.03+5)-.5)*9)/T,f=t-Math.floor(t),v=1-Math.abs(noise(x*.055+7,z*.055)*2-1),u=1-Math.abs(noise(x*.13,z*.13+3)*2-1);return(ss(.25,.60,f)-f)*T*.80+(v*v-.45)*4.2+(u-.5)*1.5;};
  const chao=(x,z)=>{let h=alt(x,z);const a=margem(x,z),t=trilha(x,z),D=t[0];let m=ss(0,9,a);if(D<20)m*=ss(1.2,7,D);if(m>0){h+=calma(x,z)*m;const R=reg(x,z),p=R?bil(R,R.P,x,z)/255:0;if(p>.02)h+=rocha(x,z,h)*p*ss(3,15,D)*ss(2,12,a);}
    if(a<5){const y=nivel(x,z);if(y!==null){h=mix(y-.05,h,ss(-1.2,5,a));if(a<0){const f=fino(x,z);if(f[0]>0)h=mix(h,y-1.05,ss(0,.30,f[0]));}}}
    if(D<18&&a>0){const L=t[1]+(noise(x*.5,z*.5)-.5)*.10,e=Math.max(0,D-1.25),k=h>L?Math.min(h,L+e*.62+e*e*.035):Math.max(h,L-e*.50-e*e*.030);h=mix(k,h,ss(11,18,D));}
    for(const l of LUG){const dx=x-l.x,dz=z-l.z;if(dx>16||dx<-16||dz>16||dz<-16)continue;const e=hyp(dx,dz);if(e<l.r+4)h=mix(l.y+(noise(x*.6,z*.6)-.5)*.08,h,ss(l.r-1,l.r+4,e));}return h;};
  const FR=V8.frio={LUG,peso,margem,alt,trilha,rio,nivel,fino,FINO,TR,RIO,RIOS,LAGOS,chao,RG,reg,/* nome da terra para a tela, por quadro */nomes:RG.map(R=>[R.t.nome||'Serra da Geada Velha',(x,z)=>reg(x,z)===R?peso(x,z):0]),
    quadro:(X,Z,T)=>{for(let j=0;j<=4;j++)for(let i=0;i<=4;i++)if(peso(X+i*T/4,Z+j*T/4)>.05)return true;return false;}};
  const _g=groundH;groundH=(x,z)=>{const w=peso(x,z);return w<=0?_g(x,z):w>=1?chao(x,z):mix(_g(x,z),chao(x,z),w);};FR.antes=_g;FR.cala=v=>{calada=v;};
  /* um achado antigo que ficou no gelo, no paredão ou na trilha vai para o chão manso mais perto */
  FR.acomoda=q=>{if(peso(q.x,q.z)<.5)return;const bom=(x,z)=>{if(margem(x,z)<4||trilha(x,z)[0]<4)return false;const h=groundH(x,z);return Math.abs(groundH(x+1.4,z)-h)<.6&&Math.abs(groundH(x,z+1.4)-h)<.6&&Math.abs(groundH(x-1.4,z)-h)<.6;};if(bom(q.x,q.z))return;for(let r=4;r<160;r+=4)for(let a=0;a<12;a++){const x=q.x+Math.cos(a*.5236)*r,z=q.z+Math.sin(a*.5236)*r;if(peso(x,z)>.5&&bom(x,z)){q.x=x;q.z=z;return;}}};
  /* quem pergunta se a terra é nova, se o céu é aberto e quem a desenha de longe */
  {const tn=I.tn,lm=I.longeMeu,ab=I.abertoK,ck=I.cordK,lv=I.livre,dv=V8.distVila;I.tn=(x,z)=>Math.max(tn(x,z),peso(x,z));I.longeMeu=(x,z,m)=>peso(x,z)>0||lm(x,z,m);I.abertoK=(x,z)=>Math.max(ab(x,z),peso(x,z));I.cordK=(x,z)=>Math.max(ck(x,z),peso(x,z));I.livre=(x,z)=>(peso(x,z)<.5||trilha(x,z)[0]>2.6&&margem(x,z)>1)&&lv(x,z);V8.distVila=(x,z)=>{const w=peso(x,z);return w>0?mix(dv(x,z),100,w):dv(x,z);};}
  /* ---- o gelo aguenta: o piso é ele, e não o fundo ---- */
  const _ph=pisoH;pisoH=(x,z)=>{const h=_ph(x,z);if(peso(x,z)<.5||margem(x,z)>=0)return h;const f=fino(x,z);if(!f[1]||f[1].roto)return h;const y=nivel(x,z);return y===null?h:Math.max(h,y-.05);};
  const _t=terrainAt;terrainAt=function(zn,x,z){if(zn!=='vila'||peso(x,z)<.5)return _t(zn,x,z);
    if(margem(x,z)<0){const f=fino(x,z);if(f[1]&&f[0]>.12&&f[1].roto)return{name:'água gelada',speed:.5,stam:1.5,noise:1.2,wet:1,vadeia:true};return{name:'gelo do rio',speed:.96,stam:1.04,noise:1.1,gelo:true};}
    const d=trilha(x,z)[0];if(d<1.7)return{name:'neve batida',speed:1.02,stam:.96,noise:1};
    if(FR.funda&&FR.funda(x,z)>.6)return{name:'neve funda',speed:.76,stam:1.28,noise:.8};return{name:'neve',speed:.93,stam:1.08,noise:.9};};
  /* ---- o que segura o passo: a encosta a pique, a pedra, a árvore. Nada mais ---- */
  const LS=()=>[V8.solidosLonge,V8.solidosU,V8.solidosNO,V8.solidosNE,V8.solidosW,V8.solidosOrla],inc=(x,z)=>{const e=1.2;return[(groundH(x+e,z)-groundH(x-e,z))/(2*e),(groundH(x,z+e)-groundH(x,z-e))/(2*e)];};FR.inc=inc;
  const _c=collide;collide=function(pos,r,zone='vila'){if(zone!=='vila'||peso(pos.x,pos.z)<.5)return _c(pos,r,zone);
    for(const M of LS())if(M)for(const L of M.values())if(pos.x>L.x0-3&&pos.x<L.x1+3&&pos.z>L.z0-3&&pos.z<L.z1+3)for(const o of L.l){const dx=pos.x-o.x,dz=pos.z-o.z,m=o.r+r;if(dx>m||dx<-m||dz>m||dz<-m)continue;if(o.y0!==undefined&&pos===player.pos){const y=pisoH(pos.x,pos.z);if(y<o.y0-1.9||y>=o.y1-.35)continue;}const d=hyp(dx,dz);if(d<m&&d>.001){pos.x=o.x+dx/d*m;pos.z=o.z+dz/d*m;}}
    if(trilha(pos.x,pos.z)[0]>2.2&&!(FR.plano&&FR.plano(pos.x,pos.z))){const g=inc(pos.x,pos.z),l=hyp(g[0],g[1]);if(l>.95){const k=Math.min(.5,(l-.95)*.45);pos.x-=g[0]/l*k;pos.z-=g[1]/l*k;}}};
}
