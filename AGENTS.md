# AGENTS.md

## Testing Principles

- The purpose of tests is to tell me two things:
  1. Will this dependency update break the site?
  2. Will this change cause other, unintended changes?
- Testing focuses on the interactive React components:
  - Exercise interactive elements like a user
  - Goal: By exercising all options and rendering all permutations, any uncovered code must be dead code safe to remove

## Development Workflow

1. **IMPORTANT**: Always create a new feature branch for new features:
   - `git checkout -b feat/feature-name` for features
   - `git checkout -b fix/bug-name` for bug fixes
   - `git checkout -b chore/task-name` for maintenance tasks
2. **IMPORTANT**: Always rebase on origin/main before pushing:
   - `git pull --rebase origin main`
3. Make changes with proper types
4. Run tests and linting
5. **IMPORTANT**: Before creating any PR, run:
   - `npm run test` - Must pass with no errors
   - `npm run lint` - Must pass with no errors
   - `npm run check` - Must pass with no errors
   - `npm run knip` - Must pass with no errors
   - `npm run format` - Must pass with no errors

   - This ensures your PR is based on the latest code

6. Create PR with descriptive title
7. Ensure all CI checks pass

## TypeScript Best Practices

- Don't use the `any` type. The linter will error on it.
- **Use TypeScript types, not JSDoc types**: When functions have TypeScript type annotations, avoid duplicate type information in JSDoc comments. Use `@param name - description` instead of `@param {Type} name - description`. Keep the descriptive text but remove type annotations in curly braces.

## Testing in WebKit (Safari's engine)

On macOS, test Safari behavior by driving the built-in WebKit from a small Swift program. It needs no Playwright, `safaridriver` or Safari settings. Chrome and Firefox can't stand in for it, so use it for CSS or interaction changes that may differ in Safari.

- Save the program outside the repo, then build it with `swiftc webkit.swift -swift-version 5 -o webkit`.
- Run `./webkit <url> <width> <height> <script.js> <out.png>` against the dev server, or a production build for CSS the minifier might change.
- The script is an async function body: use `await`, and `return` a string to print. The screenshot is taken after it finishes.
- It opens a small window on screen while it runs. Run one at a time: WebKit pauses transitions in covered windows, which gives false readings.
- Elements hidden at the current width still report computed styles, so check they're visible before trusting a value.
- This is macOS WebKit, not iOS. Things like the collapsing address bar still need a check on a phone, so say so when reporting results.

```swift
import Cocoa
import WebKit

let args = CommandLine.arguments
let frame = NSRect(x: 0, y: 0, width: Double(args[2])!, height: Double(args[3])!)
let script = try! String(contentsOfFile: args[4], encoding: .utf8)
let app = NSApplication.shared
app.setActivationPolicy(.accessory)
let window = NSWindow(
  contentRect: frame, styleMask: [.borderless], backing: .buffered, defer: false)
let config = WKWebViewConfiguration()
config.websiteDataStore = .nonPersistent()
let webView = WKWebView(frame: frame, configuration: config)
window.contentView = webView
window.orderFrontRegardless()

Task { @MainActor in
  webView.load(URLRequest(url: URL(string: args[1])!))
  repeat { try? await Task.sleep(nanoseconds: 1_000_000_000) } while webView.isLoading
  do {
    let result = try await webView.callAsyncJavaScript(
      script, arguments: [:], in: nil, contentWorld: .page)
    print(result ?? "nil")
    let image = try await webView.takeSnapshot(configuration: nil)
    let png = NSBitmapImageRep(data: image.tiffRepresentation!)!
      .representation(using: .png, properties: [:])!
    try png.write(to: URL(fileURLWithPath: args[5]))
    exit(0)
  } catch {
    print("Error: \(error)")
    exit(1)
  }
}
DispatchQueue.main.asyncAfter(deadline: .now() + 50) {
  print("Timed out")
  exit(1)
}
app.run()
```
