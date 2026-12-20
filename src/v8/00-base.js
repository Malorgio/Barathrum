/* ================= V8 — CORPO, LUZ E TERRITÓRIO =================
   Os arquivos de src/v8 são unidos por build.py no fim do módulo do jogo.
   Compartilham o escopo do jogo (scene, player, P, villagers...). */
const V8={
  version:'8.0',ready:false,vt:[.6,.2],wet:0,uTime:{value:0},uWind:{value:0.3},
  rnd(seed){let s=(seed|0)%2147483647;if(s<=0)s+=2147483646;
    return()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};},
  clamp:(v,a,b)=>v<a?a:v>b?b:v,
  mix:(a,b,k)=>a+(b-a)*k,
  ss(a,b,x){const u=Math.min(1,Math.max(0,(x-a)/(b-a)));return u*u*(3-2*u);},
  lum:c=>c.r*0.2126+c.g*0.7152+c.b*0.0722,
  isLive(o){for(let p=o;p;p=p.parent)if(p===scene)return true;return false;},
  hash2(x,y){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);},
  noise(x,y){const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,
    u=f*f*(3-2*f),v=g*g*(3-2*g),h=V8.hash2;
    return (h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v;},
  fbm(x,y,o=4){let a=0.5,s=0,n=0;for(let i=0;i<o;i++){s+=a*V8.noise(x,y);n+=a;x=x*2.03+17.1;y=y*2.03+9.2;a*=0.5;}return s/n;}
};
