(async()=>{for(let i=0;i<200&&!(typeof V8!=='undefined'&&V8.ferrugal&&V8.ferrugal.CASAS[0].porta);i++)await new Promise(r=>setTimeout(r,250));
const C=V8.ferrugal,N=V8.noroeste,U0=-120,U1=300,V0=-160,V1=160,st=5,cru=[],fim=[];
for(let u=U0;u<=U1;u+=st){const a=[],b=[];for(let v=V0;v<=V1;v+=st){const[x,z]=C.mundo(u,v);a.push(+(N.altura(x,z,1)-C.H0).toFixed(2));b.push(+(groundH(x,z)-C.H0).toFixed(2));}cru.push(a);fim.push(b);}
const est=[];for(let i=Math.max(0,N.N-110);i<=N.N;i+=2){const[u,v]=C.local(N.PX[i],N.PZ[i]);est.push([+u.toFixed(1),+v.toFixed(1),+(N.PH[i]-C.H0).toFixed(2)]);}
const casas=C.CASAS.map(c=>({id:c.id,u:+c.u.toFixed(2),v:+c.v.toFixed(2),w:c.w,d:c.d,h:c.h,k:c.k,aberta:!!c.aberta,morada:!!c.morada}));
const inter=interactables.filter(i=>{const[u,v]=C.local(i.x,i.z);return i.zone==='vila'&&u>-60&&u<200&&Math.abs(v)<70}).map(i=>{const[u,v]=C.local(i.x,i.z);return[i.label,+u.toFixed(1),+v.toFixed(1)]});
const gente=C.gente.map(v=>[v.p,v.g.scale.x,v.g.scale.y]);
const anoes=['borin','dwalin','thrain'].map(id=>{const v=V8.corpoDe[id];const b=new T3.Box3().setFromObject(v.g);return[id,v.g.scale.x,v.g.scale.y,+(b.max.y-b.min.y).toFixed(2)]});
const o={H0:+C.H0.toFixed(2),F:C.F,UX:C.UX,UZ:C.UZ,T:C.T,LAJE:C.LAJE,GAL:C.GAL,ESC:C.ESC,TRV:C.TRV,TR:{u0:C.TR.u0,u1:C.TR.u1,y0:C.TR.y0,y1:C.TR.y1},SEG:C.SEG.length,obs:V8.ferrugalObs.length,grade:{U0,U1,V0,V1,st},cru,fim,estrada:est,casas,inter,gente,anoes};
await fetch('/atual.json',{method:'POST',body:JSON.stringify(o)});
return JSON.stringify({H0:o.H0,obs:o.obs,SEG:o.SEG,est:est.slice(-12),inter,gente,anoes,casas:casas.length})})()
