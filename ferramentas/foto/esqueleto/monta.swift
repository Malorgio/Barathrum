// swiftc -O monta.swift -o monta && ./monta saida.mp4 prefixo pastaAntes [pastaDepois]
// Cada folha prefixo-NN.jpg traz 12 quadros (4 x 3). Com duas pastas, o filme mostra antes à esquerda e depois à direita.
import AVFoundation
import AppKit
let a = CommandLine.arguments
guard a.count > 3 else { print("uso: monta saida.mp4 prefixo pastaAntes [pastaDepois]"); exit(1) }
let pastas = Array(a[3...]), fm = FileManager.default
func quadros(_ p: String) -> [CGImage] {
  let fs = ((try? fm.contentsOfDirectory(atPath: p)) ?? []).filter { $0.hasPrefix(a[2] + "-") && $0.hasSuffix(".jpg") }.sorted()
  return fs.flatMap { f -> [CGImage] in
    guard let s = CGImageSourceCreateWithURL(URL(fileURLWithPath: p + "/" + f) as CFURL, nil), let im = CGImageSourceCreateImageAtIndex(s, 0, nil) else { return [] }
    let larg = im.width, alt = min(im.height, larg * 1200 / 1920), topo = max(0, (im.height - alt) / 2), w = larg / 4, h = alt / 3
    return (0..<12).compactMap { im.cropping(to: CGRect(x: ($0 % 4) * w, y: topo + ($0 / 4) * h, width: w, height: h)) } }
}
let L = pastas.map(quadros), n = L.map { $0.count }.min() ?? 0
guard n > 0 else { print("sem quadros"); exit(1) }
let H = 720, W1 = (L[0][0].width * H / L[0][0].height) / 2 * 2, W = W1 * L.count
let u = URL(fileURLWithPath: a[1]); try? fm.removeItem(at: u)
let wr = try AVAssetWriter(outputURL: u, fileType: .mp4)
let inp = AVAssetWriterInput(mediaType: .video, outputSettings: [AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: W, AVVideoHeightKey: H])
let ad = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: inp, sourcePixelBufferAttributes: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32ARGB, kCVPixelBufferWidthKey as String: W, kCVPixelBufferHeightKey as String: H])
wr.add(inp); wr.startWriting(); wr.startSession(atSourceTime: .zero)
for i in 0..<n {
  while !inp.isReadyForMoreMediaData { usleep(2000) }
  var pb: CVPixelBuffer?; CVPixelBufferPoolCreatePixelBuffer(nil, ad.pixelBufferPool!, &pb); let b = pb!
  CVPixelBufferLockBaseAddress(b, [])
  let c = CGContext(data: CVPixelBufferGetBaseAddress(b), width: W, height: H, bitsPerComponent: 8, bytesPerRow: CVPixelBufferGetBytesPerRow(b), space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.noneSkipFirst.rawValue)!
  c.interpolationQuality = .high
  for (k, q) in L.enumerated() {
    c.draw(q[i], in: CGRect(x: k * W1, y: 0, width: W1, height: H))
    if L.count > 1 {
      NSGraphicsContext.saveGraphicsState(); NSGraphicsContext.current = NSGraphicsContext(cgContext: c, flipped: false)
      (k == 0 ? "antes" : "depois" as NSString).draw(at: NSPoint(x: k * W1 + 14, y: H - 40), withAttributes: [.font: NSFont.systemFont(ofSize: 24), .foregroundColor: NSColor.white]); NSGraphicsContext.restoreGraphicsState()
    }
  }
  CVPixelBufferUnlockBaseAddress(b, []); ad.append(b, withPresentationTime: CMTime(value: CMTimeValue(i), timescale: 15))
}
inp.markAsFinished(); let s = DispatchSemaphore(value: 0); wr.finishWriting { s.signal() }; s.wait()
print(wr.status == .completed ? "feito: \(n) quadros, \(W)x\(H)" : "erro: \(String(describing: wr.error))")
