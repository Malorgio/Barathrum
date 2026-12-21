(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));const a=window.__A;player.zone='vila';player.pos.set(a.x,0,a.z);await w(2500);const res={};
for(const sg of[0,1,-1]){V8.rolS=sg;await w(1200);const per=new Map();for(let k=0;k<20;k++){await w(150);for(const B of V8.beasts){const g=B.host;if(!g.parent||!B.R.m.visible||B.R.D.bird)continue;const p=g.getWorldPosition(new T3.Vector3());if(Math.hypot(p.x-a.x,p.z-a.z)>a.R)continue;const f=__F.pePonto(B.R.g);if(!f)continue;const v=f.y-groundH(f.x,f.z);if(!per.has(B))per.set(B,[]);per.get(B).push(v);}}
 const md=[...per.values()].map(L=>L.sort((x,y)=>x-y)[L.length>>1]),mn=[...per.values()].map(L=>L[0]);md.sort((x,y)=>x-y);
 res['s'+sg]={n:md.length,mediana:+(md[md.length>>1]||0).toFixed(3),piorMed:+Math.min(...md).toFixed(3),piorMin:+Math.min(...mn).toFixed(3),maisAlto:+Math.max(...md).toFixed(3)};}
V8.rolS=1;return res;})()
