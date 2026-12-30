import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.PREVIEW_URL || 'http://127.0.0.1:4321';
const OUT = process.env.SHOT_DIR || path.resolve('artifacts/screenshots');
fs.mkdirSync(OUT, { recursive: true });

const viewports = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'tablet-1024', width: 1024, height: 768 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-375', width: 375, height: 812 },
];

const routes = (process.env.ROUTES || '/').split(',').map((s) => s.trim()).filter(Boolean);
const fullPage = process.env.FULL_PAGE !== 'false';
const onlyViewport = process.env.ONLY_VIEWPORT || '';

const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--disable-dev-shm-usage'],
});

const report = [];
for (const route of routes) {
  for (const vp of viewports) {
    if (onlyViewport && vp.name !== onlyViewport) continue;
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(String(e)));
    const url = new URL(route, BASE).href;
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 25000 });
    await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
    await page.evaluate(async () => {
      // Force reveal elements visible for full-page screenshot inspection
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
      if (document.fonts?.ready) await document.fonts.ready;
    });
    await page.waitForTimeout(150);

    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      documentHeight: document.documentElement.scrollHeight,
      brokenImages: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src),
      badLinks: [...document.querySelectorAll('a[href]')]
        .map((a) => a.getAttribute('href'))
        .filter((h) => !h || h === '#' || h === ''),
      fontHeading: getComputedStyle(document.querySelector('h1') || document.querySelector('h2') || document.body).fontFamily,
      fontBody: getComputedStyle(document.body).fontFamily,
      h1Size: document.querySelector('h1') ? getComputedStyle(document.querySelector('h1')).fontSize : null,
      bodySize: getComputedStyle(document.body).fontSize,
      sectionCount: document.querySelectorAll('main section').length,
    }));
    const overflow = metrics.scrollWidth > metrics.clientWidth + 1;
    const safeName = route === '/' ? 'home' : route.replace(/^\/+|\/+$/g, '').replace(/[^a-zA-Z0-9]+/g, '-');
    const file = path.join(OUT, `${safeName}-${vp.name}.jpg`);
    if (process.env.SKIP_SHOT !== 'true') {
      await page.screenshot({ path: file, fullPage, type: 'jpeg', quality: 82, animations: 'disabled', timeout: 45000 });
    }
    report.push({ route, viewport: vp.name, overflow, overflowPx: metrics.scrollWidth - metrics.clientWidth, errors, ...metrics, file });
    await ctx.close();
  }
}

console.log(JSON.stringify(report, null, 2));
await browser.close();
