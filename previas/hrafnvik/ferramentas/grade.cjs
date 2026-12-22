const fs=require('fs'),{V8,groundH}=require('@HV@/chao.cjs');const [x0,z0,x1,z1,p,out]=process.argv.slice(2);const X0=+x0,Z0=+z0,P=+p,w=Math.round((x1-x0)/P)+1,h=Math.round((z1-z0)/P)+1,A=new Float32Array(w*h);
for(let j=0;j<h;j++)for(let i=0;i<w;i++)A[j*w+i]=groundH(X0+i*P,Z0+j*P);fs.writeFileSync(out,Buffer.from(A.buffer));console.log(w,h);
