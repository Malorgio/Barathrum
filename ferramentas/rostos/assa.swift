import Foundation
import simd
// reduz a malha, faz UV nova e assa cor, relevo e máscaras a partir da malha inteira
struct Fila{var h:[(Float,Int32,Int32,Int32,Int32)]=[]
 mutating func poe(_ e:(Float,Int32,Int32,Int32,Int32)){h.append(e);var i=h.count-1;while i>0{let p=(i-1)>>1;if h[p].0<=e.0{break};h[i]=h[p];i=p};h[i]=e}
 mutating func tira()->(Float,Int32,Int32,Int32,Int32)?{guard let r=h.first else{return nil};let e=h.removeLast();if h.isEmpty{return r};var i=0;let n=h.count;while true{var c=2*i+1;if c>=n{break};if c+1<n&&h[c+1].0<h[c].0{c+=1};if h[c].0>=e.0{break};h[i]=h[c];i=c};h[i]=e;return r}}
func paralelo(_ n:Int,_ f:@escaping(Int)->Void){DispatchQueue.concurrentPerform(iterations:n,execute:f)}
@inline(__always) func perto(_ q:V3,_ a:V3,_ b:V3,_ c:V3)->V3{// baricêntricas do ponto mais perto
  let ab=b-a,ac=c-a,ap=q-a,d1=dot(ab,ap),d2=dot(ac,ap);if d1<=0&&d2<=0{return V3(1,0,0)};let bp=q-b,d3=dot(ab,bp),d4=dot(ac,bp);if d3>=0&&d4<=d3{return V3(0,1,0)};let vc=d1*d4-d3*d2;if vc<=0&&d1>=0&&d3<=0{let v=d1/(d1-d3);return V3(1-v,v,0)}
  let cp=q-c,d5=dot(ab,cp),d6=dot(ac,cp);if d6>=0&&d5<=d6{return V3(0,0,1)};let vb=d5*d2-d1*d6;if vb<=0&&d2>=0&&d6<=0{let u=d2/(d2-d6);return V3(1-u,0,u)};let va=d3*d6-d5*d4;if va<=0&&(d4-d3)>=0&&(d5-d6)>=0{let u=(d4-d3)/((d4-d3)+(d5-d6));return V3(0,1-u,u)};let dn=1/(va+vb+vc);return V3(1-vb*dn-vc*dn,vb*dn,vc*dn)}
