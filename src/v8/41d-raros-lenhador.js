/* ---------- AMBRÔTH, O MACHADO DO LENHADOR ----------
   Vem depois de 41c (onde mora a peça antiga) e antes de 89lg (que a registra como arma).
   Cabeça de ferro rude amarrada em X, cabo de tronco e os quarenta riscos, de cinco em cinco. */
if(V8.coisas&&V8.coisas.LV&&V8.raros){const{M,folha,enr,pende,trapo}=V8.raros.fe,{U,C,rep,m,G}=V8.banca,y=24;
 V8.raros.MOD.machadoLenhador=V8.coisas.LV['Machado do lenhador']={n:'Machado do lenhador',f:()=>[
  U([[0,-34,0],[.9,-26,0],[-.3,-10,0],[.5,8,0],[0,29,0]],t=>2.5+.3*Math.sin(t*19)+(t<.05?.5:0),M.crua,{n:56,s:11,z:.86}),
  rep(9,k=>U([[Math.cos(k*.7)*2.1,-12+k,Math.sin(k*.7)*1.8],[Math.cos(k*.7+.2)*2.5,2+k,Math.sin(k*.7+.2)*2.1],[Math.cos(k*.7)*2.1,15+k*.3,Math.sin(k*.7)*1.8]],t=>.55*Math.sin(Math.PI*t)+.05,M.madeira,{n:12,s:4})),
  folha([-8.4,y-5],[[[-8.8,y+5.6]],[[1,y+6]],[[6,y+5],[11,y+6.4]],['f',[16,y+8.4],[18.6,y-2],[17.4,y-12],[13.6,y-21]],[[10,y-13],[6,y-7.4]],[[1,y-5.4]],[[-8.4,y-5]]],{th:3.6,fio:3.2,b:.9,nk:1.5,st:1.2,eb:.6},M.ferro),
  rep(2,l=>{const d=l?-1:1,a=d>0?[-4.3,y-5.7]:[4.3,y-6.9],b=[4.3*d,y+5.9],u=d>0?0:.35;return U([[a[0],a[1],1.75],[0,y,2.75+u],[b[0],b[1],1.75],[b[0],b[1]+.75,0],[b[0],b[1],-1.75],[0,y,-2.75-u],[a[0],a[1],-1.75],[a[0],a[1]-.75,0]],.72,M.couro,{f:1,n:56,s:6});}),
  enr(3,2.9,-31,-15,8,M.trapoC),
  rep(40,i=>m(new THREE.BoxGeometry(1.9,.24,.3),M.negro,[-.1+.16*Math.sin(i),-13+i*.66+((i/5|0)*.5),2.12],[0,0,i%5===4?.8:.05]))]};}
