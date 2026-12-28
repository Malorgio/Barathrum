/* ---------- V8.89zzd — MIRA DE ARCO, BESTA E FUNDA (Felipe, 26/12) ----------
   Botão direito aproxima. Botão esquerdo: toque atira rápido; segurar puxa a corda.
   O retículo é um ponto e quatro riscos finos: abertos no tiro rápido, fechados na corda cheia. O tiro sai para onde ele está. */
{
  const css=document.createElement('style');css.textContent=`#v8ret{--w:max(1.5px,.2vh);--l:1.05vh;position:fixed;left:50%;top:50%;width:0;height:0;z-index:6;pointer-events:none;opacity:0;transition:opacity .18s;--a:12px;--k:#efe6cf}#v8ret.on{opacity:.88}#v8ret.on.rec{opacity:.35}#v8ret.on.so{opacity:.5;--w:max(1.25px,.16vh)}#v8ret.on.so.alvo{opacity:.85}#v8ret.so i:nth-child(n+2){display:none}
   #v8ret i{position:absolute;background:var(--k);box-shadow:0 0 0 1px rgba(0,0,0,.42),0 0 3px rgba(0,0,0,.7)}#v8ret i:nth-child(1){width:calc(var(--w)*2);height:calc(var(--w)*2);left:calc(var(--w)*-1);top:calc(var(--w)*-1);border-radius:50%}
   #v8ret i:nth-child(2),#v8ret i:nth-child(3){width:var(--w);height:var(--l);left:calc(var(--w)*-.5)}#v8ret i:nth-child(2){bottom:var(--a)}#v8ret i:nth-child(3){top:var(--a)}
   #v8ret i:nth-child(4),#v8ret i:nth-child(5){height:var(--w);width:var(--l);top:calc(var(--w)*-.5)}#v8ret i:nth-child(4){right:var(--a)}#v8ret i:nth-child(5){left:var(--a)}
   #v8ret.cheio{--k:#f2cb78}#v8ret.alvo{--k:#ee8a6c}body.v8pag #v8ret,body.dlg #v8ret{opacity:0}body.v8con #v8ret i{box-shadow:0 0 0 1.5px #000}`;document.head.appendChild(css);
  const R=document.createElement('div');R.id='v8ret';R.innerHTML='<i></i>'.repeat(5);document.body.appendChild(R);
  const clamp=V8.clamp,hyp=Math.hypot,T0=.30,TC=.75,Y=new THREE.Vector3(0,1,0),D=new THREE.Vector3(),v=new THREE.Vector3(),arma=()=>WEAPONS[player.weapon]||{},longe=()=>arma().type==='ranged';
  let ini=0,ult={h:false,c:0},pontoT=0,alvo=null;
  const mirando=()=>started&&!player.dead&&longe()&&(V8.aponta||V8.fp>.5)&&!(V8.arma&&V8.arma.fora)&&!V8.tela();
  /* quanto a corda já veio: a mesma conta do botão em 70-comandos */
  V8.puxada=()=>{if(!player.charging||!longe())return 0;return clamp((performance.now()-ini)/1000/(T0+TC),0,1);};
  V8.miraY=()=>V8.aponta||V8.fp>.5?-Math.tan(clamp(camPitch,-1.1,1.1)):0;
  const abre=c=>player.weapon.startsWith('besta')?.006*(1-c):.026*(1-c);/* desvio do tiro, em radianos */
  /* o que para uma flecha: parede de casa, parede de sala */
  const solido=(z,x,y,w)=>z==='vila'?!!(V8.casasBatem&&V8.casasBatem(x,y,w)||V8.casaBate&&V8.casaBate(x,y,w)):(wallsByZone[z]||[]).some(q=>x>q.minX&&x<q.maxX&&w>q.minZ&&w<q.maxZ&&q.maxX-q.minX+q.maxZ-q.minZ>3);
  /* onde o centro da tela toca: criatura, chão ou parede */
  const ponto=()=>{camera.getWorldDirection(D);const o=camera.position,al=arma().range||40,L=[];
    for(const e of enemies.concat(villagers)){if(e.dead||e.zone!==player.zone)continue;const dx=e.pos.x-o.x,dz=e.pos.z-o.z;if(dx*dx+dz*dz<(al+6)**2&&dx*D.x+dz*D.z>0)L.push(e);}
    const p0=hyp(player.pos.x-o.x,player.pos.z-o.z)+.5;let d=p0,quem=null;for(;d<al+p0;d+=.35){const x=o.x+D.x*d,y=o.y+D.y*d,z=o.z+D.z*d;
      quem=L.find(e=>{const k=e.boss?1.6:e.prey?.45:.55,fy=floorYAt(e.zone,e.pos.x,e.pos.z);return hyp(e.pos.x-x,e.pos.z-z)<k&&y>fy&&y<fy+(e.boss?4:e.prey||e.animal?1.3:2);})||null;
      if(quem||y<floorYAt(player.zone,x,z)||d>p0+1&&solido(player.zone,x,y,z))break;}
    return{x:o.x+D.x*d,y:o.y+D.y*d,z:o.z+D.z*d,quem};};
  const _ta=tryAttack;tryAttack=function(h,c){ult={h:!!h&&!(h instanceof Event),c:c||0};return _ta(h,c);};
  const _sp=shootProjectile;shootProjectile=function(w){const c=ult.h?clamp((T0+ult.c*TC)/(T0+TC),0,1):0;
    if(w.ammo==='stones'&&player._shot)player._shot.charge=.55+.6*c;/* a funda também tem volta curta e volta cheia */
    const n=projectiles.length;_sp(w);const p=projectiles[projectiles.length-1];if(projectiles.length<=n||!p)return;p.reta=1;
    const tr=lockTarget&&!lockTarget.dead,q=!tr&&mirando()?ponto():tr?{x:lockTarget.pos.x,y:floorYAt(lockTarget.zone,lockTarget.pos.x,lockTarget.pos.z)+1.2,z:lockTarget.pos.z}:null;
    if(q){const m=p.m.position,fy=floorYAt(player.zone,player.pos.x,player.pos.z)+1.5-V8.agacha*.5;player.yaw=Math.atan2(q.x-player.pos.x,q.z-player.pos.z);m.set(player.pos.x+Math.sin(player.yaw)*.45,fy,player.pos.z+Math.cos(player.yaw)*.45);
      const dx=q.x-m.x,dz=q.z-m.z,L=Math.max(.6,hyp(dx,dz)),V=hyp(p.vel.x,p.vel.z),t=L/V,g=9.5*(p.drop||1),e=tr?0:abre(c),a=Math.atan2(dx,dz)+(Math.random()-.5)*2*e;
      /* a mão compensa a queda; no tiro rápido só até meia distância, e depois a flecha cai antes */
      p.vel.set(Math.sin(a)*V,0,Math.cos(a)*V);p.vy=(q.y-m.y)/t+.5*g*Math.min(t,.78+1.4*c)+(Math.random()-.5)*2*e*V;p.life=Math.max(p.life,t+.8);p.atkMod+=30;/* com o retículo em cima não há dado que erre */}
    vira(p);};
  const vira=p=>{v.set(p.vel.x,p.vy,p.vel.z);if(v.lengthSq()>.01)p.m.quaternion.setFromUnitVectors(Y,v.normalize());};
  const _up=updateProjectiles;updateProjectiles=function(dt){for(const p of projectiles)if(p.reta){const m=p.m.position;if((p.vida=(p.vida||0)+dt)>.05&&solido(p.zone,m.x,m.y,m.z))p.life=0;}_up(dt);for(const p of projectiles)if(p.reta)vira(p);};
  const _tp=V8.tickPoderes;let era=false,aA=-1,cl='';V8.tickPoderes=function(dt){_tp(dt);if(player.charging&&!era)ini=performance.now();era=player.charging;
    const on=mirando();if(on&&V8.aponta&&player.rollT<=0){/* mirando se anda devagar */player.pos.x-=player.vel.x*dt*.45;player.pos.z-=player.vel.z*dt*.45;}
    /* 1ª pessoa sem arma de tiro: só um ponto pequeno; aquece quando o golpe alcança */
    const so=!on&&V8.fp>.5&&V8.fpOn&&started&&!player.dead&&!V8.cena&&!V8.tela();
    let k='';if(so){if((pontoT-=dt)<=0){pontoT=.1;alvo=ponto().quem;}k='on so'+(alvo?' alvo':'');}else if(on&&!lockTarget){if((pontoT-=dt)<=0){pontoT=.1;alvo=ponto().quem;}const c=V8.puxada(),a=Math.round(7+innerHeight*(player.weapon.startsWith('besta')?.006:.022)*(1-c));if(a!==aA){aA=a;R.style.setProperty('--a',a+'px');}
      k='on'+(player.reloadT>0||player.atkT>0||arma().ammo&&player[arma().ammo]<=0?' rec':'')+(alvo?' alvo':c>=1?' cheio':'');}else alvo=null;
    if(k!==cl)R.className=cl=k;};
  V8.miraEstado=()=>({on:cl,a:aA,alvo:alvo&&alvo.name,ponto:ponto(),fov:camera.fov,dist:+hyp(camera.position.x-player.pos.x,camera.position.z-player.pos.z).toFixed(2)});
}
