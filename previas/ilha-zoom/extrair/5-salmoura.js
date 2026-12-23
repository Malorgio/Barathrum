for(let i=0;i<900&&!(window.__v8&&__v8.ready);i++)await new Promise(r=>setTimeout(r,100));
const V=__v8,o={},inf={};
for(const n of['solidosNO','solidosNE','solidosW','solidosU','solidosOrla','salmoura.circ','salmoura.barra']){const v=n.split('.').reduce((a,k)=>a&&a[k],V);inf[n]=typeof v+(v&&v.length!==undefined?v.length:'')+(typeof v==='function'?String(v).slice(0,300):'');if(v&&v.length||v instanceof Map){const l=v instanceof Map?[...v.values()].flatMap(q=>q.l||q):[...v];inf[n]+=' '+(l[0]?Object.keys(l[0]).join():'');o[n]=l.filter(q=>q&&isFinite(q.x)).map(q=>[+q.x.toFixed(1),+q.z.toFixed(1),+(q.r||0).toFixed(1)]);}}
inf.colide=String(V.colide).slice(0,900);
o.salmoura=V.salmoura.casas.map(c=>[c.x,c.z,c.ry,c.w,c.d].map(q=>+q.toFixed(2)));
const D=V.derradeira;o.derradeira=[...D.CASAS.map(c=>[c.u,c.v,c.du,c.dv,c.w,c.d]),['IG',D.IG.u,D.IG.v,D.IG.hu,D.IG.hv]];
return{arquivos:[{n:'sol2.json',t:JSON.stringify(o)}],inf,n:Object.keys(o).map(k=>k+':'+o[k].length)};
