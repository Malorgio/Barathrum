/* ---------- V8.29 — O LUGAR DE ST. CUTHBERT EM ALDERMERE ----------
   A igreja da primeira vila saiu daqui em 25/12, a pedido de Felipe: não pode ficar por cima da Aldermere nova, que tem catedral própria
   (89zh). O interior dela vive agora na Santa Caução, longe daqui (89zwa). Este arquivo só limpa o terreno e arruma os pontos fixos. */
{
  const hyp=Math.hypot,Z0=-28.5,X=u=>u,Zv=v=>Z0-v,ESC={u0:9.5,u1:11.5,v0:32.5,v1:36};
  /* ---- tirar o que estava ali: capela de caixa, fachada, torres, barricadas, cerco, velas ---- */
  {const vivos=new Set((typeof villagers!=='undefined'?villagers:[]).map(v=>v.g)),fora=o=>{const p=o.position;return!(p.x>-17&&p.x<17&&p.z>-61&&p.z<-30.4)&&!(hyp(p.x-7,p.z+34)<3&&false);};
    for(const o of[...scene.children]){if(o.userData.keep||vivos.has(o)||o===camera||o.isDirectionalLight||o.isHemisphereLight||o.isAmbientLight)continue;if(!(o.isMesh||o.isGroup||o.isPointLight||o.isPoints))continue;if(fora(o))continue;scene.remove(o);}
    for(let i=obstacles.length-1;i>=0;i--){const b=obstacles[i];if(b.x>-17&&b.x<17&&b.z>-61&&b.z<-37)obstacles.splice(i,1);}
    const k=HOSTILE_ZONES.findIndex(z=>z.id==='catedralFora');if(k>=0)HOSTILE_ZONES.splice(k,1);
    const pl=PLACES.find(p=>p.id==='catedral');if(pl){pl.name='a Igreja de St. Cuthbert';pl.x=0;pl.z=-44;pl.r=30;}}
  const CONT=[[-4.6,-.6],[4.6,-.6],[4.6,8],[9.1,8],[9.1,29.6],[13.6,29.6],[13.6,38.6],[5.6,38.6],[5.6,46],[4,50],[0,51.6],[-4,50],[-5.6,46],[-5.6,38.6],[-13.6,38.6],[-13.6,29.6],[-9.1,29.6],[-9.1,8],[-4.6,8]].map(([u,v])=>[X(u),Zv(v)]);
  const dentroC=(x,z)=>{let o=false;for(let i=0,j=CONT.length-1;i<CONT.length;j=i++){const a=CONT[i],b=CONT[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])o=!o;}return o;};
  const distC=(x,z)=>{let m=1e9;for(let i=0;i<CONT.length;i++){const[a,b]=CONT[i],[c,d]=CONT[(i+1)%CONT.length],dx=c-a,dz=d-b,t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));m=Math.min(m,hyp(x-a-dx*t,z-b-dz*t));}return dentroC(x,z)?-m:m;};
  const dentroI=(u,v)=>Math.abs(u)<3.15&&v>.85&&v<7.15||Math.abs(u)<1.75&&v>=7.1&&v<=8.45||Math.abs(u)<1.12&&v>-.45&&v<=.9||Math.abs(u)<4.3&&v>8&&v<30.8||Math.abs(u)<7.6&&v>8.4&&v<30.8||Math.abs(u)<12.2&&v>=30.8&&v<37.2||Math.abs(u)<4.3&&v>=30&&v<46||v>=46&&hyp(u,v-46)<4.4;
  const _ta=terrainAt;terrainAt=function(zone,x,z){if(zone==='vila'&&dentroI(x,Z0-z))return{name:'lajes de St. Cuthbert',speed:1,stam:1,noise:1.35,shelter:true,casa:true};return _ta(zone,x,z);};
  /* o que era da catedral antiga e da capela velha, e a descida à cripta que vem para a escada */
  for(let i=interactables.length-1;i>=0;i--){const it=interactables[i];if(it.zone!=='vila'||distC(it.x,it.z)>2.5)continue;if(/cripta/i.test(it.label)){it.x=X((ESC.u0+ESC.u1)/2);it.z=Zv(ESC.v0+.6);it.r=1.8;it.label='Descer à cripta';continue;}
    if(/catedral|vitral|barricad|capela/i.test(it.label))interactables.splice(i,1);}
  /* velas votivas: três bandejas de areia ao pé dos degraus do presbitério, onde a Benzedeira manda acender */
  {const VT=[[-2.6,37.1],[2.6,37.1],[-3.4,33.4]];let k=0;for(const it of interactables)if(it.zone==='vila'&&it.label==='Acender a vela'&&k<3){const[u,v]=VT[k++];it.x=X(u);it.z=Zv(v);it.r=1.8;}}
  /* caixa das esmolas no pé da torre, ao lado da porta: carvalho com cintas de ferro e fenda */
  {const u=2.4,v=1.6;
    for(const it of interactables)if(it.zone==='vila'&&/^Doar 30/.test(it.label)&&hyp(it.x-3.2,it.z+31)<.5){it.x=X(u);it.z=Zv(v)-.5;it.r=1.6;it.label='Doar 30 Lume na caixa das esmolas';}}
  /* archote no suporte da parede da torre: o que se pega ao entrar */
  {const u=3.05,v=4;
    for(const it of interactables)if(it.zone==='vila'&&it.label==='Pegar tocha'&&hyp(it.x-2,it.z+31)<.5){it.x=X(u-.5);it.z=Zv(v);}}
  /* a Benzedeira atende no posto dela, no adro */
  for(const it of interactables)if(it.zone==='vila'&&/^Benzedeira:/.test(it.label)){it.x=-6.5;it.z=-25.5;}
  /* recuo livre: 3 m em volta da igreja, e o chão das casas que se afastaram dela */
  const casasNovas=CASAS.filter(c=>/^(padaria|sobrado|sineiro)$/.test(c.id)).map(c=>[c.x,c.z,hyp(c.w,c.d)/2+1.6]);
  const livrar=(x,z)=>distC(x,z)<3||casasNovas.some(([cx,cz,r])=>hyp(x-cx,z-cz)<r);
  /* pedra solta, laje e ruína que caíram a menos de 4 m das paredes saem (a igreja já é a pedra do lugar) */
  {const vivos=new Set((typeof villagers!=='undefined'?villagers:[]).map(v=>v.g)),sp=new THREE.Sphere(),out=[];
    for(const o of scene.children){if(o.userData.keep||vivos.has(o)||o===camera||o.isLight||!(o.isMesh||o.isGroup))continue;const p=o.position;if(distC(p.x,p.z)>=4)continue;
      if(o.isMesh){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();sp.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld);if(sp.radius>14)continue;}out.push(o);}
    for(const o of out)scene.remove(o);
    for(let i=obstacles.length-1;i>=0;i--){const b=obstacles[i];if(b.x!=null&&distC(b.x,b.z)<3.5&&distC(b.x,b.z)>-60)obstacles.splice(i,1);}}
  {const m4=new THREE.Matrix4(),p=new THREE.Vector3(),z0=new THREE.Matrix4().makeScale(0,0,0);
    scene.traverse(o=>{if(!o.isInstancedMesh||!/^(troncos|folhas|rocha|trigo|couve|marcos)$/.test(o.userData.tag))return;let mx=false;for(let k=0;k<o.count;k++){o.getMatrixAt(k,m4);p.setFromMatrixPosition(m4).applyMatrix4(o.matrixWorld);if(livrar(p.x,p.z)){o.setMatrixAt(k,z0);mx=true;}}if(mx){o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere&&o.computeBoundingSphere();}});}
   const _toca=V8.tocaSino;V8.tocaSino=function(x,z,forte=1){if(Math.hypot(x,z+42)<14&&player.zone==='vila'){V8.sinoT=Math.max(V8.sinoT||0,22*forte);const bx=0,bz=Zv(4),d=Math.hypot(player.pos.x-bx,player.pos.z-bz);
      if(d<220&&V8.som('sinoIgreja',bx,bz,{v:1.0*forte,ref:30,max:230,prio:3})){if(d>18)V8.ouve&&V8.ouve('o sino de St. Cuthbert, '+(d>70?'longe':'perto'),bx,bz);return;}}return _toca(x,z,forte);};
}
