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

  V8.junta(LP,V8.rockM,'ruinas');V8.junta(LE,V8.rockM,'ruinas');
}
