/* Ferrugal, fase 3: a cidade inteira. Junta o trecho da fase 2, o portal, a mina e as obras novas sobre a planta aprovada. */
import {FULI,mix,clamp} from './kit.js';
import {Q,O,LZ,B,CID,trilho,vagonete,monte,poste,casaDe,ob} from './trecho.js';
import {casa} from './casa.js';
import {terracos3,aguas,pilao,hastes} from './base3.js';
FULI.push([-34,-19,12],[-25,-20,12],[-16.4,-19,12]);
/* trilho: da galeria ao pátio, com ramal para a fundição */
export const TRILHO=[[[45,-55.5],[14,-55.5],[1,-52],[-9,-44],[-19,-31],[-24,-18],[-22,-4],[-14,1.5]],[[-19,-31],[-14.5,-24],[-6,-19.5],[-2.2,-19]]];
const yTri=(u,v)=>{const s=Q.SUBIDAS.find(s=>s.id==='mina');if(u>=13)return Q.Y.prat;if(u<-19||v>-31)return 0;const[d]=s.perto(u,v);return s.yd(clamp(d,0,s.len));};
export const GENTE=[['teodoro',2.2,-22,null,2.6,1,.9],['jacinto',12.4,21.4,3.02,.6,1,.9],['agostinho',22.5,-59.6,4.52,1.9,1,.9],['jacinto',-9,-12,null,1.2,1,.9],['celina',42.5,-19,null,.8,1,.9],['dulce',-20.5,20.6,null,-1.2,1,.9],['brigida',44.6,-30.5,null,2.2,1,.9],['nicolau',-20,-38.6,null,.6,1,.9],['teodoro',80,-7,null,2.8,1,.9],['celina',73,8.6,null,-.4,1,.9],['saturnino',48.6,33.5,null,1.6,1,.9],['agostinho',95.0,2.2,29.62,.3,1,.9]];
/* cada casa com cara própria */
const CASA={ofA:{pt:.95},ofB:{pt:1.05,rb:.92},ofC:{lado:1,rb:1.04},ofD:{pt:.9},m1:{rb:.95},m2:{lado:1},turno:{pt:1.02,rb:.9},m4:{lado:1},m5:{rb:.98},m6:{lado:1,pt:.94},m7:{},cantina:{lado:1,rb:1.05},armazem:{lado:1,pt:.92,rb:.88},guarda:{pt:1.04},mestre:{lado:1,rb:1.02}};
export const monta=async(E,T)=>{const tenta=async f=>{try{return await import(f);}catch(e){if(/Failed to fetch/.test(e))return null;throw e;}};
  E('chao',()=>T.chao(['patio','padA','padB','moinho','merc','mercA','fund','prat','guilda','adro','portal'],[-34,113,-66,64]));E('rua',T.rua);E('canal',T.canal);E('calha',T.calha);E('martelo',T.casaMartelo);E('terracos',T.terracos);E('terracos3',terracos3);E('aguas',aguas);E('pilao',pilao);E('hastes',hastes);
  E('casas',()=>{for(const c of Q.CASAS)if(c.id!=='martelo')casa(O,LZ,c,CASA[c.id]||{});});
  for(const[f,n]of[['./fundicao.js','fundicao'],['./igreja.js','igreja'],['./guilda.js','guilda'],['./mercado.js','mercado']]){const m=await tenta(f);if(m)E(n,m[n]);}
  E('trilho',()=>{for(const t of TRILHO)trilho(t,yTri);});E('portal',()=>T.portal.faz(1));E('mina',()=>T.mina.faz(1));};
