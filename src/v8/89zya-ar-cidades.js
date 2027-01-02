/* ---------- V8.89zya — O AR DAS CIDADES ----------
   Ferrugal, Hrafnvik e Salmoura respiravam o ar da terra em volta: agora cada uma tem o seu (12-ar), e aqui entra o centro delas.
   Fumaça de chaminé com vento nas cidades que não tinham: Ferrugal, Salmoura e Vila do Nevoeiro. Um desenho só por cidade. */
if(V8.BIOMAS&&V8.fumoTelhado){
  const B=V8.BIOMAS,H=Math.hypot,L=[];
  const F=V8.ferrugal,S=V8.salmoura,N=V8.nevoeiro,K=V8.hrafnvik;
  if(F)Object.assign(B.ferrugal,{x:F.F.x,z:F.F.z,r:360});
  if(S)Object.assign(B.salmoura,{x:S.OX,z:S.OZ+30,r:300});
  if(K&&K.P&&K.P.O)Object.assign(B.hrafnvik,{x:K.P.O[0],z:K.P.O[1],r:330});
  /* bolsões de névoa nos canais de Salmoura: só onde é água aberta, a mais de 34 m um do outro. O jogo acende os seis que mais importam */
  if(S&&S.piso&&V8.bolsoesAr){const J=[];for(let u=-120;u<=90;u+=15)for(let v=-10;v<=140;v+=15){const x=S.OX+u,z=S.OZ+v;let a=1;for(const[i,j]of[[0,0],[5,0],[-5,0],[0,5],[0,-5]])if(S.piso(x+i,z+j)!==null||!terrainAt('vila',x+i,z+j).water){a=0;break;}
    if(a&&J.every(q=>H(q[0]-x,q[1]-z)>34)){J.push([x,z]);V8.bolsoesAr.push([x,z,13+(J.length%3)*3,.62+.13*(J.length%4),'sal']);}}S.bolsoes=J;}
  /* cada telhado: x e z a partir do centro, altura da cumeeira no mundo, força */
  const casa=(P,x,z,alto,f)=>P.S.push([x-P.x,groundH(x,z)+alto,z-P.z,f]);
  const poe=(id,x,z,enche)=>L.push({id,x,z,S:[],enche});
  if(F)poe('ferrugal',F.F.x,F.F.z,P=>{/* as três chaminés da fundição mandam no céu da cidade */for(const[u,v,h]of[[19,-34,30],[20,-25,34],[19,-16.4,31]]){const[x,z]=F.mundo(u,v);for(let i=0;i<2;i++)P.S.push([x-P.x+(i-.5)*.6,F.H0+h,z-P.z,3.2]);}});
  if(S&&S.salas)poe('salmoura',S.OX,S.OZ,P=>S.salas.forEach((c,i)=>{if(i%3===2)return;const[x,z]=S.mu(c.u,c.v);casa(P,x,z,c.teto+Math.min(c.w,c.d)*.52,.8);}));
  const NC=N&&N.P&&(N.P.CASAS||N.P.casas);
  if(NC)poe('nevoeiro',N.O[0],N.O[2],P=>NC.forEach((c,i)=>{if(i%3===1||/estabulo|abrigo|lavadouro|cocheira/.test(c.id))return;const x=N.O[0]+c.c[0],z=N.O[2]+c.c[1];casa(P,x,z,c.h+Math.min(c.w,c.d)*.55,/ferrador|padaria|cervejaria/.test(c.id)?1.6:.8);}));
  V8.arCidades=L;
  const _t=V8.tickWorld;let t=0;V8.tickWorld=function(dt){_t(dt);if((t-=dt)>0)return;t=.25;const na=player.zone==='vila';let v=false;
    for(const P of L){const on=na&&H(player.pos.x-P.x,player.pos.z-P.z)<420;if(on&&!P.o){P.enche(P);P.o=V8.fumoTelhado(P);}if(P.o){P.o.visible=on;v=v||on;}}
    if(v)V8.fumoAr();};
}
