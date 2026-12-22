/* SALMOURA LACUSTRE, fase 1: a única fonte de medidas. Metros.
   u = x + 300 (leste +), v = z − 2200 (sul +), h = altura sobre a água do lago (jogo: y = h − 6). */
export const OX=-300,OZ=2200,AGUA=-6;
const hyp=Math.hypot,mix=(a,b,t)=>a+(b-a)*t,cl=(x,a,b)=>Math.min(b,Math.max(a,x));
/* curva suave pelos pontos, em passos de ~1,5 m */
export const curva=(P,st=1.5)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)],n=Math.max(1,Math.round(hyp(c[0]-b[0],c[1]-b[1])/st));for(let k=0;k<n;k++){const t=k/n,f=q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t);o.push(b.map((_,q)=>f(q)));}}o.push(P[P.length-1]);return o;};
/* desloca uma linha para o lado: + é a esquerda de quem anda */
export const desloca=(L,d)=>L.map((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],l=hyp(b[0]-a[0],b[1]-a[1])||1,q=typeof d==='function'?d(p,i):d;return[p[0]+(b[1]-a[1])/l*q,p[1]-(b[0]-a[0])/l*q];});
export const perto=(L,u,v)=>{let m=1e9,o=null;for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],x=b[0]-a[0],y=b[1]-a[1],l2=x*x+y*y||1e-9,t=cl(((u-a[0])*x+(v-a[1])*y)/l2,0,1),d=hyp(a[0]+x*t-u,a[1]+y*t-v);if(d<m){m=d;o={d,i:i-1+t,h:a.length>2&&b.length>2?mix(a[2],b[2],t):null};}}return o;};
/* ================= NÍVEIS ================= */
export const N={agua:0,mare:.25,lota:.70,cais:1.05,rua:1.35,mercado:1.45,balanca:2.15,casa:1.95,armazem:2.35,capela:1.80,farol:1.55,dique:.75,tanque:.28};
/* ================= CANAIS: eixo, largura de água, fundo ================= */
export const CANAIS={
 sino:{nome:'Canal do Sino',w:7.4,fundo:-3,L:curva([[8.6,-3.6],[11.2,1.5],[13,8],[13,14],[11,26],[4,42],[-6.5,56],[-12.5,72],[-11.5,90],[-17,108],[-27,126],[-34,152]])},
 redes:{nome:'Canal das Redes',w:4.8,fundo:-2.6,L:curva([[3.6,42.6],[20,50],[38,47.5],[56,54],[72,68],[84,88]])},
 sal:{nome:'Canal do Sal',w:5.6,fundo:-2.6,L:curva([[-11.8,86],[-30,87],[-47,79],[-62,66],[-78,54],[-95,42],[-108,27],[-113,12]])},
 becoL:{nome:'Beco d’Água',w:3.4,fundo:-2,L:curva([[13,13],[27,13],[39,21],[42,34],[38.5,47.5]])},
 becoO:{nome:'Beco das Velas',w:3.4,fundo:-2,L:curva([[8,34],[-9,29.5],[-27,27],[-45,33],[-55,44],[-59,56],[-60.5,67]])}};
