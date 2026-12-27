// Faz de um ícone outro, da mesma família: a erva seca sai da fresca, de cabeça para baixo e parda; o antídoto muda a cor do vidro.
// uso: swift variante.swift <entrada.png> <saida.png> <matiz em graus> <saturação> <luz> <vira 0|1> [r g b força]   (r g b de 0 a 1: tinge)
import Foundation
import CoreImage
import CoreImage.CIFilterBuiltins
let A=CommandLine.arguments,n={(i:Int)->Double in A.count>i ? Double(A[i])!:0}
var i=CIImage(contentsOf:URL(fileURLWithPath:A[1]))!;let q=i.extent
let h=CIFilter.hueAdjust();h.inputImage=i;h.angle=Float(n(3) * .pi/180);i=h.outputImage!
let c=CIFilter.colorControls();c.inputImage=i;c.saturation=Float(n(4));c.brightness=0;c.contrast=1;i=c.outputImage!
let t=n(10),m=CIFilter.colorMatrix();m.inputImage=i;func v(_ k:Int)->CGFloat{CGFloat(n(5)*((1-t)+t*n(7+k)*1.7))}
m.rVector=CIVector(x:v(0),y:0,z:0,w:0);m.gVector=CIVector(x:0,y:v(1),z:0,w:0);m.bVector=CIVector(x:0,y:0,z:v(2),w:0);i=m.outputImage!
if n(6)>0{i=i.transformed(by:CGAffineTransform(translationX:q.width,y:q.height).rotated(by:.pi))}
let x=CIContext(),s=CGColorSpace(name:CGColorSpace.sRGB)!
try! x.writePNGRepresentation(of:i.cropped(to:q),to:URL(fileURLWithPath:A[2]),format:.RGBA8,colorSpace:s)
