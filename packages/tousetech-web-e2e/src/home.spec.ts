import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';

test('home page shows the offer and links to every industry', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText(
    'AI-powered ads that bring local businesses customers.',
  );
  for (const path of ['/med-spas', '/home-services']) {
    await expect(page.locator(`main a[href="${path}"]`)).toBeVisible();
  }
  await expect(page.locator('a[href="/dental"]')).toHaveCount(0);
  for (const name of ['Why TouseTech', 'About']) {
    await expect(
      page.getByRole('heading', { name, exact: true }),
    ).toBeVisible();
  }
  // Stays hidden until there are real client numbers to show.
  await expect(page.getByRole('heading', { name: 'Results' })).toHaveCount(0);
});

test('sample ads page shows five concepts per industry', async ({ page }) => {
  await page.goto('/sample-ads');
  await expect(page.locator('h1')).toHaveText('Sample ad concepts');
  const ads = page.locator('main article');
  await expect(ads).toHaveCount(10);
  await expect(ads.getByText('Concept', { exact: true })).toHaveCount(10);
  await expect(ads.getByText('Sponsored', { exact: true })).toHaveCount(10);
  await expect(ads.filter({ hasText: 'Lumière Aesthetics' })).toHaveCount(5);
  await expect(ads.filter({ hasText: 'Northfield Heating & Air' })).toHaveCount(
    3,
  );
  await expect(ads.filter({ hasText: 'Summit Ridge Roofing' })).toHaveCount(2);
});

