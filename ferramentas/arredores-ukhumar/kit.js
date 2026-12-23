/* As peças da cidade (previas/ukhumar-babilonia), sem tela: cada peça vira uma linha na lista do lugar, para o
   jogo montar com os materiais que Ukhumar já carregou. Roda no jsc do sistema. */
import * as THREE from '../../three.module.js';
const PI=Math.PI;let sem=4711;const R=()=>{sem=(Math.imul(sem,1664525)+1013904223)>>>0;return sem/4294967296;},r_=(a,b)=>a+(b-a)*R();
const tom=(a=.86,b=1.08)=>{const k=r_(a,b);return[k*r_(.98,1.03),k,k*r_(.95,1.01)];};
const M=Object.fromEntries('barro esmalte silhar calc reboco vaso lisa lisaUV basalto azul madeira pano bronze ouro breu terra agua'.split(' ').map(n=>[n,n]));
const m4=(x,y,z,ry=0,rx=0,rz=0,s=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),typeof s==='number'?new THREE.Vector3(s,s,s):s);
/* LISTA: [material, forma, matriz, cor]; forma = {b:[larg,alt,fundo,quina,inclinação]} ou {g:geometria} */
let LISTA=[],MODELOS=[],FOGOS=[];const cor=t=>Array.isArray(t)?t:[t,t,t];
const poe=(mat,g,m,t=1)=>{if(mat===M.calc){g.computeBoundingBox();const b=g.boundingBox;if(b.max.x-b.min.x>2.4||b.max.z-b.min.z>2.4||b.max.y-b.min.y>1.6)mat=M.silhar;}LISTA.push([mat,g.userData.b?{b:g.userData.b}:{g},m,cor(t)]);};
const I={},ins=(k,g,mat,m,t)=>{if(!I[k])I[k]=g();poe(mat,I[k],m,t??1);};
const colhe=()=>{const r={LISTA,MODELOS,FOGOS};LISTA=[];MODELOS=[];FOGOS=[];return r;};
/* ---- geometria (de base.js) ---- */
const geo=(P,N,U,I)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));if(N)g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U||new Array(P.length/3*2).fill(0),2));if(I)g.setIndex(I);if(!N)g.computeVertexNormals();return g;};
const bloco=(w,h,d,c=.03,chao=false)=>{const G=bloco_(w,h,d,c,chao);G.userData.b=[w,h,d,Math.min(c,w*.4,h*.4,d*.4),0];return G;};
const bloco_=(w,h,d,c,chao)=>{const x=w/2,y=h/2,z=d/2;c=Math.min(c,x*.8,y*.8,z*.8);const P=[],q=(a,b,e,f)=>P.push(...a,...b,...e,...a,...e,...f),s=[-1,1],a=x-c,b=y-c,e=z-c;
  q([-a,y,e],[a,y,e],[a,y,-e],[-a,y,-e]);if(!chao)q([-a,-y,-e],[a,-y,-e],[a,-y,e],[-a,-y,e]);
  q([-a,-b,z],[a,-b,z],[a,b,z],[-a,b,z]);q([a,-b,-z],[-a,-b,-z],[-a,b,-z],[a,b,-z]);q([x,-b,e],[x,-b,-e],[x,b,-e],[x,b,e]);q([-x,-b,-e],[-x,-b,e],[-x,b,e],[-x,b,-e]);
  q([-a,b,z],[a,b,z],[a,y,e],[-a,y,e]);q([a,b,-z],[-a,b,-z],[-a,y,-e],[a,y,-e]);q([x,b,e],[x,b,-e],[a,y,-e],[a,y,e]);q([-x,b,-e],[-x,b,e],[-a,y,e],[-a,y,-e]);
  if(!chao){q([a,-b,z],[-a,-b,z],[-a,-y,e],[a,-y,e]);q([-a,-b,-z],[a,-b,-z],[a,-y,-e],[-a,-y,-e]);q([x,-b,-e],[x,-b,e],[a,-y,e],[a,-y,-e]);q([-x,-b,e],[-x,-b,-e],[-a,-y,-e],[-a,-y,e]);}
  q([a,-b,z],[x,-b,e],[x,b,e],[a,b,z]);q([x,-b,-e],[a,-b,-z],[a,b,-z],[x,b,-e]);q([-x,-b,e],[-a,-b,z],[-a,b,z],[-x,b,e]);q([-a,-b,-z],[-x,-b,-e],[-x,b,-e],[-a,b,-z]);
  P.push(a,b,z,x,b,e,a,y,e, x,b,-e,a,b,-z,a,y,-e, -x,b,e,-a,b,z,-a,y,e, -a,b,-z,-x,b,-e,-a,y,-e);return geo(P);};
