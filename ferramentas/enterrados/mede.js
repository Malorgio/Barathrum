/* Medidor de enterrados (31/12). Roda dentro do jogo, no primeiro passo dos roteiros enterrados-*.json.
   Para cada inimigo, gente, item e achado por perto: caixa do corpo contra o chão lógico (floorYAt/groundH)
   e contra o chão desenhado (raio de cima para baixo nas malhas opacas que não são corpo).
   enterrado = topo abaixo do chão; coberto = malha desenhada por cima do topo; afundado = pé mais de 45 cm abaixo.
   Mede também a mira antiga: quantos inimigos a lista inteira deixava nomear sem corpo à vista, e por quê. */
window.__er=[];addEventListener('error',e=>__er.push(String(e.message).slice(0,140)));
V8.cena=null;try{endOnboarding()}catch(e){}
window.w2=ms=>new Promise(r=>setTimeout(r,ms));player.god=true;setDayHour(11);
window.vaiA=async(x,z,yaw=0)=>{teleport('vila',x,z,yaw,true);await w2(450);const p=document.getElementById('pas'),t=performance.now();while(p&&p.classList.contains('on')&&performance.now()-t<90000)await w2(150);await w2(900);return Math.round(performance.now()-t);};
window.__SUS=[];window.__MIRA={vistos:0,sem:0,por:{}};
(()=>{const H=Math.hypot,B=new T3.Box3(),RC=new T3.Raycaster(),DN=new T3.Vector3(0,-1,0),O=new T3.Vector3(),N=new T3.Vector3();
 const ve=o=>{for(let q=o;q;q=q.parent){if(q.visible===false)return false;if(q===scene)return true;}return false;};
 const nomeDe=o=>{const t=[];for(let q=o,k=0;q&&q!==scene&&k<4;q=q.parent,k++){const n=q.userData&&q.userData.tag||q.name;if(n)t.push(n);}return t.join('<')||(o.material&&(o.material.name||o.material.type))||o.type;};
 const corpos=()=>{const s=new Set();const add=g=>{if(g)s.add(g);};if(typeof P!=='undefined')add(P.g);for(const v of villagers)add(v.g);if(typeof residents!=='undefined')for(const v of residents)add(v&&v.g);for(const e of enemies)add(e.k&&e.k.g);for(const b of V8.bodies||[])add(b&&b.g);return s;};
 const chao=(zn,x,z)=>{try{return floorYAt(zn,x,z);}catch(e){return groundH(x,z);}};
 /* malhas opacas por perto, com a caixa no mundo: o chão desenhado */
 let M=[];const junta=R=>{const px=player.pos.x,pz=player.pos.z,cv=corpos();M=[];scene.updateMatrixWorld(true);
   scene.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh)return;for(let q=o;q;q=q.parent){if(q.visible===false||cv.has(q))return;}const m=Array.isArray(o.material)?o.material[0]:o.material;if(!m||m.transparent&&m.opacity<.6||m.blending===T3.AdditiveBlending||m.depthWrite===false||m.colorWrite===false)return;
     if(/agua|rio|mar\b|nevoa|nuvem|ceu|chuva|neblina/i.test(nomeDe(o)))return;const g=o.geometry;if(!g||!g.attributes||!g.attributes.position)return;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox.clone().applyMatrix4(o.matrixWorld);
     if(b.max.x<px-R-20||b.min.x>px+R+20||b.max.z<pz-R-20||b.min.z>pz+R+20)return;if(b.max.x-b.min.x>3000)return;M.push({o,b});});return M.length;};
 const desenhado=(x,z,lo,hi)=>{let best=null;for(const{o,b}of M){if(PROPRIAS.has(o))continue;if(x<b.min.x||x>b.max.x||z<b.min.z||z>b.max.z||b.max.y<lo||b.min.y>hi)continue;O.set(x,hi+.5,z);RC.set(O,DN);RC.near=0;RC.far=hi-lo+1;let L;try{L=RC.intersectObject(o,false);}catch(e){continue;}
   for(const h of L){if(!h.face)continue;N.copy(h.face.normal).transformDirection(o.matrixWorld);if(N.y<.5)continue;if(h.point.y<lo||h.point.y>hi)continue;if(!best||h.point.y>best.y)best={y:h.point.y,n:nomeDe(o).slice(0,60)};break;}}return best;};
 const tapado=(x,y,z)=>{const c=camera.position;for(let k=1;k<12;k++){const u=k/12;if(groundH(c.x+(x-c.x)*u,c.z+(z-c.z)*u)>c.y+(y-c.y)*u+.3)return true;}return false;};
 /* caixa do corpo: só malhas à vista e perto da raiz (peça guardada a centenas de metros, como flecha ou brasa à espera, fica fora) */
 const R0=new T3.Vector3(),S0=new T3.Vector3(),C0=new T3.Vector3(),BB=new T3.Box3();let PROPRIAS=new Set();
 const caixa=g=>{g.updateMatrixWorld(true);g.getWorldPosition(R0);g.getWorldScale(S0);const s=Math.max(1,Math.abs(S0.y)),lim=9*s;B.makeEmpty();let fora=0;PROPRIAS=new Set();
   g.traverse(o=>{if(o.isMesh)PROPRIAS.add(o);if(!(o.isMesh||o.isSkinnedMesh)||o.isInstancedMesh)return;for(let q=o;q&&q!==g.parent;q=q.parent)if(q.visible===false)return;const m=Array.isArray(o.material)?o.material[0]:o.material;if(m&&m.visible===false)return;
     try{if(o.isSkinnedMesh){o.computeBoundingBox();BB.copy(o.boundingBox).applyMatrix4(o.matrixWorld);}else{const gg=o.geometry;if(!gg||!gg.attributes||!gg.attributes.position)return;if(!gg.boundingBox)gg.computeBoundingBox();BB.copy(gg.boundingBox).applyMatrix4(o.matrixWorld);}}catch(e){return;}
     BB.getCenter(C0);if(Math.abs(C0.x-R0.x)>lim||Math.abs(C0.z-R0.z)>lim||Math.abs(C0.y-R0.y)>lim){fora++;return;}B.union(BB);});return fora;};
 const malha=g=>{let n=0;g.traverse(o=>{if(n||!(o.isMesh||o.isSkinnedMesh||o.isPoints||o.isSprite)||!o.visible)return;for(let q=o.parent;q&&q!==g;q=q.parent)if(q.visible===false)return;n=1;});return n;};
 /* um corpo: devolve o achado ou null */
 const olha=(tipo,nome,g,x,z,onde,extra)=>{if(!g)return null;const vis=ve(g)&&malha(g);const fora=caixa(g);if(B.isEmpty())return vis?{tipo,nome,x:+x.toFixed(1),z:+z.toFixed(1),onde,f:'sem caixa'}:null;
   const zn=player.zone,c=chao(zn,x,z),top=B.max.y,pe=B.min.y,d=desenhado(x,z,pe-3,top+1.6),f=[];
   if(top<c+.15)f.push('enterrado '+(c-top).toFixed(2));else if(pe<c-.45)f.push('afundado '+(c-pe).toFixed(2));
   if(d&&d.y>top-.05)f.push('coberto '+(d.y-top).toFixed(2)+' por '+d.n);else if(d&&d.y>pe+.45)f.push('afundado no desenho '+(d.y-pe).toFixed(2)+' em '+d.n);
   if(!f.length)return null;return{tipo,nome:String(nome||'').slice(0,40),x:+x.toFixed(1),z:+z.toFixed(1),onde,vis:vis?1:0,pe:+(pe-c).toFixed(2),topo:+(top-c).toFixed(2),fora,f:f.join('; '),terr:window.__TERR?1:0,...extra};};
 window.mede=(onde,R=140,so)=>{const px=player.pos.x,pz=player.pos.z,zn=player.zone;junta(R);const S=[],ja=new Set();let n=0;
   const vai=(tipo,nome,g,x,z,ex)=>{if(!g||ja.has(g)||H(x-px,z-pz)>R)return;ja.add(g);n++;const r=olha(tipo,nome,g,x,z,onde,ex);if(r)S.push(r);};
   const L=so||enemies;for(const e of L)if(e&&!e.dead&&e.zone===zn&&e.k)vai('inimigo',e.name,e.k.g,e.pos.x,e.pos.z,{est:String(e.state||'')+'/'+String(e.mt&&e.mt.est||e.st&&e.st.m||e.m||'')});
   if(!so){for(const v of villagers)if(!v.dead&&v.zone===zn)vai('aldeao',v.name,v.g,v.pos.x,v.pos.z);
     if(typeof residents!=='undefined')for(const v of residents)if(v&&v.g&&v.pos&&!v.dead)vai('morador',v.name,v.g,v.pos.x,v.pos.z);
     for(const b of V8.bodies||[])if(b&&b.g&&ve(b.g)){b.g.getWorldPosition(O);vai('corpo',b.owner&&(b.owner.name||b.owner.id)||'corpo',b.g,O.x,O.z);}
     for(const it of interactables)if(it.zone===zn&&it.mesh&&!it.used){let l=it.label;try{if(typeof l==='function')l=l();}catch(e){l='';}vai('item',l,it.mesh,it.x,it.z);}
     scene.traverse(o=>{if(o.isMesh&&o.userData&&o.userData.tag==='achados'&&o.parent&&o.parent.parent===scene&&ve(o)){const g=o.parent;g.getWorldPosition(O);vai('achado','achado',g,O.x,O.z);}});}
   /* a mira antiga: o que a lista inteira deixava nomear */
   const mira={};for(const e of enemies){if(e.dead||e.zone!==zn||!e.k)continue;const D=H(e.pos.x-px,e.pos.z-pz);if(D>260)continue;const g=e.k.g;let r='';if(!ve(g)||!malha(g))r='sem corpo';else if(D>40)r='longe';else{caixa(g);if(B.isEmpty()||B.max.y<chao(zn,e.pos.x,e.pos.z)+.15)r='enterrado';else if(tapado(e.pos.x,B.min.y+1.2,e.pos.z))r='morro';}
     mira[r||'a vista']=(mira[r||'a vista']||0)+1;__MIRA.por[r||'a vista']=(__MIRA.por[r||'a vista']||0)+1;if(r)__MIRA.sem++;else __MIRA.vistos++;}
   const nova=V8.aVista?enemies.filter(e=>!e.dead&&e.zone===zn&&H(e.pos.x-px,e.pos.z-pz)<260).map(e=>V8.porQueNaoVe(e)||'a vista').reduce((a,k)=>(a[k]=(a[k]||0)+1,a),{}):null;
   __SUS.push(...S);return{onde,x:Math.round(px),z:Math.round(pz),malhas:M.length,n,sus:S.slice(0,14),mais:Math.max(0,S.length-14),mira,nova,er:__er.splice(0,3)};};
 /* foto do k-ésimo suspeito parado (não do território, que some ao sair) */
 window.fotoSus=async k=>{const L=__SUS.filter(s=>!s.terr);const s=L[k];if(!s)return'sem';await vaiA(s.x+4.5,s.z+4.5);const a=Math.atan2(s.x-player.pos.x,s.z-player.pos.z);camYaw=player.yaw=a;camPitch=.35;setDayHour(11);await w2(1800);return s.tipo+' '+s.nome+' '+s.f;};
})();
