(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));player.zone='vila';player.pos.set(0,0,10);await w(1500);
const labs=['flechas','pão','água','curativo','erva','moedas de cobre','carne','tocha','chave','sino','Adaga','Machado'];const P=[[2,12],[-6,20],[18,24],[30,36],[-30,-6],[-40,30],[10,-15],[22,-10],[-20,40],[40,10],[-8,-14],[6,2]];
labs.forEach((l,i)=>{try{dropLoot('vila',P[i][0],P[i][1],l,()=>{},0xffc37a,900);}catch(e){}});
await w(4500);const out=[];const v=new T3.Vector3();
for(const it of lootDrops){const g=it.mesh;if(!g)continue;g.updateMatrixWorld(true);const b=new T3.Box3();g.traverse(m=>{if(m.isMesh&&m.visible!==false){if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();b.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));}});if(b.isEmpty())continue;
 const cx=(b.min.x+b.max.x)/2,cz=(b.min.z+b.max.z)/2;let gmx=-1e9,gmn=1e9;for(const[fx,fz]of[[0,0],[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]]){const x=cx+fx*(b.max.x-b.min.x)/2,z=cz+fz*(b.max.z-b.min.z)/2;const r=__F.rG(x,z)??pisoH(x,z);gmx=Math.max(gmx,r);gmn=Math.min(gmn,r);}
 out.push({l:String(it.label).slice(0,28),x:+cx.toFixed(1),z:+cz.toFixed(1),vao:+(b.min.y-gmx).toFixed(3),vaoMin:+(b.min.y-gmn).toFixed(3),alto:+(b.max.y-b.min.y).toFixed(2),fica:!!it.fica,ok:!!(g.userData.q&&g.userData.q.ok)});}
return out.sort((a,b)=>b.vao-a.vao);})()