/* ================= PONTES: centro, rumo, vão, largura, crista e topo livre ================= */
/* a bacia da chegada foi somada depois: k continua contando do ponto antigo */export const KS=(c,k)=>c==='sino'?(k*156+11.6)/167.6:k;
const eixo=(c,k)=>{k=KS(c,k);const L=CANAIS[c].L,i=cl(Math.round(k*(L.length-1)),1,L.length-2),a=L[i-1],b=L[i+1],l=hyp(b[0]-a[0],b[1]-a[1]);return{u:L[i][0],v:L[i][1],t:[(b[0]-a[0])/l,(b[1]-a[1])/l]};};
const ponte=(id,nome,c,k,l,w,h0,hc,o={})=>{const e=eixo(c,k);return{id,nome,c,u:e.u,v:e.v,d:[e.t[1],-e.t[0]],l,w,h0,hc,h1:o.h1??h0,...o};};
export const PONTES=[
 ponte('chegada','Ponte da Chegada','sino',.115,13.2,2.8,1.35,2.85),
 ponte('capela','Ponte dos Afogados','sino',.385,13.6,2.6,1.35,2.85,{h1:1.45}),
 ponte('balsa','Ponte do Sal','sal',.17,12.6,2.8,1.35,2.82,{h1:1.45}),
 ponte('redeA','Ponte das Redes','redes',.10,9.4,2.6,1.35,2.10),
 ponte('redeB','Ponte do Peixe Seco','redes',.47,9.2,2.2,1.30,2.10),
 ponte('becoL1','Pontilhão do Beco','becoL',.62,7.0,2.0,1.35,1.95),

 ponte('becoO2','Pontilhão do Mercado','becoO',.45,7.0,2.4,1.35,1.95),
 ponte('becoO3','Pontilhão do Cais','becoO',.93,7.6,3.0,1.05,1.95)];
const ESP=.34;/* tábua e viga: do piso ao lado de baixo */
/* altura do piso da ponte em (u,v), ou null; s = posição no vão (−1 a 1) */
export const naPonte=(p,u,v,m=0)=>{const a=u-p.u,b=v-p.v,s=(a*p.d[0]+b*p.d[1])/(p.l/2),w=Math.abs(-a*p.d[1]+b*p.d[0]);return Math.abs(s)<=1+m&&w<=p.w/2+m?s:null;};
export const hPonte=(p,s)=>{const e=mix(p.h1,p.h0,(s+1)/2);return e+(p.hc-(p.h0+p.h1)/2)*(1-s*s)*(1-.0*s);};
const fim=(id,s)=>{const p=PONTES.find(q=>q.id===id);return[p.u+p.d[0]*(p.l/2-.35)*s,p.v+p.d[1]*(p.l/2-.35)*s];};
/* ================= RUAS DE TÁBUA (u, v, h) ================= */
const nivel=(L,H)=>L.map((p,i)=>{const t=i/(L.length-1)*(H.length-1),k=Math.min(H.length-2,Math.floor(t)),f=t-k;return[p[0],p[1],mix(H[k],H[k+1],f*f*(3-2*f))];});
const beira=(c,a,b,lado,d,H)=>{a=KS(c,a);b=KS(c,b);const L=CANAIS[c].L,n=L.length-1,w=CANAIS[c].w;return nivel(desloca(L,lado*(w/2+d)).slice(Math.round(a*n),Math.round(b*n)+1),H);};
/* onde uma rua cruza a boca de um beco, o pontilhão nasce no cruzamento e no rumo da rua; a rua vira dois pedaços */
const TABUAS=beira('sino',.05,.40,-1,1.9,[1.35,1.7,1.45,1.35,1.05,1.45]),BEIRAN=beira('redes',.06,.90,1,1.5,[1.35,1.6,1.35,1.35,1.05,1.45,1.6,1.2]);
const parte=(R,id,nome,c,l,w)=>{let m=1e9,k=0;R.forEach((p,i)=>{const d=perto(CANAIS[c].L,p[0],p[1]).d;if(d<m){m=d;k=i;}});const a=R[k-1],b=R[k+1],n=hyp(b[0]-a[0],b[1]-a[1]),p={id,nome,c,u:R[k][0],v:R[k][1],d:[(b[0]-a[0])/n,(b[1]-a[1])/n],l,w,h0:1.35,h1:1.35,hc:1.95};PONTES.push(p);const S=q=>((q[0]-p.u)*p.d[0]+(q[1]-p.v)*p.d[1])/(l/2),g=Math.round(6/1.5),f=(q,i,j)=>[q[0],q[1],mix(1.35,q[2],Math.min(1,Math.abs(i-j)/g))];
 const i0=R.findIndex((q,i)=>i<k&&S(q)>-.98&&hyp(q[0]-p.u,q[1]-p.v)<l),i1=R.findLastIndex((q,i)=>i>k&&S(q)<.98&&hyp(q[0]-p.u,q[1]-p.v)<l);return[R.slice(0,i0+1).map((q,i)=>f(q,i,i0)),R.slice(i1).map((q,i)=>f(q,i,0))];};
