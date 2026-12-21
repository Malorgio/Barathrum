/* ---------- FASE 5: OS INTERIORES ANTIGOS NO PADRÃO DAS CASAS NOVAS ----------
   Taverna, cabana e as quatro casas de entrar nasceram de caixas: parede de reboco com
   textura de pano (lia como papel de parede), piso e teto de 11 a 17 m com uma textura só
   esticada, tampo de mesa e banco soltos no ar. Aqui, sem mexer em quem constrói:
   a parede vira tábua em pé sobre fundo escuro (a junta é o fundo), o piso vira assoalho,
   toda caixa passa a ter a textura no tamanho dela, e mesa e banco ganham pé. */
{
  const R=V8.rnd(5150),r_=(a,b)=>a+(b-a)*R();
  const salas=[['taverna',17,12,5.4],['cabana',11,9,4.6]];
  for(const h of (typeof HOUSES_ENTER!=='undefined'?HOUSES_ENTER:[]))salas.push([h.zone,11,9,4.6]);
  const tabM=new THREE.MeshStandardMaterial({color:0x8a6c48,map:texWood,bumpMap:texWood,bumpScale:.45,roughness:.92,vertexColors:true});
  const pisoM=new THREE.MeshStandardMaterial({color:0x6a5238,map:texWood,bumpMap:texWood,bumpScale:.5,roughness:.88,vertexColors:true});
  const fundoM=new THREE.MeshStandardMaterial({color:0x17120d,roughness:1});
  /* textura no tamanho da peça: 0,42 de UV por metro, como as casas novas (88b) */
  const uvTam=g=>{const p=g.parameters,u=g.attributes.uv,n=g.attributes.normal;for(let i=0;i<u.count;i++){const X=Math.abs(n.getX(i))>.5,Y=Math.abs(n.getY(i))>.5;
      u.setXY(i,u.getX(i)*(X?p.depth:p.width)*.42,u.getY(i)*(Y?p.depth:p.height)*.42);}u.needsUpdate=true;return g;};
  const tom=(g,k)=>{const c=new Float32Array(g.attributes.position.count*3).fill(k);g.setAttribute('color',new THREE.BufferAttribute(c,3));return g;};
  const tabua=(G,mat,w,h,d,x,y,z,k)=>{const g=tom(uvTam(new THREE.BoxGeometry(w,h,d)),k);const u=g.attributes.uv,o=R()*4;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)+o);
    const m=new THREE.Mesh(g,mat);m.position.set(x,y,z);m.castShadow=false;m.receiveShadow=true;G.add(m);return m;};
  const{peca,eixo,madF}=V8.oficina,V3=(x,y,z)=>new THREE.Vector3(x,y,z),LX=V3(1,0,0),LZ=V3(0,0,1);
  /* tábua da oficina (foto de madeira com relevo), igual às casas novas; junta por material no fim */
  const prancha=(L,a,b,w,h,lado,k)=>L.push([peca(a.distanceTo(b),w,h,{n:1,q:1,e:.004}),eixo(a,b,lado),k]);
  V8.dentroAntigo={};
  for(const[zona,W,D,H]of salas){const Z=ZONES[zona];if(!Z)continue;const{cx,cz,fy}=Z,G=new THREE.Group();G.name='dentro-'+zona;const LM=[];
    const x0=cx-W/2+.4,x1=cx+W/2-.4,z0=cz-D/2+.4,z1=cz+D/2-.4;
    const meus=scene.children.filter(o=>o.isMesh&&o.geometry&&o.geometry.type==='BoxGeometry'&&Math.abs(o.position.x-cx)<W/2+.7&&Math.abs(o.position.z-cz)<D/2+.7&&o.position.y>fy-1&&o.position.y<fy+H+1);
    let paredes=0,mesas=0;
    for(const o of meus){const p=o.geometry.parameters;
      if(o.material===plaster){paredes++;o.material=fundoM;
        const aoX=p.width>p.depth,fx=aoX?o.position.z+Math.sign(cz-o.position.z)*(p.depth/2+.016):o.position.x+Math.sign(cx-o.position.x)*(p.width/2+.016);
        const a=aoX?Math.max(x0,o.position.x-p.width/2):Math.max(z0,o.position.z-p.depth/2),b=aoX?Math.min(x1,o.position.x+p.width/2):Math.min(z1,o.position.z+p.depth/2);
        for(let u=a;u<b-.06;){const l=Math.min(b-u,r_(.19,.30)),m=u+l/2,k=r_(.62,1.0);
          aoX?prancha(LM,V3(m,fy+.02,fx),V3(m,fy+H-.03,fx),l-.014,.03,LX,k*.8):prancha(LM,V3(fx,fy+.02,m),V3(fx,fy+H-.03,m),l-.014,.03,LZ,k*.8);u+=l;}
        /* travessas e rodapé */
        for(const y of[.1,H*.6]){const t=y<.2?.16:.1,q=.035;aoX?prancha(LM,V3(a,fy+y,fx+Math.sign(cz-o.position.z)*q),V3(b,fy+y,fx+Math.sign(cz-o.position.z)*q),.05,t,LZ,.5):prancha(LM,V3(fx+Math.sign(cx-o.position.x)*q,fy+y,a),V3(fx+Math.sign(cx-o.position.x)*q,fy+y,b),.05,t,LX,.5);}
        continue;}
      o.geometry=uvTam(o.geometry.clone());
      /* piso: assoalho de tábua corrida por cima da caixa */
      if(p.height===.4&&Math.abs(o.position.y-(fy-.2))<.05&&p.width>=W-.1){for(let z=z0;z<z1-.06;){const l=Math.min(z1-z,r_(.20,.30));
          prancha(LM,V3(x0,fy+.015,z+l/2),V3(x1,fy+.015,z+l/2),l-.01,.03,LZ,r_(.5,.8));z+=l;}continue;}
      /* cama de caixa: quatro pés de poste e cabeceira de tábua; baú: duas cintas de ferro */
      const eq=(a,b)=>Math.abs(a-b)<.01;
      if(eq(p.height,.5)&&p.depth>2.6&&p.width<1.8){const{x,z}=o.position,hw=p.width/2,hd=p.depth/2;
        for(const sx of[-1,1])for(const sz of[-1,1]){const alto=sz<0?1.15:.75;prancha(LM,V3(x+sx*(hw-.05),fy,z+sz*(hd-.05)),V3(x+sx*(hw-.05),fy+alto,z+sz*(hd-.05)),.1,.1,LX,.55);}
        for(let i=0;i<4;i++){const y=fy+.62+i*.13;prancha(LM,V3(x-hw+.08,y,z-hd+.06),V3(x+hw-.08,y,z-hd+.06),.03,.11,LZ,.7);}
        prancha(LM,V3(x-hw+.08,fy+.5,z+hd-.06),V3(x+hw-.08,fy+.5,z+hd-.06),.03,.18,LZ,.7);continue;}
      if(eq(p.width,1.6)&&eq(p.height,.85)){const{x,z}=o.position,y0=o.position.y-p.height/2;
        for(const sx of[-.5,.5]){const f=V8.oficina.ferF;for(const sz of[-1,1]){const g=new THREE.BoxGeometry(.06,p.height+.3,.02),m=new THREE.Mesh(g,f);m.position.set(x+sx,y0+(p.height+.3)/2,z+sz*(p.depth/2+.012));G.add(m);}}continue;}
      /* tampo e banco soltos (taverna): ganham pé */
      if((zona==='taverna'||zona==='cabana')&&((Math.abs(p.width-2.6)<.01&&Math.abs(p.height-.16)<.01)||(Math.abs(p.width-2.4)<.01&&Math.abs(p.height-.12)<.01))){mesas++;
        const tampo=p.height>.14,yb=o.position.y-p.height/2,dx=p.width/2-.22,dz=p.depth/2-(tampo?.18:.1),r=tampo?.07:.055;
        for(const sx of[-1,1])for(const sz of[-1,1]){const pe=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.15,yb-fy,6),woodD);pe.position.set(o.position.x+sx*dx,fy+(yb-fy)/2,o.position.z+sz*dz);pe.castShadow=true;G.add(pe);}
        if(tampo){const tr=new THREE.Mesh(new THREE.BoxGeometry(p.width-.5,.08,.08),woodD);tr.position.set(o.position.x,fy+.28,o.position.z);G.add(tr);}}}
    if(LM.length){const j=V8.junta(LM,madF,'dentroAntigo',false);j.receiveShadow=true;G.add(j);}
    scene.add(G);V8.fundir&&V8.fundir(G,false);V8.dentroAntigo[zona]={paredes,mesas,pecas:G.children.length};}
}
