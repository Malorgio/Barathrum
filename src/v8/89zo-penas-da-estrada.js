/* ---------- V8.89zo — AS PENAS DA ESTRADA ----------
   Depois dos Sete Degraus (89zm), o que não tem número: a praia dos devolvidos, o carvalho, a carroça de gente, as rodas e a cinza.
   Mesmos corpos parados, mesmo ferro. Cada lugar tem dono e motivo, e a tábua diz qual. */
if(V8.seteDegraus&&V8.seteDegraus.Lugar){
  const S7=V8.seteDegraus,{Lugar,GENTE,corda,corrente,aro,Q0}=S7,O=V8.oficina,{pau,M4,madF}=O,PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z),{rnd,mix}=V8;
  Object.assign(GENTE,{enfD:['enf1',1,1,163,0x565044],enfE:['enf2',0,1,173,0x3e3830],atC:['atado',1,0,181,0x4a4238],atD:['atado',0,1,191,0x443a30],corD:['corrente1',1,0,197,0x5a5244]});
  /* roda de carroça: aro, cubo e raios, com o eixo no y local */
  const roda=(M,c,q,R,tom=.8)=>{aro(M,c,q,R,R,.085,tom);const on=(a,r,h=0)=>V(Math.cos(a)*r,h,Math.sin(a)*r).applyQuaternion(q).add(c);pau(M,on(0,0,-.14),on(0,0,.14),.19,.19,tom,{n:1});for(let i=0;i<10;i++){const a=i/10*2*PI;pau(M,on(a,.08),on(a,R),.055,.05,tom,{n:1});}};
  const DEF=[
    /* ---- 1: a praia ---- */
    {id:'mare',n:8,via:'trilha da baía de seixo',f:.88,w:11,nome:'Os Devolvidos da Maré',tab:[-10,.4],fal:null,obra(M,F,r){
        const u=V(this.tx,0,this.tz),H=4.4,X=[-7.4,-2.4,2.6,7.4];for(const x of X){pau(M,this.p(x,3,-.7),this.p(x,3,H),.20,.19,.75,{e:.035,ch:.25});this.barra(x,3,.24);}
        for(let i=0;i<3;i++)pau(M,this.p(X[i]-.5,3,H+.02),this.p(X[i+1]+.5,3,H+.02),.17,.17,.7,{e:.035,ch:.25});
        ['enfA','enfE','enfB','enfC','enfD','enfE','enfA'].forEach((n,i)=>{const x=-6.2+i*2.05+(r()-.5)*.5,k=X.findIndex((a,j)=>x<X[j+1]),t=(x-X[k])/(X[k+1]-X[k]),a=this.p(X[k],3,H),b=this.p(X[k+1],3,H);this.enforca(n,a.lerp(b,t).add(V(0,-.08,0)),1.15+r()*.55,.95+r()*.07);});
        /* o casco, deitado de lado e aberto, com as cavernas de fora */
        const c=this.p(1,12.5,.5),gi=.34,ro=-.52,q=new THREE.Quaternion().setFromAxisAngle(V(0,1,0),Math.atan2(u.x,u.z)+gi).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),ro)),P=(x,y,z)=>V(x,y,z).applyQuaternion(q).add(c),L=9,
          sec=(z,a)=>{const t=z/L,w=2.55*Math.pow(Math.max(0,1-t*t),.55),h=2.3+1.7*t*t;return P(Math.sin(a)*w,h-Math.cos(a)*h*(1-.12*Math.abs(Math.sin(a)))-(1-t*t)*.35,z);};
        for(let i=0;i<9;i++)pau(M,sec(-L+i*2*L/9,0),sec(-L+(i+1)*2*L/9,0),.26,.30,.5,{n:2,e:.02});
        for(let i=-8;i<=8;i++){const z=i*1.02,q0=(r()<.3?.55:.95);for(const s of[-1,1]){const lim=(s<0?1.45:1.62*q0)*(.85+r()*.2);for(let k=0;k<4;k++)pau(M,sec(z,s*lim*k/4),sec(z,s*lim*(k+1)/4),.13,.15,.55,{n:1,e:.02});}}
        for(const s of[-1,1])for(let f=0;f<(s<0?8:4);f++){const a=s*(.16+f*.165);for(let i=0;i<10;i++){if(r()<(s<0?.10+f*.02:.32))continue;const z=-8+i*1.6;pau(M,sec(z,a),sec(z+1.62,a),.235,.045,.62+r()*.25,{n:1,lado:V(0,1,0)});}}
        /* o pescoço da proa e o mastro caído */let b=sec(L*.97,0);for(let k=1;k<=5;k++){const e=P(0,1.9+k*.62,L+.15+Math.sin(k*.5)*1.0);pau(M,b,e,.24-k*.02,.28-k*.025,.55,{n:1});b=e;}
        pau(M,P(.4,.7,.5),this.p(8.4,8.6,.12),.26,.25,.65,{e:.03});for(let i=0;i<5;i++)this.barra(1+(i-2)*2.9*Math.cos(gi),12.5-(i-2)*2.9*Math.sin(gi),1.7);this.barra(6,9.6,.3);
        this.tabua(M,-10,.9);},
      pena:'«O mar devolveu o barco. A Baía devolveu a tripulação.» Sete nomes, todos de fora. Chegaram pedindo água, e a água de Seixo tem preço. Embaixo, riscado com faca: «não eram ladrões, eram sete».',fala:null},
    /* ---- 2: o carvalho ---- */
    {id:'carvalho',n:9,via:'Ferrugal a Derradeira',f:.80,w:8,nome:'O Carvalho dos Enforcados',tab:[-6.4,.4],fal:null,obra(M,F,r){
        const A=V8.ambiente,e=1.18,g=new THREE.Mesh(A.CMOR[0].t,A.casca),c=this.p(0,5.6,-.1);g.position.copy(c);g.scale.setScalar(e);g.rotation.y=1.1;g.castShadow=g.receiveShadow=true;g.userData.keep=true;this.g.add(g);g.updateMatrix();this.barra(0,5.6,.75);
        /* os galhos de verdade: em cada rumo, o ponto mais baixo que ainda deixa os pés fora do chão */
        const p=A.CMOR[0].t.attributes.position,B={},v=V(0,0,0);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(g.matrix);const dx=v.x-c.x,dz=v.z-c.z,R=Math.hypot(dx,dz),y=v.y-(groundH(this.x+v.x,this.z+v.z)-this.y);if(R<1.7||R>5.4||y<3.7||y>6.4)continue;const k=Math.floor((Math.atan2(dz,dx)+PI)/(PI/4));if(!B[k]||y<B[k][1])B[k]=[v.clone(),y];}
        let i=0;for(const k in B){if(i>=6)break;const[q,y]=B[k];this.enforca(['enfC','enfD','enfA','enfB','enfE','enfC'][i++],q,Math.max(.75,y-2.75),.96+r()*.06);}this.nGalhos=i;
        /* a escada ficou encostada */const a=this.p(1.9,4.0,0),b=c.clone().add(V(0,3.9,0)).lerp(a,.04),s=V(this.tx,0,this.tz).multiplyScalar(.24);for(const k of[-1,1])pau(M,a.clone().addScaledVector(s,k),b.clone().addScaledVector(s,k*.8),.07,.06,.8,{e:.015});for(let k=1;k<9;k++){const m=a.clone().lerp(b,k/9);pau(M,m.clone().addScaledVector(s,-1.05),m.clone().addScaledVector(s,1.05),.045,.045,.75,{n:1});}
        this.tabua(M,-6.4,.9);},
      pena:'«Aqui Ferrugal cobra o que a mina não cobrou.» Fugidos do turno, um por galho. O carvalho secou no ano do primeiro. Os de Derradeira dizem que ele já tinha secado antes, e que foi por isso que escolheram ele.',fala:null},
    /* ---- 3: a carroça ---- */
    {id:'carroca',n:10,via:'Salmoura a Ukhumar',f:.74,w:8,nome:'A Carroça de Gente',tab:null,fal:[[3.4,.2],[-1.2,.3]],obra(M,F){
        const u=V(this.tx,0,this.tz),n=V(this.nx,0,this.nz),c=this.p(-2,2.4,0),P=(x,y,z)=>c.clone().addScaledVector(u,x).addScaledVector(n,z).add(V(0,y,0)),e=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),n);
        for(const x of[-1.35,1.35])for(const z of[-1.02,1.02])roda(M,P(x,.62,z),e,.62);for(const x of[-1.35,1.35])pau(M,P(x,.62,-1.0),P(x,.62,1.0),.11,.11,.6,{n:1});
        for(const z of[-.62,.62])pau(M,P(-2.1,.80,z),P(2.1,.80,z),.13,.13,.7,{e:.015});for(let i=0;i<13;i++)pau(M,P(-1.95+i*.325,.90,-.86),P(-1.95+i*.325,.90,.86),.30,.05,.85,{n:1,lado:u});
        for(const x of[-2,0,2])for(const z of[-.84,.84])pau(M,P(x,.9,z),P(x,2.55,z),.10,.10,.75,{n:2});for(const z of[-.84,.84])for(const y of[1.45,2.55])pau(M,P(-2.05,y,z),P(2.05,y,z),.09,.08,.75,{n:2});for(const x of[-2,2])for(const y of[1.45,2.55])pau(M,P(x,y,-.86),P(x,y,.86),.08,.08,.75,{n:1});
        for(let i=1;i<14;i++){const x=-2+i*4/14;for(const z of[-.84,.84])pau(F,P(x,.92,z),P(x,2.55,z),.022,.022,.7,{n:1});pau(M,P(x,2.58,-.86),P(x,2.58,.86),.07,.035,.7,{n:1});}for(let i=1;i<6;i++)for(const x of[-2,2])pau(F,P(x,.92,-.84+i*.28),P(x,2.55,-.84+i*.28),.022,.022,.7,{n:1});
        for(const z of[-.5,.5])pau(M,P(-2.1,.78,z),P(-4.7,.16,z*.9),.11,.10,.75,{e:.02});pau(M,P(-4.6,.2,-.7),P(-4.6,.2,.7),.10,.10,.7,{n:1});
        const pi=y=>P(0,y,0);[['gaiA',-1.3,.15,.5],['gaiC',-.1,-.35,2.2],['gaiB',1.2,.2,-1.2]].forEach(([k,x,z,g])=>this.corpo(k,P(x,.93,z),g));
        /* os que não couberam vão a pé, presos à traseira */const L=[P(2.1,.85,0)];[['corD',3.6,2.4],['corA',5.0,2.6],['corC',6.4,2.2]].forEach(([k,x,z],i)=>{const b=this.corpo(k,this.p(x,z,-.01),-PI/2+(i-1)*.12,this.g,[.95,1,1.02][i]);aro(F,b.on(b.c.pescoco),b.q(b.c.toQ),.080,.085,.034,.6);corrente(F,b.on(b.c.pE),b.on(b.c.pD),.10);L.push(b.on(b.c.pescoco).add(V(0,-.03,0)));this.barra(x,z,.36);});for(let i=0;i<L.length-1;i++)corrente(F,L[i],L[i+1],.14);
        for(const x of[-3.3,-2,-.7])this.barra(x,2.4,1.0);},
      fala:['«A mula morreu ontem. O dono foi buscar outra. Deixou a gente na sombra, que é bom homem.»','«Em Ukhumar pagam por dente. Eu arranquei dois. Fiz mal?»','«Tem uma tranca. Todo mundo olha pra tranca. A chave está em Salmoura.»','Ninguém pede nada. Quando você se afasta, alguém lá dentro recomeça a contar.']},
    /* ---- 4: as rodas ---- */
    {id:'rodas',n:11,via:'estrada da ponte',f:.78,w:8,nome:'As Rodas',tab:[-7.2,.4],fal:null,obra(M,F,r){
        [['bruB',-4.8,2.2,3.5],['bruB',-.4,3.6,4.3],[null,4.2,2.0,3.1]].forEach(([k,x,z,H],i)=>{const t=this.p(x,z,H),q=new THREE.Quaternion().setFromEuler(new THREE.Euler((r()-.5)*.16,r()*3,(r()-.5)*.16+(k?0:.42)));pau(M,this.p(x,z,-.7),t,.19,.17,.7,{e:.035,ch:.25});roda(M,t.clone().add(V(0,.05,0)),q,1.02,.75);this.barra(x,z,.24);
          if(k){const b=this.corpo(k,V(0,0,0),i*1.9+.4,this.g,.98),m=b.on(b.c.peito);b.h.position.add(t).sub(V(m.x,0,m.z)).add(V(0,.13,0));b.h.updateMatrix();for(const w of['pE','pD','tE','tD'])aro(M,b.on(b.c[w]),Q0,.062,.062,.022,1.1);}
          else{const c=t.clone().addScaledVector(V(this.tx,0,this.tz),-.8);const g=this.solto(c,1.2),l=[];corda(l,V(0,0,0),V(.02,-1.3,0));this.fecha(l,null,g);}});this.tabua(M,-7.2,.9);},
      pena:'«Mataram o cobrador da ponte.» Duas rodas ocupadas e uma torta, com a corda cortada. Alguém desceu o terceiro de noite. O nome dele foi raspado da tábua com cuidado, como se raspa o nome de um filho.',fala:null},
    /* ---- 5: a cinza ---- */
    {id:'cinza',n:12,via:'subida da caldeira',f:.42,w:6,nome:'Os Plantados',tab:[-5.4,.4],fal:[[.1,1.0]],obra(M,F,r){
        /* o corpo inteiro está lá embaixo: só a cabeça passa do chão */
        [['atC',-3.2,1.8],['atD',-1.4,3.2],['ataA',.1,1.9],['ataB',1.9,3.4],['atC',3.4,2.0],['atD',4.9,3.6]].forEach(([n,x,z],i)=>{const c=S7.pega(n),b=this.corpo(n,this.p(x,z,-(c.pescoco.y-.05)),(r()-.5)*.8);this.barra(x,z,.3);
          const l=[],k=this.p(x,z,.03);for(let j=0;j<9;j++){const a=j/9*2*PI+r()*.4,d=.30+r()*.12;l.push([new THREE.IcosahedronGeometry(.07+r()*.06,0),M4(k.x+Math.cos(a)*d,k.y-.01,k.z+Math.sin(a)*d,r()*3,r()*3,0,1.2,.6,1),.35+r()*.25]);}const o=V8.junta(l.map(([g,m,t])=>[g,m,t]),O.pedF,'degraus');o.userData.keep=true;this.g.add(o);});
        pau(M,this.p(-4.4,2.6,.02),this.p(-3.6,3.9,.10),.05,.05,.8,{n:2});this.tabua(M,-5.4,.9);},
      pena:'«A montanha pediu semente.» A cinza está morna. Quem plantou deixou a pá e uma medida de corda, para que todos ficassem à mesma altura. O sétimo buraco está aberto.',
      fala:['«É quente embaixo. No começo é bom.»','«O do lado parou de cantar. Rega ele? Tem quem regue.»','«Não chuta a cinza. Eu ainda respiro por aí.»']},
    /* ---- 6: a volta ---- trabalho repetido como oração */
    {id:'volta',n:13,via:'trilha do gelo',f:.24,w:7,nome:'Os da Volta',tab:[-6.6,.3],fal:[[2.6,1.3],[-2.4,1.4]],obra(M,F,r){
        const c=this.p(0,4.6,0),l=[];O.pedra(l,c.x,c.y+.55,c.z,2.3,1.1,2.2,.8,.4);O.pedra(l,c.x,c.y+1.2,c.z,1.5,.5,1.4,.9,1.1);for(let i=0;i<26;i++){const a=i/26*2*PI+r()*.1,R=3.55+r()*.35,k=this.p(Math.cos(a)*R,4.6+Math.sin(a)*R*.92,0);O.pedra(l,k.x,k.y+.02,k.z,.3+r()*.3,.16,.28+r()*.2,.7+r()*.3,r()*3);}this.pedras(l);
        pau(M,c.clone().add(V(0,.2,0)),c.clone().add(V(0,2.35,0)),.30,.30,.7,{e:.04,ch:.3});this.barra(0,4.6,1.3);
        [['corA',.35],['corB',2.45],['corC',4.55]].forEach(([n,a],i)=>{const R=2.55,k=this.p(Math.cos(a)*R,4.6+Math.sin(a)*R*.92,-.01),ta=V(k.x-c.x,0,k.z-c.z).normalize(),t=V(-ta.z,0,ta.x),b=this.corpo(n,k,Math.atan2(t.x,t.z)-this.yaw,this.g,[1,.96,1.02][i]);const y=c.y+1.42,e=V(c.x+ta.x*3.1,y,c.z+ta.z*3.1);pau(M,V(c.x,y,c.z).addScaledVector(t,.42),e.addScaledVector(t,.42),.15,.14,.75,{e:.03,ch:.2});
          aro(F,b.on(b.c.pescoco),b.q(b.c.toQ),.080,.085,.034,.6);corrente(F,b.on(b.c.pescoco),V(c.x+ta.x*1.5,y,c.z+ta.z*1.5).addScaledVector(t,.42),.12);corrente(F,b.on(b.c.tE),b.on(b.c.tD),.10);this.barra(Math.cos(a)*R,4.6+Math.sin(a)*R*.92,.36);});this.tabua(M,-6.6,.8);},
      pena:'«Mil voltas pelo avô, que moveu um marco.» O marco voltou ao lugar há sessenta anos. O dono da terra morreu, os netos dele também. Alguém ainda vem, uma vez por mês, conferir o sulco com uma régua.',
      fala:['«Novecentas e doze. Não me faz falar, que eu perco a conta e começo do um.»','«Meu pai parou nas quatrocentas. As dele não valeram.»','«No começo eu empurrava. Agora, se eu paro, ela me empurra.»']},
    /* ---- 7: os calados ---- silêncio como castigo */
    {id:'calados',n:14,via:'trilha do gelo',f:.66,w:7,nome:'Os Calados',tab:[-6.8,.3],fal:[[-3.6,1.0],[0,1.0],[3.6,1.0]],obra(M,F,r){
        for(let i=0;i<24;i++){const x=-6+i*.52;if(i===15)continue;pau(M,this.p(x,3.9,-.4),this.p(x+(r()-.5)*.06,3.9+(r()-.5)*.05,2.5+r()*.35),.46,.07,.6+r()*.3,{n:3,e:.015,lado:V(this.tx,0,this.tz)});}for(const h of[.7,2.0])pau(M,this.p(-6.3,4.02,h),this.p(6.3,4.02,h),.13,.09,.65,{e:.02});for(let i=0;i<9;i++)this.barra(-5.6+i*1.4,3.9,.5);
        ['atC','ataA','atD','ataB','atC'].forEach((n,i)=>{const x=-4.4+i*2.2;if(i===3){/* o lugar de quem falou */pau(M,this.p(x,2.5,-.5),this.p(x,2.5,1.5),.15,.14,.7,{e:.025,ch:.2});const k=this.p(x+.06,2.35,.03);corrente(F,this.p(x,2.42,1.35),k,.2);aro(F,k,Q0,.10,.10,.03,.8);return;}const b=this.corpo(n,this.p(x,2.2,-.02),PI,this.g,.95+r()*.07);pau(M,this.p(x,1.86,-.5),this.p(x,1.86,1.5),.15,.14,.7,{e:.025,ch:.2});const q=b.on(b.c.pescoco);aro(F,q,b.q(b.c.toQ),.082,.088,.036,.6);corrente(F,q,this.p(x,1.90,1.30),.1);
          /* a mordaça de ferro */const o=b.on(b.c.olho).add(V(0,-.075,0));aro(F,o,b.q(b.c.cabQ),.092,.112,.040,.9);this.barra(x,2.1,.36);});this.tabua(M,-6.8,.8);},
      pena:'«Sabiam, e não disseram.» Ninguém escreveu o quê. Estão virados para a parede, para não verem quem passa e não terem mais nada a calar. O quarto lugar está vazio e a corrente, limpa: esse falou.',
      fala:['Ele ouve você. O ombro para. A mordaça range uma vez, como quem começa uma palavra e a devolve.','Na madeira, na altura da boca, a respiração de anos fez uma mancha redonda.','Os dedos batem no poste: três, pausa, dois. O vizinho responde. Faz tempo que conversam.']},
    /* ---- 8: os fiadores ---- o corpo como dívida */
    {id:'fiadores',n:15,via:'Ferrugal a Derradeira',f:.17,w:8,nome:'Os Fiadores',tab:[-8,.3],fal:[[-4.4,1.6],[1.6,1.6]],obra(M,F,r){
        const H=5.3,X=[-6.6,-.9,4.8];for(const x of X){pau(M,this.p(x,3.2,-.7),this.p(x,3.2,H),.24,.23,.7,{e:.04,ch:.3});pau(M,this.p(x,5.2,-.4),this.p(x,3.2,H*.62),.15,.14,.65,{e:.03});this.barra(x,3.2,.28);}for(let i=0;i<2;i++)pau(M,this.p(X[i]-.6,3.2,H+.05),this.p(X[i+1]+.6,3.2,H+.05),.21,.20,.7,{e:.04,ch:.3});
        [['gaiA',-5,.9,.4],['gaiC',-2.7,1.9,2.4],['gaiB',1,.7,-.5],['gaiA',3.2,1.6,1.4]].forEach(([n,x,L,g])=>{const k=x<X[1]?0:1,t=(x-X[k])/(X[k+1]-X[k]),a=this.p(X[k],3.2,H-.05).lerp(this.p(X[k+1],3.2,H-.05),t);this.gaiola(n,a,L,g);});
        /* a mesa do credor, com a balança e o banco vazio */const u=V(this.tx,0,this.tz);for(const x of[6.0,7.4])for(const z of[1.5,2.2])pau(M,this.p(x,z,-.1),this.p(x,z,.76),.08,.08,.7,{n:1});for(const z of[1.55,1.85,2.15])pau(M,this.p(5.85,z,.79),this.p(7.55,z,.79),.28,.05,.85,{n:3,e:.01});this.barra(6.7,1.85,.8);const q=this.p(6.4,1.85,.82);pau(F,q,q.clone().add(V(0,.46,0)),.03,.03,.8,{n:1});pau(F,q.clone().add(V(0,.45,0)).addScaledVector(u,-.26),q.clone().add(V(0,.41,0)).addScaledVector(u,.26),.024,.024,.8,{n:1});for(const s of[-1,1]){const e=q.clone().add(V(0,.43-.02*s,0)).addScaledVector(u,.26*s),b=e.clone().add(V(0,-.24,0));corrente(F,e,b,0);aro(F,b,Q0,.085,.085,.02,.9);}this.tabua(M,-8,.8);},
      pena:'«Assinaram por outro.» Quem devia foi embora. A lei de Ferrugal pesa o fiador no dia da prisão e uma vez por estação: o que ele emagrece é abatido da dívida, em arráteis.',
      fala:['«Faltam onze arráteis. Eu não como de propósito.»','«Era meu cunhado. Mandou carta. Diz que está bem de vida.»','«O da ponta quitou ontem. Ainda não vieram tirar.»']},
    /* ---- 9: a porta ---- penitência que dá lucro */
    {id:'porta',n:16,via:'Salmoura a Ukhumar',f:.15,w:7,nome:'A Porta do Perdão',tab:[-1.5,.4],fal:[[2.4,1.4],[5.6,1.4]],obra(M,F,r){
        /* uma porta fechada em pé no descampado, sem casa */const x0=-4.2,z0=2.6;for(const z of[-.82,.82])pau(M,this.p(x0,z0+z,-.7),this.p(x0,z0+z,3.05),.26,.26,.7,{e:.04,ch:.3});pau(M,this.p(x0,z0-1.25,3.12),this.p(x0,z0+1.25,3.12),.30,.28,.7,{e:.04});const n=V(this.nx,0,this.nz);for(let i=0;i<5;i++)pau(M,this.p(x0,z0-.56+i*.28,.06),this.p(x0,z0-.56+i*.28,2.92),.27,.08,.8+r()*.2,{n:3,e:.01,lado:n});for(const h of[.5,1.5,2.5]){const a=this.p(x0+.06,z0-.68,h),b=this.p(x0+.06,z0+.60,h);pau(F,a,b,.09,.02,.8,{n:1});}for(let k=0;k<3;k++)aro(F,this.p(x0+.12,z0+.42,1.05+k*.22),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),V(this.tx,0,this.tz)),.075,.075,.022,.9);for(const z of[-.8,0,.8])this.barra(x0,z0+z,.32);
        const l=[];for(let i=0;i<3;i++){const k=this.p(x0+.75+i*.5,z0,.16-i*.07);O.pedra(l,k.x,k.y-.06,k.z,.55,.22,1.9,.85,Math.atan2(this.nx,this.nz));}this.pedras(l);
        const L=[];[['curA',-1.9],['corA',.4],['corB',2.0],['corD',3.5],['corC',5.1],['curB',6.7]].forEach(([k,x],i)=>{const b=this.corpo(k,this.p(x,z0+(r()-.5)*.3,-.01),-PI/2+(r()-.5)*.25,this.g,.95+r()*.08);if(i&&i<5){aro(F,b.on(b.c.pescoco),b.q(b.c.toQ),.080,.085,.034,.6);L.push(b.on(b.c.pescoco).add(V(0,-.03,0)));}this.barra(x,z0,.36);});for(let i=0;i<L.length-1;i++)corrente(F,L[i],L[i+1],.14);
        /* a caixa das esmolas é a única coisa nova */const c=this.p(-2.9,.9,0);pau(M,c.clone().add(V(0,-.3,0)),c.clone().add(V(0,.85,0)),.14,.14,.95,{e:.01});pau(M,this.p(-3.12,.9,.98),this.p(-2.68,.9,.98),.34,.28,1.05,{n:2});this.barra(-2.9,.9,.24);this.tabua(M,-1.5,.7);},
      pena:'«Abre uma vez por ano, para um.» A porta não tem casa atrás. Dá para dar a volta nela em seis passos. Ninguém da fila deu. A caixa ao lado é esvaziada toda semana, e a madeira dela é nova.',
      fala:['«Sou o terceiro. Era o quinto quando cheguei. Dois morreram na minha frente, que Deus perdoe a sorte.»','«Atrás? Não olhei. Você olhou? Não me conta.»','«Meu pai pagou o lugar. Eu herdei a fila.»']},
    /* ---- 10: a balança ---- */
    {id:'balanca',n:17,via:'Aurelia a Hrafnvik',f:.78,w:7,nome:'A Balança',tab:[-6.4,.3],fal:[[-3.4,1.5]],obra(M,F,r){
        const c=this.p(0,3.6,0),u=V(this.tx,0,this.tz),H=5.4;for(const z of[2.9,4.3])for(const s of[-1,1])pau(M,this.p(s*1.0,z,-.6),this.p(0,3.6+(z-3.6)*.35,H),.21,.20,.7,{e:.035,ch:.3});for(const s of[-1,1])this.barra(s*.8,3.6,.6);
        const t=V(c.x,this.p(0,3.6,H-.1).y,c.z),a=t.clone().addScaledVector(u,-3.6).add(V(0,.62,0)),b=t.clone().addScaledVector(u,3.6).add(V(0,-.62,0));pau(M,a,b,.26,.24,.75,{n:3,e:.04,ch:.3});aro(F,t,new THREE.Quaternion().setFromUnitVectors(V(0,1,0),V(this.nx,0,this.nz)),.24,.24,.05,.8);
        this.gaiola('gaiB',a,1.7,.3);/* o outro prato: pedra demais, e uma ainda por pôr */const g=this.solto(b,.25),F_=[],l=[],y=-(b.y-this.p(3.6,3.6,.30).y);for(const[x,z]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])corrente(F_,V(0,0,0),V(x,y,z),0);const T=[];for(let i=0;i<5;i++)pau(T,V(-.72,y,-.6+i*.3),V(.72,y,-.6+i*.3),.28,.06,.75,{n:2});for(let i=0;i<9;i++)O.pedra(l,(r()-.5)*.9,y+.18+(i/3|0)*.26,(r()-.5)*.9,.5+r()*.2,.34,.45+r()*.2,.8+r()*.3,r()*3);this.fecha(T,F_,g);this.pedras(l,g);
        const m=[];for(const[x,z,e]of[[5.3,2.2,.7],[5.9,3.0,.55],[2.2,1.4,.6]]){const k=this.p(x,z,.12);O.pedra(m,k.x,k.y,k.z,e,.4,e*.9,.9,r()*3);this.barra(x,z,.4);}this.pedras(m);this.tabua(M,-6.4,.8);},
      pena:'«Sai quando pesar mais que a culpa.» No outro prato, pedras de rio, cada uma com o nome de um parente riscado. Quem passa e tem pena tira uma. Quem passa de noite põe duas.',
      fala:['«Tira uma pra mim? Não, essa não. Essa é minha mãe.»','«Eu era pesado quando entrei. Foi por isso que me escolheram.»']}];
  Lugar.prototype.pedras=function(l,pai=this.g){const o=V8.junta(l,O.pedF,'degraus');o.userData.keep=true;pai.add(o);};
  for(const d of DEF){const P=new Lugar(d);if(P.x===undefined){console.warn('pena sem lugar',d.id,P.custo);continue;}S7.L.push(P);S7.de[d.id]=P;
    if(d.tab&&P.pena){const[X,Z]=P.em(d.tab[0],d.tab[1]);addInteract('vila',X,Z,1.9,'Ler a pena',()=>showDialogue(P.nome,P.pena));}
    if(P.fala&&d.fal){let k=0;for(const f of d.fal){const[X,Z]=P.em(...f);addInteract('vila',X,Z,2.1,'Falar com quem cumpre a pena',()=>showDialogue(P.nome,P.fala[k++%P.fala.length]));}}}
}
