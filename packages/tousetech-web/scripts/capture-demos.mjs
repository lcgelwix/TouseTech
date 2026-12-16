// Re-creates the home page previews from the real demo sites.
// Run after changing a demo, with the dev server up: node scripts/capture-demos.mjs
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const base = process.env.BASE_URL ?? 'http://localhost:3000';
const out = new URL('../public/demos/', import.meta.url).pathname;
const browser = await chromium.launch({ channel: 'chrome' });

for (const slug of ['apex-fitness', 'harbor-grill', 'precision-barbers']) {
  for (const [kind, width, height] of [
    ['desktop', 1280, 800],
    ['phone', 390, 800],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: kind === 'phone' ? 1.5 : 1,
    });
    await page.goto(`${base}/demo/${slug}`);
    await page.addStyleTag({
      content: '[data-demo-bar]{display:none!important}',
    });
    const total = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    for (let y = 0; y < total; y += 400) {
      await page.evaluate(
        (top) => window.scrollTo({ top, behavior: 'instant' }),
        y,
      );
      await page.waitForTimeout(120);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(400);
    await sharp(await page.screenshot({ fullPage: true }))
      .webp({ quality: 80 })
      .toFile(`${out}${slug}-${kind}.webp`);
    await page.close();
  }
}
await browser.close();
