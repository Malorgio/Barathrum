(async()=>{const R=await import('/previas/ferrugal/relevo.js?'+Date.now());const j=async n=>(await fetch('/previas/ferrugal/'+n)).json();R.carrega(await j('atual.json'),await j('longe.json'));
const s=R.SUBIDAS.map(s=>`${s.nome}: ${s.y0}→${s.y1} len ${s.len.toFixed(1)} n ${s.n} esp ${s.e.toFixed(3)} pis ${s.pis.toFixed(3)} incl ${(s.incl*100).toFixed(0)}%`);
const A=R.alcance();const P={patio:[-20,0],fund:[2.5,-30],prat:[25,-55],minaBoca:[45,-55.5],padA:null,merc:[44,-10],mercA:[55,-30],mercDir:[42,28],alem:[52,16],guilda:[66,0],adro:[69.5,20],portal:[95,-4],salao:[110,-4],moinho:[7,18.5],cais:[-15,40]};
const o={};for(const k in P)if(P[k])o[k]=[A.ve(...P[k]),+R.piso(...P[k]).toFixed(2)];
let cor=0,at=0,cH=0,aH=0;for(let u=-40;u<140;u++)for(let v=-90;v<90;v++){const n=R.natural(u,v),h=R.piso(u,v);if(n>h)cor+=n-h;else at+=h-n;const g=R.hoje(u,v);if(g<n)cH+=n-g;else aH+=g-n;}
return s.join('\n')+'\n'+JSON.stringify(o)+'\n'+JSON.stringify({celulas:A.n,area:A.n*.16,cor,at,cH,aH})+'\n'+R.RODAS.map(r=>r.nome+' '+r.queda.toFixed(2)+' m '+r.kW.toFixed(1)+' kW').join('; ')})()
