/* Mede a Salmoura de hoje com as contas do próprio jogo (sem navegador).
   uso: ELECTRON_RUN_AS_NODE=1 <executável do jogo, em cópia> ferramentas/salmoura/medir_hoje.mjs saida.json */
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
/* segundo argumento opcional: raiz de outra versão do código (git archive) */
const RAIZ=process.argv[3]?path.resolve(process.argv[3]):path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..'),le=f=>fs.readFileSync(path.join(RAIZ,f),'utf8');
const THREE=new Function(le('three.module.js').replace(/export \{([^}]*)\};?\s*$/,(_,n)=>'return{'+n.split(',').map(q=>{const[a,b]=q.trim().split(/\s+as\s+/);return b?b+':'+a:a;}).join(',')+'};'))();
const html=le('game-source.html'),pega=(a,b)=>{const i=html.indexOf(a),j=html.indexOf(b,i);return html.slice(i,j);};
let src=pega('const WORLD=430;','const tGeo=');
src+=`;const POND={x:34,z:40,r:9.5},scene={},player={pos:new THREE.Vector3(),zone:'vila'},obstacles=[],dayCycle={isNight:false};
function terrainAt(){return{name:'terra',speed:1};}function collide(){}function addInteract(){}\n`;
/* na ordem do jogo, até a ilha (16j) */
for(const f of fs.readdirSync(path.join(RAIZ,'src/v8')).sort())if(f<'20'&&!/^(05|10|12|15b|16-terreiro)/.test(f)&&f.endsWith('.js'))src+=le('src/v8/'+f)+'\n';
src+=le('src/v8/85-salmoura.js')+'\nreturn{V8,groundH,pisoH,terrainAt,collide,THREE};';
/* 16-dentes tem também o vale do norte, que só precisa de funções de base */
const G=new Function('THREE',src)(THREE),{V8,groundH,pisoH}=G,S=V8.salmoura,OX=S.OX,L=V8.sul;
const r2=v=>Math.round(v*100)/100,o={};
o.lago=L.LAGO;o.estrada={comprimento:r2(L.LEN),fim:[r2(L.PX[L.N]),r2(L.PZ[L.N]),r2(L.PH[L.N])]};
/* relevo em volta: grade de 4 m, x −560..−40, z 2060..2480 */
const st=4,x0=-560,z0=2060,nx=131,nz=106,H=[];for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)H.push(r2(groundH(x0+i*st,z0+j*st)));o.relevo={x0,z0,st,nx,nz,H};
o.estradaPts=[];for(let i=L.N-120;i<=L.N;i+=4)o.estradaPts.push([r2(L.PX[i]),r2(L.PZ[i]),r2(L.PH[i])]);
o.tab=S.tab.map(t=>({x:r2(t.x),z:r2(t.z),l:r2(t.l),w:r2(t.w),s:t.s,c:t.c,y0:r2(t.y0),y1:r2(t.y1),nome:t.nome}));
o.casas=S.casas.map(c=>({id:c.id,tipo:c.tipo,x:r2(c.x),z:r2(c.z),ry:c.ry,w:r2(c.w),d:r2(c.d),h:r2(c.h),fundo:r2(groundH(c.x,c.z))}));
o.farol={...S.farol,fundo:r2(groundH(S.farol.x,S.farol.z))};o.capela={...S.capela,fundo:r2(groundH(S.capela.x,S.capela.z))};
o.barreiras=S.barra.length+S.circ.length;
/* perfil de profundidade no eixo e a linha da margem */
o.perfil=[];for(let z=2180;z<=2480;z+=5)o.perfil.push([z,r2(groundH(OX,z))]);
o.margem=[];for(let x=-560;x<=-40;x+=10){let z=2100;while(z<2700&&groundH(x,z)>-6)z+=.5;o.margem.push([x,z]);}
o.vau=[];for(let x=-460;x<=-140;x+=20){let z=2100;while(z<2900&&groundH(x,z)>-7.15)z+=.5;o.vau.push([x,z]);}
/* area andável sobre tábua, e quanto dela está num único nível */
let n=0,p=0;for(let x=OX-110;x<OX+95;x+=.5)for(let z=2190;z<2345;z+=.5){const y=S.piso(x,z);if(y===null)continue;n++;if(Math.abs(y-S.DY)<.02)p++;}o.piso={m2:n*.25,plano:r2(p/n)};
/* terra entre o lago e o mar da ilha, ao sul */
if(V8.ilha){o.terraAteMar=[];for(let x=-700;x<=100;x+=100){let z=2700;while(z<3400&&groundH(x,z)<=-6)z+=2;const a=z;while(z<6000&&V8.ilha.costa(x,z)>0)z+=2;o.terraAteMar.push([x,a,z,z-a]);}}
fs.writeFileSync(process.argv[2],JSON.stringify(o));
const {relevo,tab,...v}=o;console.log(JSON.stringify(v,null,0));console.log('tabuados',tab.filter(t=>t.nome!=='casa').map(t=>[t.nome,t.l,t.w,t.y0,t.y1].join(' ')).join(' | '));
