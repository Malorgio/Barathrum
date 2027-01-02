/* ---------- O ESCUDO QUE SEGUROU A PORTA ----------
   Como no ícone: porta velha de tábuas, aro de ferro, duas dobradiças, umbo e argola.
   Rachou no meio e não caiu; os seis cortes ficam do lado de dentro. Antes de 89lh, que o registra. */
if(V8.coisas&&V8.coisas.LV&&V8.raros){const{M,mt,lasca,talho,desgaste:D_}=V8.raros.fe,velha=mt('madeira',0x2a2016,0x18110b,0x3c2c18,{r:.86,b:1.3}),{X,B,S,O,U,L,rep,r}=V8.banca,lama=mt('liso',0x4c4026,0x382e1b,0x1c160d,{r:.95,b:.8}),UN='Escudo que segurou a porta';
 if(V8.coisas.LV[UN])V8.coisas.LV[UN]={n:UN,f:()=>[
  [[-20,-11.4],[-11,-2.2],[-1.6,8.6],[9,19.6]].map(([a,b],i)=>X([[a,-33+i%2],[b,-33.6+i%3*.6],[b+(i===1?.9:0),-8],[b-(i===1?.7:0),9],[b,33.4-i%2*.7],[a,33]],2.2,velha,[0,0,(i%2)*.35],[0,0,0],1,{b:.3})),
  rep(2,i=>{const s=i?1:-1;return[B(2.8,68,3,D_.fer,[s*20,0,.2],[0,0,0],1,.3),B(42,2.8,3,D_.fer,[0,s*33,.2],[0,0,s*.012],1,.3),B(19,2.6,.8,D_.fer,[-10.5,s*22,1.9],[0,0,s*.02],1,.2),rep(4,j=>S(.6,D_.cravo,[-18+j*5,s*22,2.4],[0,0,0],1,6))];}),
  B(2.6,66,.8,D_.fer,[-1.9,0,1.8],[0,0,.008],1,.2),L([[6.4,0],[6.2,.8],[4.4,1.1],[3.9,2.8],[2.4,4.2],[0,4.7]],D_.fer,[-1.9,1,1.8],[Math.PI/2,0,0],1,{n:58}),
  U([[13.6,5,1.4],[14.2,4,3],[14.6,-1,3.6],[14.2,-6,3],[13.6,-7,1.4]],t=>.7+.35*Math.sin(Math.PI*t),D_.fer,{n:20,s:7}),[6,-8].map(y=>S(1.1,D_.fer,[13.6,y,1.5],[0,0,0],[1,1.3,.5],8)),rep(20,i=>S(.55,D_.cravo,[i%2?20:-20,-30+(i>>1)*6.6,1.9],[0,0,0],1,6)),
  rep(6,i=>B(8+i%3*2.4,.8,.5,M.crua,[-9+i*3.6,-22+i*8.6,-1.5],[0,0,-.9+i*.17],1,.1)),B(34,3.4,1.2,D_.fer,[0,15,-1.8],[0,0,-.04],1,.2),B(39,65,.5,D_.fundo,[0,0,.3],[0,0,0],1,.05),
  /* a mancha de uso: barro e lama secos, mais embaixo */lasca(64,i=>[r(-18,18),i<46?-31+22*Math.pow(r(0,1),1.7):r(-10,30)],()=>1.5,[lama,D_.ocre,lama],2),talho(7,()=>[r(-16,16),r(-24,28)],()=>1.55,10)]};}
