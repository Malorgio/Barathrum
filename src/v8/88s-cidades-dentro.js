/* ---------- V8.88s — AS CASAS DE QUEM MORA, POR DENTRO, NAS CIDADES ----------
   Ferrugal, Aurelia, Derradeira e Ukhumar abriam só os prédios da história. Agora a casa de cada
   morador também abre (marcada em 16c, 16e, 16g e 16i; parede com vão em 88g, 88j, 88m e 88p, que
   também acendem a luz de dentro). Aqui: cama, mesa e banco, baú e prateleira, que seguram
   o passo, e quem mora ali aparece em casa quando a rotina recolheu e você entra, e conversa.
   A porta abre de dia e tranca no sino da noite, como na vila (88f); de dentro, destranca e sai. */
{
  const hyp=Math.hypot,pano=new THREE.MeshStandardMaterial({color:0x5a4c3c,map:texCloth,roughness:1}),barroM=new THREE.MeshStandardMaterial({color:0x7a5a42,roughness:.95}),ferroM=new THREE.MeshStandardMaterial({color:0x2c2a28,roughness:.6,metalness:.5});
  const Q=[];V8.cidadesDentro=Q;let aqui=null;V8.casaCidadeAqui=()=>aqui;
  for(const[fl,C]of[['fer',V8.ferrugal],['sel',V8.aurelia],['der',V8.derradeira],['ukh',V8.ukhumar]]){if(!C)continue;
    const L={m:[],d:[],p:[],b:[]};
    for(const c of C.CASAS){if(!c.morada||!c.porta)continue;
      const[cx,cz]=C.mundo(c.u,c.v);let fx=c.porta.x-cx,fz=c.porta.z-cz;const l=hyp(fx,fz);fx/=l;fz/=l;const rx=fz,rz=-fx,ry=Math.atan2(fx,fz);
      /* meia largura (sh) e meia profundidade (fh) do lado de dentro da parede */
      let fh,sh;if(c.ih){fh=(c.du!==0?c.ih[0]:c.ih[1])-.2;sh=(c.du!==0?c.ih[1]:c.ih[0])-.2;}
      else if(c.hu!==undefined){fh=(c.du!==0?c.hu:c.hv)-.3;sh=(c.du!==0?c.hv:c.hu)-.3;}else{fh=c.d/2-.3;sh=c.w/2-.3;}
      const y0=pisoH(cx,cz),W=(a,b)=>[cx+rx*a+fx*b,cz+rz*a+fz*b],M=(a,y,b,r=0)=>{const[x,z]=W(a,b);return new THREE.Matrix4().makeRotationY(ry+r).setPosition(x,y0+y,z);},B=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
      const col=[],MB=V8.mobilia&&V8.mobilia[fl]&&V8.mobilia[fl](c,{cx,cz,ry,y0,sh,fh});if(MB)col.push(...MB.col);/* mobília própria da cidade (88r2) */
      let ma,mb,ca,cb,ba,bb;if(!MB){
      /* cama no canto do fundo, à esquerda de quem entra */
      ca=-sh+.62;cb=-fh+1.08;L.d.push([B(1.1,.42,2.05),M(ca,.21,cb),.8]);L.p.push([B(1.0,.12,1.55),M(ca,.48,cb+.2),1],[B(.8,.14,.35),M(ca,.5,cb-.78),1.2]);col.push([ca,cb,.55,1.02]);
      /* mesa e banco, do lado direito */
      ma=Math.min(sh*.42,sh-1.1);mb=-fh*.08;L.m.push([B(1.4,.08,.8),M(ma,.76,mb),.9]);for(const s of[-1,1])for(const t of[-1,1])L.m.push([B(.08,.72,.08),M(ma+s*.6,.36,mb+t*.32),.8]);
      L.d.push([B(1.0,.08,.3),M(ma,.44,mb+.72),.8],[B(.08,.42,.26),M(ma-.42,.21,mb+.72),.8],[B(.08,.42,.26),M(ma+.42,.21,mb+.72),.8]);col.push([ma,mb+.18,.72,.62]);
      L.b.push([new THREE.CylinderGeometry(.1,.08,.12,10),M(ma-.3,.86,mb),1],[new THREE.CylinderGeometry(.06,.07,.22,8),M(ma+.25,.91,mb-.1),1.1]);
      /* baú no canto do fundo, à direita; prateleira na parede do fundo */
      ba=sh-.5;bb=-fh+.38;L.d.push([B(.9,.52,.55),M(ba,.26,bb),.7],[B(.94,.08,.59),M(ba,.55,bb),.9]);col.push([ba,bb,.47,.3]);
      L.m.push([B(1.5,.05,.28),M(.2,1.5,-fh+.16),.9]);for(let k=0;k<4;k++)L.b.push([new THREE.CylinderGeometry(.08,.07,.18+k%2*.08,9),M(-.35+k*.36,1.62+k%2*.04,-fh+.16),1-.1*k]);}
      /* a porta: tábuas numa dobradiça no lado esquerdo do vão; abre para dentro */
      const pg={fer:.65,sel:.75,der:.7,ukh:.64}[fl],bw=fh+(fl==='der'?.1:.15),porta=new THREE.Group();{const[hx,hz]=W(-pg,bw);porta.position.set(hx,y0+.02,hz);porta.rotation.y=ry;
        const f=new THREE.Mesh(new THREE.BoxGeometry(2*pg-.04,2.05,.06),woodD);f.position.set(pg,1.03,0);porta.add(f);
        for(const y of[.45,1.65]){const m=new THREE.Mesh(new THREE.BoxGeometry(2*pg-.2,.06,.02),ferroM);m.position.set(pg,y,-.04);porta.add(m);}
        porta.traverse(m=>{m.userData.keep=true;m.castShadow=true;});scene.add(porta);}
      const q={c,fl,cx,cz,fx,fz,rx,rz,ry,fh,sh,y0,col,R2:(fh+sh+1)**2,W,gente:[],pg,bw,porta,an:0,aberta:true,
        lugar:MB?MB.lugar:[[ma,mb+.72,Math.PI],[ca+.15,cb+1.35,Math.PI/2],[ba-.3,bb+.95,Math.PI*.75]]};
      for(const v of villagers)if(v[fl]&&v.home&&hyp(v.home.x-c.porta.x,v.home.z-c.porta.z)<.5)q.gente.push(v);
      Q.push(q);
      /* de dentro, à noite: destranca e sai */
      {const[a,b]=W(0,fh-.55),poe=()=>addInteract('vila',a,b,1.1,'Destrancar e sair',()=>{const[x,z]=W(0,bw+1.3);player.pos.set(x,pisoH(x,z),z);V8.som&&V8.som('tabua',x,z,{v:.4,rate:.7,ref:4,legenda:'a tranca corre'});},{cond:()=>aqui===q&&!q.aberta});/* Ukhumar entra no fim da lista: o save conta os objetos pela ordem */if(fl==='ukh')queueMicrotask(poe);else poe();}}
    for(const[k,m]of[['m',wood],['d',woodD],['p',pano],['b',barroM]])if(L[k].length)V8.junta(L[k],m,'cidadesDentro');}
  /* os móveis seguram o passo (no referencial da casa: a para a direita, b para a porta) */
  const dentro=(q,x,z,f=0)=>{const dx=x-q.cx,dz=z-q.cz,a=dx*q.rx+dz*q.rz,b=dx*q.fx+dz*q.fz;return Math.abs(a)<q.sh-f&&Math.abs(b)<q.fh-f;};
  const _col=collide;collide=function(pos,r,zone='vila'){_col(pos,r,zone);if(zone!=='vila')return;
    for(const q of Q){const dx=pos.x-q.cx,dz=pos.z-q.cz;if(dx*dx+dz*dz>q.R2)continue;let a=dx*q.rx+dz*q.rz,b=dx*q.fx+dz*q.fz,mx=false;
      if(q.an<.3&&Math.abs(a)<q.pg+.05&&Math.abs(b-q.bw)<r+.06){b=b<q.bw?q.bw-r-.06:q.bw+r+.06;mx=true;}
      for(const o of q.col){const pa=a-o[0],pb=b-o[1],ha=o[2]+r,hb=o[3]+r;if(Math.abs(pa)<ha&&Math.abs(pb)<hb){const ea=ha-Math.abs(pa),eb=hb-Math.abs(pb);if(ea<eb)a+=(pa<0?-1:1)*ea;else b+=(pb<0?-1:1)*eb;mx=true;}}
      if(mx){pos.x=q.cx+q.rx*a+q.fx*b;pos.z=q.cz+q.rz*a+q.fz*b;}}};
  /* câmera: com você dentro, ela não sai pelas paredes nem pelo teto (como 88f na vila) */
  const _cb=V8.casasBatem;V8.casasBatem=(x,y,z)=>{const q=aqui;if(q){const dx=x-q.cx,dz=z-q.cz,a=dx*q.rx+dz*q.rz,b=dx*q.fx+dz*q.fz;
    return y>q.y0+q.c.h-.35||Math.abs(a)>q.sh-.12||b<-q.fh+.12||b>q.fh-.12&&!(Math.abs(a)<.5&&y<q.y0+2.1);}return!!(_cb&&_cb(x,y,z));};
  /* quem a rotina recolheu aparece em casa quando você entra; ao sair, volta a ficar só por trás da porta */
  const diaPorta=()=>!(V8.trancada?V8.trancada():(dayCycle.hour>=21||dayCycle.hour<5.2));
  const sai=(q,v)=>{v.emCasa=null;if(v.dentro){v.pos.x=q.c.porta.x;v.pos.z=q.c.porta.z;v.g.visible=false;}};
  const _uv=updateVillagers;updateVillagers=function(dt){_uv(dt);const p=player.pos,ab=diaPorta();
    /* a porta: abre de dia, fecha e tranca no sino da noite; longe, só acompanha */
    for(const q of Q){q.aberta=ab;const alvo=ab?1.45:0,dx=p.x-q.cx,dz=p.z-q.cz;q.an=dx*dx+dz*dz<1600?q.an+(alvo-q.an)*Math.min(1,dt*3):alvo;q.porta.rotation.y=q.ry+q.an;}
    let d=null;if(player.zone==='vila')for(const q of Q){const dx=p.x-q.cx,dz=p.z-q.cz;if(dx*dx+dz*dz<q.R2&&dentro(q,p.x,p.z,-.1)){d=q;break;}}
    if(aqui&&aqui!==d)for(const v of aqui.gente)if(v.emCasa)sai(aqui,v);
    aqui=d;if(!d)return;let k=0;
    for(const v of d.gente){if(v.dead||!v.dentro){if(v.emCasa)v.emCasa=null;continue;}const s=d.lugar[Math.min(k++,d.lugar.length-1)];
      if(!v.emCasa){const[x,z]=d.W(s[0],s[1]);v.emCasa=[x,d.y0,z,d.ry+s[2]];v.pos.x=x;v.pos.z=z;v.pos.y=d.y0;}
      const e=v.emCasa;v.pos.x=e[0];v.pos.y=e[1];v.pos.z=e[2];v.g.visible=true;v.g.position.set(e[0],e[1],e[2]);v.g.rotation.y=e[3];}};
}
