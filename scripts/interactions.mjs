import { chromium } from 'playwright-core';

const BASE = process.env.PREVIEW_URL || 'http://127.0.0.1:4321';
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--disable-dev-shm-usage'],
});

const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} | ${name}${detail ? ' — ' + detail : ''}`);
};

// Desktop dropdown & FAQ & back-to-top
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  const trigger = page.locator('.nav-trigger').first();
  await trigger.click();
  check('Desktop dropdown opens on click', await trigger.getAttribute('aria-expanded') === 'true');
  check('Dropdown reveals 5 solution links', await page.locator('.dropdown-link').count() === 5);
  await page.keyboard.press('Escape');
  check('Dropdown closes on Escape', await trigger.getAttribute('aria-expanded') === 'false');

  await page.goto(`${BASE}/solutions`, { waitUntil: 'networkidle' });
  const faq = page.locator('.faq-trigger').nth(1);
  await faq.click();
  check('FAQ accordion toggles panel', await faq.getAttribute('aria-expanded') === 'true');

  await page.evaluate(() => window.scrollTo(0, 1200));
  await page.waitForTimeout(150);
  check('Back-to-top appears after scroll', await page.locator('#back-to-top').evaluate((el) => el.classList.contains('is-visible')));
  await page.locator('#back-to-top').click();
  await page.waitForTimeout(700);
  check('Back-to-top scrolls to top', await page.evaluate(() => window.scrollY < 30));
  await ctx.close();
}

// Mobile navigation
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  const toggle = page.locator('#mobile-menu-toggle');
  await toggle.click();
  check('Mobile menu opens', await toggle.getAttribute('aria-expanded') === 'true' && await page.locator('#mobile-nav').isVisible());
  await page.locator('.mobile-sublink').first().click();
  await page.waitForLoadState('networkidle');
  check('Mobile menu link navigates', page.url().includes('/solutions/ai-automation'));
  await ctx.close();
}

// Insights filters, search, load more
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/insights`, { waitUntil: 'networkidle' });
  const visible = () => page.locator('.article-item:visible').count();
  check('Insights initial load shows 3 articles', await visible() === 3, `got ${await visible()}`);
  await page.locator('#load-more').click();
  check('Load more reveals remaining articles', await visible() === 5, `got ${await visible()}`);
  await page.locator('.filter-btn[data-category="Data Intelligence"]').click();
  check('Category filter narrows results', await visible() === 1, `got ${await visible()}`);
  await page.locator('.filter-btn[data-category="All"]').click();
  await page.locator('#insight-search').fill('agents');
  check('Search narrows results', await visible() === 1, `got ${await visible()}`);
  await ctx.close();
}

// Contact form validation + honest pending state
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/contact`, { waitUntil: 'networkidle' });
  await page.locator('#submit-btn').click();
  check('Empty submit shows validation errors', await page.locator('.field-error:not(:empty)').count() >= 6);
  await page.locator('#fullName').fill('Jane Doe');
  await page.locator('#businessEmail').fill('invalid-email');
  await page.locator('#companyName').fill('Acme Corp');
  await page.locator('#industry').selectOption('Technology & SaaS');
  await page.locator('#areaOfInterest').selectOption('AI Workflow Automation');
  await page.locator('#message').fill('We would like to explore workflow automation options.');
  await page.locator('#consent').check();
  await page.locator('#submit-btn').click();
  check('Invalid email rejected', (await page.locator('#err-businessEmail').textContent()).includes('valid business email'));
  await page.locator('#businessEmail').fill('jane@acme.com');
  await page.locator('#submit-btn').click();
  const status = await page.locator('#form-status').textContent();
  check('Valid submit reports integration pending honestly', status.includes('Integration pending') && !status.includes('successfully'), status.slice(0, 80));
  await ctx.close();
}

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\nInteraction checks: ${results.length - failed.length}/${results.length} passed`);
if (failed.length) process.exit(1);
