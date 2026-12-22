(async()=>{for(let i=0;i<300&&!(typeof V8!=='undefined'&&V8.ferrugal&&V8.ferrugal.CASAS[0].porta);i++)await new Promise(r=>setTimeout(r,200));
const C=V8.ferrugal,N=V8.noroeste,st=25,U0=-900,U1=1100,V0=-1100,V1=1100,a=[];
for(let u=U0;u<=U1;u+=st){const l=[];for(let v=V0;v<=V1;v+=st){const[x,z]=C.mundo(u,v);l.push(Math.round((N.altura(x,z,1)-C.H0)*10)/10);}a.push(l);}
await fetch('/longe.json',{method:'POST',body:JSON.stringify({U0,U1,V0,V1,st,h:a})});
let tri=0,mesh=0,det=[];const c=new T3.Vector3();scene.traverse(o=>{if(!o.isMesh||!o.geometry)return;const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();c.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld);const d=Math.hypot(c.x-C.F.x-C.UX*60,c.z-C.F.z-C.UZ*60);if(d<130&&g.boundingSphere.radius<160){const t=(g.index?g.index.count:g.attributes.position.count)/3*(o.isInstancedMesh?o.count:1);tri+=t;mesh++;det.push([o.name||'',t|0]);}});
const alt=id=>{const v=V8.corpoDe[id];v.g.updateMatrixWorld(true);const m=v.head?new T3.Box3().setFromObject(v.head):0;return[id,v.g.scale.toArray(),JSON.stringify(v.look||{}).slice(0,160),m?+(m.max.y-v.g.getWorldPosition(new T3.Vector3()).y).toFixed(2):0]};
return JSON.stringify({tri,mesh,det:det.sort((a,b)=>b[1]-a[1]).slice(0,14),alt:['borin','dwalin','thrain','martim','agostinho'].map(alt)})})()