const[T1,T2]=parte(TABUAS,'becoO1','Pontilhão da Rua','becoO',7.6,3.2),[B1,B2]=parte(BEIRAN,'becoL2','Pontilhão da Beira','becoL',7.4,2.4);
const CAIS=beira('sal',.50,.80,-1,2.7,[1.05,1.05,1.05,1.05]);
export const RUAS=[
 {id:'rampa',w:3.6,L:[[.3,-7,.36],[.3,-1,1.05],[1.2,5,1.35]]},
 {id:'tabuas',nome:'Rua das Tábuas',w:3.2,L:[[1.2,5,1.35],[5.2,9,1.35],...T1]},{id:'tabuas2',w:3.2,L:T2},
 {id:'redesN',nome:'Rua das Redes',w:2.8,L:beira('sino',.06,.215,1,1.7,[1.35,1.35,1.75,1.35])},
 {id:'redesS',w:2.8,L:[...beira('sino',.27,.43,1,1.7,[1.35,1.7,1.35,1.45])]},
 {id:'beiraN',nome:'Beira do Peixe Seco',w:2.4,L:B1},{id:'beiraN2',w:2.4,L:B2},
 {id:'beiraS',w:2.4,L:beira('redes',.06,.97,-1,1.5,[1.35,1.05,1.5,1.3,1.6,1.2,.7])},
 {id:'fora',nome:'Passadiço de Fora',w:2.0,L:nivel(curva([fim('becoL1',-1),[36.8,33],[36.3,37],[35.5,43.5]]),[1.35,1.6,1.35])},
 {id:'fora2',w:2.0,L:nivel(curva([fim('becoL1',1),[47,28],[52,30],[59,36],[62,44],[61,53.5]]),[1.35,1.7,1.35,1.1,1.4])},
 {id:'sal',nome:'Rua do Sal',w:2.6,L:nivel(curva([[1.2,5],[-12,6],[-30,10],[-46,12.5],[-60,16],[-74,14.5]]),[1.35,1.6,1.3,1.75,1.35,1.7])},
 {id:'sal2',w:2.6,L:nivel(curva([[-74,14.5],[-85,11.5],[-96,8],[-105.5,7]]),[1.7,1.6,1.1,.80])},
 {id:'sal3',nome:'Prancha das Salinas',w:1.6,L:[[-105.5,7,.80],[-109.2,4.0,.78],[-112.2,2.5,.77],[-114.9,2.2,.76]]},
 {id:'miolo',nome:'Travessa das Velas',w:2.2,L:nivel(curva([[-31,10],[-30.5,17],fim('becoO2',-1)]),[1.32,1.7,1.35])},
 {id:'miolo2',w:2.6,L:nivel(curva([fim('becoO2',1),[-32.5,40],[-33,50]]),[1.35,1.7,2.15])},
 {id:'cais',nome:'Cais do Sal',w:5.2,L:CAIS},
 {id:'cais2',w:2.4,L:nivel(curva([fim('becoO3',1),[-52,63],[-46.5,63]]),[1.05,1.2,1.45])},
 {id:'liga1',w:3,L:[[...fim('becoO3',-1),1.05],[-65.6,57.7,1.05],[CAIS[1][0],CAIS[1][1],1.05]]},
 {id:'liga2',w:2.6,L:[[...fim('capela',1),1.35],[-1.2,65.8,1.45]]},
 {id:'liga4',w:3.2,L:[[...fim('balsa',-1),1.45],[-31.4,76.5,1.45]]},
 {id:'liga3',w:2.6,L:[[...fim('balsa',1),1.35],[-29.5,93.5,1.35]]},
 {id:'sino',nome:'Passadiço do Sino',w:2.4,L:nivel(curva([[-29.5,93.5],[-31,104],[-36,114],[-41.5,123]]),[1.35,1.05,1.6,1.55])},
 {id:'afogados',nome:'Tábua que Afunda',w:2.0,L:nivel(curva([[-29.5,93.6],[-37,93],[-44,87.2],[-53,79.6],[-63,71.2],[-66.5,68]]),[1.35,1.3,1.0,.8,.7])},
 {id:'afunda',w:2.0,L:[[-66.5,68,.7],[-72,69,.05]]}];
