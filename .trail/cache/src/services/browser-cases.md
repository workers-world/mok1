# src/services/browser-cases.ts

- BrowserCaseId · type · L7-L7 — type BrowserCaseId = 'markdown-example' | 'markdown-hn' | 'pdf-html' | 'screenshot-example';
- isBrowserCaseId · function · L16-L18 — function isBrowserCaseId(raw: string): raw is BrowserCaseId
- BrowserCaseOutcome · interface · L20-L29 — interface BrowserCaseOutcome
- summarize · function · L31-L39 — function summarize(result: BrowserActionResult): BrowserCaseOutcome['summary']
- passCheck · function · L41-L67 — function passCheck(result: BrowserActionResult): boolean
- runBrowserCase · function · L69-L122 — async function runBrowserCase(env: Env, id: BrowserCaseId): Promise<BrowserCaseOutcome>
