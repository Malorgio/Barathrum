#!/usr/bin/env python3
"""Roteiros de foto dos itens raros, épicos e únicos: ícone, mão, mão de perto, costas e chão, lado a lado.
Uso: python3 ferramentas/foto/raros.py  (escreve nuvem/raros-*.json)"""
import json,os
AQUI=os.path.dirname(os.path.abspath(__file__))
ARMAS=['espadaBastarda','sabre','khopesh','espadaArmar','espadaLonga','bispoEspada','flambergue','maca','estrela','mangual','marteloGuerra','macaGuerra','badalo','machado','machadoLenhador','machadoDanes','casteloMachado','glaive','alabarda','montanhaLanca','partasana','machadoGuerra','arcoComposto','arcoLongo','besta']
ARMADURAS=['cacador','couroRef','linotorax','couroBatido','escamas','lamelar','malhaSineiro','peitoral','talas','mantoNeve','vigilia','placaEnferrujada','bandas','placa','meiaArmadura','armaduraBispo','completa']
ESCUDOS=['porta','redondo','broquel','torre','barril']
ADORNOS=['anGuarda','anParteira','anVerdugo','anNoiva','sininho','peSal','peCulpa','palida','anGuarda']
ESC_RARO=['porta']
base=json.load(open(AQUI+'/nuvem/escudos.json'))['passos'][:2]
PREPARA=r"""window.__er=[];addEventListener('error',e=>__er.push(e.message));player.god=true;for(const t of['mousemove','pointermove'])addEventListener(t,e=>e.stopImmediatePropagation(),true);await vaiA(-3987,306);
V8.poeVista&&V8.poeVista(3);V8.dar('a:couro',1);equipArmor('couro');for(const t of['nenhum'])try{player.shieldType=t;P.shield.visible=false;}catch(e){}
window.__cam=null;const o=V8.tickCam;V8.tickCam=function(dt){o(dt);if(window.__cam){const c=camera;c.near=.05;__cam(c);c.updateProjectionMatrix();c.updateMatrixWorld();}};
const k=window.__k=document.createElement('canvas');k.width=1920;k.height=1080;k.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483647;display:none';document.body.appendChild(k);
window.q3=()=>new Promise(r=>{let n=4;const f=()=>--n?requestAnimationFrame(f):r();requestAnimationFrame(f);});
window.CW=480;window.foto=async(fn,x,y,w,h)=>{window.__cam=fn;await q3();fn(camera);camera.updateProjectionMatrix();camera.updateMatrixWorld();renderer.render(scene,camera);const S=renderer.domElement,e=Math.max(w/S.width,h/S.height),W=w/e,H=h/e;__k.getContext('2d').drawImage(S,(S.width-W)/2,(S.height-H)/2,W,H,x,y,w,h);};
/* corpo inteiro, de um ângulo */window.corpo=(an,D=3.9,m=1.04,f=34)=>c=>{const p=P.g.position,a=player.yaw+an;c.fov=f;c.position.set(p.x+Math.sin(a)*D,p.y+m+.25,p.z+Math.cos(a)*D);c.lookAt(p.x,p.y+m,p.z);};
/* de perto: enquadra um objeto olhando por uma direção do próprio corpo */const _gb=V8.armaGeo('adaga');if(!_gb.boundingBox)_gb.computeBoundingBox();const Caixa=_gb.boundingBox.constructor;window.perto=(ob,an,fo=1.15,alt=.1)=>c=>{const b=new Caixa();ob.updateWorldMatrix(true,true);b.setFromObject(ob);const s=b.getSize(new V8.V3()),m=b.getCenter(new V8.V3()),a=player.yaw+an,R=Math.max(s.y*.5,Math.hypot(s.x,s.z)*.5*.62,.06)*fo,D=R/Math.tan(13*Math.PI/180);c.fov=26;c.near=Math.max(.05,D-R*1.5-.25);/* barraca na frente não entra */c.position.set(m.x+Math.sin(a)*D,m.y+alt*D,m.z+Math.cos(a)*D);c.lookAt(m.x,m.y,m.z);};
/* a arma guardada, vista do lado do corpo em que ela está */window.lado=(ob,fo=1.5)=>c=>{const b=new Caixa();ob.updateWorldMatrix(true,true);b.setFromObject(ob);const m=b.getCenter(new V8.V3()),p=P.g.position;perto(ob,Math.atan2(m.x-p.x,m.z-p.z)-player.yaw,fo)(c);};
window.icone=(ch,x,y,w,h)=>new Promise(r=>{const i=new Image,g=__k.getContext('2d');i.onload=()=>{const s=Math.min(w,h)*.94;g.drawImage(i,x+(w-s)/2,y+(h-s)/2,s,s);r(1);};i.onerror=()=>r(0);const V=V8.ICONES||{};i.src=(typeof V[ch]==='string'&&V[ch])||'dados/itens/'+ch.replace(':','_')+'.png';});
/* no chão só há luz: a foto é de longe, e a conta diz se sobrou modelo à vista no lugar do item */
window.chao=async(ch,nome,x,y,w,h)=>{const X=player.pos.x+1.5,Z=player.pos.z+1.5;const it=dropLoot(player.zone,X,Z,nome,()=>{},0xffc37a,900);await w2(700);const Y=floorYAt(player.zone,it.x,it.z);let m=0;scene.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh){const v=o.getWorldPosition(new V8.V3());if(Math.hypot(v.x-it.x,v.z-it.z)<.5&&Math.abs(v.y-Y)<1.2)m++;}});
await foto(c=>{c.fov=34;c.position.set(it.x+.6,Y+1.5,it.z+2.6);c.lookAt(it.x,Y+.5,it.z);},x,y,w,h);const r=['globo',!!it.globo&&it.globo.visible,it.raro,'modelos',m];removeLoot(it);return r;};
window.linha=(t,y)=>{const g=__k.getContext('2d');g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,y,460,26);g.fillStyle='#f0e4c8';g.font='18px Alegreya,serif';g.fillText(t,8,y+19);};
window.folha=()=>{const g=__k.getContext('2d');__k.style.display='none';g.fillStyle='#3c3a37';g.fillRect(0,0,1920,1080);};
return[player.zone,!!V8.arma,Object.keys(ARMORS).length]"""
ARMA=r"""const ids=%s;folha();const R=[];for(let i=0;i<ids.length;i++){const id=ids[i],y=i*360,h=358,W=384;try{
 R.push(id,await icone('w:'+id,0,y,W,h));V8.dar('w:'+id,1);V8.arma.st='mao';equipWeapon(id);V8.arma.sacar(true);await w2(1500);
 await foto(corpo(.55),W,y,W-2,h);await foto(perto(P.sword,-1.15),W*2,y,W-2,h);
 V8.arma.guardar();await w2(1900);R.push([V8.arma.st,+V8.arma.u.toFixed(2),V8.arma.alvo,P.sword.parent===P.torso?'costas':P.sword.parent===P.hips?'cinto':P.sword.parent===P.J.wristL||P.sword.parent===P.J.wristR?'mão':'?']);await foto(lado(P.sword),W*3,y,W-2,h);V8.arma.st='mao';V8.arma.sacar(true);
 R.push(await chao('w:'+id,WEAPONS[id].name,W*4,y,W,h));const m=P.sword.children[0];R.push(m&&m.geometry.index?m.geometry.index.count/3:0);linha(WEAPONS[id].name+' ('+id+')',y);}catch(e){R.push(String(e.stack).slice(0,300));}}
window.__cam=null;__k.style.display='block';return[R,__er.slice(0,3)]"""
ROUPA=r"""const ids=%s;folha();const R=[];for(let i=0;i<ids.length;i++){const id=ids[i],y=i*540,h=538,W=384;try{
 R.push(id,await icone('a:'+id,0,y,W,h));V8.dar('a:'+id,1);equipArmor(id);P.shield.visible=false;V8.arma.guardar();await w2(1900);
 await foto(corpo(.45,4.3),W,y,W-2,h);await foto(corpo(.2,2.1,1.5,34),W*2,y,W-2,h);await foto(corpo(Math.PI-.45,4.3),W*3,y,W-2,h);
 R.push(await chao('a:'+id,ARMORS[id].name,W*4,y,W,h));let t=0,d=0;P.g.traverse(o=>{if(o.isMesh&&o.visible){d++;t+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3;}});R.push([t|0,d]);linha(ARMORS[id].name+' ('+id+')',y);}catch(e){R.push(String(e.stack).slice(0,300));}}
window.__cam=null;__k.style.display='block';return[R,__er.slice(0,3)]"""
ADORNO=r"""const ids=%s;folha();const R=[];V8.dar('a:couro',1);equipArmor('couro');for(let i=0;i<ids.length;i++){const id=ids[i],y=i*360,h=358,W=384,PE=V8.PECAS,pc=PE[id],ch=pc?'p:'+id:'g:'+id;try{
 R.push(id,await icone(ch,0,y,W,h));if(pc){V8.dar('p:'+id,1);for(const s in V8.eq)delete V8.eq[s];const sl=pc[1]==='anel'?'anel1':pc[1];V8.eq[sl]=id;equipArmor('couro');}V8.arma.guardar();await w2(1700);
 const alvo=pc&&{anel:P.J.wristR,anel1:P.J.wristR,maos:P.J.wristR,periapto:P.torso,pescoco:P.torso,pernas:P.J.kneeL||P.J.ankleL||P.hips,pes:P.J.kneeL||P.hips}[pc[1]]||P.head,p=new V8.V3();
 const mira=(an,D,f)=>c=>{alvo.getWorldPosition(p);p.y+=p.dy||0;const a=player.yaw+an;c.fov=f;c.position.set(p.x+Math.sin(a)*D,p.y+.12*D,p.z+Math.cos(a)*D);c.lookAt(p.x,p.y+(alvo===P.torso?.2:0),p.z);};
 const an=pc&&/^anel/.test(pc[1]),pt=pc&&/periapto|pescoco/.test(pc[1]);const noAnel=(da,al)=>c=>{/* o anel de verdade, no dedo, visto do lado de fora do corpo */const m=V8.raros.malha,v=new V8.V3(),s=new V8.V3(),n=m?m.geometry.attributes.position.count:0;let k=0;for(let i=0;i<n;i+=7){m.getVertexPosition(i,v);s.add(v.applyMatrix4(m.matrixWorld));k++;}if(k)s.multiplyScalar(1/k);const q=P.g.position,a=Math.atan2(s.x-q.x,s.z-q.z)+da;c.fov=30;c.near=.02;c.position.set(s.x+Math.sin(a)*.30,s.y+al,s.z+Math.cos(a)*.30);c.lookAt(s);};
 if(an){/* mão fechada no cabo, com o anel */V8.dar('w:machadinha',1);V8.arma.st='mao';equipWeapon('machadinha');V8.arma.sacar(true);await w2(1500);await foto(noAnel(-.3,.06),W,y,W-2,h);R.push([V8.arma.st,V8.arma.u,(V8.raros.dobra||[]).map(b=>[b.l,+b.g.toFixed(2),b.I.length,+(2*Math.acos(Math.min(1,Math.abs(b.q.w)))*57.3).toFixed(0),b.d.toArray().map(v=>+(v*100).toFixed(1))])]);V8.arma.guardar();await w2(1900);}else await foto(corpo(.45,4.1),W,y,W-2,h);
 await foto(an?noAnel(0,.05):mira(.25,pt?.95:1.1,34),W*2,y,W-2,h);await foto(an?noAnel(-.9,.12):mira(pt?-.7:-1.5,pt?.95:1.1,34),W*3,y,W-2,h);
 R.push(await chao(ch,pc?pc[0]:V8.nomeDe(ch),W*4,y,W,h),pc&&pc[1]);linha((pc?pc[0]:V8.nomeDe(ch))+' ('+id+')',y);}catch(e){R.push(String(e.stack).slice(0,300));}}
window.__cam=null;__k.style.display='block';return[R,__er.slice(0,3)]"""
ESCUDO=r"""const ids=%s;folha();const R=[];for(let i=0;i<ids.length;i++){const id=ids[i],y=i*360,h=358,W=384;try{
 R.push(id,await icone('k:esc_'+id,0,y,W,h));player.kit['esc_'+id]=1;V8.escudos.poe(id);V8.arma.st='mao';equipWeapon('machadinha');V8.arma.sacar(true);await w2(1500);
 await foto(corpo(.1,3.6),W,y,W-2,h);await foto(lado(P.shield,1.2),W*2,y,W-2,h);V8.arma.guardar();await w2(2300);await foto(corpo(Math.PI-.4,3.6),W*3,y,W-2,h);
 R.push(await chao('k:esc_'+id,V8.nomeDe('k:esc_'+id),W*4,y,W,h));const m=P.shield.children[0];R.push(m&&m.geometry&&m.geometry.index?m.geometry.index.count/3:0);linha(V8.nomeDe('k:esc_'+id)+' ('+id+')',y);}catch(e){R.push(String(e.stack).slice(0,300));}}
window.__cam=null;__k.style.display='block';return[R,__er.slice(0,3)]"""
GLOBOS=r"""folha();const R=[V8.globos.soltos];V8.dar('w:machadinha',1);V8.dar('a:malha',1);V8.dar('g:lenha',3);const n0=lootDrops.length;for(const k of['w:machadinha','a:malha','g:lenha']){const it={k,n:1,est:'',cat:''};try{V8.larga2(it,1);}catch(e){R.push(String(e.stack).slice(0,200));}}
const novos=lootDrops.slice(n0);await q3();R.push(novos.map(it=>[String(it.label),!!it.globo,it.raro,!!(it.mesh&&it.mesh.parent)]));const p=player.pos,Y=floorYAt(player.zone,p.x,p.z);await foto(c=>{c.fov=50;const a=player.yaw+.5;c.position.set(p.x-Math.sin(a)*3.4,Y+1.9,p.z-Math.cos(a)*3.4);c.lookAt(p.x+Math.sin(a),Y+.7,p.z+Math.cos(a));},0,0,960,1080);
const s=interactables.find(i=>!i.loot&&i.mesh&&i.mesh.userData.q&&i.mesh.visible&&/^(Pegar|Vestir|Empunhar)/.test(String(i.label)));R.push(s?[String(s.label),s.x,s.z,s.mesh.children.length]:'nenhum solto');
window.__cam=null;__k.style.display='block';return[R,__er.slice(0,3)]"""
COMUNS=['punhal','misericordia','seax','gladio','facao','falcione','espadaQuebrada','clava','machadinha','picareta','pa','tochaArma','lanca','arpao','voulge','foiceGuerra','bordao','arco','funda','bestaLeve']
def grava(nome,js,ids,n):
    p=[dict(x) for x in base]+[{'t':300,'js':PREPARA}]
    for i in range(0,max(1,len(ids)),n):p.append({'t':200,'n':'%s-%02d'%(nome,i//n+1),'js':js.replace('%s',json.dumps(ids[i:i+n]))})
    json.dump({'antes':1500,'passos':p},open(AQUI+'/nuvem/%s.json'%nome,'w'),ensure_ascii=False)
if __name__=='__main__':
    grava('raros-armas-a',ARMA,ARMAS[:13],3);grava('raros-armas-b',ARMA,ARMAS[13:],3);grava('raros-armaduras',ROUPA,ARMADURAS,2);grava('raros-escudos',ESCUDO,ESCUDOS,3);grava('raros-comuns-a',ARMA,COMUNS[:10],3);grava('raros-comuns-b',ARMA,COMUNS[10:],3);grava('globos',GLOBOS,[],1);grava('raros-adornos',ADORNO,ADORNOS,3)
