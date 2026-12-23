// cores.swift lago.mp4: cor média do céu atrás do logo e do quadro inteiro, a cada 2 s do laço. Sai pronta para CENAS, em src/v8/89ka-brasa.js.
import AVFoundation
import AppKit
let a=AVURLAsset(url:URL(fileURLWithPath:CommandLine.arguments[1])),g=AVAssetImageGenerator(asset:a);g.requestedTimeToleranceBefore = .zero;g.requestedTimeToleranceAfter = .zero;g.maximumSize=CGSize(width:192,height:108)
let d=CMTimeGetSeconds(a.duration);var L=[String]();var t=0.0
func media(_ c:CGImage,_ r:CGRect)->[Int]{let k=c.cropping(to:r)!;let w=k.width,h=k.height;var b=[UInt8](repeating:0,count:w*h*4);let x=CGContext(data:&b,width:w,height:h,bitsPerComponent:8,bytesPerRow:w*4,space:CGColorSpace(name:CGColorSpace.sRGB)!,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!;x.draw(k,in:CGRect(x:0,y:0,width:w,height:h));var s=[0,0,0];for i in 0..<w*h{for j in 0..<3{s[j]+=Int(b[i*4+j])}};return s.map{$0/(w*h)}}
while t<d{let c=try! g.copyCGImage(at:CMTime(seconds:t,preferredTimescale:600),actualTime:nil);let m=media(c,CGRect(x:13,y:10,width:90,height:18)),q=media(c,CGRect(x:0,y:0,width:192,height:108));L.append("[\(m[0]),\(m[1]),\(m[2]),\(q[0]),\(q[1]),\(q[2])]");t+=2}
print(d,L.joined(separator:","))
