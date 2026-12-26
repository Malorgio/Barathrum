/* ---------- V8.16p — OS CHARCOS DO VALE AFOGADO: O CHÃO ----------
   Dois: o dos Vazios e, 1,9 km a sudeste, o da Mãe do Charco, a 75 m da estrada. Os dois nunca se misturam.
   O dos Vazios:
   Uma baixada do Vale Afogado, a 45 m da estrada que vai de Derradeira a Salmoura pelo brejo. Longe da Lagoa da Revelação e da Vila do Nevoeiro.
   Aqui só o chão, a água e quem responde "isto é lama". O que se vê está em 88y4; quem mora nela, em 88y5. */
{
  const {ss,mix,noise}=V8,hyp=Math.hypot,I=V8.ilha;
  /* il: onde a lama sobe em ilhota, em fração do raio */const faz=(X,Z,R,il)=>{const g0=groundH;
  /* a água fica abaixo do ponto mais baixo da beira: não transborda para lado nenhum */
  let AG=1e9;for(let k=0;k<32;k++)for(const r of[12,16,20]){const a=k/32*6.2832;AG=Math.min(AG,g0(X+Math.cos(a)*r,Z+Math.sin(a)*r));}AG-=.04;
  /* 0 no meio, 1 na beira, torta como beira de verdade */
  const u=(x,z)=>{const d=hyp(x,z);if(d>30)return 9;const c=d>.01?x/d:1,s=d>.01?z/d:0;return d/(R*(.80+.40*noise(c*1.4+5,s*1.4+2)));};
  const fundo=(x,z,q)=>.17*ss(1.02,.74,q)+.05*(noise(x*.9,z*.9)-.5)-.34*ss(.60,.80,noise(x*.23+3,z*.23+7))*ss(il[0],il[1],q);
  groundH=(a,b)=>{const x=a-X,z=b-Z;if(x>30||x<-30||z>30||z<-30)return g0(a,b);const q=u(x,z);if(q>1.9)return g0(a,b);return mix(AG-fundo(x,z,Math.min(q,1))+Math.max(0,q-1)*.5,g0(a,b),ss(1.0,1.9,q));};
  const agua=(a,b)=>{const x=a-X,z=b-Z;return x>30||x<-30||z>30||z<-30||u(x,z)>1.12?0:Math.max(0,AG-groundH(a,b));};
  const _t=terrainAt;terrainAt=function(zn,x,z){if(zn==='vila'&&agua(x,z)>.05)return{name:'charco',speed:.60,stam:1.3,noise:1.35,wet:1,vadeia:true};return _t(zn,x,z);};
  {const l=I.livre,b=I.bosque,p=I.pele;I.livre=(x,z)=>u(x-X,z-Z)>1.25&&l(x,z);I.bosque=(x,z)=>u(x-X,z-Z)<1.4?0:b(x,z);I.pele=(Q,x,z)=>{const r=p(Q,x,z),k=ss(1.22,1.0,u(x-X,z-Z));if(k>0)Q.g*=1-k;return r||Q;};}
  return{X,Z,R,AG,u,agua};};
  V8.charco=faz(-3980,930,15,[.42,.68]);V8.charcoMae=faz(-2366,2020,18,[.62,.84]);
}
