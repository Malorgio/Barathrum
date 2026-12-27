/* ---------- AS TRÊS RUÍNAS DE FORA, CADA UMA COM SUA HISTÓRIA ----------
   Antes eram três cópias do mesmo pórtico de colunas. Agora:
   • Nordeste (66,-64): a capela da estrada — nave sem telhado, empena oeste de pé com a porta
     e o óculo, janelas em arco nas laterais, abside caída (ref. de forma: "Medieval Temple",
     igreja de Strei; nada desses modelos entra aqui).
   • Oeste (-72,-40): a torre de vigia — torre quadrada oca com uma quina alta, porta e seteiras,
     e o cerco baixo à volta (ref.: Turnul de la Hotărani).
   • Sudeste (74,52): o salão do senhor — paredes baixas, a chaminé de pé com a lareira aberta,
     bases de colunas no meio (ref.: Carrick, casa de Stang End).
   Mesmo aparelho do castelo: fiadas desencontradas, topo roído, entulho ao pé; tudo assenta no chão. */
{
  const {pedra,M4}=V8.oficina,{ss,mix}=V8,hyp=Math.hypot,R=V8.rnd(24680),r_=(a,b)=>a+(b-a)*R(),ruido=(a,b)=>V8.noise(a,b);
  const LP=[],LE=[];
  /* árvores e pedras soltas (instanciadas) e obstáculos que caíam dentro das paredes saem do sítio */
  const limpa=(cx,cz,rr)=>{const M=new THREE.Matrix4(),p=new THREE.Vector3(),Z=new THREE.Matrix4().makeScale(0,0,0);
    for(const o of[...scene.children])if(o.isMesh&&!o.isInstancedMesh&&o.userData.tag==='rocha'&&hyp(o.position.x-cx,o.position.z-cz)<rr+1)scene.remove(o);/* penedos soltos (malha própria) também */
    scene.traverse(m=>{if(!m.isInstancedMesh)return;let mud=false;for(let i=0;i<m.count;i++){m.getMatrixAt(i,M);p.setFromMatrixPosition(M).applyMatrix4(m.matrixWorld);if(hyp(p.x-cx,p.z-cz)<rr){m.setMatrixAt(i,Z);mud=true;}}if(mud){m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere&&m.computeBoundingSphere();}});
    for(let i=obstacles.length-1;i>=0;i--){const o=obstacles[i];if(hyp(o.x-cx,o.z-cz)<rr&&!o.casa)obstacles.splice(i,1);}};
  /* fora o pórtico repetido */
  for(const[cx,cz]of[[66,-64],[-72,-40],[74,52]]){
    for(const o of[...scene.children]){if(!o.isMesh||o.userData.keep)continue;const p=o.position;if(hyp(p.x-cx,p.z-cz)>9.5)continue;const t=o.geometry.type,q=o.geometry.parameters||{};
      if((t==='CylinderGeometry'&&Math.abs(q.radiusTop-.85)<.01)||(t==='BoxGeometry'&&((q.width===2.3&&q.depth===2.3)||(q.width===9&&q.depth===1.2)||(q.width===1.2&&q.depth===8)||(q.width===.7&&q.depth===.18))))scene.remove(o);}
    limpa(cx,cz,10.5);}

  /* pano de muro em coordenadas do mundo. o.topo(s) dá a altura acima do chão; o.vaos=[[s0,s1,y0,y1]] abre portas e janelas
     (y relativo ao pé do muro); o.arco desenha a volta de pedra por cima dos vãos */
  const muro=(ax,az,bx,bz,o={})=>{const L=hyp(bx-ax,bz-az),ry=Math.atan2(bx-ax,bz-az)-Math.PI/2,E=o.esp||1,HF=o.hf||.42,P=s=>[mix(ax,bx,s/L),mix(az,bz,s/L)],sd=o.sd??R()*40;
    let b0=1e9;for(let s=0;s<=L;s+=.8)b0=Math.min(b0,groundH(...P(s)));b0-=.35;
    const topo=o.topo||(s=>o.alt*(.55+.45*ruido(s*.22+sd,sd))),vaos=o.vaos||[];
    const aberto=(s,y)=>vaos.some(([s0,s1,y0,y1])=>{if(s<s0||s>s1)return false;const yr=y-b0,m=(s0+s1)/2,hw=(s1-s0)/2,ya=o.arco?y1+Math.sqrt(Math.max(0,hw*hw-(s-m)*(s-m)))-hw*.2:y1;return yr>y0&&yr<ya;});
    let tmax=0;for(let k=0;k<=24;k++){const q=L*k/24;tmax=Math.max(tmax,groundH(...P(q))+topo(q));}/* teto pelo chão de cada ponto: no declive o muro não perde o corpo */
    const nf=Math.ceil((tmax-b0+1)/HF);
    for(let j=0;j<nf;j++){const y=b0+(j+.5)*HF;let s=j%2?-r_(.25,.45):0;if(y>tmax+1)break;
      while(s<L){const w=r_(.6,1.05),c=Math.max(0,s)+Math.min(w,L-Math.max(0,s))/2,ww=Math.min(s+w,L)-Math.max(0,s);s+=w;if(ww<.2)continue;
        const[x,z]=P(c),gc=groundH(x,z),t=gc+topo(c);if(y-HF/2>t||y+HF/2<gc-.6)continue;if(aberto(c,y))continue;
        const ult=y+HF*1.5>t;pedra(LP,x,y,z,ww*1.03,HF*(ult?r_(.7,1):1),E*r_(.94,1.02)*(ult?r_(.75,.95):1),Math.min(1.2,(.6+.3*ss(gc,gc+6,y)+(ult?.08:0)-.12*ss(gc+.7,gc-.3,y))*1.5),ry+r_(-.02,.02));}}
    /* pedras de volta nos arcos */
    if(o.arco)for(const[s0,s1,,y1]of vaos){const m=(s0+s1)/2,hw=(s1-s0)/2+.12;for(let k=0;k<=8;k++){const a=Math.PI*k/8,s=m-Math.cos(a)*hw,yy=b0+y1+Math.sin(a)*hw-hw*.2+.18;if(yy>groundH(...P(s))+topo(s)+.1)continue;const[x,z]=P(s);
      pedra(LP,x,yy,z,.36,.5,E*1.04,1.05,ry+a-Math.PI/2);}}
    for(let s=.4;s<L;s+=r_(.7,1.5)){if(R()>.45)continue;const[x,z]=P(s),f=R()<.5?1:-1,d=r_(.8,2.4),xx=x+Math.cos(ry+Math.PI/2)*d*f+r_(-.5,.5),zz=z-Math.sin(ry+Math.PI/2)*d*f+r_(-.5,.5);
      pedra(LE,xx,groundH(xx,zz)+.08,zz,r_(.35,.8),r_(.25,.45),r_(.35,.7),.85,R()*6);}
    for(let s=.5;s<L;s+=1){const[x,z]=P(s);if(topo(s)>1&&!vaos.some(([s0,s1,y0])=>s>s0&&s<s1&&y0<.3))obstacles.push({x,z,r:E*.65});}
    return{b0,L};};

  /* vira coordenadas locais (u ao longo, v ao través) de um sítio girado */
  const sitio=(cx,cz,ang)=>{const c=Math.cos(ang),s=Math.sin(ang);return(u,v)=>[cx+u*c-v*s,cz+u*s+v*c];};

  /* ===== NORDESTE: a capela da estrada ===== */
  {const T=sitio(66,-64,.35),W=7,Ln=12;/* nave de 7 × 12, porta a oeste (u=-6) */
   const P=[T(-Ln/2,-W/2),T(Ln/2,-W/2),T(Ln/2,W/2),T(-Ln/2,W/2)];
   /* empena oeste: triângulo de pé, porta em arco e óculo */
   muro(...P[3],...P[0],{esp:1.1,topo:s=>{const m=W/2,k=1-Math.abs(s-m)/m;return Math.max(.8,3.6+k*4.2-(s>W*.72?2.2*ss(W*.72,W,s):0));},vaos:[[W/2-.85,W/2+.85,0,2.3],[W/2-.45,W/2+.45,4.4,5.1]],arco:true,sd:3});
   /* laterais: baixas e roídas, duas janelas altas cada */
   muro(...P[0],...P[1],{esp:1,topo:s=>Math.max(.5,3.8*(.62+.38*ruido(s*.25+5,1.7))*(1-.7*ss(Ln*.55,Ln*.85,s))),vaos:[[3,4,1.6,3],[7.2,8.2,1.6,3]],arco:true,sd:5});
   muro(...P[3],...P[2],{esp:1,topo:s=>Math.max(.4,3.4*(.55+.45*ruido(s*.25+9,2.3))),vaos:[[3,4,1.6,3]],arco:true,sd:9});
   /* abside: meia-volta de pedra a leste, quase toda no chão */
   const ab=[];for(let k=0;k<=8;k++){const a=-Math.PI/2+Math.PI*k/8;ab.push(T(Ln/2+Math.cos(a)*3.1,Math.sin(a)*3.1));}
   for(let k=0;k<8;k++)muro(...ab[k],...ab[k+1],{esp:.9,topo:s=>Math.max(.3,1.2+1.6*ruido(k*.7+s*.3,4.4)),sd:k*3});
   /* entulho e o altar de pedra tombado */
   for(let q=0;q<26;q++){const[x,z]=T(r_(-5,8),r_(-2.6,2.6));pedra(LE,x,groundH(x,z)+.1,z,r_(.4,1),r_(.25,.5),r_(.4,.9),.8,R()*6);}
   {const[x,z]=T(Ln/2-1.2,0);pedra(LP,x,groundH(x,z)+.45,z,2.2,.9,1.1,1.1,.35+.12);obstacles.push({x,z,r:1.2});}}

  /* ===== OESTE: a torre de vigia ===== */
  {const T=sitio(-72,-40,-.6),A=3.1;/* torre 6,2 × 6,2, paredes de 1,3 */
   const C=[T(-A,-A),T(A,-A),T(A,A),T(-A,A)];
   const alto=[s=>Math.max(1.2,9+2.4*ss(4,6.2,s)-5*ss(1.2,0,s)*0),s=>Math.max(1,11.5*(1-ss(.4,4.4,s))+3.2),s=>Math.max(.8,4.2+2*ruido(s*.4,7)),s=>Math.max(1,7*ss(0,6.2,s)+1.5)];
   for(let k=0;k<4;k++){const a=C[k],b=C[(k+1)%4];
     muro(...a,...b,{esp:1.3,hf:.5,topo:alto[k],vaos:k===3?[[2.4,3.8,0,2.4],[3,3.2,5,6.2]]:[[3,3.2,3.2,4.6],[3,3.2,6.8,8]],arco:k===3,sd:k*11});}
   /* o cerco baixo, só um arco dele resta */
   const cr=[];for(let k=0;k<=10;k++){const a=-.4+k*.36;cr.push(T(Math.cos(a)*9.5,Math.sin(a)*9.5));}
   for(let k=0;k<10;k++)if(k!==4)muro(...cr[k],...cr[k+1],{esp:.8,topo:s=>Math.max(.25,.6+1.4*ruido(k+s*.4,3.3)),sd:k*5});
   for(let q=0;q<30;q++){const a=R()*6.28,r=r_(3.5,8),[x,z]=T(Math.cos(a)*r,Math.sin(a)*r);pedra(LE,x,groundH(x,z)+.1,z,r_(.45,1.1),r_(.3,.55),r_(.45,.9),.8,R()*6);}}

  /* ===== SUDESTE: o salão do senhor ===== */
  {const T=sitio(74,52,1.1),Wd=9,Ln=15;
   const P=[T(-Ln/2,-Wd/2),T(Ln/2,-Wd/2),T(Ln/2,Wd/2),T(-Ln/2,Wd/2)];
   muro(...P[0],...P[1],{esp:1.2,topo:s=>Math.max(.5,3.2*(.5+.5*ruido(s*.2+2,5))),vaos:[[3,4.6,0,2.4],[9,9.9,1.3,2.6]],arco:true,sd:2});
   /* a parede da lareira: a chaminé sobe inteira até 8,5 m, o resto caiu */
   const lar=Ln/2;muro(...P[1],...P[2],{esp:1.2,topo:s=>Math.abs(s-Wd/2)<1.1?8.6:Math.max(.6,2.6*(.5+.5*ruido(s*.3,8))),vaos:[[Wd/2-.8,Wd/2+.8,0,1.5]],arco:true,sd:4});
   {const[x,z]=T(Ln/2-1.05,0);for(let j=0;j<16;j++){const y=groundH(x,z)-.2+j*.5+.25;pedra(LP,x,y,z,.9,.5,2.2-(j>11?.4:0),1.05+.1*(j/16),1.1+1.57+r_(-.02,.02));}obstacles.push({x,z,r:1.1});}
   muro(...P[2],...P[3],{esp:1.2,topo:s=>Math.max(.4,2.4*(.45+.55*ruido(s*.2+6,1))),vaos:[[5,5.9,1.3,2.6],[10,10.9,1.3,2.6]],arco:true,sd:6});
   muro(...P[3],...P[0],{esp:1.2,topo:s=>Math.max(.4,1.6+1.2*ruido(s*.4,3)),sd:8});
   /* bases de colunas de madeira que seguravam o telhado: tambores de pedra */
   for(const u of[-4,0,4]){const[x,z]=T(u,0),n=1+((u+4)/4|0);for(let j=0;j<n;j++){const y=groundH(x,z)-.1+j*.45+.22;pedra(LP,x,y,z,1-.08*j,.45,1-.08*j,1,R()*.4);}obstacles.push({x,z,r:.7});}
   for(let q=0;q<26;q++){const[x,z]=T(r_(-7,7),r_(-4,4));pedra(LE,x,groundH(x,z)+.08,z,r_(.4,.9),r_(.25,.45),r_(.4,.8),.8,R()*6);}}

  /* ===== a oeste da catedral: o claustro (ref. de forma: claustro de Holycross) =====
     antes: sete cilindros lisos com meias-argolas. Agora: quadra de 16 m com muro alto ao norte
     (três janelas em arco), muro baixo a oeste com a porta, sul quase no chão e leste aberto para a
     catedral; dentro, a galeria de arcos sobre colunelos pares, cada lado num estado de queda, e o
     poço no meio do jardim. No declive, cada arco assenta no chão das suas colunas. */
  {const CX=-44,CZ=-60,T=sitio(CX,CZ,0),H=8,A=5.2;
   const fora=(x,z)=>{for(const o of[...scene.children]){if(!o.isMesh||o.userData.keep)continue;const p=o.position;if(hyp(p.x-x,p.z-z)>17)continue;const t=o.geometry.type,q=o.geometry.parameters||{};
     if((t==='CylinderGeometry'&&((Math.abs(q.radiusTop-.55)<.01&&Math.abs(q.radiusBottom-.68)<.01)||(Math.abs(q.radiusTop-.5)<.01&&Math.abs(q.radiusBottom-.62)<.01)))||(t==='TorusGeometry'&&Math.abs(q.radius-2.25)<.01)||(t==='BoxGeometry'&&q.width===3.4&&q.depth===1.6))scene.remove(o);}};
   fora(-34,-56);
   for(let i=obstacles.length-1;i>=0;i--){const o=obstacles[i];if(!o.casa&&(Math.abs(o.r-.95)<.01&&((Math.abs(o.z+62)<.01&&o.x>-48&&o.x<-20)||(Math.abs(o.x+47.5)<.01&&o.z>-60&&o.z<-40))||hyp(o.x-CX,o.z-CZ)<10.8))obstacles.splice(i,1);}
   limpa(CX,CZ,10.8);
   /* muros de fora */
   muro(...T(-H,-H),...T(H,-H),{esp:.95,topo:s=>Math.max(.6,(5.6-2.6*ss(11.5,16,s))*(.8+.2*ruido(s*.3+1,2))),vaos:[[2.6,3.6,2.7,3.9],[7.5,8.5,2.7,3.9]],arco:true,sd:11});
   muro(...T(-H,H),...T(-H,-H),{esp:.95,topo:s=>Math.max(.5,3.7*(.6+.4*ruido(s*.25+3,4))),vaos:[[7.2,8.8,0,2.3]],arco:true,sd:13});
   muro(...T(H,H),...T(-H,H),{esp:.9,topo:s=>Math.max(.3,1.6*(.35+.65*ruido(s*.3+7,6))-(s>5&&s<8.5?1.3:0)),sd:15});
   muro(...T(H,-H),...T(H,-H+3),{esp:.9,topo:s=>2.2-1.6*s/3,sd:17});muro(...T(H,H-2.2),...T(H,H),{esp:.9,topo:s=>.4+.5*s/2.2,sd:19});
   /* a galeria: apoios nos cantos e a cada 2,6 m; estado por vão: 2 arco inteiro com o pano de cima, 1 meio arco, 0 só tocos */
   const cil=new THREE.CylinderGeometry(.13,.15,1,9);
   const apoio=(x,z,ry,h,canto,toco)=>{const g=groundH(x,z);pedra(LP,x,g+.06,z,.9,.42,.9,.95,ry);obstacles.push({x,z,r:.5});
     if(canto){const n=Math.max(1,Math.round((h-.5)/.44));for(let j=0;j<n;j++)pedra(LP,x,g+.5+j*.44,z,.78,.44,.78,1.02+.04*(j%2),ry);return;}
     const hs=toco?r_(.35,1.1):h-.27-.4;for(const f of[-.2,.2]){const ox=Math.sin(ry)*f,oz=Math.cos(ry)*f;LP.push([cil,M4(x+ox,g+.27+hs/2,z+oz,toco?r_(-.06,.06):0,0,toco?r_(-.06,.06):0,1,hs,1),1.08]);}
     if(!toco)pedra(LP,x,g+h-.14,z,.56,.3,.84,1.1,ry);};
   const arco=(ax,az,bx,bz,ys,meio)=>{const ry=Math.atan2(bx-ax,bz-az)-Math.PI/2,L=hyp(bx-ax,bz-az),r=L/2-.24,mx=(ax+bx)/2,mz=(az+bz)/2,dx=(bx-ax)/L,dz=(bz-az)/L;
     const n=meio?r_(2,4)|0:8;for(let k=0;k<=n;k++){const a=Math.PI*k/8,s=-Math.cos(a)*r;LP.push([V8.oficina.bloco[R()*5|0],M4(mx+dx*s,ys+Math.sin(a)*r+.1,mz+dz*s,0,ry,Math.PI/2-a,.34,.56,.66),1.05*r_(.9,1.1)]);}
     if(meio)return;/* o pano de cima e a cornija */
     for(let j=0;j<3;j++){const y=ys+.3+j*.42;for(let s=-L/2;s<L/2;){const w=r_(.5,.85),c=s+w/2;s+=w;if(j<2&&Math.hypot(c,y-ys)<r+.32)continue;pedra(LP,mx+dx*c,y,mz+dz*c,w,.42,.6,1,ry);}}
     pedra(LP,mx,ys+.3+3*.42-.21+.11,mz,L+.1,.22,.8,1.15,ry);};
   const caidos=(x,z)=>{for(let q=0;q<2;q++){const a=R()*6.28,l=r_(1,1.7);LP.push([cil,M4(x+r_(-.8,.8),groundH(x,z)+.13,z+r_(-.8,.8),Math.PI/2,a,0,1,l,1),1]);}
     for(let q=0;q<5;q++){const xx=x+r_(-1.4,1.4),zz=z+r_(-1.4,1.4);pedra(LE,xx,groundH(xx,zz)+.1,zz,r_(.3,.6),r_(.25,.4),r_(.3,.6),.9,R()*6);}};
   const lado=(c0,c1,est)=>{const P=[];for(let k=0;k<=4;k++)P.push(T(mix(c0[0],c1[0],k/4),mix(c0[1],c1[1],k/4)));const g=P.map(p=>groundH(...p)),ys=est.map((e,i)=>Math.max(g[i],g[i+1])+2.3);
     const ry=Math.atan2(P[4][0]-P[0][0],P[4][1]-P[0][1])-Math.PI/2;
     for(let k=0;k<=4;k++){const viz=[est[k-1]?ys[k-1]:0,est[k]?ys[k]:0].filter(v=>v),h=viz.length?Math.max(...viz)-g[k]:2.3;if(k===0||k===4){apoio(...P[k],ry,Math.max(h,2.3),true,false);continue;}apoio(...P[k],ry,h,false,!viz.length);}
     est.forEach((e,i)=>{if(e===2)arco(...P[i],...P[i+1],ys[i],false);else if(e===1)arco(...P[i],...P[i+1],ys[i],true);else caidos((P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);});};
   lado([-A,-A],[A,-A],[2,2,2,1]);   /* norte: o lado que ficou */
   lado([-A,A],[-A,-A],[0,1,2,2]);   /* oeste */
   lado([A,A],[-A,A],[0,0,1,0]);     /* sul: quase tudo no chão */
   lado([A,-A],[A,A],[2,1,0,0]);     /* leste, voltado à catedral */
   /* lajes do passeio que restam e entulho */
   for(let q=0;q<46;q++){const s=r_(-7,7),f=R()<.5?-1:1,e=r_(5.9,7.3)*f,[x,z]=R()<.5?T(s,e):T(e,s);pedra(LE,x,groundH(x,z)+.02,z,r_(.6,1),.12,r_(.5,.8),.92,R()*.2);}
   /* o poço do jardim: bocal de oito pedras, a cruz caída ao lado */
   {const g=groundH(CX,CZ);for(let k=0;k<8;k++){const a=k/8*6.283,x=CX+Math.cos(a)*1.05,z=CZ+Math.sin(a)*1.05;pedra(LP,x,g+.32,z,.88,.7,.36,1.05,-a-Math.PI/2);pedra(LP,x*.0+CX+Math.cos(a)*1.08,g+.72,CZ+Math.sin(a)*1.08,.9,.14,.5,1.15,-a-Math.PI/2);}
    obstacles.push({x:CX,z:CZ,r:1.4});
    const x=CX+2.6,z=CZ+1.2;pedra(LP,x,groundH(x,z)+.22,z,.8,.45,.8,1,.3);pedra(LP,x+1.5,groundH(x+1.5,z+.6)+.2,z+.6,2.6,.34,.34,1.08,.38);pedra(LP,x+1.1,groundH(x+1.1,z+.18)+.22,z+.18,.34,.34,1.2,1.08,.38);}
  }

  /* ===== o aqueduto (-84..-49, z -78): desce da encosta oeste; os pilares crescem com o vale.
     Um vão desabou no meio e a ponta leste roída acaba no ar. Antes: quatro caixas e três vigas. ===== */
  {const Z=-78,X0=-84,X1=-48.5,Yc=x=>16.6-(x+82)*(4.6/34),L=X1-X0;
   for(const o of[...scene.children]){if(!o.isMesh||o.userData.keep)continue;const p=o.position;if(hyp(p.x+64,p.z-Z)>22)continue;const t=o.geometry.type,q=o.geometry.parameters||{};
     if(t==='BoxGeometry'&&((q.width===1.6&&q.depth===1.6)||(q.width===8.4&&q.depth===1.8)||(q.width===7&&q.depth===1.7)))scene.remove(o);}
   for(let x=X0;x<=X1;x+=4)limpa(x,Z,3.4);
   const g=s=>groundH(X0+s,Z),gap=[-62.3-X0,-58.7-X0],vaos=[];
   let b0=1e9;for(let s=0;s<=L;s+=.8)b0=Math.min(b0,g(s));b0-=.35;
   for(const p of[-78,-73,-68,-63,-58,-53]){const s0=p+.7-X0,s1=Math.min(p+5-.7-X0,L+2),m=(s0+s1)/2,y1=Yc(X0+m)-b0-1.25-.8*1.8;if(b0+y1-g(m)>1.1&&!(m>gap[0]&&m<gap[1]))vaos.push([s0,s1,0,y1]);}
   const topo=s=>{const x=X0+s;let t=Yc(x)-g(s);if(s>gap[0]-1.2&&s<gap[1]+1.2){const d=Math.min(s-gap[0]+1.2,gap[1]+1.2-s);t=s>gap[0]&&s<gap[1]?.5+.7*ruido(s,3):t-(2.6-d*1.6)*(.7+.3*ruido(s*.9,5));}
     if(s>L-4.5)t-=(s-L+4.5)*1.1*(.6+.4*ruido(s*.8,7));return Math.max(.3,t);};
   muro(X0,Z,X1,Z,{esp:1.55,hf:.46,topo,vaos,arco:true,sd:31});
   /* o canal em cima: parapeitos dos dois lados onde o topo está inteiro */
   for(let s=.6;s<L-4.5;s+=r_(.8,1)){const x=X0+s;if(s>gap[0]-1.4&&s<gap[1]+1.4)continue;const y=g(s)+topo(s)+.27;for(const f of[-1,1])if(R()>.12)pedra(LP,x,y,Z+f*.58,r_(.75,.95),.5,.34,1.08,0);}
   /* o vão caído: blocos espalhados ao pé */
   for(let q=0;q<34;q++){const x=r_(-63.5,-57.5),z=Z+r_(-3.2,3.2);pedra(LE,x,groundH(x,z)+.15,z,r_(.5,1.1),r_(.35,.5),r_(.5,1.1),.85,R()*6);}
   for(let q=0;q<5;q++){const x=r_(-62.5,-58.5),z=Z+r_(-2.4,2.4);pedra(LP,x,groundH(x,z)+.3,z,r_(1.2,1.6),.46,r_(.8,1.5),1,R()*6);obstacles.push({x,z,r:.7});}
  }

  /* ===== oeste (-92,8): o mosteiro (ref. de forma: igreja de Montcortès, St Palladius) =====
     antes: quatro caixas e um poste com cruz. Agora: a igreja sem telhado com a empena oeste inteira
     e o campanário de dois sinos vazios no alto, a ala dos monges ao sul, o cemitério dos irmãos ao norte. */
  {const T=sitio(-94,0,0),Ln=16,W=8;
   for(const o of[...scene.children]){if(!o.isMesh||o.userData.keep)continue;const p=o.position;if(hyp(p.x+92,p.z-8)>14)continue;const t=o.geometry.type,q=o.geometry.parameters||{};
     if((t==='BoxGeometry'&&(Math.abs(q.depth-.8)<.01||(Math.abs(q.width-.14)<.01&&Math.abs(q.height-1.8)<.01)))||(t==='CylinderGeometry'&&Math.abs(q.radiusTop-.5)<.01&&Math.abs(q.radiusBottom-.7)<.01))scene.remove(o);}
   limpa(-94,0,11);limpa(-87,11,7);limpa(-95,-9,5);
   const P=[T(-Ln/2,-W/2),T(Ln/2,-W/2),T(Ln/2,W/2),T(-Ln/2,W/2)];
   /* empena oeste: porta, janela, e o campanário vazado de dois vãos no alto */
   muro(...P[3],...P[0],{esp:1.1,topo:s=>{const m=W/2,k=1-Math.abs(s-m)/m;return Math.abs(s-m)<1.8?10.6:Math.max(1,4.6+k*3.6);},vaos:[[W/2-.9,W/2+.9,0,2.5],[W/2-.4,W/2+.4,4.2,5.6],[W/2-1.2,W/2-.4,8,8.8],[W/2+.4,W/2+1.2,8,8.8]],arco:true,sd:41});
   /* norte alto até a metade, sul baixo com janelas, cabeceira quadrada desmoronada */
   muro(...P[0],...P[1],{esp:1,topo:s=>Math.max(.5,4.8*(.7+.3*ruido(s*.25+2,3))*(1-.8*ss(Ln*.5,Ln*.8,s))),vaos:[[3.4,4.4,1.8,3.4],[8,9,1.8,3.4]],arco:true,sd:43});
   muro(...P[3],...P[2],{esp:1,topo:s=>Math.max(.5,3*(.5+.5*ruido(s*.3+4,5))),vaos:[[3.4,4.4,1.6,3],[8,9,1.6,3]],arco:true,sd:45});
   muro(...P[1],...P[2],{esp:1,topo:s=>Math.max(.4,1.5+1.6*ruido(s*.4,6)),vaos:[[W/2-.6,W/2+.6,1.4,3.6]],arco:true,sd:47});
   /* o arco triunfal ainda de pé a dois terços da nave */
   {const[a,b]=[T(Ln*.18,-W/2+.6),T(Ln*.18,W/2-.6)];muro(...a,...b,{esp:.8,topo:s=>s<1.3||s>W-2.5?5.4:5.4,vaos:[[1.3,W-2.5,0,3.6]],arco:true,sd:49});}
   /* altar caído, bancos de pedra ao longo dos muros, entulho */
   {const[x,z]=T(Ln/2-1.6,0);pedra(LP,x,groundH(x,z)+.45,z,1.1,.9,2.2,1.12,0);obstacles.push({x,z,r:1.2});}
   for(const f of[-1,1])for(let u=-6;u<4;u+=1.1){const[x,z]=T(u,f*(W/2-.85));pedra(LE,x,groundH(x,z)+.22,z,1,.44,.5,.95,0);}
   for(let q=0;q<30;q++){const[x,z]=T(r_(-7,9),r_(-3,3));pedra(LE,x,groundH(x,z)+.1,z,r_(.4,1),r_(.25,.5),r_(.4,.9),.8,R()*6);}
   /* a ala dos monges ao sul: celas com paredes até o peito e a lareira do refeitório */
   {const Q=[T(4,5.2),T(10,5.2),T(10,17),T(4,17)];
    muro(...Q[0],...Q[1],{esp:.9,topo:s=>Math.max(.4,2.2*(.5+.5*ruido(s*.3+8,7))),sd:51});
    muro(...Q[1],...Q[2],{esp:.9,topo:s=>Math.abs(s-7)<.9?6.2:Math.max(.4,2*(.45+.55*ruido(s*.3+9,8))),vaos:[[6.3,7.7,0,1.3]],arco:true,sd:53});
    muro(...Q[2],...Q[3],{esp:.9,topo:s=>Math.max(.3,1.4*(.4+.6*ruido(s*.4+2,9))),sd:55});
    muro(...Q[3],...Q[0],{esp:.9,topo:s=>Math.max(.3,1.8*(.4+.6*ruido(s*.3+6,2))),vaos:[[3,4.2,0,2.2],[8,9.2,0,2.2]],arco:false,sd:57});
    for(const v of[9,13])muro(...T(4.4,v),...T(9.6,v),{esp:.55,hf:.36,topo:s=>Math.max(.3,1.2*(.4+.6*ruido(s*.5+v,3))),sd:59+v});}
   /* o cemitério dos irmãos: lápides tortas, uma cruz de pedra ainda de pé */
   for(let k=0;k<11;k++){const[x,z]=T(-7+k%6*1.7+r_(-.2,.2),-W/2-3.2-(k/6|0)*2.1);const g=groundH(x,z),h=r_(.6,1.05);
     LP.push([V8.oficina.bloco[R()*5|0],M4(x,g+h/2-.1,z,r_(-.18,.12),r_(-.15,.15),r_(-.14,.14),.62,h,.16),r_(.85,1.05)]);pedra(LE,x,g+.03,z+.65,.55,.1,1.1,.8,0);}
   {const[x,z]=T(-1,-W/2-6.2),g=groundH(x,z);pedra(LP,x,g+.2,z,.8,.4,.8,1,0);pedra(LP,x,g+1.45,z,.26,2.1,.26,1.08,0);pedra(LP,x,g+2.05,z,1.05,.24,.24,1.08,0);obstacles.push({x,z,r:.5});}
  }

  /* ===== sul (38,84): a aldeia queimada =====
     antes: quatro pares de tábuas e estacas. Agora: quatro casas de pedra baixa e madeira, que arderam:
     sobram as soleiras, as chaminés de pé enegrecidas, os esteios carbonizados, as vigas caídas e cinza. */
  {for(const o of[...scene.children]){if(!o.isMesh||o.userData.keep)continue;const p=o.position;if(hyp(p.x-38,p.z-84)>16)continue;const t=o.geometry.type,q=o.geometry.parameters||{};
     if((t==='BoxGeometry'&&((q.width===6&&q.depth===.5)||(q.width===.5&&q.depth===5)))||(t==='CylinderGeometry'&&Math.abs(q.radiusTop-.09)<.01))scene.remove(o);}
   limpa(38,84,14);
   const tora=new THREE.CylinderGeometry(.13,.15,1,7);
   const carvao=(a,b,r=1)=>{const v=new THREE.Vector3();LP.push([tora,V8.oficina.eixo(a,b,Math.abs(b.y-a.y)>a.distanceTo(b)*.8?v.set(1,0,0):v.set(0,1,0)).multiply(new THREE.Matrix4().makeScale(r,a.distanceTo(b),r)),r_(.16,.26)]);};
   const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
   for(const[hx,hz,ang,est]of[[30,76,.2,0],[45,77,-.4,1],[29,91,.5,2],[47,92,-.1,3]]){const T=sitio(hx,hz,ang),Lh=7,Wh=5;
     const P=[T(-Lh/2,-Wh/2),T(Lh/2,-Wh/2),T(Lh/2,Wh/2),T(-Lh/2,Wh/2)];
     /* soleiras de pedra até o joelho, a porta virada para a praça */
     muro(...P[0],...P[1],{esp:.65,hf:.36,topo:s=>Math.max(.3,.9*(.5+.5*ruido(s*.4+est,est+1))),sd:70+est});
     muro(...P[2],...P[3],{esp:.65,hf:.36,topo:s=>Math.max(.3,.9*(.5+.5*ruido(s*.4+est+3,est+2))),vaos:[[3,4.1,0,2]],sd:74+est});
     muro(...P[3],...P[0],{esp:.65,hf:.36,topo:s=>.8,sd:78+est});
     /* a chaminé da ponta leste: de pé, quatro metros e meio, a boca negra */
     {const[x,z]=T(Lh/2-.2,0),g=groundH(x,z),hc=est===2?2.2:4.6;for(let j=0;j*.4<hc;j++){const w=j*.4>2.2?.9:1.6;pedra(LP,x,g-.1+j*.4+.2,z,.75,.4,w,j*.4<1.7?.42:.62,-ang+1.57);}
      muro(...T(Lh/2,-Wh/2),...T(Lh/2,Wh/2),{esp:.65,hf:.36,topo:s=>Math.abs(s-Wh/2)<.9?.2:Math.max(.3,1.1*(.5+.5*ruido(s,est))),sd:82+est});obstacles.push({x,z,r:.9});}
     /* esteios carbonizados: uns de pé, outros quebrados, as vigas do telhado no chão */
     for(const[u,v]of[[-Lh/2+.4,-Wh/2+.35],[-Lh/2+.4,Wh/2-.35],[0,-Wh/2+.35],[0,Wh/2-.35],[Lh/2-.9,-Wh/2+.35],[Lh/2-.9,Wh/2-.35]]){if(R()<.3)continue;const[x,z]=T(u,v),g=groundH(x,z),h=R()<.5?r_(2.2,3):r_(.6,1.4);
       carvao(V3(x,g-.2,z),V3(x+r_(-.15,.15),g+h,z+r_(-.15,.15)),r_(.9,1.2));obstacles.push({x,z,r:.3});}
     for(let k=0;k<4;k++){const[x,z]=T(r_(-3,3),r_(-1.8,1.8)),a=R()*6.28,l=r_(2.4,4.2),g=groundH(x,z);carvao(V3(x-Math.cos(a)*l/2,g+.12+r_(0,.5),z-Math.sin(a)*l/2),V3(x+Math.cos(a)*l/2,g+.1,z+Math.sin(a)*l/2),r_(.9,1.3));}
     if(est===1){/* a cumeeira ainda apoiada, torta, num esteio */const[a1,a2]=[T(-Lh/2+.4,0),T(Lh/2-.6,0)];carvao(V3(a1[0],groundH(...a1)+.2,a1[1]),V3(a2[0],groundH(...a2)+3.2,a2[1]),1.3);const[x,z]=T(Lh/2-.6,0);carvao(V3(x,groundH(x,z)-.2,z),V3(x,groundH(x,z)+3.2,z),1.2);}
     /* cinza: lajes escuras rasas e brasas apagadas */
     for(let k=0;k<14;k++){const[x,z]=T(r_(-3,3),r_(-2,2));pedra(LE,x,groundH(x,z)+.02,z,r_(.5,1.1),.06,r_(.4,.9),.28,R()*6);}
     for(let k=0;k<8;k++){const[x,z]=T(r_(-4,4),r_(-3,3));pedra(LE,x,groundH(x,z)+.1,z,r_(.3,.6),r_(.2,.35),r_(.3,.6),.5,R()*6);}}
   /* o poço da praça, com a corda queimada e o balde de lado */
   {const x=38,z=84,g=groundH(x,z);for(let k=0;k<7;k++){const a=k/7*6.283;pedra(LP,x+Math.cos(a)*.95,g+.32,z+Math.sin(a)*.95,.9,.7,.36,.9,-a-Math.PI/2);}obstacles.push({x,z,r:1.3});
    carvao(V3(x-1.1,g-.1,z),V3(x-1.1,g+2,z));carvao(V3(x+1.1,g-.1,z),V3(x+.9,g+1.2,z+.2));}
  }

  /* ===== as pontes do Rio Frio (z 122) =====
     ponte(o): ponte de pedra ao longo de z, centrada em x=o.X, de o.Z0 a o.Z0+o.L. deck(s) é a altura do tabuleiro;
     vaos são os arcos [s0,s1]; fica(s) diz onde a ponte ainda está de pé (1 inteira, 0 caída, entre os dois: roída). */
  const ponte=o=>{const{X,Z0,L,W=3.8,deck,vaos=[],fica=()=>1,sd=0}=o,G=s=>groundH(X,Z0+s);
    let b0=1e9;for(let s=0;s<=L;s+=.5)b0=Math.min(b0,G(s));b0-=.35;
    const V=vaos.map(([a,b])=>{const m=(a+b)/2,hw=(b-a)/2;return[a,b,0,deck(m)-.62-.8*hw-b0];});
    const n0=obstacles.length;
    muro(X,Z0,X,Z0+L,{esp:W,hf:.44,sd,arco:true,vaos:V,topo:s=>{const f=fica(s);if(f<=0)return .25;const t=(deck(s)-.12-G(s));return Math.max(.3,f>=1?t:t*f-ruido(s*2,sd)*1.2);}});
    /* o muro do meio não pode travar quem anda em cima nem quem passa embaixo dos arcos */
    obstacles.splice(n0);
    /* lajes do tabuleiro e parapeitos, onde a ponte está inteira */
    for(let s=.2;s<L;s+=r_(.75,.9)){const f=fica(s);if(f<1)continue;const z=Z0+s,y=deck(s);pedra(LP,X,y-.1,z,W-.75,.22,r_(.75,.9),.95,0);
      for(const sx of[-1,1]){pedra(LP,X+sx*(W/2-.2),y+.17,z,.42,.36,r_(.95,1.1),1.02,Math.PI/2+r_(-.03,.03));const s2=s+.42,f2=fica(s2);if(f2>=1&&s2<L)pedra(LP,X+sx*(W/2-.2),deck(s2)+.5,Z0+s2,.4,.32,r_(.9,1.05),1.06,Math.PI/2+r_(-.03,.03));}}
    for(const sx of[-1,1])for(let s=.4;s<L;s+=.9)if(fica(s)>=1&&G(s)<deck(s)-.4)obstacles.push({x:X+sx*(W/2-.1),z:Z0+s,r:.32});
    return{b0,G};};

  /* a ponte do vale (x 10): inteira, o caminho de verdade. Antes eram treze lajes rentes à água e o
     jogador passava pelo fundo do rio. Agora sobe em lombo por três arcos e o tabuleiro segura o passo. */
  {const X=10,Z0=108.5,L=26.5;
   for(const o of[...scene.children]){if(!o.isMesh||o.userData.keep)continue;const p=o.position;if(hyp(p.x-X,p.z-122)>10)continue;const q=o.geometry.parameters||{};
     if(o.geometry.type==='BoxGeometry'&&((Math.abs(q.width-4.2)<.01&&Math.abs(q.depth-1.3)<.01)||(Math.abs(q.width-.5)<.01&&Math.abs(q.depth-16)<.01)))scene.remove(o);}
   limpa(X,122,5);
   const yA=groundH(X,Z0)+.05,yB=groundH(X,Z0+L)+.05,deck=s=>mix(yA,yB,s/L)+2.1*Math.sin(Math.PI*Math.min(1,Math.max(0,s/L)));
   ponte({X,Z0,L,deck,vaos:[[3.2,6.8],[8.2,13.6],[15,20.4],[21.8,24.4]],sd:191});
   V8.ponteVale={X,Z0,L,deck};
   /* na Aldermere do rio esta ponte não existe mais: some a pedra (89zh3) e some o piso, senão a rua sobe no ar */
   if(!V8.ALDRIO){const _ph=pisoH;pisoH=function(x,z){const h=_ph(x,z);if(Math.abs(x-X)>1.65||z<Z0||z>Z0+L)return h;return Math.max(h,deck(z-Z0)+.02);};
   const _ta=terrainAt;terrainAt=function(zn,x,z){if(zn==='vila'&&Math.abs(x-X)<1.7&&z>Z0&&z<Z0+L)return{name:'ponte de pedra',speed:1,stam:1,noise:1.35};return _ta(zn,x,z);};}}

  /* a ponte partida (x -14): a do Rei Afogado. Caiu no meio; o rio ficou com a outra metade.
     Das duas margens sai um pedaço com um arco inteiro e meio arco no ar; no meio da água sobra o pilar. */
  {const X=-14,Z0=104.5,L=35;
   for(const o of[...scene.children]){if(!o.isMesh||o.userData.keep)continue;const p=o.position;if(hyp(p.x-X,p.z-121)>14)continue;const t=o.geometry.type,q=o.geometry.parameters||{};
     if(t==='BoxGeometry'&&((Math.abs(q.width-4.6)<.01&&Math.abs(q.depth-3.4)<.01)||(Math.abs(q.width-4.6)<.01&&Math.abs(q.depth-4)<.01)||(Math.abs(q.width-.5)<.01&&Math.abs(q.depth-.5)<.01)))scene.remove(o);}
   limpa(X,121,15);
   const deck=s=>.2+1.1*Math.sin(Math.PI*Math.min(1,Math.max(0,s/L)));
   const fica=s=>s<13.2?1:s<14.6?1-ss(13.2,14.6,s):s>21.8?1:s>20.4?ss(20.4,21.8,s):(s>16.9&&s<18.5?.42:0);
   ponte({X,Z0,L,deck,fica,vaos:[[4.6,10],[11.6,17],[18.4,23.8],[25.4,30.8]],sd:197});
   /* o que o rio levou: blocos e lajes no leito e nas margens */
   for(let q=0;q<46;q++){const x=X+r_(-4,4),z=Z0+r_(13,22.5);pedra(LE,x,groundH(x,z)+.15,z,r_(.5,1.2),r_(.35,.55),r_(.5,1.2),.8,R()*6);}
   for(const[dx,s,w,l,rx,ry]of[[-1.2,15.6,3.2,2,.45,.3],[1.4,19.6,2.8,1.7,-.5,-.2]]){const x=X+dx,z=Z0+s;LP.push([V8.oficina.bloco[R()*5|0],M4(x,groundH(x,z)+.4,z,rx,ry,r_(-.2,.2),w,.6,l),.85]);}}

  /* ===== a passarela da lagoa (POND, 34,40) =====
     antes: vinte e uma caixas de tábua e o jogador passava 70 cm abaixo delas, pelo fundo.
     Agora: tábuas soltas e desiguais sobre três longarinas, estacas redondas aos pares, corrimão do
     lado norte (quebrado num trecho), um patamar de pesca no meio e o piso que segura o passo. */
  {const PX=POND.x,PZ=POND.z,wy=groundH(PX,PZ)+.32,Y=wy+.42,X0=PX-14.6,X1=PX+14.6,LW=[],{pau}=V8.oficina,V3=(x,y,z)=>new THREE.Vector3(x,y,z);
   for(const o of[...scene.children]){if(!o.isMesh||o.userData.keep)continue;const p=o.position;if(Math.abs(p.z-PZ)>1.3||Math.abs(p.x-PX)>15)continue;const t=o.geometry.type,q=o.geometry.parameters||{};
     if(t==='BoxGeometry'&&((Math.abs(q.width-1.32)<.01&&Math.abs(q.depth-2.3)<.01)||(Math.abs(q.width-28.6)<.01)||(Math.abs(q.width-.22)<.01&&Math.abs(q.depth-.22)<.01)))scene.remove(o);}
   const topo=x=>Math.max(Y,groundH(x,PZ)+.12);/* nas margens a tábua assenta na terra */
   /* longarinas */
   for(const dz of[-.85,0,.85])for(let x=X0;x<X1-.1;x+=4.9){const x2=Math.min(X1,x+5.1);pau(LW,V3(x,topo(x)-.17,PZ+dz),V3(x2,topo(x2)-.17,PZ+dz),.16,.2,.55);}
   /* tábuas: largura e altura desiguais, umas tortas, duas faltando onde dá para pisar na viga */
   for(let x=X0+.1;x<X1;){const w=r_(.22,.3);x+=w/2;const y=topo(x)+r_(-.015,.015);if(!(Math.abs(x-PX+6.3)<.3&&R()<.9))pau(LW,V3(x,y-.03,PZ-1.1+r_(0,.06)),V3(x+r_(-.05,.05),y-.03+r_(-.02,.02),PZ+1.1-r_(0,.08)),w-.02,.06,r_(.55,.8),{lado:V3(1,0,0)});x+=w/2+.012;}
   /* estacas aos pares e o corrimão ao norte */
   const est=[];for(let x=X0+1.4;x<X1-1;x+=2.8){est.push(x);for(const dz of[-1.15,1.15]){const g=groundH(x,PZ+dz),top=dz<0?Y+1.0:topo(x)-.1;if(top-g<.15)continue;pau(LW,V3(x,g-.35,PZ+dz),V3(x,top,PZ+dz),.15,.15,.5,{ch:.07});}}
   for(let i=0;i+1<est.length;i++){if(i===5)continue;const a=est[i],b=est[i+1],sag=i===6?-.35:0;pau(LW,V3(a,Y+.95,PZ-1.15),V3(b,Y+.95+sag,PZ-1.15),.09,.09,.6);}
   {const a=est[5],b=est[6];pau(LW,V3(a,Y+.95,PZ-1.15),V3(a+1.1,Y+.62,PZ-1.25),.09,.09,.6);pau(LW,V3(b-.4,wy+.02,PZ-1.6),V3(b-1.7,wy+.05,PZ-2.3),.09,.09,.45);}/* o pedaço caído boia */
   /* o patamar de pesca, ao sul no meio, com o banquinho e a estaca de amarrar */
   const PL={x0:PX-1.2,x1:PX+1.2,z0:PZ+1.1,z1:PZ+3.3};
   for(let z=PL.z0+.14;z<PL.z1;z+=.27)pau(LW,V3(PL.x0,Y-.03,z),V3(PL.x1,Y-.03,z),.25,.06,r_(.55,.75),{lado:V3(0,0,1)});
   for(const x of[PL.x0+.1,PL.x1-.1])pau(LW,V3(x,Y-.17,PL.z0),V3(x,Y-.17,PL.z1),.16,.2,.5);
   for(const[x,z]of[[PL.x0+.1,PL.z1-.1],[PL.x1-.1,PL.z1-.1]])pau(LW,V3(x,groundH(x,z)-.35,z),V3(x,x>PX?Y+.7:Y-.1,z),.15,.15,.5,{ch:.07});
   pau(LW,V3(PX-.5,Y+.02,PZ+2.6),V3(PX+.3,Y+.02,PZ+2.6),.3,.06,.7);for(const x of[PX-.4,PX+.2])pau(LW,V3(x,Y-.02,PZ+2.6),V3(x,Y+.38,PZ+2.6),.07,.07,.6);
   V8.junta(LW,V8.oficina.madF,'ruinas');
   if(!V8.ALDRIO){/* idem: a lagoa velha virou quadra da ilha */const _ph=pisoH;pisoH=function(x,z){const h=_ph(x,z);if(x>X0&&x<X1&&Math.abs(z-PZ)<1.12)return Math.max(h,topo(x)+.0);if(x>PL.x0&&x<PL.x1&&z>PL.z0&&z<PL.z1)return Math.max(h,Y);return h;};
   const _ta=terrainAt;terrainAt=function(zn,x,z){if(zn==='vila'&&x>PL.x0&&x<PL.x1&&z>PL.z0&&z<PL.z1)return{name:'ponte de madeira',speed:1,stam:1,noise:1.35,wood:true};return _ta(zn,x,z);};}
   /* nada pode fechar a faixa da passarela (um penedo de 2,6 m tapava a ponta oeste) */
   for(let i=obstacles.length-1;i>=0;i--){const o=obstacles[i];if(o.casa)continue;const dz=Math.max(0,Math.abs(o.z-PZ)-1.1),dx=Math.max(0,X0-1.5-o.x,o.x-X1-1.5);if(hyp(dx,dz)<o.r)obstacles.splice(i,1);}
   limpa(X0-.5,PZ,2.2);limpa(X1+.5,PZ,2.2);
   for(const x of est)obstacles.push({x,z:PZ-1.3,r:.25});}

  /* ===== leste (62,-8): o mirante do Vigia =====
     antes: um cilindro liso com tampa, degraus de caixa e uma cruz de varetas. Agora: um baluarte
     redondo de pedra com talude, ameias roídas, a escada encostada subindo do oeste e, em cima,
     a coluna do facho com o cesto de ferro vazio. Daqui se vigiava o vale. */
  {const X=62,Z=-8,R0=7;
   for(const o of[...scene.children]){if(!o.isMesh||o.userData.keep)continue;const p=o.position;if(hyp(p.x-X,p.z-Z)>14)continue;const t=o.geometry.type,q=o.geometry.parameters||{};
     if((t==='CylinderGeometry'&&([7.5,6.4,.4].some(v=>Math.abs(q.radiusTop-v)<.01)))||(t==='BoxGeometry'&&((Math.abs(q.width-3.1)<.01&&Math.abs(q.depth-1.5)<.01)||(Math.abs(q.width-1.7)<.01&&Math.abs(q.depth-.42)<.01)||(Math.abs(q.width-.16)<.01&&Math.abs(q.height-2)<.01)||(Math.abs(q.width-1.3)<.01&&Math.abs(q.height-.16)<.01))))scene.remove(o);}
   for(let i=obstacles.length-1;i>=0;i--){const o=obstacles[i];if(Math.abs(o.r-8.6)<.01&&hyp(o.x-X,o.z-Z)<.1)obstacles.splice(i,1);}
   limpa(X,Z,9.5);
   const Y=groundH(X,Z)+4.5,N=12;
   for(let k=0;k<N;k++){const a0=k/N*6.283,a1=(k+1)/N*6.283,qu=k===4||k===5;
     /* o corpo com a parede de cima: ameias onde ainda estão, quebra a leste */
     muro(X+Math.cos(a0)*R0,Z+Math.sin(a0)*R0,X+Math.cos(a1)*R0,Z+Math.sin(a1)*R0,{esp:1.3,topo:s=>{const[x,z]=[mix(X+Math.cos(a0)*R0,X+Math.cos(a1)*R0,s/3.62),mix(Z+Math.sin(a0)*R0,Z+Math.sin(a1)*R0,s/3.62)];const g=groundH(x,z);
       let t=Y-g+(qu?-.2-1.4*ruido(s*.6+k,3):((s+k*1.1)%1.9<1?1.05:.4));return Math.max(.4,t);},sd:100+k});
     /* talude na base */
     const r1=R0+.8;muro(X+Math.cos(a0)*r1,Z+Math.sin(a0)*r1,X+Math.cos(a1)*r1,Z+Math.sin(a1)*r1,{esp:1.1,topo:s=>.9+.5*ruido(s+k,5),sd:120+k});}
   /* o piso de cima, de lajes */
   for(let u=-6;u<=6;u+=.9)for(let v=-6;v<=6;v+=.8){if(hyp(u,v)>6.1)continue;const x=X+u+r_(-.06,.06),z=Z+v+r_(-.06,.06);pedra(LP,x,Y-.08,z,r_(.8,.92),.22,r_(.7,.8),.9,r_(-.04,.04));}
   /* a escada encostada, do oeste: cada degrau com o seu calço até o chão */
   {const x0=51.6,z0=-1.6,dx=X-x0,dz=Z-z0,L=hyp(dx,dz),ux=dx/L,uz=dz/L,ry=Math.atan2(dx,dz)-Math.PI/2,n=10;
    for(let i=0;i<n;i++){const d=i*(L-R0-.4)/n,x=x0+ux*d,z=z0+uz*d,g=groundH(x,z),top=g+(Y-g)*(i+1)/n;
      for(let y=g-.2;y<top-.02;y+=.46)pedra(LP,x,Math.min(y+.23,top-.23),z,1.05,.46,2.3,1-.06*(y>top-.5?0:1),ry);obstacles.push({x,z,r:1.1});}}
   /* a coluna do facho e o cesto de ferro, vazio e torto */
   {const cx=X+2.2,cz=Z+2,ry=.3;for(let j=0;j<6;j++)pedra(LP,cx,Y+.25+j*.46,cz,.62-.02*j,.46,.62-.02*j,1.02,ry+j*.2);
    const top=Y+.02+6*.46,ferro=new THREE.CylinderGeometry(.03,.03,1,5),V3=(x,y,z)=>new THREE.Vector3(x,y,z);
    for(let k=0;k<7;k++){const a=k/7*6.283,b=V3(cx+Math.cos(a)*.22,top,cz+Math.sin(a)*.22),t=V3(cx+Math.cos(a)*.48,top+.72+.06*Math.sin(k),cz+Math.sin(a)*.48);LP.push([ferro,V8.oficina.eixo(b,t,V3(0,1,0)).multiply(new THREE.Matrix4().makeScale(1,b.distanceTo(t),1)),.12]);}
    LP.push([new THREE.TorusGeometry(.48,.03,4,14),M4(cx,top+.72,cz,Math.PI/2+.08,0,.05),.12]);obstacles.push({x:cx,z:cz,r:.5});}
   /* cinza e pedras caídas da quebra, ao pé do muro leste */
   for(let q=0;q<26;q++){const a=r_(1.9,3.3),d=r_(8,10.5),x=X+Math.cos(a)*d,z=Z+Math.sin(a)*d;pedra(LE,x,groundH(x,z)+.12,z,r_(.4,1),r_(.3,.5),r_(.4,1),.85,R()*6);}
   obstacles.push({x:X,z:Z,r:R0+.7});}

  /* ===== o cemitério do bosque (-56,30) =====
     antes: cerca de varetas, caixas de pé e cunhas de terra. Agora: muro de pedra seca à volta, caído
     em trechos; o portão coberto de madeira a leste; lápides, cruzes de pedra (algumas de anel), cruzes de
     pau dos pobres, campas rasas e montes de terra; o ossário de pedra a oeste. */
  {const CX=-56,CZ=30,RC=13.5,LW=[],{pau}=V8.oficina,V3=(x,y,z)=>new THREE.Vector3(x,y,z);
   for(const o of[...scene.children]){if(!o.isMesh||o.userData.keep)continue;const p=o.position;if(hyp(p.x-CX,p.z-CZ)>14.2)continue;const t=o.geometry.type,q=o.geometry.parameters||{};
     const wd=(w,d)=>Math.abs(q.width-w)<.01&&Math.abs(q.depth-d)<.01;if(t==='BoxGeometry'&&(wd(.09,.09)||wd(.16,.16)||wd(.85,.15)||wd(.85,.2)||wd(1.1,2.2)))scene.remove(o);}
   limpa(CX,CZ,12.8);
   /* o muro: 20 lances à volta, aberto a leste para o portão */
   const N=20;for(let k=0;k<N;k++){const a0=k/N*6.283+.16,a1=(k+1)/N*6.283-.0,b1=k===N-1?6.283-.16:a1;if(a0>=b1)continue;const qu=k===6||k===7||k===13;
     muro(CX+Math.cos(a0)*RC,CZ+Math.sin(a0)*RC,CX+Math.cos(b1)*RC,CZ+Math.sin(b1)*RC,{esp:.7,hf:.34,topo:s=>qu?Math.max(.3,.5*ruido(s+k,2)+.15):1.05+.15*ruido(s*.8+k,3),sd:140+k});}
   /* o portão coberto: pilares de pedra, esteios e telhadinho de tábua */
   {const gx=CX+RC,gz=CZ,ry=Math.PI/2;for(const f of[-1,1]){const z=gz+f*1.55,g=groundH(gx,z);for(let j=0;j<4;j++)pedra(LP,gx,g-.1+j*.42+.21,z,.75,.42,.75,1,ry);obstacles.push({x:gx,z,r:.55});
      pau(LW,V3(gx-.55,g+1.55,z),V3(gx-.55,g+2.55,z),.18,.18,.75);pau(LW,V3(gx+.55,g+1.55,z),V3(gx+.55,g+2.55,z),.18,.18,.75);}
    const g=groundH(gx,gz)+2.6;for(const s of[-1,1]){pau(LW,V3(gx+s*.55,g,gz-1.9),V3(gx+s*.55,g,gz+1.9),.16,.2,.8);}
    pau(LW,V3(gx,g+.85,gz-2),V3(gx,g+.85,gz+2),.16,.16,.8);
    for(const s of[-1,1])for(let z=-1.95;z<=1.95;z+=.3)pau(LW,V3(gx,g+.9,gz+z),V3(gx+s*1.15,g+.12,gz+z),.29,.04,.7+.1*R(),{lado:V3(0,0,1)});}
   /* as covas, em fileiras tortas viradas a leste */
   const ring=new THREE.TorusGeometry(.26,.05,5,12),earth=V8.boulder;
   for(let i=0;i<30;i++){const col=i%6,row=i/6|0,x=CX-8.5+col*3.1+r_(-.5,.5),z=CZ-8.2+row*3.7+r_(-.4,.4);if(hyp(x-CX,z-CZ)<2.6)continue;const g=groundH(x,z),ry=Math.PI/2+r_(-.12,.12),tp=(i*7+3)%9;
     /* a cabeceira fica a oeste da cova */
     const hx=x-1.05,hz=z;
     if(tp<3){const h=r_(.7,1.05);LP.push([V8.oficina.bloco[R()*5|0],M4(hx,groundH(hx,hz)+h/2-.12,hz,r_(-.1,.1),ry,r_(-.12,.12),.68,h,.17),r_(.85,1.05)]);}
     else if(tp<5){const gh=groundH(hx,hz);pedra(LP,hx,gh+.12,hz,.5,.24,.5,1,ry);pedra(LP,hx,gh+.85,hz,.17,1.25,.17,1.05,ry);pedra(LP,hx,gh+1.17,hz,.17,.17,.75,1.05,ry);if(tp===4)LP.push([ring,M4(hx,gh+1.17,hz,0,ry+Math.PI/2,0),1.05]);}
     else if(tp<7){const gh=groundH(hx,hz),lean=r_(-.25,.25);pau(LW,V3(hx,gh-.1,hz),V3(hx+lean*.3,gh+1.2,hz),.11,.11,.55);pau(LW,V3(hx+lean*.2,gh+.85,hz-.36),V3(hx+lean*.2,gh+.85,hz+.36),.09,.09,.55);}
     else {pedra(LP,x,g+.1,z,1.95,.2,.85,.95,ry+Math.PI/2);}
     if(tp<7)LP.push([earth,M4(x,g-.04,z,0,ry+Math.PI/2,0,.85,.1,.42),.78]);}
   /* o ossário: casinha de pedra com a porta virada para as covas */
   {const ox=CX-9.6,oz=CZ+1,P=[[ox-1.7,oz-2.1],[ox+1.7,oz-2.1],[ox+1.7,oz+2.1],[ox-1.7,oz+2.1]];
    muro(...P[0],...P[3],{esp:.6,hf:.34,topo:s=>2.2,sd:171});muro(...P[3],...P[2],{esp:.6,hf:.34,topo:s=>2.2,sd:173});muro(...P[1],...P[0],{esp:.6,hf:.34,topo:s=>2.2,sd:175});
    muro(...P[2],...P[1],{esp:.6,hf:.34,topo:s=>{const k=1-Math.abs(s-2.1)/2.1;return 2.2+k*1.5;},vaos:[[1.55,2.65,0,1.7]],arco:true,sd:177});
    muro(...P[0],...P[3].map((v,i)=>i?v:v),{esp:.6,hf:.34,topo:s=>{const k=1-Math.abs(s-2.1)/2.1;return 2.2+k*1.5;},sd:179});
    const g=groundH(ox,oz)+2.2;for(const f of[-1,1])for(let z=-2.4;z<=2.4;z+=.62){const a=Math.atan2(1.5,2.0)*f;LP.push([V8.oficina.bloco[R()*5|0],M4(ox+f*1.0,g+.78,oz+z,0,0,-a,2.35,.16,.66),.8]);}
    obstacles.push({x:ox,z:oz,r:2.3});}
   V8.junta(LW,V8.oficina.madF,'ruinas');}

  /* as estradas espalham penedos depois do carregamento: quando terminam, os que caíram dentro das ruínas saem */
  {const SIT=[[66,-64,10.5],[-72,-40,10.5],[74,52,10.5],[-44,-60,11],[-94,2,17],[-87,11,8],[38,84,14],[-95,-9,5],[-14,121,16],[10,121,8],[62,-8,10],[-56,30,12],[19,40,2.5],[49,40,2.5]];for(let x=-84;x<=-48;x+=4)SIT.push([x,-78,3.4]);
   const M=new THREE.Matrix4(),p=new THREE.Vector3(),Z=new THREE.Matrix4().makeScale(0,0,0),visto=new WeakMap();
   const varre=()=>scene.traverse(m=>{if(!m.isInstancedMesh||m.userData.tag!=='rocha'||visto.get(m)===m.count)return;visto.set(m,m.count);let mud=false;
     for(let i=0;i<m.count;i++){m.getMatrixAt(i,M);p.setFromMatrixPosition(M).applyMatrix4(m.matrixWorld);if(SIT.some(([x,z,r])=>hyp(p.x-x,p.z-z)<r+1.5)){m.setMatrixAt(i,Z);mud=true;for(let k=obstacles.length-1;k>=0;k--){const o=obstacles[k];if(!o.casa&&hyp(o.x-p.x,o.z-p.z)<.4)obstacles.splice(k,1);}}}
     if(mud){m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere&&m.computeBoundingSphere();}});
   let n=0;const iv=setInterval(()=>{varre();if(++n>20)clearInterval(iv);},1500);}

  /* a rocha escura da serra deixava muro e escada como caixas pretas: a pedra é a dos menires, com a foto no tamanho real */
  for(const L of[LP,LE]){const o=V8.junta(L,V8.megaM,'ruinas');if(!o)continue;const p=o.geometry.attributes.position,n=o.geometry.attributes.normal,u=o.geometry.attributes.uv,c=o.geometry.attributes.color;
   for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.abs(n.getX(i)),b=Math.abs(n.getY(i)),d=Math.abs(n.getZ(i));if(b>a&&b>d)u.setXY(i,x*.36,z*.36);else if(a>d)u.setXY(i,z*.36,y*.36);else u.setXY(i,x*.36,y*.36);
    const k=.72+.22*ruido(x*.6+y*.4,z*.6+9),m=Math.max(0,ruido(x*.9+3,z*.9+y*.7)-.52)*.8;c.setXYZ(i,c.getX(i)*k*(1-m*.35),c.getY(i)*k*(1-m*.12),c.getZ(i)*k*(1-m*.5));}}
}
