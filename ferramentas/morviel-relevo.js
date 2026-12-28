/* o chão novo da caldeira: o Braço, o vulcão, a estrada, as ruas e os pisos dos prédios */
{
  const {ss,mix,clamp}=V8,I=V8.ilha,hyp=Math.hypot,abs=Math.abs,max=Math.max,min=Math.min,g0=groundH,Q=V8.morviel={PL};
  const X0=5150,Z0=-840,X1=6930,Z1=340,ST=2,NX=(X1-X0)/ST+1,NZ=(Z1-Z0)/ST+1,perto=(x,z)=>x>X0&&x<X1&&z>Z0&&z<Z1;
  /* ---- a montanha, a lava e a água vêm de previas/morviel/terra.js; naB: [distância à água, 1 se a margem é cais] ---- */
  const T=Q.T=TERRENO(PL.AGUA),naB=T.agua,braco=(x,z)=>perto(x,z)?naB(x,z)[0]:1e9;
  /* a costa da ilha pergunta aqui: o Braço é mar, com onda, nado e seixo de verdade */
  let sem=0;const _f=I.fiorde;I.fiorde=(x,z)=>{const f=_f?_f(x,z):1e9;if(sem||!perto(x,z))return f;const b=braco(x,z);return b<60&&b<f?b:f;};
  const hoje=(x,z)=>{sem=1;const h=g0(x,z);sem=0;return h;};
  /* ---- muro ---- */
  const MU=PL.MURO,noMuro=(x,z)=>{if(x<5870||x>6410||z<-392||z>96)return false;let k=false;for(let i=0,j=MU.length-1;i<MU.length;j=i++)if((MU[i][1]>z)!==(MU[j][1]>z)&&x<(MU[j][0]-MU[i][0])*(z-MU[i][1])/(MU[j][1]-MU[i][1])+MU[i][0])k=!k;return k;};
  const doMuro=(x,z)=>{let m=1e9;for(let i=0,j=MU.length-1;i<MU.length;j=i++){const a=MU[j],b=MU[i],dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1);m=min(m,hyp(x-a[0]-dx*t,z-a[1]-dz*t));}return m;};
  /* ---- ruas e estrada: [distância à beira, cota] ---- */
  const VIA=[...PL.RUAS.map(r=>({...r,m:r.w/2+r.po})),{...PL.ESTRADA,id:'estrada',po:0,m:PL.ESTRADA.w/2+.6}];
  for(const v of VIA){v.S=[];for(let i=0;i<v.L.length;i+=12){const s=v.L.slice(i,i+13);if(s.length<2)continue;const b=[1e9,1e9,-1e9,-1e9];for(const p of s){b[0]=min(b[0],p[0]);b[1]=min(b[1],p[1]);b[2]=max(b[2],p[0]);b[3]=max(b[3],p[1]);}v.S.push([b,s]);}}
  const ov=[0,0],naVia1=(v,x,z,al)=>{let m=1e9,y=0;for(const[b,s]of v.S){if(x<b[0]-al||z<b[1]-al||x>b[2]+al||z>b[3]+al)continue;for(let i=1;i<s.length;i++){const a=s[i-1],c=s[i],dx=c[0]-a[0],dz=c[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1),d=hyp(x-a[0]-dx*t,z-a[1]-dz*t);if(d<m){m=d;y=mix(a[2],c[2],t);}}}ov[0]=m-v.m;ov[1]=y;return ov;};
  /* ---- pisos: [prédio, folga até voltar ao chão] ---- */
  const doPiso=(o,x,z)=>{const c=Math.cos(o.rot),s=Math.sin(o.rot),dx=x-o.x,dz=z-o.z,u=abs(dx*c+dz*s),v=abs(-dx*s+dz*c);if(o.oval)return(hyp(u/(o.w/2),v/(o.d/2))-1)*min(o.w,o.d)/2;return hyp(max(0,u-o.w/2),max(0,v-o.d/2));};
  const PIS=PL.M.filter(o=>!o.sob),FO=PIS.find(o=>o.id==='forum');
  /* a praça segue a queda natural do lugar: sobe para o sul e para o poente */
  const yPiso=(o,x,z)=>o===FO?9.6+(z-o.z)*.045-(x-o.x)*.02:o.y;
  const novo=(x,z)=>{let h=T.comLava(x,z,T.monte(x,z,hoje(x,z)));const no=noMuro(x,z),q=naB(x,z),d=q[0],ca=q[1];
    if(ca&&d>=0){if(d<PL.CAIS.larga&&!no)h=PL.CAIS.y;}else if(d<72&&T.lava(x,z)[0]>0&&!(no&&d>0))h=T.margem(x,z,d,h);
    /* ruas: cada uma com a sua cota; no encontro, a média */
    let sw=0,sy=0,mw=0;for(const v of VIA){const al=v.m+(v.id==='estrada'?26:7),o=naVia1(v,x,z,al);if(o[0]>al-v.m)continue;if(v.id==='estrada'){const e=max(0,o[0]),t=h>o[1]?min(h,o[1]+e*.8+e*e*.02):max(h,o[1]-e*.6-e*e*.012);h=mix(t,h,ss(18,26,e));continue;}
      if(!no&&doMuro(x,z)>5)continue;const w=ss(6,0,o[0]);if(w<=0)continue;const k=w*w*w+1e-4;sw+=k;sy+=k*o[1];mw=max(mw,w);}
    /* a cabeça da ponte assenta num ombro de rocha, na mesma cota da estrada */{const b=PL.PONTE.b,e=hyp(x-b[0],z-b[1]+3);if(e<26&&d>0)h=mix(h,PL.PONTE.y+max(0,e-6)*.02,ss(24,7,e)*ss(0,2.2,d));}
    if(mw>0&&!(PL.CAIS.y===h&&!no))h=mix(h,sy/sw,mw);
    if(no)for(const o of PIS){const d=doPiso(o,x,z);if(d<6)h=mix(yPiso(o,x,z),h,ss(.4,o.piso?6:3.5,d));}
    return h;};
  /* conta cara, guardada a cada 2 m conforme alguém pergunta */
  const G=new Float32Array(NX*NZ).fill(NaN),no_=(i,j)=>{const k=j*NX+i;let v=G[k];if(v!==v)v=G[k]=novo(X0+i*ST,Z0+j*ST);return v;};
  const alto=(x,z)=>{const u=(x-X0)/ST,v=(z-Z0)/ST,i=u|0,j=v|0,f=u-i,g=v-j;return(no_(i,j)*(1-f)+no_(i+1,j)*f)*(1-g)+(no_(i,j+1)*(1-f)+no_(i+1,j+1)*f)*g;};
  /* só o que muda passa pela grade; o resto da ilha responde como antes, número por número */
  const mexe=(x,z)=>{if(!perto(x,z))return false;const V=PL.VULCAO;return hyp(x-V.x,z-V.z)<T.V.R||x>5812&&x<6926&&z>-566&&z<110||T.lava(x,z)[0]<4||x>5540&&x<6240&&z>-812&&z<-430;};
  groundH=(x,z)=>mexe(x,z)?alto(x,z):g0(x,z);
  const naCais=(x,z)=>{if(!(x>5907&&x<6401&&z<-236&&z>-404)||noMuro(x,z))return false;const q=naB(x,z);return q[1]>0&&q[0]<PL.CAIS.larga+2;};Q.semPedra=(x,z)=>perto(x,z)&&(noMuro(x,z)||naCais(x,z)||x>5812&&z>-566&&(b_=>b_<0||b_<16&&T.garganta(x)>.15)(braco(x,z))||T.lava(x,z)[0]<3||naVia1(VIA[VIA.length-1],x,z,12)[0]<7);
  const cidade=(x,z)=>noMuro(x,z),naVia=(x,z)=>{let m=1e9;for(const v of VIA)m=min(m,naVia1(v,x,z,30)[0]);return m;};
  const fora=(x,z)=>perto(x,z)&&(noMuro(x,z)||x>5820&&z>-566&&z<-60&&braco(x,z)<13||T.lava(x,z)[0]<5||hyp(x-PL.VULCAO.x,z-PL.VULCAO.z)<262||naVia1(VIA[VIA.length-1],x,z,8)[0]<1.1);
  /* mato em moita, nos cantos da cidade onde ninguém pisa */const mato=(x,z)=>noMuro(x,z)&&V8.noise(x*.085+7,z*.085)>.40&&V8.noise(x*.4,z*.4+9)>.36&&naVia(x,z)>.9&&doMuro(x,z)>2.4&&!(Q.noSolido&&Q.noSolido(x,z,-99,.35))&&!PIS.some(o=>doPiso(o,x,z)<.6);
  {const l=I.livre,b=I.bosque,p=I.pele,c=I.cinza,s=V8.semCapim,d=I.chaoDe,ci=I.cidade;
   I.livre=(x,z)=>!fora(x,z)&&l(x,z);I.bosque=(x,z)=>fora(x,z)?0:b(x,z);V8.semCapim=(x,z)=>(fora(x,z)&&!mato(x,z))||!!(s&&s(x,z));I.cidade=(x,z)=>noMuro(x,z)||!!(ci&&ci(x,z));
   I.cinza=(x,z)=>noMuro(x,z)?0:c(x,z);I.pele=(R,x,z)=>{const r=p(R,x,z)||R;if(fora(x,z)){r.g=mato(x,z)?.55:0;r.t=max(r.t,.8);}return r;};
   I.chaoDe=(x,z,st,lg)=>{const h=d(x,z,st,lg);if(!perto(x,z))return h;if(noMuro(x,z))return h-(lg?6:1.6)*ss(0,3,doMuro(x,z))-(lg?1:0);if(naCais(x,z))return h-.7;const e=naVia1(VIA[VIA.length-1],x,z,6)[0];if(e<1.4)return h-(st>5?.9:.3)*ss(1.4,-.2,e);if(T.lava(x,z)[0]<.5)return h-(st>5?3.5:1.2);{const r=hyp(x-PL.VULCAO.x,z-PL.VULCAO.z);if(r<250)return h-(st>5?20:5)*ss(250,232,r);}const k=braco(x,z);return k<st*.8&&k>-60?min(h,k<0?-9:h):h;};}
  const _t=terrainAt;terrainAt=function(zn,x,z){if(zn==='vila'&&perto(x,z)){if(noMuro(x,z))return naVia(x,z)<0?{name:'calçamento',speed:1.04,stam:.95,noise:1.25}:{name:'terra batida',speed:1,stam:1,noise:1};if(naCais(x,z)&&braco(x,z)>0)return{name:'cais de pedra',speed:1.02,stam:1,noise:1.25};if(T.lava(x,z)[0]<-1)return{name:'lava fria',speed:.9,stam:1.12,noise:1.35};if(naVia1(VIA[VIA.length-1],x,z,8)[0]<0)return{name:'estrada de Anathelion',speed:1.03,stam:.95,noise:1};}return _t(zn,x,z);};
  Object.assign(Q,{braco,naB,noMuro,doMuro,VIA,naVia,naVia1,perto,alto,doPiso,yPiso,hoje});
}
