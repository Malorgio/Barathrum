/* O manto do Profeta: pano de verdade, solto sobre o corpo sentado (cápsulas) até assentar. Roda uma vez, fora da prévia:
   zsh previas/lumia/ferramentas/manto.sh (as três peças ao mesmo tempo, uns 25 s)
   Local: x para a esquerda dele, y para cima, z para a frente (sul); metros; o assento tem 0,52 de altura. */
const QUAL=globalThis.arguments[0];const TAU=Math.PI*2,{sin,cos,hypot,max,min,abs,sqrt,PI}=Math,mix=(a,b,t)=>a+(b-a)*t;
/* corpo: [a, b, raio a, raio b] */
const CAP=[[[0,.64,-.10],[0,.92,-.07],.185,.175],[[0,.92,-.07],[0,1.12,-.01],.175,.165],[[-.17,1.12,-.01],[.17,1.12,-.01],.095,.095],[[0,1.16,.01],[0,1.30,.08],.075,.08],[[0,1.36,.085],[0,1.41,.075],.128,.122],
 [[-.10,.63,-.04],[-.17,.61,.42],.105,.082],[[.10,.63,-.04],[.17,.61,.42],.105,.082],[[-.17,.60,.43],[-.18,.09,.40],.078,.06],[[.17,.60,.43],[.18,.09,.40],.078,.06],[[-.18,.06,.40],[-.20,.05,.60],.055,.045],[[.18,.06,.40],[.20,.05,.60],.055,.045],
 [[-.21,1.10,-.01],[-.27,.83,.05],.068,.06],[[.21,1.10,-.01],[.27,.83,.05],.068,.06],[[-.27,.83,.05],[-.05,.74,.30],.058,.045],[[.27,.83,.05],[.05,.74,.30],.058,.045]];
const fora=(P,i,e)=>{let x=P[i],y=P[i+1],z=P[i+2];for(const[a,b,r,s]of CAP){const u=b[0]-a[0],v=b[1]-a[1],w=b[2]-a[2],t=max(0,min(1,((x-a[0])*u+(y-a[1])*v+(z-a[2])*w)/(u*u+v*v+w*w||1))),X=x-a[0]-u*t,Y=y-a[1]-v*t,Z=z-a[2]-w*t,d=hypot(X,Y,Z)||1e-6,R=mix(r,s,t)+e;if(d<R){x+=X/d*(R-d);y+=Y/d*(R-d);z+=Z/d*(R-d);}}
 /* assento e chão */const A=.48+e,B=.35+e,H=.52+e;if(y<H&&abs(x)<A&&abs(z+.02)<B){const dx=A-abs(x),dz=B-abs(z+.02),dy=H-y;if(dy<dx&&dy<dz)y=H;else if(dx<dz)x=(x<0?-1:1)*A;else z=(z+.02<0?-1:1)*B-.02;}if(y<.012+e*.3)y=.012+e*.3;P[i]=x;P[i+1]=y;P[i+2]=z;};
