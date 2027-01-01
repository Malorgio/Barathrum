/* ---------- PROPORÇÃO HUMANA (pedido de Felipe, 01/01/2027) ----------
   A forma de base vem de um modelo livre com braço alto curto, antebraço longo, cintura de vespa e peito de barril.
   Aqui as juntas vão para o lugar que têm em gente de verdade, e cada povo ganha um porte seu, todo ele dentro do comum humano.
   hu.m0 guarda a medida de origem: roupa, mão e perfil nasceram nela, e 40-corpo leva cada altura de m0 para m.
   Tabela do antes e do depois: docs/ESQUELETO.md. */
{
  const {clamp,mix}=V8,ss=V8.ss,faz=V8.H.pessoa;
  /* alto: estatura. ombro: largura da junta. tronco, perna, antebraço: comprimento. peito: largura e fundo da caixa */
  const PORTE={alder:{alto:.985,tronco:1.01,perna:.99,peito:1.02},aure:{ombro:.98,perna:1.01,peito:.97},hrafir:{alto:1.025,ombro:1.03,peito:1.03},rugl:{alto:.96,ombro:1.03,perna:.975,tronco:1.01,peito:1.05},ukhur:{perna:1.03,tronco:.98,antebraco:1.02,peito:.97}};
  V8.porte=sp=>PORTE[sp.povo||sp.terra&&sp.terra.povo||sp.traje&&sp.traje.povo]||{};
  V8.H.pessoa=function(sp){const h=faz(sp),m=h.m,c=x=>Array.isArray(x)?x.slice():x;h.m0={};for(const k in m)h.m0[k]=c(m[k]);
    if(sp.kid||sp.dwarf)return h;const fem=!!sp.fem,q=V8.porte(sp),a=q.alto||1,M=h.m0,ht=M.hips+M.waist+M.torso,yS=ht+M.arm[1];
    /* braço: cotovelo na altura da cintura, pulso na do quadril. Mulher: também coxa, mão e pé, que vinham curtos */
    m.elbow*=(fem?1.095:1.098)*a;m.wrist*=(fem?1.01:.917)*a*(q.antebraco||1);m.arm[0]*=(fem?1.07:1)*a*(q.ombro||1);m.arm[1]*=a*(q.tronco||1);
    m.waist*=a*(q.tronco||1);m.torso*=a*(q.tronco||1);m.neck*=a;
    const p=a*(q.perna||1),l0=M.leg[1]+M.knee+M.ankle;m.leg[0]*=a;m.leg[1]*=a;m.knee*=p*(fem?1.04:1);m.ankle*=p;m.hips+=l0-(m.leg[1]+m.knee+m.ankle);
    const fm=(fem?1.12:1)*a,fp=(fem?1.12:1)*a;h.fm=fm;h.fp=fp;
    if(fm!==1)for(let i=0;i<h.mao.length;i+=3){const k=h.mao[i+1]<0?fm:mix(fm,1,ss(0,.06,h.mao[i+1]));h.mao[i]*=k;h.mao[i+2]*=k;if(h.mao[i+1]<0)h.mao[i+1]*=fm;}
    if(fp!==1)for(let i=0;i<h.pes.length;i+=3){const k=mix(fp,1,ss(.09,.17,h.pes[i+1]));h.pes[i]*=k;h.pes[i+2]*=k;}
    /* tronco: a caixa do peito não passa da junta do ombro, e a cintura volta à largura de gente */
    const cx=(fem?.80:.82)*M.arm[0],g2=(d,w)=>Math.exp(-d*d/(w*w)),pt=q.peito||1;
    for(let j=0;j<h.lv.length;j++){const y=h.lv[j],zo=ss(ht-.05,ht+.03,y)*(1-ss(yS-.03,yS+.03,y)),ci=g2(y-M.hips-M.waist*.85,.095),pe=g2(y-ht-M.arm[1]*.4,.16);
      for(let k=0;k<17;k++){const s=Math.sin(k/16*Math.PI);let t=h.tr[j*17+k]*(1+ci*(fem?.11:.12)*s*s);const x=t*s;if(x>cx*.8&&zo>0){const X=cx*.8+(x-cx*.8)*.30;t*=mix(1,X/x,zo);}h.tr[j*17+k]=t*a*(1+(pt-1)*pe);}}
    for(let i=0;i<h.br.length;i++)h.br[i]*=a;for(let i=0;i<h.pn.length;i++)h.pn[i]*=a;
    return h;};
}
