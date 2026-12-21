(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));const a=window.__A;const Ab=V8.abertura;if(Ab){Ab.f='';Ab.on=false;}
setDayHour(a.h||12);player.zone=a.zone||'vila';player.pos.set(a.x,0,a.z);await w(a.wait||3000);
const L=[];const put=(g,nome,tipo,ref)=>{if(g&&g.parent)L.push({g,nome,tipo,ref});};
for(const v of villagers)put(v.g,v.name||v.id||'aldeão','aldeao',v);if(typeof residents!=='undefined')for(const v of residents)put(v.g,v.name||v.id||'morador','morador',v);
for(const e of enemies)put(e.k&&e.k.g,e.type||e.kind||e.name||'inimigo','inimigo',e);const B=V8.beasts;if(B)for(const b of (Array.isArray(B)?B:Object.values(B)))put(b&&(b.g||b.k&&b.k.g),b.sp||b.tipo||b.kind||b.especie||'bicho','bicho',b);
{const ja=new Set(L.map(q=>q.g));for(const b of V8.bodies)if(b.g&&!ja.has(b.g))put(b.g,(b.owner&&(b.owner.name||b.owner.id))||'corpo','corpo',b.owner||b);}
const near=L.filter(q=>{const p=q.g.getWorldPosition(new T3.Vector3());q.p=p;let vis=true;for(let o=q.g;o;o=o.parent)if(o.visible===false)vis=false;return vis&&Math.hypot(p.x-a.x,p.z-a.z)<(a.R||40);});
const S=near.map(()=>[]);for(let k=0;k<(a.n||12);k++){await w(220);near.forEach((q,i)=>{const p=__F.pePonto(q.g);if(!p)return;const r=__F.rG(p.x,p.z),l=__F.lG(p.x,p.z,player.zone);S[i].push([p.y-(r??l),p.y-l,p.x,p.z]);});}
const out=near.map((q,i)=>{const s=S[i].map(v=>v[0]).sort((a,b)=>a-b),sl=S[i].map(v=>v[1]).sort((a,b)=>a-b);if(!s.length)return null;const md=s[s.length>>1],last=S[i][S[i].length-1];
  return{nome:String(q.nome).slice(0,18),tipo:q.tipo,x:+last[2].toFixed(1),z:+last[3].toFixed(1),med:+md.toFixed(3),min:+s[0].toFixed(3),max:+s[s.length-1].toFixed(3),medL:+sl[sl.length>>1].toFixed(3),dentro:!!(q.ref&&q.ref.dentro),est:q.ref&&(q.ref.state||q.ref.st||q.ref.m||'')}}).filter(Boolean);
out.sort((a,b)=>Math.abs(b.med)-Math.abs(a.med));return{a,n:out.length,out};})()