const talude=(w,h,d,inc)=>{const g=bloco(w,h,d,.05);const p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getY(i)/h+.5;p.setX(i,p.getX(i)-Math.sign(p.getX(i))*inc*h*t);p.setZ(i,p.getZ(i)-Math.sign(p.getZ(i))*inc*h*t);}g.computeVertexNormals();g.userData.b[4]=inc;return g;};
const degrau=(w,h,d,gasto=.05)=>{const n=Math.max(6,Math.round(w/.5)),P=[],pf=[[-d/2,h/2],[d/2-.05,h/2],[d/2,h/2-.04],[d/2,-h/2]];const y=(x,k)=>{const t=x/w*2,g=gasto*Math.exp(-t*t*5)+gasto*.25*Math.sin(x*3.1)*Math.sin(x*1.3);return k===0?-g*.3:k===3?0:-g;};
  for(let i=0;i<n;i++){const a=-w/2+w*i/n,b=a+w/n;for(let k=0;k<3;k++){const A=[a,pf[k][1]+y(a,k),pf[k][0]],B=[b,pf[k][1]+y(b,k),pf[k][0]],C=[b,pf[k+1][1]+y(b,k+1),pf[k+1][0]],D=[a,pf[k+1][1]+y(a,k+1),pf[k+1][0]];P.push(...A,...D,...C,...A,...C,...B);}}
  for(const s of[-1,1]){const x=s*w/2,v=[[x,-h/2,-d/2],[x,-h/2,d/2],[x,h/2,d/2],[x,h/2,-d/2]];s>0?P.push(...v[1],...v[0],...v[3],...v[1],...v[3],...v[2]):P.push(...v[0],...v[1],...v[2],...v[0],...v[2],...v[3]);}return geo(P);};
const torno=(pf,seg,can=0,rep=[1,1])=>{const P=[],U=[],I=[],n=pf.length;let c=0;for(let j=0;j<n;j++){if(j)c+=Math.hypot(pf[j][0]-pf[j-1][0],pf[j][1]-pf[j-1][1]);for(let i=0;i<=seg;i++){const a=i/seg*Math.PI*2,k=pf[j][2]||0,r=pf[j][0]*(1+k*(can?Math.cos(a*can):0));P.push(Math.cos(a)*r,pf[j][1],Math.sin(a)*r);U.push(i/seg*rep[0],c*rep[1]);}}
  for(let j=0;j<n-1;j++)for(let i=0;i<seg;i++){const a=j*(seg+1)+i,b=a+seg+1;I.push(a,b,a+1,a+1,b,b+1);}return geo(P,null,U,I);};
const coluna=(h,r)=>{const f=[];f.push([r*1.45,0],[r*1.45,.10],[r*1.5,.16],[r*1.42,.24],[r*1.12,.28],[r*1.2,.34],[r*1.05,.40]);const y0=.44,y1=h-.95;for(let i=0;i<=8;i++){const t=i/8;f.push([r*(1-.16*t+.05*Math.sin(t*3.14)),y0+(y1-y0)*t,-.045]);}
  f.push([r*.98,y1+.03],[r*1.02,y1+.08],[r*.9,y1+.12],[r*.98,y1+.2,.05],[r*1.22,y1+.38,.10],[r*1.55,y1+.52,.14],[r*1.42,y1+.60,.10],[r*1.2,y1+.62],[r*.2,y1+.64]);return torno(f,24,12,[2,.4]);};
