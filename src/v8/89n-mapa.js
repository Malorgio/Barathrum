/* ---------- MAPA EM TRÊS NÍVEIS (auditoria da interface, fase 5) ----------
   M abre e fecha. Q e E trocam o nível: a vila (ou a área onde você está), o vale e a província.
   A província é o desenho gravado do estudo de Felipe (docs/estudos/mapa.html), no traço do mapa
   de referência (docs/referencias/mapa-provincia.jpg): montanhas em hachura, matas em árvores,
   rios desenhados, nomes em Cinzel com legenda em itálico. Desenhado uma vez e guardado. */
{
  const NIV=['regional','global','provincia'],NOME={regional:'Vila',global:'Vale',provincia:'Província'};
  let prov=null;
  const desenhaProvincia=c=>{
const g=c.getContext('2d'),W=2560,H=1530,K=252;let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647,r=(a,b)=>a+R()*(b-a);
const X=x=>W*.505+x*K,Y=z=>H*.475+z*K,INK='#33241a',TAN='#c8b08a';
g.fillStyle=TAN;g.fillRect(0,0,W,H);
for(let i=0;i<260;i++){const x=r(0,W),y=r(0,H),q=r(60,420),G=g.createRadialGradient(x,y,0,x,y,q),d=R()<.55;G.addColorStop(0,d?'rgba(88,56,28,.075)':'rgba(236,216,176,.10)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(x-q,y-q,2*q,2*q)}
for(let i=0;i<26000;i++){g.fillStyle=R()<.5?'rgba(60,36,16,.06)':'rgba(255,238,200,.07)';g.fillRect(r(0,W),r(0,H),r(1,9),1.2)}
for(const x of[W/3,2*W/3]){const G=g.createLinearGradient(x-26,0,x+26,0);G.addColorStop(0,'rgba(60,36,16,0)');G.addColorStop(.48,'rgba(60,36,16,.20)');G.addColorStop(.52,'rgba(255,240,205,.20)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(x-26,0,52,H)}
const ln=(p,w,col=INK,fill,wob=1.4)=>{g.beginPath();p.forEach(([x,y],i)=>{const a=x+r(-wob,wob),b=y+r(-wob,wob);i?g.lineTo(a,b):g.moveTo(a,b)});if(fill){g.fillStyle=fill;g.fill()}g.strokeStyle=col;g.lineWidth=w;g.lineJoin=g.lineCap='round';g.stroke()};
const cur=(P,n=26)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],d=P[i+1],e=P[i+2]||d;for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t*t+(3*b[j]-a[j]-3*d[j]+e[j])*t*t*t);o.push([f(0),f(1)])}}o.push(P[P.length-1]);return o};
const km=P=>P.map(([x,z])=>[X(x),Y(z)]);
const ROADS={Ferrugal:[[-.17,-.05],[-.55,-.35],[-.7,-.85],[-1.25,-1.0],[-1.35,-1.4],[-1.9,-1.6]],Aurelia:[[.18,-.03],[.7,-.3],[1.2,.05],[1.75,-.25],[2.2,-.75],[3,-.7]],Ukhumar:[[.15,.1],[.6,.5],[.7,1.05],[1.4,1.2],[1.75,1.85],[2.5,1.8],[2.9,2.4]],Salmoura:[[0,.2],[-.3,.6],[.05,1.05],[-.35,1.5],[-.1,1.95],[-.3,2.2]],Derradeira:[[-.18,.04],[-.75,.3],[-1.2,0],[-1.8,.35],[-2.3,.2],[-2.75,.75],[-3.6,.9]]};
const LEN={};for(const k in ROADS){ROADS[k]=cur(ROADS[k]);let L=0;ROADS[k].forEach((p,i,a)=>{if(i)L+=Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])});LEN[k]=L}
const C={Ferrugal:[-1.9,-1.6],Aurelia:[3,-.7],Ukhumar:[2.9,2.4],Salmoura:[-.3,2.28],Derradeira:[-3.6,.9],Vila:[0,0]};
const all=Object.values(ROADS).flat();const dR=(x,z)=>Math.min(...all.map(p=>Math.hypot(p[0]-x,p[1]-z)));const dC=(x,z)=>Math.min(...Object.values(C).map(p=>Math.hypot(p[0]-x,(p[1]-z)*1.15)));
/* agua */
const lago=cur([[-1.5,2.35],[-1.2,2.05],[-.7,2.3],[-.2,2.42],[.3,2.28],[.75,2.45],[.9,2.8],[.3,3.02],[-.7,3.0],[-1.4,2.8],[-1.5,2.35]]);ln(km(lago),4,INK,'rgba(74,92,92,.42)',1);
for(let k=1;k<4;k++){g.globalAlpha=.5-.12*k;ln(km(lago.map(([x,z])=>[-.3+(x+.3)*(1-k*.045),2.64+(z-2.64)*(1-k*.1)])),1.6,INK,null,.8)}g.globalAlpha=1;
const rio=(P,w)=>{const p=km(cur(P));ln(p,w+5,INK,null,1);ln(p,w,'#97957f',null,.6)};rio([[-2.4,-2.1],[-2.7,-1.2],[-2.15,-.6],[-1.6,.65],[-.95,.95],[-.9,1.6],[-1.1,2.1]],9);rio([[1.6,-1.9],[1.35,-1.1],[1.65,-.5],[1.2,.3],[1.4,.95],[.95,1.5],[1.05,1.95],[.65,2.35]],8);
/* pantano */
for(let i=0;i<150;i++){const x=r(-2.55,-1.15),z=r(.65,1.75);if(dR(x,z)<.1||Math.hypot((x+1.85)/.75,(z-1.2)/.55)>1)continue;const a=X(x),b=Y(z);ln([[a-13,b],[a+13,b]],1.6,INK,null,.6);for(const d of[-6,0,6])ln([[a+d,b],[a+d*1.6,b-r(9,15)]],1.6,INK,null,.5)}
/* arvores e montes em ordem de profundidade */
const T=[];const bosque=(cx,cz,rx,rz,n,t)=>{for(let i=0;i<n;i++){const a=r(0,6.28),q=Math.sqrt(R()),x=cx+Math.cos(a)*q*rx,z=cz+Math.sin(a)*q*rz;if(dR(x,z)<.085||dC(x,z)<.42)continue;T.push([z,'t',x,t])}};
bosque(-2.5,-.35,.95,.55,150,0);bosque(-.9,-.15,.4,.3,30,0);bosque(1.9,.75,.65,.42,90,0);bosque(-.75,1.6,.5,.4,40,1);bosque(.55,-1.0,.5,.35,50,1);bosque(3.5,.8,.6,.45,60,1);
const serra=(P,n,h0,h1,nv)=>{const p=cur(P);for(let i=0;i<n;i++){const q=p[Math.floor(i/n*p.length)],x=q[0]+r(-.14,.14),z=q[1]+r(-.2,.2);if(dR(x,z)<.12||dC(x,z)<.36)continue;T.push([z,'m',x,r(h0,h1),nv])}};
serra([[-4.4,-1.7],[-3.2,-2.1],[-2.2,-2.2],[-1,-2.1],[.2,-2.12],[1.2,-2.15],[2.6,-2.1],[4.2,-1.9]],46,95,185,1);serra([[-3.1,-1.4],[-2.5,-1.35],[-1.1,-1.75],[-.3,-1.6]],13,70,120,1);serra([[4.4,-1.5],[4.3,-.3],[4.5,.9]],10,60,110,0);
T.sort((a,b)=>a[0]-b[0]).forEach(t=>{const x=X(t[2]),y=Y(t[0]);if(t[1]==='t'){const h=r(26,40);if(t[3]){ln([[x,y],[x,y-h]],2);for(let k=0;k<4;k++){const q=y-h*(.4+k*.17);ln([[x,q],[x+(k%2?1:-1)*r(7,13),q-r(5,11)]],1.5,INK,null,.8)}}else{ln([[x-h*.3,y-5],[x-h*.16,y-h*.5],[x,y-h],[x+h*.16,y-h*.5],[x+h*.3,y-5],[x-h*.3,y-5]],1.8,INK,'rgba(92,84,58,.62)',1.2);ln([[x,y-4],[x,y+4]],2)}}
else{const h=t[3],w=h*r(.62,.8),k=r(-.12,.12)*w;const L=[[x-w,y],[x-w*.55,y-h*.42],[x-w*.28,y-h*.62],[x+k,y-h]],Q=[[x+k,y-h],[x+w*.2,y-h*.7],[x+w*.42,y-h*.36],[x+w,y]];const MG=g.createLinearGradient(0,y-h,0,y);MG.addColorStop(0,'#c6af88');MG.addColorStop(.6,'rgba(184,160,120,.96)');MG.addColorStop(1,'rgba(178,152,112,0)');ln([...L,...Q],0.1,'transparent',MG,0);ln([[x+k,y-h],[x+k+w*.06,y-h*.6],[x-w*.02,y-h*.3],[x+w*.12,y],[x+w,y],[x+w*.42,y-h*.36],[x+w*.2,y-h*.7]],.1,'transparent',(()=>{const q=g.createLinearGradient(0,y-h,0,y);q.addColorStop(0,'rgba(70,46,26,.36)');q.addColorStop(1,'rgba(70,46,26,0)');return q})(),0);ln(L,3.4);ln(Q,3.8);ln([[x+k,y-h],[x+k+w*.06,y-h*.6],[x-w*.02,y-h*.3]],2);for(let i=1;i<8;i++){const f=i/9,a=x+k+(w*.95-k)*f,b=y-h*(1-f);ln([[a-4,b+6],[a-w*.16-4,b+h*.16+8]],1.4,INK,null,.8)}if(t[4])ln([[x+k-w*.17,y-h*.78],[x+k-w*.05,y-h*.7],[x+k+w*.04,y-h*.78],[x+k+w*.15,y-h*.72]],2)}});
/* estradas com marcos e abrigos */
for(const k in ROADS){const p=km(ROADS[k]);ln(p,13,TAN,null,0);const a=[],b=[];p.forEach((q,i)=>{const n=p[i+1]||q,m=p[i-1]||q,dx=n[0]-m[0],dy=n[1]-m[1],l=Math.hypot(dx,dy)||1;a.push([q[0]-dy/l*5,q[1]+dx/l*5]);b.push([q[0]+dy/l*5,q[1]-dx/l*5])});ln(a,2.2,INK,null,.8);ln(b,2.2,INK,null,.8);
let L=0,nx=.5,ct=0;ROADS[k].forEach((q,i,A)=>{if(i)L+=Math.hypot(q[0]-A[i-1][0],q[1]-A[i-1][1]);if(L>nx&&L<LEN[k]-.45){nx+=.62;ct++;const x=X(q[0])+22,y=Y(q[1])-6;if(ct%2===0){ln([[x-13,y],[x-13,y-13],[x,y-25],[x+13,y-13],[x+13,y],[x-13,y]],2.4,INK,'#c9b28c',.6)}else{ln([[x,y],[x,y-27],[x+11,y-27]],2.6,INK,null,.6);g.beginPath();g.arc(x+11,y-20,5,0,7);g.fillStyle='#8a3a22';g.fill()}}})}
/* cidades */
const lim=(x,y,q)=>{const G=g.createRadialGradient(x,y,q*.3,x,y,q);G.addColorStop(0,'rgba(212,190,150,.95)');G.addColorStop(1,'rgba(212,190,150,0)');g.fillStyle=G;g.fillRect(x-q,y-q,2*q,2*q)};
const P='#d3bd95',casa=(x,y,w,h,t=.6)=>{ln([[x,y],[x,y-h],[x+w/2,y-h-w*t],[x+w,y-h],[x+w,y],[x,y]],2.4,INK,P,.8);ln([[x,y-h],[x+w,y-h]],1.6,INK,null,.6)},tor=(x,y,w,h,t)=>{ln([[x,y],[x,y-h],[x+w,y-h],[x+w,y],[x,y]],2.6,INK,P,.7);t==='c'?ln([[x-3,y-h],[x+w/2,y-h-w*1.5],[x+w+3,y-h],[x-3,y-h]],2.6,INK,'#6b5238',.7):ln([[x-3,y-h],[x-3,y-h-7],[x+w/3,y-h-7],[x+w/3,y-h],[x+w*2/3,y-h],[x+w*2/3,y-h-7],[x+w+3,y-h-7],[x+w+3,y-h]],2.4,INK,P,.5)};
let x,y;
[x,y]=km([C.Vila])[0];lim(x,y,105);casa(x-62,y+16,30,15);casa(x+30,y+14,32,15);casa(x-44,y+42,28,14);casa(x+16,y+44,30,15);tor(x-11,y+4,22,38,'c');ln([[x,y-67],[x,y-87]],2.4);ln([[x-7,y-80],[x+7,y-80]],2.4);for(let i=0;i<20;i++){const a=i/20*6.283;g.beginPath();g.arc(x+Math.cos(a)*96,y+6+Math.sin(a)*66,4,0,7);g.fillStyle='#8a3a22';g.fill()}
[x,y]=km([C.Aurelia])[0];lim(x,y,150);tor(x-24,y-14,30,84,'c');tor(x+16,y-12,22,56,'c');casa(x-74,y-4,38,30,.8);casa(x+44,y-4,40,28,.8);ln([[x-104,y+40],[x-104,y+4],[x+104,y+4],[x+104,y+40],[x-104,y+40]],3,INK,P,.8);for(let i=0;i<7;i++){const a=x-80+i*26.5;g.beginPath();g.moveTo(a-8,y+40);g.lineTo(a-8,y+24);g.arc(a,y+24,8,Math.PI,0);g.lineTo(a+8,y+40);g.fillStyle='rgba(60,38,20,.55)';g.fill();g.lineWidth=1.8;g.strokeStyle=INK;g.stroke()}tor(x-120,y+42,26,52);tor(x+94,y+42,26,52);
[x,y]=km([C.Ukhumar])[0];lim(x,y,150);for(const[d,h,w]of[[-92,58,40],[-38,112,60],[34,78,46],[86,48,34]]){const a=x+d,b=y+36;ln([[a-w/2,b],[a-w*.52,b-h*.55],[a-w*.3,b-h*.95],[a,b-h],[a+w*.3,b-h*.95],[a+w*.52,b-h*.55],[a+w/2,b],[a-w/2,b]],2.8,INK,'#b98e6a',1);ln([[a-w*.3,b-h*.62],[a-w*.1,b-h*.6]],3.4);ln([[a+w*.1,b-h*.6],[a+w*.3,b-h*.62]],3.4);ln([[a,b-h*.64],[a-w*.06,b-h*.4],[a+w*.07,b-h*.38]],2);ln([[a-w*.16,b-h*.24],[a+w*.16,b-h*.24]],2.2);ln([[a-w*.6,b-h*.82],[a,b-h*1.14],[a+w*.6,b-h*.82]],2.6)}
[x,y]=km([C.Ferrugal])[0];lim(x,y,140);for(const[d,e]of[[-80,36],[-40,38],[4,36],[48,38],[-58,8],[-14,8],[32,8],[-34,-20],[10,-20]])casa(x+d,y+e,36,17,.45);for(const[d,e,h]of[[-62,-6,52],[22,-32,58],[62,12,50]]){tor(x+d,y+e,12,h,' ');g.globalAlpha=.6;ln(cur([[x+d+6,y+e-h-8],[x+d+20,y+e-h-26],[x+d+12,y+e-h-44],[x+d+34,y+e-h-62]],8),2,INK,null,1);g.globalAlpha=1}
[x,y]=km([C.Salmoura])[0];lim(x,y,130);for(const[d,e]of[[-96,10],[-56,16],[-14,12],[30,16],[70,10]]){casa(x+d,y+e,34,16,.6);for(const k of[4,17,30])ln([[x+d+k,y+e],[x+d+k,y+e+20]],2.2)}ln([[x-110,y+18],[x+112,y+18]],2.2);tor(x+112,y+16,14,70,'c');for(const d of[-60,40]){ln([[x+d-20,y+48],[x+d-12,y+58],[x+d+14,y+58],[x+d+22,y+48],[x+d-20,y+48]],2.2,INK,P,.6);ln([[x+d,y+48],[x+d,y+30]],2)}
[x,y]=km([C.Derradeira])[0];lim(x,y,140);casa(x-32,y+20,64,50,.85);tor(x-12,y-62,24,44,' ');ln([[x,y-112],[x,y-136]],3);ln([[x-9,y-127],[x+9,y-127]],3);ln([[x-5,y-20],[x-5,y+4],[x+6,y+20]],1.8);for(const d of[-74,48])casa(x+d,y+34,28,13,.5);for(let i=0;i<16;i++){const a=x-96+i*12.8,b=y+58+(i%3)*10;ln([[a,b],[a,b-13]],2,INK,null,.4);ln([[a-4,b-9],[a+4,b-9]],2,INK,null,.4)}
/* lugares */
const pd=(x,z)=>{const a=X(x),b=Y(z);for(let i=0;i<7;i++){const t=Math.PI*(.1+i*.14)*1.05;const q=a+Math.cos(t)*34,w=b+Math.sin(t)*14;ln([[q-5,w],[q-4,w-25],[q+5,w-24],[q+6,w],[q-5,w]],2.2,INK,'#b7a27d',1)}};pd(.46,.17);pd(3.55,1.75);pd(2.15,2.75);
const ru=(x,z)=>{const a=X(x),b=Y(z);ln([[a-26,b],[a-26,b-32],[a-14,b-24],[a-12,b]],2.4,INK,P);ln([[a+4,b],[a+4,b-20],[a+12,b-34],[a+24,b-30],[a+24,b]],2.4,INK,P)};ru(.55,-.62);ru(-1.75,-.72);ru(2.5,.25);ru(-3.1,1.75);ru(1.35,2.35);
/* nomes */
const tx=(t,x,z,f,o=1,al='center',sp='0px')=>{g.font=f;g.textAlign=al;g.letterSpacing=sp;g.globalAlpha=o;g.lineWidth=9;g.strokeStyle='rgba(206,183,142,.82)';g.lineJoin='round';g.strokeText(t,X(x),Y(z));g.fillStyle='#2a1b12';g.fillText(t,X(x),Y(z));g.globalAlpha=1};
const N='400 44px Cinzel',M='italic 31px Alegreya',L='italic 400 36px Alegreya';
tx('Aldermere',0,.47,'400 46px Cinzel');tx('a Vila do Nevoeiro',0,.61,M);tx('Aurelia',3,-.4,N);tx('a Imperial',3,-.26,M);tx('Ukhumar',2.9,2.72,N);tx('a do Zigurate',2.9,2.86,M);tx('Ferrugal',-1.9,-1.28,N);tx('a da Forja',-1.9,-1.14,M);tx('Salmoura',-.3,2.68,N);tx('a do Sal',-.3,2.82,M);tx('Derradeira',-3.6,1.4,N);tx('a da Fronteira',-3.6,1.54,M);
tx('Dentes Brancos',.45,-1.72,L,.85,'center','4px');tx('Mata sem Fundo',-2.75,.02,L,.85,'center','3px');tx('Planície da Cinza',2.1,-1.25,L,.85,'center','4px');tx('Brejo dos Devolvidos',-1.85,1.98,L,.85,'center','2px');tx('Terra das Pedras em Pé',3.3,1.42,L,.85,'center','2px');tx('Vale Afogado',.45,1.75,L,.85,'center','2px');tx('Círculo Ancestral',.98,.2,'italic 28px Alegreya',.9);tx('Mata do Meio',1.95,.82,L,.85);
/* Hrafnvik, porto dos fiordes: desenhada por cima, sem mexer no sorteio do resto do mapa */
{const s0=s,[x,y]=km([[1.62,-1.95]])[0];lim(x,y,130);casa(x-84,y+20,40,13,.95);casa(x+42,y+18,40,13,.95);
ln([[x-17,y+22],[x-17,y-6],[x-24,y-6],[x,y-34],[x+24,y-6],[x+17,y-6],[x+17,y+22],[x-17,y+22]],2.6,INK,P,.7);ln([[x-11,y-24],[x-11,y-38],[x-17,y-38],[x,y-62],[x+17,y-38],[x+11,y-38],[x+11,y-24]],2.6,INK,P,.7);ln([[x,y-62],[x,y-82]],2.4);
ln([[x-104,y+36],[x+104,y+36]],2.2);ln(cur([[x-40,y+34],[x-30,y+50],[x,y+56],[x+30,y+50],[x+42,y+32]],8),2.6,INK,P,.6);ln([[x+1,y+54],[x+1,y+22]],2);
for(const[d,e]of[[-46,-66],[-30,-78],[40,-72]])ln([[x+d-8,y+e-4],[x+d,y+e],[x+d+8,y+e-5]],2,INK,null,.4);s=s0;}
tx('Hrafnvik',1.62,-1.60,N);tx('a dos Corvos',1.62,-1.46,M);
/* a nevoa: o que ninguem desenhou */
for(let i=0;i<520;i++){const e=Math.floor(r(0,4)),u=R(),d=Math.pow(R(),2)*150;const a=e===0?u*W:e===1?u*W:e===2?d:W-d,b=e===0?d*.7:e===1?H-d*.7:u*H,q=r(70,170),G=g.createRadialGradient(a,b,0,a,b,q);G.addColorStop(0,'rgba(196,186,166,.17)');G.addColorStop(1,'rgba(196,186,166,0)');g.fillStyle=G;g.fillRect(a-q,b-q,2*q,2*q)}
/* rosa, escala, titulo */
{const a=230,b=H-215;for(let i=0;i<16;i++){const t=i/16*6.283-1.571,q=i%4===0?104:i%2===0?68:40,w=.15;ln([[a,b],[a+Math.cos(t-w)*q*.28,b+Math.sin(t-w)*q*.28],[a+Math.cos(t)*q,b+Math.sin(t)*q],[a+Math.cos(t+w)*q*.28,b+Math.sin(t+w)*q*.28],[a,b]],2,INK,i%4===0?'#5b3a22':P,.3)}g.font='400 34px Cinzel';g.fillStyle='#2a1b12';g.textAlign='center';g.letterSpacing='0px';g.fillText('N',a,b-118)}
{const a=470,b=H-92;ln([[a,b],[a+K*2,b]],3);for(let i=0;i<3;i++)ln([[a+i*K,b-12],[a+i*K,b+12]],3);g.font='italic 30px Alegreya';g.textAlign='center';g.fillStyle='#2a1b12';g.fillText('cada marca, um quilômetro',a+K,b-26)}
{const G=g.createRadialGradient(W/2,H/2,H*.55,W/2,H/2,W*.62);G.addColorStop(0,'rgba(30,16,6,0)');G.addColorStop(1,'rgba(30,16,6,.62)');g.fillStyle=G;g.fillRect(0,0,W,H)}

  };
  const fazProv=()=>{if(prov)return prov;prov=document.createElement('canvas');prov.width=2560;prov.height=1530;try{desenhaProvincia(prov);}catch(e){console.warn('provincia',e);}return prov;};
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>setTimeout(()=>{prov=null;},0));
  const css=document.createElement('style');css.textContent=`
  body #map{background:radial-gradient(ellipse at 50% 50%,rgba(4,3,3,.55),rgba(4,3,3,.9))!important}
  body #mapPaper{border:0!important;box-shadow:0 30px 80px rgba(0,0,0,.7)!important;border-radius:0!important;transition:width .25s,height .25s}
  body #map[data-n=provincia] #mapPaper{width:min(94vw,calc(88vh * 2560 / 1530))!important;height:min(calc(94vw * 1530 / 2560),88vh)!important}
  body #mapHint{bottom:-34px!important;font:400 13px Alegreya Sans,sans-serif!important;letter-spacing:.1em!important;color:#aea493!important;text-shadow:0 1px 2px #000}
  body #mapHint b{font:400 13px Cinzel,serif;letter-spacing:.18em;color:#7d7366;margin:0 8px;font-weight:400}
  body #mapHint b.on{color:#eae2d2}
  body #mapHint kbd{display:inline-block;min-width:16px;padding:1px 5px;margin:0 6px;border:1px solid rgba(161,139,101,.5);font:600 11px Alegreya Sans,sans-serif;color:#d8ccae}
  `;document.head.appendChild(css);
  const dica=()=>{const h=document.getElementById('mapHint');if(!h)return;const t=V8.tecla?V8.tecla('mapa'):'M';
    const s='<kbd>Q</kbd>'+NIV.map(n=>'<b class="'+(n===mapMode?'on':'')+'">'+NOME[n]+'</b>').join('·')+'<kbd>E</kbd><span style="margin-left:26px"><kbd>'+t+'</kbd>fecha</span>';
    if(h.innerHTML!==s)h.innerHTML=s;document.getElementById('map').dataset.n=mapMode;};
  const _dm=drawMap;
  drawMap=function(){const cv=document.getElementById('mapCv');
    if(mapMode!=='provincia'){if(cv.width!==900){cv.width=900;cv.height=900;}_dm();dica();return;}
    if(cv.width!==1600){cv.width=1600;cv.height=956;}
    const g=cv.getContext('2d'),P=fazProv();g.drawImage(P,0,0,cv.width,cv.height);
    /* você está aqui: o vale de Barathrum fica no meio da província */
    const k=cv.width/2560,x=2560*.505*k,y=1530*.475*k+18,t=performance.now()/1000;
    g.save();g.translate(x,y);g.rotate(Math.PI/4);g.fillStyle='#8f2226';g.fillRect(-6,-6,12,12);g.restore();
    g.strokeStyle='rgba(143,34,38,.8)';g.lineWidth=2;g.beginPath();g.arc(x,y,14+Math.sin(t*3)*2,0,7);g.stroke();
    g.font='italic 600 17px Alegreya,Georgia,serif';g.textAlign='center';g.lineWidth=6;g.strokeStyle='rgba(206,183,142,.85)';g.textAlign='right';g.strokeText('você está aqui',x-24,y+6);g.fillStyle='#5c1420';g.fillText('você está aqui',x-24,y+6);
    dica();};
  const _tm=toggleMap;
  toggleMap=function(f){if(f===undefined&&mapOpen){_tm(false);return;}if(f===undefined||f===true){_tm(true);mapMode='regional';drawMap();return;}_tm(f);};
  const nivel=d=>{const i=(NIV.indexOf(mapMode)+d+NIV.length)%NIV.length;mapMode=NIV[i];drawMap();if(V8.som)try{V8.som('pagina',player.pos.x,player.pos.z,{v:.2});}catch(e){}};
  addEventListener('keydown',e=>{if(!mapOpen||e.repeat)return;if(e.code==='KeyQ'||e.code==='ArrowLeft'){nivel(-1);e.preventDefault();e.stopImmediatePropagation();}
    else if(e.code==='KeyE'||e.code==='ArrowRight'){nivel(1);e.preventDefault();e.stopImmediatePropagation();}},true);
  V8.mapa={nivel,fazProv,dica};
}
