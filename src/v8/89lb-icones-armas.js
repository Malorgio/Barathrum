/* 89lb-icones-armas.js
   O retrato da mochila é o próprio modelo que vai na mão: mesma lâmina, mesmo escudo.
   Só fica com o desenho anterior o que ainda não tem modelo novo. */
{
const F=V8.estudio.FAB,copia=m=>{m.geometry=m.geometry.clone();m.castShadow=false;return m;};/* o estúdio descarta a geometria depois da foto */
for(const id in WEAPONS){let ok=0;try{ok=!!V8.armaGeo(id,.42);}catch(e){}if(!ok)continue;
 F['w:'+id]=g=>{const q=new THREE.Group();q.add(copia(V8.armaMalha(id)));V8.armaCorda(q,id);q.rotation.set(Math.PI,Math.PI/2,0);g.add(q);};}
for(const id of['broquel','pequeno','grande','torre','redondo','barril'])F['s:'+id]=g=>{const m=copia(V8.escudoMalha(id));m.position.set(0,0,0);m.rotation.y=Math.PI/2;g.add(m);};
}
