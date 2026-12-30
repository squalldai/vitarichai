import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.PREVIEW_URL || 'http://127.0.0.1:4321';
const ROUTE = process.env.ROUTE || '/';
const OUT = process.env.SHOT_DIR || path.resolve('artifacts/sections');
fs.mkdirSync(OUT, { recursive: true });

const width = Number(process.env.WIDTH || 1440);
const height = Number(process.env.HEIGHT || 900);
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--disable-dev-shm-usage'],
});
const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
await page.goto(new URL(ROUTE, BASE).href, { waitUntil: 'networkidle' });
await page.evaluate(async () => {
  document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
  if (document.fonts?.ready) await document.fonts.ready;
});
await page.waitForTimeout(150);
const sections = page.locator('main > section');
const count = await sections.count();
const safeName = ROUTE === '/' ? 'home' : ROUTE.replace(/^\/+|\/+$/g, '').replace(/[^a-zA-Z0-9]+/g, '-');
for (let i = 0; i < count; i++) {
  const file = path.join(OUT, `${safeName}-${width}-s${i + 1}.jpg`);
  await sections.nth(i).screenshot({ path: file, type: 'jpeg', quality: 88 });
  const box = await sections.nth(i).boundingBox();
  console.log(`${i + 1}: ${Math.round(box.height)}px -> ${file}`);
}
await browser.close();
