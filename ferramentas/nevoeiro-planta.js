/* ---------- V8.16n — VILA DO NEVOEIRO E MOSTEIRO DOS ESCRIBAS: A PLANTA ----------
   GERADO por ferramentas/nevoeiro.py a partir de previas/nevoeiro-mosteiro/planta.js: não editar aqui.
   Só contas: relevo, a Descida do Ferro, a Ladeira dos Escribas, o que segura o passo e o que não deixa planta nascer.
   Soma-se ao oeste por fora: 16b e 16f ficam como estavam. x leste, z sul, altura sobre 56 m. A obra está em 88w. */
{
  const I=V8.ilha,g0=groundH,N=V8.nevoeiro={},OX=-4000,OY=56,OZ=320;
  const P=(()=>{
/*PLANTA*/
  /* o relevo gravado na prévia, onde as casas foram assentadas: ponto a cada 5 m, em diferenças */
  {const s=atob("/*RELEVO*/"),H=new Int16Array(129*209);let k=0,v=0;for(let i=0;i<H.length;i++){let x=0,d=0,c;do{c=s.charCodeAt(k++);x|=(c&127)<<d;d+=7;}while(c&128);v+=(x>>>1)^-(x&1);H[i]=v;}poeRelevo({x0:-4320,z0:-140,st:5,nx:129,nz:209,k:20,H});assenta();}
/*PESOS*/
  return{ESTRADA,FERRO,LADEIRA,LAGO,LARGO,CASAS,MERCADO,MUROS,SOLTOS,ARRIMO,M,CERCA,HORTA,CLAUSTRO,noLago,plat,chao,cru,dLinha,dPoli,dentro,aoM,doM,pesos,perfilF:s=>noPerfil(RL.f,s)};})();
  N.P=P;N.O=[OX,OY,OZ];N.LUZ=/*LUZES*/;
  const {ss,mix,clamp}=V8,hyp=Math.hypot,min=Math.min,max=Math.max;
  /* onde o chão é da vila: da estrada ao mosteiro, com folga */
  const BORDA=[[-168,-22],[-128,-46],[-86,-52],[-52,-108],[-8,-118],[30,-124],[58,-150],[98,-150],[112,-128],[92,-70],[72,-24],[70,24],[72,60],[100,74],[134,86],[162,104],[186,138],[182,190],[164,226],[128,246],[92,248],[58,240],[26,222],[16,180],[20,140],[2,92],[-30,56],[-66,40],[-122,42],[-164,36]];
  const X0=-204,X1=224,Z0=-434,Z1=304,lado=(x,z)=>x<-170||x>184||z<-152||z>250?40:P.dPoli(BORDA,x,z);/* negativo dentro */
  const dF=(x,z)=>x<-90||x>70||z<-434||z>10?99:P.dLinha(P.FERRO,x,z)[0];N.lado=lado;N.dF=dF;
  /* ---- o chão: ladrilhos de 32 m, um ponto por metro, feitos quando alguém pergunta. É a mesma conta da malha que se vê ---- */
  const alt0=(x,z)=>{const b=g0(OX+x,OZ+z)-OY,w=ss(2,26,min(x+180,200-x,z+280,280-z));let h=w>=1?0:b;
    if(w<1){const f=P.dLinha(P.FERRO,x,z);if(f[0]<26&&z<-40)h=mix(h,P.perfilF(f[1]),ss(26,5,f[0])*ss(4,60,f[1]));}/* a boca da descida se junta à estrada de Ferrugal */
    return w>0?mix(h,P.chao(x,z),w):h;};
  const L=32,LA=new Map(),lad=(a,b)=>{const k=a*64+b;let t=LA.get(k);if(!t){t=new Float32Array((L+1)*(L+1));for(let j=0;j<=L;j++)for(let i=0;i<=L;i++)t[j*(L+1)+i]=alt0(X0+a*L+i,Z0+b*L+j);LA.set(k,t);}return t;};
  const alt=N.alt=(x,z)=>{const u=x-X0,v=z-Z0,a=u/L|0,b=v/L|0,t=lad(a,b),p=u-a*L,q=v-b*L,i=p|0,j=q|0,f=p-i,g=q-j,k=j*(L+1)+i;return(t[k]*(1-f)+t[k+1]*f)*(1-g)+(t[k+L+1]*(1-f)+t[k+L+2]*f)*g;};
  const den=(x,z)=>x>X0&&x<X1&&z>Z0&&z<Z1;
  groundH=(X,Z)=>{const x=X-OX,z=Z-OZ;return den(x,z)?alt(x,z)+OY:g0(X,Z);};
  /* ---- o chão da ilha desce sob o da vila, que é desenhado em 88w ---- */
  {const v=V8.derradeiraVis;V8.derradeiraVis=(X,Z)=>{const x=X-OX,z=Z-OZ,o=v?v(X,Z):0;if(!den(x,z))return o;const d=lado(x,z);return d>-7?o:o-2.2*ss(7,10,-d);};
   const c=I.chaoDe;I.chaoDe=(X,Z,st,longe)=>{const h=c(X,Z,st);if(st<5)return h;const x=X-OX,z=Z-OZ;if(!den(x,z))return h;const d=-lado(x,z);return h-(st>12?7:2)*ss(st*.6,st*1.2,d);};}
  /* ---- nada nasce na vila nem nos caminhos ---- */
  const meu=(X,Z,m)=>{const x=X-OX,z=Z-OZ;return den(x,z)&&(lado(x,z)<m||dF(x,z)<4+m);};N.meu=meu;
  {const l=I.livre,b=I.bosque,c=I.cidade;I.livre=(x,z)=>!meu(x,z,2)&&l(x,z);I.bosque=(x,z)=>meu(x,z,3)?0:b(x,z);I.cidade=(x,z)=>meu(x,z,5)||!!(c&&c(x,z));}
  /* a terra batida da Descida, fora da vila */
  {const p=I.pele;I.pele=(R,X,Z)=>{const r=p(R,X,Z),x=X-OX,z=Z-OZ;if(den(x,z)){const k=ss(4.2,1.8,dF(x,z)+(V8.noise(X*.6,Z*.6)-.5)*1.2);if(k>0){R.t=max(R.t,k*.95);R.g*=1-k;}}return r||R;};}
  /* o capim do jogo cobre o que não é rua, casa, canteiro nem claustro */
  const casa=(x,z,f)=>{for(const p of P.plat){const u=x-p.x,v=z-p.z;if(u*u+v*v>p.r2)continue;if(max(Math.abs(u*p.c-v*p.s)-p.w,Math.abs(u*p.s+v*p.c)-p.d)<f)return true;}return false;};N.casa=casa;
  /* portaria, enfermaria e cozinha: o capim atravessava a passagem */
  const SO=P.SOLTOS.map(s=>{const c=s.c||P.doM(...s.m),g=s.g*Math.PI/180;return{x:c[0],z:c[1],c:Math.cos(g),s:Math.sin(g),w:s.w/2+.3,d:s.d/2+(s.id==='portaria'?3:.4)};}),solto=(x,z)=>SO.some(p=>{const u=x-p.x,v=z-p.z;return Math.abs(u*p.c-v*p.s)<p.w&&Math.abs(u*p.s+v*p.c)<p.d;});
  {const sc=V8.semCapim;N.semCapim=(X,Z)=>{const x=X-OX,z=Z-OZ;if(!den(x,z)||lado(x,z)>0)return false;if(casa(x,z,.5)||solto(x,z)||P.noLago(x,z)[0]<1.5)return true;/* em manchas: rebanho e gente mantêm o capim baixo */if(V8.noise(x*.085+3,z*.085+8)*.7+V8.noise(x*.4,z*.4+5)*.3<.50)return true;const w=P.pesos(x,z,1);if(w[0]+.4*(V8.noise(x*1.7,z*1.7)-.5)>.40||w[1]>.30)return true;const c=P.dPoli(P.CERCA,x,z);if(Math.abs(c)<.8)return true;if(c<0){const[a,b]=P.aoM(x,z);return a>-31&&a<26&&b>-20&&b<54;}return false;};}
  /* ---- o que segura o passo: grade de 20 cm tirada da geometria. Vem no pacote da obra; antes dele vale só o chão ---- */
  const CE=.2,GX=-150,GZ=-132,GW=1610,GH=1820;let SD=null,PS=null,TP=null;N.grade=b=>{const n=GW*GH;SD=b.subarray(0,n);PS=b.subarray(n,2*n);TP=b.subarray(2*n,3*n);};
  const na=(x,z)=>x>GX+1&&x<GX+GW*CE-1&&z>GZ+1&&z<GZ+GH*CE-1,cel=(x,z)=>((z-GZ)/CE|0)*GW+((x-GX)/CE|0);
  const sd=N.sd=(x,z)=>{if(!SD||!na(x,z))return 1.2;const a=(x-GX)/CE-.5,b=(z-GZ)/CE-.5,i=a|0,j=b|0,f=a-i,g=b-j,k=j*GW+i;return((SD[k]*(1-f)+SD[k+1]*f)*(1-g)+(SD[k+GW]*(1-f)+SD[k+GW+1]*f)*g-128)/100;};
  const bate=N.bate=(pos,r)=>{let x=pos.x-OX,z=pos.z-OZ,m=0;const q=min(r,.40);for(let k=0;k<5;k++){const d=sd(x,z);if(d>=q)break;const e=.2;let a=sd(x+e,z)-sd(x-e,z),b=sd(x,z+e)-sd(x,z-e),l=hyp(a,b);if(l<.02){a=0;b=l=1;}x+=a/l*(q-d);z+=b/l*(q-d);m=1;}
    for(const t of N.arv||[]){const a=x-t[0],b=z-t[1],d=hyp(a,b),w=t[2]+r;if(d<w&&d>.001){x=t[0]+a/d*w;z=t[1]+b/d*w;m=1;}}if(m){pos.x=OX+x;pos.z=OZ+z;}};
  /* dentro da vila e na Descida a encosta não empurra: há degrau, terraço e ladeira de verdade */
  const _col=collide;collide=function(pos,r,zone='vila'){if(zone==='vila'&&meu(pos.x,pos.z,3)){bate(pos,r);if(N.muros)N.muros(pos,r);return;}_col(pos,r,zone);};
  /* soleira, degrau e estrado: o pé sobe no que a geometria mostra */
  const _ph=pisoH;pisoH=function(X,Z){const h=_ph(X,Z);if(!PS)return h;const x=X-OX,z=Z-OZ;return na(x,z)?max(h,groundH(X,Z)+PS[cel(x,z)]/100):h;};
  const _ta=terrainAt;terrainAt=function(zn,X,Z){if(zn==='vila'){const x=X-OX,z=Z-OZ;if(den(x,z)){if(lado(x,z)<0){const w=P.pesos(x,z,1);if(w[1]>.4)return{name:'calçada',speed:1.04,stam:.94,noise:1.15};if(w[0]>.45)return{name:'caminho batido',speed:1.03,stam:.95,noise:1};}else if(dF(x,z)<2)return{name:'caminho batido',speed:1.03,stam:.95,noise:1};}}return _ta(zn,X,Z);};
  const _cb=V8.casasBatem;V8.casasBatem=(X,Y,Z)=>{const x=X-OX,z=Z-OZ;if(SD&&na(x,z)&&sd(x,z)<-.05&&Y<groundH(X,Z)+TP[cel(x,z)]*.5+.15)return true;return!!(_cb&&_cb(X,Y,Z));};
  const _dv=V8.distVila;V8.distVila=(X,Z)=>{const x=X-OX,z=Z-OZ;if(!den(x,z))return _dv(X,Z);return mix(50,_dv(X,Z),ss(-12,30,lado(x,z)));};
  V8.emNevoeiro=(X,Z)=>{const x=X-OX,z=Z-OZ;return den(x,z)&&lado(x,z)<0;};
  {const _nl=V8.nevoaLonge;V8.nevoaLonge=(x,z)=>(_nl?_nl(x,z):1)*(1-.7*ss(520,240,hyp(x-OX-20,z-OZ-30)));}
  Object.assign(V8.BIOMAS.nevoeiro,{x:OX+20,z:OZ+30,r:400});
  /* luz que se vê de longe: a forja e uma parte das janelas; o brilho das outras vem assado */
  {const F=[];for(const l of N.LUZ){const fogo=l[4];if(!fogo&&F.some(q=>hyp(q[0]-l[0],q[2]-l[2])<15))continue;F.push(l);V8.fogosLonge.push([OX+l[0],OY+l[1]-.1,OZ+l[2],fogo?.5:.1,fogo?13:8,fogo?20:14]);}}
}
