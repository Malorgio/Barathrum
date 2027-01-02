/* ---------- AS ARMAS DE DUAS MÃOS, REDESENHADAS ----------
   Felipe (02/01/2027): "achei as armas mal modeladas"; "texturas mais bem resolvidas e modelos mais limpos".
   Desenhadas em centímetros no tamanho em que aparecem no corpo de 2,07 m. Regras: o contorno do ícone manda; cabeça
   em cunha, grossa no olho e fina no fio; um fio só, claro e contínuo; superfície lisa onde o ícone é liso;
   enfeite só o que se lê de longe. A mão fecha num cabo de 3,4 a 4,4 cm. */
if(V8.raros&&V8.raros.fe){
const{G,L,S,X,B,U,F,rep,haste}=V8.banca,{mt,gv,M,folha,espelha,fita,pende,trapo,pena,enr,esp,corrente}=V8.raros.fe,PI=Math.PI,cos=Math.cos,sin=Math.sin,abs=Math.abs,min=Math.min,max=Math.max;
const arma=(id,n,f,...z)=>{if(!V8.ARMAS[id])return;V8.raros.MOD[id]={n,f};V8.armaria.troca(id,V8.raros.MOD[id],...z);};
/* cores do ícone, sem clarear: metal escuro e fosco, um fio claro */
const c_=V8.banca.mt,g_=(a,b,c,o={})=>c_('gravado',a,b,c,{m:1,r:.5,b:1.1,vc:1,...o});
const aco=c_('metal',0x3a3a3b,0x2a2928,0x17110e,{m:.8,r:.52,b:.5,vc:1}),gAco=g_(0x343436,0x262526,0x0b0908,{m:.8}),fio=c_('metal',0x6e6c69,0x54504b,0x2c211a,{m:.9,r:.42,b:.35,vc:1}),
 ferro=c_('forja',0x1d1917,0x14110f,0x1e0f09,{m:.8,r:.58,b:.8,vc:1}),gFerro=g_(0x2c2521,0x1f1a17,0x080605,{m:.8,r:.56}),negro=c_('crosta',0x0a0a0c,0x060607,0x120f0e,{r:.50,b:.9,m:.3}),osso=c_('crosta',0x100f10,0x080809,0x1a1614,{r:.50,b:1.2,m:.3}),
 freixo=c_('madeira',0x4c3520,0x2e2013,0x150d07,{r:.82,b:1.1}),escura=c_('madeira',0x35251a,0x20160f,0x0d0806,{r:.80,b:1.1}),couro=c_('couro',0x2c1b10,0x1b1109,0x0a0604,{r:.74,b:1}),bronze=g_(0x372c1f,0x261e15,0x0f0a06,{m:.8,r:.54});
/* cabo oval que afina no meio e abre no pé */
const GR=1.13,pau=(y0,y1,R_,a)=>{const R=R_*GR;return L([[R*.96,y0],[R*1.10,y0+4],[R*1.02,y0+(y1-y0)*.3],[R*.96,y0+(y1-y0)*.62],[R*1.06,y1]],a,[0,0,0],[0,0,0],[1,1,.86],{n:46,c:34});};
const roda=(P,a,n=46,z=.9)=>L(P,a,[0,0,0],[0,0,0],[1,1,z],{n});
/* anel de metal com friso */
const anel=(y,R_,h,a=ferro,R=R_*GR)=>roda([[R-.2,y-h/2],[R+.35,y-h/2],[R+.5,y-h*.3],[R+.25,y-h*.16],[R+.25,y+h*.16],[R+.5,y+h*.3],[R+.35,y+h/2],[R-.2,y+h/2]],a);
/* couro em tira larga e sobreposta, com cordão cruzado por cima e as pontas arrematadas */
const punho=(y0,y1,R_,a=couro,x=1,R=R_*GR)=>[enr(R,R,y0,y1,(y1-y0)/3.1,a,.88,.26),rep(x?2:0,l=>U(rep(25,(k,t)=>{const w=(l?1:-1)*t*PI*2*(y1-y0)/13;return[cos(w)*(R+.22),y0+(y1-y0)*t,sin(w)*(R+.22)*.9];}),.36,M.couroN,{n:130,s:12})),[y0,y1].map(y=>roda([[R-.1,y-.7],[R+.45,y-.5],[R+.55,y],[R+.45,y+.5],[R-.1,y+.7]],M.couroN))];
/* gume: cunha do olho ao fio. x0: onde o fio começa a afinar */
const cunha=(X0,X1,g=.34)=>x=>1-(1-g)*max(0,min(1,(abs(x)-X0)/(X1-X0)));
const gume=(i,T,th,o,a)=>folha(i,T,{th,fio:2.6,b:.55,eb:.62,st:1.2,mo:[.7,.80],af:fio,...o},a);
/* olho da cabeça: bloco de quinas quebradas em volta do cabo */
const olho=(y0,y1,w,d,a)=>L([[w*.90,y0],[w,y0+1],[w,y1-1],[w*.90,y1]],a,[0,0,0],[0,PI/8,0],[1.08,1,d/w*1.08],{n:8});
/* tala de ferro que desce pelo cabo, com rebite */
const tala=(y0,y1,R_,a,R=R_*GR)=>rep(2,l=>{const z=(l?-1:1)*R*.86;return[folha([0,y0],[[[1,y0+3]],[[1.1,y1]],[[-1.1,y1]],[[-1,y0+3]],[[0,y0]]],{th:.9,b:.25},a,[0,0,z]),[y0+5,(y0+y1)/2+2].map(y=>S(.5,fio,[0,y,z+(l?-.45:.45)],[0,0,0],[1,1,.6],14))];});

/* Machado de duas mãos: lâmina barbada, dente no alto, garra curta atrás */
arma('casteloMachado','Carnath',()=>{const y=72;return[pau(-62,y+9,1.9,freixo),
 gume([1.5,y-7],[[[7,y-8],[12.5,y-12],[15.5,y-20],[15.6,y-28]],[[19.6,y-31]],['f',[27,y-19],[30.5,y-3],[28.6,y+13],[21.5,y+27]],[[17.4,y+16.5]],[[18.6,y+14.5]],[[12.5,y+9.4],[7,y+7.6],[1.5,y+8]],[[1.5,y-7]]],5,{hz:cunha(3,26)},bronze),
 folha([-1.5,y-6],[[[-1.5,y+6.5]],[[-6,y+5.6],[-10,y+7.6]],[[-9,y+3]],[[-15.5,y+.6]],[[-9,y-1.6]],[[-10.4,y-6.4]],[[-5.6,y-4.4],[-1.5,y-6]]],{th:5,b:.6,eb:.5,hz:cunha(3,15,.25)},ferro),
 olho(y-9,y+9,3.4,3.4,gFerro),roda([[2.9,y+8.4],[3.5,y+9.4],[3.1,y+10.6],[1.9,y+12],[1.1,y+15],[0,y+18.4]],ferro),tala(y-30,y-8,2,ferro),anel(y-10,2.5,2.4),anel(y-31,2.1,1.8),
 punho(-56,-20,2.02),roda([[0,-70],[1.8,-69.4],[3,-67],[3.1,-64.6],[2.2,-62],[2.5,-61],[2.1,-60]],gFerro)];},-34,[-14,16]);

/* Machado dinamarquês: meia-lua enorme, lavrada, e bico de ave atrás */
arma('machadoDanes','Machado dinamarquês',()=>{const y=80;return[pau(-72,y+9,1.8,freixo),
 gume([1.5,y-6],[[[8,y-7.4],[13.4,y-13],[14.6,y-23],[10.6,y-36]],[[12.8,y-41]],['f',[26.5,y-32],[36,y-13],[36.4,y+6],[27.5,y+25]],[[20,y+13],[12,y+7.2],[1.5,y+7]],[[1.5,y-6]]],4.4,{hz:cunha(3,32),mo:[.9,.78]},gAco),
 folha([-1.5,y+7],[[[-8,y+8.6],[-17,y+11.6],[-30,y+8]],[[-20,y+4.4],[-13.4,y-1]],[[-13.8,y-6.6]],[[-8.6,y-3.6],[-1.5,y-7]],[[-1.5,y+7]]],{th:4.6,b:.6,eb:.5,mo:[.6,.84],am:aco,hz:cunha(3,30,.16)},gAco),
 olho(y-8,y+8,3.1,3.1,gAco),roda([[1.9,y+7],[2.5,y+8],[2.5,y+11],[1.9,y+11.6],[0,y+11.8]],freixo),tala(y-32,y-7,1.9,gAco),anel(y-9,2.3,2,aco),
 punho(-66,-28,1.92),punho(4,26,1.86),anel(2,1.95,1.8),anel(28,1.95,1.8),pende([2,24,0],.2,pena(25,-.20,M.pena,2.7),pena(20,.26,M.pena,2.3,.06)),pende([2.2,y-12,0],.25,U([[0,0,0],[1.2,-13,0],[-.3,-25,0],[1,-33,0]],t=>.55-.25*t,M.couroN,{n:26,s:14})),
 roda([[0,-78],[1.9,-77],[2.7,-74.6],[2.2,-72],[1.9,-71]],gFerro)];},-34,[-12,20]);

/* Martelo de guerra: bloco maciço cintado, face lisa, bico comprido atrás */
arma('marteloGuerra','Martelo de guerra',()=>{const y=47,bl=(x,w,h,d,a,b=.7)=>X([[-h/2,-d/2],[h/2,-d/2],[h/2,d/2],[-h/2,d/2]],w,a,[x,y,0],[PI/2,PI/2,0],1,{b});return[pau(-66,y+5,2.05,escura),
 bl(0,19,14.6,13,ferro,.9),[1,-1].map(l=>X([[-7.2,-5],[7.2,-5],[7.2,5],[-7.2,5]],.9,gFerro,[0,y,l*6.6],[0,0,0],1,{b:.3})),bl(8.6,2.6,16.6,15,aco,.5),bl(-8.6,2.6,16.6,15,aco,.5),bl(13,6.4,15,13.4,ferro,.9),bl(17.6,3.4,16.8,15.2,aco,1),
 [[8.6,0],[-8.6,0]].map(([x])=>[1,-1].map(l=>[-5.6,0,5.6].map(q=>S(.75,fio,[x,y+q,l*7.6],[0,0,0],[1,1,.6],14)))),
 folha([-9.5,y-6.4],[[[-9.5,y+6.6]],[[-19,y+6.2],[-29,y+2.4],[-38,y-5.5]],[[-28,y-3.4],[-18,y-4.8],[-9.5,y-6.4]]],{th:11.5,b:1,eb:.42,st:1.6,hz:x=>max(.06,1-(abs(x)-9.5)/29)},ferro),
 roda([[3.4,y+7],[3.8,y+8.4],[2.6,y+9.6],[1.5,y+10.4],[0,y+15]],ferro,46,1),roda([[2.2,y-15],[3.3,y-14],[3,y-11],[4,y-8.6],[3.8,y-7]],gFerro,46,1),
 pende([3.2,y-12,0],.1,corrente(13,1.5,aco)),punho(-60,-32,2.16),punho(-26,2,2.12,couro,0),[-62,-29,5,18].map(q=>anel(q,2.25,3,gFerro)),
 L([[0,-75],[2.2,-73.6],[4.2,-69],[3.2,-66.4],[3.8,-64.8],[2.4,-63]],ferro,[0,0,0],[0,0,0],[1,1,1],{n:8})];},-38,[-16,10]);

/* Machado de guerra: duas folhas desiguais, ponta no alto */
arma('machado','Machado de guerra',()=>{const y=40;return[pau(-48,y+7,1.9,escura),
 gume([1.5,y-6],[[[7,y-7],[11.4,y-11.6],[13,y-19]],[[16.6,y-21]],['f',[22.4,y-9],[23.6,y+5],[18.6,y+20]],[[13,y+11.4],[7,y+6.6],[1.5,y+6.6]],[[1.5,y-6]]],4.6,{hz:cunha(3,20)},gFerro),
 gume([-1.5,y+6],[[[-7,y+6],[-11.6,y+10]],['f',[-17,y+3],[-17.6,y-6],[-14,y-16.6]],[[-9.6,y-9.4],[-6,y-6],[-1.5,y-6]],[[-1.5,y+6]]],4.6,{hz:cunha(3,16),fio:2.1},gFerro),
 olho(y-8,y+8,3.3,3.3,gAco),roda([[2.6,y+7.4],[3.2,y+8.6],[2.2,y+10],[1.5,y+11.4],[0,y+20]],ferro),tala(y-24,y-7,2,ferro),anel(y-9,2.4,2.2),anel(y-26,2.1,1.8),
 punho(-42,8,2.02),L([[0,-54],[3,-53.4],[4,-51.6],[2.6,-47.4],[2.5,-45.6],[2,-44]],ferro,[0,0,0],[0,0,0],1,{n:8})];},-24,[-12,6]);

/* Maça de flange: sete asas grossas que abrem para cima, com a beira côncava */
arma('maca','Aeglos',()=>{const y=10;return[pau(-44,y+4,1.85,escura),roda([[1.9,y-1],[3.3,y],[3.6,y+3],[3.3,y+6],[4,y+30],[3.4,y+35],[1.8,y+37],[0,y+37.6]],ferro,46,1),
 rep(7,k=>G(folha([2.6,y+3],[[[5,y+2.4]],[[6.4,y+5]],[[7,y+13],[9,y+21],[14.6,y+31]],[[10.2,y+32.4],[7.4,y+38.4]],[[2.6,y+36]],[[2.6,y+3]]],{th:2.5,b:.65,eb:.45,st:1.4},gFerro),[0,0,0],[0,k*PI*2/7,0])),
 anel(y-3,2.2,3.2,gFerro),punho(-38,y-6,1.98),anel(-40,2.1,2.4,gFerro),L([[0,-50],[2.6,-49.4],[3.9,-46],[2.5,-43.4],[2.9,-42],[2,-41]],ferro,[0,0,0],[0,0,0],1,{n:8})];},-26,0);

/* Picareta: dois braços de seção quadrada, um bico e um corte */
arma('picareta','Picareta',()=>{const y=40;return[pau(-76,y+6,1.95,freixo),
 folha([0,y+6.6],[[[-10,y+5.6],[-21,y+.4],[-31,y-10]],[[-20,y-5],[-10,y-2.4],[0,y-4.4]],[[9,y-3.4],[18,y-8],[25.4,y-17.4]],['f',[28.4,y-15]],[[21,y-2],[11,y+5.4],[0,y+6.6]]],{th:5.4,b:.8,eb:.5,st:1.6,fio:1.2,af:fio,hz:x=>x<0?max(.14,1-max(0,-x-3)/30):max(.42,1-max(0,x-3)/44)},ferro),
 olho(y-7,y+8,3.7,3.7,ferro),roda([[2,y+7],[2.8,y+8],[2.6,y+10],[0,y+10.6]],freixo),tala(y-24,y-6,2.05,ferro),anel(y-9,2.5,2.2),punho(-70,-44,2.1,couro,0),roda([[0,-79],[2.2,-78.6],[2.6,-77],[2.1,-75]],freixo)];},-38,[-14,10]);

/* Alabarda: machado em meia-lua com gancho, três pontas atrás, lança em losango */
arma('alabarda','Gondrath',()=>{const y=84;return[pau(-102,y-12,1.65,escura),
 gume([1.4,y-5],[[[6,y-5],[9.6,y-9],[10.4,y-17],[7,y-29]],[[9,y-34]],['f',[20,y-24],[27,y-8],[28,y+6],[24.6,y+17]],[[17,y+8.4],[10,y+5.2],[1.4,y+6]],[[1.4,y-5]]],3.6,{hz:cunha(3,25)},gAco),
 folha([-1.4,y-4],[[[-1.4,y+5]],[[-7,y+2.8]],[[-10,y+8]],[[-11,y+2.2]],[[-20,y+.6]],[[-11,y-1.4]],[[-10,y-7]],[[-7,y-2.2]],[[-1.4,y-4]]],{th:3.4,b:.5,eb:.45,hz:cunha(3,20,.25)},aco),
 roda([[1.9,y-26],[2.5,y-25],[2.2,y-22],[2.4,y-8],[3,y-7],[3,y+8],[2.4,y+9],[2.6,y+13],[1.6,y+16]],gAco),
 folha([0,y+12],espelha([0,y+12],[[[2,y+13]],[[6,y+18]],[[2.9,y+20]],['f',[3.5,y+27],[2.6,y+38]],['f',[0,y+54]]])[1],{th:2.8,fio:1.5,b:.5,eb:.5,st:1.6,af:fio},aco),
 anel(y-27,2.1,2.4,gAco),punho(y-44,y-29,1.9,M.panoA),pende([1.6,y-31,0],.25,trapo(42,5,M.panoA,.24,2.9)),anel(y-46,1.9,1.8,gAco),punho(-60,24,1.76,couro,0),anel(26,1.85,1.8,gAco),anel(-62,1.85,1.8,gAco),roda([[0,-114],[1.4,-108],[2.2,-103],[2.3,-100],[1.7,-99]],aco)];},-18,[18,62]);

/* Montante Morgathil: osso negro. Os espinhos fazem parte do contorno; no meio, uma crista e duas nervuras */
arma('dragaoGarra','Morgathil',()=>{const N=11,y0=12,y1=112,w=t=>8.2+4.2*t+1.1*sin(t*9+.6),T=[],E=[];
 for(let l=0;l<2;l++){const s=l?-1:1,Q=[];for(let k=0;k<N;k++){const t=(k+.15+(l?.35:0))/N,y=y0+(y1-y0)*t,h=(y1-y0)/N,e=2.6+1.7*abs(sin(k*2.3+l));Q.push([s*w(t),y],[s*(w(t)+e),y+h*.50],[s*(w(t)+.3),y+h*.56]);}l?E.push(...Q.reverse()):T.push(...Q);}
 const coroa=[[16.8,127],[10.4,119],[9,128.4],[4.4,120],[1,131],[-3.6,120.4],[-8,127.4],[-10.4,118],[-18,124]],cont=[...T,...coroa,...E,[-6,6]].map(p=>[p]);
 return[pau(-46,4,1.75,negro),folha([6,6],[...cont,[[6,6]]],{th:5.6,b:1.3,eb:.18,st:3},negro),
  folha([0,8],espelha([0,8],[[[3.6,14],[4.6,60],[6,96]],[[3.6,104]],[[0,118]]])[1],{th:8.4,b:2.3,eb:.55,st:5},osso),
  rep(2,l=>rep(5,k=>{const s=l?-1:1,y=20+k*17;return[1,-1].map(z=>U([[s*3.6,y,z*3.4],[s*7,y+7,z*3.1],[s*(w((y-y0)/100)-.4),y+17,z*1.8]],t=>1.05*(1-t*.75),negro,{n:16,s:14}));})),
  /* guarda: nó de osso e duas garras */S(6.6,osso,[0,5,0],[0,0,0],[1.15,.85,.72],34),rep(2,l=>{const s=l?-1:1;return[U([[0,5,0],[s*10,2.6,0],[s*18,6.4,0],[s*25,4.4,0]],t=>3*(1-t*.62),osso,{n:30,s:20}),[[14,4.6,1],[19,6,-1],[24,5,1]].map(([x,y,d])=>esp(1.4,5,negro,[s*x,y,0],[s*.5,d,0],6))];}),
  punho(-42,-4,1.86,M.couroN),pende([0,1,2.6],.2,trapo(40,5,M.panoN,.55,3.6)),pende([0,1,-2.6],.2,trapo(36,4,M.panoN,.5,3.6)),
  folha([0,-58],espelha([0,-58],[[[2.4,-52]],[[5,-50]],[[3,-46.6]],[[2,-43]]])[1],{th:4,b:.7,eb:.4},osso)];},-12,[-38,-24]);

/* Bico de corvo: cabeça de corvo, bico em duas peças, penas em leque */
arma('bicoCorvo','Corvath',()=>{const y=72,bico=c_('metal',0x231a15,0x19120f,0x0d0907,{m:.8,r:.40,b:.5,vc:1}),pn=M.pena;return[pau(-84,y-4,1.75,escura),
 G([U([[-12,y+2,0],[-5,y+2.6,0],[3,y+2.6,0],[11,y+1.6,0]],t=>2.2+5.2*sin(PI*min(1,.12+t*.62)),gFerro,{n:26,s:26}),
  U([[9,y+2.2,0],[20,y+2.6,0],[32,y-1.5,0],[43,y-9,0],[51,y-18,0]],t=>6.1*Math.pow(1-t,.72)+.12,bico,{n:40,s:22}),
  U([[8,y-3.2,0],[19,y-3.6,0],[30,y-7.4,0],[39,y-14,0]],t=>3.1*Math.pow(1-t,.7)+.1,bico,{n:30,s:16}),
  U([[-6,y+5,0],[-18,y+8.6,0],[-31,y+9.4,0],[-43,y+6,0]],t=>2.5*Math.pow(1-t,.8)+.1,bico,{n:26,s:14})],[0,0,0],[0,0,0],[1,1,.66]),
 [1,-1].map(l=>[S(1.35,V8.raros.fe.gema(0x5c1008),[6,y+2,l*4.6],[0,0,0],[1,1,.6],18),U([[2.6,y+3.6,l*3.9],[6.4,y+4.9,l*3.9],[10,y+3.2,l*3]],.6,bico,{n:14,s:12})]),
 rep(4,c=>rep(7,k=>{const z=(k/6-.5)*2;return G(pena(13+c*3.4+2.2*sin(k*2.7+c),0,pn,2.5,z*.14),[3-c*4.4,y+6.6-c*1.1-abs(z)*4.4,z*4.3],[0,0,-PI*.5-.16+c*.05+abs(z)*.34+.07*sin(k*3.1+c)]);})),
 pende([-1,y-9,0],.2,pena(27,-.34,pn,2.9),pena(24,.05,pn,2.7,.07),pena(20,.36,pn,2.4,-.07)),
 roda([[1.8,y-20],[2.7,y-19],[2.4,y-16],[3.4,y-8],[4.2,y-4],[3,y]],gFerro),anel(y-21,2.1,2.2,gFerro),punho(-78,-34,1.88),punho(-6,y-26,1.84,couro,0),[-32,-8].map(q=>anel(q,1.98,2,gFerro)),
 L([[0,-94],[2.4,-93],[3.4,-90],[2.4,-86],[2.6,-84.6],[1.9,-83]],ferro,[0,0,0],[0,0,0],1,{n:8})];},-34,[-12,24]);
}
