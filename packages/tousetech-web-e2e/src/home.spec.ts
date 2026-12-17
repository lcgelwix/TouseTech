import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';

test('home page shows the offer and links to every industry', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText(
    'AI-powered ads that bring local businesses customers.',
  );
  for (const path of ['/med-spas', '/home-services', '/dental']) {
    await expect(page.locator(`main a[href="${path}"]`)).toBeVisible();
  }
  // Stays hidden until there are real client numbers to show.
  await expect(page.getByRole('heading', { name: 'Results' })).toHaveCount(0);
});

test('sample ads page shows all seven concepts', async ({ page }) => {
  await page.goto('/sample-ads');
  await expect(page.locator('h1')).toHaveText('Sample ad concepts');
  const ads = page.locator('figure');
  await expect(ads).toHaveCount(7);
  await expect(ads.getByText('Sample concept')).toHaveCount(7);
  await expect(ads.filter({ hasText: 'Lumière Aesthetics' })).toHaveCount(5);
  await expect(ads.filter({ hasText: 'Northfield Heating & Air' })).toHaveCount(
    1,
  );
  await expect(ads.filter({ hasText: 'Summit Ridge Roofing' })).toHaveCount(1);
});

test('pages load without overflowing a phone screen', async ({ page }) => {
  test.slow();
  await page.setViewportSize({ width: 360, height: 740 });
  for (const path of [
    '/',
    '/med-spas',
    '/home-services',
    '/dental',
    '/how-it-works',
    '/sample-ads',
    '/free-audit',
    '/contact',
    '/sample-websites',
    '/privacy',
    '/terms',
    '/refunds',
  ]) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    const extra = await page
      .locator('html')
      .evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(extra, path).toBeLessThanOrEqual(0);
  }
});

test('sample websites are still reachable', async ({ page }) => {
  await page.goto('/sample-websites');
  for (const slug of ['apex-fitness', 'harbor-grill', 'precision-barbers']) {
    await expect(page.locator(`main a[href="/demo/${slug}"]`)).toBeVisible();
  }
});

// Both form tests answer the request here so no real email is ever sent.
test('audit form sends what the visitor typed', async ({ page }) => {
  let sent: unknown;
  await page.route('**/api/audit', async (route) => {
    sent = route.request().postDataJSON();
    await route.fulfill({ json: { ok: true } });
  });
  await page.goto('/free-audit', { waitUntil: 'networkidle' });
  await page.getByLabel('Business name').fill('Test Spa');
  await page.getByLabel('Website').fill('example.com');
  await page.getByLabel('Instagram').fill('@testspa');
  await page.getByLabel('What do you want more of?').fill('Consults');
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByRole('button', { name: 'Book my free audit' }).click();
  await expect(page.getByText('We got your request')).toBeVisible();
  expect(sent).toEqual({
    business: 'Test Spa',
    website: 'example.com',
    instagram: '@testspa',
    goal: 'Consults',
    email: 'test@example.com',
  });
});

test('contact form shows a way out when sending fails', async ({ page }) => {
  await page.route('**/api/contact', (route) => route.fulfill({ status: 500 }));
  await page.goto('/contact', { waitUntil: 'networkidle' });
  await page.getByLabel('Your name').fill('Test Person');
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByLabel('Your question').fill('Hello');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByText("That didn't send.")).toBeVisible();
});

test('every page passes an accessibility scan', async ({ page }) => {
  test.slow();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of [
    '/',
    '/med-spas',
    '/home-services',
    '/dental',
    '/how-it-works',
    '/sample-ads',
    '/free-audit',
    '/contact',
    '/sample-websites',
    '/privacy',
    '/terms',
    '/refunds',
  ]) {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(
      violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target)}`),
      path,
    ).toEqual([]);
  }
});

test('hero animation can be paused and is off for reduced motion', async ({
  page,
}) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const states = () =>
    page
      .locator('[data-paused]')
      .evaluate((el) =>
        el.getAnimations({ subtree: true }).map((a) => a.playState),
      );
  expect(await states()).toContain('running');
  await page.getByRole('button', { name: 'Pause animation' }).click();
  await expect(
    page.getByRole('button', { name: 'Play animation' }),
  ).toBeVisible();
  await expect.poll(states).not.toContain('running');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(states).toEqual([]);
});

test('content below the fold appears on scroll', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const heading = page.getByRole('heading', { name: 'How it works' });
  await expect(heading).toHaveCSS('opacity', '0');
  await heading.scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 300);
  await expect(heading).toHaveCSS('opacity', '1');
});

test('ads in the same row line up at every width', async ({ page }) => {
  test.slow();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['/dental', '/sample-ads']) {
    for (const width of [360, 600, 800, 900, 1100, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const problems = await page.locator('main').evaluate((main) => {
        const ads = [...main.querySelectorAll('figure')].map((el) => {
          const box = el.getBoundingClientRect();
          const name = el.querySelector('b')!;
          const range = document.createRange();
          range.selectNodeContents(name);
          return {
            brand: name.textContent,
            top: box.top,
            bottom: box.bottom,
            picture: el.querySelector('svg')!.getBoundingClientRect().top,
            nameFits: range.getBoundingClientRect().right <= box.right - 4,
          };
        });
        return ads.filter(
          (ad, i) =>
            !ad.nameFits ||
            ads.some(
              (other, n) =>
                n !== i &&
                Math.abs(other.top - ad.top) < 1 &&
                (Math.abs(other.bottom - ad.bottom) > 1 ||
                  Math.abs(other.picture - ad.picture) > 1),
            ),
        );
      });
      expect(problems, `${path} at ${width}px`).toEqual([]);
    }
  }
});
