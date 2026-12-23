for(let i=0;i<900&&!(window.__v8&&__v8.ready);i++)await new Promise(r=>setTimeout(r,100));
const V=__v8,arq=[],inf={},b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s);};
for(const[n,cx,cz,R,s]of[['aldermere',0,0,210,1.5],['ferrugal',-4250,-2700,180,1.5],['aurelia',4500,-2700,220,1.5],['derradeira',-6950,420,240,1.5],['ukhumar',4600,2650,150,1.5],['salmoura',-300,2280,210,1.5]]){
 const N=Math.round(2*R/s)+1,M=new Uint8Array(N*N),t=performance.now();let c=0,er=null;
 for(let j=0;j<N&&performance.now()-t<9000;j++)for(let i=0;i<N;i++){const x=cx-R+i*s,z=cz-R+j*s;try{const p={x,z,y:groundH(x,z)};const r=collide(p,.15);const q=r&&isFinite(r.x)?r:p;if(Math.hypot(q.x-x,q.z-z)>.02){M[j*N+i]=1;c++;}}catch(e){er=e.message;}}
 inf[n]=[N,c,er,Math.round(performance.now()-t)];arq.push({n:'pl-'+n+'.b',b64:b64(M)});}
return{arquivos:arq,inf};
