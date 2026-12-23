import AVFoundation
import AppKit
let a=CommandLine.arguments;let g=AVAssetImageGenerator(asset:AVURLAsset(url:URL(fileURLWithPath:a[1])));g.requestedTimeToleranceBefore = .zero;g.requestedTimeToleranceAfter = .zero
let i=try! g.copyCGImage(at:CMTime(seconds:Double(a[3])!,preferredTimescale:600),actualTime:nil)
try! NSBitmapImageRep(cgImage:i).representation(using:.jpeg,properties:[.compressionFactor:0.82])!.write(to:URL(fileURLWithPath:a[2]))
