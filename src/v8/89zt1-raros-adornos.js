/* ---------- ADORNOS RAROS: NO CHÃO, NO RETRATO E NO CORPO ----------
   Anel, periapto, diadema, máscara, sininho, grevas e manoplas ganham o modelo do ícone.
   No corpo, tudo o que está à mostra vira uma malha só, presa aos mesmos ossos: uma chamada
   de desenho a mais, e só quando há adorno vestido. Anel é maior que o real, para se ver. */
adornos:{
if(!V8.raros||!V8.PECAS||!V8.estudio)break adornos;
const{m,G,L,C,S,O,X,B,U,F,rep,assa}=V8.banca,{mt,M,gv,gema,folha,esp,joia,elo,corrente,enr,tira,trapo,pena,pende,V}=V8.raros.fe,PI=Math.PI,TAU=PI*2,cos=Math.cos,sin=Math.sin,abs=Math.abs;
const carne=mt('liso',0x8a5c44,0x6a4434,0x3a201a,{r:.55,b:.4}),perola=mt('liso',0x9a8f86,0x857a72,0x5a504a,{r:.18,b:.1}),sal=mt('liso',0x9c9a9c,0x86828a,0x5c5458,{r:.3,b:.9}),sangue=mt('liso',0x3a0604,0x240302,0x120202,{r:.2,b:.5}),frio=mt('liso',0x5a7480,0x3c5460,0x22323a,{r:.35,b:.2}),petala=mt('liso',0x7c8e9a,0x5c7080,0x8a6e3c,{r:.45,b:.4}),folhaV=mt('liso',0x3c3e26,0x2a2c1a,0x3a2a16,{r:.7,b:.6}),velhoO=mt('metal',0x6a4c20,0x46300f,0x1c1208,{m:1,r:.42,b:.7});
/* faixa do anel: larga w, grossa e, raio R; eixo em z */
const faixa=(R,w,e,a,o={})=>L([[R-e/2,-w/2],[R+e*.4,-w/2],[R+e/2,-w*.3],[R+e/2,w*.3],[R+e*.4,w/2],[R-e/2,w/2],[R-e/2,-w/2]],a,[0,0,0],[PI/2,0,0],1,{n:o.n||46});
const J={
 anGuarda:()=>[faixa(4.6,2.6,.9,M.gNegro).translateY(-5.4),G([B(12,1.8,4,M.gBronze,[0,.2,0]),B(11,1,3.4,M.gBronze,[0,1.5,0]),rep(2,i=>{const s=i?1:-1;return[B(2,10,2.6,M.gBronze,[s*4.3,6.6,0]),B(2.6,.9,3.2,M.gBronze,[s*4.3,11.6,0]),B(2.6,.8,3.1,M.bronze,[s*4.3,2.4,0]),esp(.5,1.1,M.bronze,[s*4.3,12,0],[0,1,0],6)];}),
   U(rep(9,(i,t)=>[cos(PI*t)*-3.9,10.4+sin(PI*t)*3.3,0]),1.05,M.gBronze,{n:26,s:8,z:1.3}),folha([-3.3,2],[[[3.3,2]],[[3.3,10.4]],[[2.4,12.6],[0,13.4],[-2.4,12.6]],[[-3.3,10.4]],[[-3.3,2]]],{th:.5,b:.1},M.negro,[0,0,-1]),folha([-1.9,2.4],[[[.9,2.4]],[[.6,9]],[[-.5,11.6]],[[-1.7,9]],[[-1.9,2.4]]],{th:.2,b:.1},frio,[-.4,0,-.66]),rep(4,i=>B(3.2-i*.35,.35,.5,frio,[-.8,2.3+i*.45,.4-i*.3])),
   /* a folha da porta, presa no gonzo direito */G([X([[-3.1,2.1],[0,2.1],[0,10.6],[-1,12.4],[-3.1,10.2]],.5,M.madeira,[0,0,0],[0,0,0],1,{b:.1}),rep(3,i=>B(3,.4,.7,M.ferro,[-1.5,3.4+i*3,0])),S(.3,M.ouro,[-2.6,6.4,.5],[0,0,0],1,8)],[3.1,0,.4],[0,1.05,0]),
   O(.42,.16,M.ouro,[0,.5,2.1]),esp(.28,.9,M.ouro,[0,.3,2.1],[0,-1,0],4)],[0,0,0])],
 anParteira:()=>[faixa(5.2,1.9,.7,M.gAco),G([rep(2,i=>{const s=i?1:-1;return rep(5,j=>U([[s*4.6,-.9,(j-2)*.55],[s*(3.9-j*.1),1.2,(j-2)*.8],[s*2.6,1.1+j*.28,(j-2)*.95],[s*1.2,.5+j*.3,(j-2)*.9]],t=>.52*(1-.4*t),M.gAco,{n:14,s:6}));}),
   S(1.45,carne,[1.3,2.7,0],[0,0,0],[1,1,.92],16),U([[1,1.9,0],[-.2,2.5,0],[-1.7,2.2,0],[-2.2,1.1,0],[-1.3,.5,0]],t=>1.02+.25*sin(t*PI),carne,{n:18,s:9}),U([[-1.3,.6,.5],[.1,1,1],[.9,1.5,.9]],.4,carne,{n:8,s:6}),U([[.2,2.1,.9],[1,1.5,1.2],[1.7,1.9,1.1]],.34,carne,{n:8,s:6}),
   U([[1.6,1.1,-.6],[3.2,2.6,-.6],[3.4,4.9,-.4],[2,5.6,-.2],[.8,4.9,0]],.34,perola,{n:20,s:6}),[[3.9,1.9,.9],[-3.7,.8,1.1],[.2,-.5,1.9],[3.1,-.3,1.4],[-4.9,-.8,.8]].map(p=>S(.46,perola,p,[0,0,0],1,9))],[0,5.1,0])],
 anVerdugo:()=>[faixa(4.9,5,2.6,M.negro,{n:30}),rep(4,i=>{const a=1.05+i*.24;return[folha([0,-2.5],[[[.42,-.6],[.34,1]],[[0,2.5]],[[-.34,.8],[-.42,-.8]],[[0,-2.5]]],{th:.5,b:.25},sangue,[cos(a)*6.18,sin(a)*6.18,0],[PI/2,0,0]).rotateY(0),null];}),rep(4,i=>{const a=1.05+i*.24;return U([[cos(a-.05)*6.1,sin(a-.05)*6.1,-2.4],[cos(a)*6.42,sin(a)*6.42,0],[cos(a+.06)*6.1,sin(a+.06)*6.1,2.5]],t=>.52*sin(PI*(t*.94+.03)),sangue,{n:10,s:5});}),
   [-2.5,-.45,3.0].map((a,k)=>rep(4,i=>U(rep(9,j=>{const w=j/8*TAU,q=a+(i-1.5)*.07+.05*sin(w);return[cos(q)*(4.9+1.5*cos(w)),sin(q)*(4.9+1.5*cos(w)),2.72*sin(w)];}),.17,M.ferro,{n:18,s:4,f:0})))],
 anNoiva:()=>[faixa(5,1.5,.75,velhoO),O(.9,.3,M.ouro,[0,5.9,0],[0,0,0]),O(.7,.26,M.ouro,[0,6.1,0],[0,PI/2,0]),U([[0,6.4,0],[.5,8,0],[2.1,9.8,0],[1.7,12.4,0],[-.7,13.2,0],[-2.6,11.9,0],[-3.1,9.4,0]],t=>.44*(t>.86?1-(t-.86)*6.4:1),M.ouro,{n:40,s:7}),esp(.3,1.5,M.ouro,[-2.95,10.1,0],[.9,1,0],4)],
 sininho:()=>[F((u,v)=>{const a=u*TAU,w=v*TAU;return[cos(a)*(7.4+.4*cos(w)),1.05*sin(w),sin(a)*(7.4+.4*cos(w))];},M.couroN,44,10),rep(5,i=>{const a=PI/2+(i-2)*.62;return B(1.5,2.5,.5,M.gNegro,[cos(a)*7.75,0,sin(a)*7.75],[0,PI/2-a,0]);}),O(.9,.28,M.bronze,[0,-1.6,8]),sinoB(7.9,-2.2,1)],
 peSal:()=>{const c=h=>[[[3.1*h,-2.8*h],[4.1*h,0],[3*h,3*h]],[[0,7*h]],[[-3*h,3*h],[-4.1*h,0],[-3.1*h,-2.8*h]],[[0,-7*h]]];return[folha([0,-7],c(1),{th:1.6,b:.5,mo:[.5,.5]},M.gBronze,[0,0,-.3]),U([[0,-6.6,.7],[3.1,-2.7,.7],[3.9,0,.7],[2.9,3,.7],[0,6.6,.7],[-2.9,3,.7],[-3.9,0,.7],[-3.1,-2.7,.7]],t=>.52+.1*sin(t*120),M.gBronze,{f:1,n:60,s:6}),rep(14,i=>{const a=i/14*TAU;return esp(.28,.9,M.bronze,[cos(a)*3.9,sin(a)*5.2,.3],[cos(a),sin(a)*.7,0],4);}),
   rep(26,i=>{const a=i*2.4,q=Math.sqrt(i/26)*2.5;return m(new THREE.BoxGeometry(1,1,1),sal,[cos(a)*q*.85,sin(a)*q*1.1-.5,.9+(1-q/2.5)*1.2],[a,i,a*2],1.25-.022*i);}),L([[.7,0],[1,.6],[.6,1.3]],M.gBronze,[0,6.6,0],[0,0,0],1,{n:8}),O(.95,.3,M.bronze,[0,8.7,0])];},
 peCulpa:()=>[C(2.5,2.2,2.5,M.ferro,[0,6.6,0],[0,.4,0],1,6),C(1.7,1.9,.9,M.gFerro,[0,5,0],[0,.4,0],1,6),m((()=>{const g=new THREE.CylinderGeometry(1.15,.05,14,4,6);return g;})(),M.ferro,[0,-2.4,0],[0,.4,0]),m((()=>{const g=new THREE.CylinderGeometry(.66,.03,6.4,4,3);return g;})(),sangue,[0,-6.5,0],[0,.4,0],[1.16,1,1.16]),enr(1.55,1.35,2.2,4.6,5,M.couroN,1),rep(3,i=>U([[cos(i*2)*2.2,7.6,sin(i*2)*2.2],[cos(i*2+1)*2.4,6.4,sin(i*2+1)*2.4],[cos(i*2+2)*1.5,4.8,sin(i*2+2)*1.5]],.22,sangue,{n:8,s:4})),G(trapo(5,3,M.panoV,.4,.8),[-1.3,3.6,.4]),O(.8,.25,M.ferro,[0,8.5,0])],
 palida:()=>[rep(6,i=>{const a=i*PI/3+.2,k=i%2?1:.88;return G([tira([[0,0,0],[0,2.4*k,2.2],[0,5.6*k,2.6],[0,8.6*k,.9],[0,9.6*k,-.8]],u=>2.3*Math.pow(sin(PI*Math.min(1,u*.93+.07)),.8)*(1-.25*u),petala,{l:[1,0,0],n:22,c:-.28,len:12}),U([[0,.4,.1],[0,2.4*k,2.2],[0,5.6*k,2.65],[0,8.6*k,1]],t=>.16*(1-.6*t),M.ouro,{n:10,s:3})],[0,0,0],[0,0,a]);}),rep(6,i=>{const a=i*PI/3;return[U([[0,0,.4],[cos(a)*.9,sin(a)*.9,2.6],[cos(a)*1.5,sin(a)*1.5,3.7]],.10,M.ouro,{n:6,s:3}),S(.3,M.ouro,[cos(a)*1.5,sin(a)*1.5,3.8],[0,0,0],[1,1,.7],6)];}),
   U([[0,0,-.3],[.2,-4,-.6],[-.4,-9,-.4],[-3,-15,0],[-6,-19,0]],t=>.42+.1*sin(t*40),folhaV,{n:22,s:6}),[[.1,-8,1],[-.8,-10.4,-1],[-2.8,-14.6,1]].map(([x,y,s])=>tira([[x,y,0],[x+s*2.4,y+1.9,.7],[x+s*4.8,y+1.4,.9],[x+s*6.2,y-.6,.2]],u=>1.1*sin(PI*Math.min(1,u*.95+.05))+.04,folhaV,{l:[.25,.8,.3],n:12,c:.2}))]
};
function sinoB(z,y,k){return G([L([[0,0],[1,-.1],[1.7,-.9],[2.2,-2.6],[2.5,-4.6],[3.2,-6.4],[3.9,-7.2],[3.8,-7.5],[3.2,-7.3],[2.2,-5],[1.6,-1.5],[0,-.8]],M.gBronze,[0,0,0],[0,0,0],1,{n:24}),[[1.78,-1.1],[2.45,-4.2],[3.65,-6.9]].map(([R,h])=>O(R,.16,M.bronze,[0,h,0],[PI/2,0,0])),U([[0,-.8,0],[.2,-4,0],[.3,-7.4,0]],.3,M.bronze,{n:5,s:5}),S(.75,M.bronze,[.35,-7.9,0],[0,0,0],1,9)],[0,y,z],[0,0,0],k);}
const TJ=V8.raros.J=Object.assign(V8.raros.J||{},J),CP=V8.raros.corpo=V8.raros.corpo||{};
const geoJ={},geo=id=>geoJ[id]||(geoJ[id]=assa({n:id+'joia',f:TJ[id]},.6,'corpo'));
/* ---- chão e retrato ---- */
const F_=V8.estudio.FAB,gira={diLuto:[.32,0,0],diRainha:[.42,.2,0],anVerdugo:[.1,.6,0],anNoiva:[.1,.5,0],anParteira:[.1,.35,0],sininho:[.35,0,0],anGuarda:[.05,-.2,0]};
for(const id in TJ)F_[(id==='palida'?'g:':'p:')+id]=g=>{const o=new THREE.Mesh(geo(id).clone(),V8.armaria.comum),q=new THREE.Group();q.add(o);if(gira[id])q.rotation.set(...gira[id]);g.add(q);};
/* ---- no corpo ---- */
let malha=null,ch='';
const proprio=id=>/^(an(Guarda|Parteira|Verdugo|Noiva)|sininho|pe(Sal|Culpa))$/.test(id);
const veste=()=>{const k=V8.raros.k,cob=s=>(V8.COB&&V8.COB[player.armor]||'').split(' ').includes(s),us=Object.entries(V8.eq).filter(([s,id])=>(proprio(id)||CP[id])&&s!=='reserva'&&!(cob(s)&&!/^(anel|periapto|diadema)/.test(s))&&!(s==='diadema'&&(V8.eq.cabeca||V8.ARMADURAS[player.armor]&&V8.ARMADURAS[player.armor].elmo))),id_=us.map(e=>e.join('.')).sort().join()+'|'+(P.body&&P.body.uuid)+(P.body&&P.body.geometry.uuid);if(id_===ch||!P.body||!k)return;ch=id_;
 if(malha){malha.parent&&malha.parent.remove(malha);malha.geometry.dispose();malha=null;}if(!us.length)return;
 const{b,hx,hy,hz,RX,RY,RZ,yS,yWr,yN,yK,yA,ax,T,pt,pesa,par,bra,P_,H}=k;
 /* até onde a roupa vai na frente do peito: o pingente pousa por cima */
 const frente=(y0,y1)=>{let z=-99;for(const g of[P.body.geometry,P.chapa&&P.chapa.geometry]){if(!g)continue;const a=g.attributes.position;for(let i=0;i<a.count;i++){const y=a.getY(i)*100;if(y>y0&&y<y1&&abs(a.getX(i))<.035)z=Math.max(z,a.getZ(i)*100);}}return z;};
 const px=(g,w)=>{g.userData.w=w;return g;},L_=[],an=[[1,0],[-1,0],[1,1],[-1,1]];let nA=0;
 const colar=(peca,e,y,ca)=>{const z=frente(y-5,y+4)+1.2,zn=T(yS).z;return pesa([U([[0,y+e,z],[ax*.30,yS-3,frente(yS-6,yS-1)*.86+1.4],[ax*.50,yS+6,zn+3],[ax*.42,yS+8.5,zn-7],[0,yS+7,zn-11.5],[-ax*.42,yS+8.5,zn-7],[-ax*.50,yS+6,zn+3],[-ax*.30,yS-3,frente(yS-6,yS-1)*.86+1.4]],.26,ca,{f:1,n:80,s:5}),G(peca,[0,y,z],[0,0,0],.5)],()=>[[b.torso,1]]);};
 for(const[s,id]of us){
  if(s.startsWith('anel')){const[l,d]=an[nA++%4],M_=V8.raros.dedo||[1.9,-9.3,4.1,.24];L_.push(px(G(G(J[id](),[0,0,0],[0,0,0],M_[3]),[l*(ax+M_[0]),yWr+M_[1],M_[2]-d*2.1],[PI/2,0,l*PI/2+PI]),()=>[[bra(l)[2],1]]));}
  else if(CP[id])L_.push(CP[id]({k,px}));
  else if(id==='sininho'){L_.push(px(G([J.sininho()],[0,yS+5.5,T(yS).z+1.5],[.16,0,0],[1.12,1,1.18]),()=>[[b.torso,.6],[b.neck,.4]]));}
  else if(id==='peSal')L_.push(colar(J.peSal(),4.4,yS-16,M.ferro));else if(id==='peCulpa')L_.push(colar(J.peCulpa(),4.3,yS-17,M.couroN));}
 const g=assa({n:'adornos',f:()=>[L_].flat(9).filter(Boolean)},.5,'corpo');if(!g.attributes.skinIndex){g.dispose();return;}
 malha=new THREE.SkinnedMesh(g,V8.chapaM);malha.userData.keep=malha.userData.corpo=true;malha.castShadow=false;malha.receiveShadow=true;malha.boundingSphere=P.body.boundingSphere&&P.body.boundingSphere.clone();malha.frustumCulled=false;P.g.add(malha);malha.bind(P.body.skeleton,new THREE.Matrix4());V8.raros.malha=malha;};
const _eq=equipArmor;equipArmor=function(id){const r=_eq.apply(this,arguments);try{veste();}catch(e){console.warn('adornos no corpo',e);}return r;};
let t=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if((t-=dt)<0){t=.5;try{veste();}catch(e){t=1e9;console.warn('adornos no corpo',e);}}};
/* em primeira pessoa a cabeça some: o que está nela também */
}
