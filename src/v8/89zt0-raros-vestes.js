/* ---------- PEÇAS DE VESTIR RARAS: DIADEMAS, MÁSCARA, ELMOS, GREVAS E MANOPLAS ----------
   Da frente das armaduras (teste/armaduras). Cada peça: modelo do chão e do retrato em J, e como
   fica no corpo em V8.raros.corpo; o módulo dos adornos (89zt1) junta tudo numa malha só. */
vestes:{
if(!V8.raros||!V8.raros.Q||!V8.PECAS||!V8.estudio)break vestes;
const{m,G,L,C,S,O,X,B,U,F,rep,assa}=V8.banca,{mt,M,gv,gema,folha,esp,joia,elo,corrente,enr,tira,trapo,pena,pende,V}=V8.raros.fe,Q=V8.raros.Q,PI=Math.PI,TAU=PI*2,cos=Math.cos,sin=Math.sin,abs=Math.abs;
const perola=mt('liso',0x9a8f86,0x857a72,0x5a504a,{r:.18,b:.1});
const J={
 diLuto:()=>[rep(3,j=>U(rep(28,i=>{const a=i/28*TAU;return[cos(a)*(10+.5*sin(a*7+j*2.1)),.9*sin(a*6+j*2.1),sin(a)*(10+.5*cos(a*7+j*2.1))];}),.34,M.gNegro,{f:1,n:84,s:5})),rep(30,i=>{const a=i/30*TAU,u=i%2?1:-1;return esp(.28,1.7,M.negro,[cos(a)*10.3,u*.6,sin(a)*10.3],[cos(a)*.7,u,sin(a)*.7],4);}),
   rep(7,i=>{const a=PI/2+(i-3)*.42,g=G([L([[0,0],[.35,-.05],[.62,-.55],[.66,-1],[.52,-1.35],[.95,-1.9],[1.05,-3.4],[.8,-4.8],[.35,-5.3],[0,-5.4]],M.gNegro,[0,0,0],[0,0,0],[1,1,.75],{n:10}),S(.36,M.osso===undefined?M.negro:mt('liso',0x6a6258,0x50483f,0x2c2620,{r:.5}),[0,-.85,.34],[0,0,0],[.8,1,.6],8),rep(2,l=>U([[l?.7:-.7,-1.8,.3],[l?.4:-.4,-2.6,.75],[0,-2.3,.85]],.2,M.negro,{n:6,s:4})),S(.62,perola,[0,-6.1,0],[0,0,0],[.85,1.25,.85],9)],[cos(a)*10.4,-.9,sin(a)*10.4],[0,PI/2-a,0],i===3?1.15:1);return g;}),
   folha([0,-1],[[[1.1,.6]],[[0,2.6]],[[-1.1,.6]],[[0,-1]]],{th:.6,b:.3},M.gAco,[0,.2,10.6]),rep(6,i=>{const a=PI/2+(i-2.5)*.42;return S(.24,perola,[cos(a)*10.5,-2.2,sin(a)*10.5],[0,0,0],1,6);})],
 diRainha:()=>{const P_=[7.5,5,8.4,4.6,7.2,6,8,4.2,7.8],n=P_.length,alt=u=>{const x=u*n,i=Math.floor(x)%n,q=x-Math.floor(x),d=abs(q-.5)*2;return 2.4+P_[i]*Math.pow(1-d,1.7)+1.1*Math.pow(d,3);};return[F((u,v)=>{const a=u*TAU,h=-1.6+(alt(u)+1.6)*v,R=10+.05*h*h*.35+(v<.04?.4:0);return[cos(a)*R,h,sin(a)*R];},M.gOuro,216,9),[-1.5,1.2].map(h=>O(10.15,.38,M.ouro,[0,h,0],[PI/2,0,0])),
   rep(n,i=>{const a=(i+.5)/n*TAU,h=2.4+P_[i],R=10+.0175*h*h;return[joia([cos(a)*R,h-.1,sin(a)*R],[.75,1.15,.5],M.ouro,[0,-a+PI/2,0]),rep(2,l=>esp(.3,1.1,M.ouro,[cos(a)*R,h-1.2,sin(a)*R],[-sin(a)*(l?1:-1),.5,cos(a)*(l?1:-1)],4))];}),rep(14,i=>{const a=i/14*TAU;return S(.5,M.ouro,[cos(a)*10.3,-.15,sin(a)*10.3],[0,0,0],[1,1,1],7);}),F((u,v)=>{const a=u*TAU;return[cos(a)*9.6*(1-v),-.6+1.3*v+.4*sin(a*5)*(1-v),sin(a)*9.6*(1-v)];},Q.preto,30,6)];},
 grevasPlaca:()=>rep(2,k=>G([L([[3,0],[3.3,1],[3.6,8],[4.7,16],[5,20],[5.6,25]],M.gFerro,[0,7,0],[0,0,0],[1,1,1.08],{n:26}),rep(4,i=>L([[4.4+i*.22,0],[5.1+i*.2,.3],[5+i*.24,3.6],[4.6+i*.24,3.9]],Q.fosco,[0,19.5+i*3.3,0],[.06,0,0],[1,1,1.08],{n:22})),rep(3,i=>L([[3.4,0],[4,.3],[3.8,2.2]],Q.fosco,[0,7.5+i*1.7,.3],[.12,0,0],[1,1,1.15],{n:20})),
   F((u,v)=>{const a=u*PI,z=-4.6+v*20,w=(3.5+.8*sin(v*3))*(v>.62?Math.sqrt(Math.max(.01,1-Math.pow((v-.62)/.39,2))):1),h=(v<.35?6.8-v*4:5.4*(1-Math.pow((v-.35)/.72,1.4)))+.35*abs(sin(v*22));return[cos(a)*w,Math.max(0,sin(a)*h),z];},Q.fosco,22,34),B(6.4,.9,18,M.couroN,[0,-.1,4.4],[0,0,0],1,.3),rep(6,i=>S(.38,M.bronze,[3.5+i*.28,10+i*3.4,2.4],[0,0,0],1,6)),rep(3,i=>[B(.5,1.3,4,M.couro,[4.3+i*.4,13+i*6,0]),O(.7,.2,M.bronze,[4.7+i*.4,13+i*6,1.6],[0,PI/2,0])])],[k?7.5:-7.5,0,k?3:0],[0,k?.28:-.1,0])),
 manopPlaca:()=>rep(2,k=>G([L([[3.7,0],[4,1],[4.6,5],[6,11],[6.3,12]],Q.fosco,[0,0,0],[0,0,0],[1,1,.82],{n:22}),rep(4,i=>L([[3.9+i*.45,0],[4.5+i*.5,.3],[4.3+i*.55,2.6]],M.aco,[0,1+i*2.5,0],[.05,0,0],[1,1,.84],{n:20})),rep(5,i=>F((u,v)=>{const a=(u-.5)*2.5;return[sin(a)*(4.4-.05*i),-.4-i*1.5-v*2,cos(a)*2.1+.4*(1-v)];},Q.fosco,14,3)),F((u,v)=>{const a=u*TAU;return[cos(a)*3.9,-v*8,sin(a)*1.6-.3];},M.couro,16,5),
   rep(4,j=>rep(4,i=>L([[.62,0],[.98,.15],[.92,1.9],[.7,2]],i%2?M.aco:Q.fosco,[-3.2+j*2.1,-9.8-i*1.75+(j===0||j===3?.8:0),.6-i*i*.22],[.12+i*.16,0,0],[1.05,1,.95],{n:9}))),rep(3,i=>L([[.7,0],[1.1,.15],[1,2]],Q.fosco,[(k?-1:1)*(4.3+i*.55),-5-i*1.7,.8],[.1,0,(k?-1:1)*.35],1,{n:9})),rep(5,i=>S(.34,M.bronze,[-3.4+i*1.7,10.9,4.9-abs(i-2)*.5],[0,0,0],1,6))],[k?6:-6,0,0],[0,0,k?-.14:.14]))
};
const CP=V8.raros.corpo=V8.raros.corpo||{},F_=V8.estudio.FAB;V8.raros.J=Object.assign(V8.raros.J||{},J);
for(const[id,h]of[['elmoF','grande'],['celada','celada'],['mascara','mascara']])F_['p:'+id]=g=>{const c=V8.raros.chapa('trapos',h);if(!c)throw Error('sem elmo '+id);const o=new THREE.Mesh(c.clone(),V8.armaria.comum);o.rotation.y=.5;g.add(o);};
for(const id of['diLuto','diRainha'])CP[id]=({k,px})=>px(G(J[id](),[k.hx,k.hy+k.RY*(id==='diRainha'?.52:.40),k.hz],[-.10,0,0],[(k.RX+1.3)/10,1,(k.RZ+1.4)/10]),()=>[[k.b.head,1]]);
CP.manopPlaca=({k})=>[k.P_.manopla(Q.fosco),k.P_.avambraco(Q.fosco,{vivo:M.aco})];
CP.grevasPlaca=({k})=>[k.P_.greva(Q.fosco,{vivo:M.bronze}),k.P_.joelho(Q.fosco)];
CP.mascara=({k})=>k.H.mascara();
}
