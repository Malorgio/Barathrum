/* ---------- V8.23 — SALMOURA: A PLANTA ----------
   A cidade do lago fica toda sobre estacas. Aqui moram as contas: por onde se
   pisa, o que barra o passo e onde cada casa assenta. A obra está em 88c. */
{
  const {mix,clamp}=V8,hyp=Math.hypot,OX=-300,DY=-4.72,S=V8.salmoura={OX,DY,tab:[],casas:[],barra:[]};
  /* ---- tabuados: retângulos girados, com altura que varia no comprimento ---- */
  const tab=(x0,z0,x1,z1,w,y0=DY,y1=DY,nome='')=>{const l=hyp(x1-x0,z1-z0);S.tab.push({x:(x0+x1)/2,z:(z0+z1)/2,l,w,s:(x1-x0)/l,c:(z1-z0)/l,y0,y1,nome});};
  const via=(P,w,nome)=>{for(let i=1;i<P.length;i++)tab(OX+P[i-1][0],P[i-1][1],OX+P[i][0],P[i][1],w,DY,DY,nome);};
  const V_={rua:[[.3,2202],[1.6,2211],[-.8,2224],[2,2240]],oeste:[[-7,2248],[-24,2243],[-40,2250],[-57,2245]],leste:[[13,2251],[30,2256],[46,2249],[63,2254]],baixoO:[[-1,2221],[-18,2226],[-35,2221]],baixoL:[[0,2219],[19,2223],[37,2218],[51,2223]],pier:[[5,2257],[8,2275],[5,2296],[9,2322]]};
  tab(OX,2193.5,OX+.3,2202,3.5,groundH(OX,2193.5)+.02,DY,'rampa');
  via(V_.rua,3.5);via(V_.oeste,2.5);via(V_.leste,2.5);via(V_.baixoO,2.2);via(V_.baixoL,2.2);via(V_.pier,2.7);
  tab(OX+3.4,2239,OX+4.2,2258.5,23,DY,DY,'praca');tab(OX+5.6,2320.5,OX+12.4,2331,9,DY,DY,'farol');
  tab(OX-57,2245,OX-65,2257,2.2,DY,DY);tab(OX-65,2257,OX-72,2269,2.2,DY,-5.95,'afunda');
  const _em=(t,x,z,m=0)=>{const dx=x-t.x,dz=z-t.z,a=dx*t.s+dz*t.c,b=dx*t.c-dz*t.s;return Math.abs(a)<=t.l/2+.18+m&&Math.abs(b)<=t.w/2+m?mix(t.y0,t.y1,clamp(a/t.l+.5,0,1)):null;};
  const dentro=(x,z)=>x>OX-110&&x<OX+95&&z>2190&&z<2345;
  S.piso=(x,z)=>{if(!dentro(x,z))return null;let h=null;for(const t of S.tab){const y=_em(t,x,z);if(y!==null&&(h===null||y>h))h=y;}return h;};
  /* ---- casas: de frente para o tabuado, cada uma com a sua varanda ---- */
  /* escala: o corpo cabe com folga; a planta cresce 35% e o pé-direito 25% */
  const EW=S.EW=1.35,EH=S.EH=1.25;
  const casa=(via,seg,t,lado,id,w,d,h=2.5,gira=0)=>{w*=EW;d*=EW;h*=EH;const P=V_[via],[a,b]=[P[seg],P[seg+1]],L=hyp(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,nx=uz*lado,nz=-ux*lado,lar=/baixo/.test(via)?1.1:1.25,q=lar+1.15+d/2,x=OX+mix(a[0],b[0],t)+nx*q,z=mix(a[1],b[1],t)+nz*q,ry=Math.atan2(-nx,-nz)+gira;
    S.casas.push({id,x,z,ry,w,d,h,y:DY+.06});S.tab.push({x:x-nx*.25,z:z-nz*.25,l:d+2.2,w:w+2.5,s:Math.sin(ry),c:Math.cos(ry),y0:DY,y1:DY,nome:'casa'});S.barra.push({x,z,ry,w:w/2+.12,d:d/2+.12});};
  casa('baixoO',0,.62,1,'sRede',5,4.2,2.4,.05);casa('baixoO',1,.30,-1,'sFumo',5.6,4.4,2.5,-.06);casa('baixoO',1,.86,1,'sPobre',4.4,3.8,2.3,.1);
  casa('baixoL',0,.60,1,'sSal',6,4.4,2.5,-.04);casa('baixoL',1,.34,-1,'sPobre',4.6,4,2.3,.07);casa('baixoL',2,.22,1,'sRede',4.8,4,2.4,-.08);casa('baixoL',2,.90,-1,'sPobre',4.4,3.8,2.3,.04);
  casa('oeste',0,.66,1,'sTorto',5.2,4.4,2.5,-.07);casa('oeste',0,.60,-1,'sPobre',4.8,4.2,2.4,.06);casa('oeste',1,.62,-1,'sRede',5.2,4.2,2.4,-.05);casa('oeste',2,.45,1,'sVelas',4.8,4.4,2.5,.08);
  casa('leste',0,.62,1,'sBarcos',7,5.2,2.6,0);casa('leste',0,.70,-1,'sCredora',6.2,5,2.6,.04);casa('leste',1,.60,1,'sFumo',5.6,4.4,2.5,-.05);casa('leste',2,.40,-1,'sPobre',4.8,4.2,2.4,.07);casa('leste',2,.78,1,'sEstaleiro',6.4,4.8,2.8,-.03);
  /* o que cada casa é por dentro, na ordem em que foram erguidas; todas abrem */
  const TIPO=['rede','fumo','alagada','sal','botas','vazia','mastro','torto','passagem','criancas','velas','barcos','credora','caldo','alga','estaleiro'];
  S.casas.forEach((c,i)=>{c.tipo=TIPO[i];c.aberta=1;});
  S.farol={x:OX+10.6,z:2327,r:2.7};S.capela={x:OX-76,z:2275.5,ry:Math.atan2(7,-12)};
  S.circ=[[S.farol.x,S.farol.z,S.farol.r]];
  /* ---- pisar ---- */
  const _ph=pisoH;pisoH=function(x,z){const h=_ph(x,z),d=S.piso(x,z);return d===null?h:Math.max(h,d);};
  const _ta=terrainAt;terrainAt=function(zn,x,z){const t=_ta(zn,x,z);return zn==='vila'&&t.water&&S.piso(x,z)!==null?{...t,water:false,speed:1,hide:false}:t;};
  const empurra=(pos,r)=>{for(const b of S.barra){const dx=pos.x-b.x,dz=pos.z-b.z;if(dx*dx+dz*dz>64)continue;const s=Math.sin(b.ry),c=Math.cos(b.ry),u=dx*c-dz*s,v=dx*s+dz*c,eu=b.w+r-Math.abs(u),ev=b.d+r-Math.abs(v);if(eu<=0||ev<=0)continue;let nu=u,nv=v;if(eu<ev)nu+=Math.sign(u||1)*eu;else nv+=Math.sign(v||1)*ev;pos.x=b.x+nu*c+nv*s;pos.z=b.z-nu*s+nv*c;}
    for(const[x,z,q]of S.circ){const dx=pos.x-x,dz=pos.z-z,d=hyp(dx,dz),m=q+r;if(d<m&&d>.001){pos.x=x+dx/d*m;pos.z=z+dz/d*m;}}};
  const seco=(x,z,y)=>{const h=S.piso(x,z);return h!==null||groundH(x,z)>y-.72;};
  const _col=collide;collide=function(pos,r,zone='vila'){if(zone!=='vila'||!dentro(pos.x,pos.z))return _col(pos,r,zone);
    const a=pos.sal,h=S.piso(pos.x,pos.z),perto=a&&hyp(a.x-pos.x,a.z-pos.z)<2.5;
    if(perto&&a.em){/* vem do tabuado: a beira segura, e o passo escorrega ao longo dela */
      if(h===null&&!seco(pos.x,pos.z,a.y)){if(seco(pos.x,a.z,a.y))pos.z=a.z;else if(seco(a.x,pos.z,a.y))pos.x=a.x;else{pos.x=a.x;pos.z=a.z;}}}
    else if(h!==null&&perto&&!a.em&&h-groundH(pos.x,pos.z)>.8){pos.x=a.x;pos.z=a.z;}
    const bx=pos.x,bz=pos.z;empurra(pos,r);let k=S.piso(pos.x,pos.z);if(k===null&&perto&&a.em&&!seco(pos.x,pos.z,a.y)){pos.x=a.x;pos.z=a.z;k=a.y;}
    if(k===null)_col(pos,r,zone);const q=pos.sal||(pos.sal={});q.x=pos.x;q.z=pos.z;q.em=k!==null;q.y=k??0;};
  const _dv=V8.distVila;V8.distVila=(x,z)=>dentro(x,z)?50:_dv(x,z);
}
