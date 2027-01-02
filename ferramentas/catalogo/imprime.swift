// Imprime o catálogo em PDF sem abrir o jogo: uma página A4 por .pg da página montada por monta.py.
// uso: swiftc -O imprime.swift -o imprime && ./imprime cat.html saida.pdf
import Cocoa
import WebKit
import PDFKit
let a = CommandLine.arguments, html = URL(fileURLWithPath: a[1]), sai = URL(fileURLWithPath: a[2])
let app = NSApplication.shared; app.setActivationPolicy(.prohibited)
final class P: NSObject, WKNavigationDelegate {
  let w = WKWebView(frame: NSRect(x: 0, y: 0, width: 794, height: 1123))
  func webView(_ v: WKWebView, didFinish n: WKNavigation!) { Task { @MainActor in
    do {
      let r = try await v.callAsyncJavaScript("const r=await pagina();await Promise.all([...document.images].map(i=>i.decode().catch(()=>0)));return r", arguments: [:], in: nil, contentWorld: .page); print(r ?? "")
      let q = try await v.callAsyncJavaScript("return [...document.querySelectorAll('.pg')].map(p=>{const b=p.getBoundingClientRect();return [b.left+scrollX,b.top+scrollY,b.width,b.height]})", arguments: [:], in: nil, contentWorld: .page) as! [[Double]]
      let doc = PDFDocument()
      for (i, b) in q.enumerated() { let c = WKPDFConfiguration(); c.rect = CGRect(x: b[0], y: b[1], width: b[2], height: b[3])
        let d = try await v.pdf(configuration: c); if let p = PDFDocument(data: d)?.page(at: 0) { p.setBounds(p.bounds(for: .mediaBox), for: .cropBox); doc.insert(p, at: i) } }
      doc.documentAttributes = [PDFDocumentAttribute.titleAttribute: "Barathrum: catálogo de itens"]
      print("paginas", doc.pageCount, "gravou", doc.write(to: sai)); exit(0)
    } catch { print("ERRO", error); exit(1) } } }
}
let p = P(); p.w.navigationDelegate = p; p.w.loadFileURL(html, allowingReadAccessTo: html.deletingLastPathComponent())
DispatchQueue.main.asyncAfter(deadline: .now() + 100) { print("ERRO tempo"); exit(1) }
app.run()
