/* ---------- O MATO DO CAÇADOR: RISCOS NA CASCA, LAÇOS E SINO DE FIO ----------
   Mata fechada em qualquer canto da ilha, dada pelo território (89zyb). As árvores são as da ilha (89y): aqui só o que o homem pôs.
   Quem mora aqui está em 88yb. Riscos, laço e sino saem da prévia (previas/inimigos/cacador/cena.js). */
{
  let X=1e7,Z=1e7;const H=Math.hypot,PI=Math.PI,W3=(x,y,z)=>new THREE.Vector3(x,y,z),I=V8.ilha;
  /* rumo da estrada: desce a distância até ela */
  let rx=0,rz=1;const rumo=()=>{let x=X,z=Z;for(let i=0;i<30&&I.trilha(x,z)[0]>1;i++){let m=1e9,a=0;for(let k=0;k<24;k++){const q=k/24*2*PI,d=I.trilha(x+Math.sin(q)*4,z+Math.cos(q)*4)[0];if(d<m){m=d;a=q;}}x+=Math.sin(a)*2;z+=Math.cos(a)*2;}const l=H(x-X,z-Z)||1;rx=(x-X)/l;rz=(z-Z)/l;if(!rx&&!rz)rz=1;};
  /* f = para a estrada, l = para o lado */
  const ponto=(f,l)=>({x:X+rx*f+rz*l,z:Z+rz*f-rx*l});
  const M=V8.mato={X,Z,R:30,rx,rz,ponto,lacos:[],sinos:[],arv:[],riscos:[]};
  /* troncos de verdade, do que segura o passo: pedra, toco e tronco caído têm outro raio */
  M.troncos=(R=62)=>M.arv=V8.mataPerto(X,Z,R).filter(o=>o.r<.476);
  /* muda de mata: o território (89zyb) escolhe onde; laços, sinos e riscos são refeitos nas árvores de lá */
  M.conta=(x,z,R=62)=>V8.mataPerto(x,z,R).filter(o=>o.r<.476).length;
  M.poe=(x,z)=>{M.tira();X=M.X=x;Z=M.Z=z;rumo();M.rx=rx;M.rz=rz;};
  M.tira=()=>{if(M.g){if(M.g.parent)M.g.parent.remove(M.g);M.g.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose();}});M.g=null;}for(const k of['lacos','sinos','riscos'])M[k].length=0;M.arv=[];X=M.X=Z=M.Z=1e7;};
  M.monta=raiz=>{const g=M.g=new THREE.Group(),A=M.troncos(),crina=new THREE.MeshStandardMaterial({color:0x8a7a58,roughness:.9}),claro=new THREE.MeshStandardMaterial({color:0x8a6a44,roughness:.8}),vara=new THREE.MeshStandardMaterial({color:0x3d3022,roughness:.95}),ferro=new THREE.MeshStandardMaterial({color:0x5a4a34,roughness:.55,metalness:.6});
    const fio=(P,r,m,n=24,pai=g)=>{const h=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p=>W3(...p))),n,r,5),m);h.castShadow=r>.006;h.receiveShadow=true;pai.add(h);return h;},c=groundH,vago=(x,z,r)=>!A.some(o=>H(o.x-x,o.z-z)<o.r+r);
    /* o lugar pedido pode cair numa árvore: anda em volta até achar chão livre */
    const livre=(f,l,r)=>{for(let k=0;k<60;k++){const a=k*2.4,d=k*.16,p=ponto(f+Math.sin(a)*d,l+Math.cos(a)*d);if(vago(p.x,p.z,r))return p;}return ponto(f,l);};
    /* laço: vara vergada, gatilho e argola de crina. Pega quem pisa na argola */
    for(const[f,l,a]of[[13,-3,.4],[9,7,2.2],[-2,-10,3.9],[4,13,5.1]]){const p=livre(f,l,1),q=new THREE.Group(),y=c(p.x,p.z),s=Math.sin(a),k=Math.cos(a),h=(x,z)=>c(p.x+x*k+z*s,p.z-x*s+z*k)-y;q.position.set(p.x,y,p.z);q.rotation.y=a;g.add(q);
      fio([[.75,h(.75,.15)-.05,.15],[.66,.85,.12],[.36,1.12,.05],[.03,.86,0]],.011,vara,24,q);const arma=new THREE.Group();q.add(arma);fio([[.03,.86,0],[0,.40,0],[0,.30,0]],.0022,crina,12,arma);const L=[];for(let i=0;i<=20;i++){const w=i/20*2*PI;L.push([Math.sin(w)*.085,.215+Math.cos(w)*.085,0]);}fio(L,.0024,crina,30,arma);
      for(const e of[-1,1])fio([[e*.13,-.06,0],[e*.125,.36,.01]],.010,vara,4,q);fio([[-.15,.335,0],[.15,.345,0]],.008,vara,4,q);M.lacos.push({x:p.x,z:p.z,armado:true,arma});}
    /* sino de fio, à altura da canela, atravessado no rumo de quem vem da estrada */
    for(const[f,l,m]of[[19,1,2.2],[15,-12,1.9]]){const p=livre(f,l,.8),a={x:p.x+rz*m,z:p.z-rx*m},b={x:p.x-rz*m,z:p.z+rx*m},ya=c(a.x,a.z)+.32,yb=c(b.x,b.z)+.34;fio([[a.x-X,ya,a.z-Z],[p.x-X,Math.max((ya+yb)/2-.03,c(p.x,p.z)+.14),p.z-Z],[b.x-X,yb,b.z-Z]],.0024,crina);for(const[q,y]of[[a,ya],[b,yb]])fio([[q.x-X,y-.5,q.z-Z],[q.x-X,y+.18,q.z-Z]],.018,vara,4);
      const P=[[.004,0],[.013,-.004],[.019,-.020],[.024,-.044],[.032,-.056],[.029,-.056],[.020,-.040]].map(q=>new THREE.Vector2(...q)),h=new THREE.Mesh(new THREE.LatheGeometry(P,14),ferro);h.position.set(b.x-X+rz*.35,yb-.012,b.z-Z-rx*.35);g.add(h);M.sinos.push({a,b,h,t:9});}
    /* três riscos de faca na casca, virados para fora: aqui tem dono */
    const S=[];for(const[f,l]of[[25,2],[20,-17],[17,19]]){const p=ponto(f,l),o=A.filter(o=>!S.includes(o)).sort((a,b)=>H(a.x-p.x,a.z-p.z)-H(b.x-p.x,b.z-p.z))[0];if(!o)continue;S.push(o);M.riscos.push({x:o.x+rx*(o.r*1.3+.4),z:o.z+rz*(o.r*1.3+.4),o,claro});}
    for(const h of g.children)if(h.isGroup){h.position.x-=X;h.position.z-=Z;}g.position.set(X,0,Z);g.traverse(o=>{o.userData.keep=true;});raiz.add(g);return g;};
  /* a casca de verdade: a árvore é desenhada em lote, e a grossura muda com a espécie. Acha o lote pela posição e mede na malha.
     Chamado de tempos em tempos, porque o lote só existe depois que a mata em volta é desenhada; as riscas entram quando a casca delas aparece */
  M.casca=()=>{const falta=M.arv.filter(o=>!o.c);if(!falta.length&&M.riscos.every(r=>r.feito))return 0;const id=(x,z)=>Math.round(x*20)+','+Math.round(z*20),Q=new Map();for(const o of falta)Q.set(id(o.x,o.z),o);for(const r of M.riscos)if(!r.feito)Q.set(id(r.o.x,r.o.z),r.o);
    const m=new THREE.Matrix4(),L=[];scene.traverse(h=>{const n=h.isInstancedMesh&&h.geometry.attributes.position.count;if(n===72||n===24)L.push([h,n===72?9:6]);});
    for(const[h,na]of L){const p=h.geometry.attributes.position,R=j=>{let x=0,z=0;for(let i=0;i<na-1;i++){x+=p.getX(j*na+i);z+=p.getZ(j*na+i);}x/=na-1;z/=na-1;return[p.getY(j*na),H(p.getX(j*na)-x,p.getZ(j*na)-z)];},[y0,r0]=R(0),[y1,r1]=R(1),rr=r0+(r1-r0)*Math.min(1,(1.4-y0)/(y1-y0));
      for(let i=0;i<h.count;i++){h.getMatrixAt(i,m);const e=m.elements,o=Q.get(id(e[12],e[14]));if(!o)continue;o.c=rr*H(e[0],e[2]);const s=M.riscos.find(r=>r.o===o&&!r.feito);if(s)risca(s,h,m);}}
    return M.arv.filter(o=>!o.c).length;};
  const risca=(s,h,m)=>{const t=new THREE.Mesh(h.geometry,new THREE.MeshBasicMaterial({side:THREE.DoubleSide})),ray=new THREE.Raycaster(),y0=groundH(s.o.x,s.o.z);t.matrixWorld.copy(m);
    for(const[y,g,w]of[[1.53,.16,.15],[1.47,.20,.18],[1.41,.14,.14]]){ray.set(new THREE.Vector3(s.o.x+rx*3,y0+y,s.o.z+rz*3),new THREE.Vector3(-rx,0,-rz));const c=ray.intersectObject(t,false)[0];if(!c)continue;const n=c.face.normal.clone().transformDirection(m);if(n.x*rx+n.z*rz<0)n.negate();
      const b=new THREE.Mesh(new THREE.BoxGeometry(w*.75,.011,.014),s.claro);b.position.set(c.point.x-X,c.point.y,c.point.z-Z);b.rotation.set(0,Math.atan2(n.x,n.z),g,'YXZ');b.userData.keep=true;b.receiveShadow=true;M.g.add(b);s.x=c.point.x+rx*.4;s.z=c.point.z+rz*.4;s.feito=1;}t.material.dispose();};
  /* corta a linha de a até b? devolve onde (0..1) */
  M.barra=(ax,az,bx,bz,f=0)=>{let m=2;const dx=bx-ax,dz=bz-az,l2=dx*dx+dz*dz||1;for(const o of M.arv){const r=(o.c||o.r*.95)*.96+f,u=((o.x-ax)*dx+(o.z-az)*dz)/l2;if(u<=0||u>=1)continue;const d=H(ax+dx*u-o.x,az+dz*u-o.z);if(d<r){const t=u-Math.sqrt(r*r-d*d)/Math.sqrt(l2);if(t<m)m=t;}}return m;};
}
