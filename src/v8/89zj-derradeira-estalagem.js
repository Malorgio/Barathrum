/* ---------- V8.89zj — DERRADEIRA: A ESTALAGEM POR DENTRO ----------
   Fase 4. O salão abre no lugar dele, sem passagem de tela: paredes e lampiões em previas/derradeira/fase2/vila.js (salao), móveis aqui,
   com as mãos de 88r2. Quem atende é Eufrásia (88n). A mesa da janela está posta para quem saiu pelo portão e não voltou.
   No referencial da casa: x morro acima, z para a rua, chão em 0. Último arquivo a criar interação: não muda a ordem das outras no save. */
if(V8.derradeira&&V8.derKit){
  /* a janela de capim da estrada do sul também cobre Derradeira e não conhecia a cidade: nascia capim no assoalho */
  {const s=V8.semCapim,L=V8.derradeiraLivre;V8.semCapim=(x,z)=>!L(x,z)||!!(s&&s(x,z));}
  const D=V8.derradeira,c=D.CASAS.find(c=>c.id==='estalagem'),{casa,cor,em,r_,R,LINHO,LA,LAESC,SAL,BARRO,MATS}=V8.derKit,PI=Math.PI;
  if(c){const sh=c.ih[0]-.2,fh=c.ih[1]-.2,k=casa(c.h),[cx,cz]=D.mundo(c.u,c.v),[px,pz]=D.mundo(c.u,c.v-1),fx=px-cx,fz=pz-cz,rx=fz,rz=-fx,ry=Math.atan2(fx,fz),y0=c.piso+D.DH;k.cor=cor;
    const W=(a,b)=>[cx+rx*a+fx*b,cz+rz*a+fz*b],barril=(x,z,h=.86,r=.31)=>{const n=13;for(let i=0;i<n;i++){const a=i/n*6.283;for(const s of[0,1])k.pau([x+Math.cos(a)*r*(s?1:.86),s?h/2:0,z+Math.sin(a)*r*(s?1:.86)],[x+Math.cos(a)*r*(s?.86:1),s?h:h/2,z+Math.sin(a)*r*(s?.86:1)],.155,.03,.5,{lado:new THREE.Vector3(-Math.sin(a),0,Math.cos(a))});}for(const[y,q]of[[.10,.90],[h*.36,.99],[h*.64,.99],[h-.10,.90]])k.ferro(new THREE.TorusGeometry(r*q+.012,.012,4,22),em(x,y,z,0,PI/2));k.L.l.push([cor(new THREE.CircleGeometry(r*.85,16),[.12,.085,.055]),em(x,h-.05,z,0,-PI/2),1]);k.col.push([x,z,r,r]);};
    const tigela=(x,y,z,virada)=>{const n=k.L.l.length;k.vaso(x,y,z,.085,.055,BARRO,2);if(virada)k.L.l[n][1]=em(x,y+.056,z,0,PI);};
    /* ---- o fogo, no fundo, debaixo da chaminé: a lareira das casas, maior e virada para a sala ---- */
    const f=casa(c.h/1.4);f.lareira((fh-.62)/1.4,-2.45/1.4,1,1);const FG=new THREE.Matrix4().makeRotationY(PI/2).scale(new THREE.Vector3(1.4,1.4,1.4));for(const n in f.L)for(const q of f.L[n])k.L[n].push([q[0],FG.clone().multiply(q[1]),q[2]]);k.col.push([-2.45,-fh+.62,1.08,.62]);c.fogo=[c.u-2.45,1.25,c.v+fh-1.75];
    /* ---- mesas compridas, cada uma com dois bancos ---- */
    for(const[x,z,w]of[[-2.9,.75,2.7],[.75,1.55,2.1]]){k.mesa(x,z,w,.78);k.banco(x,z-.68,w-.3);k.banco(x,z+.68,w-.3);}
    k.vela(-2.5,.76,.72,.09);k.vela(.6,.76,1.5,.13);tigela(-3.6,.76,.6);tigela(-2.0,.76,.95);tigela(1.2,.76,1.35);k.vaso(-3.0,.76,.95,.09,.19);k.vaso(.2,.76,1.75,.08,.17);k.L.p.push([cor(new THREE.SphereGeometry(.11,10,7).scale(1.25,.62,1),[.23,.145,.07]),em(-3.35,.82,.92,.4),1]);
    /* ---- o balcão: tábua grossa sobre barris, prateleira de tigelas atrás ---- */
    for(let i=0;i<3;i++)k.pau([.1,1.03,-3.0+i*.21],[4.15,1.03,-3.0+i*.21],.20,.06,.72);for(let i=0;i<17;i++)k.pau([.25+i*.235,.02,-2.62],[.25+i*.235,1.0,-2.62],.225,.03,.48);k.col.push([2.12,-2.8,2.1,.32]);
    k.vela(.45,1.06,-2.85,.16);for(let i=0;i<4;i++)tigela(3.5,1.06+i*.03,-2.8);tigela(2.4,1.06,-2.72);k.fofo(2.72,1.08,-2.78,.3,.03,.22,LINHO,.3);k.vaso(1.1,1.06,-2.86,.11,.26);k.vaso(1.42,1.06,-2.82,.09,.2);
    for(const y of[1.15,1.55,1.95])k.prateleira(2.1,y,-fh+.17,3.5);for(let j=0;j<3;j++)for(let i=0;i<11;i++){const x=.5+i*.32,y=1.17+j*.4;if(R()<.12)continue;j===1?k.vaso(x,y,-fh+.16,.075,.2+R()*.06):tigela(x,y,-fh+.17,j===0);}
    barril(4.95,-fh+.42);barril(5.72,-fh+.45);barril(5.35,-fh+1.08,.74,.27);
    /* ---- a mesa da janela: dezessete lugares de quem saiu; quem voltou tem a tigela desvirada ---- */
    const mz=fh-.52;k.mesa(-2.35,mz,3.6,.62);for(let i=0;i<17;i++){const x=-4.0+(i%9)*.41+(i>8?.2:0),z=mz+(i>8?.15:-.15);tigela(x,.76,z,![3,7,11].includes(i));}k.vela(-2.35,.76,mz,.05);
    /* ---- capas sem dono, na parede do lado da porta ---- */
    k.pau([sh-.04,1.78,.55],[sh-.04,1.78,3.55],.12,.04,.5);[[.85,LA,1.25],[1.42,LAESC,1.4],[1.95,[.12,.10,.075],1.1],[2.55,[.105,.115,.12],1.3],[3.2,LAESC,.8]].forEach(([z,cc,h])=>{k.ferro(new THREE.TorusGeometry(.035,.007,4,8,4),em(sh-.09,1.76,z));const g=new THREE.PlaneGeometry(.52,h,10,8),p=g.attributes.position,s=R()*9;for(let i=0;i<p.count;i++){const a=p.getX(i),b=(h/2-p.getY(i))/h;p.setXYZ(i,a*(.25+.75*Math.min(1,b*1.6)),p.getY(i),.05+Math.sin(a*27+s)*.032*(.35+b)+b*.03);}g.computeVertexNormals();k.L.p.push([cor(g,cc),em(sh-.07,1.74-h/2,z,-PI/2),1]);});
    /* ---- a escada dos quartos, na outra parede ---- */
    {const x0=-sh+.05,x1=-sh+1.03,n=14,z0=3.15,dz=.272,dy=c.h/n;for(let i=0;i<n;i++)k.pau([x0,(i+1)*dy-.025,z0-i*dz],[x1,(i+1)*dy-.025,z0-i*dz],.29,.05,.62);for(const x of[x0+.03,x1-.03])k.pau([x,.0,z0+.18],[x,c.h-.08,z0-n*dz+.22],.06,.26,.46,{lado:new THREE.Vector3(1,0,0)});k.pau([x1,.95,z0+.1],[x1,c.h+.75,z0-n*dz+.2],.06,.06,.5);k.pau([x1,0,z0+.14],[x1,1.05,z0+.14],.08,.08,.5);/* a escada some no escuro do alçapão */k.L.l.push([cor(new THREE.BoxGeometry(1.06,.05,1.5),[.004,.004,.004]),em((x0+x1)/2,c.h-.05,z0-n*dz+.65),1]);k.col.push([(x0+x1)/2,z0-n*dz/2+.1,.53,n*dz/2+.1]);}
    k.balde(-1.0,-fh+.35);for(let i=0;i<14;i++)k.pau([-4.55+(i%5)*.13,.07+(i/5|0)*.12,-fh+.12],[-4.55+(i%5)*.13+r_(-.02,.02),.07+(i/5|0)*.12,-fh+.62],.11,.10,.42,{ch:.33});k.col.push([-4.28,-fh+.36,.36,.32]);
    const g=new THREE.Group();g.position.set(cx,y0,cz);g.rotation.y=ry;g.userData.keep=true;g.name='der_estalagem';for(const[n,m]of MATS())if(k.L[n].length)g.add(V8.junta(k.L[n],m,'derMoveis',n==='m'||n==='p'));g.visible=false;scene.add(g);V8.derMoveis.push({g,x:cx,z:cz});
    /* os móveis seguram o passo de quem anda */
    D.segura=(k,cx,cz,rx,rz,fx,fz,sh,fh)=>{const _c=collide;collide=function(pos,r,zone='vila'){_c(pos,r,zone);if(zone!=='vila')return;const dx=pos.x-cx,dz=pos.z-cz;if(dx*dx+dz*dz>70)return;let a=dx*rx+dz*rz,b=dx*fx+dz*fz,m=false;if(Math.abs(a)>sh+.1||Math.abs(b)>fh+.1)return;for(const o of k.col){const A=a-o[0],B=b-o[1],ha=o[2]+r,hb=o[3]+r;if(Math.abs(A)<ha&&Math.abs(B)<hb){const ea=ha-Math.abs(A),eb=hb-Math.abs(B);if(ea<eb)a+=(A<0?-1:1)*ea;else b+=(B<0?-1:1)*eb;m=true;}}if(m){pos.x=cx+rx*a+fx*b;pos.z=cz+rz*a+fz*b;}};};D.segura(k,cx,cz,rx,rz,fx,fz,sh,fh);
    D.estalagem={W,k,c,sh,fh,ry};if(!D.nasce||!D.nasce('eufrasia'))console.warn('estalagem de Derradeira sem quem atenda');
    /* ---- o que se faz aqui ---- */
    const dentro=()=>D.dentro===c,it=(a,b,r,t,fn)=>{const[x,z]=W(a,b);return addInteract('vila',x,z,r,t,fn,{cond:dentro});},paga=(n,f)=>{if(player.coins<n)return flashPrompt('Falta prata. São '+n+'.');player.coins-=n;f();};
    it(3.0,-2.0,1.4,'Tomar sopa, 3 de prata miúda',()=>paga(3,()=>{player.hunger=Math.min(100,player.hunger+40);player.cold=Math.max(0,player.cold-20);flashPrompt('Nabo, cevada e osso já fervido ontem. Ela espera você acabar para levar a tigela.');}));
    it(-sh+.9,3.75,1.4,'Subir e dormir até de manhã, 9 de prata miúda',()=>paga(9,()=>{const h=dayCycle.hour,n=h<6?6.6-h:30.6-h,b=document.getElementById('fade');b.style.opacity=1;setTimeout(()=>{if(h+n>=24)lastHourSeen=23.9;setDayHour((h+n)%24);player.fatigue=0;player.cold=0;player.wet=0;player.hp=Math.min(player.maxHp,player.hp+40);player.hunger=Math.max(8,player.hunger-18);saveGame();b.style.opacity=0;flashPrompt('Amanheceu. Alguém subiu de noite, parou na sua porta e desceu.');},900);}));
    it(-2.35,fh-1.2,1.5,'Olhar a mesa da janela',()=>showDialogue('A mesa posta','Dezessete tigelas, uma para cada papel do quadro lá fora. As viradas são de quem ainda não voltou. Três estão desviradas, limpas, e ninguém come nelas.'));
    it(sh-.6,2.0,1.3,'Olhar as capas',()=>showDialogue('Capas sem dono','Cinco capas no gancho. Quatro têm poeira nos ombros. A última está molhada, e hoje não choveu.'));
  }else console.warn('estalagem de Derradeira sem lugar');}
