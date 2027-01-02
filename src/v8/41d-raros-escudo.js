/* ---------- O ESCUDO QUE SEGUROU A PORTA ----------
   Como no ícone: porta velha de tábuas, aro de ferro, duas dobradiças, umbo e argola.
   Rachou no meio e não caiu; os seis cortes ficam do lado de dentro. Antes de 89lh, que o registra. */
if(V8.coisas&&V8.coisas.LV&&V8.raros){const{M,mt}=V8.raros.fe,velha=mt('madeira',0x3b2a1b,0x21170f,0x4c351c,{r:.86,b:1.3}),{X,B,S,O,U,L,rep}=V8.banca,UN='Escudo que segurou a porta';
 if(V8.coisas.LV[UN])V8.coisas.LV[UN]={n:UN,f:()=>[
  [[-20,-11.4],[-11,-2.2],[-1.6,8.6],[9,19.6]].map(([a,b],i)=>X([[a,-33+i%2],[b,-33.6+i%3*.6],[b+(i===1?.9:0),-8],[b-(i===1?.7:0),9],[b,33.4-i%2*.7],[a,33]],2.2,velha,[0,0,(i%2)*.35],[0,0,0],1,{b:.3})),
  rep(2,i=>{const s=i?1:-1;return[B(2.8,68,3,M.ferro,[s*20,0,.2],[0,0,0],1,.3),B(42,2.8,3,M.ferro,[0,s*33,.2],[0,0,s*.012],1,.3),B(19,2.6,.8,M.ferro,[-10.5,s*22,1.9],[0,0,s*.02],1,.2),rep(4,j=>S(.6,M.negro,[-18+j*5,s*22,2.4],[0,0,0],1,6))];}),
  B(2.6,66,.8,M.ferro,[-1.9,0,1.8],[0,0,.008],1,.2),L([[6.4,0],[6.2,.8],[4.4,1.1],[3.9,2.8],[2.4,4.2],[0,4.7]],M.ferro,[-1.9,1,1.8],[Math.PI/2,0,0],1,{n:20}),
  O(2.5,.45,M.negro,[14,-3,2.4]),rep(20,i=>S(.55,M.negro,[i%2?20:-20,-30+(i>>1)*6.6,1.9],[0,0,0],1,6)),
  rep(6,i=>B(8+i%3*2.4,.8,.5,M.crua,[-9+i*3.6,-22+i*8.6,-1.5],[0,0,-.9+i*.17],1,.1)),B(34,3.4,1.2,M.ferro,[0,15,-1.8],[0,0,-.04],1,.2)]};}
