/* ---------- V8.43 — SALMOURA, A DO SAL: PLANTA E PISO ----------
   GERADO por ferramentas/salmoura.py a partir de previas/salmoura. Não editar aqui.
   u = x + 300, v = z − 2200, altura contada da água do lago (y = −6). */
{
  const MOD={};
/*MODULOS*/
  const P=MOD.planta,K=MOD.colide,AG=P.AGUA,hyp=Math.hypot,mix=V8.mix,clamp=V8.clamp,OX=P.OX,OZ=P.OZ;
  const lo=(x,z)=>[x-OX,z-OZ],mu=(u,v)=>[u+OX,v+OZ],SOL=/*SOLIDOS*/;
  const S=V8.salmoura={OX,OZ,DY:AG+P.N.rua,P,K,MOD,lo,mu,tab:[],casas:[],barra:[],circ:[],blocos:SOL.blocos,vagas:SOL.vagas,fogo:{u:-44.5,v:66},portas:SOL.portas,salas:SOL.salas};
  /* ---- terreno: baixio de lodo sob a cidade e a salina rasa a oeste ---- */
  const _gh=groundH,na=(x,z)=>x>OX-210&&x<OX+110&&z>OZ-46&&z<OZ+156,sal=(u,v)=>u<-108&&u>-206&&v>-27&&v<20;
  const chaoU=(u,v,h0)=>{let h=P.baixio(u,v,h0);if(sal(u,v)){const t=clamp(Math.min(u+206,-108-u)/6,0,1)*clamp(Math.min(v+27,20-v)/6,0,1);h=mix(h,P.SAL.tq.some(q=>P.noPol(q.P,u,v))?.12:.44,t);}return h;};
  groundH=function(x,z){const y=_gh(x,z);return na(x,z)?chaoU(x-OX,z-OZ,y-AG)+AG:y;};S.na=na;S.fundoAntes=_gh;
  /* a colisão da prévia lia o relevo de um arquivo; aqui lê o do jogo, em grade de 1 m */
  {const st=1,x0=OX-214,z0=OZ-50,nx=330,nz=212,H=new Float32Array(nx*nz);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)H[j*nx+i]=_gh(x0+i*st,z0+j*st);K.carrega({relevo:{x0,z0,st,nx,nz,H}},{...SOL,extra:MOD.salina.extra});}
  /* ---- pisar ---- */
  const dentro=(x,z)=>x>OX-208&&x<OX+110&&z>OZ-3&&z<OZ+152||x>OX-208&&x<OX-104&&z>OZ-30&&z<=OZ-3;S.dentro=dentro;
  S.piso=(x,z)=>{if(!dentro(x,z))return null;const h=K.piso(x-OX,z-OZ);return h===null?null:h+AG;};
  const _ph=pisoH;pisoH=function(x,z){const h=_ph(x,z),d=S.piso(x,z);return d===null?h:Math.max(h,d);};
  const _ta=terrainAt;terrainAt=function(zn,x,z){const t=_ta(zn,x,z);return zn==='vila'&&t.water&&S.piso(x,z)!==null?{...t,water:false,speed:1,hide:false}:t;};
  /* ---- casas: as 16 de antes na ordem de antes (dono, porta e tipo), depois as novas, fechadas ---- */
  const ORDEM=['rede','fumo','alagada','sal','botas','vazia','mastro','torto','passagem','criancas','velas','barcos','credora','caldo','alga','estaleiro'],ac=t=>P.CASAS.find(c=>c.antiga&&(c.tipo===t||c.id===t||t==='sal'&&/^sal/.test(c.id)));
  const poe=(c,t)=>{const[x,z]=mu(c.u,c.v),sa=SOL.salas.find(q=>q.id===c.id);S.casas.push({id:c.id,tipo:t||c.tipo||'fechada',x,z,ry:c.ry,w:c.w,d:c.d,h:c.h,y:c.piso+AG,aberta:sa?1:0,sala:sa,porta:c.porta&&mu(...c.porta)});};
  for(const t of ORDEM){const c=ac(t);if(c)poe(c,t);else console.warn('Salmoura: sem casa '+t);}for(const c of P.CASAS)if(!c.antiga)poe(c);
  {const f=P.FAROL,[x,z]=mu(f.u,f.v);S.farol={x,z,r:f.base/2};}{const a=P.AFOGADA,[x,z]=mu(a.u,a.v);S.capela={x,z,ry:a.ry};}
  /* ---- colisão: o corpo anda em passos curtos e escorrega na parede; a beira do tabuado segura ---- */
  const _col=collide,E={u:0,v:0,h:0};
  collide=function(pos,r,zone='vila'){if(zone!=='vila'||!dentro(pos.x,pos.z)){if(pos.sal)pos.sal.em=0;return _col(pos,r,zone);}
    const a=pos.sal||(pos.sal={x:1e9,z:0,em:0}),[u,v]=lo(pos.x,pos.z),perto=a.em&&hyp(a.x-pos.x,a.z-pos.z)<2.5;
    if(perto){const[eu,ev]=lo(a.x,a.z);E.u=eu;E.v=ev;E.h=a.y;K.anda(E,u-eu,v-ev);[pos.x,pos.z]=mu(E.u,E.v);a.x=pos.x;a.z=pos.z;a.y=E.h;return;}
    const h=K.piso(u,v);if(h!==null){a.x=pos.x;a.z=pos.z;a.y=h;a.em=1;return;}_col(pos,r,zone);a.em=0;};
  const _dv=V8.distVila;V8.distVila=(x,z)=>dentro(x,z)?50:_dv(x,z);
}
