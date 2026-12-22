import fs from 'fs';import * as P from './planta.mjs';const D=process.env.D;const f=n=>{const b=fs.readFileSync(D+n);return new Float32Array(b.buffer,b.byteOffset,b.length/4);};P.usa(f('perto.bin'),f('longe.bin'));
for(const X of[112,116,120,124,127]){let s='';for(let z=4;z>-114;z-=5){s+=z+':'+P.alt(X+(X<=127?0:0),z).toFixed(1)+' ';}console.log(X,'b',P.beira(X).toFixed(1),s);}
// vista: a stave (base e topo) da chegada, e de outros pontos do fiorde
const v=(a,b)=>{for(let i=1;i<400;i++){const t=i/400,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,z=a[2]+(b[2]-a[2])*t;if(t<.985&&P.alt(x,z)>y)return'tapada em '+x.toFixed(0)+','+z.toFixed(0)+' chão '+P.alt(x,z).toFixed(0);}return'livre';};
for(const p of[[-365,-95],[-325,-45],[-300,-20],[-270,5],[-232,32],[-205,45],[-130,60],[0,72],[100,66],[180,48]])console.log('de',p,'topo',v([p[0],3,p[1]],[-96,66,-58]),'| porta',v([p[0],3,p[1]],[-86,37,-54]));