const arcos=(w,h,d,F)=>{const s=new THREE.Shape();s.moveTo(-w/2,0);for(const f of F){s.lineTo(f.x-f.r,0);s.lineTo(f.x-f.r,f.y);s.absarc(f.x,f.y,f.r,PI,0,true);s.lineTo(f.x+f.r,0);}s.lineTo(w/2,0);s.lineTo(w/2,h);s.lineTo(-w/2,h);const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:14});g.translate(0,0,-d/2);return g;};
const aduelas=(mats,B,x,y,z,r,alt,dep,n)=>{for(let i=0;i<n;i++){const a=PI*(i+.5)/n,L=PI*(r+alt/2)/n-.025,k=i===(n>>1)?1.12:1;poe(mats[i%mats.length],bloco(L,alt*k,dep*k,.03),B.clone().multiply(m4(x+Math.cos(a)*(r+alt*k/2),y+Math.sin(a)*(r+alt*k/2),z,0,0,a-PI/2)),tom(.8,1.1));}};
const ameia=(x,y,z,ry=0,s=1,mat=M.barro)=>{[[1.5,.5,0],[1.0,.45,.475],[.5,.45,.925]].forEach(([w,h,o],i)=>ins('am'+i+mat.uuid,()=>bloco(w,h,.55,.05),mat,m4(x,y+(o+.25)*s,z,ry,0,0,s),tom(.84,1.08)));};
const ameias=(x0,x1,z0,z1,y,s=1,mat)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/(1.95*s))),ry=Math.atan2(-(z1-z0),x1-x0);for(let i=0;i<n;i++){if(R()<.05)continue;const t=(i+.5)/n;ameia(x0+(x1-x0)*t,y,z0+(z1-z0)*t,ry,s,mat);}};
const escada=(x,y,z,ry,larg,n,esp,piso,mat=M.calc,gasto=.06)=>{const B=m4(x,y,z,ry);for(let i=0;i<n;i++)poe(mat,degrau(larg,esp+.04,piso+.14,gasto*r_(.7,1.2)),B.clone().multiply(m4(0,(i+.5)*esp-.02,-(i+.5)*piso)),tom(.84,1.06));};
const pano=(w,d,barriga,rasgo=0)=>{const g=new THREE.PlaneGeometry(w,d,14,10);g.rotateX(-PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)/w*2,b=p.getZ(i)/d*2;p.setY(i,-barriga*(1-a*a)*(1-b*b*.8)-.10*Math.pow(Math.abs(b),6)*Math.abs(Math.sin(a*9))+.03*Math.sin(a*7+b*4));}g.computeVertexNormals();return g;};
const CORES=[[.62,.30,.20],[.70,.55,.34],[.30,.38,.48],[.72,.66,.54],[.52,.40,.24],[.45,.22,.18]];
const toldo=(x,z,y,w,d,h,cor,ry=0,cai=.5)=>{const B=m4(x,y,z,ry);poe(M.pano,pano(w,d,.42),B.clone().multiply(m4(0,h,0,0,cai/d)),cor);for(const a of[-1,1])for(const b of[-1,1]){const H=h+(b<0?cai/2:-cai/2)+.12;poe(M.madeira,new THREE.CylinderGeometry(.055,.08,H,8),B.clone().multiply(m4(a*w/2,H/2,b*d/2,0,0,a*-.02)),tom(.8,1.1));poe(M.madeira,new THREE.CylinderGeometry(.012,.012,1.6,4),B.clone().multiply(m4(a*(w/2+.42),H-.72,b*d/2,0,0,a*.56)),[1.3,1.1,.8]);}};
const VASOS=[[[.02,0],[.16,.01],[.3,.24],[.34,.46],[.24,.7],[.12,.8],[.13,.88],[.18,.94],[.13,.93]],[[.02,0],[.12,.02],[.22,.3],[.25,.6],[.15,.86],[.09,.96],[.13,1.06],[.09,1.05]],[[.02,0],[.26,.02],[.4,.2],[.42,.36],[.36,.46],[.32,.44]]];
const vaso=(x,y,z,k,s=1)=>ins('v'+k,()=>torno(VASOS[k],20,0,[1,1]),M.vaso,m4(x,y,z,R()*6,0,0,s*r_(.85,1.15)),[r_(.62,.9),r_(.42,.58),r_(.28,.42)]);
const mesa=(x,y,z,ry,w=2,d=.9)=>{const B=m4(x,y,z,ry),q=(g,a,b,c,t)=>poe(M.madeira,g,B.clone().multiply(m4(a,b,c)),t);for(let i=0;i<4;i++)q(bloco(w,.06,d/4-.01,.012),0,.86+r_(-.006,.006),(i-1.5)*d/4,tom(.8,1.25));for(const a of[-1,1]){for(const b of[-1,1])q(bloco(.09,.84,.09,.012),a*(w/2-.12),.42,b*(d/2-.1),1);q(bloco(.07,.09,d-.2,.01),a*(w/2-.12),.3,0,.9);}q(bloco(w-.3,.08,.06,.01),0,.3,0,.9);};
const monte=(x,y,z,cor,r=.26)=>{poe(M.madeira,torno([[.02,0],[r*.8,.02],[r,.2],[r*1.06,.22],[r*.94,.2]],14),m4(x,y,z),[1.5,1.25,.85]);for(let i=0;i<14;i++){const a=R()*6.3,q=Math.sqrt(R())*r*.78;ins('fr',()=>new THREE.IcosahedronGeometry(.06,1),M.lisa,m4(x+Math.cos(a)*q,y+.2+(1-q/r)*.1,z+Math.sin(a)*q,a,0,0,r_(.8,1.25)),cor.map(c=>c*r_(.8,1.2)));}};
const modelo=(n,m,t)=>MODELOS.push([n,m,cor(t??1)]);
const braseiro=(x,y,z,s=1)=>{modelo('braseiro',m4(x,y,z,R()*6,0,0,s));FOGOS.push([x,y+1.32*s,z,s]);};
/* casca de talude sem miolo: f = vãos da face da frente [x0,x1,y0,y1], topo = faixas de cima [x0,x1,z0,z1] (medidas da peça, do centro) */
const casca=(w,h,d,inc,f=[],topo=[])=>{const P=[],q=(a,b,c,e)=>P.push(...a,...b,...c,...a,...c,...e),y0=-h/2,y1=h/2,X=y=>w/2-inc*(y-y0),Z=y=>d/2-inc*(y-y0);
  const xs=[...new Set([-w/2,w/2,...f.flatMap(v=>[v[0],v[1]])])].sort((a,b)=>a-b),ys=[...new Set([y0,y1,...f.flatMap(v=>[Math.max(y0,v[2]),Math.min(y1,v[3])])])].sort((a,b)=>a-b),pr=(x,y)=>[Math.abs(x)===w/2?Math.sign(x)*X(y):x,y,Z(y)];
  for(let i=0;i<xs.length-1;i++)for(let j=0;j<ys.length-1;j++){const x=(xs[i]+xs[i+1])/2,y=(ys[j]+ys[j+1])/2;if(f.some(v=>x>v[0]&&x<v[1]&&y>v[2]&&y<v[3]))continue;q(pr(xs[i],ys[j]),pr(xs[i+1],ys[j]),pr(xs[i+1],ys[j+1]),pr(xs[i],ys[j+1]));}
  q([X(y0),y0,-Z(y0)],[-X(y0),y0,-Z(y0)],[-X(y1),y1,-Z(y1)],[X(y1),y1,-Z(y1)]);q([X(y0),y0,Z(y0)],[X(y0),y0,-Z(y0)],[X(y1),y1,-Z(y1)],[X(y1),y1,Z(y1)]);q([-X(y0),y0,-Z(y0)],[-X(y0),y0,Z(y0)],[-X(y1),y1,Z(y1)],[-X(y1),y1,-Z(y1)]);
  for(const[a,b,c,e]of topo)q([a,y1,e],[b,y1,e],[b,y1,c],[a,y1,c]);return geo(P);};
/* o sorteio é um só para todos os lugares: peça nova guarda e devolve o ponto, para não mexer no que já foi aprovado */
const semente=v=>{if(v!==undefined)sem=v;return sem;};
export{casca,semente,THREE,R,r_,M,tom,m4,poe,ins,colhe,bloco,talude,torno,coluna,degrau,arcos,aduelas,ameias,escada,toldo,vaso,mesa,monte,modelo,braseiro,CORES};
