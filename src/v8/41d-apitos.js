/* Os três apitos de teste das montarias voadoras (89zlv). Desenho pelo mesmo motor das coisas (41c). */
if(V8.coisas&&V8.banca){
  const{G,L,C,U,A,mt}=V8.banca,LV=V8.coisas.LV,PI=Math.PI,sin=Math.sin,cos=Math.cos;
  /* tubo com bocal chanfrado, janela de sopro e cordão; cada bicho pede um corpo diferente */
  const cordao=(x,cor)=>U(Array.from({length:26},(_,i)=>{const t=i/25*PI*2;return[x-2.6+2.6*cos(t)-1.2*sin(t/2),.5+.25*sin(t*2),2.4*sin(t)+.8*sin(t*2)];}),.2,mt('liso',cor,cor,0x1a1410,{r:.9,b:.4}),{n:90,s:6});
  const apito=(P,a,a2,cor)=>()=>[L(P,a,[0,1.5,0],[0,0,-PI/2],1,{n:26}),C(.62,.62,.5,mt('liso',0x0c0a08,0x0c0a08,0x0c0a08,{r:1,b:0}),[1.9,2.62,0]),L([[1.55,-.35],[1.72,-.2],[1.72,.2],[1.55,.35]],a2,[-3.4,1.5,0],[0,0,-PI/2],1,{n:22}),cordao(-5.2,cor)];
  const osso=mt('pedra',0xb8a684,0x7c6a4c,0xd8ccb0,{r:.6,b:.5}),pedra=mt('pedra',0x6c6a64,0x44433f,0x908d84,{r:.95,b:1.4}),chifre=mt('madeira',0x4a3626,0x22170f,0x8a6c4c,{r:.45,b:.6}),negro=A.negro||A.velho||A.ferro,fio=A.ferro;
  const reto=[[0,-5.4],[1.15,-5.3],[1.35,-4.6],[1.2,-2],[1.3,1.6],[1.45,3.2],[1.0,5],[.45,5.8],[0,5.8]],grosso=[[0,-4.6],[1.5,-4.5],[1.7,-3.6],[1.6,1.4],[1.75,2.6],[1.0,4.2],[.5,4.9],[0,4.9]],curvo=[[0,-5.8],[1.7,-5.6],[1.75,-4.4],[1.35,-1],[1.15,2],[.95,4],[.55,6.2],[0,6.3]];
  LV['Apito do drake']={n:'Apito do drake',d:'Osso de asa · oco de nascença, furado depois',f:apito(reto,osso,fio,0x3a2c1c)};
  LV['Apito da quimera']={n:'Apito da quimera',d:'Ponta de chifre de carneiro',f:apito(curvo,chifre,fio,0x5a3a20)};
  LV['Apito do cavalo de chama']={n:'Apito do cavalo de chama',d:'Ferro queimado · morno em qualquer dia',f:apito(reto,negro,fio,0x1c2430)};
}
