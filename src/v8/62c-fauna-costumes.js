/* ---------- V8.62c — FAUNA: O QUE CADA BICHO FAZ QUANDO NINGUÉM MANDA, E COMO O BANDO REAGE ----------
   Os cérebros moram em 61 (feras) e 62 (vila); aqui ficam o bando de cervos, o coelho e os costumes de ócio que eles chamam.
   Postura é pedido: pz.p={nome:0..1}; quem faz o corpo obedecer é 44, 44b e 44c. Nenhum alcance de percepção, dano ou vida muda aqui. */
{
  const{anda,poe,vira,recua,pd,wrap,emCampo}=V8.vida,{clamp,ss}=V8,R=Math.random,TAU=6.2832,hyp=Math.hypot,zera=p=>{for(const k in p)p[k]=0;};
  const perigo=e=>{/* quem joga, ou o lobo que escolheu esta presa */let am=emCampo()?pd(e):99,ax=player.pos.x,az=player.pos.z,lobo=0;for(const P of V8.packs)if(P.modo==='caca'&&P.presa&&P.presa.gr===e.gr&&P.m[0]){const w=P.m[0],b=hyp(w.pos.x-e.pos.x,w.pos.z-e.pos.z);if(b<am){am=b;ax=w.pos.x;az=w.pos.z;lobo=1;}}return[am,ax,az,lobo];};
  const sangra=(e,dt)=>{e.hurtT=Math.max(0,e.hurtT-dt);e.pz.manca=e.hp<e.maxHp*.5?1:0;if(e.pz.manca&&(e.gota=(e.gota||0)-dt)<0){e.gota=.6;V8.pinga(e.pos.x,e.pos.z);e.hp-=.25;if(e.hp<=0){V8.morre(e);return true;}}return false;};
  const fora=(e,a,m)=>{const x=e.pos.x+Math.sin(a)*m,z=e.pos.z+Math.cos(a)*m;return inSafe(x,z)||V8.planta&&V8.planta.sdAgua&&hyp(x,z)<420&&V8.planta.sdAgua(x,z)<1;};

  /* ================= CERVO ================= um vigia, os outros pastam; quando um vê, todos veem; fogem juntos, e o ferido fica para trás */
  const B=V8.bandosCervo={};
  const bando=e=>{const k=e.gr||'solto',b=B[k]||(B[k]={m:'calmo',t:0,v:0,a:0,x:0,z:0,L:[],q:-1,foco:[0,0],casa:null});if(b.q!==t||!b.L.length){b.q=t;b.L=enemies.filter(o=>!o.dead&&!o.gone&&o.animal==='cervo'&&(o.gr||'solto')===k);let x=0,z=0;for(const o of b.L){x+=o.pos.x;z+=o.pos.z;}b.x=x/(b.L.length||1);b.z=z/(b.L.length||1);b.novo=1;}return b;};
  const dispara=(b,e,ax,az)=>{if(b.m!=='foge'){b.m='foge';b.t=5.5+R()*2.5;b.a=Math.atan2(b.x-ax,b.z-az)+(R()-.5)*.7;V8.som('galho',e.pos.x,e.pos.z,{v:.55,max:40});V8.som('casco',e.pos.x,e.pos.z,{v:.5,rate:.85,max:45});if(V8.revoada)V8.revoada(e.pos.x,e.pos.z,14);for(const o of b.L){o.at=.05+R()*.38;o.pl=R();}}b.foco=[ax,az];};
  function cervo(e,dt){e.pz=e.pz||{p:{}};const z=e.pz,q=z.p;if(recua(e,dt))return;if(sangra(e,dt))return;zera(q);z.pasta=0;z.olha=null;z.alert=false;e.tm=(e.tm||0)-dt;e.alt=0;
    const b=bando(e),i=b.L.indexOf(e),[am,ax,az,lobo]=perigo(e),v=V8.faro(15,e),dt1=b.novo?dt:0;b.novo=0;b.t-=dt1;b.v+=dt1;if(!b.casa)b.casa=[e.home.x,e.home.z];
    if(e.hurtT>0||am<v*.62)dispara(b,e,ax,az);else if(am<v){b.foco=[ax,az];if(b.m==='calmo'){b.m='alerta';b.t=6;b.viu=e;for(const o of b.L)o.at=o===e?0:.12+R()*.5;V8.som('folego',e.pos.x,e.pos.z,{v:.4,rate:1.5,ref:7,max:30});}else if(b.m==='alerta')b.t=Math.max(b.t,2.5);}
    if(b.m==='foge'){if((e.at=(e.at||0)-dt)>0){z.alert=true;q.espia=1;e.sp=0;return poe(e);}
      /* rumo do bando, mais perto de quem está longe, mais longe de quem está colado */const dx=b.x-e.pos.x,dz=b.z-e.pos.z,c=hyp(dx,dz);let a=b.a;if(c>5)a+=clamp(wrap(Math.atan2(dx,dz)-a),-.5,.5)*ss(5,14,c);for(const o of b.L)if(o!==e){const s=hyp(o.pos.x-e.pos.x,o.pos.z-e.pos.z);if(s<2.2)a+=(Math.sin(wrap(Math.atan2(o.pos.x-e.pos.x,o.pos.z-e.pos.z)-a))>0?-1:1)*.5;}
      if(dt1){if(R()<dt*.5)b.a+=(R()-.5)*.9;if(fora(b.L[0],b.a,9)||Math.hypot(b.x-b.casa[0],b.z-b.casa[1])>110)b.a+=Math.PI*.55;if(am<v&&b.t<1.5)b.t=1.5;}
      const m=z.manca;anda(e,e.pos.x+Math.sin(a)*8,e.pos.z+Math.cos(a)*8,8.2,5,dt,{manca:m});
      /* salto por cima do mato: de quando em quando, nunca o ferido */e.pl-=dt*(m?0:.55);if(e.pl<0&&(e.sp||0)>6){e.pl=.6+R()*1.2;e.sl=.52;}if(e.sl>0){e.sl-=dt;const u=1-e.sl/.52;q.salto=1;e.alt=Math.sin(Math.max(0,Math.min(1,u))*Math.PI)*.62;}
      z.alert=true;if(dt1&&b.t<0&&am>v){b.m='volta';b.t=3.5+R()*2;for(const o of b.L){o.home.set(o.pos.x,0,o.pos.z);o.ax=o.pos.x;o.az=o.pos.z;}}return poe(e);}
    if(b.m==='volta'||b.m==='alerta'){/* para, vira e encara de onde veio */const at=(e.at=(e.at||0)-dt)>0;e.sp=(e.sp||0)*Math.exp(-dt*3);const w=Math.atan2(b.foco[0]-e.pos.x,b.foco[1]-e.pos.z);if(!at){z.alert=true;q.espia=1;const dw=wrap(w-e.yaw);if(Math.abs(dw)>.9)vira(e,w,1.8,dt);z.olha=clamp(dw,-1.2,1.2);
        /* quem viu primeiro bate a pata: o aviso que o resto entende */if(b.m==='alerta'&&e===b.viu&&Math.sin(t*1.6)>.2){q.raspa=1;if((e.cs=(e.cs||0)-dt)<0){e.cs=1.3;V8.som('casco',e.pos.x,e.pos.z,{v:.35,rate:.8,ref:6,max:28});}}}else z.pasta=1;
      if(dt1&&b.t<0)b.m='calmo';return poe(e);}
    /* calmo */const h=dayCycle.hour,sesta=h>11.2&&h<15,noite=dayCycle.isNight,vig=b.L.length>1?Math.floor(b.v/13)%b.L.length:-1,dorme=(sesta&&(i*7+Math.floor(b.v/40))%3!==0||noite&&i!==vig);
    if(z.manca){q.deita=1;e.sp=0;return poe(e);}
    if(i===vig&&!dorme){z.alert=Math.sin(t*.5+i)>.3;q.espia=1;e.sp=0;return poe(e);}
    if(dorme){e.sp=(e.sp||0)*Math.exp(-dt*3);q[noite&&(i+Math.floor(b.v/50))%2?'enrosca':'deita']=1;return poe(e);}
    if(e.tm<0){e.tm=6+R()*10;const a=R()*TAU,r=3+R()*6;e.ax=b.x+Math.cos(a)*r+(b.casa[0]-b.x)*.15;e.az=b.z+Math.sin(a)*r+(b.casa[1]-b.z)*.15;e.ob=R();}
    if(hyp(e.ax-e.pos.x,e.az-e.pos.z)>1.2&&e.tm<7)anda(e,e.ax,e.az,1.15,1.6,dt);else{e.sp=0;if(e.ob<.10)q.coca=1;else if(e.ob<.14)q.sacode=e.tm>5?1:0;else z.pasta=1;}poe(e);}

  /* ================= COELHO ================= come aos pulinhos, fica em pé para ver, cola no chão; só corre quando é tarde */
  function coelho(e,dt){e.pz=e.pz||{p:{}};const z=e.pz,q=z.p;if(recua(e,dt))return;if(sangra(e,dt))return;zera(q);z.pasta=0;z.olha=null;z.alert=false;e.tm=(e.tm||0)-dt;e.alt=0;const[am,ax,az]=perigo(e),v=V8.faro(9,e);
    if(e.m!=='foge'&&(e.hurtT>0||am<v*.55)){e.m='foge';e.tm=3.5+R()*2;e.zz=0;e.fa=Math.atan2(e.pos.x-ax,e.pos.z-az)+(R()-.5)*.6;V8.som('pata',e.pos.x,e.pos.z,{v:.5,max:30});for(const o of enemies)if(o!==e&&!o.dead&&o.animal==='coelho'&&o.gr===e.gr&&o.m!=='foge'&&hyp(o.pos.x-e.pos.x,o.pos.z-e.pos.z)<12){o.m='foge';o.tm=3+R()*2;o.zz=.2;o.fa=e.fa+(R()-.5)*1.6;}}
    if(e.m==='foge'){if((e.zz-=dt)<0){/* quina seca: o bote passa direto */e.zz=.38+R()*.5;e.la=-(e.la||(R()<.5?1:-1));const f=Math.atan2(e.pos.x-ax,e.pos.z-az);e.fa=f+wrap(e.fa-f)*.3+e.la*(.55+R()*.65);if(fora(e,e.fa,4))e.fa+=Math.PI*.7;}
      anda(e,e.pos.x+Math.sin(e.fa)*8,e.pos.z+Math.cos(e.fa)*8,6.6,13,dt,{manca:z.manca,r:.2,ac:9});if(e.tm<0&&am>v){e.m='olha';e.tm=2.5+R()*2;e.home.set(e.pos.x,0,e.pos.z);}return poe(e);}
    if(am<v){/* congela rente ao chão, de orelha baixa */e.m='cola';e.sp=0;q.deita=1;e.tm=Math.max(e.tm,1);return poe(e);}
    if(e.m==='cola'||e.m==='olha'){e.sp=0;z.alert=true;q.espia=1;if(e.tm<0)e.m='';return poe(e);}
    if(dayCycle.hour>10.5&&dayCycle.hour<15.5&&(e.home.x*3|0)%2){e.sp=0;q.deita=.7;return poe(e);}
    if(e.tm<0){e.tm=2+R()*5;const r=R();e.ob=r<.40?'anda':r<.72?'pasta':r<.86?'espia':'coca';const a=R()*TAU;e.ax=e.home.x+Math.cos(a)*(2+R()*6);e.az=e.home.z+Math.sin(a)*(2+R()*6);}
    if(e.ob==='anda'&&hyp(e.ax-e.pos.x,e.az-e.pos.z)>.5)anda(e,e.ax,e.az,Math.sin(t*2.2+e.home.x)>-.1?1.5:.05,5,dt,{r:.2,ac:9});else{e.sp=0;if(e.ob==='espia'||e.ob==='coca')q[e.ob]=1;else z.pasta=1;}poe(e);}
  Object.assign(V8.BR,{cervo,coelho});

  /* ================= LOBO NA TOCA ================= dorme enrolado, um vigia, dois brincam, um se coça */
  V8.ocioLobo=(e,i,n,q,z,dt)=>{e.oc=(e.oc||0)-dt;if(e.oc<0){e.oc=9+R()*16;const r=R();e.ob=i===0?(r<.5?'senta':'deita'):r<.48?'enrosca':r<.70?'deita':r<.82?'coca':r<.92?'brinca':'espreguica';}q.deita=0;
    if(e.ob==='brinca'&&n>1){const o=e.pack.m[(i+1)%n],d=hyp(o.pos.x-e.pos.x,o.pos.z-e.pos.z);if(o!==e){vira(e,Math.atan2(o.pos.x-e.pos.x,o.pos.z-e.pos.z),4,dt);if(d<2.6){q.brinca=1;z.rabo=1;}else q.senta=1;return;}}
    if(e.ob==='espreguica'&&e.oc<6)e.ob='deita';q[e.ob]=1;};
  /* ================= JAVALI ================= fuça a terra, chafurda com calor ou chuva, dorme de lado no meio do dia */
  V8.ocioJavali=(e,q,dt,tenso)=>{if(tenso){q.fareja=1;e.pz.alert=true;return;}const h=dayCycle.hour;if(h>11&&h<15.5&&(e.home.x*5|0)%3){q.enrosca=1;return;}if((e.oc=(e.oc||0)-dt)<0){e.oc=5+R()*7;const r=R();e.ob=r<.70?'fuca':r<(weather.cur.rainAmt>.1||h>15?.86:.76)?'rola':r<.93?'fareja':'sacode';}
    q[e.ob]=1;if(e.ob==='fuca'&&(e.cs=(e.cs||0)-dt)<0){e.cs=1.15;if(pd(e)<30)V8.poeira(e.pos.x+Math.sin(e.yaw)*.75,e.pos.z+Math.cos(e.yaw)*.75,2);if(R()<.3)V8.som('bufoPorco',e.pos.x,e.pos.z,{v:.35,ref:6,max:26});}};

  /* ================= VILA ================= */
  const perto=(a,k,r)=>{let b=null,bd=r;for(const o of V8dom)if(o!==a&&!o.morto&&(k?k.includes(o.kind):true)){const d=hyp(o.pos.x-a.pos.x,o.pos.z-a.pos.z);if(d<bd){bd=d;b=o;}}return b;};
  const LISTA={cachorro:['senta','deita','coca','fareja','enrosca','espreguica','brinca'],gato:['senta','lambe','lambe','enrosca','deita','espreguica','espreita'],porco:['fuca','fuca','fuca','rola','enrosca','pasta'],cabra:['pasta','pasta','ergue','marra','coca','deita'],ovelha:['pasta','pasta','pasta','deita','junta'],mula:['pasta','pasta','coca','sacode','espia'],galinha:['cisca','cisca','bica','bica','poeira','espia']};
  V8.costumeDom=(a,h)=>{const L=LISTA[a.kind]||['pasta'];let k=L[R()*L.length|0];a.u=null;if(k==='brinca'&&!(a.u=perto(a,['cachorro'],7)))k='deita';if(k==='marra'&&!(a.u=perto(a,['cabra'],6)))k='pasta';if(k==='junta'&&!(a.u=perto(a,['ovelha'],9)))k='pasta';if(k==='espreita'&&!(a.u=perto(a,['galinha'],12)))k='senta';if(k==='poeira'&&(weather.cur.rainAmt>.05||h<9||h>17))k='cisca';if(k==='ergue')a.t=Math.min(a.t,3.5);if(k==='sacode'||k==='espreguica')a.t=Math.min(a.t,2.2);if(k==='enrosca'||k==='deita'||k==='poeira')a.t+=8;return k;};
  const chega=(a,o,v,r,dt)=>{const dx=o.pos.x-a.pos.x,dz=o.pos.z-a.pos.z,d=hyp(dx,dz);a.yaw+=clamp(wrap(Math.atan2(dx,dz)-a.yaw),-4*dt,4*dt);if(d>r){a.sp+=(v-a.sp)*Math.min(1,dt*6)+a.sp*(Math.exp(dt*9)-1);return false;}return true;};
  V8.ocioDom=(a,p,dt)=>{const u=a.u,k=a.at;if(u&&u.morto){a.t=0;return;}
    if(k==='brinca'){p.brinca=0;if(chega(a,u,1.6,1.5,dt)){p.brinca=Math.sin(t*1.3+a.pr*7)>-.2?1:0;a.pz.rabo=1;if(u.at==='senta'||u.at==='deita'||u.at==='enrosca'){u.at='senta';}}}
    else if(k==='marra'){/* recua a cabeça e bate */p.marra=0;if(chega(a,u,1,1.15,dt)){const c=(t*.55+a.pr)%1;p.rosna=c<.7?1:0;p.morde=c>.72&&c<.84?1:0;if(c>.74&&c<.78&&(a.mc||0)<t){a.mc=t+.6;V8.som('tabua',a.pos.x,a.pos.z,{v:.3,rate:1.5,ref:6,max:26});}}}
    else if(k==='junta'){p.junta=0;if(chega(a,u,1.1,1.2,dt))a.at='pasta';}
    else if(k==='espreita'){/* rasteja até a galinha, desiste antes */p.espreita=0;p.agacha=1;if(chega(a,u,.45,1.7,dt)){a.at='senta';a.t=5;if(u.med<=0){u.med=1.2;u.fa=Math.atan2(u.pos.x-a.pos.x,u.pos.z-a.pos.z);V8.som('galinhaSusto',u.pos.x,u.pos.z,{v:.4,max:26});}}}
    else if(k==='fuca'&&(a.cs=(a.cs||0)-dt)<0){a.cs=2.5+R()*3;V8.som('bufoPorco',a.pos.x,a.pos.z,{v:.28,ref:5,max:20});}};
  V8.sustoDom=(a,p,d,dt)=>{a.pz.alert=true;if(a.kind==='galinha'){p.abre=a.med>1?1:0;return;}if(a.kind==='ovelha'||a.kind==='cabra'){/* uma corre, todas correm */if(!a.avisou){a.avisou=1;for(const o of V8dom)if(o!==a&&!o.morto&&o.pen&&(o.kind==='ovelha'||o.kind==='cabra')&&o.med<=0&&hyp(o.pos.x-a.pos.x,o.pos.z-a.pos.z)<6){o.med=a.med*.9;o.fa=a.fa+(R()-.5)*.5;o.avisou=1;}}if(a.med<.1)a.avisou=0;return;}
    if(a.kind==='mula'&&a.hp<60&&d<2.6&&!(a.co>t)){/* apanhou: coice */a.co=t+2.2;a.ct=t+.45;}if(a.ct>t){p.coice=1;a.yaw=Math.atan2(a.pos.x-player.pos.x,a.pos.z-player.pos.z);a.sp=0;if(!a.cb&&a.ct-t<.25){a.cb=1;V8.som('casco',a.pos.x,a.pos.z,{v:.7,rate:.7});if(d<2.4&&player.rollT<=0){player.pos.x+=Math.sin(a.yaw+Math.PI)*.9;player.pos.z+=Math.cos(a.yaw+Math.PI)*.9;collide(player.pos,.5,player.zone);}}}else a.cb=0;
    if(a.kind==='gato'&&a.med>1.6){p.rosna=1;a.sp=0;a.yaw=Math.atan2(player.pos.x-a.pos.x,player.pos.z-a.pos.z);}};
  /* ================= CORVO ================= anda, dá pulo, crocita curvado, sacode a pena; em volta da carniça, espera a vez */
  V8.ocioCorvo=(c,p,d,dt)=>{const q=p.p||(p.p={});for(const k in q)q[k]=0;if(c.pl>0&&c.hx!==undefined){c.pl-=dt;c.x+=Math.sin(c.yaw)*1.0*dt;c.z+=Math.cos(c.yaw)*1.0*dt;}if((c.oc=(c.oc||0)-dt)<0){c.oc=1.6+R()*5;const r=R();c.ob=r<.12?'chama':r<.24?'sacode':r<.45?'espia':'';if(c.ob==='chama'&&d<60&&R()<.35)V8.som('corvo',c.x,c.z,{v:.4,ref:12,max:90});}if(c.ob&&!(c.com&&p.bica)&&c.oc<1.5)q[c.ob]=1;p.pasta=c.com?0:.5;p.alert=d<12;};
}
