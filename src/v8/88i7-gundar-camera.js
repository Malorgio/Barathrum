/* ---------- GUNDAR: A CÂMERA DA CÂMARA ----------
   Só vale na câmara dele. Com espaço atrás do jogador é a câmera de sempre, na mesma conta. Sem espaço (costas na parede, na coluna ou
   nele), em vez de colar na nuca e apagar o corpo, ela escorrega de lado e sobe um pouco até achar vão, e vira só o bastante para o
   jogador continuar no quadro, vivo ou caído. Também encurta o alcance: a vila, a 1.700 m, era desenhada atrás da parede. */
{
  const G=V8.gundar,A=G.sala,{mix,clamp}=G,{Z,cx,cz}=A,H=Math.hypot,PI=Math.PI,volta=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;
  const K=G.camera={perto:3.1,lado:1.0,sobe:1.0,muda:.35,mh:.56,mv:.50,longe:60,dist:6.2,d:0,s:0,e:0,giro:0,ligada:true},DS=[0],SS=[0,.25,.5,.75,1];
  for(let a=.2;a<1.81;a+=.2)DS.push(a,-a);
  let longe=0,dentro=false,ap=0,alvoD=0,alvoS=0,conta=0,baixo=0;const ta=new THREE.Vector3(),mira=new THREE.Vector3(),dir=[0,0,0];
  const chao=(x,z)=>floorYAt(Z,x,z),doChefe=(x,z)=>{const a=A.anima;return a?H(x-cx-a.x,z-cz-a.z):99;};
  /* do ombro para fora, até bater. Quem já está colado nele sai de costas ou de lado, nunca através dele */
  const rumo=(y,p)=>{const c=Math.cos(p);dir[0]=-Math.sin(y)*c;dir[1]=Math.sin(p);dir[2]=-Math.cos(y)*c;};
  const vao=(D,teto)=>{let ok=0;const r0=doChefe(ta.x,ta.z)-.15;const n=Math.ceil(D/.3);for(let i=1;i<=n;i++){const q=D*i/n,x=ta.x+dir[0]*q,y=ta.y+dir[1]*q,z=ta.z+dir[2]*q;if(y<chao(x,z)+.28||y>teto||A.bate(x-cx,z-cz,.18))break;
      if(A.corpoEm(x-cx,z-cz)){if(doChefe(x,z)<r0||r0>1.35)break;continue;}ok=q;}return ok;};
  const _tc=V8.tickCam;V8.tickCam=function(dt){_tc(dt);const on=player.zone===Z;
    if(on!==dentro){dentro=on;if(on){longe=camera.far;camera.far=K.longe;K.d=K.s=K.e=alvoD=alvoS=0;K.dist=6.2;}else{camera.far=longe;K.giro=0;}camera.updateProjectionMatrix();}
    ap+=((V8.aponta?1:0)-ap)*Math.min(1,dt*8);if(!on||!started||V8.foto||!K.ligada||V8.fp>0){K.giro=0;return;}
    const p=player.pos,y0=P.g.position.y,al=lockTarget&&!lockTarget.dead,om=mix(.34,.62,ap),teto=chao(p.x,p.z)+6.8,D=V8.camDist[Z]*mix(1,.52,ap)*(al?1.08:1),quer=Math.min(D,K.perto);
    ta.set(p.x-Math.cos(camYaw)*om,y0+1.62-V8.agacha*.5,p.z+Math.sin(camYaw)*om);if(A.bate(ta.x-cx,ta.z-cz,.2)){ta.x=p.x;ta.z=p.z;}
    /* a saída mais barata: pouco desvio, pouca subida, e sem trocar de lado à toa */
    if((conta-=dt)<=0){conta=.06;let melhor=1e9;for(const s of SS){const pt=Math.min(1.2,camPitch+s);for(const d of DS){let c=Math.abs(d)*K.lado+s*K.sobe+Math.abs(d-alvoD)*K.muda+Math.abs(s-alvoS)*K.muda;if(c>=melhor)continue;rumo(camYaw+d,pt);c+=Math.max(0,quer-vao(quer,teto))*2.6;if(c<melhor){melhor=c;K.nd=d;K.ns=s;}}}alvoD=K.nd;alvoS=K.ns;}
    const k=Math.min(1,dt*7);K.d+=(alvoD-K.d)*k;K.s+=(alvoS-K.s)*k;if(Math.abs(K.d)<.002)K.d=0;if(Math.abs(K.s)<.002)K.s=0;
    /* no caminho de um lado para o outro ela passaria pela nuca: sobe e passa por cima */
    let e0=0;for(;;e0+=.15){rumo(camYaw+K.d,Math.min(1.4,Math.max(camPitch+K.s,-.42)+e0));if(vao(1.9,teto)>=1.8||camPitch+K.s+e0>=1.4)break;}K.e+=(e0-K.e)*Math.min(1,dt*(e0>K.e?16:4));
    rumo(camYaw+K.d,Math.min(1.4,camPitch+K.s+K.e));let ok=vao(D,teto),corte=false;/* ele fechou o caminho: corta para o vão, que é melhor do que sumir com o jogador */if(ok<1.1){rumo(camYaw+alvoD,Math.min(1.2,camPitch+alvoS));const o=vao(D,teto);if(o>1.6){K.d=alvoD;K.s=alvoS;K.e=0;K.dist=ok=Math.min(o,quer);corte=true;}else rumo(camYaw+K.d,Math.min(1.4,camPitch+K.s+K.e));}ok=Math.max(.3,ok);K.dist=ok<K.dist?mix(K.dist,ok,Math.min(1,dt*22)):mix(K.dist,ok,Math.min(1,dt*3.2));if(K.dist>ok+.1)K.dist=ok+.1;
    const tr=camShake*.35*(settings.reduceMotion?.15:1),c=camera.position,t=()=>(Math.random()-.5)*tr;c.set(ta.x+dir[0]*K.dist+t(),ta.y+dir[1]*K.dist+t(),ta.z+dir[2]*K.dist+t());
    /* ele andou para cima da câmera: ela sai pela frente dele */const an=A.anima;if(an&&A.corpoEm(c.x-cx,c.z-cz)){const x=c.x-cx-an.x,z=c.z-cz-an.z,r=H(x,z)||.01;c.x=cx+an.x+x/r*1.52;c.z=cz+an.z+z/r*1.52;}
    const q=A.bate(c.x-cx,c.z-cz,.14);if(q){c.x=q[0]+cx;c.z=q[1]+cz;}
    /* prensada entre ele e a parede: corre pela parede até sair dele, para o lado do jogador */if(A.corpoEm(c.x-cx,c.z-cz)){const r=Math.min(H(c.x-cx,c.z-cz),A.RAIO-.15),w=Math.atan2(c.x-cx,c.z-cz),l=volta(Math.atan2(p.x-cx,p.z-cz)-w)<0?-1:1;for(let i=1;i<40;i++){const g=w+(i%2?l:-l)*Math.ceil(i/2)*.03,x=Math.sin(g)*r,z=Math.cos(g)*r;if(!A.corpoEm(x,z)&&!A.bate(x,z,.1)){c.x=x+cx;c.z=z+cz;break;}}}c.y=Math.max(c.y,chao(c.x,c.z)+.22);
    /* olha para onde se mira; se isso deixa o jogador fora, vira só o que falta */
    baixo+=((player.dead?1:0)-baixo)*Math.min(1,dt*2);const vx=p.x-c.x,vz=p.z-c.z,h=H(vx,vz),fv=camera.fov*PI/360,fh=Math.atan(Math.tan(fv)*camera.aspect),yp=Math.atan2(vx,vz),pp=Math.atan2(c.y-(y0+mix(1.0,.35,baixo)),h);
    const e=volta(yp-camYaw),mh=fh*K.mh,mv=fv*K.mv;{const g=e-clamp(e,-mh,mh);K.giro=corte?g:K.giro+clamp(g-K.giro,-dt*9,dt*9);}const yw=camYaw+K.giro,pt=clamp(camPitch,pp-mv,pp+mv);
    mira.set(c.x+Math.sin(yw)*Math.cos(pt),c.y-Math.sin(pt),c.z+Math.cos(yw)*Math.cos(pt));camera.lookAt(mira);camera.updateMatrixWorld();P.g.visible=H(c.x-ta.x,c.y-ta.y,c.z-ta.z)>.95;};
  /* andar segue a tela: se ela virou, a frente vira junto. Com alvo travado, a frente continua sendo o alvo */
  const _md=moveDir;moveDir=function(){const m=_md(),g=K.giro;if(!g||player.zone!==Z||lockTarget||!m.mag)return m;const c=Math.cos(g),s=Math.sin(g);return Object.assign({},m,{x:m.x*c+m.z*s,z:m.z*c-m.x*s});};
}
