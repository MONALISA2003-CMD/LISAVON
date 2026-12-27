import { chromium } from "@playwright/test";

const base = process.env.RELEASE_BASE_URL || "http://localhost:3000";
const browser = await chromium.launch();
const results = [];
try {
  for (let i = 0; i < 3; i++) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false, latency: 150, downloadThroughput: 200_000, uploadThroughput: 93_750
    });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await page.addInitScript(() => {
      const state = { lcp: 0, cls: 0 };
      Object.assign(window, { __quality: state });
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) state.lcp = entry.startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
      let start = 0, last = 0, session = 0;
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          const shift = entry;
          if (shift.hadRecentInput) continue;
          if (!start || shift.startTime - last > 1000 || shift.startTime - start > 5000) {
            start = shift.startTime; session = 0;
          }
          last = shift.startTime; session += shift.value; state.cls = Math.max(state.cls, session);
        }
      }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto(base, { waitUntil: "load", timeout: 60_000 });
    await page.waitForTimeout(1500);
    results.push(await page.evaluate(() => {
      const state = window.__quality;
      const nav = performance.getEntriesByType("navigation")[0];
      return { lcpMs: Math.round(state.lcp), cls: Number(state.cls.toFixed(3)), ttfbMs: Math.round(nav.responseStart) };
    }));
    await context.close();
  }
} finally { await browser.close(); }
const median = key => [...results].map(r => r[key]).sort((a, b) => a - b)[1];
console.log(JSON.stringify({ conditions: "390x844, CPU 4x, 150ms latency, 1.6Mbps down, cold browser", results,
  median: { lcpMs: median("lcpMs"), cls: median("cls"), ttfbMs: median("ttfbMs") },
  note: "Lab measurements do not establish field Core Web Vitals or INP." }, null, 2));
if (process.argv.includes("--enforce") && (median("lcpMs") > 2500 || median("cls") > 0.1 || !median("lcpMs"))) process.exitCode = 1;
