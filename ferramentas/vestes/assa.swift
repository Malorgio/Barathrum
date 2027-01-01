import Foundation
import simd
// assa nome pasta-dos-modelos pasta-de-saida
// Recorta a veste de um modelo inteiro, larga o que ninguém vê, reduz, faz UV nova e assa cor, relevo e brilho.
// A redução, as ilhas e o assado vêm de ferramentas/rostos/assa.swift (branch teste/rosto). Receitas: receitas.json. Frente do modelo em +x, alto em +y, lado em z.
struct Fila{var h:[(Float,Int32,Int32,Int32,Int32)]=[]
 mutating func poe(_ e:(Float,Int32,Int32,Int32,Int32)){h.append(e);var i=h.count-1;while i>0{let p=(i-1)>>1;if h[p].0<=e.0{break};h[i]=h[p];i=p};h[i]=e}
 mutating func tira()->(Float,Int32,Int32,Int32,Int32)?{guard let r=h.first else{return nil};let e=h.removeLast();if h.isEmpty{return r};var i=0;let n=h.count;while true{var c=2*i+1;if c>=n{break};if c+1<n&&h[c+1].0<h[c].0{c+=1};if h[c].0>=e.0{break};h[i]=h[c];i=c};h[i]=e;return r}}
func paralelo(_ n:Int,_ f:@escaping(Int)->Void){DispatchQueue.concurrentPerform(iterations:n,execute:f)}
@inline(__always) func perto(_ q:V3,_ a:V3,_ b:V3,_ c:V3)->V3{
  let ab=b-a,ac=c-a,ap=q-a,d1=dot(ab,ap),d2=dot(ac,ap);if d1<=0&&d2<=0{return V3(1,0,0)};let bp=q-b,d3=dot(ab,bp),d4=dot(ac,bp);if d3>=0&&d4<=d3{return V3(0,1,0)};let vc=d1*d4-d3*d2;if vc<=0&&d1>=0&&d3<=0{let v=d1/(d1-d3);return V3(1-v,v,0)}
  let cp=q-c,d5=dot(ab,cp),d6=dot(ac,cp);if d6>=0&&d5<=d6{return V3(0,0,1)};let vb=d5*d2-d1*d6;if vb<=0&&d2>=0&&d6<=0{let u=d2/(d2-d6);return V3(1-u,0,u)};let va=d3*d6-d5*d4;if va<=0&&(d4-d3)>=0&&(d5-d6)>=0{let u=(d4-d3)/((d4-d3)+(d5-d6));return V3(0,1-u,u)};let dn=1/(va+vb+vc);return V3(1-vb*dn-vc*dn,vb*dn,vc*dn)}
func nr(_ a:V3,_ b:V3,_ c:V3)->V3{cross(b-a,c-a)}
func fixa<T>(_ a:[T])->UnsafeMutableBufferPointer<T>{let q=UnsafeMutableBufferPointer<T>.allocate(capacity:a.count);_=q.initialize(from:a);return q}
struct Im{let b:UnsafeMutableBufferPointer<UInt8>,w:Int;init(_ i:Img){b=fixa(i.b);w=i.w}
 func px(_ x:Int,_ y:Int)->V3{let q=(min(w-1,max(0,y))*w+min(w-1,max(0,x)))*4;return V3(Float(b[q]),Float(b[q+1]),Float(b[q+2]))}
 func bi(_ uv:V2)->V3{let x=uv.x*Float(w)-0.5,y=uv.y*Float(w)-0.5,fx=floor(x),fy=floor(y),a=x-fx,c=y-fy,i=Int(fx),j=Int(fy);let p=px(i,j)*(1-a)+px(i+1,j)*a,q=px(i,j+1)*(1-a)+px(i+1,j+1)*a;return p*(1-c)+q*c}}
