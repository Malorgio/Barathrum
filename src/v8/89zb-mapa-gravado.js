/* ---------- MAPA DA VILA E DO VALE EM GRAVURA (telas, fase 4) ----------
   Os dois níveis de perto no mesmo traço do mapa da província: papel, hachura, casas desenhadas,
   nomes com halo que não se atropelam. O relevo vem do chão de verdade (groundH) e as casas são as
   da vila (V8.casas). O papel é desenhado uma vez e guardado; por quadro só mudam as marcas. */
{
  const CW=1600,CH=1000,INK='#33241a',TAN='#c8b08a',SG='#8f2226';
  const css=document.createElement('style');css.textContent=`
  body #map #mapPaper{width:min(92vw,calc(86vh * 1.6))!important;height:min(calc(92vw / 1.6),86vh)!important}
  body #mapHint{font-size:1.7vh!important;bottom:-4.4vh!important}body #mapHint b{font-size:1.75vh!important;color:#9a8f7e!important}body #mapHint b.on{color:#efe6d3!important}body #mapHint kbd{font-size:1.4vh!important}`;document.head.appendChild(css);
  /* que pedaço do mundo cabe no papel */
  const vista=()=>{if(mapMode==='global')return{id:'vale',nome:'O Vale de Barathrum',cx:4,cz:6,sc:Math.min((CW-120)/380,(CH-130)/352)};
    const a=currentArea(),A=AREAS.find(q=>q.id===a.id);
    if(A)return{id:A.id,nome:A.name,cx:(A.x0+A.x1)/2,cz:(A.z0+A.z1)/2,sc:Math.min((CW-160)/(A.x1-A.x0),(CH-170)/(A.z1-A.z0))};
    const k=player.zone==='vila'?[Math.round(player.pos.x/60)*60,Math.round(player.pos.z/60)*60]:[0,0];return{id:'p'+k,nome:a.name,cx:k[0],cz:k[1],sc:6};};
  const papel=new Map();
  const desenha=v=>{const c=document.createElement('canvas');c.width=CW;c.height=CH;const g=c.getContext('2d'),{sc}=v,longe=v.id==='vale';
    let s=11;const R=()=>(s=(s*16807)%2147483647)/2147483647,r=(a,b)=>a+R()*(b-a),X=x=>CW/2+(x-v.cx)*sc,Y=z=>CH/2+22+(z-v.cz)*sc,MX=x=>v.cx+(x-CW/2)/sc,MZ=y=>v.cz+(y-CH/2-22)/sc;
    const dentro=(x,y,m=0)=>x>-m&&y>-m&&x<CW+m&&y<CH+m;
    const ln=(p,w,col=INK,fill,wob=.9)=>{g.beginPath();p.forEach(([x,y],i)=>{const a=x+r(-wob,wob),b=y+r(-wob,wob);i?g.lineTo(a,b):g.moveTo(a,b);});if(fill){g.fillStyle=fill;g.fill();}if(w){g.strokeStyle=col;g.lineWidth=w;g.lineJoin=g.lineCap='round';g.stroke();}};
    /* papel */
    g.fillStyle=TAN;g.fillRect(0,0,CW,CH);
    for(let i=0;i<170;i++){const x=r(0,CW),y=r(0,CH),q=r(40,270),G=g.createRadialGradient(x,y,0,x,y,q);G.addColorStop(0,R()<.55?'rgba(88,56,28,.075)':'rgba(236,216,176,.10)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(x-q,y-q,2*q,2*q);}
    for(let i=0;i<11000;i++){g.fillStyle=R()<.5?'rgba(60,36,16,.06)':'rgba(255,238,200,.07)';g.fillRect(r(0,CW),r(0,CH),r(1,6),1);}
    /* relevo: traço curto morro abaixo, mais escuro no lado da sombra */
    const st=longe?13:17,e=Math.max(1.2,8/sc);
    for(let y=20;y<CH;y+=st)for(let x=20;x<CW;x+=st){const px=x+r(-5,5),py=y+r(-5,5),wx=MX(px),wz=MZ(py),h=groundH(wx,wz),dx=(groundH(wx+e,wz)-h)/e,dz=(groundH(wx,wz+e)-h)/e,m=Math.hypot(dx,dz);
      if(!(m>.16))continue;const som=(-dx*.6-dz*.8)/m,L=Math.min(16,6+m*13),a=Math.min(.6,(m-.1)*.75)*(som>0?1:.45);g.globalAlpha=a;ln([[px,py],[px-dx/m*L,py-dz/m*L]],1.15,INK,null,.5);}
    g.globalAlpha=1;
    /* água */
    const volta=(cx,cz,rx,rz,rot,k)=>{const o=[];for(let i=0;i<=40;i++){const a=i/40*6.2832,q=(1+Math.sin(a*3+1)*.05)*k,u=Math.cos(a)*rx*q,w=Math.sin(a)*rz*q;o.push([X(cx+u*Math.cos(rot)-w*Math.sin(rot)),Y(cz+u*Math.sin(rot)+w*Math.cos(rot))]);}return o;};
    const lago=(cx,cz,rx,rz,rot)=>{if(!dentro(X(cx),Y(cz),rx*sc))return;ln(volta(cx,cz,rx,rz,rot,1),2.6,INK,'#a9a68d');for(let k=1;k<5;k++){g.globalAlpha=.5-.1*k;ln(volta(cx,cz,rx,rz,rot,1-k*.085),1.2,INK,null,.5);}g.globalAlpha=1;};
    lago(34,40,13,10.5,.4);lago(LAGOA.x,LAGOA.z,LAGOA.r,LAGOA.r*.94,0);
    {const P=[[-66,108],[-34,116],[0,122],[34,120],[66,128],[96,140]],o=[];for(let i=0;i<P.length-1;i++)for(let k=0;k<14;k++){const t=k/14,a=P[i-1]||P[i],b=P[i],d=P[i+1],f=P[i+2]||d,q=j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-f[j])*t*t+(3*b[j]-a[j]-3*d[j]+f[j])*t*t*t);o.push([X(q(0)),Y(q(1))]);}
     const w=Math.max(7,5*sc);ln(o,w+4,INK,null,.8);ln(o,w,'#a9a68d',null,.4);}
    /* caminhos: duas linhas, papel no meio */
    const cam=[];const rua=(p,w)=>{const q=p.map(([x,z])=>[X(x),Y(z)]);cam.push(...q);ln(q,w+3.2,INK,null,.3);return[q,w];};
    const lw=Math.min(13,Math.max(4,2.3*sc)),RS=[];
    for(const u of RUAS)RS.push(rua(u.pts.filter((p,i)=>i%2===0||i===u.pts.length-1),lw));
    for(const u of[[[54,21],[59,8],[66,-6],[80,6],[92,30]],[[-8,84],[8,104],[16,122]],[[52,-80],[92,-92],[135,-100]],[[-74,-47],[-104,-72],[-126,-104]],[[-76,12],[-86,40],[-96,60],[-96,78]]])RS.push(rua(u,lw*.8));
    for(const[q,w]of RS)ln(q,w,'#d2bb92',null,.2);
    {const o=[];for(let i=0;i<=40;i++){const a=i/40*6.2832;o.push([X(PRACA.x+Math.cos(a)*PRACA.rx),Y(PRACA.z+Math.sin(a)*PRACA.rz)]);}ln(o,2,INK,'#d2bb92',.7);
     if(sc>4)for(let i=0;i<90;i++){const a=r(0,6.283),q=Math.sqrt(R())*.93,x=X(PRACA.x+Math.cos(a)*PRACA.rx*q),y=Y(PRACA.z+Math.sin(a)*PRACA.rz*q);g.globalAlpha=.32;ln([[x-4,y],[x-1,y-3],[x+4,y-1]],1,INK,null,.4);}g.globalAlpha=1;}
    /* tudo que tem altura, de trás para a frente */
    const T=[],perto=(x,y,d)=>cam.some(p=>Math.abs(p[0]-x)<d&&Math.abs(p[1]-y)<d),casas=(V8.casas||[]).map(k=>({x:X(k.x),y:Y(k.z),w:Math.max(longe?9:22,k.w*sc*.92),n:k}));
    const mata=(cx,cz,rx,rz,n,seca)=>{n=Math.round(n*(longe?1.25:1));for(let i=0;i<n;i++){const a=r(0,6.283),q=Math.sqrt(R()),x=X(cx+Math.cos(a)*q*rx),y=Y(cz+Math.sin(a)*q*rz);if(!dentro(x,y,40)||perto(x,y,lw+4)||casas.some(k=>Math.abs(k.x-x)<k.w&&Math.abs(k.y-y)<k.w))continue;T.push([y,'t',x,longe?r(13,20):r(26,40),seca]);}};
    mata(73,-7,29,31,90,1);mata(-126,76,46,46,120,0);mata(-62,30,22,22,40,1);mata(18,78,20,14,16,1);
    for(let i=0;i<70;i++){const a=r(0,6.283),q=Math.sqrt(R())*70,x=X(-126+Math.cos(a)*q),y=Y(-104+Math.sin(a)*q);const h=Math.max(30,Math.min(92,r(11,22)*sc));if((longe||v.id==='montanha')&&x>h*.8&&y>h+14&&!perto(x,y,16))T.push([y,'m',x,h]);}
    for(const k of casas)if(dentro(k.x,k.y,50))T.push([k.y,'c',k.x,k.w]);
    T.push([Y(-47),'i',X(0),Math.max(30,14*sc)]);T.push([Y(-96),'f',X(135),Math.max(40,12*sc)]);T.push([Y(34),'p',X(92),Math.max(26,7*sc)]);T.push([Y(-68),'r',X(66),Math.max(20,6*sc)]);
    T.sort((a,b)=>a[0]-b[0]);const P='#d6c199';
    for(const[y,t,x,h,sx]of T){if(!dentro(x,y,90))continue;
      if(t==='t'){if(sx){ln([[x,y],[x,y-h]],1.7);for(let k=0;k<4;k++){const q=y-h*(.38+k*.17);ln([[x,q],[x+(k%2?1:-1)*h*.28,q-h*.22]],1.2,INK,null,.5);}}
        else{ln([[x-h*.3,y-3],[x-h*.16,y-h*.5],[x,y-h],[x+h*.16,y-h*.5],[x+h*.3,y-3],[x-h*.3,y-3]],1.6,INK,'#a99a72',1);for(let k=1;k<4;k++)ln([[x+h*.03,y-h*(.2+k*.17)],[x+h*(.27-k*.06),y-h*(.08+k*.17)]],1,INK,null,.4);ln([[x,y-3],[x,y+3]],1.8);}}
      else if(t==='m'){const w=h*.72,k=r(-.12,.12)*w;ln([[x-w,y],[x-w*.55,y-h*.42],[x-w*.28,y-h*.62],[x+k,y-h],[x+w*.2,y-h*.7],[x+w*.42,y-h*.36],[x+w,y]],2,INK,'#cbb48c',1.2);for(let i=1;i<7;i++){const f=i/7;ln([[x+k+(w-k)*f*.8,y-h*(1-f*.86)],[x+k+(w-k)*f*.8-h*.1,y-h*(1-f*.86)+h*.3*(1-f*.4)]],1.1,INK,null,.6);}}
      else if(t==='c'){const w=h,b=w*.42;ln([[x-w/2,y],[x-w/2,y-b],[x+w/2,y-b],[x+w/2,y],[x-w/2,y]],1.8,INK,P,.6);ln([[x-w*.58,y-b],[x-w*.36,y-b-w*.44],[x+w*.36,y-b-w*.44],[x+w*.58,y-b],[x-w*.58,y-b]],1.8,INK,'#b39a70',.6);if(w>18){for(let i=0;i<6;i++){const a=x-w*.42+i*w*.165;ln([[a,y-b-2],[a+w*.02,y-b-w*.36]],.9,INK,null,.5);}ln([[x-w*.3,y],[x-w*.3,y-b*.66],[x-w*.14,y-b*.66],[x-w*.14,y]],1.3,INK,'#6a4f36',.3);ln([[x+w*.12,y-b*.35],[x+w*.12,y-b*.7],[x+w*.28,y-b*.7],[x+w*.28,y-b*.35],[x+w*.12,y-b*.35]],1.1,INK,'#6a4f36',.3);}}
      else if(t==='i'){const w=h;for(const d of[-.52,.3]){ln([[x+d*w,y],[x+d*w,y-w*1.05],[x+(d+.22)*w,y-w*1.05],[x+(d+.22)*w,y],[x+d*w,y]],2,INK,P,.6);ln([[x+(d-.03)*w,y-w*1.05],[x+(d+.11)*w,y-w*1.55],[x+(d+.25)*w,y-w*1.05]],2,INK,'#b39a70',.6);}ln([[x-w*.3,y],[x-w*.3,y-w*.62],[x,y-w*.98],[x+w*.3,y-w*.62],[x+w*.3,y],[x-w*.3,y]],2.1,INK,P,.6);ln([[x-w*.1,y],[x-w*.1,y-w*.24],[x,y-w*.4],[x+w*.1,y-w*.24],[x+w*.1,y]],1.6,INK,'#5c4430',.3);const o=[];for(let i=0;i<=14;i++){const a=i/14*6.283;o.push([x+Math.cos(a)*w*.09,y-w*.6+Math.sin(a)*w*.09]);}ln(o,1.4,INK,null,.3);}
      else if(t==='f'){for(const[d,q]of[[-.5,.9],[.35,.65]])ln([[x+d*h,y],[x+d*h,y-h*q],[x+(d+.07)*h,y-h*q],[x+(d+.07)*h,y-h*(q-.1)],[x+(d+.15)*h,y-h*(q-.1)],[x+(d+.15)*h,y-h*q],[x+(d+.24)*h,y-h*(q-.2)],[x+(d+.24)*h,y],[x+d*h,y]],1.9,INK,P,.7);ln([[x-h*.26,y],[x-h*.26,y-h*.42],[x-h*.05,y-h*.5],[x+h*.1,y-h*.28],[x+h*.35,y-h*.36],[x+h*.35,y],[x-h*.26,y]],1.9,INK,P,.8);}
      else if(t==='p'){for(let i=0;i<8;i++){const a=i/8*6.283,q=x+Math.cos(a)*h,w=y+Math.sin(a)*h*.45;ln([[q-3,w],[q-2.5,w-h*.5],[q+3,w-h*.46],[q+3.6,w],[q-3,w]],1.6,INK,'#b7a27d',.7);}}
      else ln([[x-h*.6,y],[x-h*.6,y-h*.7],[x-h*.3,y-h*.5],[x-h*.25,y],[x+h*.1,y],[x+h*.1,y-h*.45],[x+h*.3,y-h*.8],[x+h*.55,y-h*.7],[x+h*.55,y]],1.9,INK,P,.7);}
    /* nomes: cada um procura um canto livre, e o que se afasta puxa um fio até a coisa */
    const oc=[[0,0,CW,96],[CW-190,CH-210,CW,CH]];/* desenho também ocupa lugar: nome não passa por cima de igreja, castelo, água nem da praça onde fica a seta */
    {const m=Math.max(30,14*sc),f=Math.max(40,12*sc),ov=(x,y,a,b)=>oc.push([x-a,y-b,x+a,y+b]);oc.push([X(0)-m*.55,Y(-47)-m*1.55,X(0)+m*.55,Y(-47)]);oc.push([X(135)-f*.5,Y(-96)-f*.9,X(135)+f*.6,Y(-96)]);
     if(longe){ov(X(PRACA.x),Y(PRACA.z),PRACA.rx*sc,PRACA.rz*sc);ov(X(34),Y(40),13*sc,10.5*sc);ov(X(LAGOA.x),Y(LAGOA.z),LAGOA.r*sc,LAGOA.r*.94*sc);}}
    const livre=q=>q[0]>18&&q[2]<CW-18&&q[1]>12&&q[3]<CH-14&&!oc.some(o=>q[0]<o[2]&&q[2]>o[0]&&q[1]<o[3]&&q[3]>o[1]);
    const nome=(t,x,y,f,al,sp='0px')=>{g.font=f;g.letterSpacing=sp;g.textAlign='center';const w=g.measureText(t).width/2+5,h=parseFloat(/(\d+)px/.exec(f)[1]);
      for(const d of[1,1.9,3,4.4])for(const[a,b]of[[0,h*.9],[0,-h*.75],[1,.3*h],[-1,.3*h],[.8,h],[-.8,h],[.8,-h*.8],[-.8,-h*.8]]){const px=x+a*(w+12)*(a%1?1:1)*(d>1?.6+d*.4:1),py=y+b*d+(b>0?0:0),q=[px-w,py-h*.8,px+w,py+h*.28];if(!livre(q))continue;oc.push(q);
        if(d>1.8&&!/Cinzel|400 25px/.test(f)){g.globalAlpha=.55;ln([[x,y],[Math.max(q[0],Math.min(q[2],x)),b>0?q[1]:q[3]]],1.1,INK,null,.3);}g.globalAlpha=al;g.lineJoin='round';g.lineWidth=6;g.strokeStyle='rgba(206,183,142,.86)';g.strokeText(t,px,py);g.fillStyle='#2a1b12';g.fillText(t,px,py);g.globalAlpha=1;g.letterSpacing='0px';return;}
      g.letterSpacing='0px';};
    const pto=(x,y,k=5)=>{g.save();g.translate(x,y);g.rotate(Math.PI/4);g.fillStyle='#d9c59c';g.fillRect(-k-1.6,-k-1.6,2*k+3.2,2*k+3.2);g.fillStyle='#5c1420';g.fillRect(-k,-k,2*k,2*k);g.restore();};
    /* no vale, a vila é um nome só, e lugar que repete o nome da região não se escreve duas vezes */
    const Vl=AREAS.find(a=>a.id==='vila'),chao=t=>t.toLowerCase().normalize('NFD').replace(/[^a-z]/g,''),reg=AREAS.map(a=>chao(a.name));
    const L=PLACES.filter(p=>knownPlaces.has(p.id)&&!(longe&&(p.x>Vl.x0&&p.x<Vl.x1&&p.z>Vl.z0&&p.z<Vl.z1||reg.some(q=>q.startsWith(chao(p.name.replace(/^(a|o|as|os) /,''))))))&&!(p.id==='igreja'&&(knownPlaces.has('catedral')||knownPlaces.has('capela')))&&!(p.id==='capela'&&knownPlaces.has('catedral'))).map(p=>({t:p.name.replace(/^(a|o|as|os) /,''),x:X(p.x),y:Y(p.z)})).filter(p=>p.x>40&&p.x<CW-40&&p.y>100&&p.y<CH-40);
    for(const p of L){pto(p.x,p.y,longe?4:5);oc.push([p.x-9,p.y-9,p.x+9,p.y+9]);}
    if(longe)nome(Vl.name,X(0),Y(2),'400 30px Cinzel',1);
    if(longe)for(const a of AREAS)if(a.id!=='vila')nome(a.name,X(a.id==='bosque'?84:(a.x0+a.x1)/2),Y(a.id==='bosque'?-40:(a.z0+a.z1)/2),'italic 400 25px Alegreya',.92,'2px');
    for(const p of L)nome(p.t,p.x,p.y,longe?'italic 600 20px Alegreya':'italic 600 27px Alegreya',1);
    if(v.id==='vila')for(const[t,x,z]of[['a benzedeira',-6.5,-25.5],['o sineiro',6.2,-26.5],['o padre',2.6,-24.6]]){pto(X(x),Y(z),3);nome(t,X(x),Y(z),'italic 400 22px Alegreya',.85);}
    /* rosa e título, como no da província */
    {const a=CW-104,b=CH-112;for(let i=0;i<16;i++){const t=i/16*6.283-1.571,q=i%4===0?66:i%2===0?43:26,w=.15;ln([[a,b],[a+Math.cos(t-w)*q*.28,b+Math.sin(t-w)*q*.28],[a+Math.cos(t)*q,b+Math.sin(t)*q],[a+Math.cos(t+w)*q*.28,b+Math.sin(t+w)*q*.28],[a,b]],1.4,INK,i%4===0?'#5c1420':TAN,.3);}g.font='400 24px Cinzel';g.textAlign='center';g.fillStyle='#2a1b12';g.fillText('N',a,b-74);}
    g.font='400 42px Cinzel';g.textAlign='center';g.letterSpacing='3px';g.lineWidth=10;g.strokeStyle='rgba(206,183,142,.9)';g.strokeText(v.nome,CW/2,66);g.fillStyle='#2a1b12';g.fillText(v.nome,CW/2,66);g.letterSpacing='0px';
    {const G=g.createRadialGradient(CW/2,CH/2,CH*.55,CW/2,CH/2,CW*.62);G.addColorStop(0,'rgba(30,16,6,0)');G.addColorStop(1,'rgba(30,16,6,.6)');g.fillStyle=G;g.fillRect(0,0,CW,CH);}
    return c;};
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>papel.clear());
  let atual=null;const _dm=drawMap;
  drawMap=function(){if(mapMode==='provincia'){atual=null;return _dm();}
    const cv=document.getElementById('mapCv');if(cv.width!==CW||cv.height!==CH){cv.width=CW;cv.height=CH;}
    const v=vista(),k=v.id+'|'+knownPlaces.size;atual=v;let c=papel.get(k);
    if(!c){for(const q of papel.keys())if(q.startsWith(v.id+'|'))papel.delete(q);if(papel.size>3)papel.delete(papel.keys().next().value);c=desenha(v);papel.set(k,c);}
    const g=cv.getContext('2d'),X=x=>CW/2+(x-v.cx)*v.sc,Y=z=>CH/2+22+(z-v.cz)*v.sc,t=performance.now()/1000;g.drawImage(c,0,0);
    const pr=(x,y)=>[Math.max(34,Math.min(CW-34,x)),Math.max(110,Math.min(CH-34,y))];
    const m=window.__marca;if(m&&player.zone==='vila'){const x=X(m.x),y=Y(m.z);if(x>0&&y>0&&x<CW&&y<CH){g.strokeStyle=SG;g.lineWidth=3;g.beginPath();g.moveTo(x-8,y-8);g.lineTo(x+8,y+8);g.moveTo(x+8,y-8);g.lineTo(x-8,y+8);g.stroke();}}
    const o=compassTarget();if(o&&!(m&&o.x===m.x&&o.z===m.z)){const[x,y]=pr(X(o.x),Y(o.z));g.strokeStyle=SG;g.lineWidth=3;g.beginPath();g.arc(x,y,17+Math.sin(t*3)*2,0,7);g.stroke();}
    if(player.zone==='vila'){const[x,y]=pr(X(player.pos.x),Y(player.pos.z));g.save();g.translate(x,y);g.rotate(Math.atan2(Math.sin(camYaw),-Math.cos(camYaw)));g.beginPath();g.moveTo(0,-17);g.lineTo(10,12);g.lineTo(0,6);g.lineTo(-10,12);g.closePath();g.lineWidth=5;g.lineJoin='round';g.strokeStyle='#dcc9a1';g.stroke();g.fillStyle=SG;g.fill();g.restore();}
    if(V8.mapa.dica)V8.mapa.dica();};
  /* clique no papel vira lugar do mundo; na província não há marca */
  V8.mapa.mundo=(nx,ny)=>atual?{x:atual.cx+nx*CW/atual.sc,z:atual.cz+(ny*CH-22)/atual.sc}:null;
}