/* ligações curtas entre ponte e rua: largas, niveladas pelo ponto da ponte */
/* ================= PLATAFORMAS (polígono, altura) ================= */
export const PLATS=[
 {id:'lota',nome:'Lota: o peixe chega',h:N.lota,P:[[-16.6,58],[-20.5,58],[-21,80.5],[-44,76],[-43.8,77.4],[-33.2,83.2],[-18,82.8]].map(p=>p)},
 {id:'mercado',nome:'Mercado',h:N.mercado,P:[[-14.8,52.5],[-26,50],[-46,55],[-49.5,63],[-45,73.4],[-31,79.6],[-20.6,79.6],[-20,58.5]]},
 {id:'balanca',nome:'Balança do Sal',h:N.balanca,P:[[-27,46.5],[-44,50.5],[-46.8,57],[-41,64.4],[-29.5,62.5],[-26,54]]},
 {id:'capela',nome:'Ilhota da Capela',h:N.capela,P:[[1.5,67.6],[6.5,69.2],[10,76],[9.2,85],[3.5,90.5],[-2.6,89.5],[-5.6,82],[-5.4,74],[-2.4,69]]},
 {id:'farol',nome:'Base do Farol',h:N.farol,P:[[-47.5,122],[-39,121.5],[-36.6,126],[-37.2,134],[-42,138.6],[-49,136.6],[-51.5,129]]}];
/* escadas entre níveis: do meio do degrau de baixo ao de cima */
export const ESC=[
 {a:[-22.9,58.6,N.lota],b:[-24.6,58.6,N.mercado],w:0},
 {id:'lotaL',a:[-18.6,66,N.lota],b:[-21.6,66,N.mercado],w:4.2},{id:'lotaS',a:[-24.6,82.4,N.lota],b:[-24.4,78.9,N.mercado],w:4.6},{id:'lotaO',a:[-41.2,77.6,N.lota],b:[-39.9,74.4,N.mercado],w:3.4},
 {id:'balS',a:[-34.4,65.2,N.mercado],b:[-34.9,62.2,N.balanca],w:4.4},{id:'balL',a:[-24.4,57.4,N.mercado],b:[-27.8,57,N.balanca],w:3.6},
 {id:'cap',a:[-1.2,65.6,1.45],b:[.6,69.6,N.capela],w:3.0},
 /* escadas que descem para a água: a troca de camada acontece no pé delas */
 {id:'aguaCheg',agua:1,a:[8.9,13.2,.18],b:[6.4,13.2,1.4],w:1.5},{id:'aguaLota',agua:1,a:[-15.6,74,.18],b:[-18.6,74,N.lota],w:2.2},{id:'aguaCap',agua:1,a:[-8.0,79.5,.18],b:[-4.4,79.5,N.capela],w:2.6},
 {id:'aguaRedes',agua:1,a:[27.6,50.6,.18],b:[27.9,53.6,1.45],w:1.4},{id:'aguaFarol',agua:1,a:[-34.0,130,.18],b:[-37.6,130,N.farol],w:2.0},{id:'aguaCais',agua:1,a:[-77.2,52.9,.18],b:[-75.7,50.7,1.05],w:1.8}].filter(e=>e.w);
