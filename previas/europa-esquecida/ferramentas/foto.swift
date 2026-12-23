// Abre uma página da prévia numa janela web do sistema, espera window.PRONTO, roda um JavaScript e imprime a resposta.
// swiftc -O foto.swift -o foto ; ./foto "http://localhost:8947/previas/europa-esquecida/index.html?l=torre" "todas()"
import Cocoa
import WebKit
setvbuf(stdout, nil, _IONBF, 0)
let A = CommandLine.arguments, app = NSApplication.shared
app.setActivationPolicy(.accessory)
let conf = WKWebViewConfiguration()
conf.websiteDataStore = .nonPersistent()
let win = NSWindow(contentRect: NSRect(x: 60, y: 60, width: 960, height: 540), styleMask: [.titled], backing: .buffered, defer: false)
let web = WKWebView(frame: win.contentView!.bounds, configuration: conf)
win.contentView!.addSubview(web); win.orderBack(nil)
web.load(URLRequest(url: URL(string: A[1])!, cachePolicy: .reloadIgnoringLocalCacheData))
func js(_ s: String) async -> String {
  do { let r = try await web.callAsyncJavaScript(s, arguments: [:], in: nil, contentWorld: .page); return r.map { "\($0)" } ?? "nada" } catch { return "ERRO \((error as NSError).userInfo["WKJavaScriptExceptionMessage"] ?? error)" }
}
Task { @MainActor in
  let t0 = Date()
  while Date().timeIntervalSince(t0) < 80 {
    try? await Task.sleep(nanoseconds: 200_000_000)
    if await js("return (window.PRONTO||window.FIM||window.ERRO||(window.ERROS&&ERROS.length))?'1':'0'") == "1" { break }
  }
  print("pronto em \(Int(Date().timeIntervalSince(t0) * 1000)) ms; erros:", await js("return JSON.stringify(window.ERROS||[window.ERRO||0])"), "info:", await js("return JSON.stringify(window.INFO||window.CONFERE||0)"))
  if A.count > 2 { print(await js("return JSON.stringify(await (\(A[2])))"), "erros:", await js("return JSON.stringify(window.ERROS||[])")) }
  exit(0)
}
app.run()
