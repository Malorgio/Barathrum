/* ---------- V8.89zzb — AS PORTAS ----------
   Felipe, 26/12: "as portas nao sao abertas elas precisam de um loading para serem caregadas".
   Nenhuma folha abre no mundo. `E` na porta: tela de carga, e só então o interior passa a ser desenhado; ao sair, some.
   A Vila do Nevoeiro e os lares de Aurelia já nasceram assim, em zona própria (88w2, 88l2). Aqui entram as casas cujo
   interior mora no próprio mundo: Salmoura (88e), Hrafnvik (88v2) e Ferrugal, Aurelia, Derradeira e Ukhumar (88s).
   Fica no fim da lista: o save conta os objetos de usar pela ordem. */
{
  const hyp=Math.hypot,L=new Map();
  const vai=(x,z,yaw,n)=>{if(transitioning||V8.viajando())return;V8.som&&V8.som('tabua',player.pos.x,player.pos.z,{v:.42,rate:.75,ref:4,legenda:'a porta cede'});P.curta=1;teleport('vila',x,z,yaw,true);const h=document.querySelector('#pas h1');if(h&&n)h.textContent=n;};
  const P=V8.porta={L,vai,entra:k=>{const p=L.get(k);if(!p)return;if(p.fecha())return flashPrompt(p.fechada||'Trancada desde o sino. Por baixo da porta passa um fio de luz.');vai(p.in[0],p.in[1],p.yaw,p.nome);},sai:k=>{const p=L.get(k);if(p)vai(p.out[0],p.out[1],p.yaw+Math.PI,p.fora);}};
  /* f: o ponto da soleira; in e out: onde se pisa dos dois lados */
  const poe=(k,q)=>{L.set(k,q);const it=addInteract('vila',q.out[0],q.out[1],1.5,'Entrar',()=>P.entra(k),{cond:()=>!q.dentro(player.pos.x,player.pos.z)&&(!q.pronta||q.pronta())});it.porta=k;return it;};
  /* o corpo guarda onde estava e anda até lá batendo em parede: num salto pela porta ele tem de esquecer */
  let ux=0,uz=0;const _c=collide;collide=function(pos,r,zona){if(pos===player.pos){if(Math.abs(pos.x-ux)+Math.abs(pos.z-uz)>1.2){if(pos.sal)pos.sal.em=0;if(pos.hra)pos.hra.em=0;}const v=_c(pos,r,zona);ux=pos.x;uz=pos.z;return v;}return _c(pos,r,zona);};
  const saida=(k,q)=>addInteract('vila',q.in[0],q.in[1],1.9,'Sair',()=>P.sai(k),{cond:()=>q.dentro(player.pos.x,player.pos.z)});
  const noite=()=>!!(V8.trancada&&V8.trancada());
  /* ---- Salmoura ---- */
  const S=V8.salmoura;let casaS=null;
  if(S&&S.casasDentro){const T=new Map();for(const q of S.casasDentro){const s=q.s;if(!s.casa){continue;}T.set('dentro '+s.id,q);
      const a=q.mundo(s.px,s.d/2-1.25),b=q.mundo(s.px,s.d/2+1.05),o=q.mundo(s.px,0);poe('sal'+s.id,{nome:'Dentro da casa',fora:'Salmoura',in:a,out:b,yaw:Math.atan2(o[0]-b[0],o[1]-b[1]),fecha:noite,dentro:(x,z)=>q.dentro(x,z,.1)});}
    /* fora de casa nenhum interior de porta fechada vai para a placa. Dentro, só a casa em que se está e o que encosta nela */
    S.corta=e=>{const q=T.get(e.n);if(q)return q!==casaS;return!!casaS&&hyp(e.p[0]-casaS.s.u,e.p[2]-casaS.s.v)-e.r>5;};}
  /* ---- Hrafnvik ---- */
  const K=V8.hrafnvik;
  if(K&&K.portas&&K.P)for(const h of K.portas){const M=K.M||K.P.M,c=h.c;if(!M||!M.de)break;const p=d=>{const[X,Z]=M.de(c,c.porta,c.wz(c.porta)+d);return K.P.mundo(X,Z);},a=p(-1.7),b=p(1.2);
    const q={nome:'Dentro da casa',fora:'Hrafnvik',in:a,out:b,yaw:Math.atan2(a[0]-b[0],a[1]-b[1]),fecha:()=>dayCycle.hour>=20||dayCycle.hour<5.4,pronta:()=>K.grupo.visible&&!!K.solido,dentro:(x,z)=>{const[X,Z]=K.P.local(x,z),[u,v]=M.para(c,X,Z);return Math.abs(u)<c.L/2&&v<c.wz(c.porta)-.1&&v>c.wz(c.porta)-c.W-.4;}};poe('hra'+h.i,q);saida('hra'+h.i,q);}
  /* ---- Ferrugal, Aurelia, Derradeira e Ukhumar ---- */
  const Q=V8.cidadesDentro||[],FORA={fer:'Ferrugal',sel:'Aurelia',der:'Derradeira',ukh:'Ukhumar'},mov=(Q.moveis||[]).filter(o=>o&&o.isObject3D);P.moveis=mov;
  for(const q of Q)poe(q,{nome:'Dentro da casa',fora:FORA[q.fl],in:q.W(0,q.fh-1.25),out:q.W(0,q.bw+1.3),yaw:Math.atan2(-q.fx,-q.fz),fecha:noite,dentro:(x,z)=>V8.casaCidadeAqui()===q});
  let am=null;const _t=V8.tickWorld;V8.tickWorld=function(dt){_t(dt);if(P.curta&&!transitioning&&!V8.viajando())P.curta=0;const na=player.zone==='vila';
    if(S&&S.casasDentro&&S.refaz){const q=na&&hyp(player.pos.x-S.OX,player.pos.z-S.OZ)<260&&S.casasDentro.find(q=>q.s.casa&&q.dentro(player.pos.x,player.pos.z,.1))||null;if(q!==casaS){casaS=q;S.refaz();}}
    const m=na&&!!V8.casaCidadeAqui();if(m!==am){am=m;for(const o of mov)o.visible=m;}};
}
