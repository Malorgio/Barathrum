/* ---------- V8.89zj2 — DERRADEIRA: O QUARTO DA ESTALAGEM ----------
   O andar de cima no lugar dele: sobe-se a escada andando, corredor de quatro portas e o quarto do fim, com a janela sobre a rua.
   Medidas e chave em 16g2. O salão e o andar ocupam o mesmo x,z: só quem joga tem andar; os moradores continuam no salão.
   Eufrásia aluga; sem pagar, a porta do quarto não abre. As interações entram no fim da lista: o save conta os objetos pela ordem. */
if(V8.derradeira&&V8.derradeira.quarto&&V8.derradeira.estalagem){
  const D=V8.derradeira,E=D.estalagem,T=D.quarto,{H,ESC,COR,QUA,PORTA,VAO,TETO}=T,{casa,cor,em,r_,R,LINHO,LA,LAESC,SAL,BARRO,MATS}=V8.derKit,PI=Math.PI,{W,c,sh,fh,ry}=E,k=casa(TETO);k.cor=cor;
  const[cx,cz]=W(0,0),y0=c.piso+D.DH,[ux,uz]=W(1,0),[wx,wz]=W(0,1),rx=ux-cx,rz=uz-cz,fx=wx-cx,fz=wz-cz,loc=(x,z)=>{const dx=x-cx,dz=z-cz;return[dx*rx+dz*rz,dx*fx+dz*fz];};
  const pa=PORTA.a,pw=PORTA.w,NEGRO=[.012,.010,.008],{mix,clamp}=V8;
  /* ================= OBRA ================= */
  /* soalho e forro, tábua ao longo da casa; o vão da escada fica aberto */
  const chao=(a0,a1,b0,b1)=>{const n=Math.round((b1-b0)/.27);for(let i=0;i<n;i++)k.dei([a0,-.03,mix(b0,b1,(i+.5)/n)],[a1,-.03,mix(b0,b1,(i+.5)/n)],(b1-b0)/n-.008,.06,r_(.5,.72));};
  const forro=(a0,a1,b0,b1)=>{const n=Math.round((b1-b0)/.3);for(let i=0;i<n;i++)k.dei([a0,TETO+.02,mix(b0,b1,(i+.5)/n)],[a1,TETO+.02,mix(b0,b1,(i+.5)/n)],(b1-b0)/n-.005,.04,r_(.3,.42));};
  chao(COR.a0,COR.a1,COR.b0-.06,COR.b1+.12);chao(QUA.a0-.05,QUA.a1,QUA.b0-.02,QUA.b1);
  forro(COR.a0,COR.a1,COR.b0-.06,COR.b1+.12);forro(QUA.a0-.05,QUA.a1,QUA.b0-.02,QUA.b1);forro(ESC.a0,ESC.a1+.05,COR.b1+.1,VAO.b1+.05);
  for(const b of[.55,1.75,2.95,4.1])k.pau([QUA.a0,TETO-.07,b],[QUA.a1,TETO-.07,b],.15,.16,.42);for(const a of[-5.2,-3.1,-1.0,1.1,3.2,5.3])k.pau([a,TETO-.06,COR.b0],[a,TETO-.06,COR.b1],.14,.14,.40);
  /* tabique de tábua em pé, com o escuro atrás da junta; furos = portas [centro, largura] */
  const PH=1.92,tabique=(eixo,q,p0,p1,h0,h1,furos=[],face=1)=>{const P=(p,y,o=0)=>eixo==='a'?[p,y,q+o]:[q+o,y,p],lado=eixo==='a'?new THREE.Vector3(1,0,0):new THREE.Vector3(0,0,1),n=Math.max(1,Math.round((p1-p0)/.235)),w=(p1-p0)/n;
    for(let i=0;i<n;i++){const p=p0+(i+.5)*w,f=furos.find(f=>Math.abs(p-f[0])<f[1]/2+w*.3);k.pau(P(p,f?h0+PH+.06:h0),P(p,h1),w-.006,.035,r_(.46,.66),{lado});}
    const cortes=[p0,...furos.flatMap(f=>[f[0]-f[1]/2-.06,f[0]+f[1]/2+.06]),p1];for(let i=0;i<cortes.length;i+=2){const a=cortes[i],b=cortes[i+1];if(b-a<.05)continue;for(const y of[h0+.07,h0+1.15])k.pau(P(a,y,face*.035),P(b,y,face*.035),.10,.045,.42);const g=new THREE.BoxGeometry(eixo==='a'?b-a:.012,h1-h0,eixo==='a'?.012:b-a);k.L.l.push([cor(g,NEGRO),em(...P((a+b)/2,(h0+h1)/2)),1]);}
    for(const f of furos){for(const s of[-1,1])k.pau(P(f[0]+s*(f[1]/2+.05),h0),P(f[0]+s*(f[1]/2+.05),h0+PH+.05),.11,.13,.40);k.pau(P(f[0]-f[1]/2-.14,h0+PH+.05),P(f[0]+f[1]/2+.14,h0+PH+.05),.14,.13,.40);}};
  /* folha de porta: do gonzo para +a, face para o corredor */
  const folha=(kk,x,z,w)=>{const n=4;for(let i=0;i<n;i++)kk.pau([x+(i+.5)*w/n,.02,z],[x+(i+.5)*w/n,PH,z],w/n-.008,.045,r_(.40,.55));for(const s of[-1,1])for(const y of[.35,1.5])kk.ferro(new THREE.BoxGeometry(w*.86,.055,.008),em(x+w*.45,y,z+s*.028),.28);for(const s of[-1,1])kk.ferro(new THREE.TorusGeometry(.045,.008,5,12),em(x+w-.12,.98,z+s*.04),.30);kk.ferro(new THREE.BoxGeometry(.06,.11,.008),em(x+w-.12,.86,z-.028),.26);};
  const FECH=[[-4.15,.86],[-1.45,.86],[1.45,.86]],TRAS=[[-3.6,.86],[4.9,.86]],bF=COR.b1+.05,bT=COR.b0-.03;
  tabique('a',bF,ESC.a1+.02,COR.a1,0,TETO,[...FECH,[pa,pw]],-1);tabique('a',bT,COR.a0,COR.a1,0,TETO,TRAS,1);
  for(const[a,w]of FECH){folha(k,a-w/2,bF,w);k.L.l.push([cor(new THREE.BoxGeometry(w,PH,.01),NEGRO),em(a,PH/2,bF+.05),1]);}for(const[a,w]of TRAS){folha(k,a-w/2,bT,w);k.L.l.push([cor(new THREE.BoxGeometry(w,PH,.01),NEGRO),em(a,PH/2,bT-.05),1]);}
  tabique('b',QUA.a0-.05,QUA.b0,QUA.b1,0,TETO,[],1);
  /* a caixa da escada: tabique do lado da casa, do forro do salão para cima, e a testa sobre os primeiros degraus */
  tabique('b',ESC.a1+.02,COR.b1+.1,VAO.b1,-.22,TETO,[],-1);tabique('a',VAO.b1,ESC.a0,ESC.a1+.02,-.22,TETO,[],-1);
  /* o peito da chaminé atravessa o corredor: pedra morna */
  for(let j=0;j<10;j++)for(let i=0;i<4;i++)V8.oficina.pedra(k.L.s,-2.45-.51+i*.34+(j%2?.05:-.05),.12+j*.236,bT+.09,.335,.225,.17,.5,0);
  /* ---- o quarto ---- */
  k.cama(5.83,.62,LA);k.arca(5.83,2.02,.95,.46);k.fofo(5.75,.585,2.02,.62,.10,.32,LAESC,.1);
  k.mesa(4.55,4.06,1.15,.56);k.mocho(4.40,3.42);k.vaso(4.98,.76,4.02,.075,.17);
  /* a tigela de quem dorme aqui, virada como as do salão */k.vaso(4.35,.76,3.98,.085,.055,BARRO,2);k.L.l[k.L.l.length-1][1]=em(4.35,.816,3.98,0,PI);
  const VELA=[4.72,.76,4.12];k.vela(...VELA,.13);k.balde(3.62,4.12);
  k.pau([QUA.a0+.03,1.62,1.35],[QUA.a0+.03,1.62,2.75],.11,.04,.5);for(let i=0;i<5;i++)k.pau([QUA.a0+.04,1.60,1.5+i*.27],[QUA.a0+.15,1.65,1.5+i*.27],.025,.025,.5);
  k.cruz(5.83,1.62,QUA.b0+.05,.36);
  {const g=new THREE.PlaneGeometry(.75,1.25,8,10),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,.006+.012*V8.noise(p.getX(i)*5,p.getY(i)*5));g.computeVertexNormals();k.L.p.push([cor(g,[.25,.16,.10]),em(4.45,.004,1.35,.06,-PI/2),1]);}
  /* riscos de quem dormiu aqui, na parede da cama */for(let l=0;l<6;l++){const n=[3,3,2,3,1,11][l];for(let i=0;i<n;i++)k.L.l.push([cor(new THREE.BoxGeometry(.006,.075,.011),[.035,.028,.022]),em(QUA.a1-.004,1.02+l*.105,.05+i*.052+(l%2)*.04,0,r_(-.12,.12)),1]);}
  const g=new THREE.Group();g.position.set(cx,y0+H,cz);g.rotation.y=ry;g.userData.keep=true;g.name='der_quarto';for(const[n,m]of MATS())if(k.L[n].length)g.add(V8.junta(k.L[n],m,'derMoveis',n==='m'||n==='p'));g.visible=false;scene.add(g);V8.derMoveis.push({g,x:cx,z:cz});
  /* o vidro da janela: visto da rua, aceso como os outros; de dentro, deixa ver a rua */
  const viM=new THREE.MeshStandardMaterial({color:0x2a2116,roughness:.35,emissive:0xd98a3a,emissiveIntensity:.3}),vi=new THREE.Mesh(new THREE.PlaneGeometry(.85,1.1),viM);viM.userData.v8a=true;vi.position.set(4.624,.75+.55,fh+.16);g.add(vi);
  /* a folha do quarto, que gira para dentro */
  const kp=casa(TETO);folha(kp,0,0,pw-.02);const fo=new THREE.Group();fo.position.set(pa-pw/2+.01,0,bF);for(const[n,m]of MATS())if(kp.L[n].length)fo.add(V8.junta(kp.L[n],m,'derMoveis',n==='m'));g.add(fo);let an=0;
  /* chama da vela e do lampião do corredor */
  const LAMP=[2.75,1.72,bF-.16],LAMPE=[-2.8,1.72,bF-.16],chM=new THREE.MeshBasicMaterial({color:0xffc26a,toneMapped:false}),chG=new THREE.SphereGeometry(.012,8,8).scale(1,2.3,1),CH=[[VELA[0],VELA[1]+.185,VELA[2]],...[LAMP,LAMPE].map(l=>[l[0],l[1]+.16,l[2]])].map(p=>{const m=new THREE.Mesh(chG,chM);m.position.set(...p);g.add(m);return m;});
  {const q=casa(1);for(const l of[LAMP,LAMPE]){q.dei([l[0]-.13,l[1]-.02,l[2]+.02],[l[0]+.13,l[1]-.02,l[2]+.02],.18,.03,.5);q.vela(...l,.10);}for(const[n,m]of MATS())if(q.L[n].length)g.add(V8.junta(q.L[n],m,'derMoveis',false));}
  /* pegadas molhadas: vêm da escada, param na porta e voltam */
  const pg=new THREE.Group(),pM=new THREE.MeshStandardMaterial({color:0x0b0806,roughness:.22,transparent:true,opacity:.62,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),L=[];pM.userData.v8a=true;
  const pe=(a,b,rot,s,f)=>{for(const[d,w,l]of[[.055,.042,.075],[-.085,.032,.04]]){const q=new THREE.CircleGeometry(1,12).scale(w*f,l*f,1).toNonIndexed();L.push(q.applyMatrix4(em(a+Math.sin(rot)*d,.004,b+Math.cos(rot)*d,rot,-PI/2)));}};
  for(let i=0;i<16;i++){const u=i/15,a=mix(-5.75,pa-.1,u),s=i%2?1:-1;pe(a,-1.28+s*.09,PI/2+.05*s,s,1);if(i>0&&i<15)pe(a+.2,-1.62+s*.09,-PI/2+.05*s,s,.97-.12*(1-u));}for(const s of[-1,1])pe(pa+s*.10,-.98,s*.12,s,1.04);
  {let n=0;for(const q of L)n+=q.attributes.position.count;const P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;for(const q of L){P.set(q.attributes.position.array,o);N.set(q.attributes.normal.array,o);o+=q.attributes.position.array.length;}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));const m=new THREE.Mesh(G,pM);m.receiveShadow=true;pg.add(m);pg.visible=false;g.add(pg);}
  /* ================= ANDAR ================= */
  /* st: 0 no salão, 1 na escada ou em cima. Só vale para quem joga */
  let st=0,pago=0,molhado=0;const noVao=(a,b,m=0)=>a>ESC.a0-m&&a<ESC.a1+m,rampa=b=>H*clamp((ESC.b1-b)/(ESC.b1-ESC.b0),0,1),nivel=(a,b)=>noVao(a,b)&&b>ESC.b0?rampa(b):H,noQuarto=(a,b)=>a>QUA.a0-.1&&b>QUA.b0;
  const perto=(x,z)=>{const dx=x-cx,dz=z-cz;return dx*dx+dz*dz<90;};
  const _ph=pisoH;pisoH=function(x,z){const p=player.pos;if(st&&x===p.x&&z===p.z&&player.zone==='vila'){const[a,b]=loc(x,z);return y0+nivel(a,b);}return _ph(x,z);};
  D.passaEscada=(pos,a,b,o)=>pos===player.pos&&(st||o.esc&&b>ESC.b1-.12&&Math.abs(a-(ESC.a0+ESC.a1)/2)<.34);
  /* onde o corpo cabe, já com a folga do ombro; a porta fechada tira o vão */
  const LIV=[[-6.04,-5.62,-1.45,4.12],[-6.04,6.02,-1.66,-1.02],[pa-.14,pa+.14,-1.1,.0],[3.60,6.02,-.18,4.14]],aberto=()=>an>.9;
  const segura=(a,b)=>{const dentro=noQuarto(a,b);let m=1e9,A=a,B=b;for(let i=0;i<4;i++){if(i===2&&!aberto()||(i<2&&dentro&&!aberto())||(i===3&&!dentro&&!aberto()))continue;const q=LIV[i],p=clamp(a,q[0],q[1]),s=clamp(b,q[2],q[3]),d=(p-a)**2+(s-b)**2;if(d<m){m=d;A=p;B=s;}}
    if(noQuarto(A,B))for(const o of k.col){const x=A-o[0],y=B-o[1],ha=o[2]+.30,hb=o[3]+.30;if(Math.abs(x)<ha&&Math.abs(y)<hb){const ea=ha-Math.abs(x),eb=hb-Math.abs(y);if(ea<eb)A=o[0]+(x<0?-1:1)*ha;else B=o[1]+(y<0?-1:1)*hb;}}return[A,B];};
  const olha=()=>{const p=player.pos;if(player.zone!=='vila'||!perto(p.x,p.z))return st=0;const[a,b]=loc(p.x,p.z);if(Math.abs(a)>sh+.3||Math.abs(b)>fh+.3)return st=0;if(!st){if(noVao(a,b)&&b<ESC.b1&&b>ESC.b1-.6)st=1;}else if(noVao(a,b)&&b>ESC.b1+.04)st=0;};
  const _co=collide;collide=function(pos,r,zone='vila'){if(pos!==player.pos||zone!=='vila'||!perto(pos.x,pos.z))return _co(pos,r,zone);olha();if(!st){_co(pos,r,zone);olha();return;}const[a,b]=segura(...loc(pos.x,pos.z)),w=W(a,b);pos.x=w[0];pos.z=w[1];olha();};
  /* a câmera fica no mesmo cômodo de quem joga */
  const VOL=[[ESC.a0,ESC.a1,COR.b1-.1,VAO.b1],[COR.a0,COR.a1,COR.b0,COR.b1],[pa-pw/2,pa+pw/2,COR.b1-.1,QUA.b0+.1],[QUA.a0,QUA.a1,QUA.b0,QUA.b1]],_cb=V8.casasBatem;
  V8.casasBatem=(x,y,z)=>{if(!st)return _cb(x,y,z);const[a,b]=loc(x,z),h=y-y0,q=.12;if(h>H+TETO-.12)return true;const v=noVao(a,b);if(h<3.1&&!(noVao(...loc(player.pos.x,player.pos.z))&&loc(player.pos.x,player.pos.z)[1]<.2))return!(Math.abs(a)<sh-q&&Math.abs(b)<fh-q&&(!v||h>rampa(b)+.25));
    return!VOL.some((o,i)=>(i!==2||aberto())&&a>o[0]+q&&a<o[1]-q&&b>o[2]+(i?q:0)&&b<o[3]-q&&h>(i?H:rampa(b))+.2);};
  /* em cima, quem está no salão não conversa através do soalho */
  const _ni=nearestInteract;nearestInteract=function(){if(!st)return _ni();let m=null,d=1e9;for(const i of interactables){if(!i.andar||i.cond&&!i.cond())continue;const q=Math.hypot(i.x-player.pos.x,i.z-player.pos.z);if(q<i.r&&q<d){m=i;d=q;}}return m;};
  /* ================= NOITE ================= */
  T.aluga=()=>{pago=1;pg.visible=false;molhado=0;V8.som&&V8.som('tabua',...W(1,-3),{v:.25,rate:1.5,ref:3,legenda:'uma chave na tábua'});flashPrompt('A chave é a do fim do corredor. Ela não pergunta quantas noites.');};
  const passo=(b,t,v)=>setTimeout(()=>{const p=W(b,-1.3);V8.som&&V8.som('tabua',p[0],p[1],{v,rate:.62,ref:3,legenda:'a tábua do corredor range'});},t);
  T.dorme=()=>{const h=dayCycle.hour,n=h<6?6.6-h:30.6-h,b=document.getElementById('fade');b.style.opacity=1;passo(-3,1100,.22);passo(0,1900,.3);passo(3.6,2700,.4);setTimeout(()=>{if(h+n>=24)lastHourSeen=23.9;setDayHour((h+n)%24);player.fatigue=0;player.cold=0;player.wet=0;player.hp=Math.min(player.maxHp,player.hp+40);player.hunger=Math.max(8,player.hunger-18);pago=0;molhado=1;pg.visible=true;const w=W(4.75,1.0);player.pos.x=w[0];player.pos.z=w[1];player.vel.set(0,0,0);saveGame();b.style.opacity=0;flashPrompt('Amanheceu. Alguém subiu de noite, parou na sua porta e desceu.');},4200);};
  queueMicrotask(()=>{const it=(a,b,r,t,cond,fn)=>{const[x,z]=W(a,b),i=addInteract('vila',x,z,r,t,fn,{cond:()=>st&&cond()})||interactables[interactables.length-1];i.andar=1;return i;},em_=()=>{const[a,b]=loc(player.pos.x,player.pos.z);return noQuarto(a,b);};
    it(pa,-.95,1.1,'Abrir a porta',()=>!pago&&!em_()&&!aberto(),()=>flashPrompt('Trancada. A chave fica com Eufrásia, lá embaixo. São 9 Lume.'));
    it(4.95,.70,1.0,'Dormir até de manhã',()=>em_()&&pago,()=>T.dorme());
    it(4.35,3.6,.95,'Olhar a tigela',em_,()=>showDialogue('A tigela','Uma tigela só, virada para baixo, igual às do salão. Está limpa. Debaixo dela alguém deixou um grão de cevada.'));
    it(5.0,2.0,.8,'Olhar os riscos',em_,()=>showDialogue('Os riscos','Cada linha é de uma pessoa, um risco por noite. Quase todas param no terceiro. A de cima tem onze, e o último ainda solta pó.'));
    it(FECH[0][0],-1.0,.95,'Escutar na porta',()=>!em_(),()=>{const v=villagers.find(v=>v.p==='remigio');flashPrompt(v&&v.dentro&&!v.dead?'Alguém reza baixo. Quando a tábua range, ele para.':'Silêncio. A madeira está fria.');});});
  /* ================= TEMPO ================= */
  let fg=null;const _uv=updateVillagers;updateVillagers=function(dt){_uv(dt);if(!g.visible&&!st)return;olha();const[a,b]=loc(player.pos.x,player.pos.z),dq=noQuarto(a,b),quer=st&&(pago||dq)&&Math.hypot(a-pa,b-bF)<1.5?1:0;
    if(quer&&an<.02)V8.som&&V8.som('tabua',...W(pa,bF),{v:.3,rate:.85,ref:3,legenda:'a porta do quarto'});/* não fecha em cima de quem está no vão */if(quer||Math.hypot(a-pa,b-bF)>.75)an+=(quer-an)*Math.min(1,dt*4);fo.rotation.y=-an*1.5;
    /* a luz da casa sobe com quem joga: vela no quarto, a vela mais perto no corredor; no meio dele a luz baixa antes de trocar de vela */if(fg===null)fg=c.fogo;if(st&&(nivel(a,b)>1.6)){const no=V8.ss(.25,.75,dayCycle.darkness||0),[l,q]=dq?[VELA,mix(.30,.16,no)]:[a<0?LAMPE:LAMP,mix(.62,.30,no)*mix(.4,1,V8.ss(0,1,Math.abs(a)))],w=W(l[0],l[2]-(dq?.75:.45)),[u,v]=D.local(w[0],w[1]);viM.emissiveIntensity=.2+.8*no;c.fogo=[u,H+l[1]+.35,v];c.luz=q;}else{c.fogo=fg;c.luz=1;}
    const t=performance.now()*.001;CH.forEach((m,i)=>{m.scale.set(1,1+.12*Math.sin(t*9+i*3)+.06*Math.sin(t*23),1);});};
  /* só uma luz do jogo faz sombra: sem isto, os lampiões do salão e da rua atravessavam o assoalho e lavavam a parede do quarto à noite */
  const _ul=V8.updateLights;let vagas=null;V8.updateLights=function(dt){_ul(dt);if(!st)return;vagas=vagas||scene.children.filter(o=>o.isPointLight&&o.userData.pool);const f=W(0,0),cima=(nivel(...loc(player.pos.x,player.pos.z))||0)>1.6;if(!cima)return;
    for(const l of vagas){if(!l.intensity||Math.hypot(l.position.x-f[0],l.position.z-f[1])>26||l.position.y>y0+H+.2)continue;const[a,b]=loc(l.position.x,l.position.z);l.intensity*=Math.abs(a)<6.4&&Math.abs(b)<4.6?0:.08;}};
  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),quartoDer:{pago,st,molhado}});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const q=d&&d.quartoDer||{};pago=q.pago?1:0;molhado=q.molhado?1:0;pg.visible=!!molhado;st=q.st?1:0;if(st)an=noQuarto(...loc(player.pos.x,player.pos.z))?0:an;};
  Object.defineProperties(T,{st:{get:()=>st},pago:{get:()=>pago},an:{get:()=>an}});Object.assign(T,{loc,g});
}