/* ================= CONSTRUÇÕES ================= */
/* casa: [id, tipo de hoje, rua, posição na rua 0–1, lado, largura, fundo, pé-direito até o beiral, andares, telhado, giro] */
const F=(id,tipo,rua,s,lado,w,d,h,and,tel,g=0)=>({id,tipo,rua,s,lado,w,d,h,and,tel,g});
const LISTA=[
 F('barcos','barcos','redesN',.62,1,10.4,7.6,6.1,2,'telha',.03),F('credora','credora','sal',.60,1,9.4,7.4,6.0,2,'telha',-.03),F('rede','rede','redesS',.30,1,8.0,6.6,3.4,1,'junco',.05),F('estaleiro','estaleiro','beiraS',.80,-1,10.2,7.8,4.2,1,'junco',-.04),
 F('salCasa','sal','sal2',.42,-1,8.8,6.8,3.5,1,'junco',.05),F('fumo','fumo','beiraN2',.14,1,8.4,6.8,3.6,1,'junco',-.05),F('torto','torto','miolo',.55,1,7.8,6.6,5.9,2,'telha',.09),F('velas','velas','miolo2',.38,1,7.6,6.6,5.8,2,'junco',-.04),
 F('mastro','mastro','tabuas',.60,-1,7.6,6.4,3.4,1,'junco',.03),F('caldo','caldo','tabuas2',.42,-1,8.6,6.8,3.5,1,'telha',-.05),F('criancas','criancas','beiraN2',.42,1,7.8,6.4,3.4,1,'telha',.06),F('alga','alga','fora2',.6,1,7.4,6.4,3.3,1,'junco',-.06),
 F('botas','botas','beiraS',.48,-1,7.4,6.2,3.3,1,'junco',.06),F('passagem','passagem','sal',.24,1,8.2,6.6,3.5,1,'junco',-.03),F('alagada','alagada','afogados',.55,1,7.4,6.2,3.2,1,'junco',.10),F('vazia','vazia','sal',.80,-1,7.6,6.4,3.4,1,'telha',-.07)];
/* trechos de frente contínua onde cabem as casas novas: [rua, lado, s0, s1] */
const FRENTES=[['redesN',1,.02,.98],['redesS',1,.02,.98],['tabuas',-1,.2,.98],['tabuas2',-1,.02,.9],['sal',1,.06,.98],['sal',-1,.08,.98],['beiraN',1,.05,.98],['beiraN2',1,.02,.98],['beiraS',-1,.02,.95],['fora2',-1,.05,.95],['fora2',1,.05,.95],['miolo2',1,.05,.8],['miolo2',-1,.05,.8],['miolo',1,.1,.9],['miolo',-1,.1,.9],['sino',-1,.10,.62],['sal2',1,.1,.7],['afogados',1,.1,.9]];
export const rua=id=>RUAS.find(r=>r.id===id);
const noTrecho=(L,s)=>{let T=0;const S=[0];for(let i=1;i<L.length;i++)S.push(T+=hyp(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));const q=s*T;let i=1;while(i<L.length-1&&S[i]<q)i++;const t=(q-S[i-1])/(S[i]-S[i-1]||1),a=L[i-1],b=L[i],l=hyp(b[0]-a[0],b[1]-a[1])||1;return{p:[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)],t:[(b[0]-a[0])/l,(b[1]-a[1])/l],T};};
export const comprimento=L=>noTrecho(L,0).T;
const assenta=c=>{const r=rua(c.rua),e=noTrecho(r.L,c.s),n=[e.t[1]*c.lado,-e.t[0]*c.lado],q=r.w/2+c.d/2+1.15;/* varanda de 1,15 m entre a rua e a parede */
 const u=e.p[0]+n[0]*q,v=e.p[1]+n[1]*q,ry=Math.atan2(-n[0],-n[1])+c.g,h=c.id==='alagada'?e.p[2]+.04:Math.max(N.casa,e.p[2]+.45);/* a Casa Alagada desceu com a rua: a maré entra pelo fundo */return{...c,u,v,ry,piso:+h.toFixed(2),pr:e.p[2],porta:[e.p[0]+n[0]*(r.w/2+.5),e.p[1]+n[1]*(r.w/2+.5)]};};