let sem=5;const r=()=>{sem=(sem*1664525+1013904223)>>>0;return sem/4294967296;};
/* grade NU x NV; f dá a forma de partida e a de repouso; preso(i,j) não se mexe; passos */
const pano=(NU,NV,f,{preso=()=>0,e=.016,passos=700,rep=null,atr=.55,dobra=.10,fecha=0}={})=>{const n=NU*NV,P=new Float64Array(n*3),Q=new Float64Array(n*3),W=new Float64Array(n).fill(1),R=new Float64Array(n*3),C=[];for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const k=j*NU+i,p=f(i/(NU-1),j/(NV-1)),q=rep?rep(i/(NU-1),j/(NV-1)):p;for(let a=0;a<3;a++){P[k*3+a]=Q[k*3+a]=p[a]+(r()-.5)*.004;R[k*3+a]=q[a];}if(preso(i,j,NU,NV))W[k]=0;}
 const liga=(a,b,s)=>C.push([a,b,hypot(R[a*3]-R[b*3],R[a*3+1]-R[b*3+1],R[a*3+2]-R[b*3+2]),s]);for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const k=j*NU+i;if(i+1<NU)liga(k,k+1,1);if(j+1<NV)liga(k,k+NU,1);if(i+1<NU&&j+1<NV){liga(k,k+NU+1,.45);liga(k+1,k+NU,.45);}if(i+2<NU)liga(k,k+2,dobra);if(j+2<NV)liga(k,k+2*NU,dobra);}
 const dt=1/90;for(let s=0;s<passos;s++){const am=s<passos*.7?.985:.93;for(let k=0;k<n;k++)if(W[k])for(let a=0;a<3;a++){const i=k*3+a,v=(P[i]-Q[i])*am;Q[i]=P[i];P[i]+=v+(a===1?-9.8*dt*dt:0);}
  for(let it=0;it<9;it++){for(const[a,b,l,st]of C){const w=W[a]+W[b];if(!w)continue;const i=a*3,o=b*3,x=P[o]-P[i],y=P[o+1]-P[i+1],z=P[o+2]-P[i+2],d=sqrt(x*x+y*y+z*z)||1e-6,g=(d-l)/d/w*st;P[i]+=x*g*W[a];P[i+1]+=y*g*W[a];P[i+2]+=z*g*W[a];P[o]-=x*g*W[b];P[o+1]-=y*g*W[b];P[o+2]-=z*g*W[b];}if(it%3===2)for(let k=0;k<n;k++)if(W[k])fora(P,k*3,e);}
  for(let k=0;k<n;k++){const i=k*3;if(P[i+1]<.03+e||(abs(P[i])<.48&&abs(P[i+2]+.02)<.37&&P[i+1]<.52+e+.02)){Q[i]=mix(Q[i],P[i],atr);Q[i+2]=mix(Q[i+2],P[i+2],atr);}}}
 return P;};
const solta=(nome,NU,NV,P)=>{const L=[];for(let i=0;i<P.length;i++)L.push(P[i].toFixed(4));print(nome+' '+NU+' '+NV+' '+L.join(' '));};
/* túnica: saia sobre as coxas até o chão, tubo da cintura aos pés */
if(QUAL==='saia'){const NU=76,NV=52;solta('saia',NU,NV,pano(NU,NV,(u,v)=>{const a=-PI+TAU*u,t=v,R=mix(.23,.66,Math.pow(t,.8)),x=R*sin(a)*1.0,z=R*cos(a)*(cos(a)>0?1.28:.62)-.07,h=mix(.98,.70,t);return[x,h+.14*max(0,cos(a))*sin(t*PI),z];},{rep:(u,v)=>{const a=-PI+TAU*u,R=mix(.21,.60,v),l=v*mix(.62,1.12,max(0,cos(a)));return[R*sin(a),-l,R*cos(a)];},preso:(i,j)=>j===0,e:.012,passos:520}));}
/* capa: da nuca e dos ombros ao chão, aberta na frente, com sobra que se junta no piso */
if(QUAL==='capa'){const NU=104,NV=78;solta('capa',NU,NV,pano(NU,NV,(u,v)=>{const a=mix(-2.72,2.72,u)+PI,c=cos(a),s=sin(a),R=mix(.135,1.02,Math.pow(v,.75));return[R*s*1.02,1.315-.10*max(0,c)-v*.24,R*c*(c>0?.9:.86)-.0+.02];},{rep:(u,v)=>{const a=mix(-2.72,2.72,u)+PI,R=mix(.15,.80,v);return[R*sin(a),-v*1.46,R*cos(a)];},preso:(i,j)=>j===0,e:.030,passos:620,dobra:.14}));}
/* capuz: do rosto para trás; a boca fica armada, o resto cai */
if(QUAL==='capuz'){const NU=56,NV=34;solta('capuz',NU,NV,pano(NU,NV,(u,v)=>{const a=mix(-2.45,2.45,u),y0=1.362,g=Math.pow(v,.9),R=mix(.165,.20,sin(v*PI));/* boca oval em volta do rosto, que recua e fecha na nuca */const bx=.158*sin(a),by=(cos(a)>0?.106:.185)*cos(a);if(v<.62){const t=v/.62;return[bx*mix(1,1.08,sin(t*PI)),y0+by*mix(1,1.02,t)-.05*t*t+(cos(a)<0?-.09*t:0),mix(.245,-.10,t)];}const t=(v-.62)/.38;return[bx*mix(1.08,1.35,t),y0+by*(1.02-.55*t)-.05-.22*t-(cos(a)<0?.09:0),-.10-.10*t];},{preso:(i,j)=>j<2,e:.022,passos:260,dobra:.35}));}
