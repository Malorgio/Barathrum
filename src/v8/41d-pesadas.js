/* ---------- AS ARMAS DE DUAS MÃOS E A BASTARDA, REDESENHADAS ----------
   Felipe (02/01/2027): "achei as armas mal modeladas"; "texturas mais bem resolvidas e modelos mais limpos".
   Desenhadas em centímetros no tamanho em que aparecem no corpo de 2,07 m. Regras: o contorno do ícone manda; cabeça
   em cunha, grossa no olho e fina no fio; um fio só, claro e contínuo; superfície lisa onde o ícone é liso;
   enfeite só o que se lê de longe. A mão fecha num cabo de 3,4 a 4,4 cm. */
if(V8.raros&&V8.raros.fe){
const{G,L,S,X,B,U,F,O,rep,haste}=V8.banca,{mt,gv,M,folha,espelha,fita,pende,trapo,pena,enr,esp,corrente}=V8.raros.fe,PI=Math.PI,cos=Math.cos,sin=Math.sin,abs=Math.abs,min=Math.min,max=Math.max;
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

/* ---- as três que Felipe desenhou (02/01/2027): flambergue, machado de guerra e bastarda ---- */
/* lâmina de duas faces com aresta no meio: segue a linha c(t), com meia largura w(t), meia grossura e(t), canal ca(t) e fio de largura b */
const chapa=c_('metal',0x24211e,0x181411,0x1f0f07,{m:.78,r:.55,b:.9,vc:1}),lam2=c_('metal',0x2f2d2b,0x1e1b19,0x21110a,{m:.82,r:.48,b:.8,vc:1}),fio2=c_('metal',0x5c5954,0x3d3933,0x2a1a11,{m:.9,r:.40,b:.5,vc:1});
const lamina=(c,w,e,o={})=>{const n=Math.max(18,Math.round((o.n||200)*.45)),b=o.b||.9,ca=o.ca||(()=>0),cw=o.cw||.3,R=[];
 for(let k=0;k<=n;k++){const t=k/n,p_=c(t),a=c(max(0,t-.004)),z=c(min(1,t+.004)),dx=z[0]-a[0],dy=z[1]-a[1],l=Math.hypot(dx,dy)||1;R.push([p_,[dy/l,-dx/l],max(.02,w(t)),max(.03,e(t)),t]);}
 const pt=(r,q,l)=>{/* q: -1 a 1 de fio a fio */const[p_,N,W_,E_,t]=r,fb=min(.45,b/W_),f=1-fb,a=abs(q),z=a>f?.06+(.46-.06)*(1-a)/fb:.46+.54*Math.pow(1-a/f,1.15)-ca(t)*Math.exp(-Math.pow(q/cw,4));return[p_[0]+N[0]*q*W_,p_[1]+N[1]*q*W_,l*E_*z];};
 const faixa=(qs,mat,l)=>{const P=[],C=[],I=[],m_=qs.length;R.forEach(r=>{const fb=min(.45,b/r[2]);qs.forEach(q=>{P.push(...pt(r,q(1-fb),l));const s_=.72+.28*min(1,r[4]*7);C.push(s_,s_*.97,s_*.93);});});for(let k=0;k<n;k++)for(let h=0;h<m_-1;h++){const a=k*m_+h;l>0?I.push(a,a+1,a+m_+1,a,a+m_+1,a+m_):I.push(a,a+m_+1,a+1,a,a+m_,a+m_+1);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();return V8.banca.m(g,mat);};
 const meio=o.ca?[1,.66,.44,.34,.22,0]:[1,.6,.28,0];
 return[1,-1].map(l=>[faixa([()=>-1,f=>-f],fio2,l),faixa([f=>f,()=>1],fio2,l),faixa(meio.map(k=>f=>-k*f),lam2,l),faixa(meio.slice().reverse().map(k=>f=>k*f),lam2,l)]);};
/* guarda reta que abre nas pontas, com quina no meio */
const travessa=(L_,a,th=3)=>[folha([0,-1.9],espelha([0,-1.9],[[[2.6,-1.5]],[[L_*.62,-.85],[L_*.9,-1.25]],[[L_,-1.9]],[[L_+.5,0]],[[L_,1.9]],[[L_*.9,1.25],[L_*.62,.85]],[[2.6,1.5]],[[0,1.9]]])[1],{th,b:.55,eb:.45},a),[1,-1].map(l=>folha([0,-1.9],[[[1.9,0]],[[0,1.9]],[[-1.9,0]],[[0,-1.9]]],{th:1,b:.8,eb:.1},a,[0,0,l*th*.5]))];

/* Flambergue: seis ondas de largura igual, aresta no meio, ponta que vira; argolas na guarda e pomo em leque */
arma('flambergue','Flambergue',()=>{const c=t=>[2.5*sin(t*PI*2*5.6+.5)*min(1,t*6)*(1-.25*t)+(t>.9?(t-.9)*(t-.9)*330:0),142*t],w=t=>(4.9-.9*t)*(t>.86?Math.pow(max(0,1-(t-.86)/.14),.8):1);
 return[lamina(c,w,t=>1.15*(1-.45*t)*(t>.9?max(.1,1-(t-.9)*8):1),{n:215,b:.8}),travessa(20,chapa,3.2),
  [[-5.4,3.4],[5.4,3.4],[-3.9,-4],[3.9,-4]].map(([x,y])=>O(1.75,.3,ferro,[x,y,0],[0,0,.3],1)),
  pau(-46,-2,1.75,couro),punho(-45,-3.4,1.9),
  folha([0,-58],espelha([0,-58],[[[3.4,-57.4],[5.2,-55.6]],[[5.5,-53]],[[3.6,-49.6],[2.5,-45.6]],[[0,-45.2]]])[1],{th:3.6,b:.7,eb:.5,mo:[.6,.8],am:fio2,a2:chapa},chapa),S(1,ferro,[0,-58.8,0],[0,0,0],1,16)];},-12,[-38,-24]);

/* Espada bastarda: lâmina larga com canal até dois terços, guarda que abre nas pontas, couro em tiras e pomo em disco */
arma('espadaBastarda','Espada bastarda',()=>{const w=t=>(4-.75*t)*(t>.74?Math.pow(max(0,1-Math.pow((t-.74)/.26,1.7)),.85):1);return[
 lamina(t=>[0,106*t],w,t=>1*(1-.4*t)*(t>.9?max(.1,1-(t-.9)*8):1),{n:110,b:.85,cw:.2,ca:t=>.42*max(0,min(1,(.66-t)*9))}),travessa(13.5,chapa,2.9),
 L([[1.45,-24.4],[1.6,-18],[1.85,-12],[1.7,-1.6]],couro,[0,0,0],[0,0,0],[1,1,.86],{n:30}),enr(1.75,1.9,-24,-2,6.5,couro,.88,.24),[-24.2,-2.2].map(q=>roda([[1.5,q-.6],[2.3,q-.4],[2.4,q],[2.3,q+.4],[1.5,q+.6]],M.couroN)),
 /* disco com a borda em degrau */L([[0,-1.5],[2.7,-1.5],[3,-1.25],[3.2,-1.55],[4,-1.3],[4.3,-.6],[4.3,.6],[4,1.3],[3.2,1.55],[3,1.25],[2.7,1.5],[0,1.5]],chapa,[0,-28.6,0],[PI/2,0,0],1,{n:48})];},-6,[-19,-13]);

/* Machado de guerra: duas luas grandes e lisas de barba comprida, fio largo com mossas, bloco facetado com chapas e rebites */
arma('machadoGuerra','Machado de guerra',()=>{const y=68,cv=(P,n)=>new THREE.CatmullRomCurve3(P.map(([a,b])=>new THREE.Vector3(a,b,0)),false,'catmullrom',.5).getPoints(n).map(v=>[v.x,v.y]);
 /* lua: fileiras que vão do fio (o) à curva de dentro (d), da ponta de baixo à de cima */
 const PB=[16.6,-35.2],PC=[15,16.2],d=[...cv([PB,[17.3,-30],[18.1,-26.6]],6),...cv([[16.3,-24.7],[18.7,-17.4],[16.8,-9.6],[11.4,-6],[5,-5.7],[1.5,-6.5]],20),[1.5,-3],[1.5,0],[1.5,3],...cv([[1.5,5.6],[5,4.4],[10.2,4.3],[14,7],[15,11.4],PC],16)],ND=d.length,
  OC=new THREE.CatmullRomCurve3([PB,[21.2,-31.4],[25.2,-25.2],[28.4,-17.5],[29.9,-9],[29.6,-2],[27.1,5],[22.6,11.2],PC].map(([a,b])=>new THREE.Vector3(a,b,0)),false,'catmullrom',.5),u_=k=>k<=7?k/7*.22:k<=27?.22+(k-7)/20*.35:k<=31?.57+(k-27)/4*.14:.71+(k-31)/(ND-1-31)*.29;
 const lua=s_=>{const R=d.map((b,k)=>{const o=OC.getPointAt(min(1,u_(k))),dx=b[0]-o.x,dy=b[1]-o.y,l=Math.hypot(dx,dy),m_=k%5===(s_>0?2:4)&&l>6?.45*((k*7%3)+1)/3:0;return{o:[o.x+dx/max(l,.1)*m_,o.y+dy/max(l,.1)*m_],b,l,f:min(.42,3.3/max(l,.01))};}),
   gz=(x,l)=>2.5*cunha(4,29,.34)(x)*min(1,.06+l/9),faixa=(pt,cols,mat,lado)=>{const P=[],C=[],I=[];R.forEach((r,k)=>{for(let h=0;h<cols;h++){const v=pt(r,h/(cols-1));P.push(s_*v[0],y+v[1],v[2]);const c=.82+.18*min(1,abs(v[0])/16);C.push(c,c*.98,c*.95);}});
    for(let k=0;k<ND-1;k++)for(let h=0;h<cols-1;h++){const a=k*cols+h,b=a+cols;lado*s_>0?I.push(a,b+1,a+1,a,b,b+1):I.push(a,a+1,b+1,a,b+1,b);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();return V8.banca.m(g,mat);},
   em=(r,q)=>[r.o[0]+(r.b[0]-r.o[0])*q,r.o[1]+(r.b[1]-r.o[1])*q];
  return[[1,-1].map(l=>[faixa((r,h)=>{const[x,v]=em(r,r.f*h);return[x,v,l*(.05+(gz(x,r.l)*.86-.05)*h)];},2,fio2,-l),faixa((r,h)=>{const[x,v]=em(r,r.f+(1-r.f)*h);return[x,v,l*gz(x,r.l)*(h?h>.8?.84:1:.86)];},5,chapa,-l)]),
   /* parede da curva de dentro */faixa((r,h)=>{const z=gz(r.b[0],r.l)*.84;return[r.b[0],r.b[1],z-2*z*h];},2,ferro,-1)];};return[
 pau(-62,y+8,2.35,escura),lua(1),lua(-1),
 [1,-1].map(s=>[folha([s*3,y-5.4],[[[s*7.4,y-6.6]],[[s*9,y-4]],[[s*11.2,y-3]],[[s*10.4,y+2.6]],[[s*7,y+2.4]],[[s*3,y+4.8]],[[s*3,y-5.4]]],{th:5.9,b:.45,eb:.75},ferro),[1,-1].map(l=>S(.85,chapa,[s*8.7,y-1,l*3],[0,0,0],[1,1,.6],16))]),
 X([[5.4,0],[0,5],[-5.4,0],[0,-5]],15,chapa,[0,y-1,0],[PI/2,0,0],1,{b:.7}),
 roda([[2.4,y+6],[3.3,y+6.6],[3.3,y+9.4],[2.7,y+10.4],[0,y+11]],freixo,40,1),
 roda([[2.6,y-21],[3.5,y-21],[3.7,y-20],[3.4,y-19.2],[3.5,y-9],[3.9,y-7.6],[2.8,y-7]],ferro,46,1),[1,-1].map(l=>[y-18,y-11].map(q=>S(.6,chapa,[0,q,l*3.5],[0,0,0],[1,1,.6],14))),
 roda([[2.4,2.2],[3.3,2.2],[3.5,3],[3.2,3.8],[3.2,7],[3.5,7.8],[3.3,8.6],[2.4,8.6]],ferro,46,1),[0,1,2,3].map(k=>S(.55,chapa,[cos(k*PI/2)*3.25,5.4,sin(k*PI/2)*3.25],[0,0,0],1,12)),
 punho(-55,2,2.45),roda([[0,-67],[3.2,-67],[3.9,-66],[3.7,-64.6],[3.3,-63.6],[3.1,-57],[3.5,-56],[3.3,-54.8],[2.4,-54.6]],ferro,46,1),[0,1,2,3].map(k=>S(.65,chapa,[cos(k*PI/2)*3.25,-60,sin(k*PI/2)*3.25],[0,0,0],1,12))];},-34,[-14,16]);
}
