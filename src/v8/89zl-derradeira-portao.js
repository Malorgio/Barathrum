/* ---------- V8.89zl — DERRADEIRA: A NOITE DE PORTÃO FECHADO ----------
   Fase 4. Às 19 h o portão da névoa fecha e ganha tranca; às 5 h abre. O postigo ao lado nunca é trancado: fica encostado, com a lamparina de
   Custódia, e abre para quem chega perto. É como a cidade cumpre o pacto de receber todos. Quem fecha é Padre Remígio, e dá para velar com ele.
   As folhas vêm da obra (vila.js) em malhas próprias, folhaA, folhaB, folhaP e tranca; a grade de 16g não as conhece, e quem segura o passo é este arquivo.
   No referencial da obra: x = u (cidade adentro), z = −v. */
if(V8.derradeira&&V8.derradeira.segura&&V8.derradeira.obra){
  const D=V8.derradeira,K=D.K,PO=K.PORTAO,V0=K.eixo(PO),W=2.55,L=W-.04,PI=Math.PI,hyp=Math.hypot,{ss}=V8,G=V8.GENTE;
  /* dobradiça [u,v], ângulo da folha aberta e fechada, comprimento, para que lado vai a folha fechada (em v) */
  const F={A:{h:[PO,V0-W],ab:1.25,s:1,l:L},B:{h:[PO,V0+W],ab:.95,s:-1,l:L},P:{h:[PO-.30,V0+W+2.6+.575],ab:1.65,s:-1,l:1.15}};
  const E=D.portao={fecha:0,post:0,noite:()=>{const h=dayCycle.hour;return h>=19||h<5;},velou:0};let me=null,ultA=9,ultP=9;
  /* ponta da folha: fechada corre em v; aberta, vai para fora (−u) */
  const ang=k=>k==='P'?.20+(F.P.ab-.20)*E.post:F[k].ab*(1-ss(0,1,E.fecha)),ponta=(k,a=ang(k))=>{const f=F[k];return[f.h[0]-Math.sin(a)*f.l,f.h[1]+f.s*Math.cos(a)*f.l];};
  const X=new THREE.Matrix4(),R=new THREE.Matrix4(),poe=()=>{const raiz=D.obra;if(!me){me={};for(const m of raiz.children)if(/^(folha[ABP]|tranca)$/.test(m.name))(me[m.name]=me[m.name]||[]).push(m);for(const k in me)for(const m of me[k])m.frustumCulled=false;}
    /* a malha nasce aberta (A e B) ou fechada (P): gira só a diferença */
    for(const k of['A','B','P']){const f=F[k],a=ang(k)-(k==='P'?0:f.ab),g=f.s*a;X.makeTranslation(f.h[0],0,-f.h[1]).multiply(R.makeRotationY(g)).multiply(R.makeTranslation(-f.h[0],0,f.h[1]));for(const m of me['folha'+k]||[]){m.matrix.copy(X);m.matrixWorld.multiplyMatrices(raiz.matrixWorld,X);}}
    const t=E.fecha>.97;for(const m of me.tranca||[]){X.makeScale(t?1:0,t?1:0,t?1:0);m.matrix.copy(X);m.matrixWorld.multiplyMatrices(raiz.matrixWorld,X);}renderer.shadowMap.needsUpdate=true;};
  const seg=(p,a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y)));return[p[0]-a[0]-x*t,p[1]-a[1]-y*t];};
  {const _c=collide;collide=function(pos,r,zone='vila'){_c(pos,r,zone);if(zone!=='vila')return;const dx=pos.x-GX,dz=pos.z-GZ;if(dx*dx+dz*dz>90)return;let q=D.local(pos.x,pos.z),m=0;const e=Math.min(r,.36)+.09;
    for(const k of['A','B','P']){const d=seg(q,F[k].h,ponta(k)),l=hyp(d[0],d[1]);if(l<e){if(l>1e-3){q=[q[0]+d[0]/l*(e-l),q[1]+d[1]/l*(e-l)];}else q=[q[0]+e,q[1]];m=1;}}
    if(m){const w=D.mundo(q[0],q[1]);pos.x=w[0];pos.z=w[1];}};}
  const[GX,GZ]=D.mundo(PO,V0);
  /* ninguém é prensado: a folha espera quem está no caminho dela */
  const livre=(q,k,a)=>{const d=seg(q,F[k].h,ponta(k,a));return hyp(d[0],d[1])>.62;};
  const _t=V8.tickWorld;let visto=false;V8.tickWorld=function(dt){_t(dt);if(player.zone!=='vila')return;const d=hyp(player.pos.x-GX,player.pos.z-GZ),al=E.noite()?1:0;if(d>420){E.fecha=al;visto=false;return;}
    const q=D.local(player.pos.x,player.pos.z);
    if(!visto||d>90)E.fecha=al;else if(E.fecha!==al){const n=Math.max(0,Math.min(1,E.fecha+(al?1:-1)*dt/6)),a=k=>F[k].ab*(1-ss(0,1,n));
      if(livre(q,'A',a('A'))&&livre(q,'B',a('B'))){if(d<45&&(E.fecha===0||E.fecha===1))V8.ouve&&V8.ouve(al?'madeira pesada fecha':'a tranca cai, o portão abre',GX,GZ,1);E.fecha=n;}}
    const pd=hyp(q[0]-PO,q[1]-(V0+W+2.6)),alvo=pd<2.7?1:0;if(E.post!==alvo)E.post=Math.max(0,Math.min(1,E.post+(alvo?1:-1)*dt/.9));
    if(D.obra.visible&&(!visto||Math.abs(ultA-E.fecha)>1e-4||Math.abs(ultP-E.post)>1e-4)){visto=true;ultA=E.fecha;ultP=E.post;poe();}};
  /* o posto de quem vela: banco e braseiro do lado de dentro, sob o portão */
  const BU=PO+5.4,BV=9.3,[cx,cz]=D.mundo(BU,BV),[px,pz]=D.mundo(BU,BV-1),fx=px-cx,fz=pz-cz,rx=fz,rz=-fx;
  {const{casa,cor,em,LAESC,MATS}=V8.derKit,k=casa(3);k.cor=cor;k.banco(0,0,1.7);k.fofo(-.45,.50,0,.5,.07,.26,LAESC,.1);
   /* braseiro: cesto de ferro sobre três pés */const x=1.45,z=.25;for(const[y,r]of[[.46,.20],[.60,.25],[.74,.28]])k.ferro(new THREE.TorusGeometry(r,.013,5,22),em(x,y,z,0,PI/2),.25);for(let i=0;i<10;i++){const a=i*.628;k.L.f.push([cor(new THREE.CylinderGeometry(.009,.009,.31,5),[1,1,1]),em(x+Math.cos(a)*.24,.60,z+Math.sin(a)*.24,-a,0,-.26),.25]);}for(let i=0;i<3;i++){const a=i*2.094;k.pau([x+Math.cos(a)*.30,0,z+Math.sin(a)*.30],[x+Math.cos(a)*.15,.47,z+Math.sin(a)*.15],.035,.035,.3);}k.ferro(new THREE.CircleGeometry(.20,16),em(x,.47,z,0,-PI/2));
   for(let i=0;i<22;i++){const a=i*2.4,r=.045*Math.sqrt(i);k.L[i%3?'b':'l'].push(i%3?[new THREE.DodecahedronGeometry(.045+.02*(i%4)/3),em(x+Math.cos(a)*r,.53+(i%5)*.022,z+Math.sin(a)*r,i),1]:[cor(new THREE.DodecahedronGeometry(.055),[.03,.026,.024]),em(x+Math.cos(a)*r,.56+(i%4)*.02,z+Math.sin(a)*r,i),1]);}k.col.push([x,z,.28,.28]);
   const g=new THREE.Group();g.position.set(cx,K.piso(BU,BV)+D.DH,cz);g.rotation.y=Math.atan2(fx,fz);g.userData.keep=true;g.name='der_vigilia';for(const[n,m]of MATS())if(k.L[n].length)g.add(V8.junta(k.L[n],m,'derMoveis',n==='m'||n==='p'));const b=new THREE.PointLight(0xff8a3c,3.2,9,1.5);b.position.set(x-.25,1.55,z+.35);g.add(b);g.visible=false;scene.add(g);V8.derMoveis.push({g,x:cx,z:cz});D.segura(k,cx,cz,rx,rz,fx,fz,2,1);E.W=(a,b)=>[cx+rx*a+fx*b,cz+rz*a+fz*b];}
  /* ================= QUEM FICA ================= */
  /* a regra geral recolhe todos com névoa ou noite; o padre é quem fica. Só a tempestade o tira dali */
  const _v=villagerSchedule;villagerSchedule=function(v){if(v.p==='remigio'&&!v.dead&&!(weather.cur.storm>.5)){const h=dayCycle.hour;if(h>=17&&h<22||h>=4.6&&h<6.8){const z=G.remigio.z[0];return{x:z[1],z:z[2],mode:'posto'};}}return _v(v);};
  /* quem velou com ele uma noite dá a ele um lugar: na missa seguinte, sai da porta e fica entre os últimos bancos */
  const T0=G.remigio.t,Z1=G.remigio.z[1].slice(),sabe=()=>{G.remigio.t=E.velou?'Inês mandou o menino me buscar. «Pode ficar no último banco.» Faz quarenta dias que ninguém me manda sentar.':T0;const[x,z]=E.velou?D.mundo(D.IG.u-17.2,D.IG.v+2.9):[Z1[1],Z1[2]];G.remigio.z[1][1]=x;G.remigio.z[1][2]=z;};
  {const _p=V8.paraSave;V8.paraSave=(...a)=>({..._p(...a),velou:E.velou});const _a=applySave;applySave=function(d){_a(d);E.velou=+(d&&d.v8&&d.v8.velou)||0;sabe();visto=false;};}
  /* ================= O QUE SE FAZ ================= */
  const it=(u,v,r,t,fn,cond)=>{const[x,z]=D.mundo(u,v);return addInteract('vila',x,z,r,t,fn,{cond});},eu=()=>D.local(player.pos.x,player.pos.z),fechado=()=>E.fecha>.97;
  const FRESTA=['Névoa encostada na madeira, parada, da altura de um homem. Ela não entra pelo postigo, que está aberto. Ela fica no portão.','Marcas de pé descalço na lama. Chegam até o portão, viram de lado e seguem para o postigo. Do lado de dentro não tem nenhuma.','Um homem de costas, longe, na estrada. Você conta até trinta. Ele não anda, e está mais perto.'];
  it(PO+1.1,V0,1.7,'Olhar pela fresta',()=>showDialogue('A fresta',FRESTA[(gameDay||1)%3]),()=>fechado()&&eu()[0]>PO);
  it(PO-1.1,V0,1.9,'Bater no portão',()=>showDialogue('O portão','Ninguém abre. Do lado, o postigo está encostado, com uma lamparina acesa. A madeira dele está gasta na altura da mão. A do portão, não.'),()=>fechado()&&eu()[0]<PO);
  const VELA=['À uma da manhã, três batidas no portão. O padre não se mexe. «Quem volta não bate.» Vocês esperam. Às quatro, alguém entra pelo postigo, descalço, pede desculpa pela hora e sobe para a Casa de Receber.','Duas batidas. Depois, o seu nome, na sua voz. O padre põe a mão no seu braço até parar. De manhã há terra fresca no pé do portão, em monte, como se tivessem cavado de baixo.','Ninguém bate. O padre conta os onze nomes em voz baixa. No décimo segundo ele para, porque nunca houve um décimo segundo, e alguém lá fora completou.'];
  {const[x,z]=E.W(0,.55);addInteract('vila',x,z,1.5,'Velar o portão com o padre até de manhã',()=>{const h=dayCycle.hour,n=h<5?5.3-h:29.3-h,b=document.getElementById('fade');b.style.opacity=1;setTimeout(()=>{if(h+n>=24)lastHourSeen=23.9;setDayHour((h+n)%24);player.fatigue=Math.min(100,(player.fatigue||0)+25);player.hunger=Math.max(8,player.hunger-18);player.cold=Math.min(100,(player.cold||0)+8);const t=VELA[E.velou%3];E.velou++;sabe();saveGame();b.style.opacity=0;showDialogue('A noite no portão',t);},900);},{cond:()=>{const h=dayCycle.hour,v=V8.corpoDe.remigio;return h>=19&&h<22&&!!v&&!v.dead&&v.g.visible&&hyp(v.pos.x-x,v.pos.z-z)<6;}});}
}
