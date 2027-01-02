/* ---------- OGRO: O CORPO DA PEDREIRA NOS OUTROS LUGARES ----------
   A Passagem do Ogro, o Ogro da Passagem (ruínas do nordeste), o Carcereiro-Mor e o Rei Afogado usavam o ogro de bolas e cilindros.
   Aqui eles vestem o corpo de 88zd. Vida, dano, nome, prêmio e hora do golpe continuam os de cada um: só o corpo e o movimento mudam.
   O mourão chega ao chão no mesmo instante em que o golpe antigo acertava. */
if(V8.ogro&&V8.gundar){
  const G=V8.ogro,{V,clamp,ss}=V8.gundar,{MOV,poseK,li}=G,RG=V8.REGUA,H=Math.hypot,A=V8.ogroCorpo={n:0,ok:0,erro:null,L:[]};let P=null,M=null,PC=null;
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;};
  const traz=A.traz=()=>P||(P=(async()=>{const[a,q,r]=await Promise.all([__pacote('ogro'),__pacote('cavaleiro'),__pacote('vazios')]),TX={};await Promise.all([[q,'couro'],[r,'viga'],[r,'canhamo']].flatMap(([d,n])=>['c','n'].map(async s=>{const x=TX[n+'-'+s]=await V8.umaSo(d[n+'-'+s],s==='c');x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.colorSpace=s==='c'?THREE.SRGBColorSpace:THREE.NoColorSpace;})));
    M=G.materias(TX);PC=await V8.gundar.desempacota(bytes(a.corpo));A.ok=1;})().catch(x=>{A.erro=String(x&&x.stack||x);console.error('Ogro nos lugares',x);}));
  const veste=k=>{const C=new G.Corpo(G.OSSOS);for(const n of'ED'){C.polos['braco'+n]=V(0,0,-1);C.polos['coxa'+n]=V(0,0,1);}C.veste(PC,M);C.sombra=C.sombra.filter((h,j)=>{const s=/^(pele|viga)$/.test(C.longe[j].name);if(!s)C.g.remove(h);return s;});C.g.scale.setScalar(RG*k.tam);C.g.traverse(o=>{o.userData.keep=true;});
    k.antigo.forEach(o=>k.g.remove(o));k.antigo=[];k.g.scale.setScalar(1);k.g.add(C.g);k.C=C;k.perto=null;poseK(C,k.p=MOV.vigia.f(k.t));A.n++;return C;};
  /* o rig antigo fica só como peças soltas, que o laço do jogo ainda gira sem ninguém ver */
  const _mo=makeOgreRig;const prepara=(k,big)=>{Object.assign(k,{tam:big?1.20:1,antigo:[...k.g.children],C:null,clip:'vigia',t:Math.random()*6,p:null,ant:null,bl:0,bd:.2,ph:0,lx:null});for(const o of k.antigo)o.visible=false;/* nada do corpo velho aparece, nem enquanto o novo chega */if(A.ok)veste(k);return k;};makeOgreRig=big=>prepara(_mo(big),big);
  /* os que o jogo já tinha posto antes deste arquivo (a masmorra) */for(const e of enemies)if(e.k&&e.k.kind==='ogro'&&!e.k.antigo)prepara(e.k,e.kind==='ogroMaior');
  const troca=(k,n,t,bd)=>{if(k.p){k.ant=k.p;k.bl=k.bd=bd;}k.clip=n;k.t=t;};
  const som=(e,n,o)=>V8.som(n,e.pos.x,e.pos.z,o);
  const quadro=(e,dt)=>{const k=e.k,g=k.g,longe=H(player.pos.x-e.pos.x,player.pos.z-e.pos.z),c=k.clip,x=e.pos.x,z=e.pos.z,v=k.lx===null||dt<=0?0:Math.min(6,H(x-k.lx,z-k.lz)/dt);k.lx=x;k.lz=z;k.v=(k.v||0)+(v-(k.v||0))*Math.min(1,dt*8);
    if(e.dead){g.rotation.x=g.rotation.z=0;g.position.y=floorYAt(e.zone,x,z);if(c!=='morte'){troca(k,'morte',0,.14);k.f=0;V8.vozCria(e,'ogroRuge',x,z,{v:1,rate:.62/Math.sqrt(k.tam),ref:14,prio:2,cala:1});}const D=MOV.morte.dur,a=k.t;if(a>=D&&k.bl<=0)return;k.t=Math.min(D,a+dt);for(const[t,q]of[[.85,.16],[2.35,.3]])if(a<t&&k.t>=t){som(e,'queda',{v:1,rate:.42,ref:16});if(longe<16)camShake=Math.max(camShake,q);spawnBurst(x,g.position.y+.1,z,0x5c5140,12);}}
    else{g.rotation.z=0;
      if(e.slamT>0){if(c!=='cima'||k.fim){troca(k,'cima',0,.16);k.fim=0;som(e,'torce',{v:.5,rate:.55,ref:6});V8.vozCria(e,'ogroVoz',x,z,{v:.8,rate:.94/Math.sqrt(k.tam),ref:12,prio:2});}k.t=MOV.cima.golpe-e.slamT/(e.slamDur||1)*1.34;}
      else if(c==='cima'){if(!k.fim){k.fim=1;som(e,'queda',{v:1,rate:.5,ref:14});som(e,'rochedo',{v:.7,rate:.8,ref:12});if(longe<16)camShake=Math.max(camShake,.24);const s=Math.sin(g.rotation.y),q=Math.cos(g.rotation.y);for(const d of[2.2,2.9,3.5])spawnBurst(x+s*d*k.tam,g.position.y+.08,z+q*d*k.tam,0x5c5140,8);}k.t+=dt*1.15;if(k.t>=MOV.cima.dur-.02||k.t>2.7&&k.v>.5)troca(k,'vigia',0,.4);}
      else if(e.hurtT>0&&c!=='dano'&&!((k.dc=(k.dc||0)-dt)>0)){troca(k,'dano',0,.08);k.dc=2.6;V8.vozCria(e,'ogroVoz',x,z,{v:.8,rate:.88/Math.sqrt(k.tam),ref:10});}
      else if(c==='dano'){k.t+=dt;if(k.t>=MOV.dano.dur)troca(k,'vigia',0,.25);}
      else if(k.v>.25){if(c!=='anda')troca(k,'anda',k.ph,.35);const D=MOV.anda.dur,a=k.t%D;k.t+=k.v*dt/(MOV.anda.v*RG*k.tam);k.ph=k.t%=D;for(const b of[.02,1.07])if(a<=b&&k.t>b||k.t<a&&(k.t>b||a<=b)){som(e,'queda',{v:.42,rate:.42,ref:8});som(e,'passo',{v:.5,rate:.5,ref:6});if(longe<11)camShake=Math.max(camShake,.035);}}
      else{if(c!=='vigia')troca(k,'vigia',0,.45);k.t+=dt;}}
    k.bl=Math.max(0,k.bl-dt);if(longe>90)return;const m=MOV[k.clip],p=m.f(m.laco?k.t%m.dur:clamp(k.t,0,m.dur));k.p=k.bl>0&&k.ant?li(k.ant,p,ss(0,1,1-k.bl/k.bd)):p;poseK(k.C,k.p);
    const l=camera.position.distanceTo(g.position)<(k.perto?30:27);if(l!==k.perto){k.perto=l;k.C.detalhe(l?0:1);}};
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);for(const e of enemies){const k=e.k;if(!k||k.kind!=='ogro'||!k.antigo||e.gone)continue;const aqui=e.zone===player.zone;k.g.visible=aqui||e.zone==='vila';if(!aqui)continue;if(!k.C){if(A.ok)veste(k);else if(H(player.pos.x-e.pos.x,player.pos.z-e.pos.z)<160)traz();continue;}quadro(e,Math.min(dt,.05));}};
}