@main struct A{static func main(){setvbuf(stdout,nil,_IONBF,0);let nome=CommandLine.arguments[1],alvo=Int(CommandLine.arguments[2])!,T=Int(CommandLine.arguments[3])!,saida=CommandLine.arguments[4]
 let d=DEFS.first{$0.nome==nome}!,t0=Date();func v3(_ f:String)->[V3]{let a=ler("c/\(nome)."+f,Float.self);return (0..<a.count/3).map{V3(a[$0*3],a[$0*3+1],a[$0*3+2])}}
 let P=v3("P"),N=v3("N"),Uf=ler("c/\(nome).U",Float.self),U=(0..<P.count).map{V2(Uf[$0*2],Uf[$0*2+1])},I=ler("c/\(nome).I",Int32.self),S=ler("c/\(nome).S",Int32.self)
 let w=ler("c/\(nome).w",Float.self),bar=ler("c/\(nome).b",Float.self),ol=ler("c/\(nome).o",Float.self),cv=v3("c"),p=v3("q"),M=p.count
 // ---- redução
 var F=[SIMD3<Int32>]();for t in stride(from:0,to:I.count,by:3){F.append(SIMD3(S[Int(I[t])],S[Int(I[t+1])],S[Int(I[t+2])]))}
 var adj=[[Int32]](repeating:[],count:M);for(t,f) in F.enumerated(){for k in 0..<3{adj[Int(f[k])].append(Int32(t))}}
 var Q=[Double](repeating:0,count:M*10)
 func nr(_ a:V3,_ b:V3,_ c:V3)->V3{cross(b-a,c-a)}
 func soma(_ v:Int,_ n:SIMD3<Double>,_ dd:Double,_ k:Double){let L=[n.x*n.x,n.x*n.y,n.x*n.z,n.x*dd,n.y*n.y,n.y*n.z,n.y*dd,n.z*n.z,n.z*dd,dd*dd];for i in 0..<10{Q[v*10+i]+=L[i]*k}}
 func peso(_ v:Int)->Float{let q=p[v];if w[v]>0.5{return 1};if q.x>0.02&&abs(q.z)<0.085&&q.y > -0.16&&q.y<0.06{return 9};if q.x < -0.05||q.y < -0.16{return 1};return 2.5}
 var bord=[Int64:Int32]();for f in F{let n=nr(p[Int(f.x)],p[Int(f.y)],p[Int(f.z)]),l=length(n);if l<1e-14{continue};let u=SIMD3<Double>(Double(n.x/l),Double(n.y/l),Double(n.z/l)),q=p[Int(f.x)],dd = -(u.x*Double(q.x)+u.y*Double(q.y)+u.z*Double(q.z))
  for k in 0..<3{soma(Int(f[k]),u,dd,Double(l*peso(Int(f[k]))));let a=Int64(min(f[k],f[(k+1)%3])),b=Int64(max(f[k],f[(k+1)%3]));bord[a*Int64(M)+b,default:0]+=1}}
 for f in F{let n=nr(p[Int(f.x)],p[Int(f.y)],p[Int(f.z)]);for k in 0..<3{let a=f[k],b=f[(k+1)%3];if bord[Int64(min(a,b))*Int64(M)+Int64(max(a,b))] != 1{continue};let e=p[Int(b)]-p[Int(a)];var m=cross(e,n);let l=length(m);if l<1e-14{continue};m/=l;let u=SIMD3<Double>(Double(m.x),Double(m.y),Double(m.z)),q=p[Int(a)],dd = -(u.x*Double(q.x)+u.y*Double(q.y)+u.z*Double(q.z));for v in [a,b]{soma(Int(v),u,dd,Double(dot(e,e))*4)}}}
 func custo(_ u:Int,_ v:Int)->Float{let x=Double(p[v].x),y=Double(p[v].y),z=Double(p[v].z);func q(_ k:Int)->Double{Q[u*10+k]+Q[v*10+k]};var s=q(0)*x*x+2*q(1)*x*y+2*q(2)*x*z+2*q(3)*x;s+=q(4)*y*y+2*q(5)*y*z+2*q(6)*y;s+=q(7)*z*z+2*q(8)*z+q(9);return Float(max(0,s))+1e-10*length_squared(p[u]-p[v])*Float(1)}
 var ver=[Int32](repeating:0,count:M),H=Fila(),viva=[Bool](repeating:true,count:F.count),n=F.count
 for k in bord.keys{let a=Int(k/Int64(M)),b=Int(k%Int64(M));H.poe((custo(a,b),Int32(a),Int32(b),0,0));H.poe((custo(b,a),Int32(b),Int32(a),0,0))}
 while n>alvo,let e=H.tira(){let u=Int(e.1),v=Int(e.2);if ver[u] != e.3||ver[v] != e.4||adj[u].isEmpty||adj[v].isEmpty{continue}
  var cai=[Int32](),ok=true;for t in adj[u]{let f=F[Int(t)];if f.x==e.2||f.y==e.2||f.z==e.2{cai.append(t)}else{var g=f;for k in 0..<3 where g[k]==e.1{g[k]=e.2};let o=nr(p[Int(f.x)],p[Int(f.y)],p[Int(f.z)]),m=nr(p[Int(g.x)],p[Int(g.y)],p[Int(g.z)]),lo=length(o),lm=length(m);if lm<1e-13||dot(o,m)<0.2*lo*lm{ok=false;break}}}
  if !ok||cai.isEmpty||cai.count>2{continue}
  var vu=Set<Int32>(),comum=0;for t in adj[u]{let f=F[Int(t)];vu.insert(f.x);vu.insert(f.y);vu.insert(f.z)};var vv=Set<Int32>();for t in adj[v]{let f=F[Int(t)];vv.insert(f.x);vv.insert(f.y);vv.insert(f.z)};comum=vu.intersection(vv).count-2;if comum != cai.count{continue}
  for t in cai{viva[Int(t)]=false;n-=1;for k in 0..<3{let q=Int(F[Int(t)][k]);if q != u{adj[q].removeAll{$0==t}}}}
  for t in adj[u] where viva[Int(t)]{for k in 0..<3 where F[Int(t)][k]==e.1{F[Int(t)][k]=e.2};adj[v].append(t)};adj[u]=[]
  for k in 0..<10{Q[v*10+k]+=Q[u*10+k]};ver[u]+=1;ver[v]+=1;vu.formUnion(vv);for x in vu where x != e.1&&x != e.2{if adj[Int(x)].isEmpty{continue};H.poe((custo(v,Int(x)),e.2,x,ver[v],ver[Int(x)]));H.poe((custo(Int(x),v),x,e.2,ver[Int(x)],ver[v]))}}
 // larga pedaços soltos minúsculos
 var G=(0..<F.count).filter{viva[$0]}.map{F[$0]};do{var pai=(0..<M).map{Int32($0)};func raiz(_ a:Int)->Int{var x=a;while Int(pai[x]) != x{pai[x]=pai[Int(pai[x])];x=Int(pai[x])};return x};for f in G{let a=raiz(Int(f.x));pai[raiz(Int(f.y))]=Int32(a);pai[raiz(Int(f.z))]=Int32(raiz(a))};var c=[Int:Int]();for f in G{c[raiz(Int(f.x)),default:0]+=1};G=G.filter{c[raiz(Int($0.x))]!>40}}
 let nt=G.count;var ln=[V3](repeating:.zero,count:M);for f in G{let a=p[Int(f.x)],b=p[Int(f.y)],c=p[Int(f.z)],m=nr(a,b,c),L=[a,b,c],nm=normalize(m);for k in 0..<3{let e1=normalize(L[(k+1)%3]-L[k]),e2=normalize(L[(k+2)%3]-L[k]);ln[Int(f[k])]+=nm*acos(max(-1,min(1,dot(e1,e2))))}};for i in 0..<M where length(ln[i])>0{ln[i]=normalize(ln[i])}
 print(nome,"malha",I.count/3,"->",nt,String(format:"%.1fs",-t0.timeIntervalSinceNow))
 // ---- ilhas de UV
 var viz=[[Int32]](repeating:[],count:nt),em=[Int64:Int32]();for(t,f) in G.enumerated(){for k in 0..<3{let a=Int64(min(f[k],f[(k+1)%3])),b=Int64(max(f[k],f[(k+1)%3])),q=a*Int64(M)+b;if let o=em[q]{viz[t].append(o);viz[Int(o)].append(Int32(t))}else{em[q]=Int32(t)}}}
 let fn=G.map{f->V3 in let m=nr(p[Int(f.x)],p[Int(f.y)],p[Int(f.z)]);return m/max(1e-12,length(m))},fa=G.map{length(nr(p[Int($0.x)],p[Int($0.y)],p[Int($0.z)]))/2}
 struct Ilha{var t:[Int],uv:[V2],mn=V2.zero,tam=V2.zero,esc:Float=1,x=0,y=0,rot=false};var ilhas=[Ilha](),dono=[Int32](repeating:-1,count:nt)
 func area(_ L:[Int])->Float{L.reduce(0){$0+fa[$1]}}
 let ordem=(0..<nt).sorted{let a=G[$0],b=G[$1];return abs(p[Int(a.x)].y)+abs(p[Int(a.x)].z)-p[Int(a.x)].x<abs(p[Int(b.x)].y)+abs(p[Int(b.x)].z)-p[Int(b.x)].x}
 let R:Float=1400 // resolução da prova de sobreposição
 func cresce(_ s:Int)->Ilha{var soma=fn[s]*fa[s],eixo=fn[s],L=[s],fr=Fila();dono[s]=Int32(ilhas.count);func poe(_ t:Int){for v in viz[t] where dono[Int(v)]<0{fr.poe((1-dot(fn[Int(v)],eixo),v,0,0,0))}};poe(s)
   while let e=fr.tira(){let t=Int(e.1);if dono[t]>=0{continue};if dot(fn[t],eixo)<0.5||dot(fn[t],normalize(soma))<0.5{continue};dono[t]=Int32(ilhas.count);L.append(t);soma+=fn[t]*fa[t];if L.count<60||L.count%25==0{eixo=normalize(soma)};poe(t)}
   eixo=normalize(soma);let up:V3=abs(eixo.y)<0.9 ? V3(0,1,0):V3(1,0,0),tx=normalize(cross(up,eixo)),ty=cross(eixo,tx);func pr(_ q:V3)->V2{V2(dot(q,tx),-dot(q,ty))}
   var mn=V2(9,9),mx=V2(-9,-9);for t in L{for k in 0..<3{let q=pr(p[Int(G[t][k])]);mn=min(mn,q);mx=max(mx,q)}};let W=Int((mx.x-mn.x)*R)+2,Hh=Int((mx.y-mn.y)*R)+2;var oc=[Bool](repeating:false,count:W*Hh),fica=[Int]()
   for t in L{let q=(0..<3).map{(pr(p[Int(G[t][$0])])-mn)*R};if dot(fn[t],eixo)<0.12{dono[t] = -1;continue};var px=[Int]();let x0=Int(min(q[0].x,q[1].x,q[2].x)),x1=Int(max(q[0].x,q[1].x,q[2].x)),y0=Int(min(q[0].y,q[1].y,q[2].y)),y1=Int(max(q[0].y,q[1].y,q[2].y));let D=(q[1].x-q[0].x)*(q[2].y-q[0].y)-(q[2].x-q[0].x)*(q[1].y-q[0].y);var bate=0
     if abs(D)>1e-6{for y in y0...y1{for x in x0...x1{let c=V2(Float(x)+0.5,Float(y)+0.5),b=((c.x-q[0].x)*(q[2].y-q[0].y)-(q[2].x-q[0].x)*(c.y-q[0].y))/D,g=((q[1].x-q[0].x)*(c.y-q[0].y)-(c.x-q[0].x)*(q[1].y-q[0].y))/D;if b>=0&&g>=0&&b+g<1{if oc[y*W+x]{bate+=1}else{px.append(y*W+x)}}}}}
     if bate>0&&t != s{dono[t] = -1}else{for x in px{oc[x]=true};fica.append(t)}}
   var il=Ilha(t:fica,uv:[]);for t in fica{for k in 0..<3{il.uv.append(pr(p[Int(G[t][k])]))}};var cen=V3.zero;for t in fica{cen+=p[Int(G[t].x)]};cen/=Float(fica.count);let pele=fica.reduce(0){$0+(w[Int(G[$1].x)]<0.5 ? 1:0)}*2>fica.count
   if pele&&cen.x>0.0&&abs(cen.z)<0.09&&cen.y > -0.17&&cen.y<0.09&&eixo.x>0.2{il.esc=1.7}else if cen.y < -0.17&&pele{il.esc=0.5}else if pele{il.esc=0.9};if fica.count<5{il.esc*=0.8};return il}
 for s in ordem where dono[s]<0{ilhas.append(cresce(s))};var falta=(0..<nt).filter{dono[$0]<0};var voltas=0;while !falta.isEmpty&&voltas<50{for s in falta where dono[s]<0{ilhas.append(cresce(s))};falta=(0..<nt).filter{dono[$0]<0};voltas+=1}
 do{let n1=ilhas.filter{$0.t.count==1}.count,mm=ilhas.map{$0.t.count}.max()!;print(" de um triângulo só",n1,"maior",mm,"vizinhos médios",Double(viz.reduce(0){$0+$1.count})/Double(nt),"nan",fn.filter{!$0.x.isFinite}.count,"área",fa.reduce(0,+));fflush(stdout);if CommandLine.arguments.count>5{return}}
 for i in ilhas.indices{var mn=V2(9,9),mx=V2(-9,-9);for q in ilhas[i].uv{mn=min(mn,q);mx=max(mx,q)};ilhas[i].mn=mn;ilhas[i].tam=mx-mn}
 let pad=3;func empacota(_ k:Float)->Bool{var ceu=[Int](repeating:0,count:T);let o=ilhas.indices.sorted{max(ilhas[$0].tam.x,ilhas[$0].tam.y)*ilhas[$0].esc>max(ilhas[$1].tam.x,ilhas[$1].tam.y)*ilhas[$1].esc}
  for i in o{let a=Int(ceil(ilhas[i].tam.x*k*ilhas[i].esc))+2*pad,b=Int(ceil(ilhas[i].tam.y*k*ilhas[i].esc))+2*pad,rot=b>a,W=rot ? b:a,Hh=rot ? a:b;if W>T{return false};var mel=Int.max,mx=0,x=0;let passo=max(1,W/12)
   while x+W<=T{var y=0;var q=x;while q<x+W{y=max(y,ceu[q]);q+=1};if y<mel{mel=y;mx=x};x+=passo};if mel+Hh>T{return false};for q in mx..<mx+W{ceu[q]=mel+Hh};ilhas[i].x=mx;ilhas[i].y=mel;ilhas[i].rot=rot};return true}
 var lo:Float=500,hi:Float=12000;for _ in 0..<11{let m=(lo+hi)/2;if empacota(m){lo=m}else{hi=m}};_=empacota(lo)
 print(" ilhas",ilhas.count,"px por unidade",Int(lo),String(format:"%.1fs",-t0.timeIntervalSinceNow))
 // ---- malha final
 var fbar=[Float](),fp=[V3](),fnn=[V3](),fu=[V2](),fi=[Int]();for il in ilhas{var mapa=[Int32:Int]();for(j,t) in il.t.enumerated(){for k in 0..<3{let v=G[t][k];if let q=mapa[v]{fi.append(q);continue};let e=(il.uv[j*3+k]-il.mn)*lo*il.esc+V2(Float(pad),Float(pad));let H2=ceil(il.tam.y*lo*il.esc)+2*Float(pad);let g=il.rot ? V2(H2-e.y,e.x):e;mapa[v]=fp.count;fi.append(fp.count);fp.append(p[Int(v)]);fbar.append(w[Int(v)]*bar[Int(v)]);fnn.append(ln[Int(v)]);fu.append((V2(Float(il.x),Float(il.y))+g)/Float(T))}}}
 // ---- grade da malha inteira
 let ce:Float=0.003;var mn=V3(9,9,9),mx=V3(-9,-9,-9);for q in P{mn=min(mn,q);mx=max(mx,q)};mn-=0.01;let gx=Int((mx.x-mn.x)/ce)+4,gy=Int((mx.y-mn.y)/ce)+4,gz=Int((mx.z-mn.z)/ce)+4,NT=I.count/3
 func cx(_ q:V3)->SIMD3<Int>{SIMD3(Int((q.x-mn.x)/ce),Int((q.y-mn.y)/ce),Int((q.z-mn.z)/ce))}
 var ini=[Int32](repeating:0,count:gx*gy*gz+1);func cada(_ f:(Int,Int)->Void){for t in 0..<NT{let a=P[Int(I[t*3])],b=P[Int(I[t*3+1])],c=P[Int(I[t*3+2])],l=cx(min(a,min(b,c))),h=cx(max(a,max(b,c)));for z in l.z...h.z{for y in l.y...h.y{for x in l.x...h.x{f((z*gy+y)*gx+x,t)}}}}}
 cada{c,_ in ini[c+1]+=1};for i in 1..<ini.count{ini[i]+=ini[i-1]};var pos=ini,lst=[Int32](repeating:0,count:Int(ini.last!));cada{c,t in lst[Int(pos[c])]=Int32(t);pos[c]+=1}
 let cor=Img("m/\(d.m)-cor.jpg"),nor=Img("m/\(d.m)-nor.png",linear:true)
 // tom local do cabelo e média da pele
 var lum=(0..<M).map{0.2126*lin(cv[$0].x)+0.7152*lin(cv[$0].y)+0.0722*lin(cv[$0].z)},pw=w;var gs:Float=0,gw:Float=0;var pele=V3.zero,pn:Float=0;for i in 0..<M{gs+=lum[i]*w[i];gw+=w[i];if w[i]<0.05&&p[i].x>0.03&&p[i].y > -0.15&&p[i].y<0.08&&ol[i]<0.1{pele+=V3(lin(cv[i].x),lin(cv[i].y),lin(cv[i].z));pn+=1}};let gm=gs/max(1,gw);pele/=max(1,pn)
 for i in 0..<M{lum[i]*=w[i]};for _ in 0..<70{var a=lum,b=pw;for t in 0..<NT{let x=Int(S[Int(I[t*3])]),y=Int(S[Int(I[t*3+1])]),z=Int(S[Int(I[t*3+2])]);a[x]+=lum[y]+lum[z];a[y]+=lum[x]+lum[z];a[z]+=lum[x]+lum[y];b[x]+=pw[y]+pw[z];b[y]+=pw[x]+pw[z];b[z]+=pw[x]+pw[y]};for i in 0..<M{let k=max(1,Float(1));lum[i]=a[i]/13*k;pw[i]=b[i]/13*k}}
 let local=(0..<M).map{i->Float in let l=pw[i]>1e-6 ? lum[i]/pw[i]:gm;return pow(max(0.002,l),0.62)*pow(gm,0.38)}
 // ---- assar
 var tex=Img(w:T,h:T),ntx=Img(w:T,h:T),msk=Img(w:T,h:T);var cheio=[UInt8](repeating:0,count:T*T);let NF=fi.count/3
 func quadro(_ e1:V3,_ e2:V3,_ u1:V2,_ u2:V2,_ n:V3)->(V3,V3){let q1=cross(e2,n),q0=cross(n,e1);let t=q1*u1.x+q0*u2.x,b=q1*u1.y+q0*u2.y;let dt=max(dot(t,t),dot(b,b)),s=dt==0 ? 0:1/dt.squareRoot();return(t*s,b*s)}
 func fixa<T>(_ a:[T])->UnsafeBufferPointer<T>{let q=UnsafeMutableBufferPointer<T>.allocate(capacity:a.count);_=q.initialize(from:a);return UnsafeBufferPointer(q)}
 struct Im{let b:UnsafeBufferPointer<UInt8>,w:Int;func px(_ x:Int,_ y:Int)->V3{let q=(min(w-1,max(0,y))*w+min(w-1,max(0,x)))*4;return V3(Float(b[q]),Float(b[q+1]),Float(b[q+2]))};func bi(_ uv:V2)->V3{let x=uv.x*Float(w)-0.5,y=uv.y*Float(w)-0.5,fx=floor(x),fy=floor(y),a=x-fx,c=y-fy,i=Int(fx),j=Int(fy);let p=px(i,j)*(1-a)+px(i+1,j)*a;let q=px(i,j+1)*(1-a)+px(i+1,j+1)*a;return p*(1-c)+q*c}}
 do{let cor=Im(b:fixa(cor.b),w:cor.w),nor=Im(b:fixa(nor.b),w:nor.w),P=fixa(P),N=fixa(N),U=fixa(U),I=fixa(I),S=fixa(S),ini=fixa(ini),lst=fixa(lst),fp=fixa(fp),fnn=fixa(fnn),fu=fixa(fu),fi=fixa(fi),w=fixa(w),bar=fixa(bar),ol=fixa(ol),local=fixa(local)
 print(" assando",String(format:"%.1fs",-t0.timeIntervalSinceNow));fflush(stdout)
 tex.b.withUnsafeMutableBufferPointer{TB in ntx.b.withUnsafeMutableBufferPointer{NB in msk.b.withUnsafeMutableBufferPointer{MB in cheio.withUnsafeMutableBufferPointer{CH in let TB=TB,NB=NB,MB=MB,CH=CH;paralelo(64){fx in var ult = -1;for f in stride(from:fx,to:NF,by:64){let a=fi[f*3],b=fi[f*3+1],c=fi[f*3+2],ua=fu[a]*Float(T),ub=fu[b]*Float(T),uc=fu[c]*Float(T),D=(ub.x-ua.x)*(uc.y-ua.y)-(uc.x-ua.x)*(ub.y-ua.y);if abs(D)<1e-9{continue}
   let x0=max(0,Int(min(ua.x,ub.x,uc.x))-1),x1=min(T-1,Int(max(ua.x,ub.x,uc.x))+1),y0=max(0,Int(min(ua.y,ub.y,uc.y))-1),y1=min(T-1,Int(max(ua.y,ub.y,uc.y))+1);let fol=0.75*max(length(ub-ua),max(length(uc-ub),length(ua-uc)))/abs(D)
   for y in y0...y1{for x in x0...x1{let q=V2(Float(x)+0.5,Float(y)+0.5);var g1=((q.x-ua.x)*(uc.y-ua.y)-(uc.x-ua.x)*(q.y-ua.y))/D,g2=((ub.x-ua.x)*(q.y-ua.y)-(q.x-ua.x)*(ub.y-ua.y))/D,g0=1-g1-g2;let den=min(g0,g1,g2)>=0;if !den&&(min(g0,g1,g2) < -fol||CH[y*T+x]==2){continue};if CH[y*T+x]==1&&(!den){continue}
    g0=max(0,g0);g1=max(0,g1);g2=max(0,g2);let sg=g0+g1+g2;g0/=sg;g1/=sg;g2/=sg
    let pt=fp[a]*g0+fp[b]*g1+fp[c]*g2,nn=normalize(fnn[a]*g0+fnn[b]*g1+fnn[c]*g2);let gn=normalize(cross(fp[b]-fp[a],fp[c]-fp[a]))
    var bt = -1,bb=V3.zero,bd:Float=1e9;@inline(__always) func prova(_ t:Int){let A=P[Int(I[t*3])],B=P[Int(I[t*3+1])],C=P[Int(I[t*3+2])];let bc=perto(pt,A,B,C),e=A*bc.x+B*bc.y+C*bc.z-pt;var dd=dot(e,e);if dd>=bd{return};let fnh=cross(B-A,C-A);let cs=dot(fnh,gn)/max(1e-14,length(fnh));dd+=cs<0.1 ? 4e-5:(1-cs)*4e-7;if dd<bd{bd=dd;bt=t;bb=bc}};if ult>=0{prova(ult)};let c0=cx(pt);for r in 0...9{if bt>=0&&Float(r-1)*ce>bd.squareRoot(){break};for z in max(0,c0.z-r)...min(gz-1,c0.z+r){for yy in max(0,c0.y-r)...min(gy-1,c0.y+r){let casca=abs(z-c0.z)==r||abs(yy-c0.y)==r;var xx=max(0,c0.x-r);let xf=min(gx-1,c0.x+r);while xx<=xf{if !casca&&abs(xx-c0.x) != r{xx+=1;continue};let ci=(z*gy+yy)*gx+xx;for li in Int(ini[ci])..<Int(ini[ci+1]){prova(Int(lst[li]))};xx+=1}}}}
    if bt<0{continue};ult=bt;let i0=Int(I[bt*3]),i1=Int(I[bt*3+1]),i2=Int(I[bt*3+2]),uv=U[i0]*bb.x+U[i1]*bb.y+U[i2]*bb.z;let co=cor.bi(uv),m=nor.bi(uv)/127.5-1;let hn=normalize(N[i0]*bb.x+N[i1]*bb.y+N[i2]*bb.z);let(ht,hb)=quadro(P[i1]-P[i0],P[i2]-P[i0],U[i1]-U[i0],U[i2]-U[i0],hn);let wn=normalize(ht*m.x-hb*m.y+hn*m.z);let(lt,lb)=quadro(fp[b]-fp[a],fp[c]-fp[a],fu[b]-fu[a],fu[c]-fu[a],nn)
    var o=V3(dot(wn,lt)/max(1e-6,dot(lt,lt).squareRoot()),-dot(wn,lb)/max(1e-6,dot(lb,lb).squareRoot()),max(0.08,dot(wn,nn)));if !(o.x.isFinite&&o.y.isFinite&&o.z.isFinite){o=V3(0,0,1)};o=normalize(o)*127.5+127.5
    let s0=Int(S[i0]),s1=Int(S[i1]),s2=Int(S[i2]);@inline(__always) func iv(_ v:UnsafeBufferPointer<Float>)->Float{v[s0]*bb.x+v[s1]*bb.y+v[s2]*bb.z};let ww=iv(w),br=iv(bar),l=0.2126*lin(co.x)+0.7152*lin(co.y)+0.0722*lin(co.z),rz=min(3.17,l/max(1e-4,iv(local)));let tom=0.5*pow(rz,0.6),ti=0.5*(1-min(1,iv(ol)))
    let k=(y*T+x)*4;func by(_ v:Float)->UInt8{UInt8(max(0,min(255,v.rounded())))};TB[k]=by(co.x);TB[k+1]=by(co.y);TB[k+2]=by(co.z);NB[k]=by(o.x);NB[k+1]=by(o.y);NB[k+2]=by(o.z);MB[k]=by(ww*255);MB[k+1]=by(br*255);MB[k+2]=by((ti*(1-ww)+tom*ww)*255);CH[y*T+x]=den ? 2:1}}}}}}}}
 }
 // borda
 var ab=(0..<T*T).filter{cheio[$0]==0};for _ in 0..<12{var novo=[(Int,Int)](),res=[Int]();for i in ab{let x=i%T,y=i/T;var q = -1;for(dx,dy) in [(1,0),(-1,0),(0,1),(0,-1)]{let a=x+dx,b=y+dy;if a>=0&&b>=0&&a<T&&b<T&&cheio[b*T+a] != 0{q=b*T+a;break}};if q>=0{novo.append((i,q))}else{res.append(i)}};for(i,q) in novo{for k in 0..<3{tex.b[i*4+k]=tex.b[q*4+k];ntx.b[i*4+k]=ntx.b[q*4+k];msk.b[i*4+k]=msk.b[q*4+k]}};for(i,_) in novo{cheio[i]=1};ab=res}
 for i in ab{let c:[UInt8]=[110,70,50],n2:[UInt8]=[128,128,255];for k in 0..<3{tex.b[i*4+k]=c[k];ntx.b[i*4+k]=n2[k]}}
 // ---- grava: frente em +z, metros, origem entre os olhos
 let E:Float=0.8;func gira(_ q:V3)->V3{V3(-q.z,q.y,q.x)};let fq=fp.map{gira($0)*E};var bmin=V3(9,9,9),bmax=V3(-9,-9,-9);for q in fq{bmin=min(bmin,q);bmax=max(bmax,q)}
 var bin=Data();func u16(_ v:Int){var x=UInt16(v).littleEndian;bin.append(Data(bytes:&x,count:2))};func i8(_ v:Float){bin.append(UInt8(bitPattern:Int8(max(-127,min(127,(v*127).rounded())))))}
 let tm=bmax-bmin;for q in fq{let k=(q-bmin)/tm*65535;u16(Int(k.x.rounded()));u16(Int(k.y.rounded()));u16(Int(k.z.rounded()));u16(0)};for (j,q) in fnn.enumerated(){let g=gira(q);i8(g.x);i8(g.y);i8(g.z);i8(fbar[j])};for q in fu{u16(Int((q.x*65535).rounded()));u16(Int((q.y*65535).rounded()))};for i in fi{u16(i)}
 var ps=V3.zero,pc:Float=0;for i in 0..<M where abs(p[i].y+0.165)<0.006&&w[i]<0.3&&length(V2(p[i].x+0.02,p[i].z))<0.11{ps+=p[i];pc+=1};ps/=max(1,pc);var pr:Float=0;for i in 0..<M where abs(p[i].y+0.165)<0.006&&w[i]<0.3&&length(V2(p[i].x+0.02,p[i].z))<0.11{pr+=length(V2(p[i].x-ps.x,p[i].z-ps.z))};pr/=max(1,pc);let pe=gira(ps)*E
 func r(_ v:Float)->Double{(Double(v)*1e5).rounded()/1e5};func l3(_ v:V3)->[Double]{[r(v.x),r(v.y),r(v.z)]}
 let meta:[String:Any]=["v":fp.count,"i":fi.count,"min":l3(bmin),"max":l3(bmax),"pele":l3(pele),"pescoco":["c":l3(pe),"r":r(pr*E)]]
 try! bin.write(to:URL(fileURLWithPath:saida+"/\(nome).bin"));try! JSONSerialization.data(withJSONObject:meta,options:[.sortedKeys]).write(to:URL(fileURLWithPath:saida+"/\(nome).json"));let m2=T/2;var mm=Img(w:m2,h:m2);for y in 0..<m2{for x in 0..<m2{for k in 0..<3{var s=0;for(a,b) in [(0,0),(1,0),(0,1),(1,1)]{s+=Int(msk.b[((y*2+b)*T+x*2+a)*4+k])};mm.b[(y*m2+x)*4+k]=UInt8(s/4)}}}
 tex.salva(saida+"/\(nome)-cor.jpg",0.8);ntx.salva(saida+"/\(nome)-nor.jpg",0.78);mm.salva(saida+"/\(nome)-mas.jpg",0.84)
 print(" pronto",fp.count,"vértices",String(format:"%.1fs",-t0.timeIntervalSinceNow))
}}
