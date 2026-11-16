// Imprime un HTML local a PDF tamaño carta con el WebKit de macOS, sin dependencias.
// Uso: swiftc cv/html2pdf.swift -o /tmp/html2pdf && /tmp/html2pdf "$PWD/cv/cv-es.html" design/assets/cv/CV_Jose_Tomas_Carrasco_ES.pdf
import AppKit
import WebKit

let src = URL(fileURLWithPath: CommandLine.arguments[1])
let out = URL(fileURLWithPath: CommandLine.arguments[2])
let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 816, height: 1056), styleMask: [.borderless], backing: .buffered, defer: false)
let web = WKWebView(frame: window.contentView!.bounds)
window.contentView!.addSubview(web)

final class Delegate: NSObject, WKNavigationDelegate {
  func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
    DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) {
      let info = NSPrintInfo()
      info.paperSize = NSSize(width: 612, height: 792)
      info.topMargin = 36; info.bottomMargin = 36; info.leftMargin = 42; info.rightMargin = 42
      info.horizontalPagination = .fit
      info.verticalPagination = .automatic
      info.isVerticallyCentered = false
      info.jobDisposition = .save
      info.dictionary()[NSPrintInfo.AttributeKey.jobSavingURL] = out
      let op = webView.printOperation(with: info)
      op.showsPrintPanel = false
      op.showsProgressPanel = false
      op.view?.frame = webView.bounds
      op.runModal(for: window, delegate: nil, didRun: nil, contextInfo: nil)
      DispatchQueue.main.asyncAfter(deadline: .now() + 2) { exit(0) }
    }
  }
}
let delegate = Delegate()
web.navigationDelegate = delegate
web.loadFileURL(src, allowingReadAccessTo: src.deletingLastPathComponent())
DispatchQueue.main.asyncAfter(deadline: .now() + 30) { exit(1) }
app.run()
