/* ---------- V8.89zzu — OS BARCOS QUE NÃO VOLTARAM ----------
   Um casco pequeno no fundo do fiorde de Hrafnvik e outro no lago de Salmoura, cada um com um achado (docs/SUBMERSO.md).
   Casco, colisão e câmera saem da mesma conta, como na Nau do Seixo. O lugar é achado pelo relevo e é sempre o mesmo. */
if(V8.submerso&&V8.submerso.tipoAgua&&V8.submerso.pau){
  const S=V8.submerso,N=V8.nado,{ss,mix,clamp,rnd}=V8,hyp=Math.hypot,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),MAR=V8.ilha.MAR,{tabua,roliço,corda}=S.pau;
  const L=3.6,H=1.05,boca=x=>1.12*Math.pow(Math.max(0,1-Math.pow(Math.abs(x)/L,2.4)),.75),fundo=x=>.42*Math.pow(Math.abs(x)/L,3),borda=x=>H+.34*Math.pow(Math.abs(x)/L,2.2),sec=t=>Math.pow(clamp(t,0,1),.42);
  const BARCOS=S.barcos=[
    {id:'faering',tipo:'fiorde',perto:'hrafnvik',f:[6,22],g:.7,tomba:.36,t:'bau',s:.58,lume:58,fala:'Rede, anzol e a parte de alguém, bem amarrada.'},
    {id:'saveiro',tipo:'sal',perto:'salmouraCais',f:[3.4,9],g:2.2,tomba:-.22,t:'corpo',s:.50,lume:44,fala:'O sal guardou o rosto dele. Melhor não olhar outra vez.'}];
  /* do porto para fora: o primeiro fundo largo, liso e da fundura certa */
  const acha=q=>{const p=PLACES.find(k=>k.id===q.perto);if(!p)return null;for(let r=20;r<900;r+=14)for(let i=0,n=Math.max(8,r*.4|0);i<n;i++){const a=i/n*6.2832+r,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;let mn=1e9,mx=-1e9,ok=true;for(const[u,v]of[[0,0],[5,0],[-5,0],[0,5],[0,-5]]){const f=MAR-groundH(x+u,z+v);mn=Math.min(mn,f);mx=Math.max(mx,f);if(mn<q.f[0]||mx>q.f[1]||mx-mn>1.5){ok=false;break;}}if(ok&&S.tipoAgua(x,z)===q.tipo&&(q.tipo!=='fiorde'||V8.ilha.fiorde(x,z)<-12)&&pisoH(x,z)<MAR-.5/* sem cais por cima; o piso de quem nada fica 1,6 m abaixo da tona */&&hyp(x-S.F.x,z-S.F.z)>700)return[x,z];}return null;};
  const ergue=q=>{const p=acha(q);q.feito=1;if(!p)return;const[x,z]=p,r=rnd(q.lume*31+5),g=q.g_=new THREE.Group();q.x=x;q.z=z;const y=groundH(x,z),e=2.2,nx=(groundH(x-e,z)-groundH(x+e,z))/(2*e),nz=(groundH(x,z-e)-groundH(x,z+e))/(2*e);
    g.position.set(x,y-.30,z);g.quaternion.setFromUnitVectors(V(0,1,0),V(nx,1,nz).normalize()).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(q.tomba,q.g,.05,'YXZ')));g.userData.keep=true;g.userData.submerso=true;g.updateMatrix();const inv=g.matrix.clone().invert(),M=S.Malha();
    const pt=(u,t,l)=>V(u,mix(fundo(u),borda(u),t),l*boca(u)*sec(t)),nr=(u,t,l)=>{const a=pt(clamp(u-.15,-L+.02,L-.02),t,l),b=pt(clamp(u+.15,-L+.02,L-.02),t,l),c=pt(u,Math.max(.01,t-.06),l),d=pt(u,Math.min(1,t+.06),l),n=b.sub(a).cross(d.sub(c));if(n.lengthSq()<1e-9)n.set(0,0,l);if(n.z*l<0)n.multiplyScalar(-1);return n.normalize();};
    /* trincado, sete fiadas de cada lado, com a borda comida num trecho */
    for(const l of[-1,1])for(let f=0;f<7;f++){const t=(f+.55)/7,Q=[],D=[];for(let i=0;i<=16;i++){const u=mix(-L+.04,L-.04,i/16),d=nr(u,t,l);Q.push(pt(u,t,l).addScaledVector(d,.012*(f%2)));D.push(d);}tabua(M,Q,D,.30*(1+.9*(1-t)*(1-t)),.055,.72+.28*t,.65+.35*t,r(),r()*.5);}
    for(let i=0;i<9;i++){const u=mix(-L+.7,L-.7,i/8);for(const l of[-1,1]){const Q=[],D=[];for(let j=0;j<=5;j++){const t=.03+j/5*.95,d=nr(u,t,l);Q.push(pt(u,t,l).addScaledVector(d,-.06));D.push(d);}tabua(M,Q,D,.10,.09,.6,.6,.4,r()*.5);}}
    {const Q=[],D=[];for(let i=0;i<=14;i++){const u=mix(-L,L,i/14);Q.push(V(u,fundo(u)-.05,0));D.push(V(0,1,0));}tabua(M,Q,D,.16,.18,.7,.7,.3);}for(const s of[-1,1])roliço(M,V(s*L,fundo(L)-.1,0),V(s*(L+.16),borda(L)+.45,0),.075,.05,7,3,1,.8);
    q.bancos=[-1.55,1.35];for(const u of q.bancos)tabua(M,[V(u,.74,-boca(u)*.9),V(u,.74,0),V(u,.74,boca(u)*.9)],[V(0,1,0),V(0,1,0),V(0,1,0)],.26,.05,1,.9,.6);
    roliço(M,V(2.1,.95,-.5),V(-1.6,.55,2.2),.05,.035,7,5,1,.9,.03);corda(M,V(L,borda(L),0),V(L+2.4,-.02,1.3),.02,.12);
    const m=new THREE.Mesh(M.faz(),S.materia('madeira',{dois:1}));S.pecas.length;m.castShadow=m.receiveShadow=true;m.userData.keep=true;g.add(m);S.fora.add(g);
    /* a conta: casca fina, bancos e o vão aberto por cima */
    const v=V(),cap=(p,a,b,r)=>{const d=b.clone().sub(a),t=clamp(p.clone().sub(a).dot(d)/d.lengthSq(),0,1);return p.distanceTo(a.addScaledVector(d,t))-r;};
    const conta=q.conta=(a,Y,b)=>{const[X,Z]=S.mapa(a,b);if(hyp(X-x,Z-z)>6)return 3;v.set(X,Y+MAR,Z).applyMatrix4(inv);const h=borda(v.x),f=fundo(v.x),t=(v.y-f)/(h-f),al=Math.abs(v.z),w=boca(v.x)*sec(t);let d;
      if(Math.abs(v.x)>L)d=hyp(Math.abs(v.x)-L,Math.max(0,al-.05),Math.max(0,v.y-h-.3,f-v.y))-.05;else if(v.y>h)d=hyp(v.y-h,Math.max(0,Math.abs(al-boca(v.x))-.04))-.02;else if(v.y<f)d=hyp(f-v.y,Math.max(0,al-.12))*.9-.06;else d=Math.min(Math.abs(al-w)*(t<.35?.62:.92),(v.y-f)+al*.0+ (al<.5?0:9))-.05;
      for(const u of q.bancos)d=Math.min(d,hyp(Math.max(0,Math.abs(v.x-u)-.12),Math.max(0,Math.abs(v.y-.74)-.02),Math.max(0,al-boca(u)*.86))-.02);return d;};
    S.contas.push(conta);
    /* o achado, no fundo do casco */
    const A=V8.achados;if(A&&A.TIPO){const T=A.TIPO[q.t],K={m:[],p:[],f:[],b:[],c:[],o:[],t:[],M:[],F:[]},b=new THREE.Group();T.obra(K,rnd(q.lume*7+3),false);q.eixo=T.eixo;if(T.eixo){const p=q.tampa=new THREE.Group();p.position.set(0,T.eixo[0],T.eixo[1]);b.add(p);for(const k of['M','F'])if(K[k].length){const o=V8.junta(K[k],A.MT[k.toLowerCase()],'submerso');o.position.set(0,-T.eixo[0],-T.eixo[1]);p.add(o);}}for(const k in K)if(k!=='M'&&k!=='F'&&k!=='t'&&K[k].length)b.add(V8.junta(K[k],A.MT[k],'submerso'));
      b.position.set(-.1,.33,0);b.rotation.y=q.t==='corpo'?1.57:0;b.scale.setScalar(.9);g.add(b);g.updateMatrixWorld(true);const c=V(-.1,.43,0).applyMatrix4(g.matrix);q.X=c.x;q.Z=c.z;q.y=c.y-MAR;
      if(T.eixo)S.contas.push((a,Y,b)=>{const[X,Z]=S.mapa(a,b);return hyp(Math.max(0,Math.abs(X-c.x)-.12),Math.max(0,Math.abs(Y+MAR-c.y-.1)-.06),Math.max(0,Math.abs(Z-c.z)-.12))-.30;});
      S.novoBau(q,T);}
  };
  S.pertoBarco=()=>{for(const q of BARCOS)if(q.conta&&hyp(q.x-player.pos.x,q.z-player.pos.z)<12)return S.local(player.pos.x,player.pos.z);return null;};
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if(!N.sub||S.est.fundo||player.zone!=='vila'||!S.TX)return;const t=S.tipoAgua(player.pos.x,player.pos.z);for(const q of BARCOS){if(!q.feito&&q.tipo===t){ergue(q);return;}if(q.g_)q.g_.visible=hyp(q.x-player.pos.x,q.z-player.pos.z)<70;if(q.sobe&&q.tampa){q.tampa.rotation.x=Math.max(q.eixo[2],q.tampa.rotation.x-dt*.9);if(q.tampa.rotation.x<=q.eixo[2])q.sobe=0;}}};
}
