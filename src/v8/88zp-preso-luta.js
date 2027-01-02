/* ---------- O DE FORA, PRESO: A LUTA ----------
   Ficha em docs/CRIATURAS.md. Corpo e movimento saem da prévia (88zn). Refeito do zero em 28/12/2026, a pedido de Felipe.
   Um só, na sala do meio da masmorra do castelo. A porta da cela cresceu nele: de frente ela segura o ferro do jogador.
   A coleira o prende a uma argola no chão. Quem fica além dela o faz correr até o fim da corrente: o tranco o derruba, e as costas ficam abertas.
   Ferido, arranca o grampo do pulso e a segunda corrente vira chicote. Morto, demora a voltar como os outros da masmorra (62-ecologia). */
{
  const G=V8.par,{V,mix,clamp,ss}=V8.gundar,{Bicho,fere,texturas,folga,bytes,pano,chao,livre,volta,sorte}=V8.parBase,H=Math.hypot,PI=Math.PI,RG=V8.REGUA,Z='masmorra';
  const A0={X:480,Z:-249.5,yaw:0},GR={x:474.78,y:-14.55,z:-248},LE=4.2,NA=44,NB=72,NS=36,CH='masmorra@480,-268';
  const L=V8.preso={ok:0,ms:0,acertos:0,fim:0,trancos:0,_de:damageEnemy};let fase=0,vivo=false;const raiz=new THREE.Group();raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);
  const T={n:'O de Fora, preso',k:'preso',ficha:'preso',hp:300,lume:900,parado:'espera',passo:'anda',zona:Z,voz:['folego',.5,.42,'ferro rangendo no compasso de um peito']};

  class Preso extends Bicho{
    async monta(M,P){const C=this.C=new G.Corpo(G.OSSOR);G.polosR(C);C.veste(P,M.preso);raiz.add(C.g);await folga();this.fios=new G.Fios(G.FIOSR,pano(0x2c2824),chao,RG);this.fios.m.name='fios';raiz.add(this.fios.m);
      const fe=new THREE.MeshStandardMaterial({color:0x4a4440,roughness:.6,metalness:.35});this.elos=new THREE.InstancedMesh(G.geoElo(),fe,NA+NB);this.elos.frustumCulled=false;this.elos.castShadow=this.elos.receiveShadow=true;raiz.add(this.elos);
      this.gA=new G.Grilhao(NA,chao,RG);this.gB=new G.Grilhao(NB,chao,RG);
      /* argola no chão, chapa e grampo na coluna */const y=chao(A0.X,A0.Z),m=(g,x,Y,z,rx=0,ry=0)=>{const o=new THREE.Mesh(g,fe);o.position.set(x,Y,z);o.rotation.set(rx,ry,0);o.castShadow=o.receiveShadow=true;raiz.add(o);return o;};
      m(new THREE.CylinderGeometry(.30,.34,.05,10),A0.X,y+.025,A0.Z);m(new THREE.TorusGeometry(.10,.022,8,18),A0.X,y+.11,A0.Z,0,.5);m(new THREE.BoxGeometry(.05,.34,.24),GR.x-.05,GR.y,GR.z);this.grampo=m(new THREE.TorusGeometry(.075,.02,8,16),GR.x+.02,GR.y,GR.z,PI/2);
      const pe=new THREE.DodecahedronGeometry(.17,0);pe.scale(1.1,.8,.9);this.naco=new THREE.Mesh(pe,new THREE.MeshStandardMaterial({color:0x4b4843,roughness:.95,flatShading:true}));this.naco.castShadow=true;this.naco.visible=false;raiz.add(this.naco);}
    limpa(){this.solto=0;this.quebrou=0;this.rumo=0;L.trancos=0;this.gB.n=NB;this.naco.visible=false;this.grampo.visible=true;this.novoG=1;}
    pose(){G.poseR(this.C,this.p);}
    pontas(){const C=this.C,f=(b,v)=>C.ponto(b,v).applyMatrix4(C.g.matrixWorld);return[f('nuca',G.COLEIRA),f('anteD',[-.305,.752,-.01])];}
    extra(dt){const[a,b]=this.pontas(),ar=V(A0.X,chao(A0.X,A0.Z)+.14,A0.Z);let fb_=this.solto?null:V(GR.x+.05,GR.y,GR.z);
      if(this.solto&&this.clip==='chicote'){const[i,f]=G.MR.chicote.fases,k=clamp((this.t-i+.12)/(f-i+.12),0,1);if(k>0&&k<1){const g=this.yaw+mix(-2.0,1.25,k),r=3.7;fb_=V(this.x+Math.sin(g)*r,chao(this.x,this.z)+.95+.35*Math.sin(k*PI),this.z+Math.cos(g)*r);}}
      if(this.novoG){this.gA.poe(a,ar);this.gB.poe(b,fb_||V(b.x,chao(b.x,b.z),b.z+1));this.novoG=0;}else if(dt>0){this.gA.anda(dt,a,ar);this.gB.anda(dt,b,fb_);}
      if(this.novo){for(let i=0;i<NA+NB;i++)this.elos.setMatrixAt(i,new THREE.Matrix4().makeScale(0,0,0));}this.gA.veste(this.elos,0);this.gB.veste(this.elos,NA);this.elos.count=NA+this.gB.n;
      if(this.solto){const q=this.gB.P[this.gB.n];this.naco.position.copy(q);this.naco.rotation.set(q.x*2,q.z*2,0);}}
    raioDe(x,z){return H(x-A0.X,z-A0.Z);}
    /* anda sem passar do fim da corrente; devolve false se ela segurou */
    passo(dx,dz){const q=new THREE.Vector3(this.x+dx,0,this.z+dz);collide(q,.62,Z);const r=this.raioDe(q.x,q.z);let ok=true;if(r>LE){q.x=A0.X+(q.x-A0.X)/r*LE;q.z=A0.Z+(q.z-A0.Z)/r*LE;ok=false;}if(!this.solto){const g=H(q.x-GR.x,q.z-GR.z);if(g>7.2){q.x=GR.x+(q.x-GR.x)/g*7.2;q.z=GR.z+(q.z-GR.z)/g*7.2;ok=false;}}this.x=q.x;this.z=q.z;return ok;}
    anda_(x,z,vel,dt,giro=80,olha=null){const a=Math.atan2(x-this.x,z-this.z),v=vel*RG;this.gira(olha===null?a:olha,giro,dt);this.muda('anda',.35);const ok=this.passo(Math.sin(a)*v*dt,Math.cos(a)*v*dt);this.t+=dt*(clamp(v/(G.MR.anda.v*RG),.4,2.2)-1);return ok;}
    pensa(dt,d){const p=player.pos,c=this.clip,da=d/RG,a=this.ang(),aqui=player.zone===Z&&!player.dead;
      if(c==='braco'||c==='prensa'||c==='chicote'){this.golpe(dt);if(this.acabou()){this.muda('espera',.35);this.cd=sorte(.8,1.5);}return;}
      if(c==='tranco'){if(this.acabou()){this.muda('espera',.4);this.cd=.7;}return;}
      if(c==='dano'){if(this.acabou()){this.muda('espera',.3);this.cd=Math.max(this.cd,.35);}return;}
      if(c==='arranca'){if(this.t>=G.MR.arranca.solta&&!this.solto){this.solto=1;this.gB.n=NS;this.naco.visible=true;this.grampo.visible=false;this.som('metal',{v:1,rate:.55,ref:12,prio:3});this.som('queda',{v:.8,rate:1.2,ref:10});spawnBurst(GR.x,GR.y,GR.z,0x8a847a,18);camShake=Math.max(camShake,.2);flashPrompt('O grampo sai da coluna com um pedaço dela.');}if(this.acabou()){this.muda('espera',.35);this.cd=.5;}return;}
      if(c==='toma'){if(this.t<.62)this.gira(this.yaw+a,170,dt);if(this.acabou()){this.rumo=this.yaw;this.muda('corre',.12);this.cT=0;}return;}
      if(c==='corre'){this.cT+=dt;const v=5.6*RG,ok=this.passo(Math.sin(this.rumo)*v*dt,Math.cos(this.rumo)*v*dt);
        const lx=(p.x-this.x),lz=(p.z-this.z),fr=lx*Math.sin(this.rumo)+lz*Math.cos(this.rumo),la=Math.abs(lx*Math.cos(this.rumo)-lz*Math.sin(this.rumo));
        if(aqui&&!this.feito.h&&fr>0&&fr<1.25*RG&&la<.78*RG&&livre(Z)){this.feito.h=1;const r=fere(L,this,26,{tira:.6,forca:6},Math.sin(this.rumo),Math.cos(this.rumo));this.muda(r==='aparou'?'dano':'espera',.15);this.cd=1.3;return;}
        if(!ok){/* o fim da corrente */L.trancos++;this.muda('tranco',.08);this.som('metal',{v:1,rate:.7,ref:14,prio:3,legenda:'a corrente estica'});this.som('queda',{v:.8,rate:.7,ref:10});camShake=Math.max(camShake,.18);if(!this.disse){this.disse=1;flashPrompt('A corrente acaba antes dele. As costas ficam abertas.');}V8.saber(T.ficha,3);return;}
        if(this.cT>1.7){this.muda('espera',.35);this.cd=.9;}return;}
      if(this.est==='calmo'){if(aqui&&d<16)V8.saber(T.ficha,1);if(aqui&&(d<8.6||d<12&&V8.ritmo()>4.6)){this.est='luta';this.cd=.9;this.som('presoGuincha',{v:.8,rate:.5,ref:12,prio:2,dur:1.3,legenda:'a grade range'});V8.ameacaDe(this.x,this.z);return;}
        if(this.raioDe(this.x,this.z)>1.2)this.anda_(A0.X,A0.Z,.6,dt,50);else{this.muda('espera',.6);this.gira(A0.yaw,30,dt);}return;}
      if(!aqui||d>13.5||(p.z<-256.4||p.z>-241.4)&&d>7){this.est='calmo';return;}
      if(this.cd<=0&&!this.solto&&(this.hp<T.hp*.55||L.trancos>=3)){this.muda('arranca',.2);this.som('esfola',{v:.8,rate:.5,ref:10});return;}
      if(Math.abs(a)>.5&&da<2.4){this.gira(this.yaw+a,95,dt);this.muda('espera',.3);return;}
      if(this.cd<=0&&Math.abs(a)<.5){const s=Math.random();if(da<1.75){this.muda(s<.5?'prensa':'braco',.14);this.aviso();return;}if(da<1.85){this.muda('braco',.14);this.aviso();return;}if(this.solto&&da<3.7&&s<.6){this.muda('chicote',.14);this.aviso();return;}}
      /* longe: precisa de chão para correr. Sem ele, recua de frente para quem o provoca */
      const dx=(p.x-this.x)/d,dz=(p.z-this.z)/d;if(da>1.85){const rx=this.x-A0.X,rz=this.z-A0.Z,b=rx*dx+rz*dz,chaoLivre=-b+Math.sqrt(Math.max(0,b*b-rx*rx-rz*rz+LE*LE));
        if(this.cd<=0&&Math.abs(a)<.35&&(chaoLivre>2.4||d<chaoLivre)){this.muda('toma',.18);this.aviso();return;}
        if(d<chaoLivre+1.0&&this.cd>.2)this.anda_(p.x,p.z,.95,dt);else if(chaoLivre<=3.2)this.anda_(A0.X-dx*1.6,A0.Z-dz*1.6,.85,dt,100,this.yaw+a);else{this.gira(this.yaw+a,110,dt);this.muda('espera',.35);}}
      else{this.gira(this.yaw+a,110,dt);if(da>1.45)this.anda_(p.x,p.z,.8,dt);else this.muda('espera',.35);}}
    aviso(){this.som('esfola',{v:.7,rate:.55,ref:8,prio:2});V8.ameacaDe(this.x,this.z);}
    golpe(dt){const c=this.clip,t=this.t,[i,f]=this.MV[c].fases,p=player.pos;if(t<i-.18)this.gira(this.yaw+this.ang(),c==='prensa'?70:100,dt);if(c==='prensa'&&t>=i&&!this.feito.b){this.feito.b=1;this.som('metal',{v:.9,rate:.5,ref:12,prio:2});this.som('queda',{v:.9,rate:.6,ref:10});camShake=Math.max(camShake,.14);spawnBurst(this.x+Math.sin(this.yaw)*1.1,chao(this.x,this.z)+.1,this.z+Math.cos(this.yaw)*1.1,0x6a655c,14);}
      if(t<i||t>f+dt||this.feito.h||!livre(Z))return;if(!this.feito.s){this.feito.s=1;this.som('espadaAr',{v:.7,rate:.5,ref:8});}const y=chao(p.x,p.z),lx=p.x-this.x,lz=p.z-this.z,fr=(lx*Math.sin(this.yaw)+lz*Math.cos(this.yaw))/RG,la=Math.abs(lx*Math.cos(this.yaw)-lz*Math.sin(this.yaw))/RG;let r=null;const bate=(pct,tira,forca,x,z)=>{this.feito.h=1;r=fere(L,this,pct,{tira,forca},x,z);};
      if(c==='prensa'){if(fr>.1&&fr<2.05&&la<.80)bate(31,.65,3.5,lx,lz);}
      else if(c==='braco'){const q=[this.ponto('anteD'),this.ponto('maoD'),this.ponto('pontaD')];for(let s=0;s<2&&!r;s++)for(let k=0;k<=4;k++){const w=q[s].clone().lerp(q[s+1],k/4);if(H(w.x-p.x,w.z-p.z)<.58&&w.y>y&&w.y<y+2.1){bate(20,.32,3,Math.cos(this.yaw)+Math.sin(this.yaw),Math.cos(this.yaw)-Math.sin(this.yaw));break;}}}
      else{/* a corrente varre o mesmo arco que extra() desenha; colado nele, ela passa por fora */const g=mix(-2.0,1.25,clamp((t-i+.12)/(f-i+.12),0,1)),d=H(lx,lz);if(Math.abs(g-this.ang())<.32&&d>1.5&&d<4.1)bate(22,.38,3.6,lx,lz);}
      if(r==='aparou')this.muda('dano',.08,.05);}
    leva_(dano){const c=this.clip,caido=c==='tranco'||c==='prensa'&&this.t>1.25,frente=Math.abs(this.ang())<1.0;let f=1.25;if(caido)f=c==='tranco'?1.6:1.3;else if(frente){f=player.atkHeavy?.45:.28;this.som('metal',{v:.8,rate:1.1,ref:7,prio:2});const g=this.yaw;spawnBurst(this.x+Math.sin(g)*.7,chao(this.x,this.z)+1.4,this.z+Math.cos(g)*.7,0xe8dcc0,9);if(!this.viu){this.viu=1;flashPrompt('O ferro da porta segura o golpe.');}V8.saber(T.ficha,2);}
      if(this.sangra(dano,f))return;if(this.est==='calmo'){this.est='luta';this.cd=.4;}if(!frente&&/espera|anda|toma/.test(c))this.muda('dano',.08);}
    nasce(){super.nasce();this.e.chZ=CH;}
    morreu(){this.som('metal',{v:.9,rate:.4,ref:14,prio:3,legenda:'a porta bate no chão, e ninguém a abre'});}
  }
  const a=L.a=new Preso(L,T,G.MR);a.F=A0;L.L=[a];
  {const _d=damageEnemy;L._de=_d;damageEnemy=function(e,dano,k){if(!e.par||e.par!==a)return _d(e,dano,k);if(!e.dead&&a.est!=='morto')a.leva_(dano);};}
  /* o antigo sai da lista; se ele estava lá, o novo está vivo hoje. O carcereiro que dividia o chão com ele fica na porta de entrada */
  const troca=()=>{vivo=false;for(let i=enemies.length-1;i>=0;i--){const e=enemies[i];if(e.zone!==Z||e.par)continue;if(e.chZ===CH||/de Fora, preso/.test(e.baseName||e.name||'')){scene.remove(e.k.g);enemies.splice(i,1);vivo=true;}
      else if(H(e.home.x-476,e.home.z+252)<.6){e.pos.x=e.home.x=476.5;e.pos.z=e.home.z=-239.6;}}if(L.ok)volta_();};
  const volta_=()=>{a.tira();L.fim=0;if(!vivo){a.est='longe';a.C.g.visible=a.fios.m.visible=a.elos.visible=a.naco.visible=false;return;}a.C.g.visible=a.elos.visible=true;a.casa();a.limpa();a.novo=1;a.perto=1;a.disse=a.viu=0;a.est='calmo';if(player.zone===Z){a.poe(0);a.nasce();}else a.posto=1;};
  {const _s=spawnZoneEnemies;spawnZoneEnemies=function(){_s();troca();};}troca();
  /* fogo na parede da cela dele: sem ele não se lê a luta */
  torchAt(Z,472.4,-250.5);
  /* a cela dele: a grade que falta */
  {const cx=473.6,cz=-254;for(const o of scene.children)if(o.isMesh&&Math.abs(o.position.z-cz)<.02&&Math.abs(o.position.x-cx)<1.9&&o.position.y>-15&&o.position.y<-12)o.visible=false;const W=wallsByZone[Z],i=W.findIndex(w=>Math.abs((w.minX+w.maxX)/2-cx)<.05&&Math.abs((w.minZ+w.maxZ)/2-cz)<.05);if(i>=0)W.splice(i,1);}
  const monta=()=>{if(fase)return L.pronta;fase=1;const t0=performance.now();return L.pronta=(async()=>{const[TX,P]=await Promise.all([texturas(),__pacote('par')]),pc=await V8.gundar.desempacota(bytes(P.preso));await folga();await a.monta(G.materias(TX),pc);a.C.g.scale.setScalar(RG);raiz.traverse(o=>{o.userData.keep=true;});a.casa();a.limpa();a.novo=a.perto=1;a.poe(0);raiz.visible=true;try{await renderer.compileAsync(raiz,camera,scene);}catch(x){}L.ms=performance.now()-t0|0;L.ok=1;volta_();})().catch(x=>{console.error('preso',x);L.erro=String(x&&x.stack||x);});};
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const em=player.zone===Z;if(em&&!fase)monta();raiz.visible=em&&!!L.ok;if(!L.ok)return;if(!em){if(a.e){a.tira();a.posto=1;}return;}if(!vivo)return;
    if(a.posto){a.posto=0;if(!L.fim){a.casa();a.limpa();a.novo=1;a.nasce();}}a.quadro(Math.min(dt,.05));const lu=a.est==='luta';if(lu)V8.perigo=.4;else if(L.perigo)V8.perigo=0;L.perigo=lu;};
  /* console de testes: ele não tem chave própria no save, a morte fica com a ecologia */
  L.revive=()=>{delete V8.eco.mortos[CH];vivo=true;if(L.ok)volta_();};
  Object.assign(L,{avisos:{prensa:[[...G.MR.prensa.fases,31]],braco:[[...G.MR.braco.fases,20]],chicote:[[...G.MR.chicote.fases,22]]},vivos:()=>a?[a]:[],monta,raiz,bate:(d,p)=>{player.atkHeavy=!!p;a.e&&damageEnemy(a.e,d,0);player.atkHeavy=false;}});
}
