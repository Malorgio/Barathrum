/* ---------- V8.89zb — A CARTA À PENA ----------
   Pedido de Felipe em 28/12/2026: o mapa do M em estilo de carta antiga de fantasia, tinta sobre papel. Um só desenho para a ilha, a região e o local:
   duas tintas (sépia e almagre), serra em pico com hachura de um lado, mata em copas, mar riscado na horizontal, letra espaçada.
   Nada é posto à mão além dos nomes e do retrato das cidades: a costa, os cumes, a mata, os rios e as estradas saem do relevo do jogo (16a, 16j, 16k).
   pinta() e planta() são geradores: param a cada punhado de traços, para o mapa abrir na hora e a tinta ir aparecendo. */
{
  const W=2240,H=1400,INK='#2c1e15',RED='#8c2b1d',PAP='#e4d5b1',hyp=Math.hypot,PI=Math.PI,clamp=(v,a,b)=>v<a?a:v>b?b:v;
  const semente=s=>()=>(s=(s*16807)%2147483647)/2147483647;
  /* ---- a mão ---- */
  const mao=(g,R)=>{const r=(a,b)=>a+R()*(b-a);
    const ln=(p,w,col=INK,fill,wob=.8)=>{g.beginPath();for(let i=0;i<p.length;i++){const a=p[i][0]+r(-wob,wob),b=p[i][1]+r(-wob,wob);i?g.lineTo(a,b):g.moveTo(a,b);}if(fill){g.fillStyle=fill;g.fill();}if(w){g.strokeStyle=col;g.lineWidth=w;g.stroke();}};
    const arco=(x,y,a,b,t0,t1,w,fill,col=INK)=>{g.beginPath();g.ellipse(x,y,a,b,0,t0,t1);if(fill){g.fillStyle=fill;g.fill();}if(w){g.strokeStyle=col;g.lineWidth=w;g.stroke();}};
    return{r,ln,arco};};
  /* ---- papel: creme gasto, dobras e beira escura ---- */
  const papel=(g,R,r)=>{g.fillStyle=PAP;g.fillRect(0,0,W,H);
    for(let i=0;i<150;i++){const x=r(0,W),y=r(0,H),q=r(60,380),G=g.createRadialGradient(x,y,0,x,y,q);G.addColorStop(0,R()<.5?'rgba(122,84,40,.055)':'rgba(255,246,218,.10)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(x-q,y-q,2*q,2*q);}
    for(let i=0;i<9000;i++){g.fillStyle=R()<.6?'rgba(84,54,24,.07)':'rgba(255,248,226,.10)';g.fillRect(r(0,W),r(0,H),r(1,7),1);}
    for(const x of[W/4,W/2,W*3/4]){const G=g.createLinearGradient(x-26,0,x+26,0);G.addColorStop(0,'rgba(90,58,26,0)');G.addColorStop(.48,'rgba(90,58,26,.10)');G.addColorStop(.52,'rgba(255,246,220,.22)');G.addColorStop(1,'rgba(255,246,220,0)');g.fillStyle=G;g.fillRect(x-26,0,52,H);}
    {const y=H/2,G=g.createLinearGradient(0,y-26,0,y+26);G.addColorStop(0,'rgba(90,58,26,0)');G.addColorStop(.48,'rgba(90,58,26,.10)');G.addColorStop(.52,'rgba(255,246,220,.22)');G.addColorStop(1,'rgba(255,246,220,0)');g.fillStyle=G;g.fillRect(0,y-26,W,52);}};
  const beira=g=>{const G=g.createRadialGradient(W/2,H/2,H*.62,W/2,H/2,W*.62);G.addColorStop(0,'rgba(70,40,14,0)');G.addColorStop(1,'rgba(70,40,14,.30)');g.fillStyle=G;g.fillRect(0,0,W,H);};
  /* moldura de dois fios com cantoneira, título e rosa */
  const moldura=(g,M)=>{const{ln}=M;g.fillStyle='#dccba4';g.fillRect(0,0,W,26);g.fillRect(0,H-26,W,26);g.fillRect(0,0,26,H);g.fillRect(W-26,0,26,H);for(const[m,w]of[[26,3.4],[37,1.3]])ln([[m,m],[W-m,m],[W-m,H-m],[m,H-m],[m,m]],w,INK,null,.5);
    for(const[a,b,s,t]of[[37,37,1,1],[W-37,37,-1,1],[37,H-37,1,-1],[W-37,H-37,-1,-1]]){ln([[a,b+t*46],[a+s*46,b]],1.4,INK,null,.4);ln([[a+s*8,b+t*24],[a+s*16,b+t*16],[a+s*24,b+t*8]],1.2,RED,null,.4);}};
  const rosa=(g,M,x,y,k)=>{const{ln,arco}=M;arco(x,y,k*.62,k*.62,0,7,1.3);arco(x,y,k*.55,k*.55,0,7,.9);
    for(let i=0;i<16;i++){const t=i/16*2*PI-PI/2,q=i%4===0?k:i%2===0?k*.6:k*.42,w=i%4===0?.16:.13,p=k*.17,m=[x+Math.cos(t)*q,y+Math.sin(t)*q];
      ln([[x,y],[x+Math.cos(t-w*3)*p,y+Math.sin(t-w*3)*p],m,[x,y]],1.1,INK,PAP,.2);ln([[x,y],[x+Math.cos(t+w*3)*p,y+Math.sin(t+w*3)*p],m,[x,y]],1.1,INK,i===0?RED:INK,.2);}
    g.font='600 30px Cinzel,serif';g.textAlign='center';g.fillStyle=RED;g.fillText('N',x,y-k-12);};
  const regua=(g,M,x,y,m,sc)=>{const{ln}=M,w=m*sc;ln([[x,y],[x+w,y]],1.6);for(let i=0;i<4;i++){const a=x+w*i/4;ln([[a,y],[a+w/4,y],[a+w/4,y-7],[a,y-7],[a,y]],1.2,INK,i%2?null:INK,.2);}
    g.font='italic 400 25px Alegreya,Georgia,serif';g.textAlign='center';g.fillStyle=INK;g.fillText(m>=1000?m/1000+' km':m+' m',x+w/2,y+27);};
  const titulo=(g,t,sub,x,y,al='center')=>{g.textAlign=al;g.fillStyle=INK;g.font='400 62px Cinzel,serif';g.letterSpacing='12px';g.fillText(t,x,y);g.letterSpacing='0px';if(sub){g.font='italic 400 30px Alegreya,Georgia,serif';g.fillStyle=RED;g.fillText(sub,x,y+40);}};
  /* papel limpo atrás do que se lê */
  const limpa=(g,x,y,a,b)=>{const G=g.createRadialGradient(0,0,.35,0,0,1);G.addColorStop(0,'rgba(226,212,175,.94)');G.addColorStop(.55,'rgba(226,212,175,.80)');G.addColorStop(1,'rgba(226,212,175,0)');g.save();g.translate(x,y);g.scale(a,b);g.fillStyle=G;g.fillRect(-1,-1,2,2);g.restore();};
  /* ---- curva de nível de uma grade: pedaços ligados em linhas ---- */
  const contorno=(F,nx,ny,q)=>{const S=new Map(),pt=new Map(),liga=(a,b)=>{S.has(a)?S.get(a).push(b):S.set(a,[b]);S.has(b)?S.get(b).push(a):S.set(b,[a]);};
    const eh=(i,j)=>{const k=(j*nx+i)*2;if(!pt.has(k)){const a=F[j*nx+i],b=F[j*nx+i+1];pt.set(k,[i+(q-a)/(b-a),j]);}return k;},ev=(i,j)=>{const k=(j*nx+i)*2+1;if(!pt.has(k)){const a=F[j*nx+i],b=F[(j+1)*nx+i];pt.set(k,[i,j+(q-a)/(b-a)]);}return k;};
    for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const k=j*nx+i,c=(F[k]>q?1:0)|(F[k+1]>q?2:0)|(F[k+nx+1]>q?4:0)|(F[k+nx]>q?8:0);if(!c||c===15)continue;
      const T=()=>eh(i,j),B=()=>eh(i,j+1),L=()=>ev(i,j),D=()=>ev(i+1,j);
      if(c===1||c===14)liga(T(),L());else if(c===2||c===13)liga(T(),D());else if(c===4||c===11)liga(D(),B());else if(c===8||c===7)liga(L(),B());else if(c===3||c===12)liga(L(),D());else if(c===6||c===9)liga(T(),B());else if(c===5){liga(T(),D());liga(L(),B());}else{liga(T(),L());liga(D(),B());}}
    const V=new Set(),O=[],anda=a=>{const l=[pt.get(a)];V.add(a);for(;;){const n=S.get(a).find(b=>!V.has(b));if(n===undefined)break;V.add(n);l.push(pt.get(n));a=n;}return[l,a];};
    for(const[a,b]of S)if(b.length===1&&!V.has(a))O.push(anda(a)[0]);
    for(const a of S.keys())if(!V.has(a)){const[l,f]=anda(a);if(l.length>2&&S.get(f).includes(a)){l.push(l[0]);l.fecha=1;}O.push(l);}return O;};
  const traca=(g,l,X,Y)=>{l.forEach((p,i)=>i?g.lineTo(X(p[0]),Y(p[1])):g.moveTo(X(p[0]),Y(p[1])));if(l.fecha)g.closePath();};
  /* ---- as figuras ---- */
  const FIG=(g,M)=>{const{r,ln,arco}=M;const F={
    /* pico: a crista desce torta, a hachura cai só do lado da sombra */
    pico(x,y,h){const w=h*r(.62,.8),w2=h*r(.72,.95),px=x+r(-.08,.08)*h,py=y-h,E=[[x-w,y],[x-w*.74,y-h*r(.2,.27)],[x-w*.5,y-h*r(.44,.5)],[x-w*.26,y-h*r(.68,.76)],[px,py]],D=[[px,py],[x+w2*.2,y-h*r(.74,.8)],[x+w2*.42,y-h*r(.48,.56)],[x+w2*.7,y-h*r(.22,.3)],[x+w2,y]];
      {const G=g.createLinearGradient(0,y,0,y-h*.42);G.addColorStop(0,'rgba(226,211,173,0)');G.addColorStop(1,'#e2d3ad');ln([...E,...D.slice(1)],0,INK,G,0);}const f=h/60,n=Math.round(clamp(h/6.5,5,17));
      /* crista de dentro */const C=[[px,py],[px+h*.05,y-h*.8],[px-h*.03,y-h*.62],[px+h*.08,y-h*.42],[px+h*.02,y-h*.24]];
      const naC=t=>{const u=t*4,i=Math.min(3,u|0),k=u-i;return[C[i][0]+(C[i+1][0]-C[i][0])*k,C[i][1]+(C[i+1][1]-C[i][1])*k];},naD=t=>{const u=t*4,i=Math.min(3,u|0),k=u-i;return[D[i][0]+(D[i+1][0]-D[i][0])*k,D[i][1]+(D[i+1][1]-D[i][1])*k];};
      for(let i=1;i<=n;i++){const t=i/(n+1),a=naC(t*.96),b=naD(Math.min(1,t+.1)),q=r(.55,.98);ln([a,[a[0]+(b[0]-a[0])*q*.5,a[1]+(b[1]-a[1])*q*.5+h*.055],[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q+h*.05]],r(1,1.7)*Math.min(1.25,.7+f*.35),INK,null,.4);}
      ln(C,1.3+f*.35,INK,null,.6);
      for(let i=0;i<3;i++){const t=r(.3,.85),a=[px-(px-(x-w))*t*r(.45,.8),y-h*(1-t)];ln([a,[a[0]-h*.05,a[1]+h*r(.08,.15)]],1,INK,null,.4);}
      ln(E,1.5+f*.35,INK,null,.7);ln(D,2.1+f*.7,INK,null,.7);},
    morro(x,y,h){const w=h*r(1.3,1.7);g.beginPath();g.moveTo(x-w,y);g.bezierCurveTo(x-w*.55,y-h*.35,x-w*.4,y-h,x,y-h);g.bezierCurveTo(x+w*.4,y-h,x+w*.6,y-h*.35,x+w,y);{const G=g.createLinearGradient(0,y,0,y-h*.6);G.addColorStop(0,'rgba(226,211,173,0)');G.addColorStop(1,'#e2d3ad');g.fillStyle=G;}g.fill();g.strokeStyle=INK;g.lineWidth=1.7;g.stroke();
      for(let i=0;i<5;i++){const t=.22+i*.14;ln([[x+w*t*.8,y-h*(1-t*t*1.05)],[x+w*t*.92,y-h*(1-t*t*1.05)+h*.34*(1-t*.6)]],1.1,INK,null,.4);}},
    /* copa redonda, com o lado direito riscado */
    copa(x,y,h){const w=h*.46;ln([[x-1,y],[x-.6,y-h*.3]],1.5,INK,null,.3);ln([[x+1.4,y],[x+1,y-h*.3]],1.2,INK,null,.3);
      g.beginPath();const n=7;for(let i=0;i<=n;i++){const a=PI*.75+i/n*2*PI,q=r(.88,1.1),X=x+Math.cos(a)*w*q,Y=y-h*.62+Math.sin(a)*h*.36*q;if(!i)g.moveTo(X,Y);else{const b=a-PI/n;g.quadraticCurveTo(x+Math.cos(b)*w*1.36,y-h*.62+Math.sin(b)*h*.5,X,Y);}}g.fillStyle=PAP;g.fill();g.strokeStyle=INK;g.lineWidth=1.35;g.stroke();
      for(let i=0;i<3;i++){const a=x+w*(.12+i*.26);ln([[a,y-h*(.82-i*.07)],[a+w*.1,y-h*(.46+i*.03)]],1,INK,null,.3);}},
    pinho(x,y,h){const w=h*.3;ln([[x,y],[x,y-h*.2]],1.5,INK,null,.2);ln([[x-w,y-h*.16],[x-w*.42,y-h*.44],[x-w*.66,y-h*.42],[x-w*.2,y-h*.72],[x,y-h],[x+w*.2,y-h*.72],[x+w*.66,y-h*.42],[x+w*.42,y-h*.44],[x+w,y-h*.16],[x-w,y-h*.16]],1.25,INK,PAP,.4);
      for(let i=0;i<4;i++){const q=.22+i*.16;ln([[x+w*.02,y-h*(q+.05)],[x+w*(.72-i*.17),y-h*q]],1.05,INK,null,.3);}},
    junco(x,y,h){for(let i=0;i<5;i++){const a=(i-2)*.24+r(-.07,.07);ln([[x+(i-2)*1.6,y],[x+(i-2)*1.6+Math.sin(a)*h,y-h*r(.7,1)]],1.15,INK,null,.3);}ln([[x-h*.9,y+2],[x-h*.2,y+2]],1.1,INK,null,.3);ln([[x+h*.2,y+4],[x+h,y+4]],1.1,INK,null,.3);},
    duna(x,y,h){g.beginPath();g.moveTo(x-h*1.6,y);g.quadraticCurveTo(x-h*.2,y-h*.9,x+h*.5,y-h*.55);g.quadraticCurveTo(x+h*.4,y-h*.15,x+h*1.3,y);g.strokeStyle=INK;g.lineWidth=1.2;g.stroke();for(let i=0;i<4;i++)g.fillRect(x+h*(.55+i*.17),y-h*(.36-i*.07),1.8,1.8);},
    pontos(x,y,h){g.fillStyle=INK;for(let i=0;i<5;i++)g.fillRect(x+r(-h,h),y+r(-h*.5,h*.5),1.7,1.7);},
    pedra(x,y,h){ln([[x-h*.22,y],[x-h*.18,y-h*.8],[x+h*.02,y-h],[x+h*.2,y-h*.75],[x+h*.24,y]],1.4,INK,PAP,.5);ln([[x+h*.04,y-h*.8],[x+h*.08,y-h*.1]],1,INK,null,.4);},
    barco(x,y,h){const q=h/60;g.beginPath();g.moveTo(x-40*q,y-12*q);g.quadraticCurveTo(x-30*q,y+8*q,x,y+9*q);g.quadraticCurveTo(x+34*q,y+8*q,x+46*q,y-17*q);g.quadraticCurveTo(x+4*q,y-2*q,x-40*q,y-12*q);g.fillStyle=PAP;g.fill();g.strokeStyle=INK;g.lineWidth=2.2;g.stroke();for(let i=0;i<8;i++)ln([[x+(2+i*4.6)*q,y-4*q-i*q],[x+(1+i*4)*q,y+(6-i*.7)*q]],1.2,INK,null,.4);ln([[x+2*q,y-4*q],[x+2*q,y-62*q]],2.6);
      g.beginPath();g.moveTo(x-22*q,y-54*q);g.quadraticCurveTo(x+2*q,y-50*q,x+28*q,y-55*q);g.quadraticCurveTo(x+38*q,y-34*q,x+27*q,y-15*q);g.quadraticCurveTo(x+2*q,y-10*q,x-20*q,y-15*q);g.quadraticCurveTo(x-12*q,y-34*q,x-22*q,y-54*q);g.fillStyle=PAP;g.fill();g.lineWidth=2;g.stroke();for(let i=0;i<5;i++)ln([[x+(16+i*4)*q,y-50*q],[x+(17+i*4)*q,y-17*q]],1.1,INK,null,.4);ln([[x+2*q,y-62*q],[x+20*q,y-66*q],[x+2*q,y-70*q],[x+2*q,y-60*q]],1.3,RED,RED,.3);for(const[a,b,w]of[[-62,8,26],[-34,16,40],[30,14,38],[-8,24,34]])ln([[x+a*q,y+b*q],[x+(a+w)*q,y+b*q]],1.4,INK,null,.6);},
    seca(x,y,h){ln([[x,y],[x+h*.04,y-h*.55],[x-h*.05,y-h]],1.4,INK,null,.4);ln([[x+h*.03,y-h*.45],[x+h*.32,y-h*.82]],1.1,INK,null,.4);ln([[x,y-h*.6],[x-h*.3,y-h*.9]],1.1,INK,null,.4);}};
    /* peças de construção: quadro, telhado, torre com ponta, coluna */
    const cx=(x,y,w,h,f=PAP)=>ln([[x,y],[x,y-h],[x+w,y-h],[x+w,y],[x,y]],1.6,INK,f,.35),ris=(x,y,w,h)=>{for(let i=1;i<=Math.max(2,w/4.5|0);i++){const a=x+w*.5+i*w*.5/Math.max(2,w/4.5|0)-1.5;ln([[a,y-h+1],[a,y-1]],.95,INK,null,.25);}},
      casa=(x,y,w,h,q=.8)=>{cx(x,y,w,h);ln([[x-w*.1,y-h],[x+w*.18,y-h-h*q],[x+w*.82,y-h-h*q],[x+w*1.1,y-h],[x-w*.1,y-h]],1.6,INK,PAP,.35);for(let i=0;i<4;i++)ln([[x+w*(.42+i*.17),y-h-1],[x+w*(.36+i*.15),y-h-h*q+1]],.95,INK,null,.25);ln([[x+w*.35,y],[x+w*.35,y-h*.5],[x+w*.55,y-h*.5],[x+w*.55,y]],1.2,INK,INK,.2);},
      torre=(x,y,w,h,p,f)=>{cx(x,y,w,h);ris(x,y,w,h);if(p)ln([[x-w*.18,y-h],[x+w/2,y-h-p],[x+w*1.18,y-h],[x-w*.18,y-h]],1.6,INK,f||INK,.3);else{for(let i=0;i<3;i++)cx(x+w*(i*.4-.02),y-h,w*.22,w*.24);}},
      muro=(x0,x1,y,h)=>{cx(x0,y,x1-x0,h);for(let a=x0;a<x1-4;a+=8)cx(a,y-h,4.4,4);},flama=(x,y,h)=>{ln([[x,y],[x,y-h]],1.4,INK,null,.2);ln([[x,y-h],[x+h*.75,y-h*.8],[x,y-h*.58]],1.1,RED,RED,.3);},cupula=(x,y,a)=>{arco(x,y,a,a*1.05,PI,2*PI,1.7,PAP);ln([[x+a*.35,y-a*.85],[x+a*.5,y-2]],1,INK,null,.3);ln([[x,y-a],[x,y-a*1.5]],1.3,INK,null,.2);};
    F.cidade={
      /* Anathelion: a basílica das três cúpulas no alto, o muro, o farol e a ponte de sete arcos sobre o Braço */
      morviel(){ln([[-50,8],[-34,-6],[-8,-13],[26,-12],[44,-3],[54,8]],1.6,INK,PAP,.6);torre(-46,2,9,20,0);torre(38,0,9,27,0);flama(42.5,-31,12);
        cx(-24,-9,50,13);for(let i=0;i<7;i++)arco(-20+i*7,-10,2,6,PI,2*PI,1.1,INK);cupula(-15,-22,9.5);cupula(17,-22,9.5);cx(-9,-22,20,6);cupula(1,-28,13);ln([[-3,-47.500],[5,-47.500]],1.2,INK,null,.1);
        casa(-34,6,13,7);casa(-14,6,13,7);casa(8,6,13,7);casa(25,7,12,7);muro(-54,56,16,9);cx(-4,16,10,12);arco(1,16,3,7,PI,2*PI,1.3,INK);
        for(let i=0;i<4;i++)ln([[-54+i*30,26+(i%2)*3],[-42+i*30,26+(i%2)*3]],1.1,INK,null,.4);},
      /* Lumia não tem chão: disco, cone em camadas e a haste que desce no nevoeiro. O banco de nuvem apaga o mar por trás */
      lumia(){const nuv=(x0,x1,y,h,n)=>{const q=(x1-x0)/n;g.beginPath();g.moveTo(x0,y);for(let i=0;i<n;i++){const t=(i+.5)/n,a=h*(.45+.55*Math.sin(t*PI))*r(.8,1.2);g.bezierCurveTo(x0+q*(i-.12),y-a,x0+q*(i+1.12),y-a,x0+q*(i+1),y+r(-1,1));}g.fillStyle=PAP;g.fill();g.strokeStyle=INK;g.lineWidth=1.5;g.stroke();for(let i=0;i<n;i++)if(i%2)arco(x0+q*(i+.55),y-h*.2,q*.26,h*.22,PI*1.05,PI*1.8,1);};
        {const G=g.createRadialGradient(0,0,20,0,0,92);G.addColorStop(0,'rgba(228,213,177,.8)');G.addColorStop(.6,'rgba(228,213,177,.4)');G.addColorStop(1,'rgba(228,213,177,0)');g.save();g.translate(0,-6);g.scale(1,.66);g.fillStyle=G;g.fillRect(-92,-92,184,184);g.restore();}
        nuv(-84,-22,6,15,5);nuv(26,86,2,14,5);
        ln([[-1.8,8],[-.7,32],[.7,32],[1.8,8]],1.3,INK,INK,.1);
        const A=[[50,-24],[47,-17],[39,-10],[28,-3],[14,4],[3,9]];for(let i=0;i<5;i++){const[a,y]=A[i],[b,w]=A[i+1];ln([[-a,y],[-b,w],[b,w],[a,y],[-a,y]],1.5,INK,PAP,.3);for(let j=0;j<5-i*.6;j++){const x=a*(.2+j*.17);if(x<b)ln([[x,y+1],[x-1.5,w-1]],1,INK,null,.25);}}
        for(const x of[-22,-3,16])ln([[x,-14],[x+6,-14]],2,RED,null,.2);
        arco(0,-24,50,7.5,0,2*PI,1.8,PAP);
        for(const x of[-29,18]){cx(x,-26,11,12);ris(x,-26,11,12);cupula(x+5.5,-38,6.5);}
        cx(-13,-23,26,17);for(let i=0;i<5;i++)ln([[-9+i*4.6,-24],[-9+i*4.6,-38]],1,INK,null,.2);ln([[-15,-40],[15,-40]],1.8,INK,null,.2);cupula(0,-40,14);ln([[0,-60],[0,-69]],1.5,INK,null,.1);ln([[-2,-23],[-2,-31],[2,-31],[2,-23],[-2,-23]],1,RED,RED,.1);
        for(const[x,h]of[[-44,17],[-39,23],[-34,18],[34,18],[39,24],[44,16]])ln([[x-2.4,-23],[x,-23-h],[x+2.4,-23],[x-2.4,-23]],1.1,INK,INK,.3);
        nuv(-62,-4,28,14,5);nuv(2,64,27,15,5);nuv(-34,36,37,13,6);},
      outra(){muro(-46,46,16,10);torre(-34,8,12,28,16);torre(22,8,12,32,18);cx(-14,6,28,18);torre(-6,4,13,40,24);casa(-52,24,16,9);casa(36,24,16,9);},
      aldermere(){casa(-46,2,16,9);casa(26,2,17,9);casa(-60,11,17,9);casa(44,12,16,8);cx(-8,0,30,17);ln([[-10,-17],[-4,-29],[18,-29],[24,-17],[-10,-17]],1.6,INK,PAP,.3);for(let i=0;i<5;i++)ln([[4+i*4,-18],[2+i*3.6,-28]],.95,INK,null,.2);torre(-22,2,13,36,30);flama(-15.5,-64,13);casa(-38,18,18,10);casa(-14,20,18,10);casa(12,19,18,10);
        g.beginPath();g.moveTo(-70,23);g.bezierCurveTo(-30,33,20,20,70,29);g.strokeStyle=INK;g.lineWidth=1.6;g.stroke();},
      ferrugal(){for(const[x,h]of[[-34,42],[-14,52],[8,46]]){torre(x,2,9,h,0);for(let i=0;i<3;i++)arco(x+9+i*9,-h-10-i*7,5+i*2.4,4+i*1.6,PI*.7,PI*2.25,1.2);}cx(-46,14,84,17);for(let i=0;i<5;i++)ln([[-46+i*17,-3],[-46+i*17,-13],[-30+i*17,-3]],1.5,INK,i%2?INK:PAP,.3);casa(-58,20,16,9);casa(40,18,18,10);arco(-4,14,8,10,PI,2*PI,1.6,INK);},
      aurelia(){muro(-58,58,16,11);cx(-26,5,52,20);for(let i=0;i<6;i++)cx(-23+i*9.4,3,3.4,16);ln([[-31,-15],[0,-32],[31,-15],[-31,-15]],1.7,INK,PAP,.3);ln([[2,-17],[14,-20],[24,-16]],1,INK,null,.3);cupula(42,3,12);cx(-52,5,18,12);cx(-54,-7,22,4);flama(0,-32,14);torre(-9,17,18,15,0);arco(0,17,4.5,8,PI,2*PI,1.4,INK);},
      derradeira(){ln([[-54,20],[-42,6],[-26,10],[0,2],[28,9],[44,4],[56,20]],1.8,INK,PAP,.8);torre(-34,8,11,30,20);torre(24,8,12,34,24);cx(-20,6,44,22);torre(-7,4,15,48,34);flama(.5,-78,13);for(let i=0;i<3;i++)ln([[-15+i*17,-4],[-15+i*17,-10]],1.8,INK,null,.2);for(let i=0;i<6;i++)ln([[14+i*7,12],[17+i*7,19]],1.1,INK,null,.4);},
      ukhumar(){muro(-60,60,16,9);for(let i=0;i<5;i++)cx(-34+i*7,4-i*10,68-i*14,10.5);for(let i=0;i<5;i++)ris(-34+i*7,4-i*10,68-i*14,10);ln([[-5,4],[-3,-46],[3,-46],[5,4]],1.2,INK,PAP,.3);cx(-6,-46,12,9,INK);flama(0,-55,13);for(const x of[-52,46]){ln([[x,6],[x+1,-12]],1.6);for(let i=0;i<5;i++){const a=PI*(1.1+i*.2);ln([[x+1,-12],[x+1+Math.cos(a)*7,-14+Math.sin(a)*5],[x+1+Math.cos(a)*11,-10+Math.sin(a)*4]],1.2,INK,null,.3);}}},
      salmoura(){for(const[x,y]of[[-48,4],[-22,-6],[6,-10],[34,-3],[-34,18],[-4,14],[24,17]]){for(const a of[2,14])ln([[x+a,y],[x+a,y+9]],1.4,INK,null,.2);casa(x,y,17,9);}torre(52,6,9,34,18);flama(56.5,-46,12);for(let i=0;i<7;i++)ln([[-58+i*18,28+(i%2)*4],[-46+i*18,28+(i%2)*4]],1.2,INK,null,.4);},
      hrafnvik(){casa(-46,6,20,10,1.2);casa(28,7,20,10,1.2);cx(-22,4,44,12);ln([[-30,-8],[-16,-34],[16,-34],[30,-8],[-30,-8]],1.8,INK,PAP,.4);for(let i=0;i<6;i++)ln([[2+i*4.8,-9],[i*3.2,-33]],1,INK,null,.3);ln([[-20,-30],[-12,-42]],1.8);ln([[20,-30],[12,-42]],1.8);
        g.beginPath();g.moveTo(-30,18);g.quadraticCurveTo(0,34,34,16);g.lineTo(37,8);g.moveTo(-30,18);g.lineTo(-35,9);g.strokeStyle=INK;g.lineWidth=2;g.stroke();ln([[2,24],[2,2]],1.5);ln([[-9,5],[13,5],[11,16],[-8,16],[-9,5]],1.3,INK,RED,.3);},
      nevoeiro(){ln([[-52,16],[-30,4],[-8,-2],[24,-3],[42,6],[54,16]],1.6,INK,PAP,.6);cx(-16,-2,40,15);ln([[-19,-17],[-13,-28],[21,-28],[27,-17],[-19,-17]],1.6,INK,PAP,.3);for(let i=0;i<5;i++)ln([[6+i*4.6,-18],[4+i*4,-27]],.95,INK,null,.2);torre(-32,0,12,38,0);torre(28,0,10,28,18);casa(-52,20,16,9);casa(-28,22,17,9);casa(0,22,17,9);casa(28,21,16,9);},
      teropolitata(){ln([[-56,16],[-38,2],[36,0],[56,16]],1.7,INK,PAP,.7);cx(-32,0,64,4);for(let i=0;i<8;i++)cx(-29+i*8,-4,3.4,20);cx(-33,-24,66,4);ln([[-35,-28],[0,-44],[35,-28],[-35,-28]],1.7,INK,PAP,.3);ln([[3,-30],[15,-33],[26,-29]],1,INK,null,.3);flama(0,-44,14);casa(-54,20,15,8);casa(38,20,15,8);},
      elysum(){for(const x of[-46,30]){torre(x,8,14,28,13,PAP);const a=x+7,b=-23;for(let i=0;i<4;i++){const t=.5+i*PI/2;ln([[a,b],[a+Math.cos(t)*21,b+Math.sin(t)*21]],1.5,INK,null,.3);ln([[a+Math.cos(t)*7,b+Math.sin(t)*7],[a+Math.cos(t+.24)*20,b+Math.sin(t+.24)*20],[a+Math.cos(t)*21,b+Math.sin(t)*21]],1.1,INK,PAP,.3);}}cx(-16,6,34,14);ln([[-20,-8],[1,-20],[22,-8],[-20,-8]],1.6,INK,PAP,.3);for(let i=0;i<4;i++)cx(-13+i*8.4,5,3,11);casa(-26,20,17,9);casa(8,20,17,9);}};
    /* sinais pequenos */
    F.sinal={fogo(){ln([[-6,3],[6,-1]],1.8);ln([[-6,-1],[6,3]],1.8);ln([[-3.5,-3],[0,-14],[3.5,-3]],1.5,RED,RED,.3);},torre(){torre(-4.5,4,9,18,0);},igreja(){casa(-7,4,13,8);ln([[-3,-9],[-3,-19]],1.4);ln([[-6,-15.500],[0,-15.500]],1.3);},ruina(){ln([[-9,4],[-9,-8],[-5,-10],[-4,4]],1.5,INK,PAP,.4);ln([[3,4],[3,-12],[7,-9],[8,4]],1.5,INK,PAP,.4);},pico(){ln([[-8,4],[0,-12],[8,4]],1.6,INK,PAP,.4);},ponto(){arco(0,0,4,4,0,7,1.6,RED);}};
    return F;};
  /* ================= A CARTA: ilha e região ================= */
  function*pinta(g,v,D){const R=semente(v.s||17),M=mao(g,R),{r,ln}=M,F=FIG(g,M),MP=V8.relevo,sc=v.sc,ilha=v.id==='ilha',k=ilha?1:1.55,X=x=>(x-v.x0)*sc,Y=z=>(z-v.z0)*sc,PX=x=>v.x0+x/sc,PZ=y=>v.z0+y/sc;
    g.lineJoin=g.lineCap='round';papel(g,R,r);yield;
    /* quem já ocupa o papel: nada de árvore em cima de nome */
    const Q=5,ON=Math.ceil(W/Q),OM=Math.ceil(H/Q),oc=new Uint8Array(ON*OM),marca=(x0,y0,x1,y1,b)=>{for(let j=Math.max(0,y0/Q|0);j<=Math.min(OM-1,y1/Q|0);j++)for(let i=Math.max(0,x0/Q|0);i<=Math.min(ON-1,x1/Q|0);i++)oc[j*ON+i]|=b;},ha=(x0,y0,x1,y1,b)=>{for(let j=Math.max(0,y0/Q|0);j<=Math.min(OM-1,y1/Q|0);j++)for(let i=Math.max(0,x0/Q|0);i<=Math.min(ON-1,x1/Q|0);i++)if(oc[j*ON+i]&b)return true;return false;};
    /* ---- mar ---- */
    const st=ilha?5:7,nx=Math.ceil(W/st)+2,ny=Math.ceil(H/st)+2,C=new Float32Array(nx*ny);for(let j=0;j<ny;j++){for(let i=0;i<nx;i++)C[j*nx+i]=D.costa(PX(i*st),PZ(j*st));if(j%24===0)yield;}
    const cX=i=>i*st,cY=j=>j*st,mar=(x,y)=>{const i=clamp(x/st|0,0,nx-1),j=clamp(y/st|0,0,ny-1);return C[j*nx+i];};
    const praia=contorno(C,nx,ny,0);
    /* aguada do mar: um tom mais frio, só fora da terra */
    g.save();g.beginPath();g.rect(0,0,W,H);g.fillStyle='rgba(104,112,98,.17)';for(let j=0;j<ny-1;j++){let a=-1;for(let i=0;i<=nx;i++){const m=i<nx&&C[j*nx+i]<=0;if(m&&a<0)a=i;if(!m&&a>=0){g.fillRect(a*st-st/2,j*st-st/2,(i-a)*st,st);a=-1;}}}g.restore();yield;
    /* riscos do mar: na horizontal, saindo da costa, mais curtos para fora */
    const pas=ilha?7:10;for(let y=pas;y<H;y+=pas){for(let x=0;x<W;x+=st){const s=mar(x,y)*sc;if(s>0)continue;const d=-s;if(d<2||d>64*k)continue;const p=d<20*k?.9:d<38*k?.42:.16;if(R()>p*.55)continue;const L=r(9,26)*k;let a=x,b=x;while(b<x+L&&mar(b+st,y)<0)b+=st;if(b-a<5)continue;g.globalAlpha=clamp(1.05-d/(74*k),.2,.85);ln([[a,y],[(a+b)/2,y+r(-.8,.8)],[b,y]],1.15,INK,null,.3);x=b+r(2,7);}if((y/pas|0)%24===0)yield;}
    g.globalAlpha=1;g.strokeStyle=INK;g.lineWidth=ilha?2.5:3.2;for(const l of praia){if(l.length<5)continue;g.beginPath();traca(g,l,cX,cY);g.stroke();}yield;
    /* ---- rios e lagos ---- */
    for(const A of D.lagos){const p=A.p.map(q=>[X(q[0]),Y(q[1])]);let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const q of p){a=Math.min(a,q[0]);b=Math.max(b,q[0]);c=Math.min(c,q[1]);d=Math.max(d,q[1]);}if(b<0||a>W||d<0||c>H)continue;if(b-a<5)continue;
      g.beginPath();traca(g,p,x=>x,y=>y);g.closePath();g.fillStyle='rgba(104,112,98,.22)';g.fill();g.strokeStyle=INK;g.lineWidth=2;g.stroke();g.save();g.clip();for(let y=c+6;y<d;y+=pas)for(let x=a+r(0,20);x<b;x+=r(26,64)*k)if(R()<.62)ln([[x,y],[x+r(8,24)*k,y]],1.1,INK,null,.4);g.restore();marca(a,c,b,d,4);}
    const passa=(P,w,b)=>{for(const p of P){const x=X(p[0]),y=Y(p[1]);if(x>-20&&y>-20&&x<W+20&&y<H+20)marca(x-w,y-w,x+w,y+w,b);}};
    const caminho=(P,j)=>{g.beginPath();let a=0;for(let i=0;i<P.length;i+=j){const x=X(P[i][0]),y=Y(P[i][1]);a++?g.lineTo(x,y):g.moveTo(x,y);}const u=P[P.length-1];g.lineTo(X(u[0]),Y(u[1]));};
    const salto=P=>Math.max(1,Math.round(5/(hyp(P[1][0]-P[0][0],P[1][1]-P[0][1])*sc)));
    for(const A of D.rios){const s=salto(A.p),w=Math.max(ilha?3.4:4.5,(A.w||12)*sc);caminho(A.p,s);g.strokeStyle=INK;g.lineWidth=w+2.8;g.stroke();caminho(A.p,s);g.strokeStyle='#cfc5a6';g.lineWidth=w;g.stroke();passa(A.p,w/2+3,4);}yield;
    /* ---- estradas: tracejado de almagre; trilha em pontos ---- */
    const TK=D.estradas.map(e=>{const p=ilha&&e.pi||e.p;return{...e,p,s:salto(p)};});for(const e of TK){passa(e.p,ilha?5:8,2);}
    /* ---- nomes primeiro: o resto se arruma em volta ---- */
    const NO=[],tam=(t,f,sp)=>{g.font=f;g.letterSpacing=sp+'px';const w=g.measureText(t).width;g.letterSpacing='0px';return w;};
    const poe=(t,x,y,f,o={})=>{const h=parseFloat(/([\d.]+)px/.exec(f)[1]),sp=o.sp||0,L=t.split('\n'),w=Math.max(...L.map(q=>tam(q,f,sp)));NO.push({L,x,y,f,h,sp,cor:o.cor||INK,al:o.al||1});marca(x-w/2-7,y-h*.82,x+w/2+7,y+h*.3+(L.length-1)*h*1.05,8);return true;};
    const livre=(x0,y0,x1,y1)=>x0>46&&y0>46&&x1<W-46&&y1<H-46&&!ha(x0,y0,x1,y1,8|16);
    const VC=D.cidades.filter(c=>{if(c.ceu&&!ilha)return false;/* a que flutua não tem lugar no chão: só na carta da ilha */const x=X(c.x),y=Y(c.z);return x>30&&y>40&&x<W-30&&y<H-30;}),ck=ilha?1.2:1.9,alvo=ilha?null:VC.find(c=>c.id===v.alvo),kc=c=>c===alvo?3.1:ck;
    marca(0,0,W,40,16);marca(...v.titulo,16);marca(...v.rosa,16);marca(40,H-130,90+(ilha?4000:800)*sc,H-40,16);
    for(const c of VC){const x=X(c.x),y=Y(c.z),ck=kc(c);marca(x-60*ck,y-66*ck,x+60*ck,y+26*ck,16);if(c.ceu)marca(x-90*ck,y-70*ck,x+90*ck,y+40*ck,16);}
    for(const c of VC){if(c===alvo)continue;/* o título já diz */const x=X(c.x),y=Y(c.z)+((c.ceu?38:26)*ck)+(ilha?26:38);poe(c.n.toUpperCase(),clamp(x,150,W-150),y,(ilha?'600 29px':'600 42px')+' Cinzel,serif',{sp:ilha?2:4,cor:RED});}
    if(!ilha){/* a estrada que sai da folha diz para onde vai */const dentro=p=>{const x=X(p[0]),y=Y(p[1]);return x>44&&y>44&&x<W-44&&y<H-44;},ditos=new Set(VC.map(c=>c.n.replace('\n',' ')));
      for(const e of TK){if(!e.n)continue;for(const s of[0,1]){const n=e.n[s],P=s?e.p:[...e.p].reverse();if(!n||ditos.has(n)||dentro(P[P.length-1]))continue;let i=P.length-1;while(i>=0&&!dentro(P[i]))i--;if(i<0)continue;const x=X(P[i][0]),y=Y(P[i][1]),t='para '+n,f='italic 400 33px Alegreya,Georgia,serif',w=tam(t,f,0)/2;
        for(const[a,b]of[[1,34],[-1,34],[1,-22],[-1,-22],[1,74],[-1,74],[1,-64],[-1,-64],[1,130],[-1,130],[1,-120],[-1,-120]]){const px=clamp(x+a*(w+26),w+62,W-w-62),py=clamp(y+b,86,H-66);if(livre(px-w-4,py-27,px+w+4,py+9)&&!ha(px-w,py-20,px+w,py+4,2)){poe(t,px,py,f,{cor:RED});ditos.add(n);break;}}}}
      /* e a terra em volta tem nome, onde houver vaga */for(const q of D.regioes){const f='italic 500 '+(q.mar?42:52)+'px Alegreya,Georgia,serif',sp=q.mar?4:7,w=tam(q.n,f,sp)/2;let m=null;const x0=X(q.x),y0=Y(q.z),fx=620,fy=420;if(x0<-fx||y0<-fy||x0>W+fx||y0>H+fy)continue;for(let b=-10;b<=10;b++)for(let a=-10;a<=10;a++){const x=clamp(x0,w+80,W-w-80)+a*70,y=clamp(y0,190,H-190)+b*55;if(!livre(x-w-12,y-48,x+w+12,y+18)||ha(x-w,y-36,x+w,y+8,2|4))continue;let ok=true;for(const u of[-1,-.5,0,.5,1])if(mar(clamp(x+u*w,0,W-1),clamp(y-14,0,H-1))>0===!!q.mar)ok=false;/* o nome da ilha da Caldeira só nela, e nela só o dele */{const wx=v.x0+x/v.sc,wz=v.z0+y/v.sc;if(!q.mar&&(wx>5150&&wz>-1200&&wz<1300)!==(q.n==='Ilha da Caldeira'))ok=false;}if(!ok)continue;const d=a*a+b*b;if(!m||d<m[0])m=[d,x,y];}if(m)poe(q.n,m[1],m[2],f,{sp,al:q.mar?.85:1});}}
    else for(const q of D.regioes){const x=X(q.x),y=Y(q.z);if(x<120||y<70||x>W-120||y>H-60)continue;const f=(q.mar?'italic 400 ':'italic 500 ')+((ilha?(q.mar?28:q.g?42:33):(q.mar?40:54)))+'px Alegreya,Georgia,serif';if(ilha||!ha(x-160,y-40,x+160,y+16,8|16))poe(q.n,x,y,f,{sp:ilha?(q.mar?2:5):7,al:q.mar?.85:1});}
    const LG=[];for(const p of D.lugares){const x=X(p.x),y=Y(p.z);if(x<60||y<60||x>W-60||y>H-60)continue;if(ha(x-12,y-16,x+12,y+6,16))continue;LG.push([p,x,y]);marca(x-13,y-19,x+13,y+7,ilha?64:16);}
    for(const[p,x,y]of LG){const h=ilha?21:31,f='italic 500 '+h+'px Alegreya,Georgia,serif',w=tam(p.n,f,0)/2;for(const[a,b]of[[0,h*1.15],[0,-h],[1,h*.25],[-1,h*.25],[.7,h*1.2],[-.7,h*1.2],[0,h*2]]){const px=x+a*(w+20),py=y+b;if(livre(px-w-4,py-h*.78,px+w+4,py+h*.28)){poe(p.n,px,py,f);p.ok=1;break;}}}
    if(ilha)for(let i=LG.length;i--;)if(!LG[i][0].ok)LG.splice(i,1);/* na ilha, sinal sem nome só suja */
    yield;
    /* ---- o que fica de pé, de cima para baixo ---- */
    const T=[],alt=(x,y)=>D.alt(PX(x),PZ(y)),pe=(n,x,y)=>MP.peso(n,PX(x),PZ(y));
    {const e=ilha?9:15,gx=Math.ceil(W/e)+6,gy=Math.ceil(H/e)+10,A=new Float32Array(gx*gy);for(let j=0;j<gy;j++){for(let i=0;i<gx;i++)A[j*gx+i]=alt((i-3)*e,(j-3)*e);if(j%20===0)yield;}
      const cs=[];for(let j=1;j<gy-1;j++)for(let i=1;i<gx-1;i++){const h=A[j*gx+i];if(h<62)continue;let m=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(A[(j+b)*gx+i+a]>h)m++;const x=(i-3)*e+r(-3,3),y=(j-3)*e+r(-3,3);let lo=h;for(const[a,b]of[[4,0],[-4,0],[0,4],[0,-4]]){const u=clamp(i+a,0,gx-1),w=clamp(j+b,0,gy-1);lo=Math.min(lo,A[w*gx+u]);}cs.push([h-m*7+Math.min(60,(h-lo)*.5)+r(0,14),x,y,h,h-lo]);}
      cs.sort((a,b)=>b[0]-a[0]);const ac=[];for(const[,x,y,h,re]of cs){const mt=pe('pinho',x,y)+pe('mata',x,y),pk=h>(mt>.45?235:150)||re>85&&h>110&&mt<.45;if(!pk&&(mt>.45||h<78))continue;const q=(pk?clamp(12+h*.165,30,86)*r(.82,1.14):clamp(9+h*.05,11,17)*r(.75,1.3))*k;if(mar(clamp(x,0,W),clamp(y,0,H))*sc<q*.35)continue;let ok=true;for(const o of ac){const dx=Math.abs(o[0]-x),dy=Math.abs(o[1]-y),n=(o[2]+q)*.5;if(dx<n*(pk&&o[3]?1.18:2.1)&&dy<n*(pk&&o[3]?.66:1.25)){ok=false;break;}}if(!ok)continue;
        const b=y+q*.35;if(ha(x-q*.6,b-q*.92,x+q*.6,b,8|16)||ha(x-q*.35,b-q*.5,x+q*.35,b,2|4))continue;ac.push([x,y,q,pk]);T.push([b,pk?'pico':'morro',x,q]);marca(x-q*.62,b-q*.86,x+q*.72,b+2,32);if(ac.length>900)break;}
      yield;}
    {const dx=ilha?13:21,dy=ilha?9.5:16;let n=0;for(let y=44;y<H-34;y+=dy,n++){for(let x=40+(n%2)*dx/2;x<W-34;x+=dx){const a=x+r(-3,3)*k,b=y+r(-2,2)*k;if(mar(a,b)*sc<7*k)continue;const pi=pe('pinho',a,b),ma=pe('mata',a,b),s=pi+ma;
        if(s>.42&&R()<clamp((s-.3)*1.7,0,.97)){const h=(pi>ma?r(14,19):r(13,17))*k;if(ha(a-5*k,b-h,a+5*k,b+1,1|2|4|8|16|32))continue;T.push([b,pi>ma?'pinho':'copa',a,h]);}}
        if(n%12===0)yield;}}
    {const d=ilha?25:44;let n=0;for(let y=50;y<H-40;y+=d*.72,n++)for(let x=44+(n%2)*d/2;x<W-40;x+=d){const a=x+r(-7,7)*k,b=y+r(-5,5)*k;if(mar(a,b)*sc<10*k||ha(a-9*k,b-12*k,a+9*k,b+5*k,2|4|8|16|32))continue;const q=R();
        if(pe('brejo',a,b)>.45){if(q<.62)T.push([b,q<.54?'junco':'seca',a,(q<.54?10:19)*k]);}else if(pe('areia',a,b)>.5){if(q<.55)T.push([b,q<.3?'duna':'pontos',a,12*k]);}else if(pe('cinza',a,b)>.45){if(q<.62)T.push([b,q<.13?'seca':'pontos',a,(q<.13?17:9)*k]);}else if(pe('seco',a,b)>.5){if(q<.36)T.push([b,q<.05?'pedra':'pontos',a,(q<.05?17:8)*k]);}else if(pe('capim',a,b)>.5&&q<.07)T.push([b,'copa',a,14*k]);}yield;}
    /* a estrada passa por baixo do que está na frente dela */
    for(const e of TK){if(e.ponte){/* ponte de pedra: dois parapeitos e os pilares */const[a,b]=[e.p[0],e.p[e.p.length-1]],x0=X(a[0]),y0=Y(a[1]),x1=X(b[0]),y1=Y(b[1]),q=hyp(x1-x0,y1-y0)||1,ux=(x1-x0)/q,uy=(y1-y0)/q,l=3.4*k;g.setLineDash([]);ln([[x0-uy*l,y0+ux*l],[x1-uy*l,y1+ux*l],[x1+uy*l,y1-ux*l],[x0+uy*l,y0-ux*l],[x0-uy*l,y0+ux*l]],1.5*k,INK,PAP,.2);for(let i=9*k;i<q-3;i+=9*k)ln([[x0+ux*i-uy*l,y0+uy*i+ux*l],[x0+ux*i-uy*l,y0+uy*i+ux*l+3.5*k]],1.6*k,INK,null,.2);continue;}caminho(e.p,e.s);g.setLineDash(e.t?[1,6*k]:[9*k,6*k]);g.lineWidth=e.t?2.5*k:2.3*k;g.strokeStyle=e.t?INK:RED;g.stroke();}g.setLineDash([]);yield;
    if(!ilha){/* mar vazio leva um barco */let m=null;for(let y=230;y<H-260;y+=46)for(let x=230;x<W-230;x+=46){if(ha(x-130,y-150,x+130,y+60,1|2|4|8|16|32))continue;let d=1e9;for(const[a,b]of[[0,0],[-150,0],[150,0],[0,-130],[0,90],[-110,-110],[110,-110]])d=Math.min(d,-mar(clamp(x+a,0,W-1),clamp(y+b,0,H-1))*sc);if(d<40)continue;const s=Math.min(d,240)+Math.sin(x*.7+y*1.3)*24;if(!m||s>m[0])m=[s,x,y];}if(m)T.push([m[2],'barco',m[1],96]);}
    T.sort((a,b)=>a[0]-b[0]);let n=0;for(const[y,t,x,h]of T){F[t](x,y,h);if(++n%60===0)yield;}
    const em=(x,y,s,f)=>{g.save();g.translate(x,y);g.scale(s,s);f();g.restore();};
    for(const c of VC)em(X(c.x),Y(c.z),kc(c)*.86,()=>(F.cidade[c.id]||F.cidade.outra)());yield;
    for(const[p,x,y]of LG)em(x,y,ilha?.8:1.25,()=>(F.sinal[p.t]||F.sinal.ponto)());
    for(const o of NO){g.font=o.f;g.letterSpacing=o.sp+'px';g.textAlign='center';g.lineJoin='round';g.strokeStyle='rgba(228,213,177,.82)';g.lineWidth=o.h*.2;o.L.forEach((t,i)=>{const y=o.y+i*o.h*1.05,x=o.x+o.sp/2;g.strokeText(t,x,y);g.globalAlpha=o.al;g.fillStyle=o.cor;g.fillText(t,x,y);g.globalAlpha=1;});g.letterSpacing='0px';}
    if(!ilha){g.font='400 62px Cinzel,serif';g.letterSpacing='12px';const w=g.measureText(v.nome).width;g.letterSpacing='0px';limpa(g,v.tx,v.ty-22,w*.5+190,92);limpa(g,(v.rosa[0]+v.rosa[2])/2,(v.rosa[1]+v.rosa[3])/2,140,150);limpa(g,70+400*sc,H-82,400*sc+110,62);}
    moldura(g,M);beira(g);titulo(g,v.nome,v.sub,v.tx,v.ty,v.ta);rosa(g,M,(v.rosa[0]+v.rosa[2])/2,(v.rosa[1]+v.rosa[3])/2+14,ilha?74:62);regua(g,M,70,H-92,ilha?4000:800,sc);}
  /* ================= A FOLHA DE LUMIA: não há chão para levantar, só o disco acima do nevoeiro ================= */
  function*celeste(g,v){const R=semente(41),M=mao(g,R),{r,ln,arco}=M,X=W/2,Y=690;g.lineJoin=g.lineCap='round';papel(g,R,r);yield;
    /* nuvem de gravura: bolas juntas com um só contorno, voluta em cada uma, sombra embaixo; `chao` enche até lá, para o banco não ter fundo */
    const nuvem=(x0,x1,y,h,n,chao)=>{const L=x1-x0,B=[];for(let i=0;i<n;i++){const t=(i+.5)/n,e=Math.sin(t*PI),q=h*(.34+.34*e)*r(.8,1.2);B.push([x0+L*t+r(-.2,.2)*L/n,y-q*.45-h*.10*e,q]);if(e>.5&&R()<.75)B.push([x0+L*t+r(-.4,.4)*L/n,y-h*(.55+.38*e)*r(.85,1.05),h*r(.24,.40)]);}
      B.sort((p,q)=>p[1]-q[1]);g.save();if(!chao){/* solta no céu: fundo reto, desfeito em riscos */g.beginPath();g.rect(x0-90,y-h*2,L+180,h*2);g.clip();}g.fillStyle=INK;for(const[x,c,q]of B){g.beginPath();g.ellipse(x,c,q*1.16+2.2,q+2.2,0,0,7);g.fill();}g.fillStyle='#e2d4ae';for(const[x,c,q]of B){g.beginPath();g.ellipse(x,c,q*1.16,q,0,0,7);g.fill();}
      if(chao){g.fillRect(x0,y-h*.12,L,chao-y);}
      for(const[x,c,q]of B){if(q<h*.2)continue;const s=R()<.5?-1:1;g.beginPath();for(let i=0;i<=26;i++){const t=i/26,a=-PI*.95+t*PI*2.35,k=q*(.74-.56*t),px=x+s*Math.cos(a)*k*1.12,py=c+Math.sin(a)*k*.92+q*.04;i?g.lineTo(px,py):g.moveTo(px,py);}g.strokeStyle=INK;g.lineWidth=1.5;g.stroke();for(let j=0;j<4;j++){const a=.12+j*.2;ln([[x+Math.cos(a)*q*1.08,c+Math.sin(a)*q*.9],[x+Math.cos(a)*q*.86,c+Math.sin(a)*q*.74]],1.2,INK,null,.4);}}g.restore();if(!chao)for(let i=0;i<n*3;i++){const x=r(x0-10,x1-50),z=y+Math.abs(r(-h*.14,h*.14));ln([[x,z],[x+r(26,90),z+r(-1,1)]],1.4,INK,null,.5);}};
    /* céu: riscos leves e nuvens altas */
    for(let i=0;i<150;i++){const x=r(90,W-90),y=r(170,900),d=hyp((x-X)/760,(y-600)/420);if(d<1)continue;g.globalAlpha=r(.18,.5);ln([[x,y],[x+r(20,90),y+r(-1,1)]],1.2,INK,null,.4);}g.globalAlpha=1;
    nuvem(190,500,420,86,6);nuvem(1720,2010,350,80,6);nuvem(1860,2090,640,62,5);nuvem(120,330,700,60,5);yield;
    nuvem(-60,820,1060,150,11,1400);nuvem(1420,2300,1040,160,11,1400);nuvem(620,1600,1165,96,13,1400);yield;
    /* a haste desce e some no nevoeiro */
    ln([[X-17,Y+326],[X-6,Y+560],[X+6,Y+560],[X+17,Y+326]],2,INK,PAP,.4);for(let i=0;i<9;i++)ln([[X+2,Y+345+i*24],[X+11-i*.8,Y+352+i*24]],1.3,INK,null,.4);
    /* cone em camadas: cada anel mais curto, com cornija, janela e sombra à direita */
    const A=[[520,0],[516,46],[470,92],[405,140],[322,190],[228,240],[128,288],[22,334]];
    for(let i=A.length-2;i>=0;i--){const[a,y]=A[i],[b,w]=A[i+1],e=.13;g.beginPath();g.moveTo(X-a,Y+y);g.ellipse(X,Y+y,a,a*e,0,PI,0,true);g.lineTo(X+b,Y+w);g.ellipse(X,Y+w,b,b*e,0,0,PI);g.closePath();g.fillStyle=i===0?'#d8c69c':PAP;g.fill();g.strokeStyle=INK;g.lineWidth=2.3;g.stroke();
      const em=(t,q)=>{const aa=a+(b-a)*q,yy=y+(w-y)*q;return[X+Math.cos(t)*aa,Y+yy+Math.sin(t)*aa*e];};
      for(let k=0;k<26-i*2;k++){const t=PI*(.02+.40*k/(26-i*2));if(R()<.88)ln([em(t,.08),em(t+.01,r(.6,.95))],1.25,INK,null,.6);}
      if(i===0){for(const q of[.3,.68]){g.beginPath();for(let k=0;k<=60;k++){const p=em(PI*k/60,q);k?g.lineTo(...p):g.moveTo(...p);}g.strokeStyle=q<.5?RED:INK;g.lineWidth=q<.5?3.2:1.3;g.stroke();}}
      else if(i<5)for(let k=0;k<9-i;k++){const t=PI*(.5+(k-(8-i)/2)*.085*(1+i*.1)),c=em(t,.3),d=em(t,.72);ln([[c[0]-7,c[1]],[c[0]+7,c[1]],[c[0]+7,d[1]],[c[0]-7,d[1]],[c[0]-7,c[1]]],1.3,INK,RED,.3);}yield;}
    /* a praça: anéis e juntas em raio */
    arco(X,Y,520,68,0,2*PI,2.8,'#e6d9b6');for(const q of[.96,.80,.62])arco(X,Y,520*q,68*q,0,2*PI,1.2);for(let i=0;i<48;i++){const t=i/48*2*PI;ln([[X+Math.cos(t)*325,Y+Math.sin(t)*42],[X+Math.cos(t)*498,Y+Math.sin(t)*65]],1,INK,null,.4);}
    const pin=(x,y,h)=>{const w=h*.13,L=[],D=[];for(let i=0;i<=9;i++){const t=i/9;L.push([x-w*(1-t)*(i%2?1.05:.7)-1,y-h*.06-h*.94*t]);D.push([x+w*(1-t)*(i%2?1.05:.7)+1,y-h*.06-h*.94*t]);}ln([[x,y],[x,y-h*.1]],3);ln([...L,...D.reverse(),L[0]],1.6,INK,'#5a4433',.8);for(let i=0;i<6;i++)ln([[x+w*.1,y-h*(.16+i*.12)],[x+w*(.8-i*.11),y-h*(.10+i*.12)]],1.4,INK,null,.5);};
    const lamp=(x,y,h)=>{ln([[x,y],[x,y-h]],2.4);ln([[x-6,y],[x+6,y]],2.4);ln([[x-6,y-h],[x-8,y-h-17],[x,y-h-30],[x+8,y-h-17],[x+6,y-h],[x-6,y-h]],1.6,INK,PAP,.3);ln([[x,y-h-3],[x-3,y-h-9],[x,y-h-16],[x+3,y-h-9],[x,y-h-3]],1,RED,RED,.2);};
    const cup=(x,y,a,b,n)=>{arco(x,y,a,b,PI,2*PI,2.4,PAP);for(let i=1;i<n;i++){const t=-1+2*i/n;g.beginPath();g.ellipse(x,y,Math.abs(t)*a,b,0,t<0?PI:-PI/2,t<0?PI*1.5:0);g.strokeStyle=INK;g.lineWidth=t>.2?1.7:1;g.stroke();}for(let i=0;i<9;i++){const t=.55+i*.045,h=b*Math.sqrt(1-t*t);ln([[x+a*t,y-h*.92],[x+a*t+3,y-4]],1.1,INK,null,.5);}ln([[x-a*1.05,y],[x+a*1.05,y]],3);ln([[x-a*.09,y-b],[x-a*.06,y-b*1.16],[x+a*.06,y-b*1.16],[x+a*.09,y-b]],1.6,INK,PAP,.2);ln([[x,y-b*1.16],[x,y-b*1.62]],2.2);arco(x,y-b*1.3,3.4,3.4,0,7,1.4,PAP);};
    const tambor=(x,y,a,h,n)=>{g.beginPath();g.moveTo(x-a,y-h);g.lineTo(x-a,y);g.ellipse(x,y,a,a*.13,0,PI,0,true);g.lineTo(x+a,y-h);g.closePath();g.fillStyle=PAP;g.fill();g.strokeStyle=INK;g.lineWidth=2.3;g.stroke();for(let i=0;i<=n;i++){const t=PI*i/n,cx=x-Math.cos(t)*a*.98,cy=y+Math.sin(t)*a*.13;ln([[cx-3,cy],[cx-3,cy-h+4]],1.2,INK,null,.3);ln([[cx+3,cy],[cx+3,cy-h+4]],i>n/2?2.2:1.2,INK,null,.3);if(i<n){const u=PI*(i+.5)/n,ax=x-Math.cos(u)*a*.98,ay=y+Math.sin(u)*a*.13,w=Math.sin(u)*a*PI/n*.36;if(w>4)arco(ax,ay-h*.62,w,w*1.1,PI,2*PI,1.3);if(i>n*.55)for(let k=0;k<3;k++)ln([[ax-w*.6+k*w*.6,ay-h*.55],[ax-w*.6+k*w*.6,ay-6]],1,INK,null,.4);}}};
    for(const x of[-455,-418,-380,-342])pin(X+x,Y-24+(x%3)*4,r(120,170));for(const x of[340,378,420,456])pin(X+x,Y-24-(x%3)*4,r(120,170));yield;
    for(const s of[-1,1]){const x=X+s*232;/* colunata até a torre */ln([[X+s*120,Y-62],[x,Y-62],[x,Y-8],[X+s*120,Y-8],[X+s*120,Y-62]],1.8,INK,PAP,.4);for(let i=0;i<5;i++)arco(X+s*(132+i*17),Y-28,6,12,PI,2*PI,1.3);tambor(x,Y,52,92,7);cup(x,Y-92,52,54,8);}
    tambor(X,Y+14,132,118,12);ln([[X-140,Y-104],[X+140,Y-104]],3.2);tambor(X,Y-104,112,44,14);cup(X,Y-148,114,122,12);
    /* a porta, sempre aberta */ln([[X-17,Y+30],[X-17,Y-26],[X-10,Y-42],[X,Y-48],[X+10,Y-42],[X+17,Y-26],[X+17,Y+30],[X-17,Y+30]],1.8,INK,INK,.3);ln([[X-5,Y+28],[X-7,Y+8],[X,Y-12],[X+7,Y+8],[X+5,Y+28],[X-5,Y+28]],1,RED,RED,.4);yield;
    for(const[x,y]of[[-300,12],[-190,44],[190,44],[300,12]])lamp(X+x,Y+y,74);
    /* quem espera, de costas para o templo */ln([[X+66,Y+58],[X+70,Y+34],[X+78,Y+24],[X+86,Y+34],[X+92,Y+58],[X+66,Y+58]],1.6,INK,INK,.4);
    /* o mar de nuvens, de trás para a frente */
    for(const[y,h]of[[1215,108],[1300,116],[1385,120]]){let x=r(-120,-20);while(x<W-20){const w=r(360,640);nuvem(x,x+w,y+r(-16,16),h*r(.8,1.1),Math.round(w/r(62,80)),1400);x+=w*r(.70,.86);}yield;}
    limpa(g,(v.rosa[0]+v.rosa[2])/2,(v.rosa[1]+v.rosa[3])/2,150,150);limpa(g,290,H-84,300,56);
    moldura(g,M);beira(g);titulo(g,v.nome,v.sub,v.tx,v.ty);rosa(g,M,(v.rosa[0]+v.rosa[2])/2,(v.rosa[1]+v.rosa[3])/2+14,62);regua(g,M,70,H-92,40,1040/120);}
  /* ================= A PLANTA: o que está em volta, casa por casa =================
     A: {nx,nz,c,x0,z0,H: chão, T: 0 terra, 1 caminho, 2 água, U: altura do que está em cima do chão, Y: a mesma, do mar}; L: sinais [{t,x,z,n}] */
  function*planta(g,v,A,L){const R=semente(29),M=mao(g,R),{r,ln}=M,F=FIG(g,M),{nx,nz,c}=A,e=c*v.sc,X=i=>i*e,Y=j=>j*e,NN=nx*nz;g.lineJoin=g.lineCap='round';papel(g,R,r);yield;
    const campo=f=>{const o=new Float32Array(NN);for(let k=0;k<NN;k++)o[k]=f(k)?1:0;const s=new Float32Array(NN);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){let a=0,w=0;for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++){const u=i+p,t=j+q;if(u<0||t<0||u>=nx||t>=nz)continue;const m=(p?1:2)*(q?1:2);a+=o[t*nx+u]*m;w+=m;}s[j*nx+i]=a/w;}return s;};
    const enche=(C,cor,w)=>{const O=contorno(C,nx,nz,.5);g.beginPath();for(const l of O)if(l.length>3)traca(g,l,X,Y);g.strokeStyle=INK;g.lineWidth=w;g.stroke();return O;};
    const pinta1=(C,cor)=>{g.fillStyle=cor;for(let j=0;j<nz;j++){let a=-1;for(let i=0;i<=nx;i++){const m=i<nx&&C[j*nx+i]>.5;if(m&&a<0)a=i;if(!m&&a>=0){g.fillRect(X(a)-e/2,Y(j)-e/2,(i-a)*e,e+.6);a=-1;}}}};
    /* caminhos: chão claro com beira pontilhada */
    const cam=campo(k=>(A.T[k]&3)===1),agua=campo(k=>(A.T[k]&3)===2);pinta1(cam,'rgba(255,247,222,.42)');{const O=contorno(cam,nx,nz,.5);g.beginPath();for(const l of O)if(l.length>24)traca(g,l,X,Y);g.setLineDash([2,7]);g.strokeStyle=INK;g.lineWidth=1.7;g.stroke();g.setLineDash([]);}yield;
    /* encosta: traço morro abaixo */
    for(let y=20;y<H;y+=19)for(let x=20;x<W;x+=19){const i=clamp((x+r(-6,6))/e|0,1,nx-3),j=clamp((y+r(-6,6))/e|0,1,nz-3),k=j*nx+i;if(A.T[k]&2||A.U[k]>1.7)continue;const dx=(A.H[k+2]-A.H[k-1])/(3*c),dz=(A.H[k+2*nx]-A.H[k-nx])/(3*c),m=hyp(dx,dz);if(m<.2)continue;const q=Math.min(20,7+m*12);g.globalAlpha=Math.min(.8,m*1.1);ln([[X(i),Y(j)],[X(i)-dx/m*q,Y(j)-dz/m*q]],1.25,INK,null,.6);}g.globalAlpha=1;yield;
    /* água riscada na horizontal */
    pinta1(agua,'rgba(104,112,98,.26)');for(let j=1;j<nz;j+=4)for(let i=0;i<nx;i++)if(agua[j*nx+i]>.6&&R()<.07){let b=i;const q=r(6,18);while(b<i+q&&b<nx-1&&agua[j*nx+b+1]>.6)b++;if(b-i>1)ln([[X(i),Y(j)],[X(b),Y(j)]],1.25,INK,null,.5);i=b+1;}enche(agua,null,2.6);yield;
    /* ---- o que tem altura: folhagem é copa, o resto é telhado ou muro ---- */
    const U=A.U,Y0=A.Y;const id=new Int32Array(NN).fill(-1),FI=new Int32Array(NN),MC=[],S=new Uint8Array(NN);for(let j=1;j<nz-1;j++)for(let i=1;i<nx-1;i++){const k=j*nx+i;if(U[k]>1.7)S[k]=A.F[k]===2?3:A.F[k]?2:1;}yield;
    for(let k=0;k<NN;k++){if(id[k]>=0||!S[k])continue;const s=S[k],n0=MC.length,m={s,n:0,h:0,x0:1e9,x1:0,y0:1e9,y1:0,sx:0,sy:0};let a=0,b=0;FI[b++]=k;id[k]=n0;while(a<b){const q=FI[a++],i=q%nx,j=q/nx|0;m.n++;m.h+=U[q];m.sx+=i;m.sy+=j;m.x0=Math.min(m.x0,i);m.x1=Math.max(m.x1,i);m.y0=Math.min(m.y0,j);m.y1=Math.max(m.y1,j);for(const u of[i?q-1:-1,i<nx-1?q+1:-1,j?q-nx:-1,j<nz-1?q+nx:-1])if(u>=0&&id[u]<0&&S[u]===s){id[u]=n0;FI[b++]=u;}}MC.push(m);}yield;
    for(const m of MC){const ar=m.n*c*c;m.t=m.s===2?(ar<4?'nada':'mata'):m.s===3?(ar<6?'nada':'rocha'):ar<5||m.n/((m.x1-m.x0+1)*(m.y1-m.y0+1))>.3/* muralha em volta da cidade é vazia por dentro */&&(ar>6000||ar>900&&(m.x0<3||m.y0<3||m.x1>nx-4||m.y1>nz-4))?'nada'/* serra e chão de longe não são telhado */:'casa';}
    /* rocha: beira grossa e riscos que descem dela para dentro; miolo limpo */
    {const RO=campo(k=>id[k]>=0&&MC[id[k]].t==='rocha');pinta1(RO,'#dccba2');const O=contorno(RO,nx,nz,.5);g.strokeStyle=INK;g.beginPath();for(const l of O)if(l.length>5)traca(g,l,X,Y);g.lineWidth=1.9;g.stroke();
     for(let j=3;j<nz-6;j++)for(let i=3;i<nx-4;i++){const k=j*nx+i;if(RO[k]<=.5)continue;if((RO[k+nx]<=.5||RO[k+2*nx]<=.5||RO[k+1]<=.5)&&R()<.5)ln([[X(i)+r(-2,2),Y(j)],[X(i)-r(3,8),Y(j)-r(10,24)]],1.15,INK,null,.5);else if(R()<.006)ln([[X(i),Y(j)],[X(i)+r(8,16),Y(j)+r(-8,-3)],[X(i)+r(19,28),Y(j)+r(-2,5)]],1.05,INK,null,.7);}yield;}
    const CA=campo(k=>id[k]>=0&&MC[id[k]].t==='casa');yield;
    g.save();g.translate(6,7);pinta1(CA,'rgba(44,30,21,.42)');g.restore();pinta1(CA,'#e6d8b3');
    /* telhado: hachura só na água que dá as costas ao sol; a cumeeira é onde a água vira */
    const NX=new Float32Array(NN),lado=new Uint8Array(NN);for(let j=2;j<nz-2;j++)for(let i=2;i<nx-2;i++){const k=j*nx+i;if(!(CA[k]>.5)||!S[k])continue;const du=(Y0[k+1]-Y0[k-1])/(2*c),dv=(Y0[k+nx]-Y0[k-nx])/(2*c);if(Math.abs(du)+Math.abs(dv)>6)continue;lado[k]=hyp(du,dv)<.12?1:-du*.7-dv*.7>0.05?3:2;}yield;
    g.strokeStyle=INK;g.lineWidth=1.05;for(let d=-nz*2;d<nx;d+=3){let de=null;for(let j=0;j<=nz;j++){const i=Math.round(d+j*.62),k=j*nx+i,on=j<nz&&i>=0&&i<nx&&lado[k]===3;if(on&&!de)de=[i,j];if(!on&&de){if(j-de[1]>1)ln([[X(de[0]),Y(de[1])],[X(d+(j-1)*.62),Y(j-1)]],1.05,INK,null,.3);de=null;}}}yield;
    {const cu=campo(k=>lado[k]===3),O=contorno(cu,nx,nz,.5);g.globalAlpha=.55;g.beginPath();for(const l of O)if(l.length>10)traca(g,l,X,Y);g.lineWidth=1;g.stroke();g.globalAlpha=1;}
    {const O=contorno(CA,nx,nz,.5);g.beginPath();for(const l of O)if(l.length>5)traca(g,l,X,Y);g.lineWidth=2.5;g.strokeStyle=INK;g.stroke();}yield;
    const oc=[],bate=q=>q[0]<48||q[1]<48||q[2]>W-48||q[3]>H-48||oc.some(o=>q[0]<o[2]&&q[2]>o[0]&&q[1]<o[3]&&q[3]>o[1]);oc.push(v.titulo,v.rosa);
    /* mata: copas em pé, uma por canto livre, dentro da mancha crespa */
    {const P=[],pi=(x,z)=>V8.relevo.peso('pinho',x,z)+V8.relevo.peso('gelo',x,z)>.4;let n=0;for(let y=30;y<H;y+=19,n++)for(let x=20+(n%2)*12;x<W;x+=24){const a=x+r(-6,6),b=y+r(-5,5),i=a/e|0,j=b/e|0,k=j*nx+i;if(k<NN&&S[k]===2&&MC[id[k]].t==='mata')P.push([a,b+12,pi(A.x0+i*c,A.z0+j*c)]);}
     for(const m of MC)if(m.t==='mata'&&m.n*c*c<34){const x=X(m.sx/m.n),y=Y(m.sy/m.n)+12;if(!P.some(p=>Math.abs(p[0]-x)<24&&Math.abs(p[1]-y)<20))P.push([x,y,pi(A.x0+x/v.sc,A.z0+y/v.sc)]);}
     P.sort((a,b)=>a[1]-b[1]);let q=0;for(const[x,y,p]of P){p?F.pinho(x,y,r(32,42)):F.copa(x,y,r(27,35));if(++q%60===0)yield;}}
    const em=(x,y,s,f)=>{g.save();g.translate(x,y);g.scale(s,s);f();g.restore();},LV=[];
    /* nome de rua: letra a letra, seguindo a curva dela */
    if(v.ruas){const usados=new Set(),h=Math.min(29,Math.max(21,v.sc*6)),f='italic 500 '+h+'px Alegreya,Georgia,serif';for(const ru of v.ruas){if(usados.has(ru.n))continue;let P=ru.p.map(q=>[(q[0]-A.x0)*v.sc,(q[1]-A.z0)*v.sc]);const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+hyp(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const T=S[S.length-1];g.font=f;const sp=2.4,lt=[...ru.n].map(c=>g.measureText(c).width+sp),w=lt.reduce((a,b)=>a+b,0);if(T<w*1.04)continue;
      const em=d=>{let i=1;while(i<S.length-1&&S[i]<d)i++;const t=clamp((d-S[i-1])/(S[i]-S[i-1]||1),0,1);return[P[i-1][0]+(P[i][0]-P[i-1][0])*t,P[i-1][1]+(P[i][1]-P[i-1][1])*t];},rumo=d=>{const a=em(Math.max(0,d-16)),b=em(Math.min(T,d+16));return Math.atan2(b[1]-a[1],b[0]-a[0]);};
      let mel=null;for(let k=0;k<=12;k++){const s0=(T-w)*k/12;let tor=0,ok=true,cx=[];for(let j=0;j<=10;j++){const d=s0+w*j/10,p=em(d);cx.push([p[0]-h*.55,p[1]-h*.55,p[0]+h*.55,p[1]+h*.55]);if(j){let q=rumo(d)-rumo(d-w/10);q=Math.atan2(Math.sin(q),Math.cos(q));tor+=Math.abs(q);}}if(cx.some(bate))continue;const n=tor+Math.abs(k-6)*.03;if(!mel||n<mel[0])mel=[n,s0,cx];}if(!mel||mel[0]>1.7)continue;usados.add(ru.n);oc.push(...mel[2]);
      const inv=Math.cos(rumo(mel[1]+w/2))<-.05,LT=[];let d=inv?mel[1]+w:mel[1];[...ru.n].forEach((c,i)=>{const m=lt[i]/2;d+=inv?-m:m;const p=em(d);LT.push([c,p[0],p[1],rumo(d)+(inv?PI:0)]);d+=inv?-m:m;});g.textAlign='center';g.textBaseline='middle';for(const q of[0,1])for(const[c,x,y,a]of LT){g.save();g.translate(x,y);g.rotate(a);if(q){g.fillStyle=INK;g.fillText(c,0,0);}else{g.strokeStyle='rgba(228,213,177,.95)';g.lineWidth=h*.3;g.strokeText(c,0,0);}g.restore();}g.textBaseline='alphabetic';}}
    for(const p of L){const x=(p.x-A.x0)*v.sc,y=(p.z-A.z0)*v.sc;if(x<50||y<50||x>W-50||y>H-50||bate([x-9,y-14,x+9,y+6]))continue;LV.push([p,x,y]);oc.push([x-13,y-19,x+13,y+8]);}
    for(const[p,x,y]of LV){if(p.t==='nome')continue;em(x,y,p.t==='porta'?(v.cidade?1.5:1):1.35,()=>{if(p.t==='porta')ln([[-5,5],[-5,-5],[0,-9],[5,-5],[5,5],[-5,5]],1.7,INK,RED,.3);else(F.sinal[p.t]||F.sinal.ponto)();});}
    for(const[p,x,y]of LV){if(!p.n)continue;const h=v.cidade?(p.g?31:25):p.g?36:27;g.font='italic 500 '+h+'px Alegreya,Georgia,serif';const w=g.measureText(p.n).width/2;for(const[a,b]of[...(p.t==='nome'?[[0,h*.3]]:[]),[0,h*1.25],[0,-h*.85],[1,h*.25],[-1,h*.25],[.8,h*1.3],[-.8,h*1.3],[0,h*2.2],[0,-h*1.9]]){const px=x+a*(w+22),py=y+b,q=[px-w-3,py-h*.76,px+w+3,py+h*.26];if(bate(q))continue;oc.push(q);g.textAlign='center';g.strokeStyle='rgba(228,213,177,.92)';g.lineWidth=h*.26;g.strokeText(p.n,px,py);g.fillStyle=p.g?RED:INK;g.fillText(p.n,px,py);break;}}
    moldura(g,M);beira(g);
    {/* faixa do título */g.font='400 62px Cinzel,serif';g.letterSpacing='12px';let w=g.measureText(v.nome).width/2+46;g.letterSpacing='0px';ln([[W/2-w,46],[W/2+w,46],[W/2+w-20,83],[W/2+w,122],[W/2-w,122],[W/2-w+20,83],[W/2-w,46]],2.2,INK,PAP,.6);}
    titulo(g,v.nome,'',W/2,105);
    /* papel limpo atrás da rosa e da escala: a cidade não passa por baixo delas */
    {const p=(x,y,a,b)=>{g.save();g.translate(x,y);g.scale(a,b);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'rgba(213,197,156,.95)');q.addColorStop(.72,'rgba(213,197,156,.8)');q.addColorStop(1,'rgba(213,197,156,0)');g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore();};p((v.rosa[0]+v.rosa[2])/2,(v.rosa[1]+v.rosa[3])/2,118,132);p(70+(v.regua||60)*v.sc/2,H-80,(v.regua||60)*v.sc/2+85,62);}
    rosa(g,M,(v.rosa[0]+v.rosa[2])/2,(v.rosa[1]+v.rosa[3])/2+14,58);regua(g,M,70,H-92,v.regua||60,v.sc);}
  /* a folha ainda em branco, com moldura e título */
  const folha=(g,v)=>{const R=semente(29),M=mao(g,R);g.lineJoin=g.lineCap='round';papel(g,R,M.r);moldura(g,M);beira(g);titulo(g,v.nome,'',v.tx,v.ty);};
  V8.carta={tracos:{semente,mao,papel,moldura,beira,titulo,rosa,regua},W,H,folha,pinta,celeste,planta,INK,RED,PAP};
}
