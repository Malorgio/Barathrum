import SceneKit
import AppKit
// k cena.json saida.png larg alt   — combina peças dos modelos, dobra braços, pinta com luz da criação e fundo transparente
let A=CommandLine.arguments
struct M{var P:[Float],N:[Float],U:[Float],I:[UInt32],comp:[[Int]],tex:[NSImage]}
func load(_ k:Int)->M{
 let files=try! FileManager.default.contentsOfDirectory(atPath:"/Users/macbook/Downloads").filter{$0.hasPrefix("magnific_") && $0.hasSuffix(".glb")}.sorted()
 let d=try! Data(contentsOf:URL(fileURLWithPath:"/Users/macbook/Downloads/"+files[k-1]))
 func u32(_ o:Int)->Int{Int(d.subdata(in:o..<o+4).withUnsafeBytes{$0.load(as:UInt32.self)})}
 let n=u32(12),j=try! JSONSerialization.jsonObject(with:d.subdata(in:20..<20+n)) as! [String:Any],base=20+n+8
 let bv=j["bufferViews"] as! [[String:Any]],ac=j["accessors"] as! [[String:Any]],pr=((j["meshes"] as! [[String:Any]])[0]["primitives"] as! [[String:Any]])[0],at=pr["attributes"] as! [String:Int]
 func view(_ i:Int)->Data{let b=bv[i],o=base+(b["byteOffset"] as? Int ?? 0);return d.subdata(in:o..<o+(b["byteLength"] as! Int))}
 func raw(_ a:Int,_ c:Int)->Data{let q=ac[a],o=q["byteOffset"] as? Int ?? 0,v=view(q["bufferView"] as! Int);return v.subdata(in:o..<o+(q["count"] as! Int)*c)}
 func fl(_ s:String,_ c:Int)->[Float]{raw(at[s]!,c*4).withUnsafeBytes{Array($0.bindMemory(to:Float.self))}}
 let P=fl("POSITION",3),I=raw(pr["indices"] as! Int,4).withUnsafeBytes{Array($0.bindMemory(to:UInt32.self))},nv=P.count/3
 var par=Array(0..<nv);func f(_ x:Int)->Int{var x=x;while par[x] != x{par[x]=par[par[x]];x=par[x]};return x}
 var key=[SIMD3<Int32>:Int](minimumCapacity:nv);for i in 0..<nv{let q=SIMD3<Int32>(Int32((P[i*3]*20000).rounded()),Int32((P[i*3+1]*20000).rounded()),Int32((P[i*3+2]*20000).rounded()));if let o=key[q]{par[f(i)]=f(o)}else{key[q]=i}}
 for t in stride(from:0,to:I.count,by:3){let a=f(Int(I[t]));par[f(Int(I[t+1]))]=a;par[f(Int(I[t+2]))]=f(a)}
 var cnt=[Int:Int]();for i in 0..<nv{cnt[f(i),default:0]+=1}
 let big=cnt.filter{$0.value>4000}.sorted{$0.value>$1.value}.map{$0.key};var T=Array(repeating:[Int](),count:big.count);let ix=Dictionary(uniqueKeysWithValues:big.enumerated().map{($1,$0)})
 for t in stride(from:0,to:I.count,by:3){if let c=ix[f(Int(I[t]))]{T[c].append(t)}}
 let im=j["images"] as! [[String:Any]],mt=(j["materials"] as! [[String:Any]])[0],pb=mt["pbrMetallicRoughness"] as! [String:Any],tx=j["textures"] as! [[String:Any]]
 func ti(_ x:Any?)->NSImage{NSImage(data:view(im[tx[(x as! [String:Any])["index"] as! Int]["source"] as! Int]["bufferView"] as! Int))!}
 return M(P:P,N:fl("NORMAL",3),U:fl("TEXCOORD_0",2),I:I,comp:T,tex:[ti(pb["baseColorTexture"]),ti(mt["normalTexture"]),ti(pb["metallicRoughnessTexture"])])}
