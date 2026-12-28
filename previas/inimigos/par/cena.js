/* Junta corpo, olhos, corda e fios de um dos dois numa cena qualquer. */
import {THREE,V,mix,ss} from '../../chefes/corpo.js';import {MC,MP} from './movimentos.js';import {Corda,Fios,FIOSC,FIOSP,NL} from './corda.js';
export class Dupla{
  constructor(c,sp,M,cena){Object.assign(this,{c,sp,M,cena,tri:0});}
  parado(){return{conta:'conta',puxa:'espera'}[this.t]||null;}
  async abre(t){this.t=t;const k=t==='garra'?'elo':t,C=this.C=await this.c.pronto(this.M[k],t);this.tri=C.tri;this.cena.add(C.g);if(k==='elo'){C.zera();C.aplica();return;}
    const f=new THREE.MeshStandardMaterial({color:t==='conta'?0x3a3734:0x3a3226,roughness:.9,side:THREE.DoubleSide,vertexColors:true}),chao=()=>0;this.fios=new Fios(t==='conta'?FIOSC:FIOSP,f,chao);this.cena.add(this.fios.m);
    if(t==='conta'){this.contas=new this.sp.Contas(this.c.NV);this.cena.add(this.contas.m);}
    else{const e=await this.c.pronto(this.M.elo,'elo'),g=await this.c.pronto(this.M.elo,'garra');for(const q of[e,g]){q.zera();q.aplica();}this.elos=[];for(let i=0;i<NL;i++){const o=new THREE.Group();for(const m of(i===NL-1?g:e).malhas){const h=new THREE.Mesh(m.geometry,m.material);h.castShadow=h.receiveShadow=true;o.add(h);}this.cena.add(o);this.elos.push(o);}this.corda=new Corda(chao);}
    this.toca(null,0);}
  toca(m,t){const C=this.C;if(!this.contas&&!this.corda)return;const MV=this.t==='conta'?MC:MP;if(!m){C.zera();C.raiz=null;C.aplica();}
    const passo=(a)=>{if(m){const p=MV[m].f(a);(this.t==='conta'?this.c.poseC:this.c.poseP)(C,p);this.p=p;}};
    const vis=dt=>{if(this.corda){let al=null;if(m==='lanca'&&this.a>.86){const k=ss(.86,1.25,this.a);al=V(0,mix(1.9,1.0,k)+.5*Math.sin(k*3.14),-mix(.6,3.6,k));}else if(m==='ica')al=V(0,.9,-3.4+.0*this.a);this.corda.anda(C,dt,al,.6,this.p?this.p.seg:1);this.corda.veste(this.elos);}if(this.contas){const p=this.p||{olha:0,treme:0};this.contas.poe(C,this.c.vara,this.c.OSSOC,V(.2,1.7,3.2),p.olha,p.treme);}};
    this.a=0;passo(0);if(this.corda)this.corda.poe(C);this.fios.poe(C);const n=Math.max(20,Math.ceil((t||0)*60));for(let i=1;i<=n;i++){this.a=(t||0)*i/n;passo(this.a);vis(1/60);this.fios.anda(C,1/60);}this.fios.m.visible=!/[?&]sf/.test(location.search);this.fios.m.visible=this.fios.m.visible;}
}
