/* ---------- V8.89zk — DERRADEIRA: O PADRE QUE CHEGOU ----------
   Fase 4. Padre Remígio (falas e rotina em 88n) chegou vivo, por vontade própria, e a cidade ainda não confia nele: não tem casa, não tem banco
   e não chega ao altar. Aqui, o canto dele no fundo da nave, e a ordem dos moradores tardios no save. */
if(V8.derradeira&&V8.derradeira.nasce&&V8.derradeira.segura){
  const D=V8.derradeira,{casa,cor,em,LINHO,LAESC,MATS}=V8.derKit,PI=Math.PI,IG=D.IG;
  if(!D.nasce('remigio'))console.warn('Derradeira sem o padre');
  /* o save guarda morador morto pelo número de ordem. Num save anterior a estes dois, o número deles era de outro: não vale */
  {const _p=V8.paraSave;V8.paraSave=(...a)=>({..._p(...a),tarde:villagers.filter(v=>v.tarde).length});
   const _a=applySave;applySave=function(d){if(d&&Array.isArray(d.deadVillagers)){const n=villagers.findIndex(v=>v.tarde)+(+(d.v8&&d.v8.tarde)||0),m=villagers.filter(v=>v.tarde).length+villagers.findIndex(v=>v.tarde);d={...d,deadVillagers:d.deadVillagers.filter(i=>i<n||i>=m)};}return _a(d);};}
  /* encostado na parede do lado, atrás do último banco: z sai da parede para o meio da nave */
  const u=IG.u-22.6,v=IG.v+IG.hv-1.3,[cx,cz]=D.mundo(u,v),[px,pz]=D.mundo(u,v-1),fx=px-cx,fz=pz-cz,rx=fz,rz=-fx,k=casa(3);k.cor=cor;
  k.mesa(0,.42,1.15,.56);k.mocho(.1,1.0);k.arca(-1.35,.36);k.vela(.42,.76,.30,.11);k.fofo(-1.35,.60,.36,.62,.12,.36,LAESC,.05);
  /* o livro aberto: duas folhas que sobem do meio, sobre a capa */
  k.L.l.push([cor(new THREE.BoxGeometry(.46,.02,.30),[.06,.035,.022]),em(-.12,.773,.44,.12),1]);for(const s of[-1,1]){const g=new THREE.PlaneGeometry(.21,.27,8,1).rotateX(-PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=(p.getX(i)*s+.105)/.21;p.setY(i,.012+Math.sin(Math.min(1,t*1.25)*PI)*.022);}g.computeVertexNormals();k.L.l.push([cor(g,[.40,.35,.25]),em(-.12+s*.107*Math.cos(.12),.784,.44-s*.107*Math.sin(.12),.12),1]);}
  /* a espada embrulhada, em pé contra a parede: pano justo, guarda marcada por baixo, três voltas de corda */
  {const M=em(1.02,0,.20,.2,-.11,.05),add=(g,c,y,q)=>k.L[q].push([cor(g,c),M.clone().multiply(em(0,y,0)),1]);const g=new THREE.CylinderGeometry(.052,.040,1.22,12,16),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),n=1+.10*Math.sin(a*3+p.getY(i)*9);p.setX(i,p.getX(i)*n*1.15);p.setZ(i,p.getZ(i)*n*.7);}g.computeVertexNormals();
   add(g,LINHO,.63,'p');add(new THREE.CapsuleGeometry(.036,.25,4,10).rotateZ(PI/2),LINHO,1.12,'p');add(new THREE.CapsuleGeometry(.034,.16,4,10),LINHO,1.27,'p');for(const y of[.30,.72,1.07])for(let i=0;i<3;i++)add(new THREE.TorusGeometry(.058,.007,5,18).rotateX(PI/2).scale(1.1,1,.75),[.20,.14,.078],y+i*.015,'l');k.col.push([1.02,.2,.16,.16]);}
  const g=new THREE.Group();g.position.set(cx,D.K.LAJE+D.DH,cz);g.rotation.y=Math.atan2(fx,fz);g.userData.keep=true;g.name='der_padre';for(const[n,m]of MATS())if(k.L[n].length)g.add(V8.junta(k.L[n],m,'derMoveis',n==='m'||n==='p'));g.visible=false;scene.add(g);V8.derMoveis.push({g,x:cx,z:cz});
  D.segura(k,cx,cz,rx,rz,fx,fz,2.2,1.6);D.padre={W:(a,b)=>[cx+rx*a+fx*b,cz+rz*a+fz*b],k};
  const[ix,iz]=D.padre.W(-.1,1.35);addInteract('vila',ix,iz,1.6,'Olhar o canto do padre',()=>showDialogue('O canto do padre','O livro é de portaria, não de reza: hora, nome, quem abriu. A última página ainda está em branco e já tem a data de hoje. Encostada na parede, uma espada embrulhada em pano limpo. Ninguém mexeu no nó.'));
}
