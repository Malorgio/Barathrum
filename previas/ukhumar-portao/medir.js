/* Medida repetível: anda pelo caminho livre da cena, um quadro por vez, esperando a GPU terminar (readPixels).
   Uso no console, com a página em ?foto: (await import('./medir.js')).medir(45) */
export const memoria=P=>{const tex=new Map(),vg=new Set();let geo=0;
  const soma=t=>{if(!t||!t.isTexture||tex.has(t.source.uuid)||!t.image)return;const w=t.image.width||0,h=t.image.height||0;tex.set(t.source.uuid,w*h*4*(t.generateMipmaps?4/3:1));};
  P.cena.traverse(o=>{const g=o.geometry;if(g&&!vg.has(g.uuid)){vg.add(g.uuid);for(const k in g.attributes){const a=g.attributes[k];geo+=(a.array||a.data.array).byteLength;}if(g.index)geo+=g.index.array.byteLength;}for(const m of[].concat(o.material||[]))for(const k in m)soma(m[k]);});
  let t=0;for(const b of tex.values())t+=b;return{texturas:tex.size,texMB:Math.round(t/1e6),geoMB:Math.round(geo/1e6)};};
const caminho=P=>{const st=.2,key=(i,j)=>i+','+j,ini=[130,21],Q=[ini],prev=new Map([[key(...ini),null]]);
  for(let q=0;q<Q.length;q++){const[i,j]=Q[q],h=P.chao(i*st,j*st);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=key(i+a,j+b);if(prev.has(k))continue;const g=P.chao((i+a)*st,(j+b)*st);if(g===null||Math.abs(g-h)>=.5)continue;prev.set(k,[i,j]);Q.push([i+a,j+b]);}}
  const ate=c=>{const L=[];while(c){L.push(c);c=prev.get(key(...c));}return L.reverse();};
  const L=[[10,21],[283,0],[60,-47]].flatMap(d=>{const c=ate(d);return[...c,...[...c].reverse()];}).map(([i,j])=>[i*st,j*st]);
  return L;};
export const medir=async(seg=45)=>{const P=window.P,gl=P.ren.getContext(),px=new Uint8Array(4),L=caminho(P);
  const mc=new MessageChannel(),vez=()=>new Promise(r=>{mc.port1.onmessage=r;mc.port2.postMessage(0);}),T=[];let tri=0,des=0,g=0,k=0;P.cam.fov=62;P.cam.updateProjectionMatrix();P.cam.rotation.order='YXZ';
  const t0=performance.now();while(performance.now()-t0<seg*1000&&!gl.isContextLost()){k++;const a=L[k%L.length],b=L[(k+14)%L.length];if(Math.hypot(b[0]-a[0],b[1]-a[1])>.5){const w=Math.atan2(-(b[0]-a[0]),-(b[1]-a[1])),d=Math.atan2(Math.sin(w-g),Math.cos(w-g));g+=d*.08;}
    P.cam.position.set(a[0],(P.chao(...a)??0)+1.72,a[1]);P.cam.rotation.set(.02,g,0);const t=performance.now(),r=P.quadro(t/1000);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);T.push(performance.now()-t);tri=Math.max(tri,r.tri);des=Math.max(des,r.des);await vez();}
  const S=[...T].sort((a,b)=>a-b),q=p=>+S[Math.min(S.length-1,Math.floor(S.length*p))].toFixed(1),m=T.length>>1,md=a=>+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1);
  return{perdido:gl.isContextLost(),segundos:Math.round((performance.now()-t0)/1000),voltas:+(k/L.length).toFixed(2),n:T.length,mediana:q(.5),p95:q(.95),p99:q(.99),max:q(1),acima33:T.filter(x=>x>33.3).length,metade1:md(T.slice(0,m)),metade2:md(T.slice(m)),tri,des,...memoria(P)};};

/* Passeio em tempo real, no ritmo da tela, a 2,6 m/s: intervalo entre quadros. Página SEM ?foto, janela à vista. */
export const passeio=async(seg=60)=>{const P=window.P,gl=P.ren.getContext(),L=caminho(P),q=window.__q;q.length=0;let g=0;const t0=performance.now();
  await new Promise(fim=>{const f=()=>{const t=performance.now()-t0;if(t>seg*1000||gl.isContextLost())return fim();const k=Math.floor(t/1000*2.6/.2)%L.length,a=L[k],b=L[(k+14)%L.length];if(Math.hypot(b[0]-a[0],b[1]-a[1])>.5){const w=Math.atan2(-(b[0]-a[0]),-(b[1]-a[1]));g+=Math.atan2(Math.sin(w-g),Math.cos(w-g))*.06;}window.anda.ir(a[0],a[1],g,.02);requestAnimationFrame(f);};f();});
  const S=[...q].sort((a,b)=>a-b),p=x=>+S[Math.min(S.length-1,Math.floor(S.length*x))].toFixed(1);return{perdido:gl.isContextLost(),segundos:Math.round((performance.now()-t0)/1000),fps:+(1000*q.length/q.reduce((a,b)=>a+b,0)).toFixed(1),mediana:p(.5),p95:p(.95),p99:p(.99),max:p(1),acima33:q.filter(x=>x>34).length,n:q.length,visivel:document.visibilityState};};
