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
  const {pedra}=V8.oficina,{ss,mix}=V8,hyp=Math.hypot,R=V8.rnd(24680),r_=(a,b)=>a+(b-a)*R(),ruido=(a,b)=>V8.noise(a,b);
  const LP=[],LE=[];
  /* fora o pórtico repetido */
  for(const[cx,cz]of[[66,-64],[-72,-40],[74,52]]){
    for(const o of[...scene.children]){if(!o.isMesh||o.userData.keep)continue;const p=o.position;if(hyp(p.x-cx,p.z-cz)>9.5)continue;const t=o.geometry.type,q=o.geometry.parameters||{};
      if((t==='CylinderGeometry'&&Math.abs(q.radiusTop-.85)<.01)||(t==='BoxGeometry'&&((q.width===2.3&&q.depth===2.3)||(q.width===9&&q.depth===1.2)||(q.width===1.2&&q.depth===8)||(q.width===.7&&q.depth===.18))))scene.remove(o);}
    /* árvores e pedras soltas (instanciadas) que caíam dentro das paredes saem do sítio */
    const M=new THREE.Matrix4(),p=new THREE.Vector3(),Z=new THREE.Matrix4().makeScale(0,0,0);
    scene.traverse(m=>{if(!m.isInstancedMesh)return;let mud=false;for(let i=0;i<m.count;i++){m.getMatrixAt(i,M);p.setFromMatrixPosition(M).applyMatrix4(m.matrixWorld);if(hyp(p.x-cx,p.z-cz)<10.5){m.setMatrixAt(i,Z);mud=true;}}if(mud){m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere&&m.computeBoundingSphere();}});
    for(let i=obstacles.length-1;i>=0;i--){const o=obstacles[i];if(hyp(o.x-cx,o.z-cz)<10.5&&!o.casa)obstacles.splice(i,1);}}

  /* pano de muro em coordenadas do mundo. o.topo(s) dá a altura acima do chão; o.vaos=[[s0,s1,y0,y1]] abre portas e janelas
     (y relativo ao pé do muro); o.arco desenha a volta de pedra por cima dos vãos */
  const muro=(ax,az,bx,bz,o={})=>{const L=hyp(bx-ax,bz-az),ry=Math.atan2(bx-ax,bz-az)-Math.PI/2,E=o.esp||1,HF=o.hf||.42,P=s=>[mix(ax,bx,s/L),mix(az,bz,s/L)],sd=o.sd??R()*40;
    let b0=1e9;for(let s=0;s<=L;s+=.8)b0=Math.min(b0,groundH(...P(s)));b0-=.35;
    const topo=o.topo||(s=>o.alt*(.55+.45*ruido(s*.22+sd,sd))),vaos=o.vaos||[];
    const aberto=(s,y)=>vaos.some(([s0,s1,y0,y1])=>{if(s<s0||s>s1)return false;const yr=y-b0,m=(s0+s1)/2,hw=(s1-s0)/2,ya=o.arco?y1+Math.sqrt(Math.max(0,hw*hw-(s-m)*(s-m)))-hw*.2:y1;return yr>y0&&yr<ya;});
    const nf=Math.ceil(20/HF);
    for(let j=0;j<nf;j++){const y=b0+(j+.5)*HF;let s=j%2?-r_(.25,.45):0;if(y>b0+.35+Math.max(...[0,1,2,3,4,5,6,7,8].map(k=>topo(L*k/8)))+1)break;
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

  V8.junta(LP,V8.rockM,'ruinas');V8.junta(LE,V8.rockM,'ruinas');
}
