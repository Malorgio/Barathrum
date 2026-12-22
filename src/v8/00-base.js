/* ================= V8 — CORPO, LUZ E TERRITÓRIO =================
   Os arquivos de src/v8 são unidos por build.py no fim do módulo do jogo.
   Compartilham o escopo do jogo (scene, player, P, villagers...). */
const V8={
  version:'8.0',ready:false,vt:[.6,.2],wet:0,uTime:{value:0},uWind:{value:0.3},
  rnd(seed){let s=(seed|0)%2147483647;if(s<=0)s+=2147483646;
    return()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};},
  renderCru:renderer.render,/* o desenho sem as camadas que os módulos põem por cima: serve ao preparo do título */
  clamp:(v,a,b)=>v<a?a:v>b?b:v,
  mix:(a,b,k)=>a+(b-a)*k,
  ss(a,b,x){const u=Math.min(1,Math.max(0,(x-a)/(b-a)));return u*u*(3-2*u);},
  lum:c=>c.r*0.2126+c.g*0.7152+c.b*0.0722,
  isLive(o){for(let p=o;p;p=p.parent)if(p===scene)return true;return false;},
  hash2(x,y){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);},
  /* os quatro cantos de cada casa do ruído ficam guardados: o relevo pergunta a mesma casa milhares de vezes, e o seno era o maior gasto da abertura. Os valores são os mesmos de hash2 */
  noise:(()=>{const M=32767,I=new Int32Array(M+1).fill(0x7fffffff),J=new Int32Array(M+1),K=new Float64Array((M+1)*4);
    return function(x,y){const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),k=(Math.imul(i,73856093)^Math.imul(j,19349663))>>>7&M,q=k*4;
      if(I[k]!==i||J[k]!==j){const h=V8.hash2;I[k]=i;J[k]=j;K[q]=h(i,j);K[q+1]=h(i+1,j);K[q+2]=h(i,j+1);K[q+3]=h(i+1,j+1);}
      return (K[q]*(1-u)+K[q+1]*u)*(1-v)+(K[q+2]*(1-u)+K[q+3]*u)*v;};})(),
  fbm(x,y,o=4){let a=0.5,s=0,n=0;for(let i=0;i<o;i++){s+=a*V8.noise(x,y);n+=a;x=x*2.03+17.1;y=y*2.03+9.2;a*=0.5;}return s/n;}
};
