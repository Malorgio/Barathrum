/* ---------- V8.40e — UKHUMAR: AS SEIS CASAS DE PÁTIO, A OBRA ----------
   Cada casa pelo ofício e pela mania de quem mora (88q). Chamada por 88p no fim da obra, com as peças e os materiais dela.
   A planta está em 16i2. PRÉVIA: ?ukhumar=casas. */
if(V8.ukhumar.LARES){
  const LARES=V8.ukhumar.LARES,PI=Math.PI;
  /* o que segura o passo e onde a pessoa fica, no referencial de 88s (b medido do meio da casa para a porta) */
  const MOV={oficina:[],c1:[],c2:[],presentes:[],c3:[],c4:[]},FICA={};
  const cama=(c,k=1)=>[-c.Q/Math.abs(c.Q)*0+c.lado*(c.s-1.0),c.fim-.55,1.0,.55];
  for(const id in LARES){const c=LARES[id],C_=MOV[id],s=c.s,l=c.lado;
    C_.push([l*(s-1.02),c.fim-.52,1.02,.52]);                 /* cama de tijolo no fundo */
    C_.push([-l*(s-.42),c.B2+.55,.42,.42]);                   /* forno do pátio */
    C_.push([l*(s-.3),c.B3-.35,.3,.3]);                       /* jarra de água */
    if(id==='oficina'){C_.push([-l*(s-.45),1.75,.45,1.25],[-l*(s-1.02),c.fim-.52,1.02,.52]);FICA[id]=[[-l*(s-1.35),1.8,-l*PI/2],[l*(s-1.0),c.B4+.55,0]];}
    if(id==='c1'){C_.push([-l*(s-.35),1.75,.35,1.1]);FICA[id]=[[0,c.B2+1.3,0]];}
    if(id==='c2'){C_.push([-l*(s-.45),1.75,.45,1.1],[-l*(s-.75),c.fim-.42,.75,.42]);FICA[id]=[[-l*(s-1.3),1.75,-l*PI/2],[l*(s-1.0),c.B4+.55,0]];}
    if(id==='presentes'){C_.push([-l*(s-.3),1.8,.3,1.2],[-l*.6,2.0,.6,.42]);FICA[id]=[[-l*.6,2.85,0]];}
    if(id==='c3'){C_.push([0,c.B2+1.15,.5,.5]);FICA[id]=[[-l*(s-.75),1.6,l*PI/2]];}
    if(id==='c4'){C_.push([-l*(s-.3),1.8,.3,1.25]);FICA[id]=[[-l*(s-1.25),1.8,-l*PI/2]];}}
  (V8.mobilia=V8.mobilia||{}).ukh=c=>MOV[c.id]?{col:MOV[c.id].map(([a,b,w,d])=>[a,c.d/2-b,w,d]),lugar:FICA[c.id].map(([a,b,y])=>[a,c.d/2-b,y])}:null;

  V8.ukhCasas=(L,k)=>{const{M,R,r_,m4,poe,ins,bloco,torno,tom,modelo,pano,vaso,monte,mesa,aduelas,entulho,laje,ameias,FOGOS,CORES}=k;
    for(const id in L){const c=L[id],{s,B1,B2,B3,B4,fim,h,f,w,d,P,Q,lado:l}=c,ry=f>0?0:PI,pele=['c1','c3','oficina'].includes(id)?M.reboco:M.barro,cal=M.reboco;
      const p=(a,y,b,r=0,rx=0,rz=0,e=1)=>m4(c.X(a),y,c.Z(b),ry+r,rx,rz,e);
      const CAL=()=>{const v=r_(1.9,2.25);return[v*.93,v*.97,v];};/* cal gasta: devolve a luz da porta */
      const cx=(mat,a0,a1,y0,y1,b0,b1,q=.03,t)=>poe(mat,bloco(Math.abs(a1-a0),y1-y0,Math.abs(b1-b0),q),p((a0+a1)/2,(y0+y1)/2,(b0+b1)/2),t??tom(.9,1.08));
      const S=w/2,H1=id==='c2'||id==='presentes'?5.2:4.6,H2=H1-1.0,pau=(a0,y0,b0,a1,y1,b1,r=.05,t)=>{const A=new THREE.Vector3(c.X(a0),y0,c.Z(b0)),B=new THREE.Vector3(c.X(a1),y1,c.Z(b1)),e=B.clone().sub(A),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),e.clone().normalize());poe(M.pau,new THREE.CylinderGeometry(r*.92,r,e.length(),7),new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5),q,new THREE.Vector3(1,1,1)),t??tom(.75,1.2));};
      const mod=(n,a,y,b,r=R()*6,e=1,t)=>modelo(n,p(a,y,b,r,0,0,e),t??tom(.82,1.02));
      const lamp=(a,y,b)=>{poe(M.vaso,torno([[.01,0],[.07,.005],[.1,.04],[.075,.07],[.03,.075],[.01,.07]],14),p(a,y,b),[.8,.55,.36]);FOGOS.push([c.X(a),y+.075,c.Z(b),.13]);};
      /* ---- paredes: por fora a pele da rua, por dentro cal gasta ---- */
      cx(pele,-S,-s,-.1,H1,0,B2);cx(pele,s,S,-.1,H1,0,B2);cx(pele,-S,-s,-.1,H2+.5,B2,d);cx(pele,s,S,-.1,H2+.5,B2,d);cx(pele,-s,s,-.1,H2+.5,fim,d);
      cx(pele,-s,-.66,-.1,h+.1,0,.35);cx(pele,.66,s,-.1,h+.1,0,.35);cx(pele,-.66,.66,2.1,h+.1,0,.35);cx(pele,-s,s,h+.1,H1,0,.35);
      for(const e of[-1,1]){cx(cal,e*s,e*(s-.05),0,h,.36,B1,.01,CAL());cx(cal,e*s,e*(s-.05),0,h-.4,B4,fim,.01,CAL());}cx(cal,-s,s,0,h-.4,fim,fim-.05,.01,CAL());
      const muro=(b0,b1,v,g,H)=>{const A=v-g,B=v+g;cx(cal,-s,A,0,H,b0,b1,.02,CAL());cx(cal,B,s,0,H,b0,b1,.02,CAL());cx(cal,A,B,2.15,H,b0,b1,.02,CAL());cx(M.pau,A-.12,B+.12,2.04,2.2,b0-.03,b1+.03,.02);cx(M.calc,A,B,-.05,.035,b0,b1,.02);};
      muro(B1,B2,P,.7,H1);muro(B3,B4,Q,.75,H2+.5);
      /* teto de vigas roliças, esteira e terraço */
      for(let b=.6;b<B1;b+=.52)pau(-s,h-.08,b,s,h-.08+r_(-.02,.02),b,.075,tom(1.7,2.4));for(let b=B4+.25;b<fim;b+=.52)pau(-s,h-.48,b,s,h-.48+r_(-.02,.02),b,.07,tom(1.7,2.4));
      cx(M.pau,-s,s,h,h+.07,.35,B1,.01,[1.05,1.35,1.5]);cx(M.pau,-s,s,h-.4,h-.33,B4,fim,.01,[1.05,1.35,1.5]);cx(M.barro,-s,s,h+.07,H1-.55,.35,B1,.02);cx(M.barro,-s,s,h-.33,H2,B4,fim,.02);
      /* fachada: soco, pilastras, aduelas, soleira gasta, janela de treliça, beirada de vigas */
      cx(M.basalto,-S-.06,-.86,-.2,.7,-.08,.1,.05);cx(M.basalto,.86,S+.06,-.2,.7,-.08,.1,.05);for(const a of[-S+.45,S-.45])cx(pele,a-.42,a+.42,.6,H1-.5,-.14,.05,.05,tom(.84,1.04));
      cx(M.calc,-S-.1,S+.1,H1-.12,H1+.1,-.12,.4,.04);aduelas([M.calc,M.barro],p(0,2.16,-.02),0,0,0,.66,.3,.24,9);cx(M.breu,-.6,.6,2.16,2.78,-.03,.02,.01);for(let i=-3;i<4;i++)cx(M.pau,i*.17-.022,i*.17+.022,2.16,2.16+Math.sqrt(Math.max(0,.42-i*i*.029)),-.07,-.03,.005);
      cx(M.calc,-.85,.85,-.08,.05,-.35,.3,.05);cx(M.pau,-.8,.8,2.045,2.2,.03,.43,.02);cx(cal,-s,-.68,0,h,.35,.4,.01,CAL());cx(cal,.68,s,0,h,.35,.4,.01,CAL());for(let a=-S+.5;a<S-.2;a+=.95)pau(a,H1-.5,-.5,a,H1-.5,.3,.075);
      for(const a of[-S+1.35,S-1.35]){cx(M.breu,a-.26,a+.26,1.75,2.4,-.02,.03,.01);for(let i=0;i<4;i++)cx(M.pau,a-.21+i*.14-.02,a-.21+i*.14+.02,1.72,2.43,-.07,-.03,.005);cx(M.calc,a-.38,a+.38,1.6,1.73,-.13,.05,.02);}
      /* parapeito e o que fica no terraço */
      for(const e of[-1,1])cx(pele,e*S,e*(S-.28),H1-.05,H1+.42,.1,B2,.03);cx(pele,-S,S,H1+.05,H1+.42,.02,.28,.03);cx(M.calc,-S-.05,S+.05,H1+.4,H1+.5,-.03,.33,.03);cx(pele,-s,s,H1-.05,H1+.3,B1,B2,.03);
      cx(M.calc,-S-.04,S+.04,H2+.48,H2+.58,fim-.02,d+.04,.03);for(const e of[-1,1])cx(M.calc,e*(S+.04),e*(s-.02),H2+.48,H2+.58,B2,d,.03);
      /* chão: laje na sala, terra batida e laje no pátio, esteira no quarto */
      const chao=(b0,b1,mat,q=.62)=>{for(let b=b0;b<b1-.05;b+=q){const e=Math.min(q,b1-b);let a=-s;while(a<s-.05){const g=Math.min(r_(.6,1.0),s-a);laje(mat,c.X(a+g/2),c.Z(b+e/2),.03,g,e,tom(.76,1.02));a+=g;}}};
      cx(M.terra,-s,s,-.3,-.02,.3,fim,.01,1);chao(.35,B1,M.calc);chao(B2,B3,M.barro,.48);chao(B4,fim,M.calc);
      /* cama de tijolo caiado, colchão de palha, manta */
      const cama=(a,b,cor)=>{cx(M.barro,a-1.0,a+1.0,0,.36,b-.5,b+.5,.05);cx(cal,a-1.02,a+1.02,.34,.41,b-.52,b+.52,.02);poe(M.pano,bloco(1.9,.13,.9,.05),p(a,.47,b),[.62,.53,.38]);const g=pano(1.25,1.06,.0,.0);poe(M.pano,g,p(a+.25*-l,.56,b,0,0,0),cor);poe(M.pano,bloco(.36,.15,.6,.07),p(a+.72*l,.6,b,.06),[.70,.62,.48]);};
      cama(l*(s-1.02),fim-.52,CORES[{oficina:0,c1:2,c2:5,presentes:1,c3:3,c4:4}[id]].map(v=>v*.9));if(id==='oficina')cama(-l*(s-1.02),fim-.52,CORES[4]);
      mod('tapetevelho',0,.035,B4+.75,PI/2+r_(-.05,.05),.62);
      /* nichos na parede do fundo, com a lamparina */
      for(const a of[-.55,.15]){cx(M.breu,a-.2,a+.2,1.2,1.65,fim-.07,fim-.03,.01,1.4);cx(M.calc,a-.26,a+.26,1.12,1.2,fim-.2,fim-.02,.02);}lamp(.15,1.2,fim-.13);mod('ceramica',-.55,1.2,fim-.13,R()*6,.45);
      /* pátio: forno de barro, jarra de água coberta, meia sombra de pano, vaso com planta */
      {const a=-l*(s-.42),b=B2+.55;poe(M.vaso,torno([[.42,0],[.44,.15],[.40,.5],[.27,.78],[.22,.84],[.17,.8],[.2,.7],[.05,.4]],18),p(a,0,b),[.62,.44,.30]);for(let i=0;i<5;i++)pau(a+l*.62+r_(-.1,.1),.06+(i>2?.09:0),b-.3,a+l*.62+r_(-.1,.1),.06+(i>2?.09:0),b+.35,.04);}
      {const a=l*(s-.3),b=B3-.35;poe(M.barro,bloco(.5,.18,.5,.03),p(a,.09,b),tom());vaso(c.X(a),.17,c.Z(b),0,.95);poe(M.madeira,torno([[.01,.03],[.17,.02],[.18,0],[.01,0]],16),p(a,1.05,b),tom());}
      poe(M.pano,pano(w-1.4,1.7,.3),p(0,H2+.35,B2+.75,0,-.12),CORES[{oficina:1,c1:4,c2:3,presentes:0,c3:2,c4:5}[id]].map(v=>v*.85));for(const e of[-1,1])pau(e*(s-.35),H2+.45,B2-.05,e*(s-.35),H2+.2,B2+1.6,.03);
      modelo('hera3',p(l*(s-.2),.6,B2+.5,l*-PI/2,0,0,.62),[.62,.68,.48]);
      /* escada de mão para o terraço */
      {const b=B2+1.55,a=-l*(s-.1);for(const e of[0,.42])pau(a+l*.55,.03,b+e,a+l*.05,H2+.9,b+e,.035);for(let i=1;i<10;i++){const t=i/10;pau(a+l*(.55-.5*t),t*(H2+.9),b-.03,a+l*(.55-.5*t),t*(H2+.9),b+.45,.022);}}
      const prat=(a,b,y,L_,e)=>{cx(M.pau,a-.02,a+e*-.3,y,y+.05,b-L_/2,b+L_/2,.01);for(const q of[-.4,.4])cx(M.pau,a,a+e*-.24,y-.2,y,b+q*L_-.03,b+q*L_+.03,.01);};
      /* ================= CADA UM ================= */
      if(id==='oficina'){/* Ixa e Kenu: o rosto que ninguém encomendou, lascas no chão, balde coberto */
        const a=-l*(s-.45);cx(M.pau,a-.42,a+.42,.0,.12,.65,2.85,.02);modelo('touroQ',p(-l*(s-.62),.12,1.75,l*PI/2,-.06,0,.72),1);
        for(let i=0;i<30;i++)ins('cp',()=>bloco(.34,.24,.28,.03),M.calc,p(-l*(s-r_(1.0,2.0)),.05,r_(.7,2.8),R()*6,R(),R(),r_(.1,.3)),tom(.8,1.1));
        const b0=1.0,a1=l*(s-.55);mesa(c.X(a1),0,c.Z(b0),ry,1.0,.62);for(let i=0;i<5;i++)pau(a1-.35+i*.15,.92,b0-.16,a1-.33+i*.15,.92,b0+.14,.014,[.5,.5,.55]);modelo('ceramica',p(a1+.3,.89,b0+.1,0,0,0,.5),1);
        poe(M.vaso,torno([[.02,0],[.2,.01],[.26,.34],[.24,.35]],16),p(-l*.2,.03,2.95),[.6,.4,.28]);poe(M.pano,pano(.5,.5,-.02),p(-l*.2,.40,2.95),[.7,.62,.5]);lamp(a1+.1,.9,b0-.12);}
      if(id==='c1'){/* Tumaq: conta tijolo rachado do portão, em pilhas de dez; a lança dorme de pé */
        const a=-l*(s-.35);for(let j=0;j<4;j++)for(let i=0;i<(j===3?6:10);i++)cx(i%7===3?M.calc:M.azul,a-.16+(i%2)*.17,a+(i%2)*.17,.03+(i>>1)*.1,.12+(i>>1)*.1,.85+j*.52,1.22+j*.52,.012,tom(.7,1.1));
        for(let i=0;i<17;i++)cx(M.breu,-l*(s-.055),-l*(s-.045),1.5,1.72,.8+i*.07+(i/5|0)*.06,.815+i*.07+(i/5|0)*.06,.002,1);
        pau(l*(s-.1),2.35,.6,l*(s-.35),.03,.7,.022);poe(M.bronze,bloco(.07,.34,.015,.006),p(l*(s-.08),2.5,.6,PI/2),1);const a1=l*(s-.9);mesa(c.X(a1),0,c.Z(2.3),ry,1.0,.6);mod('jarro',a1-.2,.89,2.3,0,.42);lamp(a1+.25,.9,2.3);for(const q of[-.5,.5])pau(a1+q*.7,.42,1.75,a1+q*.7,.02,1.75,.03);cx(M.pau,a1-.5,a1+.5,.4,.45,1.6,1.9,.01);}
      if(id==='c2'){/* Nayra e Yaru: pilão virado, cor em montes, panos tingidos no pátio, rosto riscado no chão */
        const a=-l*(s-.45);cx(M.barro,a-.42,a+.42,0,.62,.68,2.8,.04);cx(M.calc,a-.45,a+.45,.62,.7,.65,2.83,.03);[[.52,.16,.07],[.55,.36,.10],[.62,.58,.52],[.12,.28,.24],[.10,.09,.08]].forEach((q,i)=>monte(c.X(a+(i%2?.12:-.12)),.7,c.Z(.88+i*.42),q,.17));
        poe(M.basalto,torno([[.02,.36],[.17,.36],[.2,.1],[.14,0],[.02,0]],16),p(-l*.35,.03,2.7),1);pau(-l*.1,.06,2.95,l*.35,.06,2.75,.04);
        for(let i=0;i<3;i++){const g=new THREE.PlaneGeometry(1.0,1.5,8,10),v=g.attributes.position;for(let j=0;j<v.count;j++)v.setZ(j,.05*Math.sin(v.getX(j)*9+i*2)*(1-(v.getY(j)+.75)/1.6));g.computeVertexNormals();poe(M.pano,g,p(-1.2+i*1.2,1.75,B3-.45),[[.62,.2,.1],[.66,.45,.14],[.74,.7,.6]][i]);}pau(-s,2.5,B3-.45,s,2.5,B3-.45,.015);
        /* a segunda cama, de menino */const b=fim-.42,e=-l*(s-.75);cx(M.pau,e-.72,e+.72,.02,.2,b-.4,b+.4,.02);poe(M.pano,bloco(1.35,.12,.72,.05),p(e,.26,b),[.6,.5,.36]);lamp(a,.7,2.68);
        for(let q=0;q<2;q++)for(let i=0;i<14;i++){const t=i/14*2*PI;cx(M.calc,(q?.9:-.1)*l+Math.cos(t)*.3-.03,(q?.9:-.1)*l+Math.cos(t)*.3+.03,.032,.037,1.7+Math.sin(t)*.38-.03,1.7+Math.sin(t)*.38+.03,.002,1.6);}}
      if(id==='presentes'){/* Achu: prateleiras de presente, e a mesa com o que ninguém tocou */
        const a=-l*s;for(const y of[.45,1.05,1.65])prat(a,1.8,y,2.3,-l);const N=['jarro','ceramica','lanterna','bule','dallah','ceramica','jarro','bule'];for(let j=0;j<3;j++)for(let i=0;i<5;i++)if(R()<.86){const n=N[(j*5+i*3)%8];mod(n,a+l*.17,.5+j*.6,.85+i*.47,R()*6,n==='jarro'?.45:n==='lanterna'?.6:.8);}
        const a1=-l*.6;mesa(c.X(a1),0,c.Z(2.0),ry,1.2,.8);poe(M.pano,pano(.5,.5,-.05),p(a1,.93,2.0,.4),[.55,.16,.12]);poe(M.calc,bloco(.13,.2,.05,.03),p(a1,1.03,2.0,.3,-.5),1);mod('tapetevelho',-l*.6,.04,1.5,PI/2,.7);lamp(a1+.45,.9,1.8);mod('cestos',l*(s-.4),0,.75,0,.9);mod('saco2',l*(s-.35),0,2.9,0,.8);}
      if(id==='c3'){/* Wila: corda da porta à cama, bacia coberta, conchas que avisam quem entra */
        const y=1.0;pau(l*(s-.09),y,.5,l*(s-.09),y,B1,.014,[1.2,1,.7]);pau(P+l*.72,y,B2,l*(s-.09),y,B2+.1,.014,[1.2,1,.7]);pau(l*(s-.12),y,B2,Q+l*.8,y,B3,.014,[1.2,1,.7]);
        const a=0,b=B2+1.15;poe(M.basalto,torno([[.02,.5],[.42,.5],[.46,.62],[.5,.62],[.48,.4],[.28,.1],[.34,0],[.02,0]],22),p(a,.02,b),1);poe(M.pano,pano(1.02,1.02,-.03),p(a,.655,b),[.66,.6,.5]);
        for(let i=0;i<6;i++){const q=P-.5+i*.2,z=B1-.12;pau(q,2.05,z,q,1.72-(i%3)*.12,z,.004,[1.2,1,.7]);poe(M.calc,torno([[.005,0],[.035,.015],[.04,.05],[.01,.1]],8),p(q,1.62-(i%3)*.12,z),1.3);}
        const e=-l*(s-.5);poe(M.pano,bloco(.85,.18,1.5,.08),p(e,.1,1.6),[.42,.3,.2]);poe(M.pano,bloco(.3,.34,.6,.1),p(-l*(s-.18),.3,1.4),[.62,.5,.36]);mod('tapetevelho',-l*.3,.04,1.7,PI/2,.6);mod('jarro',-l*(s-.3),0,2.85,0,.8);lamp(l*(s-.6),.03,1.0);}
      if(id==='c4'){/* Sumi: rostos pequenos na parede, um banco virado para cada, tigela servida */
        const a=-l*(s-.12);for(let i=0;i<3;i++){prat(-l*s,.95+i*.8,1.0,.62,-l);}for(const[n,b,y,e]of[['mushussuQ',1.8,1.05,.42]])modelo(n,p(a-l*-.06,y,b,l*PI/2,-.1,0,e),1);
        for(let i=0;i<4;i++){const b=.8+i*.65,q=-l*(s-.85);cx(M.pau,q-.17,q+.17,.27,.32,b-.15,b+.15,.01);for(const x of[-.12,.12])for(const z of[-.1,.1])pau(q+x,.02,b+z,q+x*.8,.28,b+z*.8,.018);poe(M.vaso,torno([[.01,0],[.05,0],[.09,.05],[.08,.05],[.01,.015]],12),p(q,.32,b),[.7,.48,.3]);}
        const a1=l*(s-.55);mesa(c.X(a1),0,c.Z(1.1),ry,.95,.6);mod('potes',l*(s-.45),0,2.8,0,.8);lamp(a1,.9,1.1);mod('ceramica',a1-.3,.89,1.15,0,.6);}
    }};
}
