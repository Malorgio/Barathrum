/* ---------- V8.89zzt — AS OUTRAS ÁGUAS ----------
   A linguagem do Fundo do Seixo levada a toda água em que se mergulha (docs/SUBMERSO.md), cada uma com o seu caráter:
   turfa na Lagoa da Revelação, salmoura no lago de Salmoura, azul fundo no fiorde, pedra fria no mar do norte, relva e alga no resto da costa.
   Só existe em volta de quem mergulha: a semente é do lugar, então a planta está sempre onde estava. Nada aqui barra: é planta, pedra de palmo e bicho. */
if(V8.submerso&&V8.submerso.vida){
  const S=V8.submerso,N=V8.nado,I=V8.ilha,{ss,mix,clamp,noise,rnd}=V8,hyp=Math.hypot,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),MAR=I.MAR,LG=V8.lagoa2;
  const g=S.fora=new THREE.Group();g.name='outras águas';g.userData.submerso=true;g.userData.keep=true;g.visible=false;scene.add(g);
  Object.assign(S.AGUA,{turfa:[[.42,.44,.20],[.044,.054,.024],.052],sal:[[.60,.73,.66],[.150,.205,.190],.040],fiorde:[[.20,.50,.62],[.010,.060,.098],.023],frio:[[.27,.60,.68],[.020,.112,.150],.028]});
  /* que água é esta */
  const tipo=S.tipoAgua=(x,z)=>{const a=LG&&LG.agua(x,z);if(a)return'turfa';if(I.noLago&&I.noLago(x,z)>0)return'sal';if(z<-2000&&I.fiorde&&I.fiorde(x,z)<40)return'fiorde';return z<-2600?'frio':'mar';};
  /* peça, quantos por casa de 12 m, fundura mínima e máxima, escala [de, até], cor, quanto ajunta em manchas */
  const FEITIO={
    mar:[['fita0',26,1.6,9,[.8,1.4],[1,1,1],.55],['fita1',22,1.6,9,[.8,1.4],[1,1,1],.55],['alta',2.6,3.4,14,[.7,1.1],[1,1,1],.66],['tufo0',6,2,18,[.9,1.7],[1,1,1],.5],['seixo0',7,.8,40,[.06,.34],[1,1,1],.4],['seixo1',5,.8,40,[.06,.5],[.9,.9,.9],.5],['estrela',.7,2,30,[.8,1.4],[1,.9,.8],0]],
    frio:[['tufo0',9,1.8,24,[1.0,2.0],[.8,.75,.7],.5],['tufo1',9,1.8,24,[.9,1.8],[1,.9,.9],.5],['alta',1.4,4,12,[.7,1.0],[.8,.75,.7],.68],['seixo0',13,.8,40,[.08,.55],[.85,.92,1],.35],['seixo2',7,.8,40,[.10,.8],[.75,.82,.9],.5],['ourico',2.2,2,30,[1,1.6],[1,1,1],.55],['estrela',.8,2,30,[.9,1.6],[.9,.6,.8],0]],
    fiorde:[['alta',6,3.4,18,[.95,1.35],[.85,.8,.7],.55],['tufo1',7,1.8,30,[1,2],[1,.9,.9],.5],['seixo0',12,.8,60,[.10,.6],[.60,.66,.74],.35],['seixo1',8,.8,60,[.12,.9],[.55,.60,.68],.5],['anemona0',1.4,3,40,[1,1.8],[1,.9,.9],.5],['ourico',1.6,3,40,[1,1.6],[1,1,1],.5]],
    turfa:[['alta',4.2,2.2,9,[.55,.9],[.55,.62,.42],.52],['fita0',14,1.3,5,[.6,1.0],[.62,.70,.45],.56],['galho',1.5,1.6,12,[.8,1.9],[1,1,1],.4],['seixo0',5,.8,20,[.06,.35],[.42,.38,.30],.4],['lodo',5,1.5,20,[.8,1.6],[1,1,1],.35]],
    sal:[['cristal',5,1.2,20,[.7,1.9],[1,1,1],.5],['seixo1',8,.8,20,[.05,.26],[1.9,1.85,1.75],.3],['galho',.45,1.6,20,[.8,1.4],[1.9,1.9,1.8],.3]]};
  const CASA=12,R=44,CAP={fita0:1500,fita1:1200,alta:260,tufo0:700,tufo1:600,seixo0:700,seixo1:500,seixo2:400,estrela:90,ourico:200,anemona0:120,galho:120,lodo:340,cristal:420},M={},casas=new Map();let cx=1e9,cz=1e9,tp='',suja=false;
  const o3=new THREE.Object3D(),cc=new THREE.Color();
  const pecas=()=>{if(M.ok)return;M.ok=1;S.pecasVivas();const r=rnd(551),GE=S.GE,F=S.ferro;
    {const m=F.Peca();const ramo=(p,d,l,e,n)=>{const q=p.clone().addScaledVector(d,l);F.haste(m,p,q,e,e*.68,[.045,.034,.020],[.075,.058,.034],0,0,5);if(n>0)for(let i=0;i<2;i++)ramo(p.clone().lerp(q,.55+.45*i),d.clone().add(V((r()-.5)*1.3,(r()-.2)*.8,(r()-.5)*1.3)).normalize(),l*(.52+r()*.25),e*.62,n-1);};ramo(V(-.7,.04,0),V(.95,.22,.1).normalize(),1.1,.075,3);GE.galho=m.faz();}
    {const m=F.Peca();for(let i=0;i<8;i++){const a=r()*6.28,d=r()*.2;F.lamina(m,Math.cos(a)*d,Math.sin(a)*d,r()*6.28,.10+r()*.16,.10+r()*.06,1.2,[.050,.048,.020],[.105,.100,.042],3,0,1.5,.8);}GE.lodo=m.faz();}
    /* cristal de sal: cubos de quina viva, uns crescidos nos outros */
    {const P=[],Nn=[],C=[],U=[],X=[];for(let i=0;i<13;i++){const e=.03+Math.pow(r(),2)*.13,b=new THREE.BoxGeometry(e,e,e);const a=r()*6.28,d=r()*.24;b.applyMatrix4(new THREE.Matrix4().compose(V(Math.cos(a)*d,e*.3,Math.sin(a)*d),new THREE.Quaternion().setFromEuler(new THREE.Euler(r()*.5,r()*3,r()*.5)),V(1,1,1)));const q=P.length/3,k=.34+r()*.16;P.push(...b.attributes.position.array);Nn.push(...b.attributes.normal.array);for(let j=0;j<24;j++){C.push(k,k*.97,k*.93);U.push(0,0);}for(const j of b.index.array)X.push(j+q);}
      const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(P,3));ge.setAttribute('normal',new THREE.Float32BufferAttribute(Nn,3));ge.setAttribute('color',new THREE.Float32BufferAttribute(C,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));ge.setIndex(X);GE.cristal=ge;}
    for(const k in CAP){const m=new THREE.InstancedMesh(GE[k],/seixo|cristal/.test(k)?S.matPedra():S.matPlanta(),CAP[k]);m.setColorAt(0,cc.setRGB(1,1,1));m.count=0;m.frustumCulled=false;m.receiveShadow=true;m.userData.keep=true;g.add(m);M[k]=m;}};
  const nivel=t=>t==='turfa'?LG.Y:MAR;
  const semeia=(i,j,t)=>{const r=rnd((i+4000)*7919+(j+4000)*104729+17),o=[],nv=nivel(t);for(const[k,n,a,b,[e0,e1],c,ju]of FEITIO[t]){const q=Math.floor(n)+(r()<n%1?1:0);for(let h=0;h<q;h++){const x=(i+r())*CASA,z=(j+r())*CASA,u=r(),w=r(),v=r();if(ju&&noise(x*.075+k.length*7,z*.075)*.7+noise(x*.21,z*.21+k.length)*.3<ju-.06+u*.12)continue;const y=groundH(x,z),f=nv-y;if(f<a||f>b)continue;if(t!=='turfa'&&t!=='sal'&&S.obraPerto&&S.obraPerto(x,z))continue;
        let s=mix(e0,e1,/seixo/.test(k)?w*w*w:w);const sy=k==='alta'?Math.min(s*1.25,(f-.5)/5.3)*(.8+v*.2):/seixo/.test(k)?s*(.5+v*.4):s;o.push([k,x,y-(k==='alta'?.05:0),z,u*6.28*7,s,sy,c[0]*(.8+v*.4),c[1]*(.8+v*.4),c[2]*(.8+v*.4)]);}}return o;};
  const enche=()=>{const n={};for(const k in CAP)n[k]=0;for(const q of casas.values())for(const p of q){const k=p[0],i=n[k];if(i>=CAP[k])continue;n[k]=i+1;o3.position.set(p[1],p[2],p[3]);o3.rotation.set(0,p[4],0);o3.scale.set(p[5],p[6],p[5]);o3.updateMatrix();M[k].setMatrixAt(i,o3.matrix);M[k].setColorAt(i,cc.setRGB(p[7],p[8],p[9]));}for(const k in CAP){M[k].count=n[k];M[k].visible=n[k]>0;M[k].instanceMatrix.needsUpdate=true;M[k].instanceColor.needsUpdate=true;}S.plantasFora=n;};
  /* o cardume daquela água anda por perto e muda de lugar quando fica para trás */
  const PX={mar:[['ar',{n:120,tam:.23,larg:1.7,alto:.9,v:1.5,bate:13,brilho:2.4,foge:3.6,fila:.6}],['bo',{n:9,tam:.3,larg:1.2,alto:.5,v:.6,bate:7,fila:4}]],frio:[['ba',{n:8,tam:.8,larg:1.3,alto:.5,v:.7,bate:4.5,foge:4.2,fila:2.4}],['ar',{n:90,tam:.24,larg:1.6,alto:.9,v:1.5,bate:13,brilho:2.4,foge:3.6,fila:.6}]],fiorde:[['ba',{n:12,tam:.95,larg:1.6,alto:.8,v:.7,bate:4.2,foge:4.2,fila:3}],['ar',{n:150,tam:.26,larg:2,alto:1.3,v:1.6,bate:13,brilho:2.4,foge:3.8,fila:.7}]],
    turfa:[['pe',{n:16,tam:.24,larg:1.1,alto:.5,v:.6,bate:7,fila:1.6}],['lu',{n:1,tam:1.05,larg:.1,alto:.1,v:.35,bate:3,foge:3.4,fila:0}]],sal:[['ar',{n:170,tam:.045,larg:1.3,alto:.9,v:.22,bate:16,foge:1.6,fila:1.2,rubro:1}]]};
  let peixes=[];const soltaPeixe=t=>{for(const c of peixes){g.remove(c.me);c.me.geometry.dispose();c.me.material.dispose();}peixes=[];const G=S.corpos();for(const[k,o]of PX[t]){const c=S.cardume(G[k],{s:77+k.length*13+t.length,f:1,dir:1,...o,nome:t+' '+k,c:[0,0,0],r:[7,.4,6],pai:g});c.longe=1;peixes.push(c);}};
  const acha=(c,x,z,nv)=>{for(let i=0;i<14;i++){const a=Math.random()*6.283,d=14+Math.random()*14,X=x+Math.cos(a)*d,Z=z+Math.sin(a)*d;let f=1e9;for(const[p,q]of[[0,0],[8,0],[-8,0],[0,7],[0,-7]])f=Math.min(f,nv-groundH(X+p,Z+q));if(f<2.4)continue;const y=nv-clamp(f*(.35+Math.random()*.35),1.2,9);c.c[0]=X;c.c[1]=y;c.c[2]=Z;c.u.uC.value.set(X,y,Z);c.me.geometry.boundingSphere.center.set(X,y,Z);c.longe=0;return true;}return false;};
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const on=!!N.sub&&!S.est.fundo&&player.zone==='vila';g.visible=on;if(!on){if(!N.sub&&casas.size){casas.clear();cx=1e9;}return;}
    if(!S.TX){S.pedeTx().catch(()=>{});return;}pecas();const x=player.pos.x,z=player.pos.z,t=tipo(x,z);if(t!==tp){tp=t;casas.clear();cx=1e9;soltaPeixe(t);}const nv=nivel(t);
    const i0=Math.floor(x/CASA),j0=Math.floor(z/CASA),q=Math.ceil(R/CASA);let feito=0,falta=0;
    for(let r=0;r<=q&&feito<2;r++)for(let j=-r;j<=r&&feito<2;j++)for(let i=-r;i<=r&&feito<2;i++){if(Math.max(Math.abs(i),Math.abs(j))!==r||hyp(i,j)*CASA>R+4)continue;const k=(i0+i)+','+(j0+j);if(casas.has(k))continue;casas.set(k,semeia(i0+i,j0+j,t));feito++;suja=true;}
    if(!feito&&suja){for(const k of casas.keys()){const[a,b]=k.split(',').map(Number);if(hyp(a-i0,b-j0)*CASA>R+20)casas.delete(k);}enche();suja=false;}
    for(const c of peixes)if(c.longe||hyp(c.c[0]-x,c.c[2]-z)>42){c.me.visible=acha(c,x,z,nv);}
    S.andaVida(dt,V(x,N.nivel-.2-N.d,z),peixes);};
}
