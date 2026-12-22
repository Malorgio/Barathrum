/* ---------- V8.88s — AS CASAS DE QUEM MORA, POR DENTRO, NAS CIDADES ----------
   Ferrugal, Sete Selos, Derradeira e Ukhumar abriam só os prédios da história. Agora a casa de cada
   morador também abre (marcada em 16c, 16e, 16g e 16i; parede com vão em 88g, 88j, 88m e 88p, que
   também acendem a luz de dentro). Aqui: cama, mesa e banco, baú e prateleira, que seguram
   o passo, e quem mora ali aparece em casa quando a rotina recolheu e você entra. */
{
  const hyp=Math.hypot,pano=new THREE.MeshStandardMaterial({color:0x5a4c3c,map:texCloth,roughness:1}),barroM=new THREE.MeshStandardMaterial({color:0x7a5a42,roughness:.95});
  const Q=[];V8.cidadesDentro=Q;let aqui=null;V8.casaCidadeAqui=()=>aqui;
  for(const[fl,C]of[['fer',V8.ferrugal],['sel',V8.selos],['der',V8.derradeira],['ukh',V8.ukhumar]]){if(!C)continue;
    const L={m:[],d:[],p:[],b:[]};
    for(const c of C.CASAS){if(!c.morada||!c.porta)continue;
      const[cx,cz]=C.mundo(c.u,c.v);let fx=c.porta.x-cx,fz=c.porta.z-cz;const l=hyp(fx,fz);fx/=l;fz/=l;const rx=fz,rz=-fx,ry=Math.atan2(fx,fz);
      /* meia largura (sh) e meia profundidade (fh) do lado de dentro da parede */
      let fh,sh;if(c.ih){fh=(c.du!==0?c.ih[0]:c.ih[1])-.2;sh=(c.du!==0?c.ih[1]:c.ih[0])-.2;}
      else if(c.hu!==undefined){fh=(c.du!==0?c.hu:c.hv)-.3;sh=(c.du!==0?c.hv:c.hu)-.3;}else{fh=c.d/2-.3;sh=c.w/2-.3;}
      const y0=pisoH(cx,cz),W=(a,b)=>[cx+rx*a+fx*b,cz+rz*a+fz*b],M=(a,y,b,r=0)=>{const[x,z]=W(a,b);return new THREE.Matrix4().makeRotationY(ry+r).setPosition(x,y0+y,z);},B=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
      const col=[];
      /* cama no canto do fundo, à esquerda de quem entra */
      const ca=-sh+.62,cb=-fh+1.08;L.d.push([B(1.1,.42,2.05),M(ca,.21,cb),.8]);L.p.push([B(1.0,.12,1.55),M(ca,.48,cb+.2),1],[B(.8,.14,.35),M(ca,.5,cb-.78),1.2]);col.push([ca,cb,.55,1.02]);
      /* mesa e banco, do lado direito */
      const ma=Math.min(sh*.42,sh-1.1),mb=-fh*.08;L.m.push([B(1.4,.08,.8),M(ma,.76,mb),.9]);for(const s of[-1,1])for(const t of[-1,1])L.m.push([B(.08,.72,.08),M(ma+s*.6,.36,mb+t*.32),.8]);
      L.d.push([B(1.0,.08,.3),M(ma,.44,mb+.72),.8],[B(.08,.42,.26),M(ma-.42,.21,mb+.72),.8],[B(.08,.42,.26),M(ma+.42,.21,mb+.72),.8]);col.push([ma,mb+.18,.72,.62]);
      L.b.push([new THREE.CylinderGeometry(.1,.08,.12,10),M(ma-.3,.86,mb),1],[new THREE.CylinderGeometry(.06,.07,.22,8),M(ma+.25,.91,mb-.1),1.1]);
      /* baú no canto do fundo, à direita; prateleira na parede do fundo */
      const ba=sh-.5,bb=-fh+.38;L.d.push([B(.9,.52,.55),M(ba,.26,bb),.7],[B(.94,.08,.59),M(ba,.55,bb),.9]);col.push([ba,bb,.47,.3]);
      L.m.push([B(1.5,.05,.28),M(.2,1.5,-fh+.16),.9]);for(let k=0;k<4;k++)L.b.push([new THREE.CylinderGeometry(.08,.07,.18+k%2*.08,9),M(-.35+k*.36,1.62+k%2*.04,-fh+.16),1-.1*k]);
      const q={c,fl,cx,cz,fx,fz,rx,rz,ry,fh,sh,y0,col,R2:(fh+sh+1)**2,W,gente:[],
        lugar:[[ma,mb+.72,Math.PI],[ca+.15,cb+1.35,Math.PI/2],[ba-.3,bb+.95,Math.PI*.75]]};
      for(const v of villagers)if(v[fl]&&v.home&&hyp(v.home.x-c.porta.x,v.home.z-c.porta.z)<.5)q.gente.push(v);
      Q.push(q);}
    for(const[k,m]of[['m',wood],['d',woodD],['p',pano],['b',barroM]])if(L[k].length)V8.junta(L[k],m,'cidadesDentro');}
  /* os móveis seguram o passo (no referencial da casa: a para a direita, b para a porta) */
  const dentro=(q,x,z,f=0)=>{const dx=x-q.cx,dz=z-q.cz,a=dx*q.rx+dz*q.rz,b=dx*q.fx+dz*q.fz;return Math.abs(a)<q.sh-f&&Math.abs(b)<q.fh-f;};
  const _col=collide;collide=function(pos,r,zone='vila'){_col(pos,r,zone);if(zone!=='vila')return;
    for(const q of Q){const dx=pos.x-q.cx,dz=pos.z-q.cz;if(dx*dx+dz*dz>q.R2)continue;let a=dx*q.rx+dz*q.rz,b=dx*q.fx+dz*q.fz,mx=false;
      for(const o of q.col){const pa=a-o[0],pb=b-o[1],ha=o[2]+r,hb=o[3]+r;if(Math.abs(pa)<ha&&Math.abs(pb)<hb){const ea=ha-Math.abs(pa),eb=hb-Math.abs(pb);if(ea<eb)a+=(pa<0?-1:1)*ea;else b+=(pb<0?-1:1)*eb;mx=true;}}
      if(mx){pos.x=q.cx+q.rx*a+q.fx*b;pos.z=q.cz+q.rz*a+q.fz*b;}}};
  /* câmera: com você dentro, ela não sai pelas paredes nem pelo teto (como 88f na vila) */
  const _cb=V8.casasBatem;V8.casasBatem=(x,y,z)=>{const q=aqui;if(q){const dx=x-q.cx,dz=z-q.cz,a=dx*q.rx+dz*q.rz,b=dx*q.fx+dz*q.fz;
    return y>q.y0+q.c.h-.35||Math.abs(a)>q.sh-.12||b<-q.fh+.12||b>q.fh-.12&&!(Math.abs(a)<.5&&y<q.y0+2.1);}return!!(_cb&&_cb(x,y,z));};
  /* quem a rotina recolheu aparece em casa quando você entra; ao sair, volta a ficar só por trás da porta */
  const _uv=updateVillagers;updateVillagers=function(dt){_uv(dt);
    let d=null;if(player.zone==='vila')for(const q of Q){const dx=player.pos.x-q.cx,dz=player.pos.z-q.cz;if(dx*dx+dz*dz<q.R2&&dentro(q,player.pos.x,player.pos.z,-.1)){d=q;break;}}
    if(aqui&&aqui!==d)for(const v of aqui.gente)if(v._emCasa){v._emCasa=0;if(v.dentro)v.g.visible=false;}
    aqui=d;if(!d)return;let k=0;
    for(const v of d.gente){if(v.dead||!v.dentro){if(v._emCasa){v._emCasa=0;}continue;}const s=d.lugar[Math.min(k++,d.lugar.length-1)],[x,z]=d.W(s[0],s[1]);
      v._emCasa=1;v.g.visible=true;v.g.position.set(x,d.y0,z);v.g.rotation.y=d.ry+s[2];}};
}