@main struct A{static func main(){setvbuf(stdout,nil,_IONBF,0);let CA=CommandLine.arguments,nome=CA[1],dir=CA[2],saida=CA[3],t0=Date();func tempo()->String{String(format:"%.1fs",-t0.timeIntervalSinceNow)}
 let R_=(try! JSONSerialization.jsonObject(with:Data(contentsOf:URL(fileURLWithPath:CommandLine.arguments[0]).deletingLastPathComponent().appendingPathComponent("receitas.json")))) as! [String:[String:Any]],rc=R_[nome]!
 func nu(_ k:String,_ v:Double=0)->Float{Float((rc[k] as? NSNumber)?.doubleValue ?? v)};func li(_ k:String)->[Float]{(rc[k] as! [NSNumber]).map{$0.floatValue}};func ve(_ k:String)->V3{let a=li(k);return V3(a[0],a[1],a[2])}
 let m=rc["modelo"] as! String,T=Int(nu("lado",2048)),alvo=Int(nu("tri",16000)),cen=ve("centro"),om=ve("ombro"),co_=ve("cotovelo"),pu=ve("pulso"),yy=li("y"),ate=nu("braco",9),pano=nu("pano")>0,fosco=nu("fosco"),tinta=rc["tinta"] == nil ? V3(1,1,1):ve("tinta")
 let Pf=ler(dir+"/"+m+".P",Float.self),Nf=ler(dir+"/"+m+".N",Float.self),Uf=ler(dir+"/"+m+".U",Float.self),I0=ler(dir+"/"+m+".I",UInt32.self),nv=Pf.count/3
 var P=(0..<nv).map{V3(Pf[$0*3],Pf[$0*3+1],Pf[$0*3+2])-cen},N=(0..<nv).map{V3(Nf[$0*3],Nf[$0*3+1],Nf[$0*3+2])},U=(0..<nv).map{V2(Uf[$0*2],Uf[$0*2+1])}
 let corI=Img(dir+"/"+m+"-cor.jpg"),cor=Im(corI),nor=Im(Img(dir+"/"+m+"-nor.png",linear:true)),orm=Im(Img(dir+"/"+m+"-orm.jpg",linear:true))
 // ---- soldar e separar pedaços
 var S=[Int32](repeating:0,count:nv),p=[V3]();do{var key=[SIMD3<Int32>:Int32](minimumCapacity:nv);for i in 0..<nv{let q=SIMD3<Int32>((P[i]*20000).rounded(.toNearestOrAwayFromZero));if let o=key[q]{S[i]=o}else{key[q]=Int32(p.count);S[i]=Int32(p.count);p.append(P[i])}}}
 var M=p.count;var pai=(0..<M).map{Int32($0)};func raiz(_ a:Int)->Int{var x=a;while Int(pai[x]) != x{pai[x]=pai[Int(pai[x])];x=Int(pai[x])};return x}
 for t in stride(from:0,to:I0.count,by:3){let a=raiz(Int(S[Int(I0[t])]));pai[raiz(Int(S[Int(I0[t+1])]))]=Int32(a);pai[raiz(Int(S[Int(I0[t+2])]))]=Int32(raiz(a))}
 var ct=[Int:Int]();for t in stride(from:0,to:I0.count,by:3){ct[raiz(Int(S[Int(I0[t])])),default:0]+=1};let quem=ct.sorted{$0.value>$1.value}[Int(nu("pedaco"))].key
 // ---- recorte: ao longo do braço, na altura, e a perna debaixo da saia
 let d1=normalize(co_-om),l1=length(co_-om),d2=normalize(pu-co_)
 func aolongo(_ q0:V3)->Float{let q=V3(q0.x,q0.y,abs(q0.z));let s=dot(q-om,d1),u=dot(q-co_,d2),da=length(q-om-d1*max(0,min(l1,s))),db=length(q-co_-d2*max(0,u));return min(da,db)>0.085 ? -1:(u>0&&db<=da ? l1+u:s)}
 var I=[Int32]();for t in stride(from:0,to:I0.count,by:3){if raiz(Int(S[Int(I0[t])])) != quem{continue};let c=(P[Int(I0[t])]+P[Int(I0[t+1])]+P[Int(I0[t+2])])/3;if c.y<yy[0]||c.y>yy[1]||aolongo(c)>ate{continue}
  if c.y<nu("perna",-9){let k=cor.bi((U[Int(I0[t])]+U[Int(I0[t+1])]+U[Int(I0[t+2])])/3),mx=max(k.x,k.y,k.z),mn=min(k.x,k.y,k.z);if pano ? (mx-mn<0.16*mx+4&&mx<125):false{continue};if !pano&&length(V2(c.x+0.01,abs(c.z)-0.075))<0.058{continue}}
  for k in 0..<3{I.append(Int32(I0[t+k]))}}
 // ---- ombreira esculpida no pano: sai, e a manga de baixo é copiada em espelho até o ombro (forma e cor), abrindo na cava
 if rc["clona"] != nil{let k=li("clona"),s0=k[0],s1=k[1],L=s1-s0;func eixo(_ s:Float)->V3{s<l1 ? om+d1*s:co_+d2*(s-l1)};var J=[Int32](),mp=[Int32:Int32](),ms=[Int32:Int32]()
  // a boca da cava, medida em volta: a manga copiada abre até ela e ainda entra um dedo por baixo
  let NB=24;func fatia(_ r:V3)->Float{(atan2(r.x,r.y)/(2*Float.pi)+1).truncatingRemainder(dividingBy:1)*Float(NB)};var cava=[Float](repeating:0,count:NB),boca=cava
  for q in I{let v=P[Int(q)],vm=V3(v.x,v.y,abs(v.z)),sv=dot(vm-om,d1),r=vm-eixo(sv),l=length(r);if l>0.078{continue};let b=min(NB-1,Int(fatia(r)));if sv>s0-0.012&&sv<s0+0.002{cava[b]=max(cava[b],l)};if abs(sv-s1)<0.006{boca[b]=max(boca[b],l)}}
  func lisa(_ a:[Float])->[Float]{var c=a;let md=a.filter{$0>0}.sorted();let me=md.isEmpty ? 0.045:md[md.count/2];for i in 0..<NB where c[i]==0{c[i]=me};for _ in 0..<3{let d=c;for i in 0..<NB{c[i]=(d[i]*2+d[(i+1)%NB]+d[(i+NB-1)%NB])/4}};return c};cava=lisa(cava);boca=lisa(boca);print(" cava",cava.map{Int($0*1000)},"boca",boca.map{Int($0*1000)})
  func em(_ a:[Float],_ x:Float)->Float{let i=Int(x)%NB,f=x-floor(x);return a[i]*(1-f)+a[(i+1)%NB]*f};let dedo:Float=0.022,L2=L+dedo
  for t in stride(from:0,to:I.count,by:3){let c=(P[Int(I[t])]+P[Int(I[t+1])]+P[Int(I[t+2])])/3,s=aolongo(c);if s>=s0&&s<s1{continue};J.append(I[t]);J.append(I[t+1]);J.append(I[t+2])
   if s>=s1&&s<s1+0.114{var no=[Int32]();for q in [0,2,1]{let i=I[t+q];if let o=mp[i]{no.append(o);continue};let v=P[Int(i)],lado:Float=v.z<0 ? -1:1,vm=V3(v.x,v.y,abs(v.z)),sv=vm.z>co_.z ? l1+dot(vm-co_,d2):dot(vm-om,d1),r=vm-eixo(sv),s2=s1-(sv-s1)*L2/0.114,ab=max(0,min(1,(s1-s2)/L)),f=ab*ab*(3-2*ab),fa=fatia(r),ent=max(0,(s0-s2)/dedo),esc=(1+(em(cava,fa)/em(boca,fa)-1)*f)*(1-0.10*ent)*min(1,0.07/max(1e-5,length(r)));var w=eixo(s2)+r*esc;w.z*=lado
      var nn=N[Int(i)];nn.z = -nn.z;let id=Int32(P.count);P.append(w);N.append(nn);U.append(U[Int(i)]);let si=S[Int(i)];if let o=ms[si]{S.append(o)}else{ms[si]=Int32(p.count);S.append(Int32(p.count));p.append(w);pai.append(Int32(pai.count))};mp[i]=id;no.append(id)};J+=no}}
  I=J;M=p.count}
 print(nome,"recorte",I.count/3,tempo())
 // ---- o que se vê: a peça olhada de 74 direções; triângulo que nunca aparece sai
 do{let NT=I.count/3,G=900;var dirs=[V3]();for i in 0..<74{let y=1-2*(Float(i)+0.5)/74,a=Float(i)*2.39996,r=(1-y*y).squareRoot();dirs.append(V3(cos(a)*r,y,sin(a)*r))}
  let vis=fixa([UInt8](repeating:0,count:NT)),pI=fixa(I),pP=fixa(P);paralelo(74){di in let d=dirs[di],up:V3=abs(d.y)<0.9 ? V3(0,1,0):V3(1,0,0),tx=normalize(cross(up,d)),ty=cross(d,tx);var z=[Float](repeating:-9,count:G*G),q=[Int32](repeating:-1,count:G*G);let e:Float=Float(G)/1.1
   for t in 0..<NT{let L=(0..<3).map{k->V3 in let a=pP[Int(pI[t*3+k])];return V3(dot(a,tx)*e+Float(G)/2,dot(a,ty)*e+Float(G)/2,dot(a,d))};let D=(L[1].x-L[0].x)*(L[2].y-L[0].y)-(L[2].x-L[0].x)*(L[1].y-L[0].y);if abs(D)<1e-9{continue}
    let x0=max(0,Int(min(L[0].x,L[1].x,L[2].x))),x1=min(G-1,Int(max(L[0].x,L[1].x,L[2].x))+1),y0=max(0,Int(min(L[0].y,L[1].y,L[2].y))),y1=min(G-1,Int(max(L[0].y,L[1].y,L[2].y))+1);if x0>x1||y0>y1{continue}
    for y in y0...y1{for x in x0...x1{let fx=Float(x),fy=Float(y),g1=((fx-L[0].x)*(L[2].y-L[0].y)-(L[2].x-L[0].x)*(fy-L[0].y))/D,g2=((L[1].x-L[0].x)*(fy-L[0].y)-(fx-L[0].x)*(L[1].y-L[0].y))/D;if g1 < -0.01||g2 < -0.01||g1+g2>1.01{continue};let zz=L[0].z+(L[1].z-L[0].z)*g1+(L[2].z-L[0].z)*g2;if zz>z[y*G+x]{z[y*G+x]=zz;q[y*G+x]=Int32(t)}}}}
   for v in q where v>=0{if vis[Int(v)]<255{vis[Int(v)]+=1}}}
  // vizinhos de quem aparece ficam, para não abrir furo
  var viv=[Bool](repeating:false,count:M);for t in 0..<NT where vis[t]>1{for k in 0..<3{viv[Int(S[Int(I[t*3+k])])]=true}};for _ in 0..<2{var b=viv;for t in 0..<NT{let s=(0..<3).map{Int(S[Int(I[t*3+$0])])};if s.contains(where:{viv[$0]}){for q in s{b[q]=true}}};viv=b}
  var J=[Int32]();for t in 0..<NT where (0..<3).allSatisfy({viv[Int(S[Int(I[t*3+$0])])]}){for k in 0..<3{J.append(I[t*3+k])}};print(" à vista",J.count/3,tempo());I=J}
 // ---- redução
 var F=[SIMD3<Int32>]();for t in stride(from:0,to:I.count,by:3){F.append(SIMD3(S[Int(I[t])],S[Int(I[t+1])],S[Int(I[t+2])]))}
 var adj=[[Int32]](repeating:[],count:M);for(t,f) in F.enumerated(){for k in 0..<3{adj[Int(f[k])].append(Int32(t))}}
 var Q=[Double](repeating:0,count:M*10)
 func soma(_ v:Int,_ n:SIMD3<Double>,_ dd:Double,_ k:Double){let L=[n.x*n.x,n.x*n.y,n.x*n.z,n.x*dd,n.y*n.y,n.y*n.z,n.y*dd,n.z*n.z,n.z*dd,dd*dd];for i in 0..<10{Q[v*10+i]+=L[i]*k}}
 var bord=[Int64:Int32]();for f in F{let n=nr(p[Int(f.x)],p[Int(f.y)],p[Int(f.z)]),l=length(n);for k in 0..<3{let a=Int64(min(f[k],f[(k+1)%3])),b=Int64(max(f[k],f[(k+1)%3]));bord[a*Int64(M)+b,default:0]+=1};if l<1e-14{continue};let u=SIMD3<Double>(Double(n.x/l),Double(n.y/l),Double(n.z/l)),q=p[Int(f.x)],dd = -(u.x*Double(q.x)+u.y*Double(q.y)+u.z*Double(q.z));for k in 0..<3{soma(Int(f[k]),u,dd,Double(l))}}
 for f in F{let n=nr(p[Int(f.x)],p[Int(f.y)],p[Int(f.z)]);for k in 0..<3{let a=f[k],b=f[(k+1)%3];if bord[Int64(min(a,b))*Int64(M)+Int64(max(a,b))] != 1{continue};let e=p[Int(b)]-p[Int(a)];var mm=cross(e,n);let l=length(mm);if l<1e-14{continue};mm/=l;let u=SIMD3<Double>(Double(mm.x),Double(mm.y),Double(mm.z)),q=p[Int(a)],dd = -(u.x*Double(q.x)+u.y*Double(q.y)+u.z*Double(q.z));for v in [a,b]{soma(Int(v),u,dd,Double(dot(e,e))*3)}}}
 func custo(_ u:Int,_ v:Int)->Float{let x=Double(p[v].x),y=Double(p[v].y),z=Double(p[v].z);func q(_ k:Int)->Double{Q[u*10+k]+Q[v*10+k]};var s=q(0)*x*x+2*q(1)*x*y+2*q(2)*x*z+2*q(3)*x;s+=q(4)*y*y+2*q(5)*y*z+2*q(6)*y;s+=q(7)*z*z+2*q(8)*z+q(9);return Float(max(0,s))+1e-10*length_squared(p[u]-p[v])}
 var ver=[Int32](repeating:0,count:M),H=Fila(),viva=[Bool](repeating:true,count:F.count),n=F.count
 for k in bord.keys{let a=Int(k/Int64(M)),b=Int(k%Int64(M));H.poe((custo(a,b),Int32(a),Int32(b),0,0));H.poe((custo(b,a),Int32(b),Int32(a),0,0))}
 while n>alvo,let e=H.tira(){let u=Int(e.1),v=Int(e.2);if ver[u] != e.3||ver[v] != e.4||adj[u].isEmpty||adj[v].isEmpty{continue}
  var cai=[Int32](),ok=true;for t in adj[u]{let f=F[Int(t)];if f.x==e.2||f.y==e.2||f.z==e.2{cai.append(t)}else{var g=f;for k in 0..<3 where g[k]==e.1{g[k]=e.2};let o=nr(p[Int(f.x)],p[Int(f.y)],p[Int(f.z)]),q=nr(p[Int(g.x)],p[Int(g.y)],p[Int(g.z)]),lo=length(o),lm=length(q);if lm<1e-13||dot(o,q)<0.2*lo*lm{ok=false;break}}}
  if !ok||cai.isEmpty||cai.count>2{continue}
  var vu=Set<Int32>();for t in adj[u]{let f=F[Int(t)];vu.insert(f.x);vu.insert(f.y);vu.insert(f.z)};var vv=Set<Int32>();for t in adj[v]{let f=F[Int(t)];vv.insert(f.x);vv.insert(f.y);vv.insert(f.z)};if vu.intersection(vv).count-2 != cai.count{continue}
  for t in cai{viva[Int(t)]=false;n-=1;for k in 0..<3{let q=Int(F[Int(t)][k]);if q != u{adj[q].removeAll{$0==t}}}}
  for t in adj[u] where viva[Int(t)]{for k in 0..<3 where F[Int(t)][k]==e.1{F[Int(t)][k]=e.2};adj[v].append(t)};adj[u]=[]
  for k in 0..<10{Q[v*10+k]+=Q[u*10+k]};ver[u]+=1;ver[v]+=1;vu.formUnion(vv);for x in vu where x != e.1&&x != e.2{if adj[Int(x)].isEmpty{continue};H.poe((custo(v,Int(x)),e.2,x,ver[v],ver[Int(x)]));H.poe((custo(Int(x),v),x,e.2,ver[Int(x)],ver[v]))}}
 var G=(0..<F.count).filter{viva[$0]}.map{F[$0]};do{for i in 0..<M{pai[i]=Int32(i)};for f in G{let a=raiz(Int(f.x));pai[raiz(Int(f.y))]=Int32(a);pai[raiz(Int(f.z))]=Int32(raiz(a))};var c=[Int:Int]();for f in G{c[raiz(Int(f.x)),default:0]+=1};G=G.filter{c[raiz(Int($0.x))]!>24}}
 if rc["liso"] != nil{/* só a forma: some o matelassê, fica o caimento; a argola nasce no jogo */var vz=[Set<Int32>](repeating:[],count:M),eb=[Int64:Int]();for f in G{for k in 0..<3{let a=f[k],b=f[(k+1)%3];vz[Int(a)].insert(b);vz[Int(b)].insert(a);eb[Int64(min(a,b))*Int64(M)+Int64(max(a,b)),default:0]+=1}}
  var bv=[[Int32]](repeating:[],count:M);for(k,c) in eb where c==1{let a=Int(k/Int64(M)),b=Int(k%Int64(M));bv[a].append(Int32(b));bv[b].append(Int32(a))}
  for _ in 0..<Int(nu("liso")){let k:Float=0.55;var q=p;for i in 0..<M where !vz[i].isEmpty{if !bv[i].isEmpty{continue};let L=vz[i];var m=V3.zero;for j in L{m+=p[Int(j)]};q[i]=p[i]+(m/Float(L.count)-p[i])*k};p=q}}
 let nt=G.count;var ln=[V3](repeating:.zero,count:M);for f in G{let L=[p[Int(f.x)],p[Int(f.y)],p[Int(f.z)]],q=nr(L[0],L[1],L[2]);if length(q)<1e-14{continue};let nm=normalize(q);for k in 0..<3{let e1=normalize(L[(k+1)%3]-L[k]),e2=normalize(L[(k+2)%3]-L[k]);ln[Int(f[k])]+=nm*acos(max(-1,min(1,dot(e1,e2))))}};for i in 0..<M where length(ln[i])>0{ln[i]=normalize(ln[i])}
 print(" reduzida a",nt,tempo())
 // ---- ilhas de UV
 var viz=[[Int32]](repeating:[],count:nt),em=[Int64:Int32]();for(t,f) in G.enumerated(){for k in 0..<3{let a=Int64(min(f[k],f[(k+1)%3])),b=Int64(max(f[k],f[(k+1)%3])),q=a*Int64(M)+b;if let o=em[q]{viz[t].append(o);viz[Int(o)].append(Int32(t))}else{em[q]=Int32(t)}}}
 let fn=G.map{f->V3 in let q=nr(p[Int(f.x)],p[Int(f.y)],p[Int(f.z)]);return q/max(1e-12,length(q))},fa=G.map{length(nr(p[Int($0.x)],p[Int($0.y)],p[Int($0.z)]))/2}
 struct Ilha{var t:[Int],uv:[V2],mn=V2.zero,tam=V2.zero,esc:Float=1,x=0,y=0,rot=false};var ilhas=[Ilha](),dono=[Int32](repeating:-1,count:nt)
 let ordem=(0..<nt).sorted{fa[$0]>fa[$1]},R:Float=1400
 func cresce(_ s:Int)->Ilha{var so=fn[s]*fa[s],eixo=fn[s],L=[s],fr=Fila();dono[s]=Int32(ilhas.count);func poe(_ t:Int){for v in viz[t] where dono[Int(v)]<0{fr.poe((1-dot(fn[Int(v)],eixo),v,0,0,0))}};poe(s)
   while let e=fr.tira(){let t=Int(e.1);if dono[t]>=0{continue};if dot(fn[t],eixo)<0.5||dot(fn[t],normalize(so))<0.5{continue};dono[t]=Int32(ilhas.count);L.append(t);so+=fn[t]*fa[t];if L.count<60||L.count%25==0{eixo=normalize(so)};poe(t)}
   eixo=normalize(so);if !eixo.x.isFinite{eixo=V3(1,0,0)};let up:V3=abs(eixo.y)<0.9 ? V3(0,1,0):V3(1,0,0),tx=normalize(cross(up,eixo)),ty=cross(eixo,tx);func pr(_ q:V3)->V2{V2(dot(q,tx),-dot(q,ty))}
   var mn=V2(9,9),mx=V2(-9,-9);for t in L{for k in 0..<3{let q=pr(p[Int(G[t][k])]);mn=min(mn,q);mx=max(mx,q)}};let W=Int((mx.x-mn.x)*R)+2,Hh=Int((mx.y-mn.y)*R)+2;var oc=[Bool](repeating:false,count:W*Hh),fica=[Int]()
   for t in L{let q=(0..<3).map{(pr(p[Int(G[t][$0])])-mn)*R};if dot(fn[t],eixo)<0.12&&t != s{dono[t] = -1;continue};var px=[Int]();let x0=Int(min(q[0].x,q[1].x,q[2].x)),x1=Int(max(q[0].x,q[1].x,q[2].x)),y0=Int(min(q[0].y,q[1].y,q[2].y)),y1=Int(max(q[0].y,q[1].y,q[2].y));let D=(q[1].x-q[0].x)*(q[2].y-q[0].y)-(q[2].x-q[0].x)*(q[1].y-q[0].y);var bate=0
     if abs(D)>1e-6{for y in y0...y1{for x in x0...x1{let c=V2(Float(x)+0.5,Float(y)+0.5),b=((c.x-q[0].x)*(q[2].y-q[0].y)-(q[2].x-q[0].x)*(c.y-q[0].y))/D,g=((q[1].x-q[0].x)*(c.y-q[0].y)-(c.x-q[0].x)*(q[1].y-q[0].y))/D;if b>=0&&g>=0&&b+g<1{if oc[y*W+x]{bate+=1}else{px.append(y*W+x)}}}}}
     if bate>0&&t != s{dono[t] = -1}else{for x in px{oc[x]=true};fica.append(t)}}
   var il=Ilha(t:fica,uv:[]);for t in fica{for k in 0..<3{il.uv.append(pr(p[Int(G[t][k])]))}};if fica.count<5{il.esc=0.8};return il}
 for s in ordem where dono[s]<0{ilhas.append(cresce(s))};var falta=(0..<nt).filter{dono[$0]<0},voltas=0;while !falta.isEmpty&&voltas<50{for s in falta where dono[s]<0{ilhas.append(cresce(s))};falta=(0..<nt).filter{dono[$0]<0};voltas+=1}
 for i in ilhas.indices{var mn=V2(9,9),mx=V2(-9,-9);for q in ilhas[i].uv{mn=min(mn,q);mx=max(mx,q)};ilhas[i].mn=mn;ilhas[i].tam=mx-mn}
 let pad=3;func empacota(_ k:Float)->Bool{var ceu=[Int](repeating:0,count:T);let o=ilhas.indices.sorted{max(ilhas[$0].tam.x,ilhas[$0].tam.y)*ilhas[$0].esc>max(ilhas[$1].tam.x,ilhas[$1].tam.y)*ilhas[$1].esc}
  for i in o{let a=Int(ceil(ilhas[i].tam.x*k*ilhas[i].esc))+2*pad,b=Int(ceil(ilhas[i].tam.y*k*ilhas[i].esc))+2*pad,rot=b>a,W=rot ? b:a,Hh=rot ? a:b;if W>T{return false};var mel=Int.max,mx=0,x=0;let passo=max(1,W/12)
   while x+W<=T{var y=0,q=x;while q<x+W{y=max(y,ceu[q]);q+=1};if y<mel{mel=y;mx=x};x+=passo};if mel+Hh>T{return false};for q in mx..<mx+W{ceu[q]=mel+Hh};ilhas[i].x=mx;ilhas[i].y=mel;ilhas[i].rot=rot};return true}
 var lo:Float=200,hi:Float=12000;for _ in 0..<12{let k=(lo+hi)/2;if empacota(k){lo=k}else{hi=k}};_=empacota(lo);print(" ilhas",ilhas.count,"px por metro",Int(lo/nu("escala",1)),tempo())
 var fp=[V3](),fnn=[V3](),fu=[V2](),fi=[Int]();for il in ilhas{var mapa=[Int32:Int]();for(j,t) in il.t.enumerated(){for k in 0..<3{let v=G[t][k];if let q=mapa[v]{fi.append(q);continue};let e=(il.uv[j*3+k]-il.mn)*lo*il.esc+V2(Float(pad),Float(pad)),H2=ceil(il.tam.y*lo*il.esc)+2*Float(pad),g=il.rot ? V2(H2-e.y,e.x):e;mapa[v]=fp.count;fi.append(fp.count);fp.append(p[Int(v)]);fnn.append(ln[Int(v)]);fu.append((V2(Float(il.x),Float(il.y))+g)/Float(T))}}}
 if fp.count>65535{print(" VÉRTICES DEMAIS",fp.count);return}
 func grava(){let E=nu("escala",1);func gira(_ q:V3)->V3{V3(-q.z,q.y,q.x)};let fq=fp.map{gira($0)*E};var bmin=V3(9,9,9),bmax=V3(-9,-9,-9);for q in fq{bmin=min(bmin,q);bmax=max(bmax,q)}
 var bin=Data();func u16(_ v:Int){var x=UInt16(v).littleEndian;bin.append(Data(bytes:&x,count:2))};let tm=bmax-bmin;for q in fq{let k=(q-bmin)/tm*65535;u16(Int(k.x.rounded()));u16(Int(k.y.rounded()));u16(Int(k.z.rounded()))};for q in fu{u16(Int((q.x*65535).rounded()));u16(Int((q.y*65535).rounded()))};for i in fi{u16(i)}
 func r(_ v:Float)->Double{(Double(v)*1e4).rounded()/1e4};func l3(_ v:V3)->[Double]{[r(v.x),r(v.y),r(v.z)]};func ju(_ v:V3)->[Double]{[r(v.z*E),r(v.y*E),r(v.x*E)]}
 let meta:[String:Any]=["v":fp.count,"i":fi.count,"min":l3(bmin),"max":l3(bmax),"ombro":ju(om),"cotovelo":ju(co_),"pulso":ju(pu),"pescoco":r(nu("pescoco")*E),"cintura":r(nu("cintura")*E),"quadril":r(nu("quadril")*E)]
 try! bin.write(to:URL(fileURLWithPath:saida+"/\(nome).bin"));try! JSONSerialization.data(withJSONObject:meta,options:[.sortedKeys]).write(to:URL(fileURLWithPath:saida+"/\(nome).json")) }
 if rc["liso"] != nil{grava();print(" só a forma",fp.count,tempo());return}
 // ---- grade da malha inteira
 let ce:Float=0.003;var mn=V3(9,9,9),mx=V3(-9,-9,-9);for i in I{mn=min(mn,P[Int(i)]);mx=max(mx,P[Int(i)])};mn-=0.01;let gx=Int((mx.x-mn.x)/ce)+4,gy=Int((mx.y-mn.y)/ce)+4,gz=Int((mx.z-mn.z)/ce)+4,NT=I.count/3
 func cx(_ q:V3)->SIMD3<Int>{SIMD3(max(0,min(gx-1,Int((q.x-mn.x)/ce))),max(0,min(gy-1,Int((q.y-mn.y)/ce))),max(0,min(gz-1,Int((q.z-mn.z)/ce))))}
 var ini_=[Int32](repeating:0,count:gx*gy*gz+1);func cada(_ f:(Int,Int)->Void){for t in 0..<NT{let a=P[Int(I[t*3])],b=P[Int(I[t*3+1])],c=P[Int(I[t*3+2])],l=cx(min(a,min(b,c))),h=cx(max(a,max(b,c)));for z in l.z...h.z{for y in l.y...h.y{for x in l.x...h.x{f((z*gy+y)*gx+x,t)}}}}}
 cada{c,_ in ini_[c+1]+=1};for i in 1..<ini_.count{ini_[i]+=ini_[i-1]};var pos=ini_,lst_=[Int32](repeating:0,count:Int(ini_.last!));cada{c,t in lst_[Int(pos[c])]=Int32(t);pos[c]+=1}
 // ---- assar
 var tex=Img(w:T,h:T),ntx=Img(w:T,h:T),msk=Img(w:T,h:T);let NF=fi.count/3
 func quadro(_ e1:V3,_ e2:V3,_ u1:V2,_ u2:V2,_ n:V3)->(V3,V3){let q1=cross(e2,n),q0=cross(n,e1);let t=q1*u1.x+q0*u2.x,b=q1*u1.y+q0*u2.y;let dt=max(dot(t,t),dot(b,b)),s=dt==0 ? 0:1/dt.squareRoot();return(t*s,b*s)}
 let CH=fixa([UInt8](repeating:0,count:T*T)),TB=fixa(tex.b),NB=fixa(ntx.b),MB=fixa(msk.b)
 do{let P=fixa(P),N=fixa(N),U=fixa(U),I=fixa(I),ini=fixa(ini_),lst=fixa(lst_),fp=fixa(fp),fnn=fixa(fnn),fu=fixa(fu),fi=fixa(fi)
 paralelo(64){fx in var ult = -1;for f in stride(from:fx,to:NF,by:64){let a=fi[f*3],b=fi[f*3+1],c=fi[f*3+2],ua=fu[a]*Float(T),ub=fu[b]*Float(T),uc=fu[c]*Float(T),D=(ub.x-ua.x)*(uc.y-ua.y)-(uc.x-ua.x)*(ub.y-ua.y);if abs(D)<1e-9{continue}
   let x0=max(0,Int(min(ua.x,ub.x,uc.x))-1),x1=min(T-1,Int(max(ua.x,ub.x,uc.x))+1),y0=max(0,Int(min(ua.y,ub.y,uc.y))-1),y1=min(T-1,Int(max(ua.y,ub.y,uc.y))+1);let fol=0.75*max(length(ub-ua),max(length(uc-ub),length(ua-uc)))/abs(D)
   for y in y0...y1{for x in x0...x1{let q=V2(Float(x)+0.5,Float(y)+0.5);var g1=((q.x-ua.x)*(uc.y-ua.y)-(uc.x-ua.x)*(q.y-ua.y))/D,g2=((ub.x-ua.x)*(q.y-ua.y)-(q.x-ua.x)*(ub.y-ua.y))/D,g0=1-g1-g2;let den=min(g0,g1,g2)>=0;if !den&&(min(g0,g1,g2) < -fol||CH[y*T+x]==2){continue};if CH[y*T+x]==1&&(!den){continue}
    g0=max(0,g0);g1=max(0,g1);g2=max(0,g2);let sg=g0+g1+g2;g0/=sg;g1/=sg;g2/=sg
    let pt=fp[a]*g0+fp[b]*g1+fp[c]*g2,nn=normalize(fnn[a]*g0+fnn[b]*g1+fnn[c]*g2),gn=normalize(cross(fp[b]-fp[a],fp[c]-fp[a]))
    var bt = -1,bb=V3.zero,bd:Float=1e9;@inline(__always) func prova(_ t:Int){let A=P[Int(I[t*3])],B=P[Int(I[t*3+1])],C=P[Int(I[t*3+2])];let bc=perto(pt,A,B,C),e=A*bc.x+B*bc.y+C*bc.z-pt;var dd=dot(e,e);if dd>=bd{return};let fnh=cross(B-A,C-A);let cs=dot(fnh,gn)/max(1e-14,length(fnh));dd+=cs<0.1 ? 4e-5:(1-cs)*4e-7;if dd<bd{bd=dd;bt=t;bb=bc}};if ult>=0{prova(ult)};let c0=cx(pt);for r in 0...9{if bt>=0&&Float(r-1)*ce>bd.squareRoot(){break};for z in max(0,c0.z-r)...min(gz-1,c0.z+r){for yy in max(0,c0.y-r)...min(gy-1,c0.y+r){let casca=abs(z-c0.z)==r||abs(yy-c0.y)==r;var xx=max(0,c0.x-r);let xf=min(gx-1,c0.x+r);while xx<=xf{if !casca&&abs(xx-c0.x) != r{xx+=1;continue};let ci=(z*gy+yy)*gx+xx;for li in Int(ini[ci])..<Int(ini[ci+1]){prova(Int(lst[li]))};xx+=1}}}}
    if bt<0{continue};ult=bt;let i0=Int(I[bt*3]),i1=Int(I[bt*3+1]),i2=Int(I[bt*3+2]),uv=U[i0]*bb.x+U[i1]*bb.y+U[i2]*bb.z;var co=cor.bi(uv);let mm=nor.bi(uv)/127.5-1,om=orm.bi(uv);let hn=normalize(N[i0]*bb.x+N[i1]*bb.y+N[i2]*bb.z);let(ht,hb)=quadro(P[i1]-P[i0],P[i2]-P[i0],U[i1]-U[i0],U[i2]-U[i0],hn);let wn=normalize(ht*mm.x-hb*mm.y+hn*mm.z);let(lt,lb)=quadro(fp[b]-fp[a],fp[c]-fp[a],fu[b]-fu[a],fu[c]-fu[a],nn)
    var o=V3(dot(wn,lt)/max(1e-6,length(lt)),-dot(wn,lb)/max(1e-6,length(lb)),max(0.08,dot(wn,nn)));if !(o.x.isFinite&&o.y.isFinite&&o.z.isFinite){o=V3(0,0,1)};o=normalize(o)*127.5+127.5
    var me=om.z,ru=om.y;co*=tinta;if pano{me=0;ru=max(228,ru)}else{ru=fosco+ru*(1-fosco/255);me*=0.9}
    let k=(y*T+x)*4;func by(_ v:Float)->UInt8{UInt8(max(0,min(255,v.rounded())))};TB[k]=by(co.x);TB[k+1]=by(co.y);TB[k+2]=by(co.z);NB[k]=by(o.x);NB[k+1]=by(o.y);NB[k+2]=by(o.z);MB[k]=255;MB[k+1]=by(ru);MB[k+2]=by(me);CH[y*T+x]=den ? 2:1}}}}}
 tex.b=Array(TB);ntx.b=Array(NB);msk.b=Array(MB);print(" assada",tempo())
 var ab=(0..<T*T).filter{CH[$0]==0};for _ in 0..<12{var novo=[(Int,Int)](),res=[Int]();for i in ab{let x=i%T,y=i/T;var q = -1;for(dx,dy) in [(1,0),(-1,0),(0,1),(0,-1)]{let a=x+dx,b=y+dy;if a>=0&&b>=0&&a<T&&b<T&&CH[b*T+a] != 0{q=b*T+a;break}};if q>=0{novo.append((i,q))}else{res.append(i)}};for(i,q) in novo{for k in 0..<3{tex.b[i*4+k]=tex.b[q*4+k];ntx.b[i*4+k]=ntx.b[q*4+k];msk.b[i*4+k]=msk.b[q*4+k]}};for(i,_) in novo{CH[i]=1};ab=res}
 for i in ab{let c:[UInt8]=[70,64,56],n2:[UInt8]=[128,128,255];for k in 0..<3{tex.b[i*4+k]=c[k];ntx.b[i*4+k]=n2[k]}}
 // ---- grava: frente em +z, metros do modelo; a pose ainda é a do modelo, quem veste é 41e-vestes.js
 grava();let m2=T/2;var mm=Img(w:m2,h:m2);for y in 0..<m2{for x in 0..<m2{for k in 0..<3{var s=0;for(a,b) in [(0,0),(1,0),(0,1),(1,1)]{s+=Int(msk.b[((y*2+b)*T+x*2+a)*4+k])};mm.b[(y*m2+x)*4+k]=UInt8(s/4)}}}
 tex.salva(saida+"/\(nome)-cor.jpg",0.8);ntx.salva(saida+"/\(nome)-nor.jpg",0.78);mm.salva(saida+"/\(nome)-orm.jpg",0.82);print(" pronto",fp.count,"vértices",tempo())
}}
