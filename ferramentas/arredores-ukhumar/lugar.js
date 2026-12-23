/* A planta é a do jogo: src/v8/16m-ukhumar-arredores.js roda aqui sobre o relevo gravado do jogo (relevo.bin, 2,5 m, cm).
   Assim a obra assada e o chão do jogo saem da mesma conta. */
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);},mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const H=new Int16Array(RELEVO),NX=648,NZ=568,F={x:4600,z:2650};
const base=(X,Z)=>{const a=clamp((X-3840)/2.5,0,NX-1.01),b=clamp((Z-1990)/2.5,0,NZ-1.01),i=a|0,j=b|0,f=a-i,g=b-j,k=j*NX+i;return mix(mix(H[k],H[k+1],f),mix(H[k+NX],H[k+NX+1],f),g)/100;};
const V8={ss,mix,clamp,fogosLonge:[],ukhumar:{F},ilha:{livre:()=>true,pele:R=>R}};
new Function('V8','groundH','terrainAt','collide','pisoH',PLANTA)(V8,base,()=>null,()=>{},base);
const A=V8.arredU;export{ss,mix,clamp};
export const {SALAS,LU,FO,HO,NIVEL,CANAL,SECO,doCanal,doSeco,trilha,alt}=A,YCOVA=A.NIVEL.cova;
