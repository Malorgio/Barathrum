/* ---------- AS ARMAS COMUNS E OS ESCUDOS, PELO ÍCONE ----------
   Pedido de Felipe (02/01/2027): esforço no que aparece no personagem. Mesma bancada dos raros (41a), com menos
   triângulo, porque bandido e guarda também usam. A pegada, em centímetros, é a de antes: a mão não muda de lugar.
   Funda (89zzf) e tocha (89zzq) são montadas e animadas nos arquivos delas. */
if(V8.raros&&V8.raros.fe){
const B_=V8.banca,{G,L,C,S,O,X,B,U,F,rep,haste}=B_,{mt,M,folha,espelha,fita,pende,trapo,enr,cinta,esp}=V8.raros.fe,PI=Math.PI,cos=Math.cos,sin=Math.sin,abs=Math.abs,max=Math.max,sq=Math.sqrt;
const lam=mt('metal',0x464442,0x33302d,0x24170f,{m:1,r:.46,b:.9,vc:1}),velho=mt('forja',0x2c2621,0x211a15,0x2e180c,{m:.8,r:.6,b:1.2,vc:1}),courV=mt('couro',0x2c170d,0x1b0e08,0x0d0704,{r:.68,b:.9}),casca=mt('crosta',0x2a2018,0x1a130d,0x0c0805,{r:.92,b:1.4}),osso=mt('liso',0x8c7c5c,0x6c5c40,0x382c1c,{r:.7,b:.5}),corda=mt('pano',0x3c2e1c,0x281e12,0x140f08,{r:1,b:.9});
/* lâmina cheia como a do ícone: [largura, altura, grossura] */
const CHEIO={punhal:[1.3,1.06,1.2],misericordia:[1.25,1.04,1.15],seax:[1.2,1,1.1],gladio:[1.35,1,1.15],facao:[1.3,1,1.15],falcione:[1.3,1,1.15],espadaQuebrada:[1.3,1,1.15],clava:[1.12,1,1.12],machadinha:[1.12,1.04,1.12]};
const pau=mt('madeira',0x30261b,0x1f1811,0x0e0a07,{r:.84,b:1.2});
const arma=(id,n,f_,...z)=>{if(!V8.ARMAS[id])return;const f=CHEIO[id]?()=>G(f_(),[0,0,0],[0,0,0],CHEIO[id]):f_;V8.raros.MOD[id]={n,f};V8.armaria.troca(id,V8.raros.MOD[id],...z);};
/* guarda em cruz com bola na ponta; d: quanto os braços descem para a lâmina */
const guarda=(w,d,a,R=.75)=>[U([[-w,d,0],[-w*.45,d*.25,0],[0,0,0],[w*.45,d*.25,0],[w,d,0]],t=>R*(.8+.5*Math.pow(abs(t-.5)*2,3)+.5*max(0,1-abs(t-.5)*9)),a,{n:26,s:8}),rep(2,l=>S(R*1.35,a,[l?w:-w,d,0],[0,0,0],1,12)),folha([0,-1.3],espelha([0,-1.3],[[[1.6,-1]],[[1.9,.4]],[[1.1,1.5]],[[0,3.2]]])[1],{th:2.1,b:.4},a)];
/* cabeça maior que a de verdade, como no ícone: cresce a partir de y0 */
const cab=(y0,k,...L_)=>G(L_,[0,y0*(1-k),0],[0,0,0],k);
/* pomo em leque */
const leque=(y,w,h,a,th=2)=>folha([0,y-h],espelha([0,y-h],[[[w*.55,y-h*.93],[w,y-h*.62]],[[w*.5,y-h*.3]],[[.9,y]],[[0,y+.3]]])[1],{th,b:.45,eb:.6},a);
const veio=(len,z,a=M.claro)=>rep(2,l=>U([[0,1,(l?-1:1)*z],[0,len*.5,(l?-1:1)*z*.82],[0,len*.95,(l?-1:1)*z*.2]],t=>.28*(1-.6*t),a,{n:10,s:4}));
/* corda amarrada em X */
const xis=(y0,y1,R,a,k=.4,v=2)=>rep(2,l=>U(rep(v*8+1,(i,t)=>{const w=(l?1:-1)*t*v*PI*2;return[cos(w)*R,y0+(y1-y0)*t,sin(w)*R*.9];}),k,a,{n:v*26,s:5}));
/* galho: cabo torto com nós */
const galho=(y0,y1,R,a=pau,g=.5)=>U(rep(7,(k,t)=>[sin(k*2.3)*g,y0+(y1-y0)*t,cos(k*1.7)*g*.6]),t=>R*(1+.09*sin(t*23)+.06*sin(t*51+1)+(t<.03?.18:0)),a,{n:60,s:10,z:.9});

arma('punhal','Punhal',()=>[folha([0,0],espelha([0,0],[[[2.4,0]],['f',[2.5,7],[2,17],[1.1,25],[0,31]]])[1],{th:.95,fio:1,b:.3,nk:.2},lam),veio(27,.5),guarda(6.6,1.5,M.ferro),enr(1.25,1.1,-10.6,-1,8,courV),cinta(-10.6,1.15,1,M.ferro),
 folha([0,-15.6],espelha([0,-15.6],[[[1,-13.9]],[[2.9,-13.2]],[[1.7,-12.2]],[[1.2,-10.8]],[[0,-10.4]]])[1],{th:1.8,b:.4,eb:.5},M.ferro)]);
arma('misericordia','Misericórdia',()=>[folha([0,0],espelha([0,0],[[[.9,.2]],[[2.3,3.4]],['f',[1.9,13],[1.2,26],[0,37]]])[1],{th:1.5,fio:.9,b:.3},lam),veio(29,.76,lam),guarda(7.4,.9,M.ferro,.62),enr(1.1,1,-10.4,-1,8,M.couroN),[-1.6,-10.2].map(y=>cinta(y,1.1,.9,M.ferro)),leque(-10.4,2.3,4.4,M.ferro)]);
arma('seax','Seax',()=>[folha([1.8,0],[['f',[2.7,8],[4,18],[4.5,26],[3.4,33],[.4,40]],[[-.5,35.4],[-2.2,30.4]],[[-2.3,20],[-1.8,8]],[[-1.8,0]],[[1.8,0]]],{th:.9,fio:1.5,b:.3,nk:.3},lam),
 X([[-2,1.4],[2.3,.2],[1.9,-2],[1.55,-6],[1.9,-10],[2.5,-13],[1,-15.2],[-1.5,-14.8],[-2.2,-12.6],[-1.6,-9],[-1.7,-4],[-2,-1]],2.5,M.madeira,[0,0,0],[0,0,0],1,{b:.6}),folha([-2.2,1.6],[[[2.5,.3]],[[2.3,-1.3]],[[-2.1,-.1]],[[-2.2,1.6]]],{th:2.9,b:.3},M.ferro),[-.9,-7,-13].map(y=>S(.5,M.claro,[0,y,0],[0,0,0],[1,1,2.9],8))]);
arma('gladio','Gládio',()=>[folha([0,0],espelha([0,0],[[[2.5,0]],['f',[2.1,10],[2.1,22],[2.6,33],[1.9,42],[0,50]]])[1],{th:1.1,fio:1.1,b:.3,nk:.25},lam),rep(2,l=>rep(2,k=>U([[k?.55:-.55,1,(l?-1:1)*.56],[k?.5:-.5,38,(l?-1:1)*.48]],.17,M.negro,{n:6,s:4}))),
 L([[0,-1.2],[2.4,-1.1],[3.6,-.3],[3.9,.6],[3.4,1.4],[0,1.6]],M.gBronze,[0,0,0],[0,0,0],[1.35,1,.62],{n:18}),enr(1.3,1.15,-9.8,-1,7,courV),[-3.6,-6.6].map(y=>cinta(y,1.25,.7,M.bronze)),cinta(-10,1.25,1.2,M.gBronze),leque(-10.2,3.2,4.6,M.gBronze,2.4)]);
arma('facao','Facão de mato',()=>[folha([1.8,0],[['f',[2.7,12],[4,26],[6,37],[5.2,43],[2.2,48.4],[-1.2,50.6]],[[-1.3,45]],[[-1.6,38],[-2.3,24],[-1.9,10]],[[-1.8,0]],[[1.8,0]]],{th:.8,fio:1.5,b:.3,nk:.5},velho),
 enr(1.75,1.6,-10.4,.6,7,M.trapoC,.86,.2),L([[0,-14.2],[1.5,-14],[2,-12.6],[1.8,-10.2],[0,-10]],courV,[0,0,0],[0,0,0],[1.1,1,.82],{n:12}),S(.42,M.claro,[.3,-12.4,0],[0,0,0],[1,1,4],8),
 U([[1.4,-1.5,0],[4.2,-3.4,.3],[5,-8.6,.4],[4.4,-14,.2],[2.6,-16.6,0],[.6,-14.6,0]],t=>.5+.1*sin(t*30),M.couro,{n:22,s:5})]);
arma('falcione','Falcione',()=>[folha([1.7,0],[['f',[2.3,14],[4.4,28],[7.6,41],[10,50]],['f',[9.2,57],[6.4,67]],[[5.8,61],[4.6,55.4]],[[3.2,53.6]],[[1.2,40],[-1.2,26],[-1.7,12]],[[-1.7,0]],[[1.7,0]]],{th:.95,fio:1.6,b:.3,nk:.4},lam),guarda(7.2,1,M.ferro),enr(1.35,1.2,-11.4,-1,8,courV),[-1.6,-6.2,-11.2].map(y=>cinta(y,1.25,.8,M.ferro)),
 folha([0,-16.4],espelha([0,-16.4],[[[2.3,-14]],[[1.5,-12.8]],[[1.2,-11.2]],[[0,-11]]])[1],{th:1.9,b:.4},M.ferro)]);
/* partiu no meio e alguém cravou a ponta de volta: no lugar da quebra só resta um miolo queimado */
arma('espadaQuebrada','Espada quebrada',()=>[folha([2.5,0],[['f',[2.3,6],[2.4,11]],[[1.3,12.6]],[[2.2,14.4]],[[.7,15.6]],[[1.5,17.4]],[[.8,19]],[[2.1,20.2]],[[1.4,21.6]],['f',[2.2,24],[1.9,33],[1.3,38]],[[.7,38.6]],[[.5,44.6]],[[-.5,41.5]],[[-.9,37.4]],[[-1.7,36.4]],['f',[-2,30],[-2.2,23]],[[-.9,21]],[[-1.6,19.4]],[[-.5,17.6]],[[-1.7,16.2]],[[-.8,14]],[[-2.3,12.8]],['f',[-2.4,6],[-2.5,0]],[[2.5,0]]],{th:1,fio:.9,b:.25,nk:.6},velho),
 U([[0,10,0],[.3,14,.1],[-.2,18,-.1],[.1,23,0]],t=>.95+.35*sin(t*24),M.negro,{n:16,s:6,z:.8}),rep(5,k=>esp(.4,1.8,M.negro,[(k%2?1:-1)*.9,12+k*2,0],[k%2?1:-1,.4,(k%3-1)*.5],4)),guarda(7.2,1.4,M.ferro),enr(1.35,1.2,-11,-1,7,courV),L([[0,-15.6],[1.9,-15.2],[2.5,-13.6],[1.6,-12],[1.3,-10.8]],M.ferro,[0,0,0],[0,0,0],[1,1,.8],{n:10})]);

arma('clava','Clava',()=>{const R=t=>(t<.06?2.9:2.3+4.4*Math.pow(t,1.5))*(1+.06*sin(t*40)+.05*sin(t*17+2));return[
 U([[0,-35,0],[.5,-20,0],[-.5,-4,.3],[.6,14,0],[0,32,0]],R,casca,{n:64,s:13,z:.94}),S(6.2,pau,[.05,31.4,0],[0,0,0],[1,.36,.94],16),rep(7,k=>{const w=k*.9;return U([[cos(w)*2,-20,sin(w)*1.9],[cos(w+.25)*4,4,sin(w+.25)*3.8],[cos(w+.1)*6.1,29,sin(w+.1)*5.7]],t=>.7*sin(PI*t)+.1,casca,{n:14,s:4});}),
 enr(2.6,2.5,-29,-17,7,M.trapoC,.92,.2),rep(15,k=>{const w=k*2.4,y=5+k*1.72,q=2.3+4.4*Math.pow((y+35)/67,1.5);return esp(1.1,4,M.ferro,[cos(w)*(q-.6),y,sin(w)*(q-.6)*.94],[cos(w),.28,sin(w)],5);})];});
arma('machadinha','Machadinha',()=>{const y=15;return[U([[0,-23,0],[.6,-14,0],[.1,0,0],[-.3,12,0],[0,22,0]],t=>(1.55+.12*sin(t*21))*(t<.1?1+.35*(1-t/.1):1),pau,{n:36,s:10,z:.84}),
 folha([-4.4,y-3.6],[[[-5.4,y+4.8]],[[-3.9,y+4.4],[1,y+4.6],[6,y+4.6],[10.4,y+7]],['f',[13.2,y+1],[13,y-6],[9.6,y-14]],[[7.6,y-7.4],[4.4,y-4.2]],[[1.6,y-3.4]],[[-4.4,y-3.6]]],{th:3,fio:1.9,b:.5,mo:[.5,.84],nk:.5},M.ferro),
 /* o nó gravado na face */rep(2,l=>{const z=(l?-1:1)*1.42;return[U([[3,y+1.8,z],[5.4,y+2.6,z],[6.4,y-.6,z],[3.8,y-1.8,z],[3,y+.2,z]],.22,M.claro,{f:1,n:22,s:4}),U([[6.2,y+1.4,z],[8.6,y+.6,z*.8],[8.4,y-3.4,z*.8],[6.2,y-3.2,z]],.2,M.claro,{f:1,n:20,s:4}),U([[-3.6,y+2.8,z],[-1.8,y+.4,z],[-3.4,y-2,z]],.22,M.claro,{n:10,s:4})];}),
 S(1.5,M.madeira,[0,y+6.6,0],[0,0,0],[1.1,.5,.95],12),enr(1.75,1.7,1.5,10.6,5,M.couro),xis(1.6,10.6,2.05,courV,.34,2),enr(1.75,1.7,-15,-7,6,courV)];});
arma('picareta','Picareta',()=>[galho(-43,31,2,M.madeira,.25),U([[0,-43,0],[0,-39,0]],t=>2.3-.5*t,M.madeira,{n:6,s:10}),
 U([[-27,19.5,0],[-20,26,0],[-10,31.4,0],[0,33,0]],t=>.3+2.5*Math.pow(t,.6),M.ferro,{n:26,s:6,z:.8}),folha([0,35],[[[7,33.6],[14,29],[20.6,20.6]],[[19.6,19.4]],[[10.6,24.4],[5.2,28.4],[0,29.8]],[[0,35]]],{th:3.4,b:.5,eb:.5,st:2},M.ferro),
 X([[-3,28.6],[3,28.6],[3.5,33],[2.5,36.4],[-2.5,36.4],[-3.5,33]],4.9,M.ferro,[0,0,0],[0,0,0],1,{b:.7}),S(1.9,M.madeira,[0,36.4,0],[0,0,0],[1,.5,.9],10),enr(2,1.95,14,27,6,M.couroN),[13.6,27.6].map(y=>cinta(y,2,1.4,M.ferro)),rep(2,l=>S(.6,M.claro,[0,32.4,(l?-1:1)*2.5],[0,0,0],[1,1,.6],8)),enr(2,1.95,-34,-22,7,M.couro)],-28,[-14,2]);
arma('pa','Pá de coveiro',()=>[galho(-46,36,1.85,pau,.3),
 /* punho em D */rep(2,l=>U([[0,-44,0],[(l?1:-1)*2.4,-48,0],[(l?1:-1)*5,-52,0],[(l?1:-1)*5.2,-57,0]],t=>1.25-.2*t,M.madeira,{n:14,s:7})),U([[-6,-57.4,0],[0,-57.8,0],[6,-57.4,0]],t=>1.35+.2*sin(PI*t),courV,{n:10,s:9}),cinta(-43.6,1.7,2.4,M.ferro),
 cab(30,1.25,folha([0,34],espelha([0,34],[[[3.2,34.4]],[[9.2,36.4],[11.4,39]],[[11.2,46],[10.2,54]],['f',[7.6,60],[3.4,65.4],[0,67]]])[1],{th:.9,fio:1.2,b:.4,mo:[.9,.7],nk:.5,st:2.4},velho),L([[1.9,20],[2.1,21],[2,32],[2.3,37],[1.6,44],[.2,53]],M.ferro,[0,0,.1],[0,0,0],[1,1,.7],{n:12})),[22,30].map(y=>S(.5,M.claro,[0,y,1.5],[0,0,0],1,8))]);

arma('lanca','Lança',()=>[galho(-90,76,1.85,pau,.35),cab(74,1.4,folha([0,80],espelha([0,80],[[[1,80]],[[1.2,82.6]],[[3.9,85.2]],['f',[3.5,94],[2.1,106],[0,117]]])[1],{th:1.3,fio:1.1,b:.35,nk:.25,st:2},lam),U([[0,78,0],[0,96,0],[0,114,0]],t=>1.05*(1-t*.85),M.claro,{n:8,s:4}),
 L([[1.9,69],[2.1,70],[1.7,76],[1.5,81],[1.2,84]],M.ferro,[0,0,0],[0,0,0],1,{n:10})),enr(2.3,2.2,52,67,8,corda),xis(52,67,2.6,M.couro,.32,2)]);
arma('arpao','Arpão',()=>{const X_=[-10.6,-5.4,0,5.4,10.6],T=[101,109,116,109,101];return[galho(-82,68,2,pau,.6),
 cab(66,1.25,U([[-10.6,79,0],[-8,73.4,0],[0,70.6,0],[8,73.4,0],[10.6,79,0]],t=>1.25+.15*sin(t*30),M.ferro,{n:30,s:7}),X_.map((x,i)=>{const y0=abs(x)>8?78:abs(x)>3?73:69,f=x*.18;return[U([[x,y0,0],[x+f*.4,(y0+T[i])/2,0],[x+f,T[i],0]],t=>.72*(1-.35*t),lam,{n:8,s:6}),esp(1.25,7,lam,[x+f*.92,T[i]-3.5,0],[x*.012,1,0],4),rep(2,l=>esp(.55,4.6,lam,[x+f*.94,T[i]-1.5,0],[l?.62:-.62,-1,0],4)),abs(x)<8?rep(2,l=>esp(.5,3.8,lam,[x+f*.6,T[i]-14,0],[l?.6:-.6,-1,0],4)):0];}),
 L([[2,60],[2.3,61],[2,67],[2.7,70],[1.6,74]],M.ferro,[0,0,0],[0,0,0],1,{n:10})),enr(2.6,2.5,44,59,7,corda,.9,.24),xis(45,58,3,corda,.42,2),enr(2.5,2.4,-34,-27,4,corda,.9,.24),
 U([[2,50,0],[6.6,40,.6],[9.4,20,1],[8.6,-2,.8],[4.6,-20,.4],[1.8,-30,0]],t=>.75+.1*sin(t*90),corda,{n:46,s:5})];});
arma('voulge','Voulge',()=>[galho(-90,70,1.95,pau,.4),cab(66,1.35,folha([0,76],espelha([0,76],[[[1.2,76]],[[2.9,81]],['f',[2.4,90],[1.3,101],[0,110]]])[1],{th:1.5,fio:.9,b:.35,st:2},lam),
 folha([1,77],[[[6,76],[11,79.4],[13.6,83.6]],['f',[18,77],[18.6,68],[15.6,58],[9.6,49.6]],[[10.2,57],[7.4,64],[4.6,67.4]],[[1,68]],[[1,77]]],{th:1.9,fio:1.9,b:.4,mo:[.5,.8],nk:.5,st:2},M.ferro),
 folha([-1,76],[[[-7,77.4],[-15.6,81]],[[-9,73.4],[-5,70.6]],[[-1,69.4]],[[-1,76]]],{th:1.7,b:.4,eb:.4},M.ferro),X([[-2.4,64],[2.4,64],[2.9,72],[2.2,79],[-2.2,79],[-2.9,72]],4,M.ferro,[0,0,0],[0,0,0],1,{b:.6}),S(.9,M.claro,[0,72.4,0],[0,0,0],[1,1,2.5],8),L([[1.9,54],[2.2,55],[1.9,62],[2.3,64]],M.ferro,[0,0,0],[0,0,0],1,{n:10})),
 enr(2.5,2.4,32,48,8,corda,.9,.22),xis(32,48,2.9,M.couro,.36,2),pende([1.7,40,0],.3,trapo(26,4,M.trapoC,.2,1.8))]);
/* a lâmina sai do cabo para o lado do fio, como no ícone: foice inteira, não endireitada */
arma('foiceGuerra','Foice de guerra',()=>{const P=[[1,72],[9,78.4],[21,80.6],[34,76.4],[44,67.4],[50,56]],w=t=>t<.08?3+t*26:5.4*Math.pow(max(0,1-t),.62)+.1;return[galho(-82,76,1.95,M.madeira,.3),
 fita(P,w,t=>w(t)*.9,{th:1.3,fio:1.4,b:.4,mo:[.5,.75],nk:.5,n:16,fi:1,af:lam},velho),rep(5,k=>esp(.7,3,M.ferro,[-.8-k*.3,66+k*2.8,0],[-1,(k-2)*.28,0],4)),X([[-2.6,64],[2.6,64],[3.4,70],[4.4,76],[1.6,79.6],[-2.6,78.4],[-3,71]],4,M.ferro,[0,0,0],[0,0,0],1,{b:.6}),rep(2,l=>S(.7,M.claro,[.3,72,(l?-1:1)*2],[0,0,0],[1,1,.6],8)),
 [52,60].map(y=>cinta(y,2.2,2.2,M.ferro)),enr(2.3,2.2,-62,-28,15,courV),cinta(-26.6,2.25,2.4,M.ferro),L([[0,-85],[1.9,-84.6],[2.1,-80],[1.8,-74]],M.ferro,[0,0,0],[0,0,0],1,{n:10})];});
arma('bordao','Bordão',()=>[galho(-88,58,2.15,pau,.9),
 U([[0,54,0],[-1.6,62,.3],[-4.4,72,0],[-5.4,82,-.3],[-2.6,91,0],[4,94.6,.3],[10,91,0],[12.2,84,0]],t=>2.9*(1-.42*t)+.34*sin(t*33),pau,{n:56,s:9}),U([[-.6,58,1],[2.6,66,1.2],[3.4,73,.4],[8.4,76,0]],t=>1.7*(1-.5*t)+.2*sin(t*25),pau,{n:22,s:7}),
 [[-3,92,-.5,1],[2,94.8,.2,1],[11,90,1,.5],[-5.6,80,-1,.3],[12,84,.5,-.9]].map(([x,y,a,b])=>esp(1.3,6,pau,[x,y,0],[a,b,.1],5)),
 O(4.3,.42,velho,[8.6,80.6,0],[.1,.35,0]),pende([8.6,76.4,0],.1,rep(5,k=>S(.75,velho,[0,-1.4-k*1.7,0],[0,0,0],1,8)),L([[0,-4.6],[1.3,-3.6],[1.6,-1.6],[.5,0]],osso,[0,-10,0],[0,0,0],1,{n:8})),
 enr(2.9,2.7,38,54,8,corda,.9,.24),xis(39,53,3.3,corda,.42,2),pende([1.9,44,0],.35,trapo(28,5,M.trapoC,.28,1.9))]);

arma('arco','Arco de caça',()=>{const P=rep(19,(i,t)=>{const y=(t-.5)*2,a=abs(y);return[-17*(1-Math.pow(a,2.1))+2.6*Math.exp(-a*a*50)+3*Math.pow(a,10),y*55,0];}),pt=new THREE.CatmullRomCurve3(P.map(v=>new THREE.Vector3(...v))),pd=(a,b,n=5)=>rep(n,(i,t)=>pt.getPoint(a+(b-a)*t).toArray());return[
 U(P,t=>2.5*(.36+.68*Math.pow(sin(PI*t),.7))+.09*sin(t*70),pau,{n:84,z:.78,s:10}),U(pd(.43,.57,7),t=>2.7+.22*sin(t*34),M.couro,{n:28,z:.9,s:9}),[.16,.25,.34,.66,.75,.84].map(t=>U(pd(t-.014,t+.014,3),u=>2.35-abs(t-.5)*1.5+.18*sin(u*20),corda,{n:10,z:.88,s:8})),
 rep(2,l=>{const d=l?-1:1;return[U([[1.4,d*51,0],[3,d*55,0],[2.4,d*59,0]],t=>1.35*(1-t*.5),courV,{n:10,s:7}),esp(.5,2.4,pau,[-11,d*26,0],[-1,d*.5,0],4)];})];});
arma('bestaLeve','Besta leve',()=>[X([[-2,34],[2,34],[2.4,18],[2.3,0],[2.9,-12],[2.5,-22],[3.2,-32],[4.8,-43],[-4.8,-43],[-3.2,-32],[-2.5,-22],[-2.9,-12],[-2.3,0],[-2.4,18]],5,M.madeira,[0,0,0],[0,0,0],1,{b:1,c:1}),U([[0,-28,0],[0,-36,-1.6],[0,-43,-4]],t=>3.2+1.5*t,M.madeira,{n:12,s:10}),B(8.6,1.3,7,M.ferro,[0,-43.6,-2],[0,0,0],1,.3),
 rep(2,l=>U([[(l?-1:1)*1.1,-9,2.8],[(l?-1:1)*1.1,33,2.8]],.42,M.couroN,{k:0,n:6,s:4})),
 rep(2,l=>{const d=l?-1:1;return[U([[0,29,0],[d*9,31,0],[d*20,28,0],[d*28,20.6,0],[d*33,11,0],[d*35.4,8.4,0]],t=>2.1*(1-.5*t)+.12*sin(t*44),pau,{n:34,s:8,z:.85}),U([[d*32.6,11.6,0],[d*35.8,8,0]],1.05,M.ferro,{n:5,s:7})];}),
 U([[-34.6,9,.6],[0,-4,2.9],[34.6,9,.6]],.28,M.trapoC,{k:0,n:20,s:4}),xis(25,32,3,corda,.42,2),C(1.5,1.5,2.2,osso,[0,-4.6,2.9]),
 /* estribo na frente e gatilho embaixo */folha([-2.6,31],[[[2.6,31]],[[3,36]],[[1.2,38]],[[-1.2,38]],[[-3,36]],[[-2.6,31]]],{th:6,b:.5},M.ferro),U([[-2.2,37,0],[-3.4,42,0],[0,45.4,0],[3.4,42,0],[2.2,37,0]],.6,M.ferro,{n:20,s:6}),U([[0,-10,-2.6],[0,-13,-5.6],[0,-19,-6],[0,-22,-4.8]],.5,M.ferro,{n:12,s:5})]);

/* ================= ESCUDOS ================= */
const LV=V8.armaria.LIVRO,esc=(n,f)=>{if(LV[n])LV[n]=Object.assign({},LV[n],{f});else console.warn('escudo sem nome',n);};
const tab=mt('madeira',0x1d1712,0x110d0a,0x2e2417,{r:.84,b:1.3}),tabC=mt('madeira',0x261d15,0x16100b,0x0b0806,{r:.84,b:1.3}),chapa=mt('crosta',0x2c261b,0x1d1811,0x0d0a06,{m:.45,r:.52,b:.55}),branco=mt('tinta',0x6c6350,0x4c4434,0x1c1812,{r:.85,b:.6});
const fer=mt('forja',0x1c1916,0x141110,0x2c170c,{m:.85,r:.46,b:1.3,vc:1}),cravo=mt('forja',0x3a342c,0x28231e,0x2c180d,{m:.85,r:.42,b:.6,vc:1}),ocre=mt('madeira',0x33291c,0x241c13,0x120d08,{r:.92,b:1.2}),crua=mt('madeira',0x3e3427,0x2b2319,0x150f0a,{r:.95,b:1.2}),fundo=mt('liso',0x080605,0x0c0907,0x050403,{r:1,b:.2}),R_=B_.r;
/* lasca: o uso arrancou a tinta ou a casca; d(): onde, z(x,y): altura da face */
const lasca=(n,d,z,ms,t=2.4)=>rep(n,i=>{const[x,y]=d(i),k=t*R_(.25,.8),al=R_(1,2.6),g=R_(-.35,.35);return X(rep(5,(j,u)=>{const w=j/5*PI*2;return[cos(w)*k*R_(.3,1),sin(w)*k*al*R_(.5,1)];}),.1,ms[i%ms.length],[x,y,z(x,y)],[0,0,g],1,{b:0});});
/* risco fundo de lâmina */
const talho=(n,d,z,l=9)=>rep(n,i=>{const[x,y]=d(i),k=l*R_(.5,1.2);return X([[-k/2,0],[-k*.1,.28],[k/2,.05],[k*.05,-.26]],.18,fundo,[x,y,z(x,y)+.02],[0,0,R_(-1.1,1.1)],1,{b:0});});
V8.raros.fe.lasca=lasca;V8.raros.fe.talho=talho;V8.raros.fe.desgaste={ocre,crua,fundo,fer,cravo};
const anel=(r0,r1,z,h,a,n=84)=>L([[r0,-.3],[r0+.15,h],[r1-.3,h],[r1,h*.6],[r1,-.3]],a,[0,0,z],[PI/2,0,0],1,{n});
const cravos=(R,n,z,a=cravo,s=.6,f=0)=>rep(n,i=>S(s,a,[cos(f+i*2*PI/n)*R,sin(f+i*2*PI/n)*R,z],[0,0,0],[1,1,.75],7));
/* umbo alto, com aba rebitada */
const umbo=(R,h,z,a=fer)=>L([[R,0],[R,.6],[R*.96,.9],[R*.74,1.05],[R*.70,h*.3],[R*.66,h*.52],[R*.52,h*.8],[R*.3,h*.95],[.001,h]],a,[0,0,z],[PI/2,0,0],1,{n:58});
const polar=(r0,r1)=>()=>{const w=R_(6.283),q=sq(R_(r0*r0,r1*r1));return[cos(w)*q,sin(w)*q];};
const alca=(h,z)=>[B(3,h,1.1,M.madeira,[0,0,z],[0,0,0],1,.3),B(12,2.6,.5,M.couro,[0,h*.28,z-.5],[0,0,0],1,.1)];
/* barriga do escudo redondo, e fatias de madeira que vão do umbo ao aro */
const pano=(R,h)=>(x,y)=>h*(1-(x*x+y*y)/(R*R));
esc('Redondo com umbo',()=>{const R=41,z=pano(R,4.4),q=r=>z(r,0),N=11;return[L([[R,-.9],[R*.6,q(R*.6)-1.2],[.001,q(0)-1.2]],tabC,[0,0,0],[PI/2,0,0],1,{n:60}),L([[R,-.4],[R*.75,q(R*.75)-.4],[R*.4,q(R*.4)-.4],[6,q(6)-.4]],fundo,[0,0,0],[PI/2,0,0],1,{n:60}),
 rep(N,i=>{const a0=i*2*PI/N+.012,a1=(i+1)*2*PI/N-.012,d=(i*7%3-1)*.13;return F((u,v)=>{const r=10+20.6*v,w=a0+(a1-a0)*u;return[cos(w)*r,sin(w)*r,q(r)+d];},i%3?tab:tabC,8,8);}),
 /* faixa larga ocre, gasta, entre dois fios de ferro */F((u,v)=>{const r=30.4+7.4*v,w=u*PI*2;return[cos(w)*r,sin(w)*r,q(r)+.5+.10*sin(w*23)+.25*sin(v*PI)];},chapa,130,8),anel(29.8,31,q(30.4),1,fer),anel(37.2,38.3,q(37.8),1,fer),anel(38.3,42.2,-.4,1.9,fer),
 umbo(12,9,q(6)-.7),cravos(10.4,10,q(10)+.9),cravos(40.2,28,1.75),cravos(34,8,q(34)+.8,cravo,.7,.2),lasca(34,polar(13,29),(x,y)=>z(x,y)+.12,[ocre,crua],1.7),lasca(22,polar(32,36.5),(x,y)=>z(x,y)+.75,[crua,ocre],1.1),talho(7,polar(15,34),(x,y)=>z(x,y)+.5,10),alca(64,-1.5)];});
esc('Broquel',()=>{const R=15.6,z=pano(R,4),q=r=>z(r,0);return[L([[14,q(14)],[11,q(11)],[7.5,q(7.5)],[4,q(4)]],chapa,[0,0,0],[PI/2,0,0],1,{n:76}),L([[15.4,-.5],[10,1.4],[.001,2.6]],M.couro,[0,0,0],[PI/2,0,0],1,{n:60}),anel(13.6,16.2,-.2,1.15,fer,76),anel(12.9,13.6,q(13.2)-.1,.55,fer,76),
 umbo(5.6,7.2,q(5)-.5),rep(4,i=>esp(.5,1.7,fer,[cos(i*PI/2)*5.5,sin(i*PI/2)*5.5,q(5.5)+.1],[cos(i*PI/2),sin(i*PI/2),.1],4)),cravos(4.9,8,q(5)+.5,cravo,.32,.39),cravos(14.9,20,.98,cravo,.34),lasca(30,polar(6.6,12),(x,y)=>z(x,y)+.03,[ocre,ocre,crua],.75),talho(7,polar(6.6,11),(x,y)=>z(x,y)+.03,4.2),B(2.4,24,.8,M.madeira,[0,0,-.7],[0,0,0],1,.2)];});
esc('Pavês de besteiro',()=>{/* escudo de ponta, tábuas abauladas, aro chato e a espada pálida, descascada */const W=33,top=x=>62+2.4*(1-Math.pow(x/W,2)),pe=x=>{const q=Math.min(1,abs(x)/W);return 4-68*Math.pow(1-q,.56);},z=x=>4.4*(1-Math.pow(x/W,2));
 const lar=[0,.13,.29,.43,.58,.71,.87,1],tiras=rep(7,i=>{const x0=-W+2*W*lar[i]+.16,x1=-W+2*W*lar[i+1]-.16,d=(i*5%3-1)*.14;return F((u,v)=>{const x=x0+(x1-x0)*u,y=pe(x)+(top(x)-pe(x))*v;return[x,y,z(x)+.9+d];},i%2?tab:tabC,10,12);});
 const volta=[...rep(9,(i,t)=>{const x=-W+2*W*t;return[x,top(x)];}),...rep(25,(i,t)=>{const x=W*cos(PI*t);return[x,pe(x)];}).slice(1,-1)],n=volta.length,dn=volta.map(([x,y])=>{const c=Math.hypot(x/W,(y-6)/58)||1;return[x*(1-4.2/W/c*Math.min(1,abs(x)/W*1.6)),y-(y>50?3.8:y<4?-4.2*Math.pow(1-abs(x)/W,.35)*1.25:0)];});
 return[F((u,v)=>{const x=-W+2*W*u;return[x,pe(x)+(top(x)-pe(x))*v,z(x)-.9];},tabC,30,10),F((u,v)=>{const x=-W+2*W*u;return[x,pe(x)+(top(x)-pe(x))*v,z(x)+.55];},fundo,30,8),tiras,
  /* aro: fita chata que acompanha a borda, com quina para fora */F((u,v)=>{const k=u*n,i=Math.floor(k)%n,j=(i+1)%n,f=k-Math.floor(k),o=[0,1].map(c=>volta[i][c]+(volta[j][c]-volta[i][c])*f),m_=[0,1].map(c=>dn[i][c]+(dn[j][c]-dn[i][c])*f),t=v<.25?[0,-.9]:v<.5?[0,2]:v<.85?[.9,2]:[1,.9],x=o[0]+(m_[0]-o[0])*t[0],y=o[1]+(m_[1]-o[1])*t[0];return[x,y,z(Math.max(-W,Math.min(W,x)))+t[1]];},fer,n*2.4,11),
  volta.map(([x,y],i)=>S(.62,cravo,[(x+dn[i][0])/2,(y+dn[i][1])/2,z((x+dn[i][0])/2)+2],[0,0,0],[1,1,.75],7)),X([[-2.6,64.6],[2.6,64.6],[2.2,53],[0,49],[-2.2,53]],1,fer,[0,0,z(0)+2.2],[0,0,0],1,{b:.2}),[61,55].map(y=>S(.7,cravo,[0,y,z(0)+2.9],[0,0,0],1,7)),
  folha([0,-37],espelha([0,-37],[[[1.1,-29]],[[.9,-21]],[[2,-8],[1.7,4]],[[2.4,13.4]],[[7,12.6]],[[9.4,14.2]],[[12.6,12.8]],[[11,16.4]],[[12,19.4]],[[7.6,18]],[[2.3,18.8]],[[1.5,27]],[[3.8,31.4]],[[1.7,33.6]],[[1,38.4]],[[0,37.2]]])[1],{th:.3,b:.08,st:4},branco,[0,2,z(0)+1.12]),
  lasca(7,()=>[R_(-1.6,1.6),R_(-30,34)],()=>z(0)+1.32,[tab,tabC],1),lasca(38,()=>{const x=R_(-26,26);return[x,R_(pe(x)+10,54)];},x=>z(x)+1.08,[ocre,crua],1.8),talho(8,()=>[R_(-22,22),R_(-20,50)],x=>z(x)+1.1,11),alca(84,1.4)];});
esc('Tampa de barril',()=>{const R=28.2,lar=[0,.11,.27,.39,.55,.68,.85,1],h=x=>sq(max(0,R*R-x*x));return[L([[R,-1.2],[.001,-1.2]],tabC,[0,0,0],[PI/2,0,0],1,{n:60}),L([[R,.2],[.001,.2]],fundo,[0,0,0],[PI/2,0,0],1,{n:60}),
 rep(7,i=>{const x0=-R+2*R*lar[i]+.2,x1=-R+2*R*lar[i+1]-.2,k=8,a=rep(k+1,(j,t)=>x0+(x1-x0)*t);return X([...a.map(x=>[x,h(x)]),...a.slice().reverse().map(x=>[x,-h(x)])],1.7,[tabC,tab,ocre,tabC,tab,ocre,tab][i],[0,0,.3+(i%3)*.22],[0,0,0],1,{b:.3});}),
 anel(25.4,29.6,-.9,2.9,fer,76),B(4.6,54,.8,fer,[0,0,1.95],[0,0,.03],1,.15),rep(2,l=>X([[-3.4,0],[3.4,0],[2.9,5],[1,6.6],[-1,6.6],[-2.9,5]],1.1,fer,[0,(l?-1:1)*29.4,2.1],[0,0,l?0:PI],1,{b:.2})),
 [.6,.6+PI,-.72].map((a,i)=>B(19,i>1?1.5:2.5,.7,fer,[cos(a)*16.6,sin(a)*16.6,1.85],[0,0,a],1,.12)),[.6,.6+PI].map(a=>[12,18,23.4].map(r=>S(.5,cravo,[cos(a)*r,sin(a)*r,2.3],[0,0,0],[1,1,.75],7))),umbo(6.8,6.6,2),cravos(5.8,8,2.9,cravo,.42),cravos(27.4,22,2,cravo,.6,.1),rep(8,i=>S(.6,cravo,[0,(i<4?-1:1)*(9.4+(i%4)*4.4),2.45],[0,0,0],[1,1,.75],7)),
 lasca(34,polar(8,23.5),()=>1.5,[ocre,crua,ocre],1.3),talho(9,polar(9,22),()=>1.55,8),alca(40,-1.7)];});
}
