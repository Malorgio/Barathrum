/* ---------- V8.28 — A PLACA DE ESTRADA ----------
   Poste de carvalho com chapéu de duas águas e remate torneado; braços em seta, cauda
   de andorinha, nome queimado a ferro dos dois lados; cinta de ferro com cravo onde o
   braço encosta no poste; pedras calçando o pé. O poste fica ao lado do braço: nada
   atravessa a letra. Tudo fundido por matéria no fim (V8.placaFim). */
{
  const {peca,eixo,pedra,M4,madF,ferF,pedF}=V8.oficina,V=(x,y,z)=>new THREE.Vector3(x,y,z),R=V8.rnd(7741),r_=(a,b)=>a+(b-a)*R();
  const L={mad:[],fer:[],ped:[],let:[]};
  /* nomes: uma tira por nome num atlas; letra escura com borda chamuscada */
  const NOMES=[],AW=1024,AH=96;
  const atlas=document.createElement('canvas'),tex=new THREE.CanvasTexture(atlas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  const pinta=()=>{atlas.width=AW;atlas.height=AH*Math.max(1,NOMES.length);const g=atlas.getContext('2d');g.clearRect(0,0,atlas.width,atlas.height);
    g.textAlign='center';g.textBaseline='middle';
    NOMES.forEach((n,i)=>{const y=i*AH+AH/2+4;let f=74;g.font=`700 ${f}px Cinzel, "Alegreya SC", serif`;while(g.measureText(n).width>AW-90&&f>30){f-=2;g.font=`700 ${f}px Cinzel, "Alegreya SC", serif`;}
      g.save();g.shadowColor='rgba(20,10,4,.75)';g.shadowBlur=7;g.fillStyle='rgba(20,10,4,.55)';g.fillText(n,AW/2,y);g.restore();/* o chamuscado em volta */
      g.fillStyle='#0d0703';g.fillText(n,AW/2,y);g.fillText(n,AW/2+1,y);/* o sulco */
      g.globalCompositeOperation='source-atop';for(let k=0;k<260;k++){g.fillStyle=`rgba(${R()<.5?'46,30,18':'4,2,1'},${R()*.4})`;g.fillRect(R()*AW,i*AH+R()*AH,2+R()*14,1+R()*2);}g.globalCompositeOperation='source-over';});
    tex.needsUpdate=true;};
  const letM=new THREE.MeshStandardMaterial({map:tex,transparent:true,alphaTest:.12,roughness:.95,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  /* tábua em seta: ponta numa ponta, cauda de andorinha na outra */
  const seta=(len,h,t)=>{const s=new THREE.Shape(),p=h*.62,c=h*.30;s.moveTo(0,-h/2);s.lineTo(len-p,-h/2);s.lineTo(len,0);s.lineTo(len-p,h/2);s.lineTo(0,h/2);s.lineTo(c,0);s.lineTo(0,-h/2);
    const g=new THREE.ExtrudeGeometry(s,{depth:t,bevelEnabled:true,bevelThickness:.008,bevelSize:.008,bevelSegments:1,curveSegments:1});g.translate(0,0,-t/2);
    const p_=g.attributes.position,uv=g.attributes.uv,K=[];for(let i=0;i<p_.count;i++){const x=p_.getX(i),y=p_.getY(i);uv.setXY(i,x*.9+.13,y*.9+.4);const e=Math.abs(y)>h*.42||x<.04||x>len-p*.7?.74:1,k=(.84+.22*V8.noise(x*2.6,y*9))*e;K.push(k,k*.97,k*.93);}
    g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));return g;};
  /* x,z: pé do poste; braços: [{nome, para:[dx,dz] ou ângulo}] de cima para baixo */
  V8.placas=[];V8.placa=(x,z,bracos,o={})=>{V8.placas.push({x,z,n:bracos[0].nome});const y=groundH(x,z),H=o.alt||2.75,tx=r_(-.04,.04),tz=r_(-.04,.04),topo=V(x+tx,y+H,z+tz);
    L.mad.push([peca(H+.5,.19,.19,{ch:.22,e:.018}),eixo(V(x,y-.5,z),topo,V(1,0,0)),r_(.82,.95)]);
    /* chapéu: duas tábuas em V e uma cumeeira; remate torneado em cima */
    const ra=o.ry??R()*6.28,ca=Math.cos(ra),sa=Math.sin(ra);
    for(const s of[-1,1]){const a=V(topo.x+ca*s*.03,topo.y+.10,topo.z-sa*s*.03),b=V(topo.x+ca*s*.27,topo.y-.06,topo.z-sa*s*.27);
      L.mad.push([peca(.32,.30,.035,{q:1,e:.006}),eixo(a.clone().lerp(b,-.05),b,V(sa,0,ca)),.7]);}
    L.mad.push([peca(.36,.05,.05,{e:.004}),eixo(V(topo.x-sa*.18,topo.y+.12,topo.z-ca*.18),V(topo.x+sa*.18,topo.y+.12,topo.z+ca*.18),V(0,1,0)),.62]);
    {const g=new THREE.LatheGeometry([[0,0],[.07,0],[.075,.03],[.045,.06],[.06,.11],[.03,.17],[0,.19]].map(p=>new THREE.Vector2(...p)),8);const c=[];for(let i=0;i<g.attributes.position.count;i++)c.push(.7,.68,.64);g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
     L.mad.push([g,M4(topo.x,topo.y+.13,topo.z),.85]);}
    /* braços */
    bracos.forEach((b,i)=>{const a=typeof b.para==='number'?b.para:Math.atan2(b.para[0],b.para[1]),dx=Math.sin(a),dz=Math.cos(a),yb=y+H-.40-i*.31+r_(-.02,.02);
      let k=NOMES.indexOf(b.nome);if(k<0){k=NOMES.length;NOMES.push(b.nome);}
      const len=Math.min(1.45,Math.max(.95,.30+b.nome.length*.078)),hh=.22,t=.045,inc=r_(-.035,.035);
      const X=V(dx,0,dz),Y=V(0,1,0).applyAxisAngle(X,inc),Z=X.clone().cross(Y),org=V(x+tx*(yb-y)/H+dx*.075,yb,z+tz*(yb-y)/H+dz*.075),m=new THREE.Matrix4().makeBasis(X,Y,Z).setPosition(org);
      L.mad.push([seta(len,hh,t),m,r_(.78,.95)]);
      /* o nome dos dois lados, entre a cauda e a ponta */
      const lw=len-hh*.95,lh=hh*.9;for(const s of[1,-1]){const g=new THREE.PlaneGeometry(lw,lh),uv=g.attributes.uv;for(let j=0;j<uv.count;j++){const u=uv.getX(j),v=uv.getY(j);uv.setXY(j,u,1-(k+1-v)/NOMES.length);}
        g.userData.k=k;g.userData.s=s;const c=[];for(let j=0;j<uv.count;j++)c.push(1,1,1);g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
        const mm=m.clone().multiply(M4(hh*.32+lw/2,0,s*(t/2+.0125),0,s>0?0:Math.PI,0));L.let.push([g,mm,1]);}
      /* cinta de ferro em volta do poste, dois cravos no braço */
      L.fer.push([new THREE.TorusGeometry(.112,.014,4,12),M4(org.x-dx*.075,yb,org.z-dz*.075,Math.PI/2,0,0,1,1,.9),.55]);
      for(const s of[-1,1])L.fer.push([new THREE.CylinderGeometry(.016,.016,t+.03,6),new THREE.Matrix4().makeBasis(X,Z,Y.clone().negate()).setPosition(org.clone().addScaledVector(X,.14).addScaledVector(Y,s*.07)),.5]);});
    /* calço de pedra no pé */
    for(let i=0;i<5;i++){const a=i/5*6.28+R(),q=r_(.17,.3),px=x+Math.cos(a)*q,pz=z+Math.sin(a)*q;pedra(L.ped,px,groundH(px,pz)+.05,pz,r_(.18,.32),r_(.14,.24),r_(.18,.3),.72,R()*6);}
    if(typeof bloqueia==='function')bloqueia(x,z,.2);else obstacles.push({x,z,r:.2});};
  V8.placaFim=()=>{pinta();if(document.fonts&&document.fonts.load)document.fonts.load('600 62px Cinzel').then(pinta,()=>{});
    if(L.mad.length)V8.junta(L.mad,madF,'placa');if(L.fer.length)V8.junta(L.fer,ferF,'placa');if(L.ped.length)V8.junta(L.ped,pedF,'placa');
    /* o atlas cresce conforme os nomes: o v de cada letreiro é refeito no tamanho final */
    if(L.let.length){const n=NOMES.length;for(const[g]of L.let){const uv=g.attributes.uv,k=g.userData.k;for(let j=0;j<uv.count;j++){const v=j<2?1:0;uv.setY(j,1-(k+1-v)/n);}}
      const o=V8.junta(L.let,letM,'placa',false);o.renderOrder=2;}
    for(const k in L)L[k].length=0;};
}