var cache=[Int:M]()
let all=try! JSONSerialization.jsonObject(with:Data(contentsOf:URL(fileURLWithPath:A[1]))) as! [[String:Any]]
func D(_ x:Any?,_ v:Double)->Float{Float((x as? NSNumber)?.doubleValue ?? v)}
func L(_ x:Any?,_ v:[Double])->[Float]{((x as? [NSNumber])?.map{$0.doubleValue} ?? v).map{Float($0)}}
func rx(_ p:SIMD3<Float>,_ c:SIMD3<Float>,_ a:Float)->SIMD3<Float>{let q=p-c,s=sin(a),k=cos(a);return c+SIMD3(q.x,q.y*k-q.z*s,q.y*s+q.z*k)}
func rz(_ p:SIMD3<Float>,_ c:SIMD3<Float>,_ a:Float)->SIMD3<Float>{let q=p-c,s=sin(a),k=cos(a);return c+SIMD3(q.x*k-q.y*s,q.x*s+q.y*k,q.z)}
func ss(_ a:Float,_ b:Float,_ x:Float)->Float{let t=min(1,max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
let AR=(try? JSONSerialization.jsonObject(with:Data(contentsOf:URL(fileURLWithPath:"armas.json")))) as? [String:Any] ?? [:]
func arma(_ id:String,_ p:SIMD3<Float>,_ r:[Float],_ s:Float,_ pai:SCNNode){guard let L=AR[id] as? [[String:Any]] else{print("sem",id);return};let nd=SCNNode()
 for m in L{let d=["p","n","c"].map{Data(base64Encoded:m[$0] as! String)!},k=d[0].count/12;let g=SCNGeometry(sources:[(d[0],SCNGeometrySource.Semantic.vertex),(d[1],.normal),(d[2],.color)].map{SCNGeometrySource(data:$0.0,semantic:$0.1,vectorCount:k,usesFloatComponents:true,componentsPerVector:3,bytesPerComponent:4,dataOffset:0,dataStride:12)},elements:[SCNGeometryElement(indices:(0..<Int32(k)).map{$0},primitiveType:.triangles)])
  let t=SCNMaterial();t.lightingModel = .physicallyBased;t.isDoubleSided=true;t.roughness.contents=0.5;t.metalness.contents=0.35;t.shaderModifiers=[.surface:"float2 q=_surface.position.xy*700.0;float v=fract(sin(dot(floor(q),float2(12.9,78.2)))*43758.5);_surface.diffuse.rgb*=0.62+0.1*v;"];g.materials=[t];nd.addChildNode(SCNNode(geometry:g))}
 nd.scale=SCNVector3(s,s,s);nd.position=SCNVector3(p.x,p.y,p.z);nd.eulerAngles=SCNVector3(r[0] * .pi/180,r[1] * .pi/180,r[2] * .pi/180);pai.addChildNode(nd)}
let dev=MTLCreateSystemDefaultDevice(),W=Int(A[3])!,H=Int(A[4])!
for o in all{
 let s=SCNScene(),corpo=SCNNode();s.rootNode.addChildNode(corpo);s.background.contents=NSColor.clear
 for q in o["pecas"] as! [[String:Any]]{
  let k=(q["f"] as! NSNumber).intValue;if cache[k]==nil{cache[k]=load(k)};let m=cache[k]!
  let sb=L(q["raio"],[]);let T=m.comp[(q["c"] as? NSNumber)?.intValue ?? 0],y=L(q["y"],[-9,9]),sc=D(q["s"],1),t=L(q["t"],[0,0,0]),b=L(q["braco"],[]),gi=D(q["gira"],0) * .pi/180
  var ty=t[1];var lo=SIMD3<Float>(9,9,9),hi = -lo;for t in T{for e in 0..<3{let i=Int(m.I[t+e])*3,p=SIMD3(m.P[i],m.P[i+1],m.P[i+2]);lo=pointwiseMin(lo,p);hi=pointwiseMax(hi,p)}}
  if let tp=q["topo"] as? NSNumber{ty=tp.floatValue-hi.y*sc}
  let mid=(q["cent"] as? Bool ?? true) ? SIMD3<Float>((lo.x+hi.x)/2,0,(lo.z+hi.z)/2):.zero
  var map=[UInt32:Int32](),P=[Float](),N=[Float](),U=[Float](),I=[Int32]()
  let dd=L(q["dedos"],[]);var hy=[Float](repeating:0,count:2),hx=hy,hn=hy;if dd.count>1{for t0 in T{let i=Int(m.I[t0])*3,pz=m.P[i+2]-mid.z;if abs(abs(pz)-dd[0])<0.008 && m.P[i+1]>b[1]-0.27{let e=pz>0 ? 0:1;hy[e]+=m.P[i+1];hx[e]+=m.P[i]-mid.x;hn[e]+=1}};for e in 0..<2{hy[e]/=max(1,hn[e]);hx[e]/=max(1,hn[e])}}
  func dobra(_ p0:SIMD3<Float>,_ n0:SIMD3<Float>,_ low:Float)->(SIMD3<Float>,SIMD3<Float>){var p=p0,n=n0;let sg:Float=p.z>0 ? 1:-1,z=abs(p.z),w=ss(b[0]-0.035,b[0]+0.045,z)*low,an=(sg>0 ? b[2]:b[3]) * .pi/180*w,el=b[5] * .pi/180*ss(b[4]-0.03,b[4]+0.03,z)*low
    func ry(_ v:SIMD3<Float>,_ c:SIMD3<Float>)->SIMD3<Float>{let q=v-c,a=sg*el;return c+SIMD3(q.x*cos(a)+q.z*sin(a),q.y,-q.x*sin(a)+q.z*cos(a))}
    p=ry(p,SIMD3(0,b[1],sg*b[4]));n=ry(n,.zero);let c=SIMD3<Float>(0,b[1],sg*b[0]);return(rx(p,c,sg*an),rx(n,.zero,sg*an))}
  for mo in (q["maos"] as? [[String:Any]] ?? []){let e=(mo["dir"] as? Bool ?? true) ? 0:1,sg:Float=e==0 ? 1:-1,o=L(mo["desl"],[0,0,0]);let h=dobra(SIMD3(hx[e],hy[e]-0.016,sg*(dd[0]+0.012)),SIMD3(0,1,0),1).0*sc+SIMD3(t[0]+o[0],ty+o[1],t[2]+o[2]);arma(mo["id"] as! String,h,L(mo["rot"],[0,0,0]),D(mo["s"],0.56),corpo)}
  for t0 in T{let v=(0..<3).map{m.I[t0+$0]};let cy=(0..<3).map{m.P[Int(v[$0])*3+1]}.reduce(0,+)/3;if cy<y[0]||cy>y[1]{continue};if sb.count>1&&cy<sb[0]{let a=Int(v[0])*3;if m.N[a+1]>0.97||hypot(m.P[a]-mid.x,m.P[a+2]-mid.z)>sb[1]{continue}}
   for i in v{if let r=map[i]{I.append(r);continue};let g=Int(i)*3;var p=SIMD3(m.P[g],m.P[g+1],m.P[g+2])-mid,n=SIMD3(m.N[g],m.N[g+1],m.N[g+2])
    if b.count>=6{ // braco: [z do ombro, y do ombro, graus ombro esq(tela), graus dir, z do cotovelo, graus cotovelo]
     let sg:Float=p.z>0 ? 1:-1,low=ss(b[1]-0.26,b[1]-0.21,p.y)
     if dd.count>1{let e=p.z>0 ? 0:1;for (dz,f) in [(Float(0.022),Float(0.62)),(Float(0),Float(0.45))]{let w=ss(dd[0]+dz-0.006,dd[0]+dz+0.008,abs(p.z))*low;if w>0{let c=SIMD3<Float>(0,hy[e]-0.004,sg*(dd[0]+dz)),a = sg*dd[1]*f * .pi/180*w;p=rx(p,c,a);n=rx(n,.zero,a)}}}
     (p,n)=dobra(p,n,low)}
    if gi != 0{func ry(_ q:SIMD3<Float>)->SIMD3<Float>{SIMD3(q.x*cos(gi)+q.z*sin(gi),q.y,-q.x*sin(gi)+q.z*cos(gi))};p=ry(p);n=ry(n)}
    p=p*sc+SIMD3(t[0],ty,t[2]);P+=[p.x,p.y,p.z];N+=[n.x,n.y,n.z];U+=[m.U[Int(i)*2],m.U[Int(i)*2+1]];let r=Int32(map.count);map[i]=r;I.append(r)}}
  func src(_ a:[Float],_ se:SCNGeometrySource.Semantic,_ c:Int)->SCNGeometrySource{SCNGeometrySource(data:a.withUnsafeBufferPointer{Data(buffer:$0)},semantic:se,vectorCount:a.count/c,usesFloatComponents:true,componentsPerVector:c,bytesPerComponent:4,dataOffset:0,dataStride:c*4)}
  let g=SCNGeometry(sources:[src(P,.vertex,3),src(N,.normal,3),src(U,.texcoord,2)],elements:[SCNGeometryElement(indices:I,primitiveType:.triangles)])
  let mt=SCNMaterial();mt.lightingModel = .physicallyBased;mt.isDoubleSided=true;mt.diffuse.contents=m.tex[0];mt.normal.contents=m.tex[1];mt.roughness.contents=m.tex[2];mt.roughness.textureComponents = .green;mt.metalness.contents=m.tex[2];mt.metalness.textureComponents = .blue
  let h=L(q["cabelo"],[1,1,1]),pe=L(q["pele"],[1,1,1]),pa=L(q["pano"],[1,1,1]),ro=D(q["fosco"],0.25)
  mt.shaderModifiers=[.surface:"#pragma body\nfloat3 c=_surface.diffuse.rgb;float rg=c.r/max(c.g,0.002);float rb=c.r/max(c.b,0.002);float hr=smoothstep(\(h==[1,1,1] ? 90:2.9),\(h==[1,1,1] ? 99:4.0),rg);float sk=smoothstep(1.5,1.9,rg)*smoothstep(1.9,2.6,rb)*smoothstep(0.03,0.09,c.r)*(1.0-hr);float l=dot(c,float3(.35,.5,.15));c=mix(c,l*float3(\(h[0]),\(h[1]),\(h[2])),hr);c=mix(c*float3(\(pa[0]),\(pa[1]),\(pa[2])),c*float3(\(pe[0]),\(pe[1]),\(pe[2])),max(sk,hr));_surface.diffuse.rgb=c;_surface.roughness=max(_surface.roughness,\(ro));"]
  g.materials=[mt];corpo.addChildNode(SCNNode(geometry:g))}
 corpo.eulerAngles.y=CGFloat(D(o["vira"],0) * .pi/180)
 func luz(_ r:Double,_ g:Double,_ b:Double,_ i:Double,_ x:Double,_ y:Double,_ z:Double,_ so:Bool=false){let l=SCNNode();l.light=SCNLight();l.light!.type = .directional;l.light!.color=NSColor(red:r,green:g,blue:b,alpha:1);l.light!.intensity=CGFloat(i);if so{l.light!.castsShadow=true;l.light!.shadowMapSize=CGSize(width:4096,height:4096);l.light!.shadowSampleCount=16;l.light!.shadowRadius=4;l.light!.maximumShadowDistance=6;l.light!.shadowColor=NSColor(white:0,alpha:0.85)};l.position=SCNVector3(x,y,z);l.look(at:SCNVector3(0,0,0));s.rootNode.addChildNode(l)}
 luz(1,0.84,0.68,1500,2.2,1.5,2.4,true);luz(0.62,0.78,1,1900,-2.0,1.6,-2.2,true);luz(0.55,0.72,1,1100,-2.0,2.2,2.0,true)
 s.lightingEnvironment.contents=[0.10,0.10,0.30,0.05,0.14,0.14].map{NSColor(red:$0*0.95,green:$0,blue:$0*1.12,alpha:1)}.map{c->NSImage in let i=NSImage(size:NSSize(width:8,height:8));i.lockFocus();c.setFill();NSRect(x:0,y:0,width:8,height:8).fill();i.unlockFocus();return i};s.lightingEnvironment.intensity=1.5
 let c=SCNNode(),al=L(o["olha"],[0,0]),di=D(o["dist"],3);c.camera=SCNCamera();c.camera!.projectionDirection = .vertical;c.camera!.fieldOfView=CGFloat(D(o["fov"],20));c.camera!.zNear=0.05;c.camera!.zFar=20;c.position=SCNVector3(Double(di),Double(al[0]+D(o["alt"],0)),Double(al[1]));c.look(at:SCNVector3(0,Double(al[0]),Double(al[1])));s.rootNode.addChildNode(c)
 let r=SCNRenderer(device:dev,options:nil);r.scene=s;r.pointOfView=c;let p=r.snapshot(atTime:0,with:CGSize(width:W,height:H),antialiasingMode:.multisampling4X)
 try! NSBitmapImageRep(data:p.tiffRepresentation!)!.representation(using:.png,properties:[:])!.write(to:URL(fileURLWithPath:A[2]+"-"+(o["id"] as! String)+".png"))}
