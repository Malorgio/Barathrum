/* ---------- OS RAROS NO CHÃO E NO RETRATO ----------
   A arma deitada usa a mesma malha da mão, com pano e corrente na posição de repouso.
   A armadura largada passa a aparecer: antes só o globo marcava o lugar. */
{
const F=V8.estudio&&V8.estudio.FAB,MOD=V8.raros.MOD;
if(F){
 for(const id in MOD)F['w:'+id]=g=>{const q=new THREE.Group(),m=V8.armaMalha(id);m.geometry=m.geometry.clone();m.geometry.deleteAttribute('pd');m.castShadow=false;q.add(m);V8.armaCorda(q,id);q.rotation.set(Math.PI,Math.PI/2,0);g.add(q);};
 /* a chapa sai do corpo de quem joga, já na medida; é feita uma vez e guardada */
 const memo={},chapa=(id,elmo)=>{const ch=id+(elmo||'');if(!memo[ch]){const sp={...V8.playerSpec(),armor:id,chao:1,pecas:null,helm:elmo||null,player:0,wide:1};sp.hum=V8.H.pessoa(sp);const b=V8.buildBody(sp.hum.m,sp),c=b.userData.chapa;b.dispose();if(!c)return null;c.deleteAttribute('skinIndex');c.deleteAttribute('skinWeight');c.computeBoundingBox();memo[ch]=c;}return memo[ch];};
 for(const id in V8.ARMADURAS)if(!F['a:'+id]&&ARMORS[id]&&/raro|epico|lendario|unico/.test(ARMORS[id].rarity||''))F['a:'+id]=g=>{const c=chapa(id);if(!c)throw Error('sem chapa '+id);const m=new THREE.Mesh(c.clone(),V8.armaria.comum);g.add(m);};
 V8.raros.chapa=chapa;
}
/* o que pende da arma de quem joga atrasa no golpe: a corrente e o pano ficam para trás da mão */
const B=V8.armaria.dele.userData.u.uB.value,p0=new THREE.Vector3(),p1=new THREE.Vector3(),v=new THREE.Vector3(),al=new THREE.Vector3();let tem=0;
const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const s=P.sword;if(!s||!(dt>0))return;s.getWorldPosition(p1);p1.y+=0;const e=s.matrixWorld.elements;/* a cabeça da arma fica 60 cm adiante da mão */p1.x-=e[4]*.6;p1.y-=e[5]*.6;p1.z-=e[6]*.6;v.copy(p1).sub(p0).divideScalar(dt);p0.copy(p1);if(!tem||v.lengthSq()>900){tem=1;v.set(0,0,0);}al.set(0,-1,0).addScaledVector(v,-.11);al.normalize();B.lerp(al,Math.min(1,dt*11)).normalize();};
}
