// Desenha o lavrado das armas: ramos em voluta com folha, cruzados por cima e por baixo. 512 x 512, emenda nas quatro bordas.
// uso: swift ferramentas/texturas/lavrado.swift assets/textures/item_lavrado.jpg
import AppKit
let N=512.0,c=CGContext(data:nil,width:512,height:512,bitsPerComponent:8,bytesPerRow:0,space:CGColorSpaceCreateDeviceGray(),bitmapInfo:0)!
c.setFillColor(gray:0.16,alpha:1);c.fill(CGRect(x:0,y:0,width:N,height:N))
var s:UInt64=20270102;func r(_ a:Double,_ b:Double)->Double{s=s&*6364136223846793005&+1442695040888963407;return a+(b-a)*Double(s>>33)/Double(UInt64(1)<<31)}
// perfil redondo: do largo e escuro ao fino e claro
func ramo(_ P:[CGPoint],_ w:Double){for dx in [-N,0,N]{for dy in [-N,0,N]{
 let q=P.map{CGPoint(x:$0.x+dx,y:$0.y+dy)};if !q.contains(where:{$0.x > -40&&$0.x<N+40&&$0.y > -40&&$0.y<N+40}){continue}
 c.setLineJoin(.round);c.setLineCap(.round)
 func passa(_ k:Double,_ g:Double){let n=q.count;var i=0;while i<n-1{let f=min(n-1,i+6),t=Double(i)/Double(n);c.setLineWidth(max(0.8,(w*(1-0.62*t))*k));c.setStrokeColor(gray:g,alpha:1);c.beginPath();c.move(to:q[i]);for j in i...f{c.addLine(to:q[j])};c.strokePath();i=f}}
 passa(1.75,0.05);for k in 0..<9{let u=Double(k)/8;passa(1-0.9*u,0.34+0.58*sqrt(1-(1-u)*(1-u)))}}}}
func voluta(_ x:Double,_ y:Double,_ R:Double,_ a0:Double,_ d:Double,_ w:Double){
 var P:[CGPoint]=[];let voltas=1.55*2*Double.pi
 // haste que chega à voluta
 let ex=x+cos(a0)*R,ey=y+sin(a0)*R,tx=sin(a0)*d,ty = -cos(a0)*d
 for k in stride(from:1.0,to:0.0,by:-0.05){P.append(CGPoint(x:ex+tx*k*R*1.5+cos(a0)*k*k*R*0.5,y:ey+ty*k*R*1.5+sin(a0)*k*k*R*0.5))}
 for k in 0...70{let t=Double(k)/70,q=a0+d*voltas*t,R2=R*pow(1-t,0.85)+w*0.5;P.append(CGPoint(x:x+cos(q)*R2,y:y+sin(q)*R2))}
 // folhas na parte de fora
 for f in [0.10,0.27,0.44]{let q=a0+d*voltas*f,R2=R*pow(1-f,0.85),bx=x+cos(q)*R2,by=y+sin(q)*R2,g=q+d*0.95;var L:[CGPoint]=[];for k in 0...12{let t=Double(k)/12;L.append(CGPoint(x:bx+cos(g+d*t*0.7)*R*0.62*t,y:by+sin(g+d*t*0.7)*R*0.62*t))};ramo(L,w*0.95)}
 ramo(P,w);ramo([CGPoint(x:x,y:y),CGPoint(x:x+0.5,y:y)],w*1.15)}
let G=5,pas=N/Double(G)
for j in 0..<G{for i in 0..<G{let d:Double=(i+j)%2==0 ? 1 : -1;voluta((Double(i)+0.5+r(-0.10,0.10))*pas,(Double(j)+0.5+r(-0.10,0.10)+(i%2==0 ? 0 : 0.5))*pas,pas*r(0.36,0.43),r(0,6.28),d,11.5)}}
let im=NSBitmapImageRep(cgImage:c.makeImage()!)
try! im.representation(using:.jpeg,properties:[.compressionFactor:0.82])!.write(to:URL(fileURLWithPath:CommandLine.arguments[1]))
