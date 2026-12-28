/* ---------- V8.16p — OS CHARCOS DO VALE AFOGADO: O CHÃO ----------
   Três: o do Dragão Negro (no fim), o dos Vazios e, 1,9 km a sudeste, o da Mãe do Charco, a 75 m da estrada. Eles nunca se misturam.
   O dos Vazios:
   Uma baixada do Vale Afogado, a 45 m da estrada que vai de Derradeira a Salmoura pelo brejo. Longe da Lagoa da Revelação e da Vila do Nevoeiro.
   Aqui só o chão, a água e quem responde "isto é lama". O que se vê está em 88y4; quem mora nela, em 88y5. */
{
  const {ss,mix,noise}=V8,hyp=Math.hypot,I=V8.ilha;
  /* il: onde a lama sobe em ilhota, em fração do raio */const faz=(X,Z,R,il,{LI=30,FU=.17,IL=.34,IF=.23,I0=.60}={})=>{const g0=groundH,RS=R>20?[R*.8,R*1.05,R*1.3]:[12,16,20];
  /* a água fica abaixo do ponto mais baixo da beira: não transborda para lado nenhum */
  let AG=1e9;for(let k=0;k<32;k++)for(const r of RS){const a=k/32*6.2832;AG=Math.min(AG,g0(X+Math.cos(a)*r,Z+Math.sin(a)*r));}AG-=.04;
  /* 0 no meio, 1 na beira, torta como beira de verdade */
  const u=(x,z)=>{const d=hyp(x,z);if(d>LI)return 9;const c=d>.01?x/d:1,s=d>.01?z/d:0;return d/(R*(.80+.40*noise(c*1.4+5,s*1.4+2)));};
  const fundo=(x,z,q)=>FU*ss(1.02,.74,q)+.05*(noise(x*.9,z*.9)-.5)-IL*ss(I0,I0+.2,noise(x*IF+3,z*IF+7))*ss(il[0],il[1],q);
  groundH=(a,b)=>{const x=a-X,z=b-Z;if(x>LI||x<-LI||z>LI||z<-LI)return g0(a,b);const q=u(x,z);if(q>1.9)return g0(a,b);return mix(AG-fundo(x,z,Math.min(q,1))+Math.max(0,q-1)*.5,g0(a,b),ss(1.0,1.9,q));};
  const agua=(a,b)=>{const x=a-X,z=b-Z;return x>LI||x<-LI||z>LI||z<-LI||u(x,z)>1.12?0:Math.max(0,AG-groundH(a,b));};
  const _t=terrainAt;terrainAt=function(zn,x,z){if(zn==='vila'&&agua(x,z)>.05)return{name:'charco',speed:.60,stam:1.3,noise:1.35,wet:1,vadeia:true};return _t(zn,x,z);};
  {const l=I.livre,b=I.bosque,p=I.pele;I.livre=(x,z)=>u(x-X,z-Z)>1.25&&l(x,z);I.bosque=(x,z)=>u(x-X,z-Z)<1.4?0:b(x,z);I.pele=(Q,x,z)=>{const r=p(Q,x,z),k=ss(1.22,1.0,u(x-X,z-Z));if(k>0)Q.g*=1-k;return r||Q;};}
  return{X,Z,R,AG,u,agua};};
  /* os outros charcos da Mãe (Felipe, 28/12/2026: ela é comum, não uma só). Longe uns dos outros, para nunca haver duas Mães à vista.
     Todos numa grade só: groundH é chamado o tempo todo e não pode ganhar uma casca por charco. [x, z, raio] */
  const POCAS=[[566,2892,15],[-5882,604,16],[-2190,396,14],[-4218,240,17],[20,942,15],[-3048,32,15],[1268,-1190,16],[-6272,734,14],[-3074,-1658,17],[-1410,32,15],[1138,864,15],[-5180,708,16],[-1436,-1034,14],[696,-904,17],[-2086,1020,15],[-708,-774,15],[-214,1774,16],[-3672,6,14],[-4088,-2542,17],[-84,344,15]];
  {const g0=groundH,GR=64,G=new Map(),LI=30,em=(x,z)=>G.get(Math.floor(x/GR)*4096+Math.floor(z/GR));
    V8.charcosMae=POCAS.map(([X,Z,R],k)=>{let AG=1e9;for(let i=0;i<32;i++)for(const r of[12,16,20]){const a=i/32*6.2832;AG=Math.min(AG,g0(X+Math.cos(a)*r,Z+Math.sin(a)*r));}AG-=.04;const n=k*3.7;
      const u=(x,z)=>{const d=hyp(x,z);if(d>LI)return 9;const c=d>.01?x/d:1,s=d>.01?z/d:0;return d/(R*(.80+.40*noise(c*1.4+5+n,s*1.4+2)));};
      const C={X,Z,R,AG,u,k:k+1,h(a,b,g){const x=a-X,z=b-Z,q=u(x,z);if(q>1.9)return g;const f=Math.min(q,1),fu=.17*ss(1.02,.74,f)+.05*(noise(x*.9,z*.9)-.5)-.34*ss(.60,.80,noise(x*.23+3+n,z*.23+7))*ss(.62,.84,f);return mix(AG-fu+Math.max(0,q-1)*.5,g,ss(1.0,1.9,q));},agua:(a,b)=>u(a-X,b-Z)>1.12?0:Math.max(0,AG-groundH(a,b))};
      for(let i=Math.floor((X-LI)/GR);i<=Math.floor((X+LI)/GR);i++)for(let j=Math.floor((Z-LI)/GR);j<=Math.floor((Z+LI)/GR);j++)G.set(i*4096+j,C);return C;});
    groundH=(a,b)=>{const C=em(a,b),g=g0(a,b);return C?C.h(a,b,g):g;};
    const _t=terrainAt;terrainAt=function(zn,x,z){if(zn==='vila'){const C=em(x,z);if(C&&C.agua(x,z)>.05)return{name:'charco',speed:.60,stam:1.3,noise:1.35,wet:1,vadeia:true};}return _t(zn,x,z);};
    const l=I.livre,b=I.bosque,p=I.pele;I.livre=(x,z)=>{const C=em(x,z);return(!C||C.u(x-C.X,z-C.Z)>1.25)&&l(x,z);};I.bosque=(x,z)=>{const C=em(x,z);return C&&C.u(x-C.X,z-C.Z)<1.4?0:b(x,z);};
    I.pele=(Q,x,z)=>{const r=p(Q,x,z),C=em(x,z);if(C){const k=ss(1.22,1.0,C.u(x-C.X,z-C.Z));if(k>0)Q.g*=1-k;}return r||Q;};}
  V8.charco=faz(-3980,930,15,[.42,.68]);V8.charcoMae=faz(-2366,2020,18,[.62,.84]);
  /* o lodaçal do Dragão Negro, 590 m a sudeste dos Vazios e a 119 m da estrada: mais largo e mais fundo, com ilhota até perto do meio */
  /* DESLIGADO no jogo normal: só com ?negro no endereço, até a luta à noite ficar em 30 FPS no M1 (26/12: 15 a 27). Para ligar de vez, tirar a condição. */
  if(new URLSearchParams(location.search).has('negro')&&new URLSearchParams(location.search).has('dragoes')){V8.charcoNegro=faz(-3490,1265,32,[.16,.34],{LI:66,FU:.22,IL:.40,IF:.105,I0:.58});V8.negroLugar={X:V8.charcoNegro.X,Z:V8.charcoNegro.Z};}
}
