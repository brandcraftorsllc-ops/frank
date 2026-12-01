// Captures full-page + section + interaction screenshots with Playwright.
// Usage: node scripts/capture-screens.mjs <url> <outDir> [full|interactions]   (needs: npm i -D playwright)
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
const base = process.argv[2];
const out = process.argv[3];
const only = process.argv[4]; // optional: "full" | "interactions"
fs.mkdirSync(out, { recursive: true });
const vps = { desktop: 1440, laptop: 1024, tablet: 768, mobile: 390 };
const browser = await chromium.launch();

async function settle(page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 500) { await page.evaluate(y => window.scrollTo(0, y), y); await page.waitForTimeout(90); }
  await page.waitForTimeout(800);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1200);
}

if (!only || only === 'full') {
  for (const [name, w] of Object.entries(vps)) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'no-preference' });
    const page = await ctx.newPage();
    const errs = [];
    page.on('console', m => m.type() === 'error' && errs.push(m.text()));
    page.on('requestfailed', r => errs.push('FAILED ' + r.url()));
    await page.goto(base, { waitUntil: 'networkidle', timeout: 60000 });
    await settle(page);
    await page.screenshot({ path: path.join(out, `${name}-full.png`), fullPage: true });
    // viewport-sized shots at key anchors
    for (const id of ['top', 'drop', 'mercado', 'only-one', 'artists', 'roots', 'find-us', 'familia', 'contact']) {
      const y = await page.evaluate(id => { const el = document.getElementById(id); return el ? el.getBoundingClientRect().top + window.scrollY : null; }, id);
      if (y == null) continue;
      await page.evaluate(y => window.scrollTo(0, y), y);
      await page.waitForTimeout(900);
      await page.screenshot({ path: path.join(out, `${name}-${id}.png`) });
    }
    fs.writeFileSync(path.join(out, `${name}-dom.html`), await page.content());
    fs.writeFileSync(path.join(out, `${name}-errors.txt`), errs.join('\n'));
    console.log(name, 'height', await page.evaluate(() => document.documentElement.scrollHeight), 'errors', errs.length);
    await ctx.close();
  }
}

if (!only || only === 'interactions') {
  for (const [name, w] of [['desktop', 1440], ['mobile', 390]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(base, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(1500);
    const shot = async n => { await page.waitForTimeout(900); await page.screenshot({ path: path.join(out, `${name}-ix-${n}.png`) }); };
    const esc = async () => { await page.keyboard.press('Escape'); await page.waitForTimeout(400); };
    // search
    await page.click('button[aria-label="Search the mercado"]'); await shot('search');
    await page.keyboard.type('tile'); await shot('search-typed');
    await page.click('button[aria-label="Close search"]', { position: { x: 5, y: 5 } }); await page.waitForTimeout(400);
    if (name === 'mobile') {
      await page.click('button[aria-label="Menu"]'); await shot('menu');
      await page.click('button[aria-label="Menu"]'); await page.waitForTimeout(300);
    }
    // quick view
    await page.locator('#drop button:has-text("Quick View")').first().click(); await shot('quickview');
    await page.click('button[aria-label="Close quick view"]', { position: { x: 5, y: 5 } }); await page.waitForTimeout(400);
    // add to bag
    await page.locator('#drop button:has-text("Add to Bolsa")').first().click(); await shot('cart');
    await page.locator('button:has-text("Checkout")').click(); await shot('checkout');
    await page.locator('button:has-text("Place order")').click(); await shot('checkout-errors');
    await page.click('button[aria-label="Close bag"]'); await page.waitForTimeout(600);
    // empty cart again via localStorage
    // saved
    if (name === 'desktop') {
      await page.locator('#drop button[aria-label="Save this piece"]').first().click();
      await page.click('button[aria-label="Saved pieces"]'); await shot('saved');
      await page.click('button[aria-label="Close saved"]'); await page.waitForTimeout(600);
    }
    // artist drawer
    await page.locator('#artists button').first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await page.locator('#artists button').first().click(); await shot('artist');
    await page.click('button[aria-label="Close artist"]'); await page.waitForTimeout(600);
    // scholarship modal
    await page.locator('button:has-text("Apply or Nominate a Student")').scrollIntoViewIfNeeded();
    await page.locator('button:has-text("Apply or Nominate a Student")').click(); await shot('modal-apply');
    await page.locator('button:has-text("Send nomination")').click(); await shot('modal-apply-errors');
    await esc();
    await page.locator('button:has-text("Wholesale inquiry")').scrollIntoViewIfNeeded();
    await page.locator('button:has-text("Wholesale inquiry")').click(); await shot('modal-wholesale');
    await esc();
    // newsletter
    await page.locator('#familia input[type=email]').scrollIntoViewIfNeeded();
    await page.locator('#familia input[type=email]').fill('bad');
    await page.locator('#familia button[type=submit]').click(); await shot('newsletter-error');
    await page.locator('#familia input[type=email]').fill('a@b.co');
    await page.locator('#familia button[type=submit]').click(); await shot('newsletter-success');
    // map hover (desktop)
    if (name === 'desktop') {
      await page.locator('#find-us svg g.cursor-pointer').first().scrollIntoViewIfNeeded();
      await page.locator('#find-us svg g.cursor-pointer').first().hover({ force: true }); await shot('map-hover');
    }
    await ctx.close();
  }
}
await browser.close();
