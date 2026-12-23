for(let i=0;i<900&&!(window.__v8&&__v8.ready);i++)await new Promise(r=>setTimeout(r,100));
const V=__v8,I=V.ilha,st=15,x0=-8400,z0=-6000,nx=1121,nz=761,t0=performance.now();
const F=new Uint8Array(nx*nz);let e=null;try{for(let j=0,k=0;j<nz;j++)for(let i=0;i<nx;i++,k++)F[k]=Math.max(0,Math.min(255,Math.round((+I.bosque(x0+i*st,z0+j*st)||0)*255)));}catch(x){e=x.message;}
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s);};
const S=[...V.solidosLonge].map(([k,v])=>[k,[v.x0,v.x1,v.z0,v.z1].map(Math.round),(v.l||[]).length,JSON.stringify((v.l||[])[0]||0).slice(0,160)]);
const pega=(n,o)=>{const r=[];if(!o)return n+' nada';for(const k of Object.keys(o)){const v=o[k];if(Array.isArray(v)&&v.length)r.push(k+'['+v.length+'] '+JSON.stringify(v[0],(a,b)=>b&&b.isObject3D?'3D':b).slice(0,130));}return[n,r];};
const seg=(f)=>{try{return f();}catch(x){return x.message;}};
const tudo=[];for(const[k,v]of V.solidosLonge)tudo.push([k,(v.l||[]).filter(o=>o&&isFinite(o.x)).map(o=>[Math.round(o.x*10)/10,Math.round(o.z*10)/10,Math.round((o.r||0)*10)/10,+(o.w||0),+(o.d||0),+(o.ry||0)])]);
return{arquivos:[{n:'F.b',b64:b64(F)},{n:'solidos.json',t:JSON.stringify(tudo)}],e,ms:Math.round(performance.now()-t0),S,ob:seg(()=>obstacles.length+' '+JSON.stringify(obstacles[0])),ci:['aurelia','ferrugal','ukhumar','derradeira','salmoura','circulo','vila'].map(n=>seg(()=>pega(n,V[n])))};
