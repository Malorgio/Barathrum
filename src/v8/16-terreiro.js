/* ---------- V8.28 — O TERREIRO DAS CASAS QUE ABREM ----------
   Casa de porta aberta precisa de chão abaixo do piso. Sob cada casa nova da vila,
   a terra é rebaixada até um palmo abaixo da soleira, e numa faixa de 2,5 m em volta
   ela volta devagar ao nível de antes: um terreiro cavado na encosta. A terra só desce;
   nunca sobe. Tudo que é montado depois (terreno, capim, base de pedra, piso) já lê o chão novo. */
{
  const _g=groundH,F=2.5,T=[];
  for(const c of CASAS){if(!c.id||!c.aberta)continue;const co=Math.cos(c.ry),si=Math.sin(c.ry),u=-c.w/4,v=c.d/2+.6;
    T.push({x:c.x,z:c.z,co,si,hw:c.w/2,hd:c.d/2,r:Math.hypot(c.w,c.d)/2+F,P:_g(c.x+u*co+v*si,c.z-u*si+v*co)+.1});}
  V8.terreiros=T;
  groundH=function(x,z){let h=_g(x,z);for(const t of T){const a=x-t.x,b=z-t.z;if(a*a+b*b>t.r*t.r)continue;const u=Math.abs(a*t.co-b*t.si)-t.hw,v=Math.abs(a*t.si+b*t.co)-t.hd,d=Math.hypot(Math.max(u,0),Math.max(v,0));if(d>=F)continue;h=Math.min(h,t.P+(h-t.P)*Math.max(0,d/F));}return h;};
}