export const cantos=(c,m=0)=>{const s=Math.sin(c.ry),k=Math.cos(c.ry),w=c.w/2+m,d=c.d/2+m;return[[-w,-d],[w,-d],[w,d],[-w,d]].map(([x,z])=>[c.u+x*k+z*s,c.v-x*s+z*k]);};
export const sobrepoe=(A,B)=>{for(const[P,Q]of[[A,B],[B,A]])for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],n=[b[1]-a[1],a[0]-b[0]],f=p=>p[0]*n[0]+p[1]*n[1],p=P.map(f),q=Q.map(f);if(Math.max(...p)<=Math.min(...q)||Math.max(...q)<=Math.min(...p))return false;}return true;};
export const noPol=(P,u,v)=>{let d=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>v)!==(b[1]>v)&&u<(b[0]-a[0])*(v-a[1])/(b[1]-a[1])+a[0])d=!d;}return d;};
/* armazéns: fundo para o beco, porta alta para o cais */
const arm=(id,k,w,d)=>{const L=CANAIS.sal.L,n=L.length-1,i=Math.round(k*n),a=L[i-1],b=L[i+1],l=hyp(b[0]-a[0],b[1]-a[1]),nn=[-(b[1]-a[1])/l*1,(b[0]-a[0])/l].map(q=>-q),s=(nn[1]<0?1:-1),m=[nn[0]*s,nn[1]*s],q=CANAIS.sal.w/2+5.4+3.4+d/2;return{id,u:L[i][0]+m[0]*q,v:L[i][1]+m[1]*q,ry:Math.atan2(-m[0],-m[1]),w,d,h:5.4,piso:N.armazem};};
export const ARMAZENS=[arm('A',0.545,11.0,15),arm('B',0.660,11.4,16),arm('C',0.800,10.8,13)];
export const CAPELA={u:2.2,v:81.6,ry:Math.atan2(-.30,-1),w:6.6,d:9.2,h:3.9,piso:N.capela};
export const AFOGADA={u:-76,v:75.5,ry:Math.atan2(7,-12),w:6.4,d:10};
export const FAROL={u:-43.6,v:129.6,ry:.12,base:7.4,h1:5.2,h2:8.2,topo:13.6};
export const MASTRO={u:-37.2,v:55.6};
export const GUINDASTES=[{u:-70.3,v:56.6,ry:2.4,h:8.2,l:6.4},{u:-91.5,v:40.2,ry:2.2,h:7.4,l:5.6},{u:-19.6,v:81.3,ry:.6,h:5.6,l:4.2}];
const BLOQ=[...ARMAZENS,CAPELA,AFOGADA].map(a=>cantos(a,.8));
const livre=c=>{const Q=cantos(c,.35),pts=[];for(let i=0;i<4;i++)for(let k=0;k<5;k++){const a=Q[i],b=Q[(i+1)%4];pts.push([mix(a[0],b[0],k/5),mix(a[1],b[1],k/5)]);}pts.push([c.u,c.v]);
 for(const p of pts){for(const k in CANAIS){const q=CANAIS[k];if(perto(q.L,...p).d<q.w/2+.35)return'canal '+k;}for(const r of RUAS)if(r.id!=='rampa'&&perto(r.L,...p).d<r.w/2+(r.id===c.rua?.15:.05))return'rua '+r.id;for(const g of PONTES)if(naPonte(g,...p,.12)!==null)return'ponte '+g.id;for(const f of PLATS)if(noPol(f.P,...p))return'plat '+f.id;if(p[1]<-7)return'margem';if(p[1]<2.5&&p[0]>-15&&p[0]<11)return'mirante';}
 for(const b of BLOQ)if(sobrepoe(Q,b))return'obra';return null;};
