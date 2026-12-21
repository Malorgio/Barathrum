/* ---------- V8.27b — UKHUMAR: A OBRA ----------
   Pedra vermelha de grão grosso, pigmento nos olhos, nada de ferro. Cada casa é um rosto:
   a testa é a laje de cima, os olhos são as janelas, a boca é a porta. As quatro cabeças
   das quinas são do mesmo jeito, só que do tamanho de torres, com braseiro no pé. A quinta
   está pela metade: um olho pronto, o resto em bloco, e andaime. Planta em 16i. */
{
  const {ss,mix}=V8,K=V8.ukhumar,{H0,CASAS,CABECAS,QUINTA,LAGO,PRACA,RUAS,LR,RM,OFICINA,PRESENTES,mundo,local,ang}=K,hyp=Math.hypot,R=V8.rnd(8821),r_=(a,b)=>a+(b-a)*R();
  const {tela}=V8.oficina,madF=V8.oficina.madF;
  const raiz=new THREE.Group();raiz.userData.keep=true;scene.add(raiz);
  /* ================= MATÉRIA ================= */
  const verT=tela(512,512,(g,w,h)=>{g.fillStyle='#5a2a1a';g.fillRect(0,0,w,h);for(let j=0;j<10;j++){const y=j*h/10;g.fillStyle=`rgba(${R()<.5?'150,70,40':'110,50,30'},.5)`;g.fillRect(0,y,w,h/10*r_(.6,1));}
    for(let n=0;n<4000;n++){const k=R();g.fillStyle=`rgba(${k<.4?'60,24,14':k<.8?'190,110,70':'140,90,60'},${.1+R()*.25})`;g.fillRect(R()*w,R()*h,1+R()*4,1+R()*2);}});
  verT.repeat.set(.25,.25);
  const pedM=new THREE.MeshStandardMaterial({map:verT,bumpMap:verT,bumpScale:2.5,roughness:.95,vertexColors:true});pedM.userData.v8a=true;
  const lajT=tela(512,512,(g,w,h)=>{g.fillStyle='#3a2018';g.fillRect(0,0,w,h);for(let j=0;j<6;j++){let x=-R()*60;while(x<w){const l=r_(70,140),k=r_(.75,1);g.fillStyle=`rgb(${150*k|0},${84*k|0},${56*k|0})`;g.fillRect(x+3,j*85+3,l-6,79);x+=l;}}});
  lajT.repeat.set(.2,.2);
  const pisoM=new THREE.MeshStandardMaterial({map:lajT,bumpMap:lajT,bumpScale:2,roughness:.92,vertexColors:true});pisoM.userData.v8a=true;
  const pigM=new THREE.MeshStandardMaterial({color:0xd8c8a0,roughness:.8,vertexColors:true});/* o branco de cal dos olhos */
  const janM=new THREE.MeshStandardMaterial({color:0x140c08,emissive:0xff8a3a,emissiveIntensity:0,roughness:.4});
  const pretoM=new THREE.MeshBasicMaterial({color:0x070403});
  const L={ped:[],piso:[],pig:[],mad:[],jan:[],preto:[]};
  const _cx=new Map(),caixa=(w,h,d)=>{const k=[w,h,d].map(q=>q.toFixed(2)).join();let g=_cx.get(k);if(g)return g;g=new THREE.BoxGeometry(w,h,d);const uv=g.attributes.uv,dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let i=0;i<4;i++){const q=f*4+i;uv.setXY(q,uv.getX(q)*dims[f][0],uv.getY(q)*dims[f][1]);}_cx.set(k,g);return g;};
  const E_=new THREE.Euler(0,0,0,'YXZ');
  const base=(u,v,y,ry)=>{const[x,z]=mundo(u,v);return new THREE.Matrix4().makeRotationY(ry).setPosition(x,y,z);};
  const em=(B,lx,ly,lz,rx=0,ry=0,rz=0)=>B.clone().multiply(new THREE.Matrix4().makeRotationFromEuler(E_.set(rx,ry,rz)).setPosition(lx,ly,lz));
  /* ================= CHÃO ================= */
  L.piso.push([new THREE.CylinderGeometry(RM,RM+1.5,3.5,64),base(0,0,H0-1.77,0),.8]);/* com rodapé: a beira da mesa não flutua */
  L.piso.push([new THREE.CylinderGeometry(PRACA,PRACA,.1,48),base(0,0,H0+.02,0),1]);
  {const B=base(-RM-10,0,H0-.3,ang(1,0));L.piso.push([caixa(LR*2,.5,24),em(B,0,0,0),.75]);}
  /* o lago: borda de pedra baixa e a água escura, parada */
  for(let k=0;k<24;k++){const a=k/24*Math.PI*2,B=base(Math.cos(a)*(LAGO.r+.35),Math.sin(a)*(LAGO.r+.35),H0,ang(Math.cos(a),Math.sin(a)));L.ped.push([caixa(2.5,.6,.7),em(B,0,.3,0),r_(.6,.8)]);}
  const agua=new THREE.Mesh(new THREE.CircleGeometry(LAGO.r,40),new THREE.MeshStandardMaterial({color:0x0c1416,roughness:.05,metalness:.2}));agua.rotation.x=-Math.PI/2;{const[x,z]=mundo(0,0);agua.position.set(x,H0+.25,z);}agua.userData.keep=true;raiz.add(agua);
  /* ================= ROSTOS ================= */
  /* um rosto na frente (+z) de uma caixa w×h: testa, olhos, nariz, boca e as listras de pigmento */
  const rosto=(B,w,h,z,porta,esc=1,meio=false)=>{const s=esc,yo=h*.62,ex=w*.2;
    L.ped.push([caixa(w*.92,h*.09,.6*s),em(B,0,h*.78,z+.3*s),.75]);/* testa */
    for(const sx of[-1,1]){if(meio&&sx>0)continue;L.pig.push([caixa(w*.2,h*.1,.06),em(B,sx*ex,yo,z+.04),.9]);L.jan.push([caixa(w*.09,h*.08,.08),em(B,sx*ex,yo,z+.06),1]);}
    if(meio)return;
    L.ped.push([caixa(w*.11,h*.22,.9*s),em(B,0,h*.47,z+.35*s,-.28),.72]);/* nariz */
    for(const sx of[-1,1])L.pig.push([caixa(w*.05,h*.32,.05),em(B,sx*w*.3,h*.42,z+.04),.55]);
    if(porta)L.preto.push([caixa(Math.min(1.5,w*.18),Math.min(2.3,h*.3),.08),em(B,0,Math.min(1.15,h*.15),z+.05),1]);
    else L.preto.push([caixa(w*.36,h*.07,.1),em(B,0,h*.26,z+.05),1]);};
  const dentro=[];
  for(const c of CASAS){const B=base(c.u,c.v,H0,ang(c.du,c.dv)),w=c.w,d=c.d,h=c.h,t=r_(.68,.85);
    if(c.aberta){const e=.3,pg=.8;for(const[x,z,a,b]of[[0,-d/2+e/2,w,e],[-w/2+e/2,0,e,d],[w/2-e/2,0,e,d]])L.ped.push([caixa(a,h,b),em(B,x,h/2-.3,z),t]);
      for(const s of[-1,1])L.ped.push([caixa((w-2*pg)/2,h,e),em(B,s*(w/2+pg)/2,h/2-.3,d/2-e/2),t]);L.ped.push([caixa(2*pg,h-2.4,e),em(B,0,2.4+(h-2.4)/2-.3,d/2-e/2),t]);
      L.ped.push([caixa(w,.3,d),em(B,0,h-.15,0),t*.9]);dentro.push(c);}
    else L.ped.push([caixa(w,h,d),em(B,0,h/2-.3,0),t]);
    {const[x,z]=mundo(c.u+c.du*(d/2+1.1),c.v+c.dv*(d/2+1.1));c.porta={x,z};}
    L.ped.push([caixa(w+.4,.5,d+.4),em(B,0,h,0),t*.85]);/* a laje de cima */
    rosto(B,w,h,d/2,true);}
  /* as quatro cabeças: pescoço, cabeça, toucado; olham para fora */
  for(const k of CABECAS){const B=base(k.u,k.v,H0,ang(Math.cos(k.a),Math.sin(k.a))),l=k.l,hn=9,hh=k.h-hn-4;
    L.ped.push([caixa(l*1.15,hn,l*1.15),em(B,0,hn/2-.4,0),.62],[caixa(l,hh,l*.9),em(B,0,hn+hh/2,0),.7],[caixa(l*1.2,4,l*1.05),em(B,0,hn+hh+2,-.4),.6]);
    for(const s of[-1,1])L.ped.push([caixa(1.2,hh*.7,l*.7),em(B,s*(l/2+.4),hn+hh*.45,-.5),.62]);/* orelhas compridas */
    rosto(em(B,0,hn,0),l,hh,l*.45,false,3);}
  /* a quinta cabeça: bloco bruto, metade do rosto, andaime; a boca é uma entrada */
  {const q=QUINTA,B=base(q.u,q.v,H0,ang(-1,0)),l=q.l;
    L.ped.push([caixa(l,q.h,l),em(B,0,q.h/2-.4,0),.55]);rosto(em(B,0,q.h*.35,0),l,q.h*.6,l/2,false,3,true);
    L.preto.push([caixa(2.4,3,.1),em(B,0,1.5,l/2+.05),1]);
    for(let i=0;i<4;i++)for(const s of[-1,1])L.mad.push([caixa(.22,q.h*.9,.22),em(B,s*(l/2+.9),q.h*.45,l/2+1.2-i*(l/3)),.5]);
    for(let j=1;j<5;j++)L.mad.push([caixa(.18,.18,l+2.6),em(B,-l/2-.9,j*q.h/5,0),.5],[caixa(l+2,.18,.18),em(B,0,j*q.h/5,l/2+1.2),.5],[caixa(l+2,.1,1.2),em(B,0,j*q.h/5+.12,l/2+1.4),.45]);}
  /* ================= JUNTAR ================= */
  for(const[k,m]of[['ped',pedM],['piso',pisoM],['pig',pigM],['mad',madF],['jan',janM],['preto',pretoM]])if(L[k].length){const o=V8.junta(L[k],m,'ukhumar');scene.remove(o);o.userData.keep=true;raiz.add(o);}
  const luzD=new THREE.PointLight(0xffa060,0,14,1.6);raiz.add(luzD);
  /* ================= PRESENTE ANTES DE PREÇO ================= */
  {const c=PRESENTES,[x,z]=mundo(c.u,c.v),sis={trocarMoeda:(...q)=>V8.sis?V8.sis.trocarMoeda(...q):'O câmbio ainda não abriu.'};/* 89h carrega depois: pega na hora */
   addInteract('vila',x,z,3.2,'Oferecer um gesto',()=>{K.gesto=gameDay||1;showDialogue('A casa dos presentes','Você abre as duas mãos, como no Primeiro Rosto. O homem atrás do balcão faz o mesmo e só então olha o que você traz. «Agora podemos falar de preço.»');},{cond:()=>K.dentro===c&&K.gesto!==(gameDay||1)});
   addInteract('vila',x,z,3.2,'Comprar um presente de Ukhumar',()=>flashPrompt(sis.trocarMoeda('presente',1,true)),{cond:()=>K.dentro===c&&K.gesto===(gameDay||1)});
   addInteract('vila',x,z,3.2,'Trocar os presentes',()=>flashPrompt(sis.trocarMoeda('presente',player.moedas.presente||0,false)),{cond:()=>K.dentro===c&&K.gesto===(gameDay||1)&&(player.moedas.presente||0)>0});}
  {const[x,z]=mundo(OFICINA.u,OFICINA.v);addInteract('vila',x,z,3.2,'Ver os rostos por fazer',()=>showDialogue('A oficina','Lajes encostadas na parede, cada uma com um rosto começado. Alguns têm nome riscado no pé; um não tem nome nenhum e está mais adiantado que todos. Pó vermelho até o teto. No chão, um balde de água coberto com pano.'),{cond:()=>K.dentro===OFICINA});}
  {const[x,z]=mundo(-LAGO.r-1.6,0);addInteract('vila',x,z,2.6,'Olhar no lago',()=>{if(K.rostoDado)return showDialogue('O lago','Você se inclina e para. O seu rosto está na quinta cabeça agora. Os de Ukhumar desviam os olhos de você, com respeito, e você entende: olhar seria tirar dele o que você deu.');
     showDialogue('O lago','Água escura e parada. Seu rosto aparece, cansado, e atrás dele, por um instante, outros rostos, de pedra, que não estão em volta. A névoa não entra na mesa. Dizem que é porque aqui todo mundo tem retrato.');});}
  /* ================= TEMPO ================= */
  let tt=0,vento=8;
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,d=hyp(p.x-K.F.x,p.z-K.F.z),on=player.zone==='vila'&&d<1600;raiz.visible=on;if(!on)return;tt+=dt;
    {let q=null;const[u,v]=local(p.x,p.z);for(const c of dentro){const pu=u-c.u,pv=v-c.v,lx=pu*c.dv-pv*c.du,lz=pu*c.du+pv*c.dv;if(Math.abs(lx)<c.ih[0]&&Math.abs(lz)<c.ih[1])q=c;}K.dentro=q;
     if(q){const[x,z]=mundo(q.u,q.v);luzD.position.set(x,H0+q.h-1.2,z);luzD.intensity=3.4+.3*Math.sin(tt*7);}else luzD.intensity=0;}
    janM.emissiveIntensity=ss(.25,.75,dayCycle.darkness)*1.6;
    /* nenhum sino: o vento passa nas bocas das cabeças e assobia */
    vento-=dt;if(vento<=0){vento=14+R()*16;if(d<900){const f=Math.max(.05,1-d/900);noiseBurst(1.8,260+R()*120,.06*f);}}};
  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),ukhumar:{gesto:K.gesto||0}});
  const _ax=V8.applyExtra;V8.applyExtra=dd=>{_ax(dd);K.gesto=+(dd&&dd.ukhumar&&dd.ukhumar.gesto)||0;};
}
