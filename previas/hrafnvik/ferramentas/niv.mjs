import fs from 'fs';import * as P from './planta.mjs';
const D=process.env.D;const f=n=>{const b=fs.readFileSync(D+n);return new Float32Array(b.buffer,b.byteOffset,b.length/4);};P.usa(f('perto.bin'),f('longe.bin'));
for(const X of[-150,-120,-96,-70,-40,0,40,80,108,127,150,175,200,220,250]){const b=P.beira(X);console.log(X,'beira',b.toFixed(1),[2,6,12,20,27,32,40,48,58,68,75,85,95,105,115,130,150,170,190].map(q=>q+':'+P.alt(X,b-q).toFixed(1)).join(' '));}
console.log('fossa',[-20,20,60].map(z=>P.alt(0,30+z).toFixed(1)));let s='';for(let z=-180;z<-100;z+=5)s+=z+':'+P.alt(127,z).toFixed(0)+' ';console.log('queda',s);
for(const[x,z]of[[-345,-110],[-300,-60],[-330,-10],[-135,-150],[-160,-90],[215,-60],[235,-55]])console.log(x,z,P.alt(x,z).toFixed(1));
