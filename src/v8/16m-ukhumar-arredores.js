/* ---------- V8.41a — UKHUMAR, OS ARREDORES: A PLANTA ----------
   Quinze lugares em volta da cidade, da prévia aprovada em 22/12 (docs/ARREDORES.md). A ilha mudou depois dela:
   as posições de lá caíam na encosta, e aqui cada lugar foi para o chão plano do vale, guardando a relação com
   a cidade (a ruína a leste, a horta a oeste, os nomes ao sul, o poço e a cova na estrada de quem chega).
   Só contas: altura, trilhas, o que segura o passo e o que não deixa planta nascer. A obra está em 88p2.
   x leste, z sul, metros a partir do centro da cidade. ferramentas/arredores-ukhumar.py lê este mesmo arquivo. */
{
  const {ss,mix,clamp}=V8,hyp=Math.hypot,F=V8.ukhumar.F,AR=V8.arredU={};
  const LU=AR.LU={oasis:[-590,-420],cova:[-385,-165],fosso:[225,-25],templo:[255,52],tumba:[222,108],relogio:[172,66],nomes:[25,238],jaula:[-645,-338],fila:[-187,-293],caca:[-95,165],saque:[-690,-480],osso:[-380,-425],porta:[172,168],horta:[-176,-12],comporta:[-209,14]};
  /* patamares: [x, z, meia largura, meio fundo, beira, altura] */
  const PAT=[[255,52,15,21,13,61.5],[222,108,9,9,10,62.6],[172,66,13,13,10,54.6],[25,238,28,20,18,58.8],[-645,-338,18,12,12,42.6],[-95,165,11,9,12,60.9],[-690,-480,13,12,12,34.3],[-380,-422,24,20,16,42.2],[-381,-214,15,8,9,43.4],[172,168,5,5,10,61.7]];
  const YO=36.6,YC=43.4,YF=58.2,YH=49.4;AR.NIVEL={oasis:YO-1.1,fosso:YF-4.4,horta:YH,cova:YC+1.6};
  const FO=AR.FO={x:225,z:-25,w:25,d:7.5},HO=AR.HO={x0:-200,x1:-152,z0:-62,z1:38};
  const cub=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a))),suave=(L,n)=>{const o=[];for(let i=0;i<L.length-1;i++){const a=L[Math.max(0,i-1)],b=L[i],c=L[i+1],d=L[Math.min(L.length-1,i+2)];for(let k=0;k<n;k++)o.push(b.map((_,e)=>cub(a[e],b[e],c[e],d[e],k/n)));}o.push(L[L.length-1]);return o;};
  /* canal vivo: nasce na boca de pedra, ao pé da serra, contorna a encosta e rega a horta. canal seco: da ruína ao muro */
  AR.CANAL=suave([[-352,40,50.4],[-322,43,50.1],[-290,49,49.8],[-256,53,49.5],[-228,36,49.2],[-210,16,49],[-207,-10,48.85],[-207,-35,48.7],[-207,-60,48.55]],5).map(([x,z,y])=>({x,z,y}));
  AR.SECO=suave([[150,-64,58.2],[168,-70,58],[185,-74,57.7],[205,-78,57.6],[225,-80,58.5],[245,-83,60],[262,-84,60.4],[276,-85,63.4]],4).map(([x,z,y])=>({x,z,y}));
  /* trilhas: [meia largura, pontos] */
  AR.VIAS=[[1.6,[-128,-104],[-149,-84],[-146,-50],[-142,-10],[-146,30],[-172,46],[-196,34],[-204,20]],[1.5,[-306,-245],[-330,-218],[-352,-204],[-364,-195]],[1.5,[-592,-311],[-596,-350],[-588,-392]],[1.2,[-400,-348],[-398,-376],[-392,-400]],[1.1,[-640,-556],[-668,-520],[-686,-494]],
    [1.6,[-118,-112],[-62,-142],[20,-144],[88,-124],[126,-92],[134,-42],[156,-26],[180,-25]],[1.4,[134,-42],[140,14],[154,48],[161,55]],[1.3,[140,8],[196,14],[236,18],[250,28]],[1.2,[182,76],[196,98],[206,106]],[1.2,[164,78],[146,120],[112,166],[78,206],[52,222]],[1.1,[146,120],[158,148],[165,158]],[1.2,[2,232],[-50,204],[-84,178]],[1.2,[-102,152],[-140,104],[-152,66],[-164,46]]].map(([l,...p])=>({l,p:suave(p,4)}));
  const corta=(L,q,m)=>{/* pedaços por quadro de 40 m: longe a pergunta sai de graça */const G=new Map();for(const[a,b,w]of L)for(let j=Math.floor((Math.min(a[1],b[1])-m)/40);j<=Math.floor((Math.max(a[1],b[1])+m)/40);j++)for(let i=Math.floor((Math.min(a[0],b[0])-m)/40);i<=Math.floor((Math.max(a[0],b[0])+m)/40);i++){const k=i*1000+j;(G.get(k)||G.set(k,[]).get(k)).push([a[0],a[1],b[0]-a[0],b[1]-a[1],w,a[2]||0,(b[2]||0)-(a[2]||0)]);}
    const r=[99,0];return(x,z)=>{r[0]=99;const l=G.get(Math.floor(x/40)*1000+Math.floor(z/40));if(l)for(const s of l){const t=clamp(((x-s[0])*s[2]+(z-s[1])*s[3])/(s[2]*s[2]+s[3]*s[3]||1),0,1),d=hyp(x-s[0]-s[2]*t,z-s[1]-s[3]*t)-s[4];if(d<r[0]){r[0]=d;r[1]=s[5]+s[6]*t;}}return r;};};
  const pares=C=>C.slice(1).map((b,i)=>[[C[i].x,C[i].z,C[i].y],[b.x,b.z,b.y],0]);
  const doCanal=AR.doCanal=corta(pares(AR.CANAL),0,18),doSeco=AR.doSeco=corta(pares(AR.SECO),0,8),dT=corta(AR.VIAS.flatMap(v=>v.p.slice(1).map((b,i)=>[v.p[i],b,v.l])),0,8),trilha=AR.trilha=(x,z)=>dT(x,z)[0];
  const h2=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s);},rui=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),f=x-i,g=z-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return mix(mix(h2(i,j),h2(i+1,j),u),mix(h2(i,j+1),h2(i+1,j+1),u),v);};AR.rui=rui;
  const fora=(x,z,a,b,w,d)=>hyp(Math.max(Math.abs(x-a)-w,0),Math.max(Math.abs(z-b)-d,0)),naHorta=AR.naHorta=(x,z)=>fora(x,z,(HO.x0+HO.x1)/2,(HO.z0+HO.z1)/2,(HO.x1-HO.x0)/2,(HO.z1-HO.z0)/2);
  const oCova=(x,z)=>hyp(x-LU.cova[0],(z-LU.cova[1])*1.25)+5*(rui(x*.07,z*.07)-.5),RC=[.5,-.8660254];AR.oCova=oCova;
  /* ---- cada obra na terra: caixa e conta ---- */
  const OB=[];for(const[a,b,w,d,q,y]of PAT)OB.push([a-w-q,b-d-q,a+w+q,b+d+q,(x,z,h)=>mix(y,h,ss(0,q,fora(x,z,a,b,w,d)))]);
  {const[a,b]=LU.oasis;OB.push([a-78,b-70,a+78,b+70,(x,z,h)=>{const o=hyp(x-a,(z-b)*1.12);if(o>=78)return h;h=mix(YO+.9*ss(10,34,o)*(.6+.4*rui(x*.12,z*.12)),h,ss(34,78,o));return o<17?mix(YO-2.1,h,ss(4.5,14.5,o+2*rui(x*.2,z*.2))):h;}]);}
  /* o chão da casa do poço, raso para se entrar */OB.push([-568,-420,-550,-400,(x,z,h)=>mix(37.32,h,ss(0,5,fora(x,z,-559,-410,4,5)))]);
  OB.push([HO.x0-9,HO.z0-9,HO.x1+9,HO.z1+9,(x,z,h)=>mix(YH,h,ss(0,9,naHorta(x,z)))]);
  {/* cova: degraus de quem cava, com uma rampa para subir a carga */const[a,b]=LU.cova;OB.push([a-62,b-52,a+62,b+52,(x,z,h)=>{const o=oCova(x,z);if(o>=58)return h;const Y=YC+1.6;h=mix(YC+1.6*ss(58,46,o),h,ss(44,58,o));const k=(44-o)/7.2;if(k>0){const i=Math.floor(k),f=k-i;h=Y-Math.min(5,i+ss(0,.44,f))*2.15;}
    const u=x-a,v=(z-b)*1.25,t=u*RC[0]+v*RC[1],l=Math.abs(-u*RC[1]+v*RC[0]);if(t>4&&t<50&&l<4.6)h=mix(Y-10.75*(1-clamp((t-8)/38,0,1)),h,Math.max(ss(2.4,4.6,l),ss(47,50,t),ss(8,4,t)));return h;}]);}
  {const B=(C,m)=>[Math.min(...C.map(p=>p.x))-m,Math.min(...C.map(p=>p.z))-m,Math.max(...C.map(p=>p.x))+m,Math.max(...C.map(p=>p.z))+m];
   OB.push([...B(AR.CANAL,16),(x,z,h)=>{const[d,y]=doCanal(x,z);if(d>=16)return h;h=mix(y+1.05,h,ss(5,16,d));return mix(y-.55,h,ss(2.2,3.3,d));}]);
   OB.push([...B(AR.SECO,8),(x,z,h)=>{if(x>276.5)return h;const[d,y]=doSeco(x,z);return d<7?mix(y,Math.max(h,mix(y+1.7,h,ss(2,7,d))),ss(1.55,2.05,d)):h;}]);}
  OB.push([FO.x-FO.w-21,FO.z-FO.d-9,FO.x+FO.w+9,FO.z+FO.d+9,(x,z,h)=>{const q=Math.max(Math.abs(x-FO.x)-FO.w,0),r=Math.max(Math.abs(z-FO.z)-FO.d,0),N=AR.NIVEL.fosso;if(Math.abs(z-FO.z)<3.2&&x<FO.x-FO.w&&x>FO.x-FO.w-20)return mix(h,N,ss(FO.x-FO.w-19,FO.x-FO.w,x));return q<9&&r<9?mix(N+.3*rui(x*.4,z*.4)*ss(3,7,Math.abs(z-FO.z)),h,ss(.2,2.4+3*rui(x*.16,z*.16),hyp(q,r))):h;}]);
  /* o ar do deserto cobre os quinze lugares: sem isto o oásis e as jaulas ficavam na névoa azul do vale */AR.ar=(X,Z)=>{const x=X-F.x,z=Z-F.z;return ss(170,0,hyp(Math.max(-770-x,x-330,0),Math.max(-560-z,z-300,0)));};
  const X0=-770,Z0=-560,X1=330,Z1=300,GR=new Map();for(const o of OB)for(let j=Math.floor(o[1]/40);j<=Math.floor(o[3]/40);j++)for(let i=Math.floor(o[0]/40);i<=Math.floor(o[2]/40);i++){const k=i*1000+j;(GR.get(k)||GR.set(k,[]).get(k)).push(o);}
  const altura=(x,z,h)=>{const l=GR.get(Math.floor(x/40)*1000+Math.floor(z/40));if(l)for(const o of l)if(x>o[0]&&x<o[2]&&z>o[1]&&z<o[3])h=o[4](x,z,h);return h;};
  const _g=groundH;AR.antes=_g;groundH=(X,Z)=>{const x=X-F.x,z=Z-F.z,h=_g(X,Z);return x<X0||x>X1||z<Z0||z>Z1?h:altura(x,z,h);};AR.alt=(x,z)=>groundH(F.x+x,F.z+z);
  /* ---- o estrado do templo e a escada dele ---- */
  const TP={c:Math.cos(Math.PI+.1),s:Math.sin(Math.PI+.1)},templo=(x,z)=>{const dx=x-LU.templo[0],dz=z-LU.templo[1];if(dx*dx+dz*dz>620)return 0;const a=dx*TP.c-dz*TP.s,b=dx*TP.s+dz*TP.c;if(Math.abs(a)<13.4&&Math.abs(b)<18.4)return 1.1;return Math.abs(a)<4.2&&b>0&&b<20.6?1.1*clamp((20.4-b)/2,0,1):0;};
  const _p=pisoH;pisoH=function(X,Z){const h=_p(X,Z),t=templo(X-F.x,Z-F.z);return t?Math.max(h,61.5+t):h;};AR.templo=templo;
  /* ---- água onde se anda devagar ---- */
  AR.agua=(x,z)=>{const c=doCanal(x,z);if(c[0]<3)return c[1]+.35;const o=LU.oasis;return hyp(x-o[0],z-o[1])<17?YO-1.1:null;};
  const _t=terrainAt;terrainAt=function(zn,X,Z){if(zn==='vila'){const x=X-F.x,z=Z-F.z;if(x>X0&&x<X1&&z>Z0&&z<Z1){const a=AR.agua(x,z);if(a!==null&&a-groundH(X,Z)>.12)return{name:'água rasa',speed:.62,stam:1.3,noise:1.1,wet:1,vadeia:true};if(trilha(x,z)<.4)return{name:'caminho batido',speed:1.03,stam:.95,noise:1};}}return _t(zn,X,Z);};
  /* ---- as obras em que se entra: x, z e giro; R o vão livre (x0, x1, z0, z1, forro), P o corpo de fora (…, altura), W parede e móvel que
     seguram o passo. Tudo no referencial da obra, com a porta para +z; quem desenha é obra.js, com estas medidas ---- */
  AR.SALAS=[{n:'casa',x:-559,z:-410,r:-Math.PI/2-.3,R:[[-3.5,3.5,-2.3,2.3,3.1],[-1.65,-.35,2,3.2,2.1]],P:[[-4,4,-2.8,2.8,3.6]],
     W:[[-4,-3.5,-2.8,2.8],[3.5,4,-2.8,2.8],[-4,4,-2.8,-2.3],[-4,-1.65,2.3,2.8],[-.35,4,2.3,2.8],[-3.4,-1.2,-2.3,-1.3],[-3.4,-2.5,-.7,1.3],[1.1,2.1,-.55,.45],[2.95,3.5,-2.2,1.6]]},
    {n:'tumba',x:222,z:108,r:-Math.PI/2+.25,R:[[-2.55,2.55,-6.35,-.65,3],[-.95,.95,-.9,5,2.5]],P:[[-6.4,6.4,-8.5,3.4,1.7],[-5,5,-7.2,2,3.7],[-3.7,3.7,-5.9,.7,8.5],[-2.8,2.8,3.1,4.7,4.8]],
     W:[[-6.5,-2.55,-8.6,3.4],[2.55,6.5,-8.6,3.4],[-2.55,2.55,-8.6,-6.35],[-2.55,-.95,-.65,3.4],[.95,2.55,-.65,3.4],[-2.8,-.95,3.1,4.75],[.95,2.8,3.1,4.75],[-2.6,-1.75,4.75,5.65],[1.75,2.6,4.75,5.65],[-1.15,1.15,-5.35,-4.15],[-2.55,-2.05,-5.9,-1.2],[2.05,2.55,-5.9,-1.2]]}];
  for(const s of AR.SALAS){s.c=Math.cos(s.r);s.s=Math.sin(s.r);}
  const local=(s,x,z)=>[(x-s.x)*s.c-(z-s.z)*s.s,(x-s.x)*s.s+(z-s.z)*s.c];AR.salaMundo=(s,a,b)=>[s.x+a*s.c+b*s.s,s.z-a*s.s+b*s.c];
  /* ---- os fogos de quem acampa: entram na lista de 79-lagoa ---- */
  AR.FOGO=[[-648,-331.6,.9,24,22],[-92.8,165.8,.75,22,20],[-690,-479.4,.9,24,22]];for(const[x,z,h,l,a]of AR.FOGO)V8.fogosLonge.push([F.x+x,AR.alt(x,z)+.14,F.z+z,h,l,a]);
  /* lamparinas: na casa do poço e dentro do mausoléu */for(const[k,a,b,y]of[[0,-3.05,.95,.62],[1,2.3,-2.2,.6]]){const s=AR.SALAS[k],[x,z]=AR.salaMundo(s,a,b);V8.fogosLonge.push([F.x+x,AR.alt(s.x,s.z)+y,F.z+z,.06,k?5:4,9]);}
  {const b=-12.4,x=LU.templo[0]+b*TP.s,z=LU.templo[1]+b*TP.c;V8.fogosLonge.push([F.x+x,61.5+1.05+1.05,F.z+z,.5,13,18]);}
  /* ---- malha fina onde a terra foi cavada: [x0, z0, x1, z1, passo]. A malha comum desce por baixo ---- */
  AR.FINA={canal:[-368,4,-188,74,.8],rego:[-226,-80,-188,4,.8],seco:[136,-101,292,-55,.8],fosso:[168,-55,268,5,.8],cova:[-456,-225,-314,-105,.8],oasis:[-622,-450,-558,-390,.8]};
  const FN=Object.values(AR.FINA),_v=V8.ukhumarVis;V8.ukhumarVis=(X,Z)=>{const x=X-F.x,z=Z-F.z;let v=_v?_v(X,Z):0;if(x>X0&&x<X1&&z>Z0&&z<Z1)for(const r of FN){/* o rego e o canal se tocam: lá não há beira */const a=r===FN[0]&&x>-226&&x<-188?1e3:z-r[1],b=r===FN[1]?1e3:r[3]-z,i=Math.min(x-r[0],r[2]-x,a,b);if(i>0&&z>r[1]&&z<r[3])v=Math.min(v,i>9?-6:-.35*ss(0,3,i));}return v;};
  /* ---- nada nasce dentro de obra, de rego ou de caminho ---- */
  const RU=AR.RU=[146,-104,292,132];
  AR.ocupa=(x,z,f=0)=>{if(x<X0||x>X1||z<Z0||z>Z1)return false;if(trilha(x,z)<1+f)return true;for(const p of PAT)if(Math.abs(x-p[0])<p[2]+2+f&&Math.abs(z-p[1])<p[3]+2+f)return true;
    return x>RU[0]&&x<RU[2]&&z>RU[1]&&z<RU[3]||naHorta(x,z)<5+f||oCova(x,z)<58+f||doCanal(x,z)[0]<7+f||hyp(x-LU.oasis[0],z-LU.oasis[1])<56+f||Math.abs(x-LU.fila[0])<14&&Math.abs(z-LU.fila[1])<30;};
  {const I=V8.ilha,l=I.livre,p=I.pele;I.livre=(X,Z)=>!AR.ocupa(X-F.x,Z-F.z)&&l(X,Z);
   I.pele=(R,X,Z)=>{p(R,X,Z);const x=X-F.x,z=Z-F.z;if(x<X0||x>X1||z<Z0||z>Z1)return R;const t=trilha(x,z);if(t<2){const k=ss(1.6,-.6,t+(rui(x*.6,z*.6)-.5)*1.4);R.t=Math.max(R.t,k*.95);R.g*=1-k;}
     /* viço só onde há água; na cova e na ruína, terra pisada */
     const o=hyp(x-LU.oasis[0],z-LU.oasis[1]),c=doCanal(x,z)[0],v=Math.max(ss(34,13,o)*(o>11?1:0),c>3.2?ss(8,4,c):0)*ss(.15,.5,rui(x*.25,z*.25)+.25);if(v>0&&t>1){R.g=Math.max(R.g,v);R.t*=1-v;}
     const s=Math.max(ss(58,46,oCova(x,z)),naHorta(x,z)<.5?1:0,ss(9,2,fora(x,z,FO.x,FO.z,FO.w,FO.d)));if(s>0){R.t=Math.max(R.t,s*.9);R.g*=1-s;}return R;};
   AR.semCapim=(X,Z)=>{const x=X-F.x,z=Z-F.z;if(x>X0&&x<X1&&z>Z0&&z<Z1){if(naHorta(x,z)<1||oCova(x,z)<50||doCanal(x,z)[0]<3.2||fora(x,z,FO.x,FO.z,FO.w,FO.d)<3)return true;if(Math.abs(x+559)<4.6&&Math.abs(z+410)<5.6)return true;for(const p of PAT)if(Math.abs(x-p[0])<p[2]&&Math.abs(z-p[1])<p[3])return true;}return false;};}
  /* ---- o que segura o passo: caixas que vêm com a obra (88p2) ---- */
  const CX=new Map();AR.poeCaixas=L=>{for(const b of L)for(let j=Math.floor((b[2]-1)/16);j<=Math.floor((b[3]+1)/16);j++)for(let i=Math.floor((b[0]-1)/16);i<=Math.floor((b[1]+1)/16);i++){const k=i*1000+j;(CX.get(k)||CX.set(k,[]).get(k)).push(b);}};
  const caixas=AR.caixas=(x,z)=>CX.get(Math.floor(x/16)*1000+Math.floor(z/16));
  AR.sala=(x,z)=>{for(const s of AR.SALAS)if(Math.abs(x-s.x)<10&&Math.abs(z-s.z)<10){const[a,b]=local(s,x,z);if(s.R.some(q=>a>q[0]&&a<q[1]&&b>q[2]&&b<q[3]))return s;}return null;};
  /* para a câmera: dentro do corpo e fora do vão é parede */
  AR.salaBate=(x,z,y)=>{for(const s of AR.SALAS){if(Math.abs(x-s.x)>10||Math.abs(z-s.z)>10)continue;const h=y-(s.y??=AR.alt(s.x,s.z)),[a,b]=local(s,x,z);
    if(s.P.some(q=>a>q[0]&&a<q[1]&&b>q[2]&&b<q[3]&&h<q[4])&&!s.R.some((q,i)=>a>q[0]+.13&&a<q[1]-.13&&b>q[2]+(i?0:.13)&&b<q[3]-(i?0:.13)&&h<q[4]-.12))return true;}return false;};
  const naSala=(pos,r)=>{const x=pos.x-F.x,z=pos.z-F.z;for(const s of AR.SALAS){if(Math.abs(x-s.x)>10||Math.abs(z-s.z)>10)continue;let[a,b]=local(s,x,z),m=0;
    for(let v=0;v<2;v++)for(const q of s.W){const u=clamp(a,q[0],q[1]),w=clamp(b,q[2],q[3]),da=a-u,db=b-w,d=hyp(da,db);if(d>=r)continue;m=1;if(d>1e-4){a=u+da/d*r;b=w+db/d*r;}else{const e=[a-q[0],q[1]-a,b-q[2],q[3]-b],i=e.indexOf(Math.min(...e));if(i===0)a=q[0]-r;else if(i===1)a=q[1]+r;else if(i===2)b=q[2]-r;else b=q[3]+r;}}
    if(m){const w=AR.salaMundo(s,a,b);pos.x=F.x+w[0];pos.z=F.z+w[1];}}};
  AR.bate=(pos,r)=>{let x=pos.x-F.x,z=pos.z-F.z;if(x<X0||x>X1||z<Z0||z>Z1)return;naSala(pos,r);x=pos.x-F.x;z=pos.z-F.z;const l=caixas(x,z);if(!l)return;for(let v=0;v<2;v++)for(const b of l){const nx=clamp(x,b[0],b[1]),nz=clamp(z,b[2],b[3]),dx=x-nx,dz=z-nz,d=hyp(dx,dz);if(d>=r)continue;if(d>1e-4){x=nx+dx/d*r;z=nz+dz/d*r;}else{const e=[x-b[0],b[1]-x,z-b[2],b[3]-z],m=Math.min(...e),i=e.indexOf(m);if(i===0)x=b[0]-r;else if(i===1)x=b[1]+r;else if(i===2)z=b[2]-r;else z=b[3]+r;}}pos.x=F.x+x;pos.z=F.z+z;};
  const _c=collide;collide=function(pos,r,zone='vila'){_c(pos,r,zone);if(zone==='vila')AR.bate(pos,r);};
}