export const AVISOS=[];export const CASAS=[];
for(const f of LISTA){let ok=null;for(let k=0;k<60&&!ok;k++){const ds=(k%2?1:-1)*Math.ceil(k/2)*.012,c=assenta({...f,s:cl(f.s+ds,.02,.98)}),m=livre(c)||(CASAS.some(o=>sobrepoe(cantos(o,.45),cantos(c,.45)))?'casa':null);if(!m)ok=c;else if(!k)f.m=m;}if(ok)CASAS.push({...ok,antiga:1});else AVISOS.push(f.id+' não coube: '+f.m);}
{let s=9173;const R=()=>(s=s*16807%2147483647)/2147483647;let n=0;
 for(const[r,lado,a,b]of FRENTES){const T=comprimento(rua(r).L);for(let q=a;q<b;q+=.45/T){const w=7+R()*2.2,d=6.2+R()*1.1,dois=R()<.42,c=assenta({id:'n'+n,rua:r,s:q,lado,w,d,h:dois?5.6+R()*.6:3.2+R()*.5,and:dois?2:1,tel:R()<.55?'junco':'telha',g:(R()-.5)*.16});if(livre(c)||CASAS.some(o=>sobrepoe(cantos(o,.45),cantos(c,.45))))continue;CASAS.push(c);n++;}}}
/* ================= SALINAS: grade quebrada ================= */
export const SAL={tq:[],dique:.55};
{let s=771;const R=()=>(s=s*16807%2147483647)/2147483647;const ry=.10,k=Math.cos(ry),q=Math.sin(ry),U=(a,b)=>[-116-a*k+b*q,-24+a*q*.6+b*k];const col=[0,9.6,18.4,28.8,37.4,47,55.8,66,75,84.5],lin=[0,7.4,14.2,22,29.6,36.4];
 for(let j=0;j<lin.length-1;j++)for(let i=0;i<col.length-1;i++){if(i+j*1.7>10.6+R()*1.6||(i===0&&j===4))continue;const e=()=>(R()-.5)*1.0,p=[[col[i]+.7,lin[j]+.6],[col[i+1]-.7,lin[j]+.6],[col[i+1]-.7,lin[j+1]-.6],[col[i]+.7,lin[j+1]-.6]].map(([a,b])=>U(a+e(),b+e()*.7));SAL.tq.push({P:p,i,j,morto:R()<.12,h:N.tanque+(j%2)*.04});}}
SAL.area=SAL.tq.reduce((a,t)=>{let s=0;for(let i=0;i<4;i++){const p=t.P[i],q=t.P[(i+1)%4];s+=p[0]*q[1]-q[0]*p[1];}return a+Math.abs(s)/2;},0);
/* ================= BAIXIO: o lodo que segura as estacas ================= */
const ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);};
export const baixio=(u,v,h0)=>{/* h0: fundo de hoje sobre a água */const dentro=ss(-128,-112,u)*ss(104,88,u)*ss(150,128,v+Math.max(0,Math.abs(u+10)-60)*.5)*ss(-4,6,v);let h=mix(h0,-2+.35*Math.sin(u*.13)*Math.sin(v*.11+1),dentro*(h0<-2?1:0));/* bancos de lodo com junco entre os canais: é por eles que o canal se lê como rua */
 const lo=.5+.28*Math.sin(u*.17+1.3)*Math.sin(v*.15+.4)+.22*Math.sin(u*.07-v*.09+2.1);h=mix(h,.16+.10*Math.sin(u*.9)*Math.sin(v*.8),dentro*ss(.27,.36,lo-.30*Math.max(ss(27,17,hyp(u+31,v-66)),ss(19,12,hyp(u-2,v-79)),ss(24,14,hyp(u+44,v-130))))*ss(122,100,v));
 for(const k in CANAIS){const c=CANAIS[k],d=perto(c.L,u,v).d;if(d<c.w/2+3)h=Math.min(h,mix(c.fundo,h,ss(c.w/2-.4,c.w/2+.9,d)));}return h;};
