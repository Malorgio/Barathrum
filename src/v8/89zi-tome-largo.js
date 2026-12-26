/* ---------- SEU TOMÉ NO LARGO DA VILA DO NEVOEIRO ----------
   Pedido de Felipe (23/12/2026): ele deixa o lume aceso na praia e espera lá em cima. Falas aprovadas em 25/12/2026.
   É um segundo corpo do mesmo Tomé: aparece no largo depois que alguém passa pela praia e some quando a conversa acabou e quem ouviu foi embora.
   Mora em Aldermere, onde continua no poço dele. */
if(V8.lagoa2&&V8.vagaTome&&V8.nevoeiro){
  const hyp=Math.hypot,L=V8.lagoa2,S=V8.nevoeiro,[OX,,OZ]=S.O,T=V8.tomeLargo={praia:0,falou:0,foi:0},IT=V8.vagaTome;
  /* ---- o lume: pedras, tora queimada e fogo que baixa até a brasa ---- */
  {const[X,Z]=L.mapa(-6.2,3.4),y=groundH(X,Z),r=V8.rnd(23),b=V8.boulder;if(!b.boundingBox)b.computeBoundingBox();const s=b.boundingBox.getSize(new THREE.Vector3()),E=new THREE.Euler(),Q=new THREE.Quaternion(),M=[];
    for(let i=0;i<9;i++){const a=(i+r()*.4)/9*6.283,k=.22+r()*.09,x=X+Math.cos(a)*.62,z=Z+Math.sin(a)*.62;M.push(new THREE.Matrix4().compose(new THREE.Vector3(x,groundH(x,z)+k*.3,z),Q.setFromEuler(E.set(r()*.4,r()*6,0)).clone(),new THREE.Vector3(k/s.x,k*.8/s.y,k/s.z)));}
    const h=new THREE.InstancedMesh(b,V8.rockM,M.length);M.forEach((m,i)=>h.setMatrixAt(i,m));h.castShadow=h.receiveShadow=true;h.userData.keep=true;h.computeBoundingSphere();scene.add(h);
    const g=new THREE.CylinderGeometry(.045,.065,.72,7),pau=new THREE.MeshStandardMaterial({color:0x17110c,roughness:1});pau.userData.v8a=true;const t=new THREE.InstancedMesh(g,pau,5);for(let i=0;i<5;i++){const a=i*1.257+.3;t.setMatrixAt(i,new THREE.Matrix4().compose(new THREE.Vector3(X+Math.cos(a)*.2,y+.15,Z+Math.sin(a)*.2),Q.setFromEuler(E.set(0,-a,1.15,'YXZ')).clone(),new THREE.Vector3(1,1,1)));}
    t.castShadow=true;t.userData.keep=true;t.computeBoundingSphere();scene.add(t);
    const f={id:'lume',x:X,z:Z,g:h,h:.8,piso:.34,max:9,li:null,base:0,u:9,k:1};V8.fogueiras.push(f);V8.chama({x:X,y:y+.10,z:Z,h:.8,tipo:2,fumo:.8,brasa:true,fo:f,corpo:3});T.lume=f;}
  /* ---- ele ---- */
  const X0=OX-20.5,Z0=OZ-16.5,G=V8.GENTE.tome,v=makeVillager(X0,Z0,{name:'Seu Tomé',named:true,cloak:true,cloth:0x443a2c,hp:999});
  {const i=villagers.indexOf(v);if(i>=0)villagers.splice(i,1);}/* fora da rotina: não anda, não foge, não briga */
  v.look={...G.v,fem:0};v.spec=v.spec||{};v.spec.cloak=true;V8.dressVillager&&V8.dressVillager(v);if(v.k.tool)v.k.tool.visible=false;v.g.userData.keep=true;v.g.visible=false;T.v=v;
  let x0=X0,z0=Z0,posto=0,ry=0;
  /* junto ao poço do largo, em chão livre, de frente para a praça */
  const acha=()=>{for(let d=1.6;d<9;d+=.6)for(let k=0;k<16;k++){const a=k*.3927,x=X0+Math.cos(a)*d,z=Z0+Math.sin(a)*d;if(S.sd(x-OX,z-OZ)<.9)continue;if(Math.abs(groundH(x+.4,z)-groundH(x-.4,z))>.25)continue;x0=x;z0=z;ry=Math.atan2(OX-4-x,OZ-16-z);posto=1;v.g.position.set(x,pisoH(x,z),z);v.pos&&v.pos.set(x,0,z);v.yaw=v.g.rotation.y=ry;IT.x=x;IT.z=z;IT.r=2.6;IT.label='Falar com Seu Tomé';return;}};
  const FALA={
    oi:'Subiu, então. Deixei o lume aceso lá embaixo e vim na frente. Eu sempre chego antes.',
    onde:'Vila do Nevoeiro. Lá embaixo é a Lagoa da Revelação; o nome quem deu foi o padre. Do outro lado da estrada do sal é o charco. Lá você não entra sozinho.',
    quem:'Tomé. Tomo conta de um poço em Aldermere, longe daqui. Todo ano eu desço nesta noite. Alguém tem de acender o fogo.',
    vai:'Aldermere é a vila dos sinos. É um dia de estrada. Se quiser, eu levo. Se não quiser, a estrada é a mesma.'};
  const HORAS=10,leva=()=>{T.foi=1;teleport('vila',0,7,Math.PI);setTimeout(()=>{const h=dayCycle.hour+HORAS;if(h>=24)lastHourSeen=23.9;setDayHour(h%24);player.fatigue=Math.min(100,player.fatigue+18);player.hunger=Math.max(0,player.hunger-14);player.thirst=Math.max(0,player.thirst-14);saveGame();},900);};
  const abre=k=>{T.falou=1;const op=[['onde','Onde eu estou?'],['quem','Quem é você?'],['vai','E agora?']].filter(q=>q[0]!==k).map(([id,t])=>[t,()=>abre(id)]);
    if(k==='vai')op.unshift(['Me leva até Aldermere.',leva]);op.push([k==='vai'?'Vou a pé.':'Até logo.',null]);openChoice('Seu Tomé',FALA[k],op,{social:true});/* sem as falas genéricas de Carisma: aqui é a cena dele */};
  T.abre=abre;IT.fn=()=>abre(T.falou?'onde':'oi');IT.cond=()=>v.g.visible&&player.zone==='vila';
  let tt=0;const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);if((tt+=dt)>.4){tt=0;const p=player.pos;
      if(started&&player.zone==='vila'){if(!T.praia&&hyp(p.x-L.X,p.z-L.Z)<40)T.praia=1;const d=hyp(p.x-X0,p.z-Z0);if(T.falou&&!T.foi&&d>170)T.foi=1;
        const on=T.praia&&!T.foi&&d<150&&!(V8.sandbox&&V8.sandbox.on);/* sem história, ele não desce */if(on&&!posto&&S.obra&&S.obra.visible)acha();v.g.visible=!!(on&&posto);}else v.g.visible=false;}
    if(!v.g.visible)return;const dx=player.pos.x-x0,dz=player.pos.z-z0,l=hyp(dx,dz);
    if(l<9){const a=Math.atan2(dx,dz)-ry,q=Math.atan2(Math.sin(a),Math.cos(a));ry+=q*Math.min(1,dt*1.6);v.yaw=v.g.rotation.y=ry;}
    if(V8.anima&&!V8.anima.ativo(v.k))V8.anima.toca(v.k,'Idle_Loop',{entra:.01});};
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),tomeLargo:[T.praia,T.falou,T.foi]});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const a=Array.isArray(d.tomeLargo)?d.tomeLargo:[0,0,0];T.praia=a[0]?1:0;T.falou=a[1]?1:0;T.foi=a[2]?1:0;};
}
