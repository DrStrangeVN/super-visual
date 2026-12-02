// language: Swift, file: svg2png.swift, target: macOS (Apple WebKit headless SVG rasterizer)
import Cocoa
import WebKit

final class SVGRenderer: NSObject, WKNavigationDelegate {
    let webView: WKWebView
    let jobs: [(svgPath: String, pngPath: String, size: Int)]
    var idx = 0

    init(jobs: [(String, String, Int)]) {
        self.jobs = jobs
        let config = WKWebViewConfiguration()
        self.webView = WKWebView(frame: NSRect(x: 0, y: 0, width: 1024, height: 1024), configuration: config)
        self.webView.setValue(false, forKey: "drawsBackground")
        super.init()
        self.webView.navigationDelegate = self
    }

    func start() {
        runNext()
    }

    func runNext() {
        if idx >= jobs.count {
            NSApp.terminate(nil)
            return
        }
        let job = jobs[idx]
        let sz = CGFloat(job.size)
        webView.frame = NSRect(x: 0, y: 0, width: sz, height: sz)
        guard let svgData = try? String(contentsOfFile: job.svgPath, encoding: .utf8) else {
            fputs("ERR reading \(job.svgPath)\n", stderr)
            exit(2)
        }
        let html = """
        <!DOCTYPE html>
        <html><head><meta charset="utf-8"><style>
        html, body { margin:0; padding:0; width:\(job.size)px; height:\(job.size)px; background:transparent; overflow:hidden; }
        svg { display:block; width:\(job.size)px; height:\(job.size)px; }
        </style></head><body>\(svgData)</body></html>
        """
        webView.loadHTMLString(html, baseURL: nil)
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        let job = jobs[idx]
        let sz = CGFloat(job.size)
        let snapCfg = WKSnapshotConfiguration()
        snapCfg.rect = CGRect(x: 0, y: 0, width: sz, height: sz)
        snapCfg.snapshotWidth = NSNumber(value: job.size)
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.04) {
            webView.takeSnapshot(with: snapCfg) { image, error in
                if let error = error {
                    fputs("ERR snapshot \(job.svgPath): \(error)\n", stderr)
                    exit(3)
                }
                guard let image = image else {
                    fputs("ERR empty image \(job.svgPath)\n", stderr)
                    exit(4)
                }
                guard let targetRep = NSBitmapImageRep(
                    bitmapDataPlanes: nil,
                    pixelsWide: job.size,
                    pixelsHigh: job.size,
                    bitsPerSample: 8,
                    samplesPerPixel: 4,
                    hasAlpha: true,
                    isPlanar: false,
                    colorSpaceName: .deviceRGB,
                    bytesPerRow: 0,
                    bitsPerPixel: 0
                ) else {
                    fputs("ERR targetRep \(job.svgPath)\n", stderr)
                    exit(4)
                }
                targetRep.size = NSSize(width: job.size, height: job.size)
                NSGraphicsContext.saveGraphicsState()
                if let ctx = NSGraphicsContext(bitmapImageRep: targetRep) {
                    ctx.imageInterpolation = .high
                    NSGraphicsContext.current = ctx
                    image.draw(
                        in: NSRect(x: 0, y: 0, width: job.size, height: job.size),
                        from: .zero,
                        operation: .copy,
                        fraction: 1.0
                    )
                }
                NSGraphicsContext.restoreGraphicsState()
                guard let png = targetRep.representation(using: .png, properties: [:]) else {
                    fputs("ERR png encode \(job.svgPath)\n", stderr)
                    exit(5)
                }
                do {
                    try png.write(to: URL(fileURLWithPath: job.pngPath))
                } catch {
                    fputs("ERR write \(job.pngPath): \(error)\n", stderr)
                    exit(6)
                }
                self.idx += 1
                self.runNext()
            }
        }
    }
}

let args = Array(CommandLine.arguments.dropFirst())
if args.isEmpty {
    fputs("Usage: svg2png <manifest.tsv>\n", stderr)
    exit(1)
}
let lines = try String(contentsOfFile: args[0], encoding: .utf8).split(separator: "\n")
var jobs: [(String, String, Int)] = []
for line in lines {
    let parts = line.split(separator: "\t")
    if parts.count >= 3, let sz = Int(parts[2]) {
        jobs.append((String(parts[0]), String(parts[1]), sz))
    }
}
if jobs.isEmpty { exit(0) }
let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let renderer = SVGRenderer(jobs: jobs)
renderer.start()
app.run()
