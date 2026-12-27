/* ---------- V8.88r2 — DERRADEIRA: A CASA DE CADA UM, POR DENTRO ----------
   Fase 4 da cidade. As seis casas de moradores usavam os móveis de todas as cidades (88s). Aqui cada uma tem os seus, pelo ofício
   e pela história de quem mora (88n). 88s chama V8.mobilia.der, que devolve o que segura o passo e onde a pessoa fica.
   No referencial da casa: x para a direita, z para a porta, chão em 0. Não cria interação: o save conta os objetos pela ordem. */
if(V8.oficina&&V8.junta){
  const{peca,eixo,madF,pedra,pedF}=V8.oficina,{mix,clamp}=V8,R=V8.rnd(4177),r_=(a,b)=>a+(b-a)*R(),V=(x,y,z)=>new THREE.Vector3(x,y,z),PI=Math.PI;
  const panoM=new THREE.MeshStandardMaterial({map:texCloth,bumpMap:texCloth,bumpScale:.5,roughness:1,vertexColors:true,side:THREE.DoubleSide}),liso=new THREE.MeshStandardMaterial({roughness:.93,vertexColors:true,side:THREE.DoubleSide}),brasaM=new THREE.MeshStandardMaterial({color:0x1a0a05,emissive:0xff5a18,emissiveIntensity:1.5,roughness:1});
  for(const m of[panoM,liso,brasaM])m.userData.v8a=true;
  const cor=(g,c)=>{const n=g.attributes.position.count,K=new Float32Array(n*3);for(let i=0;i<n;i++){const q=.86+R()*.2;K[i*3]=c[0]*q;K[i*3+1]=c[1]*q;K[i*3+2]=c[2]*q;}g.setAttribute('color',new THREE.BufferAttribute(K,3));return g;};
  const em=(x,y,z,ry=0,rx=0,rz=0)=>new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z);
  const LINHO=[.36,.31,.23],LA=[.15,.12,.095],LAESC=[.075,.068,.066],SAL=[.48,.44,.36],BARRO=[.15,.08,.05],CERA=[.46,.38,.21],CORDA=[.20,.14,.078],TERRA=[.14,.10,.07],COBRE=[.36,.2,.12];
  const casa=h=>{const L={m:[],p:[],l:[],f:[],b:[],s:[]},col=[];
    const pau=(a,b,w,h,t=.62,o={})=>L.m.push([peca(V(...a).distanceTo(V(...b)),w,h,o),eixo(V(...a),V(...b),o.lado||(Math.abs(b[1]-a[1])>.7*V(...a).distanceTo(V(...b))?V(1,0,0):V(0,1,0))),t*r_(.86,1.12)]);
    /* tábua deitada: a largura fica no plano do chão. Antes ela saía de quina (?estalagem=velha mostra) */
    const dei=(a,b,w,h,t=.62)=>{const d=V(b[0]-a[0],0,b[2]-a[2]).normalize();pau(a,b,w,h,t,V8.derradeira&&V8.derradeira.quarto?{lado:V(-d.z,0,d.x)}:{});};
    /* almofada: caixa inchada e torta, para colchão, saco, manta dobrada */
    const fofo=(x,y,z,w,h,d,c,ry=0,rz=0)=>{const g=new THREE.BoxGeometry(w,h,d,8,3,8),p=g.attributes.position,s=R()*40;for(let i=0;i<p.count;i++){const a=p.getX(i)/w*2,b=p.getY(i)/h*2,e=p.getZ(i)/d*2,k=1-.16*Math.pow(Math.max(Math.abs(a),Math.abs(e)),6),n=V8.noise(a*2+s,e*2+s)-.5;p.setXYZ(i,p.getX(i)*(1-.05*b*b),p.getY(i)*k*(1+n*.6)+(b>0?n*h*.35:0),p.getZ(i)*(1-.05*b*b));}g.computeVertexNormals();L.p.push([cor(g,c),em(x,y,z,ry,0,rz),1]);};
    /* manta que cai pela beira */
    const manta=(x,y,z,w,d,cai,c,ry=0)=>{const n=12,g=new THREE.PlaneGeometry(w+cai*2,d,n,8),p=g.attributes.position,s=R()*30;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),e=Math.max(0,Math.abs(a)-w/2),q=V8.noise(a*5+s,b*4)-.5;p.setXYZ(i,Math.sign(a)*(Math.min(Math.abs(a),w/2)+e*.12+Math.abs(q)*.03),-e*.98+q*.05,-b+q*.03);}g.computeVertexNormals();L.p.push([cor(g,c),em(x,y,z,ry),1]);};
    const vaso=(x,y,z,r,h,c=BARRO,t=0)=>{const F=[[[.0,0],[.72,0],[.98,.32],[1,.55],[.72,.86],[.78,1],[.70,1]],[[0,0],[.8,0],[.95,.5],[1,1],[.92,1],[.86,.12],[0,.10]],[[0,0],[.62,0],[.78,.2],[1,1],[.95,1],[.7,.25],[0,.16]]][t];L.l.push([cor(new THREE.LatheGeometry(F.map(q=>new THREE.Vector2(q[0]*r,q[1]*h)),14),c),em(x,y,z,R()*6),1]);};
    const vela=(x,y,z,h=.14)=>{L.l.push([cor(new THREE.CylinderGeometry(.019,.023,h,8),CERA),em(x,y+h/2+.012,z),1],[cor(new THREE.CylinderGeometry(.06,.05,.02,12),COBRE),em(x,y+.01,z),1],[cor(new THREE.CylinderGeometry(.002,.002,.02,4),[.05,.04,.03]),em(x,y+h+.02,z),1]);};
    const ferro=(g,m,t=.8)=>L.f.push([cor(g,[1,1,1]),m,t]);
    const rolo=(x,y,z,r,n,ry=0,rx=PI/2,g=.017)=>{for(let i=0;i<n;i++)L.l.push([cor(new THREE.TorusGeometry(r*r_(.93,1.05),g,5,20),CORDA),em(x+r_(-.012,.012),y+i*g*1.7,z+r_(-.012,.012),ry,rx+r_(-.05,.05)),1]);};
    const k={h,L,col,pau,dei,fofo,manta,vaso,vela,ferro,rolo,
      cama(x,z,c,o={}){const w=o.w||.92,l=2.0;for(const s of[-1,1]){dei([x+s*w/2,.36,z-l/2],[x+s*w/2,.36,z+l/2],.05,.18,.5);pau([x+s*w/2,0,z-l/2],[x+s*w/2,.95,z-l/2],.08,.08,.5);pau([x+s*w/2,0,z+l/2],[x+s*w/2,.52,z+l/2],.08,.08,.5);}for(const[q,h]of[[-1,.86],[-1,.62],[1,.42]])pau([x-w/2,h,z+q*l/2],[x+w/2,h,z+q*l/2],.18,.035,.52);
        if(o.nua)for(let i=0;i<9;i++)dei([x-w/2,.37,z-l/2+.2+i*.2],[x+w/2,.37,z-l/2+.2+i*.2],.09,.02,.5);else{fofo(x,.48,z,w-.05,.17,l-.08,LINHO);fofo(x,.60,z-l/2+.30,w*.62,.12,.34,SAL);if(o.dobrada)fofo(x,.61,z+l/2-.32,w*.8,.13,.42,c);else manta(x,.585,z+.28,w,1.35,.20,c);}
        col.push([x,z,w/2+.05,l/2+.05]);},
      mesa(x,z,w,d,h=.76,o={}){const n=Math.max(3,Math.round(d/.24));for(let i=0;i<n;i++){const q=z-d/2+(i+.5)*d/n;dei([x-w/2,h-.022,q],[x+w/2,h-.022,q],d/n-.008,.045,.7);}for(const s of[-1,1]){for(const t of[-1,1])pau([x+s*(w/2-.10),0,z+t*(d/2-.07)],[x+s*(w/2-.14),h-.045,z+t*(d/2-.10)],.075,.075,.55);pau([x+s*(w/2-.11),.20,z-d/2+.08],[x+s*(w/2-.11),.20,z+d/2-.08],.05,.05,.5);}pau([x-w/2+.11,.20,z],[x+w/2-.11,.20,z],.05,.05,.5);col.push([x,z,w/2,d/2]);},
      banco(x,z,w,ry=0){const c=Math.cos(ry),s=Math.sin(ry),q=(a,y,b)=>[x+a*c+b*s,y,z-a*s+b*c];dei(q(-w/2,.44,0),q(w/2,.44,0),.27,.05,.62);for(const t of[-1,1])for(const u of[-1,1])pau(q(t*(w/2-.06),0,u*.13),q(t*(w/2-.12),.42,u*.07),.05,.05,.5);col.push([x,z,Math.abs(c)*w/2+Math.abs(s)*.14,Math.abs(s)*w/2+Math.abs(c)*.14]);},
      mocho(x,z,h=.42){L.m.push([peca(.05,.34,.34,{ch:.33}),em(x,h,z,R()*3),.6]);for(let i=0;i<3;i++){const a=i*2.094+.4;pau([x+Math.cos(a)*.17,0,z+Math.sin(a)*.17],[x+Math.cos(a)*.09,h,z+Math.sin(a)*.09],.042,.042,.5);}col.push([x,z,.15,.15]);},
      arca(x,z,w=.95,d=.5){for(const s of[-1,1]){for(const y of[.14,.36])pau([x-w/2,y,z+s*d/2],[x+w/2,y,z+s*d/2],.21,.035,.5);for(const y of[.14,.36])pau([x+s*w/2,y,z-d/2],[x+s*w/2,y,z+d/2],.21,.035,.46);}for(const q of[-.25,.25])dei([x-w/2-.03,.50,z+q*d],[x+w/2+.03,.50,z+q*d],d/2,.04,.6);for(const s of[-1,1]){ferro(new THREE.BoxGeometry(.05,.52,.012),em(x+s*w*.32,.25,z+d/2+.024));ferro(new THREE.BoxGeometry(.05,.012,d+.05),em(x+s*w*.32,.527,z));}ferro(new THREE.BoxGeometry(.11,.13,.02),em(x,.40,z+d/2+.027));col.push([x,z,w/2+.03,d/2+.03]);},
      prateleira(x,y,z,w,ry=0){const c=Math.cos(ry),s=Math.sin(ry),q=(a,h,b)=>[x+a*c+b*s,h,z-a*s+b*c];dei(q(-w/2,y,0),q(w/2,y,0),.26,.04,.6);for(const t of[-1,1])pau(q(t*w*.38,y-.26,-.11),q(t*w*.38,y-.02,.09),.045,.045,.5);},
      /* lareira baixa de pedra na parede do lado: laje, fundo e coifa de tábua */
      lareira(x,z,s,acesa){const H=k.h,N=8;for(let i=0;i<5;i++)for(const u of[0,1])pedra(L.s,x-s*.18+s*u*.38,.075,z-.58+i*.29,.38,.17,.28,.62,0);
        /* o fundo sobe até a coifa, com a junta desencontrada; a fuligem escurece o meio */for(let j=0;j<N;j++)for(let i=0;i<4;i++){const q=z-.51+i*.34+(j%2?.09:-.07);pedra(L.s,x+s*.38,.27+j*.20,q,.17,.195,.335,(acesa?mix(.24,.62,clamp(Math.abs(q-z)/.6+j*.05,0,1)):.6),0);}
        for(const t of[-1,1])pau([x+s*.44,1.66,z+t*.66],[x-s*.30,1.66,z+t*.66],.13,.07,.4);pau([x-s*.32,1.66,z-.74],[x-s*.32,1.66,z+.74],.16,.07,.42);
        /* coifa de tábua que fecha em cima, e o cano que atravessa o forro */const y1=Math.min(2.75,H-.35);for(let i=0;i<6;i++)pau([x-s*.30,1.72,z-.60+i*.24],[x+s*.16,y1,z-.215+i*.086],i%5?.25:.235,.028,.34,{lado:V(0,0,1)});for(const t of[-1,1])for(let i=0;i<3;i++)pau([x-s*.16+s*i*.24,1.72,z+t*.66],[x+s*.20+s*i*.10,y1,z+t*.24],.23,.028,.31);
        for(let i=0;i<2;i++)pau([x+s*.15,y1-.04,z-.12+i*.24],[x+s*.15,H+.05,z-.12+i*.24],.245,.03,.33,{lado:V(0,0,1)});for(const t of[-1,1])pau([x+s*.30,y1-.04,z+t*.235],[x+s*.30,H+.05,z+t*.235],.03,.30,.30);
        for(let i=0;i<5;i++)L.l.push([cor(new THREE.CylinderGeometry(.03,.042,.52,7),acesa?[.035,.028,.024]:[.05,.042,.034]),em(x-s*.02+r_(-.06,.08),.225+i%2*.05,z+r_(-.10,.10),i*1.26,PI/2-.14),1]);
        for(let i=0;i<14;i++){const g=new THREE.DodecahedronGeometry(r_(.022,.05));if(acesa)L.b.push([g,em(x-s*.02+r_(-.16,.14),.185,z+r_(-.24,.24),R()*3),1]);else L.l.push([cor(g,[.10,.097,.09]),em(x+r_(-.15,.15),.18,z+r_(-.2,.2),R()*3),1]);}
        if(acesa){k.fogo=[x-s*.10,z];ferro(new THREE.CylinderGeometry(.006,.006,1.0,5),em(x,1.15,z));ferro(new THREE.SphereGeometry(.17,16,9,0,6.283,1.35,1.8),em(x,.68,z),.5);}col.push([x,z,.44,.76]);},
      cruz(x,y,z,h=.42,ry=0){const s=Math.sin(ry),c=Math.cos(ry);pau([x,y-h/2,z],[x,y+h/2,z],.045,.03,.42);pau([x-c*h*.3,y+h*.17,z+s*h*.3],[x+c*h*.3,y+h*.17,z-s*h*.3],.045,.03,.42);},
      balde(x,z,cheio=1,h=.30){for(let i=0;i<11;i++){const a=i/11*6.283;L.m.push([peca(h,.088,.018),em(x+Math.cos(a)*.145,h/2,z+Math.sin(a)*.145,-a+PI/2),.6*r_(.8,1.1)]);}for(const y of[.06,h-.05])ferro(new THREE.TorusGeometry(.157,.008,4,20),em(x,y,z,0,PI/2));L.l.push([cor(new THREE.CircleGeometry(.14,14),cheio?[.05,.06,.065]:[.12,.09,.06]),em(x,cheio?h-.07:.03,z,0,-PI/2),1]);col.push([x,z,.15,.15]);},
      pa(x,z,ry,o={}){const c=Math.cos(ry),s=Math.sin(ry),t=V(x+s*.32,1.42,z+c*.32),b=V(x,.30,z);pau(b.toArray(),t.toArray(),.036,.036,.55);if(o.picareta){const g=new THREE.TorusGeometry(.42,.022,5,14,1.35);ferro(g,em(t.x,t.y-.42,t.z,ry+PI/2,0,PI/2-.67));}else{const g=new THREE.BoxGeometry(.21,.31,.014,2,3,1);ferro(g,em(x-s*.03,.17,z-c*.03,ry,.22));}}
    };return k;};
  const MORADA={
    /* o Sineiro: corda por toda parte, a velha gasta num lugar só, e as badaladas riscadas em tábua */
    dimas(k,sh,fh){k.cama(-sh+.60,-fh+1.12,LA);k.lareira(sh-.45,-.35,1,1);k.mesa(-.1,-fh+.55,1.35,.62);k.mocho(-.1,-fh+1.22);
      /* cavalete com a corda do sino, gasta no meio */
      const x=sh-.75,z=-fh+.65;for(const s of[-1,1]){k.pau([x+s*.5,0,z-.22],[x+s*.5,.92,z],.06,.06);k.pau([x+s*.5,0,z+.22],[x+s*.5,.92,z],.06,.06);}k.pau([x-.62,.94,z],[x+.62,.94,z],.09,.09,.5);for(let i=0;i<8;i++){k.L.l.push([k.cor(new THREE.TorusGeometry(.26+r_(-.02,.03),.021,6,22),CORDA.map(q=>q*(i===4?.55:1))),em(x-.32+i*.09,.72,z,PI/2,0,r_(-.1,.1)),1]);}k.col.push([x,z,.6,.3]);
      k.rolo(-.45,.76,-fh+.52,.13,5);k.vela(.25,.76,-fh+.45);k.L.m.push([peca(.22,.11,.11,{ch:.25}),em(.12,.82,-fh+.70,.5,0,PI/2),.5]);k.pau([.12,.82,-fh+.70],[.40,.80,-fh+.60],.03,.03,.6);
      k.rolo(-sh+.42,.02,fh-.75,.24,7,0,PI/2,.02);k.col.push([-sh+.42,fh-.75,.24,.24]);
      /* tábuas de contar: três riscos por dia */for(let j=0;j<3;j++){const y=1.28+j*.24;k.pau([-.75,y,-fh+.05],[.55,y,-fh+.05],.17,.025,.62);for(let i=0;i<24;i++)k.L.l.push([k.cor(new THREE.BoxGeometry(.007,.085,.004),[.05,.035,.025]),em(-.70+i*.05+(i/3|0)*.012,y,-fh+.066,0,0,r_(-.1,.1)),1]);}
      return[[-.1,-fh+1.25,PI],[.4,.2,PI/2],[-sh+1.4,-fh+1.6,PI/2]];},
    /* a que nunca senta: mesa alta, nenhum banco; um mocho só, no canto, virado para a parede e para a cruz */
    inespe(k,sh,fh){k.cama(-sh+.60,-fh+1.12,LAESC);k.lareira(sh-.45,-.35,1,1);k.mesa(-.1,-.35,1.15,.62,1.06);k.vaso(-.35,1.06,-.42,.085,.17);k.vaso(.05,1.06,-.28,.10,.06,BARRO,2);k.vela(.32,1.06,-.45);
      k.mocho(.65,-fh+.55,.34);k.cruz(.65,1.45,-fh+.06,.52);k.prateleira(.65,1.02,-fh+.17,.55);k.vela(.50,1.04,-fh+.17,.07);k.vela(.80,1.04,-fh+.17,.10);
      k.arca(sh-.62,-fh+.42);k.fofo(sh-.62,.59,-fh+.42,.5,.09,.34,LAESC);k.balde(-sh+.35,fh-.55);
      /* o manto da missa pendurado */k.pau([-sh+.05,1.72,.35],[-sh+.05,1.72,1.25],.07,.04,.45);{const g=new THREE.PlaneGeometry(.62,1.32,10,8),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i),b=(.66-p.getY(i))/1.32;p.setXYZ(i,a*(.45+.55*b),p.getY(i),.07+Math.sin(a*26)*.035*(.4+b));}g.computeVertexNormals();k.L.p.push([k.cor(g,LAESC),em(-sh+.06,1.04,.8,PI/2),1]);}
      return[[-.1,.25,PI],[.65,-fh+1.2,PI],[.6,.4,PI]];},
    /* o Coveiro: um caixão por acabar no meio da casa; pás na parede; terra no chão */
    cosmepa(k,sh,fh){k.cama(-sh+.60,-fh+1.12,LA);k.lareira(sh-.45,-.35,1,1);
      const x=.25,z=-fh+.72;for(const s of[-.62,.62]){for(const t of[-1,1])k.pau([x+s,0,z+t*.30],[x+s,.50,z+t*.16],.06,.06,.5);k.pau([x+s,.52,z-.34],[x+s,.52,z+.34],.08,.08,.5);}
      /* a caixa: seis lados, ombro largo; uma tábua ainda falta */const P=[[-.95,.17],[-.38,.31],[.95,.15]],y0=.57;for(let i=-2;i<=2;i++)k.pau([x-.93,y0,z+i*.105],[x+.93,y0,z+i*.105],.10,.02,.75);for(const s of[-1,1])for(let i=0;i<2;i++)for(const y of[.09,.24]){if(s>0&&i===1&&y>.2)continue;k.pau([x+P[i][0],y0+y,z+s*P[i][1]],[x+P[i+1][0],y0+y,z+s*P[i+1][1]],.145,.022,.8);}for(const[q,w]of[[-.95,.17],[.95,.15]])for(const y of[.09,.24])k.pau([x+q,y0+y,z-w],[x+q,y0+y,z+w],.145,.022,.74);k.col.push([x,z,.98,.36]);
      k.pau([x-.9,.06,z+.02],[x+.85,.06,z+.05],.15,.022,.8);k.pau([x-.8,.085,z-.04],[x+.9,.085,z+.03],.15,.022,.76);
      k.pa(-sh+.18,.55,-PI/2);k.pa(-sh+.18,.95,-PI/2);k.pa(-sh+.20,1.40,-PI/2,{picareta:1});k.col.push([-sh+.1,.95,.16,.62]);
      for(let i=0;i<16;i++){const g=new THREE.DodecahedronGeometry(r_(.015,.05));k.L.l.push([k.cor(g,TERRA),em(-sh+.35+R()*.5,.012,.4+R()*1.3,R()*3),1]);}
      k.arca(sh-.62,fh-.50,.85,.42);k.vela(sh-.80,.54,fh-.50,.05);k.vaso(sh-.45,.53,fh-.46,.07,.20);k.mocho(.9,.45);
      return[[.2,-fh+1.45,PI],[.9,.85,PI],[-.6,.2,PI/2]];},
    /* a Costureira: mesa na luz da porta, peças de linho, e a mortalha dobrada em cima da arca */
    bertalinha(k,sh,fh){k.cama(-sh+.60,-fh+1.12,LA);k.lareira(sh-.45,-.55,1,1);k.mesa(sh-.95,fh-.72,1.45,.72);k.mocho(sh-1.0,fh-1.36);
      k.manta(sh-1.15,.775,fh-.72,.62,.55,.0,SAL);k.fofo(sh-.55,.82,fh-.85,.30,.10,.24,LINHO,.3);k.fofo(sh-.55,.90,fh-.85,.28,.07,.22,[.34,.24,.20],.1);k.vela(sh-1.55,.76,fh-.55,.18);
      for(let i=0;i<5;i++){const a=sh-1.42+i*.075;k.L.l.push([k.cor(new THREE.CylinderGeometry(.024,.024,.055,8),[SAL,LAESC,[.36,.12,.09],[.20,.23,.26],LINHO][i]),em(a,.79,fh-1.0),1]);for(const s of[0,.055])k.L.l.push([k.cor(new THREE.CylinderGeometry(.03,.03,.008,8),[.3,.2,.12]),em(a,.765+s,fh-1.0),1]);}
      k.prateleira(.35,1.05,-fh+.17,1.7);k.prateleira(.35,1.52,-fh+.17,1.7);for(let j=0;j<2;j++)for(let i=0;i<5;i++)if(i+j*2!==4)k.fofo(-.32+i*.33,1.13+j*.47,-fh+.18,.29,.13,.22,[LINHO,SAL,LA,[.29,.20,.15],[.24,.26,.27]][(i+j*3)%5]);
      k.arca(.35,-fh+.45,1.15,.48);k.fofo(.35,.60,-fh+.45,.86,.12,.36,SAL);k.fofo(.35,.70,-fh+.45,.74,.07,.33,SAL,.04);for(const q of[-.2,.2])k.rolo(.35+q,.74,-fh+.45,.05,1,0,PI/2,.006);
      /* cesto de lã */for(let i=0;i<6;i++)k.L.l.push([k.cor(new THREE.TorusGeometry(.15+i*.012,.02,5,18),[.34,.25,.14]),em(-sh+.45,.03+i*.036,fh-.6,0,PI/2),1]);for(let i=0;i<5;i++)k.L.p.push([k.cor(new THREE.SphereGeometry(.075,9,7),i%2?LINHO:[.31,.15,.11]),em(-sh+.45+r_(-.09,.09),.21,fh-.6+r_(-.09,.09)),1]);k.col.push([-sh+.45,fh-.6,.22,.22]);
      return[[sh-1.0,fh-1.42,0],[.35,-fh+1.2,PI],[-.4,.3,PI/2]];},
    /* o que Voltou: fogo apagado, cama que ninguém desfaz, baldes cheios e as duas cruzes dele na parede */
    joaquim(k,sh,fh){k.cama(-sh+.60,-fh+1.12,LAESC,{dobrada:1});k.lareira(sh-.45,-.35,1,0);k.mesa(.1,-fh+.52,1.0,.55);k.vaso(.1,.76,-fh+.50,.10,.07,BARRO,2);
      k.cruz(-.12,1.42,-fh+.06,.40);k.cruz(.34,1.42,-fh+.06,.40);
      k.balde(sh-.40,-fh+.45);k.balde(sh-.78,-fh+.40);k.balde(sh-.45,-fh+.85);k.balde(sh-.40,fh-.45);
      /* a canga de levar água, encostada */k.pau([sh-.10,.02,fh-1.25],[sh-.10,1.36,fh-1.15],.10,.06,.62);for(const y of[.12,1.24])for(let i=0;i<5;i++)ferro_(k,sh-.18,y-.03-i*.045,fh-1.24+y*.07,i);
      /* só ele senta à janela, à noite */k.banco(-sh+1.0,fh-.42,.95);
      return[[-sh+1.0,fh-.75,0],[.1,-fh+1.15,PI],[.2,.2,0]];},
    /* a que Lembra: os nomes em tabuinhas, penduradas por família, do chão da memória ao teto */
    matilde(k,sh,fh){k.cama(-sh+.60,-fh+1.12,LAESC);k.lareira(sh-.45,-.35,1,1);
      for(let j=0;j<4;j++){const y=2.10-j*.38;k.pau([-.95,y,-fh+.06],[sh-.25,y,-fh+.06],.05,.035,.45);const n=Math.floor((sh+.65)/.115);for(let i=0;i<n;i++){if(R()<.13)continue;const x=-.88+i*.115,h=r_(.19,.25);k.L.l.push([k.cor(new THREE.CylinderGeometry(.0025,.0025,.07,4),CORDA),em(x,y-.04,-fh+.085),1]);k.L.m.push([peca(h,.08,.012),em(x,y-.075-h/2,-fh+.088,0,0,r_(-.07,.07)),r_(.5,.95)]);for(let q=0;q<3;q++)k.L.l.push([k.cor(new THREE.BoxGeometry(r_(.03,.055),.007,.003),[.04,.03,.02]),em(x,y-.12-q*.035,-fh+.0965),1]);if(R()<.4)k.L.l.push([k.cor(new THREE.BoxGeometry(.085,.008,.003),[.03,.02,.018]),em(x,y-.15,-fh+.098,0,0,.75),1]);}}
      k.mesa(.45,-fh+.72,1.5,.62);k.mocho(.45,-fh+1.38);k.vela(-.12,.76,-fh+.60,.20);k.vela(1.02,.76,-fh+.58,.09);for(let i=0;i<7;i++)k.L.m.push([peca(.22,.08,.012),em(.15+i*.09+r_(-.02,.02),.768+(i%3)*.012,-fh+.76+r_(-.05,.05),r_(-.5,.5),PI/2),r_(.6,.95)]);k.pau([.78,.775,-fh+.88],[.95,.775,-fh+.80],.018,.018,.4);
      k.arca(-sh+.62,fh-.50,.95,.44);k.fofo(-sh+.62,.58,fh-.50,.6,.08,.32,LA);k.balde(sh-.40,fh-.45);
      return[[.45,-fh+1.42,PI],[-.2,.2,PI],[.5,.4,PI/2]];}
  };
  const ferro_=(k,x,y,z,i)=>k.ferro(new THREE.TorusGeometry(.024,.005,4,8),em(x,y,z,i%2?PI/2:0));
  const G=[];V8.derMoveis=G;V8.derKit={casa,cor,em,r_,R,LINHO,LA,LAESC,SAL,BARRO,CORDA,MATS:()=>[['m',madF],['p',panoM],['l',liso],['f',V8.ferroM],['b',brasaM],['s',pedF]]};
  (V8.mobilia=V8.mobilia||{}).der=(c,q)=>{const f=MORADA[c.id];if(!f)return null;const k=casa(c.h);k.cor=cor;const lugar=f(k,q.sh,q.fh),g=new THREE.Group();g.position.set(q.cx,q.y0,q.cz);g.rotation.y=q.ry;g.userData.keep=true;g.name='der_'+c.id;
    for(const[n,m]of[['m',madF],['p',panoM],['l',liso],['f',V8.ferroM],['b',brasaM],['s',pedF]])if(k.L[n].length)g.add(V8.junta(k.L[n],m,'derMoveis',n==='m'||n==='p'));g.visible=false;scene.add(g);G.push({g,x:q.cx,z:q.cz});
    /* a luz da casa (88m) desce para a boca do fogo, um passo à frente dele; sem fogo, fica no alto e fraca */if(k.fogo){const[a,b]=k.fogo,s=Math.sign(a),X=a-s*.55,cs=Math.cos(q.ry),sn=Math.sin(q.ry),w=V8.derradeira.local(q.cx+X*cs+b*sn,q.cz-X*sn+b*cs);c.fogo=[w[0],1.25,w[1]];}return{col:k.col,lugar};};
  /* de fora só se vê pela porta: longe, não desenha */
  let tt=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);tt+=dt;if(tt<.25)return;tt=0;const p=player.pos,v=player.zone==='vila';const aq=v&&V8.casaCidadeAqui&&V8.casaCidadeAqui();for(const m of G)m.g.visible=!!aq&&aq.cx===m.x&&aq.cz===m.z;/* só a casa em que se está: a porta tem tela de carga */brasaM.emissiveIntensity=1.35+.25*Math.sin(performance.now()*.0021);};
}
