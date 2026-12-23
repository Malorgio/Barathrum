/* ---------- V8.88u — HRAFNVIK: PISO E COLISÃO ----------
   GERADO por ferramentas/hrafnvik.py a partir de previas/hrafnvik/cidade (medidas.js e colisao.js). Não editar aqui. */
{
  const S=V8.hrafnvik,MOD={planta:S.P},AG=-6,hyp=Math.hypot;
/*MODULOS*/
  const P=S.P,M=MOD.medidas,Q=MOD.colisao;S.M=M;S.Q=Q;let pronta=false;
  /* os sólidos são postos quando a obra abre: até lá vale o chão da ilha */
  S.solidos=()=>{Q.monta();pronta=true;S.solido=1;};
  const L_=(x,z)=>P.local(x,z),dentro=(x,z,ja)=>{if(!pronta&&!ja||Math.abs(x-P.O[0])>330||Math.abs(z-P.O[1])>330)return null;const p=L_(x,z),X=p[0],Z=p[1];if(X<M.LIM.x0+.6||X>M.LIM.x1-.6)return null;const d=Z-Q.beira(X);return d>M.LIM.mar-1||d<-150?null:p;};S.dentro2=dentro;
  /* o piso vale antes de os sólidos entrarem: quem continua o jogo no pier não acorda na água debaixo dele */
  S.piso=(x,z)=>{const p=dentro(x,z,1);if(!p)return null;const h=Q.piso(p[0],p[1]);return!(h>=-1)?null:h+AG;};
  const _ph=pisoH;pisoH=function(x,z){const h=_ph(x,z),d=S.piso(x,z);return d===null?h:Math.max(h,d);};
  const _ta=terrainAt;terrainAt=function(zn,x,z){const t=_ta(zn,x,z);return zn==='vila'&&t.water&&S.piso(x,z)!==null?{...t,water:false,speed:1,hide:false}:t;};
  const _col=collide;collide=function(pos,r,zone='vila'){const p=zone==='vila'?dentro(pos.x,pos.z):null;if(!p){if(pos.hra)pos.hra.em=0;return _col(pos,r,zone);}
    const a=pos.hra||(pos.hra={x:1e9,z:0,em:0});if(a.em&&hyp(a.x-pos.x,a.z-pos.z)<2.5){const[ex,ez]=L_(a.x,a.z),E={x:ex,z:ez,y:Q.piso(ex,ez)};Q.mover(E,p[0]-ex,p[1]-ez,.4);[pos.x,pos.z]=P.mundo(E.x,E.z);a.x=pos.x;a.z=pos.z;return;}
    const E={x:p[0],z:p[1],y:Q.piso(p[0],p[1])};Q.empurra(E,.4);[pos.x,pos.z]=P.mundo(E.x,E.z);a.x=pos.x;a.z=pos.z;a.em=1;};
  const _dv=V8.distVila;V8.distVila=(x,z)=>dentro(x,z)?50:_dv(x,z);
  S.emCasa=v=>{for(const c of[...M.CASAS,{...M.SV,L:14,W:10}]){const[a,b]=M.para(c,v.x,v.z);if(Math.abs(a)<c.L/2&&Math.abs(b)<c.W/2&&v.y>c.y-1&&v.y<c.y+8)return true;}return false;};
  /* câmera: não atravessa parede nem telhado, por dentro e por fora. f encolhe o miolo quando se está dentro */
  const VOL=()=>S.vol||(S.vol=[...M.CASAS.map(c=>({c,w:c.L/2,d:x=>c.wz(x),t:(x,z)=>M.teto(c,x,z)})),{c:M.SV,w:7,d:()=>5,t:(x,z)=>Math.abs(z)>3.3||Math.abs(x)>5.1?8:13.2},...M.ARM.map(a=>({c:a,w:a.W/2,d:()=>a.D/2,t:x=>M.HE+(a.H-M.HE)*(1-Math.min(1,Math.abs(x)/a.W*2))}))].map(o=>({...o,R:Math.hypot(o.w,o.d(0))+1})));
  const em=(o,X,Y,Z,f)=>{if(Math.abs(X-o.c.X)>o.R||Math.abs(Z-o.c.Z)>o.R)return false;const[a,b]=M.para(o.c,X,Z),h=Y-o.c.y;return Math.abs(a)<o.w-f&&Math.abs(b)<o.d(a)-f&&h>-.6&&h<o.t(a,b)-f;};
  const _cb=V8.casasBatem;V8.casasBatem=(x,y,z)=>{if(_cb&&_cb(x,y,z))return true;if(!dentro(player.pos.x,player.pos.z))return false;const p=L_(player.pos.x,player.pos.z),q=L_(x,z),py=Q.piso(p[0],p[1])+1.2,Y=y-AG;
    if(Y<Q.alt(q[0],q[1])+.15)return true;const eu=VOL().find(o=>em(o,p[0],py,p[1],0));if(eu)return!em(eu,q[0],Y,q[1],.28);return VOL().some(o=>em(o,q[0],Y,q[1],-.25));};
  /* da água só se sobe pela escada na ponta de cada píer */
  S.escadinhas=()=>{for(const p of M.PIERES){const[x,z]=P.mundo(p.X,p.z1+.5);addInteract('vila',x,z,2.2,'Subir pela escada',()=>{const[a,b]=P.mundo(p.X,p.z1-.8);player.pos.x=a;player.pos.z=b;if(player.pos.hra)player.pos.hra.em=0;player.swimming=false;},{cond:()=>player.swimming});}};
}
