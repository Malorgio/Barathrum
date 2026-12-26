/* ---------- V8.9 — ligação final e bancada de cena ---------- */
{
  const _s=updateSystems;
  updateSystems=function(dt){_s(dt);V8.tickSweep(dt);if(V8.tickBatch)V8.tickBatch(dt);if(V8.tickWorld)V8.tickWorld(dt);};
  V8.sweep();
  /* peça miúda longe do olho não vira chamada de desenho: some antes de ter um pixel */
  {let reg=[],rT=0,dT=0,i0=0;const junta=()=>{const vis=new Set(reg.map(r=>r.o)),N=[];for(const top of scene.children){if(top===P.g||top===skyGroup||top.userData.keep)continue;top.traverse(o=>{if(vis.has(o)||!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.userData.tag||o.userData.keep||o.layers.mask!==1||!o.geometry||!o.material||o.material.transparent||o.material.isMeshBasicMaterial)return;if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const e=o.matrixWorld.getMaxScaleOnAxis(),r=o.geometry.boundingSphere.radius*e;if(!(r<1.25))return;N.push({o,top,l:r<.3?46:r<.7?64:88});});}reg=reg.filter(r=>r.top.parent===scene).concat(N);};
   const _tw=V8.tickWorld;V8.tickWorld=function(dt){if(_tw)_tw(dt);if((rT-=dt)<=0){rT=9;junta();}if((dT-=dt)>0)return;dT=.5;const x=camera.position.x,z=camera.position.z;for(const r of reg){const d=Math.hypot(r.top.position.x-x,r.top.position.z-z),m=d<(r.o.layers.mask?r.l+4:r.l)?1:0;if(r.o.layers.mask!==m&&r.o.layers.mask<2)r.o.layers.mask=m;}
     for(const o of V8.trigos||(V8.trigos=scene.children.filter(o=>o.userData.tag==='trigo'||o.userData.tag==='couve')))o.visible=player.zone==='vila'&&z<104&&Math.hypot(x,z-20)<120;};V8.longe=()=>reg.length;}
  /* placa de vídeo reiniciou: guarda o progresso e deixa o navegador devolver o contexto */
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();const i=renderer.info;
    V8.lost={ms:Math.round(performance.now()),msg:e.statusMessage,quadro:i.render.frame,calls:i.render.calls,tri:i.render.triangles};});
  /* ?cena=x,z,yaw[,zona]&hora=12&clima=chuva&dist=8&pitch=0.3 — só desenvolvimento, não grava save */
  const q=new URLSearchParams(location.search);
  if(q.has('auto')){V8.obst=obstacles;V8.cercas=CERCAS;V8.cena3=scene;}
  if(q.has('auto'))V8.robo={yaw:a=>{camYaw=a;},pitch:a=>{camPitch=a;},save:()=>saveGame(),mundo:()=>({onde:nearestInteract()&&nearestInteract().label,hora:dayCycle.hour,quest:questText(),obst:obstacles.length,perto:obstacles.filter(o=>Math.hypot(o.x-player.pos.x,o.z-player.pos.z)<o.r+1.6).map(o=>[+o.x.toFixed(1),+o.z.toFixed(1),+o.r.toFixed(2)]),trava:[V8.pausa,!!lockTarget,dlgOpen]})};
  if(q.has('cena')){
    if(q.has('auto'))for(const k of['keydown','keyup','mousedown','mouseup','mousemove','wheel','contextmenu'])window.addEventListener(k,e=>{if(e.isTrusted)e.stopImmediatePropagation();},true);
    const go=()=>{
      const [x,z,yw,zone]=q.get('cena').split(',');
      document.getElementById('title').classList.add('hidden');started=true;document.body.classList.add('playing');
      player.zone=zone||'vila';player.pos.set(+x,0,+z);player.yaw=+(yw||Math.PI);camYaw=q.has('cam')?+q.get('cam'):player.yaw;
      if(q.has('pitch'))camPitch=+q.get('pitch');
      if(q.has('hora'))setDayHour(+q.get('hora'));
      if(q.has('clima')){const w=WEATHERS.find(w=>w.kind===q.get('clima'));if(w){setWeather(w,true);
        for(const k of['dark','cold','wind','fog','rainAmt','snow','storm','clear'])weather.cur[k]=weather[k]||0;}}
      if(q.has('armadura')){ownedArmors.add(q.get('armadura'));equipArmor(q.get('armadura'));}
      if(q.has('arma')){gainWeapon(q.get('arma'));equipWeapon(q.get('arma'));}
      if(q.has('tocha')){player.torchOn=true;player.torch=600;}
      camera.position.set(player.pos.x-Math.sin(camYaw)*8,floorYAt(player.zone,+x,+z)+4,player.pos.z-Math.cos(camYaw)*8);
    };
    setTimeout(go,300);
  }
  /* &foto=x,y,z,ax,ay,az — câmera parada para inspeção */
  {const r=renderer.render;renderer.render=function(sc,c){if(V8.fotoCam&&c===camera){V8.fotoCam(c);c.updateMatrixWorld();}return r.call(renderer,sc,c);};}{const u=camera.updateMatrixWorld;camera.updateMatrixWorld=function(f){if(V8.fotoCam)V8.fotoCam(camera);return u.call(this,f);};}/* câmera dos roteiros de teste: vale para quem desenha por fora também */
  if(q.has('foto')){const f=q.get('foto').split(',').map(Number),r=renderer.render;renderer.render=function(sc,c){if(c===camera){c.position.set(f[0],f[1],f[2]);c.lookAt(f[3],f[4],f[5]);c.updateMatrixWorld();}r(sc,c);};V8.foto=f;}
  V8.bench=async function(x,z,zone='vila',s=6){const p=window.__barathrum73.perf;
    player.zone=zone;player.pos.set(x,0,z);player.hp=player.maxHp;
    await new Promise(r=>setTimeout(r,3500));p.frames.length=0;
    await new Promise(r=>setTimeout(r,s*1000));const r=p.report(),i=renderer.info;
    return{fps:r.avgFps,low1:r.low1Fps,pior:r.worstMs,calls:r.drawCalls,tri:r.triangles,res:r.internal.join('x'),progs:i.programs.length,geos:i.memory.geometries,tex:i.memory.textures};};
  /* ?sem=grama,folhas,troncos,chao,serra,rocha,trigo,agua — desliga partes para achar custo */
  V8.census=function(){const T={};scene.traverse(o=>{if(!(o.isMesh||o.isPoints))return;const g=o.geometry,a=g.attributes.position;if(!a)return;
      const n=Math.round((g.index?g.index.count:a.count)/3*(o.isInstancedMesh?o.count:g.isInstancedBufferGeometry?g.instanceCount:1));
      const k=(o.userData.tag||g.type)+(o.isInstancedMesh?'*':'');const e=T[k]=T[k]||[0,0,0];e[0]++;e[1]+=n;
      if(!isFinite(a.getX(0))||a.array.some&&a.array.some(v=>!isFinite(v)))e[2]++;});
    return Object.entries(T).sort((a,b)=>b[1][1]-a[1][1]).slice(0,24).map(([k,v])=>k+': '+v.join(' / '));};
  if(q.has('sem')){const off=q.get('sem').split(',');scene.traverse(o=>{if(off.includes(o.userData.tag)||off.includes('pontos')&&o.isPoints||off.includes('agua')&&o.userData.water){o.layers.set(31);o.castShadow=false;}});}
  Object.assign(V8,{RC:THREE.Raycaster,/* só os testes usam */spawnAnimal:(...a)=>spawnAnimal(...a),colide:(...a)=>collide(...a),passoMoradores:d=>updateVillagers(d),novoInimigo:(k,x,z)=>zoneEnemySpec(k,x,z,{id:'teste'}),RC:THREE.Raycaster,V2:THREE.Vector2,V3:THREE.Vector3,renderer,scene,camera,player,P,villagers,enemies,equipArmor:id=>{ownedArmors.add(id);equipArmor(id);},makeVillager:(...a)=>makeVillager(...a),makeEnemy:(...a)=>makeEnemy(...a),groundH,ARMORS,interactables});window.__v8=V8;V8.ready=true;Math.random=acasoReal;
}