test('pages load without overflowing a phone screen', async ({ page }) => {
  test.slow();
  await page.setViewportSize({ width: 360, height: 740 });
  for (const path of [
    '/',
    '/med-spas',
    '/home-services',
    '/how-it-works',
    '/sample-ads',
    '/free-consult',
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

test('old audit page sends visitors to the consult page', async ({ page }) => {
  await page.goto('/free-audit');
  await expect(page).toHaveURL(/\/free-consult$/);
  await expect(page.locator('h1')).toHaveText('Book a free consult');
  await expect(
    page.getByText(
      "30 minutes. We'll look at your current ads and show you what we'd run. No commitment.",
    ),
  ).toBeVisible();
});

test('no page mentions an audit', async ({ page }) => {
  for (const path of ['/', '/med-spas', '/how-it-works', '/free-consult']) {
    await page.goto(path);
    await expect(page.locator('body')).not.toContainText(/audit/i);
  }
});

test('old dental page sends visitors home', async ({ page }) => {
  await page.goto('/dental');
  await expect(page).toHaveURL(/\/$/);
});

test('phone menu covers the page and has the consult button', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Open menu' }).click();
  const menu = page.getByRole('dialog', { name: 'Menu' });
  await expect(menu).toBeVisible();
  await menu.evaluate((el) =>
    Promise.all(el.getAnimations().map((a) => a.finished)),
  );
  const box = (await menu.boundingBox())!;
  expect([box.x, box.y, box.width, box.height].map(Math.round)).toEqual([
    0, 0, 390, 844,
  ]);
  await expect(menu.getByRole('link')).toHaveText([
    /TouseTech/i,
    'Med Spas',
    'Home Services',
    'How it works',
    'Sample ads',
    'FAQ',
    'Book a free consult',
  ]);
  await menu.getByRole('link', { name: 'Sample ads' }).click();
  await expect(page).toHaveURL(/sample-ads/);
  await expect(menu).toBeHidden();
});

test('the phone number is not shown anywhere', async ({ page }) => {
  for (const path of ['/', '/contact', '/privacy', '/terms', '/refunds']) {
    await page.goto(path);
    await expect(page.locator('a[href^="tel:"], a[href^="sms:"]')).toHaveCount(
      0,
    );
    await expect(page.locator('body')).not.toContainText('635-7055');
  }
});

test('home page answers the main questions and shows account ownership', async ({
  page,
}) => {
  await page.goto('/');
  const faq = page.locator('#faq');
  await expect(faq.locator('summary')).toHaveText([
    'What does it cost?',
    'Who pays the ad budget?',
    'Do I approve every ad?',
    'Can I cancel anytime?',
  ]);
  await expect(
    page.getByRole('heading', { name: 'You own your ad account' }),
  ).toBeVisible();
  await expect(
    page.getByText('Before TouseTech I managed sales teams'),
  ).toBeVisible();
  await expect(page.locator('footer a[href="/sample-websites"]')).toHaveCount(
    0,
  );
});

test('every image either describes itself or is marked decorative', async ({
  page,
}) => {
  for (const path of [
    '/',
    '/med-spas',
    '/home-services',
    '/how-it-works',
    '/sample-ads',
  ]) {
    await page.goto(path);
    await expect(page.locator('img:not([alt])'), path).toHaveCount(0);
  }
});

test('every consult button opens the booking calendar', async ({ page }) => {
  const calendly = 'https://calendly.com/hello-tousetech/30min';
  await page.goto('/');
  const buttons = page.getByRole('link', { name: /free consult/i });
  expect(await buttons.count()).toBeGreaterThan(2);
  for (const href of await buttons.evaluateAll((els) =>
    els.map((el) => el.getAttribute('href')),
  )) {
    expect(href).toBe(calendly);
  }
  await page.goto('/free-consult');
  // The calendar is embedded at the top, with a plain link if it won't load.
  await expect(
    page.getByTitle('Pick a time for your free consult'),
  ).toHaveAttribute('src', new RegExp(`^${calendly}\\?`));
  await expect(
    page.getByRole('link', { name: 'Open it in a new page' }),
  ).toHaveAttribute('href', calendly);
  // The form stays as a backup below the calendar link.
  await expect(
    page.getByRole('heading', { name: 'Prefer email?' }),
  ).toBeVisible();
  await expect(page.getByLabel('Business name')).toBeVisible();
});

test('the hero phone and the sample section show different ads', async ({
  page,
}) => {
  await page.goto('/');
  const brands = (sel: string) =>
    page
      .locator(`${sel} article [class*="overlay"]`)
      .evaluateAll((els) => els.map((el) => el.textContent));
  const hero = new Set(await brands('[aria-label^="Phone scrolling"]'));
  const samples = await brands('[aria-label="Sample ads"]');
  expect(hero.size).toBeGreaterThan(1);
  expect(samples.length).toBeGreaterThan(1);
  expect(samples.filter((src) => hero.has(src))).toEqual([]);
});

test('ad buttons go to the consult page', async ({ page }) => {
  for (const path of ['/', '/med-spas', '/home-services', '/sample-ads']) {
    await page.goto(path);
    const hrefs = await page
      .locator('article[aria-label^="Sample ad"] a')
      .evaluateAll((els) => els.map((el) => el.getAttribute('href')));
    expect(hrefs.length, path).toBeGreaterThan(0);
    expect(new Set(hrefs), path).toEqual(new Set(['/free-consult']));
  }
});

test('sample websites are still reachable', async ({ page }) => {
  await page.goto('/sample-websites');
  for (const slug of ['apex-fitness', 'harbor-grill', 'precision-barbers']) {
    await expect(page.locator(`main a[href="/demo/${slug}"]`)).toBeVisible();
  }
});

// Both form tests answer the request here so no real email is ever sent.
test('consult form sends what the visitor typed', async ({ page }) => {
  let sent: unknown;
  await page.route('**/api/consult', async (route) => {
    sent = route.request().postDataJSON();
    await route.fulfill({ json: { ok: true } });
  });
  await page.goto('/free-consult', { waitUntil: 'networkidle' });
  await page.getByLabel('Business name').fill('Test Spa');
  await page.getByLabel('Website').fill('example.com');
  await page.getByLabel('Instagram').fill('@testspa');
  await page.getByLabel('What do you want more of?').fill('Consults');
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByRole('button', { name: 'Book my free consult' }).click();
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
    '/how-it-works',
    '/sample-ads',
    '/free-consult',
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
      .getByRole('group', {
        name: 'Phone scrolling through sample ad concepts',
      })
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
  for (const path of ['/med-spas', '/sample-ads']) {
    await page.goto(path);
    for (const width of [360, 600, 800, 900, 1100, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(100);
      const problems = await page.locator('main').evaluate((main) => {
        // Each phone in the grid holds one ad.
        const items = main.querySelectorAll('[class*="adItem"]');
        const ads = [...items].map((el) => {
          const box = el.getBoundingClientRect();
          const media = el.querySelector('img')!.getBoundingClientRect();
          return {
            brand: el.querySelector('article')!.getAttribute('aria-label'),
            top: box.top,
            bottom: box.bottom,
            picture: media.top,
            fits: box.width > 0 && media.width <= box.width + 1,
          };
        });
        return ads.filter(
          (ad, i) =>
            !ad.fits ||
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
