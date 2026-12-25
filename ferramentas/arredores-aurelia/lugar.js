/* A planta é a do jogo (src/v8/16s-aurelia-arredores.js), rodada sobre o relevo gravado dele:
   relevo.bin, Int16 em cm sobre H0, u de -600 a -30 e v de -300 a 300, passo 2,5 m. */
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);},mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const b=read('ferramentas/arredores-aurelia/relevo.bin','binary'),H=new Int16Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)),NU=229,NV=241;
const base=(u,v)=>{const x=clamp((u+600)/2.5,0,NU-1.01),y=clamp((v+300)/2.5,0,NV-1.01),i=x|0,j=y|0,f=x-i,g=y-j,k=j*NU+i;return mix(mix(H[k],H[k+1],f),mix(H[k+NU],H[k+NU+1],f),g)/100;};
const V8={ss,mix,clamp,aurelia:{H0:0,mundo:(u,v)=>[u,v],local:(x,z)=>[x,z]},ilha:{livre:()=>true,pele:R=>R}};
new Function('V8','groundH','terrainAt','collide',read('src/v8/16s-aurelia-arredores.js'))(V8,base,()=>null,()=>{});
export const AR=V8.arredA,{PATIO,ADEGA,TANQUE,FORCA,MARCO,ANCIA,MAUS,ESTAB,MERC,GUARITA,AQ,LOTE,DEG,FEC,via,solo,lisa,em,dPoli,dTrilha,livreDe}=AR;export{ss,mix,clamp};
