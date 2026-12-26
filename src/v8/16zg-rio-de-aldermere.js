/* ---------- V8.16zg — O RIO DE ALDERMERE ATÉ O LAGO DE SALMOURA ----------
   Dentro dos muros o rio é da planta (16zf). Daqui em diante ele desce 2,3 km pelo vale do sul, a oeste da estrada e sempre
   a mais de 80 m dela, e entra no lago. Leito, margem e quem responde "isto é água"; a folha d'água é desenhada em 89zh3. */
if(V8.ALDRIO){
  const {mix,ss,clamp,noise}=V8,I=V8.ilha,hyp=Math.hypot,g0=groundH,PASSO=4;
  const C=new THREE.CatmullRomCurve3([[-312,205],[-290,262],[-264,345],[-300,470],[-388,610],[-300,815],[-110,955],[-62,1060],[-135,1165],[-335,1315],[-452,1490],[-402,1725],[-258,1880],[-240,1975],[-335,2070],[-455,2185],[-560,2310]].map(p=>new THREE.Vector3(p[0],0,p[1])),false,'centripetal');
  C.arcLengthDivisions=900;C.updateArcLengths();const LEN=C.getLength(),n=Math.round(LEN/PASSO),P=[];for(let i=0;i<=n;i++){const a=C.getPointAt(i/n),t=C.getTangentAt(i/n),o=(noise(i*.05,3)-.5)*18*ss(34,60,i)*ss(n,n-20,i);P.push([a.x-t.z*o,a.z+t.x*o]);}
  const E=V8.relevo.caminho(P),A=i=>mix(4,-6.05,ss(30,n-12,i)),W=i=>mix(21,30,i/n)+(noise(i*.09,8)-.5)*5*ss(30,60,i),b=E.box,NASCE=36;/* nos primeiros 140 m quem manda é a planta */
  const o_=[1e9,0,0,0],rio=(x,z)=>{o_[0]=1e9;if(x<b[0]+540||z<b[1]+540||x>b[2]-540||z>b[3]-540)return o_;const e=E.perto(x,z);o_[0]=e[0];o_[3]=e[1];o_[1]=A(e[1]);o_[2]=W(e[1]);return o_;};
  groundH=(x,z)=>{const h=g0(x,z);if(z<322)return h;const o=rio(x,z),d=o[0];if(d>150||o[3]<NASCE-12)return h;const y=o[1],w=o[2],k=ss(NASCE-12,NASCE,o[3]);if(d<w)return mix(h,Math.min(h,y-.5-2.6*(1-(d/w)**3)),k);
    const e=d-w,r=noise(x*.045+4,z*.045)-.5,up=y+.25+.12*Math.min(e,4)+Math.max(0,e-4-r*4)*(.30+.12*r),dn=y+.35-Math.max(0,e-7)*.3;return mix(h,h>up?mix(up,h,ss(95,150,d)):h<dn?mix(dn,h,ss(60,110,d)):h,k);};
  {const r=V8.rebaixo,h1=groundH;V8.rebaixo=(x,z)=>z<322?r(x,z):h1(x,z)-g0(x,z)+r(x,z);}
  const _t=terrainAt;terrainAt=function(zn,x,z){if(zn==='vila'&&z>322){const o=rio(x,z);if(o[0]<o[2]+1&&o[3]>NASCE-6){const f=o[1]-groundH(x,z);if(f>1.2)return{name:'o rio',speed:.5,stam:1.5,noise:1.1,water:true,deep:true,wet:1};if(f>.12)return{name:'beira do rio',speed:.7,stam:1.25,noise:1.1,wet:1,vadeia:true};}}return _t(zn,x,z);};
  {const l=I.livre,q=I.bosque,p=I.pele,c=I.cinza,s=V8.semCapim,d=I.chaoDe,em=(x,z,f)=>{if(z<322)return false;const o=rio(x,z);return o[0]<o[2]+f&&o[3]>NASCE-12;};
   I.livre=(x,z)=>!em(x,z,3)&&l(x,z);I.bosque=(x,z)=>em(x,z,5)?0:q(x,z);V8.semCapim=(x,z)=>em(x,z,1.5)||!!(s&&s(x,z));
   I.pele=(R,x,z)=>{const r=p(R,x,z)||R;if(z>322){const o=rio(x,z);if(o[0]<60){const k=ss(6,1.5,o[0]-o[2]+(noise(x*.2,z*.2)-.5)*4);r.g*=1-k;r.t*=1-k;}}return r;};
   I.cinza=(x,z)=>{if(z<322)return c(x,z);const o=rio(x,z);return o[0]>60?c(x,z):Math.max(c(x,z),1.7*ss(6,1.5,o[0]-o[2]+(noise(x*.2,z*.2)-.5)*4));};
   I.chaoDe=(x,z,st,lg)=>{const h=d(x,z,st,lg);if(st<9||z<322)return h;const o=rio(x,z);return o[0]>o[2]+st*1.3?h:Math.min(h,o[1]-2.5);};}
  V8.rioAld={P,A,W,n,NASCE,rio};
}
