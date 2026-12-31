/* ---------- 31/12 — PORTÃO DAS PEDRAS: o domo aplainado ----------
   Felipe, 31/12: "Aplainar o domo". Ao lado da estrada que sai do Portão das Pedras subia um domo liso de uns 30 m:
   era o flanco do vale da estrada do sul (15) começando colado ao muro, porque a cidade do rio é mais larga que a vila velha.
   Num raio de 50 m a terra fica num morro baixo de capim, que sobe devagar para longe do portão, e de 50 a 100 m volta ao morro de antes.
   O muro fica como está, e perto da estrada do sudeste o chão não desce abaixo do leito dela. */
if(V8.ALDRIO){
  const {ss,fbm}=V8,hyp=Math.hypot,P=V8.planta,_g=groundH,C={x:168,z:222},G={x:158,z:167};
  const corte=(x,z)=>{const d=hyp(x-C.x,z-C.z);if(d>100)return 0;let w=ss(100,50,d);if(w<=0)return 0;
    const m=P.sdMuro(x,z);w*=m<-6?1:ss(-2,-6,m);if(w<=0)return 0;
    return w;};
  /* perto da estrada do sudeste o morro não desce abaixo do leito dela */
  const alvo=(x,z)=>{let t=9.2+.18*Math.max(0,hyp(x-G.x,z-G.z)-30)+(fbm(x*.035+3,z*.035+8,3)-.5)*2.4;const S=V8.sudeste;if(S&&S.piso){const o=S.em(x,z);if(o[0]<24)t=Math.max(t,S.piso(o[1])+.1+ss(4,24,o[0])*.0);}return t;};
  const delta=(x,z,h)=>{const w=corte(x,z);if(w<=0)return 0;const t=alvo(x,z);return h>t?-(h-t)*w:0;};
  groundH=function(x,z){const h=_g(x,z);return h+delta(x,z,h);};
  if(V8.rebaixo){const r=V8.rebaixo;V8.rebaixo=(x,z)=>r(x,z)+delta(x,z,_g(x,z));}
}
