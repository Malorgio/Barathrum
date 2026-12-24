/* ---------- A ÁGUA DE CADA CIDADE ----------
   Quase toda cidade já tinha a sua água desenhada e ninguém podia usá-la: chafariz de Ferrugal, bicas de rua e
   poço do pátio em Aurelia, poços do Nevoeiro, canal do degelo em Hrafnvik. Salmoura está sobre sal: ali se bebe
   chuva, de dois tonéis que acabam e só voltam a encher quando chove. A fonte dos Selos continua seca. */
fontes:{
  const A=V8.agua;if(!A){console.warn('fontes sem água');break fontes;}
  const hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),L=A.lugares=[];
  const fonte=(nome,x,z,r,rot,fala)=>{L.push({nome,x,z});addInteract('vila',x,z,r,rot,()=>A.poco(fala));};
  {const F=V8.ferrugal;if(F){const[x,z]=F.mundo(57,-3.2);fonte('ferrugal',x,z,3.5,'Encher no chafariz','Água da serra. Deixa ferro na língua.');}}
  /* as quatro bicas foram postas pela planta da prévia (verde.js, bicas): u, v, giro */
  {const R=V8.aurelia;if(R){[[4.41,-41.78,-2.99],[26.07,46.33,-.14],[-17.78,40.92,-.23],[105.07,-49.37,2.98]].forEach(([u,v,g],i)=>{const[x,z]=R.mundo(u+Math.sin(g)*.8,v+Math.cos(g)*.8);fonte('aurelia'+(i+1),x,z,2.3,'Encher na bica','Água do aqueduto. Alguém conta os goles.');});
    const[x,z]=R.mundo(134,36);fonte('aureliaPatio',x,z,2.6,'Tirar água do poço','Água do pátio. Limpa, e sem recibo.');}}
  {const N=V8.nevoeiro;if(N&&N.O){const[ox,,oz]=N.O;fonte('nevoeiro',-24.5+ox,-19+oz,2.8,'Tirar água do poço','O balde sobe devagar. A água vem sem reflexo.');
    if(N.P&&N.P.doM){const[x,z]=N.P.doM(-3.25,25.2);fonte('claustro',x+ox,z+oz,2.6,'Tirar água do poço','Água do claustro. Aqui se bebe calado.');}}}
  /* Hrafnvik: o degelo desce por um canal que corta a cidade; enche-se em qualquer beira dele */
  {const H=V8.hrafnvik,I={label:'Encher no canal do degelo',fn:()=>{if(player.thirst<95||player.water<A.cabe())player.cold=Math.min(100,player.cold+4);A.poco('Água do degelo. Dói no dente.');}};
    if(H&&H.P&&H.P.canal){const O=H.P.O;A.fontes.push(()=>{const p=player.pos;if(player.swimming||Math.abs(p.x-O[0])>330||Math.abs(p.z-O[1])>330||player.water>=A.cabe()&&player.thirst>=95)return null;const[X,Z]=H.P.local(p.x,p.z),c=H.P.canal(X,Z);
        const h=H.piso?H.piso(p.x,p.z):null;return c[0]<2.9&&h!==null&&Math.abs(h-(H.P.O[2]||-6)-c[1])<2.6?I:null;});L.push({nome:'hrafnvik',canal:1});}}
  /* ---- Salmoura: os tonéis de chuva ---- */
  const S=V8.salmoura,MAX=12;let n=8,agua=null,obra=null,yb=0;
  if(S&&V8.oficina){const{peca,eixo,pau,M4,madF,ferF}=V8.oficina,AG=-6,K=S.K;
    /* um canto do mercado: chão da praça em volta, encostado no que já existe, sem fechar passagem */
    const plano=(u,v,r)=>{const h=K.piso(u,v);if(h===null||Math.abs(h-1.45)>.12)return false;for(let k=0;k<8;k++){const q=K.piso(u+Math.cos(k*.785)*r,v+Math.sin(k*.785)*r);if(q===null||Math.abs(q-h)>.15)return false;}return true;};
    let m=1e9,P=null;for(let u=-47;u<=-16;u+=.5)for(let v=51;v<=79;v+=.5){if(!plano(u,v,1.5)||hyp(u-S.fogo.u,v-S.fogo.v)<6)continue;let d=1e9;for(const b of S.blocos)if(b.y1>1.6)d=Math.min(d,hyp(b.u-u,b.v-v)-(b.r||hyp(b.w,b.d)/2));if(d<1.7||d>6)continue;const e=d+hyp(u+33,v-68)*.05;if(e<m){m=e;P=[u,v];}}
    if(!P)console.warn('Salmoura: tonel sem lugar');else{
      const[u,v]=P,[x,z]=S.mu(u,v),h=K.piso(u,v),y=yb=AG+h,ma=[],fe=[],MI=V(0,1,0);A.tonel={u,v,x,z};
      const cor=(g,k)=>{const c=[],q=g.attributes.position;for(let i=0;i<q.count;i++){const t=k*(.82+.3*V8.noise(q.getX(i)*7+q.getZ(i)*7,q.getY(i)*2));c.push(t,t,t);}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return g;};
      for(const s of[-1,1]){const cx=x+s*.46;/* aduelas: cada tábua acompanha a barriga do tonel */
        const raio=t=>.33+.075*Math.sin(Math.PI*(.12+t*.76)),N=16;for(let k=0;k<N;k++){const a=k/N*6.2832,c=Math.cos(a),d=Math.sin(a),lado=V(-d,0,c);for(let j=0;j<4;j++){const t0=j/4,t1=(j+1)/4,p=V(cx+c*raio(t0),y+t0*1.02,z+d*raio(t0)),q=V(cx+c*raio(t1),y+t1*1.02+.004,z+d*raio(t1));ma.push([peca(p.distanceTo(q)+.004,.158,.032,{n:1,q:1,e:.002}),eixo(p,q,lado),.52+.2*V8.noise(k*3.1+s*9,2)]);}}
        for(const t of[.10,.32,.70,.92]){const g=cor(new THREE.CylinderGeometry(raio(t)+.021,raio(t)+.021,.045,24,1,true),.8);fe.push([g,M4(cx,y+t*1.02,z),.7]);}
        ma.push([cor(new THREE.CircleGeometry(.33,18).rotateX(-Math.PI/2),.25),M4(cx,y+.10,z),.3]);}
      /* telheiro de tábua que despeja numa calha de tronco, e a calha nos tonéis */
      for(const[a,b,alt]of[[-1.15,-.62,2.55],[1.15,-.62,2.55],[-1.15,.72,3.0],[1.15,.72,3.0]])pau(ma,V(x+a,y-.05,z+b),V(x+a,y+alt,z+b),.11,.11,.62);
      for(const[b,alt]of[[-.62,2.5],[.72,2.95]])pau(ma,V(x-1.3,y+alt,z+b),V(x+1.3,y+alt,z+b),.10,.10,.6);
      for(const a of[-1.15,1.15])pau(ma,V(x+a,y+2.42,z-.8),V(x+a,y+3.06,z+1.0),.09,.09,.58);
      for(let k=0;k<11;k++){const a=-1.32+k*.264;pau(ma,V(x+a,y+2.50+(k%2)*.022,z-.86),V(x+a+.01,y+3.17+(k%2)*.022,z+1.08),.255,.03,.50+.22*V8.noise(k*2.7,5),{lado:V(1,0,0)});}
      for(const s of[-1,1])pau(ma,V(x-1.4,y+2.33,z-.93+s*.085),V(x+1.4,y+2.30,z-.93+s*.085),.03,.17,.5);pau(ma,V(x-1.4,y+2.25,z-.93),V(x+1.4,y+2.22,z-.93),.19,.035,.45);
      for(const s of[-1,1]){pau(ma,V(x+s*.46,y+2.22,z-.93),V(x+s*.46,y+1.10,z-.10),.09,.07,.48);}
      /* escora de cada lado e o caneco preso na corrente */
      for(const s of[-1,1])pau(ma,V(x+s*1.15,y+1.9,z+.70),V(x+s*1.15,y+2.55,z+.1),.07,.07,.55);
      fe.push([cor(new THREE.CylinderGeometry(.045,.038,.10,10,1,true),.9),M4(x,y+.92,z-.38),1]);for(let k=0;k<7;k++)fe.push([cor(new THREE.TorusGeometry(.017,.005,4,8),.8),M4(x+(k%2)*.004,y+.99+k*.034,z-.36,0,k%2*1.57,0),.8]);
      pau(ma,V(x-.12,y+1.24,z-.36),V(x+.12,y+1.24,z-.36),.05,.05,.5);
      const o1=V8.junta(ma,madF,'tonel',false),o2=V8.junta(fe,ferF,'tonel',false),aM=new THREE.MeshStandardMaterial({color:0x0b1315,roughness:.12,metalness:.1});aM.userData.v8a=true;
      agua=new THREE.Mesh(new THREE.CircleGeometry(.365,20).rotateX(-Math.PI/2),aM);agua.position.set(x-.46,y,z);const b=agua.clone();b.position.x=x+.46;obra=[o1,o2,agua,b];for(const o of obra){if(!o.parent)scene.add(o);o.userData.keep=true;}
      const nivel=()=>{const t=.14+.78*n/MAX;for(const q of[agua,b]){q.position.y=yb+t*1.02;q.scale.setScalar(.86+.1*Math.sin(Math.PI*t));}};nivel();
      S.blocos.push({id:'tonel',u,v,ry:0,w:2.5,d:1.5,r:1.5,y0:h-.2,y1:h+1.6});
      L.push({nome:'salmoura',x,z});
      addInteract('vila',x,z,2.9,'Tirar água da chuva',()=>{if(n<1)return flashPrompt('Fundo de tonel. Só a chuva enche isto.');const f=A.cabe()-player.water;
        if(f<=0){if(player.thirst>=95)return flashPrompt('Cheio. E você sem sede.');n--;nivel();return A.bebeDireto(0);}
        if(A.crua()&&player.water>0)return flashPrompt('Tem água crua aí dentro. Beba ou ferva antes.');
        const q=Math.min(f,Math.floor(n));V8.faz('enchendo',1.2+.4*q,()=>{player.water=Math.min(A.cabe(),player.water+q);n-=q;A.crua(0);nivel();flashPrompt(n<1?'Você levou o resto. Alguém vai notar.':'Água de chuva. Tem gosto de telhado.');});});
      const _us=updateSurvival;let tt=0;updateSurvival=function(dt){_us(dt);if((tt-=dt)>0)return;const d=1-tt;tt=1;const c=weather.cur.rainAmt||0;if(c>.15&&n<MAX){n=Math.min(MAX,n+d*c*.05);nivel();}const p=hyp(player.pos.x-x,player.pos.z-z)<220&&player.zone==='vila';for(const q of obra)q.visible=p;};
      A.chuva=q=>{if(q!==undefined){n=q;nivel();}return n;};
      const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),tonel:+n.toFixed(2)});const _ax=V8.applyExtra;V8.applyExtra=q=>{_ax(q);const t=q&&+q.tonel;n=Number.isFinite(t)?Math.max(0,Math.min(MAX,t)):8;nivel();};}}
}
