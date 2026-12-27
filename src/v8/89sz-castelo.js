/* ---------- V8.29 — O CASTELO EM RUÍNAS, REFEITO ----------
   Desenho próprio, com Taibilla e Sainte Marie como referência de forma (ver
   docs/REFERENCIAS-EDIFICIOS.md; nada desses modelos entra aqui). Muralha de pedra
   que segue o morro e cai em três lugares; torres quadradas ocas, quebradas por
   cima; a torre de menagem alta, com uma quina arrancada e seteiras; o salão sem
   telhado; o portão ao sul entre duas torres. Cada pedra assenta no chão do seu
   próprio ponto: nada flutua na encosta. Fogueira, velas e a descida à masmorra
   ficam onde estavam. Tudo numa chamada de desenho por matéria. */
{
  const {pedra,M4}=V8.oficina,{ss,mix}=V8,hyp=Math.hypot,R=V8.rnd(13579),r_=(a,b)=>a+(b-a)*R();
  let CX=135,CZ=-100;const LP=[],LE=[];/* LP pedra de cantaria, LE entulho */

  if(V8.ALDRIO){CX+=V8.planta.BLOCO[0][3];CZ+=V8.planta.BLOCO[0][4];}/* na cidade do rio o castelo fica no morro, fora dos muros */
  /* ================= O CASTELO VELHO SAI ================= */
  {const velho=o=>{if(!o.isMesh||o.userData.keep)return false;const p=o.position;if(hyp(p.x-CX,p.z-CZ)>26.5)return false;
     const t=o.geometry.type,pr=o.geometry.parameters||{};
     if(t==='BoxGeometry'||t==='ConeGeometry')return true;
     if(t==='CylinderGeometry'&&pr.height>10)return true;
     if(t==='PlaneGeometry'&&Math.abs(pr.width-1.1)<.01&&Math.abs(pr.height-2.6)<.01)return true;
     return false;};
   for(const o of[...scene.children])if(velho(o)&&!interactables.some(i=>i.mesh===o))scene.remove(o);
   for(let i=obstacles.length-1;i>=0;i--){const o=obstacles[i];if(hyp(o.x-CX,o.z-CZ)<26&&!(Math.abs(o.x-(CX+9))<.6&&Math.abs(o.z-(CZ+11))<.6))obstacles.splice(i,1);}}

  /* ================= FERRAMENTAS ================= */
  const g_=(x,z)=>groundH(CX+x,CZ+z);
  const blk=(L,x,y,z,w,h,d,ry,t)=>pedra(L,CX+x,y,CZ+z,w,h,d,Math.min(1.25,t*1.55),ry);
  const bate=(x,z,r)=>obstacles.push({x:CX+x,z:CZ+z,r});
  const ruido=(a,b)=>V8.noise(a,b);
  /* pano de muro de A a B: fiadas de pedra, topo roído, quebras com entulho; gap=[s0,s1] fica aberto */
  const muro=(a,b,o={})=>{const[ax,az]=a,[bx,bz]=b,L=hyp(bx-ax,bz-az),ry=Math.atan2(bx-ax,bz-az)-Math.PI/2,E=o.esp||1.7,H=o.alt||7,sd=o.sd||R()*40,
      P=s=>[mix(ax,bx,s/L),mix(az,bz,s/L)],
      /* o topo: rampa lenta de ruína, com duas ou três quebras fundas onde o muro caiu */
      cai=s=>ss(.36,.24,ruido(s*.09+sd,sd*.3)),topo=s=>{const[x,z]=P(s);return g_(x,z)+Math.max(.7,H*(.74+.3*ruido(s*.16+sd,2.1)+.06*ruido(s*.9,sd))*(1-.88*cai(s)));};
    let b0=1e9;for(let s=0;s<=L;s+=1)b0=Math.min(b0,g_(...P(s)));b0-=.5;
    const HF=.56,nf=Math.ceil((H+2.5)/HF);
    for(let j=0;j<nf;j++){const y=b0+(j+.5)*HF;let s=j%2?-r_(.35,.6):0;
      while(s<L){const w=r_(.8,1.35),c=Math.max(0,s)+Math.min(w,L-Math.max(0,s))/2,ww=Math.min(s+w,L)-Math.max(0,s);s+=w;if(ww<.25)continue;
        if(o.gap&&c>o.gap[0]&&c<o.gap[1])continue;
        const[x,z]=P(c),gc=g_(x,z),t=topo(c);if(y-HF/2>t||y+HF/2<gc-.7)continue;
        const ult=y+HF*1.5>t,d=E*r_(.92,1.03)*(ult?r_(.7,.95):1);
        blk(LP,x,y,z,ww*1.03,HF*(ult?r_(.7,1):1),d,ry+r_(-.02,.02),.56+.3*ss(gc,gc+H,y)+(ult?.08:0)-.1*ss(gc+.8,gc-.3,y));}}
    /* entulho ao pé das quebras e da face de fora */
    for(let s=.5;s<L;s+=r_(.8,1.6)){const[x,z]=P(s),k=cai(s);if(o.gap&&s>o.gap[0]-1&&s<o.gap[1]+1)continue;
      const n=k>.35?4:R()<.35?1:0;for(let q=0;q<n;q++){const f=R()<.6?1:-1,d=r_(1,2.8+2*k),xx=x+Math.cos(ry+Math.PI/2)*d*f+r_(-.6,.6),zz=z-Math.sin(ry+Math.PI/2)*d*f+r_(-.6,.6);
        blk(LE,xx,g_(xx,zz)+.05+R()*.2*k,zz,r_(.45,1.05),r_(.3,.55),r_(.45,.95),R()*6,.58);}}
    for(let s=.6;s<L;s+=1.2){if(o.gap&&s>o.gap[0]&&s<o.gap[1])continue;const[x,z]=P(s);if(topo(s)-g_(x,z)>1.1)bate(x,z,E*.62);}};
  /* torre quadrada oca: lado l, paredes de uma pedra; quebra o topo por coluna e abre uma face */
  const torre=(cx,cz,l,H,o={})=>{const ry=o.ry||0,c=Math.cos(ry),s_=Math.sin(ry),sd=R()*30,e=o.esp||1.25,P=(u,v)=>[cx+u*c+v*s_,cz-u*s_+v*c];
    const faces=[[[-l/2,-l/2],[l/2,-l/2]],[[l/2,-l/2],[l/2,l/2]],[[l/2,l/2],[-l/2,l/2]],[[-l/2,l/2],[-l/2,-l/2]]];
    const base=Math.min(...[[-l/2,-l/2],[l/2,-l/2],[l/2,l/2],[-l/2,l/2]].map(([u,v])=>g_(...P(u,v))))-.5;
    const HF=.58;
    faces.forEach(([A,B],fi)=>{const L=hyp(B[0]-A[0],B[1]-A[1]),fr=ry+Math.atan2(B[0]-A[0],B[1]-A[1])-Math.PI/2,Q=t=>P(mix(A[0],B[0],t),mix(A[1],B[1],t)),
        corta=o.quina!==undefined&&(fi===o.quina||fi===(o.quina+1)%4),
        topo=t=>base+.5+H*(.8+.22*ruido(fi*3.1+t*2.2+sd,sd))*(corta?mix(.38,1,ss(0,.75,fi===o.quina?1-t:t)):1);
      const nf=Math.ceil((H+1)/HF);
      for(let j=0;j<nf;j++){const y=base+(j+.5)*HF;let u=j%2?-.5:0;const n=Math.max(2,Math.round(L/1.1)),w0=L/n;
        for(;u<n;u++){const u0=Math.max(0,u),u1=Math.min(n,u+1),t=(u0+u1)/2/n,ww=(u1-u0)*w0;if(ww<.2)continue;
          if(y-HF/2>topo(t))continue;
          if(o.porta===fi&&Math.abs(t-.5)<.15&&j<5)continue;/* porta */
          if(o.seteira&&Math.abs(t-.5)<.07&&j>6&&j%5===2)continue;/* seteira */
          const[x,z]=Q(t),ponta=u0===0||u1===n,ult=y+HF*1.5>topo(t);
          blk(LP,x,y,z,ww*1.03+(ponta?e*.5:0),HF*(ult?r_(.75,1):1),e*(ponta?1.06:1)*(ult?r_(.75,.95):1),fr,.55+.28*j/nf+(ponta?.08:0));}}
      for(let k=0;k<3;k++)if(R()<.5){const[x,z]=Q(R());const xx=x+r_(-1.6,1.6),zz=z+r_(-1.6,1.6);blk(LE,xx,g_(xx,zz)+.1,zz,r_(.5,1),r_(.3,.5),r_(.5,.9),R()*6,.6);}});
    /* cornija de mísulas onde o topo ainda está inteiro */
    if(o.misula)for(let k=0;k<4;k++)for(let i=0;i<4;i++){const t=(i+.5)/4-.5,[A]=faces[k],B=faces[k][1],[x,z]=P(mix(A[0],B[0],t+.5)*1.12,mix(A[1],B[1],t+.5)*1.12);if(R()<.45)continue;blk(LP,x,base+H*.93,z,.45,.5,.45,ry,.7);}
    bate(cx,cz,l*.62);};

  /* ================= A PLANTA ================= */
  const PL=[[-21,4],[-19,-12],[-12,-21],[2,-22.5],[14,-19],[20,-9],[21,3],[18,14],[8,19.5],[-6,19.5],[-16,15],[-21,4]];
  for(let i=0;i<PL.length-1;i++){const a=PL[i],b=PL[i+1];
    if(i===8)muro(a,b,{alt:6.2,gap:[4.6,9.6]});/* o portão: os 5 m do meio ficam abertos */
    else if(i===10)muro(a,b,{alt:5.8,gap:[7.6,11.4]});/* a brecha oeste, onde chega a estrada da vila */
    else muro(a,b,{alt:i===2||i===3?7.6:6.4});}
  /* torres da muralha */
  torre(-12,-21,4.6,11,{ry:.62,quina:1});torre(14,-19,4.4,10.5,{ry:-.4});torre(21,3,4.2,9.5,{ry:.08,quina:2});torre(-16,15,4.2,8.5,{ry:-.5});
  /* torres do portão, que guardam o vão entre elas */
  torre(8.2,20.2,3.8,10,{ry:0,misula:1});torre(-6.2,20.2,3.8,9.2,{ry:0,quina:3});
  /* a torre de menagem: alta, uma quina arrancada, porta ao sul, seteiras */
  torre(-3,-11,8.2,18,{ry:.05,esp:1.55,quina:1,porta:2,seteira:1,misula:1});
  /* o salão: duas paredes compridas sem telhado, janelas vazadas, empena caída */
  {const jan=(s,L)=>[[2,3.2],[6,7.2],[10,11.2]].some(([a,b])=>s>a&&s<b);
   for(const z of[-17.2,-9.8]){let s=0;const L=13;while(s<L){const w=r_(.9,1.2),x=4+s+w/2;s+=w;const y0=g_(x,z)-.4,alt=4.6*(.7+.3*ruido(s*.4,z));
     for(let j=0;j<Math.round((alt+.4)/.55);j++){const y=y0+(j+.5)*.55;if(jan(s-w/2,L)&&j>=3&&j<=6&&z>-12)continue;blk(LP,x,y,z,w,.55,1.1,0,.6+.05*j);}
     bate(x,z,.7);}}
   for(const x of[4,17]){for(let k=0;k<7;k++){const z=mix(-17,-10,(k+.5)/7),y0=g_(x,z)-.4,alt=x>10?2.2:5.4*(1-Math.abs(k-3)/5);for(let j=0;j<Math.round((alt+.4)/.55);j++)blk(LP,x,y0+(j+.5)*.55,z,1.1,.55,1.05,0,.62);bate(x,z,.7);}}}
  /* escada de pedra à muralha oeste, ao lado do pátio */
  for(let i=0;i<8;i++){const x=-17.5+i*.05,z=8-i*1.1;blk(LP,x,g_(x,z)+i*.62-.1,z,2.4,.5,1.15,0,.66);}
  /* entulho solto no pátio e na encosta abaixo das quebras */
  for(let i=0;i<70;i++){const a=R()*6.283,q=R()<.65?r_(4,17):r_(21,28),x=Math.cos(a)*q,z=Math.sin(a)*q;if(hyp(x-9,z-11)<3||hyp(x+7,z-16)<3||Math.abs(x-1)<4&&z>14)continue;blk(LE,x,g_(x,z)+.06,z,r_(.35,.9),r_(.25,.5),r_(.35,.8),R()*6,.58+R()*.12);}

  V8.junta(LP,V8.rockM,'castelo');V8.junta(LE,V8.rockM,'castelo');
  V8.castelo={CX,CZ,PL};
}
