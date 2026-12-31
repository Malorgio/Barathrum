/* ---------- V8.89zzzv — A MIRA SÓ LÊ O NOME DE QUEM SE VÊ ----------
   Pedido de Felipe em 31/12: andando pelo mapa, aparecia o nome de inimigo e nenhum inimigo.
   Causa: a mira (updateCrosshair, game-source) passava o cursor sobre a lista inteira de inimigos e mostrava o
   nome do primeiro que caísse a 58 px do cursor na tela. Não olhava distância, morro, parede nem se o corpo
   estava desenhado. O território (89zyb) faz nascer os bandos justamente fora da vista, a 72-205 m atrás de
   morro ou de costas; e várias lutas guardam o corpo escondido até a hora (afogado no fundo, mãe submersa,
   fantasma que ainda não veio, cria na toca). A mira achava todos eles e escrevia o nome no meio do nada.
   Agora a mira, a cruz vermelha, o bestiário ("visto") e o travar (F) só aceitam quem passa em V8.aVista:
   corpo desenhado, perto (40 m, 70 m com arma de tiro), acima do chão e sem morro, muro ou casa no meio.
   O console ganha "enterrados": lista o que estiver abaixo do chão por perto (inimigo, gente, item, baú). */
{
  const H=Math.hypot,V=new THREE.Vector3(),W=new THREE.Vector3(),B=new THREE.Box3(),PERTO=40,TIRO=70;
  const desenhado=o=>{for(let q=o;q;q=q.parent){if(q.visible===false)return false;if(q===scene)return true;}return false;};
  /* corpo com pelo menos uma malha à vista; guardado meio segundo por inimigo */
  const CQ=new WeakMap();
  const temCorpo=e=>{const g=e.k&&e.k.g;if(!g||!desenhado(g))return false;const t=performance.now(),c=CQ.get(e);if(c&&t-c[0]<500)return c[1];let n=0;
    g.traverse(o=>{if(n||!(o.isMesh||o.isSkinnedMesh||o.isPoints||o.isSprite)||!o.visible)return;for(let q=o.parent;q&&q!==g;q=q.parent)if(q.visible===false)return;const m=Array.isArray(o.material)?o.material[0]:o.material;if(m&&m.visible!==false&&!(m.transparent&&m.opacity<.05))n=1;});
    CQ.set(e,[t,!!n]);return!!n;};
  /* caixa do corpo: só as malhas à vista e perto da raiz. Várias lutas guardam peça à espera a centenas de metros
     (flecha, brasa, corda), e a caixa inteira do grupo ia do fundo da terra ao céu. Guardada 1/4 s por inimigo */
  const R0=new THREE.Vector3(),S0=new THREE.Vector3(),C0=new THREE.Vector3(),BB=new THREE.Box3(),CX=new WeakMap();
  const caixaG=(g,out)=>{g.updateWorldMatrix(true,true);g.getWorldPosition(R0);g.getWorldScale(S0);const lim=9*Math.max(1,Math.abs(S0.y));out.makeEmpty();
    g.traverse(o=>{if(!(o.isMesh||o.isSkinnedMesh)||o.isInstancedMesh||!o.visible)return;for(let q=o.parent;q&&q!==g;q=q.parent)if(q.visible===false)return;const gg=o.geometry;if(!gg||!gg.attributes||!gg.attributes.position)return;if(!gg.boundingBox)gg.computeBoundingBox();
      BB.copy(gg.boundingBox).applyMatrix4(o.matrixWorld);BB.getCenter(C0);if(Math.abs(C0.x-R0.x)>lim||Math.abs(C0.z-R0.z)>lim||Math.abs(C0.y-R0.y)>lim)return;out.union(BB);});return out;};
  const caixa=e=>{const t=performance.now();let c=CX.get(e);if(c&&t-c.t<250)return c.b.isEmpty()?null:c.b;if(!c){c={t,b:new THREE.Box3()};CX.set(e,c);}c.t=t;caixaG(e.k.g,c.b);return c.b.isEmpty()?null:c.b;};
  const chao=(zn,x,z)=>{try{return floorYAt(zn,x,z);}catch(err){return groundH(x,z);}};
  const enterrado=e=>{const b=caixa(e);if(!b)return true;return b.max.y<chao(e.zone,e.pos.x,e.pos.z)+.15;};
  /* morro no meio: o mesmo teste do território (89zyb, tapado), da câmera ao peito */
  const morro=(x,y,z)=>{if(player.zone!=='vila')return false;const c=camera.position;for(let k=1;k<12;k++){const u=k/12;if(groundH(c.x+(x-c.x)*u,c.z+(z-c.z)*u)>c.y+(y-c.y)*u+.3)return true;}return false;};
  /* muro e casa no meio: as mesmas caixas e obstáculos do travar (70-comandos, visada) */
  const parede=(x,z)=>{const px=player.pos.x,pz=player.pos.z,dx=x-px,dz=z-pz,d=H(dx,dz);if(d<1)return false;
    if(player.zone!=='vila'){const L=(typeof wallsByZone!=='undefined'&&wallsByZone[player.zone])||[];for(let i=1;i<10;i++){const a=px+dx*i/10,b=pz+dz*i/10;if(L.some(w=>a>w.minX&&a<w.maxX&&b>w.minZ&&b<w.maxZ&&w.maxX-w.minX+w.maxZ-w.minZ>5))return true;}return false;}
    if(typeof obstacles==='undefined')return false;for(const o of obstacles){if(!o||o.r<1.8)continue;const k=((o.x-px)*dx+(o.z-pz)*dz)/(d*d);if(k>.05&&k<.95&&H(px+dx*k-o.x,pz+dz*k-o.z)<o.r*.85)return true;}return false;};
  const tiro=()=>{const w=typeof WEAPONS!=='undefined'&&WEAPONS[player.weapon];return!!(w&&w.type==='ranged');};
  /* por que não se vê: '' quando se vê */
  V8.porQueNaoVe=e=>{if(!e||e.dead)return'morto';if(e.zone!==player.zone)return'outra zona';
    if(e.isVillager)return H(e.pos.x-player.pos.x,e.pos.z-player.pos.z)>(tiro()?TIRO:PERTO)?'longe':'';
    if(!temCorpo(e))return'sem corpo';const d=H(e.pos.x-player.pos.x,e.pos.z-player.pos.z);if(d>(tiro()?TIRO:PERTO))return'longe';
    const b=caixa(e);if(!b)return'sem corpo';if(b.max.y<chao(e.zone,e.pos.x,e.pos.z)+.15)return'enterrado';
    const y=Math.min(b.max.y,b.min.y+1.3);if(morro(e.pos.x,y,e.pos.z))return'morro';if(parede(e.pos.x,e.pos.z))return'parede';return'';};
  V8.aVista=e=>!V8.porQueNaoVe(e);

  /* ================= A MIRA ================= o corpo da função de game-source, com o filtro */
  if(typeof updateCrosshair==='function')updateCrosshair=function(dt){
    const touch=document.body.classList.contains('touch');
    const ranged=WEAPONS[player.weapon]&&WEAPONS[player.weapon].type==='ranged';
    const uiOpen=document.getElementById('equip').classList.contains('open')||mapOpen||dlgOpen;
    const show=started&&!player.dead&&!uiOpen&&(!touch||ranged||!!lockTarget);
    crossEl.classList.toggle('on',!!show);
    if(!show)return;
    if(touch){crossEl.style.left='50%';crossEl.style.top='50%';}
    else{crossEl.style.left=mouseX+'px';crossEl.style.top=mouseY+'px';}
    crossEl.classList.toggle('ranged',!!ranged);
    crossTimer-=dt;if(crossTimer>0)return;crossTimer=0.09;
    const cx=touch?innerWidth/2:mouseX,cy=touch?innerHeight/2:mouseY;
    let cls='';aimedEnemy=null;
    const perto=(x,y,z)=>{V.set(x,y,z).project(camera);if(V.z>1)return false;return H((V.x*.5+.5)*innerWidth-cx,(-V.y*.5+.5)*innerHeight-cy)<58;};
    for(const e of [...enemies,...villagers]){
      if(e.dead||e.zone!==player.zone)continue;
      if(e.isVillager&&e.state!=='hostile')continue;
      /* o ponto de sempre (chão + 1,4 m) ou o peito do corpo, para quem voa ou está num patamar */
      let ok=perto(e.pos.x,floorYAt(e.zone,e.pos.x,e.pos.z)+1.4,e.pos.z);
      if(!ok&&!e.isVillager&&e.k&&e.k.g){e.k.g.getWorldPosition(W);ok=perto(W.x,W.y+1.2*(e.k.g.scale.y||1),W.z);}
      if(!ok||!V8.aVista(e))continue;
      cls='enemy';aimedEnemy=e;break;
    }
    if(!cls&&nearestInteract())cls='interact';
    crossEl.classList.toggle('enemy',cls==='enemy');
    crossEl.classList.toggle('interact',cls==='interact');
    updateTargetHud(aimedEnemy);
  };
  /* o travar (F) não prende em quem não se vê; quem já estava preso segue preso */
  if(typeof toggleLock==='function'){const _tl=toggleLock;toggleLock=function(){const era=lockTarget;_tl.apply(this,arguments);if(lockTarget&&lockTarget!==era&&!V8.aVista(lockTarget)){lockTarget=null;if(typeof lockRing!=='undefined')lockRing.visible=false;flashPrompt('Nada à vista.');}};}

  /* ================= ITENS NO CHÃO =================
     1) Os modelos dos pontos de coleta (78-hud, V8.pousa) guardam a altura do chão da hora da carga (q.gy). Em Aldermere
        o chão final ganha a onda da cidade (89zh3) depois disso, e itens da vila velha levados pela cidade nova (16zf)
        ficavam até 47 cm abaixo da terra. Aqui cada um volta para o chão de agora, com a mesma folga de antes.
     2) Piso desenhado mais alto que o chão lógico (calçada, soleira, base de poço): com a cidade montada, um raio de
        cima acha a face de cima mais próxima e o item sobe para ela. Só cobre o que está a menos de 80 cm do chão. */
  const RC=new THREE.Raycaster(),DN=new THREE.Vector3(0,-1,0),O3=new THREE.Vector3(),N3=new THREE.Vector3(),BI=new THREE.Box3();
  const deItem=it=>it&&it.mesh&&it.mesh.position&&it.mesh.parent===scene&&!it.loot&&H(it.mesh.position.x-it.x,it.mesh.position.z-it.z)<2.5;
  const reAssenta=()=>{let n=0;for(const it of interactables){if(!deItem(it))continue;const m=it.mesh,q=m.userData.q;if(!q||!q.ok||!isFinite(q.gy))continue;const y=floorYAt(it.zone,m.position.x,m.position.z);if(Math.abs(y-q.gy)<.01)continue;m.position.y+=y-q.gy;q.gy=y;n++;}return n;};
  V8.itensReassentados=reAssenta();
  const feitos=new WeakSet();let tI=0;
  const sobePiso=()=>{const px=player.pos.x,pz=player.pos.z,L=[];for(const it of interactables){if(it.zone!==player.zone||feitos.has(it)||!deItem(it)||H(it.x-px,it.z-pz)>45)continue;if(it.used||it.mesh.visible===false)continue;L.push(it);}if(!L.length)return;
    /* espera a cidade de perto terminar de montar */if((V8.obras||[]).some(o=>{try{return(o.zona||'vila')===player.zone&&o.perto(px,pz)&&!o.pronta();}catch(e){return false;}}))return;
    const meus=new Set();for(const it of L)it.mesh.traverse(o=>meus.add(o));const M=[];scene.updateMatrixWorld();
    scene.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||meus.has(o))return;const g=o.geometry;if(!g||!g.attributes||!g.attributes.position)return;if(!g.boundingBox)g.computeBoundingBox();BI.copy(g.boundingBox).applyMatrix4(o.matrixWorld);if(BI.max.x<px-50||BI.min.x>px+50||BI.max.z<pz-50||BI.min.z>pz+50)return;
      for(let q=o;q;q=q.parent)if(q.visible===false)return;const mt=Array.isArray(o.material)?o.material[0]:o.material;if(!mt||mt.transparent&&mt.opacity<.6||mt.depthWrite===false)return;M.push([o,BI.clone()]);});
    for(const it of L){feitos.add(it);const m=it.mesh;caixaG(m,B);if(B.isEmpty())continue;const x=m.position.x,z=m.position.z,c=floorYAt(it.zone,x,z),lo=B.min.y+.04,hi=Math.min(c+.8,B.max.y+.35);if(hi<=lo)continue;let top=null;
      for(const[o,b]of M){if(x<b.min.x||x>b.max.x||z<b.min.z||z>b.max.z||b.max.y<lo||b.min.y>hi)continue;O3.set(x,hi+.01,z);RC.set(O3,DN);RC.far=hi-lo+.02;let R;try{R=RC.intersectObject(o,false);}catch(e){continue;}
        for(const h of R){if(!h.face)continue;N3.copy(h.face.normal).transformDirection(o.matrixWorld);if(N3.y<.6)continue;if(top===null||h.point.y>top)top=h.point.y;break;}}
      if(top!==null&&top>B.min.y+.04){const d=top-B.min.y+.005;m.position.y+=d;if(m.userData.q)m.userData.q.gy+=d;}}};
  {const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw.apply(this,arguments);if(dt>0&&(tI-=dt)<0){tI=2;try{sobePiso();}catch(e){console.warn('itens no piso',e);}}};}

  /* ================= O CONSOLE: enterrados ================= */
  V8.enterrados=(R=120)=>{const px=player.pos.x,pz=player.pos.z,zn=player.zone,L=[],ve=desenhado;
    const olha=(tipo,n,g,x,z)=>{if(!g||!ve(g)||H(x-px,z-pz)>R)return;caixaG(g,B);if(B.isEmpty())return;const c=chao(zn,x,z),top=B.max.y,pe=B.min.y;
      if(top<c+.15)L.push([tipo,n,x,z,'enterrado',+(c-top).toFixed(2)]);else if(pe<c-.45)L.push([tipo,n,x,z,'afundado',+(c-pe).toFixed(2)]);};
    for(const e of enemies)if(!e.dead&&e.zone===zn&&e.k)olha('inimigo',e.name,e.k.g,e.pos.x,e.pos.z);
    for(const v of villagers)if(!v.dead&&v.zone===zn)olha('aldeão',v.name,v.g,v.pos.x,v.pos.z);
    if(typeof residents!=='undefined')for(const v of residents)if(v&&v.g&&(v.zone||zn)===zn&&v.pos)olha('morador',v.name,v.g,v.pos.x,v.pos.z);
    for(const id in V8.corpoDe||{}){const c=V8.corpoDe[id];if(c&&c.g&&c.pos&&(c.zone||zn)===zn&&!c.dead)olha('gente',(V8.GENTE&&V8.GENTE[id]&&V8.GENTE[id].n)||id,c.g,c.pos.x,c.pos.z);}
    for(const it of interactables)if(it.zone===zn&&it.mesh&&!it.used){const l=typeof it.label==='function'?(()=>{try{return it.label();}catch(e){return'';}})():it.label;olha('item',String(l||'').slice(0,40),it.mesh,it.x,it.z);}
    return L;};
  const K=V8.console;if(K&&K.C)K.C.enterrados={g:'Teste',d:'lista o que estiver abaixo do chão por perto: inimigo, gente, item e baú',u:'enterrados [raio em m]',f:a=>{const R=+a[0]||120,L=V8.enterrados(R);if(!L.length)return K.diz('Nada abaixo do chão num raio de '+R+' m.');for(const q of L.slice(0,24))K.diz(q[0]+': '+q[1]+' em ('+Math.round(q[2])+', '+Math.round(q[3])+'), '+q[4]+' '+q[5]+' m','e');if(L.length>24)K.diz('e mais '+(L.length-24)+'.','m');}};
}
