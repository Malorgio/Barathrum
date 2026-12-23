// cinza.swift ler img saida.raw | comparar logo.svg original.jpg sobra.png: tons de cinza crus (l, a, bytes), e a conferência do vetor contra o original
import AppKit
let A=CommandLine.arguments,q=CGRect(x:100,y:190,width:1144,height:330)
func cinza(_ w:Int,_ h:Int,_ f:(CGContext)->Void)->[UInt8]{var b=[UInt8](repeating:0,count:w*h);let x=CGContext(data:&b,width:w,height:h,bitsPerComponent:8,bytesPerRow:w,space:CGColorSpace(name:CGColorSpace.linearGray)!,bitmapInfo:0)!;f(x);return b}
// lê o canal verde direto, sem conversão de cor
func verde(_ p:String)->([UInt8],Int,Int){let c=NSBitmapImageRep(data:try! Data(contentsOf:URL(fileURLWithPath:p)))!.cgImage!,w=c.width,h=c.height;var b=[UInt8](repeating:0,count:w*h*4);CGContext(data:&b,width:w,height:h,bitsPerComponent:8,bytesPerRow:w*4,space:c.colorSpace!,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!.draw(c,in:CGRect(x:0,y:0,width:w,height:h));return((0..<w*h).map{b[$0*4+1]},w,h)}
if A[1]=="ler"{let(b,w,h)=verde(A[2]);var d=Data();for v in[w,h]{withUnsafeBytes(of:UInt32(v).littleEndian){d.append(contentsOf:$0)}};d.append(contentsOf:b);try! d.write(to:URL(fileURLWithPath:A[3]))}
else{let(o,w,_)=verde(A[3]),W=1144,H=330,im=NSImage(contentsOfFile:A[2])!;var b=[UInt8](repeating:0,count:W*H*4)
 let x=CGContext(data:&b,width:W,height:H,bitsPerComponent:8,bytesPerRow:W*4,space:CGColorSpaceCreateDeviceRGB(),bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!;NSGraphicsContext.current=NSGraphicsContext(cgContext:x,flipped:false);im.draw(in:NSRect(x:0,y:0,width:W,height:H))
 var s=0.0,area=0.0,fora=0,ar=0.0;var out=[UInt8](repeating:255,count:W*H*4)
 for y in 0..<H{for i in 0..<W{let v=Double(b[(y*W+i)*4+3])/255,r=min(1,Double(o[(y+190)*w+i+100])/239);s+=abs(v-r);area+=r;ar+=v;if abs(v-r)>0.5{fora+=1};let k=(y*W+i)*4;out[k]=UInt8(r*255);out[k+1]=UInt8(v*255);out[k+2]=UInt8(v*255)}}
 print(String(format:"area original %.0f px, vetor %.0f px, diferença somada %.2f%%, pontos errados por mais de meio pixel: %d",area,ar,s/area*100,fora))
 let r=NSBitmapImageRep(cgImage:CGContext(data:&out,width:W,height:H,bitsPerComponent:8,bytesPerRow:W*4,space:CGColorSpaceCreateDeviceRGB(),bitmapInfo:CGImageAlphaInfo.noneSkipLast.rawValue)!.makeImage()!);try! r.representation(using:.png,properties:[:])!.write(to:URL(fileURLWithPath:A[4]))}
