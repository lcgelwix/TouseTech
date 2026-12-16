import { test, expect } from '@playwright/test';

test('home page shows the headline and links to every sample site', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Modern websites.');
  for (const slug of ['apex-fitness', 'harbor-grill', 'precision-barbers']) {
    await expect(page.locator(`#work a[href="/demo/${slug}"]`)).toBeVisible();
  }
});

test('package finder recommends a plan', async ({ page }) => {
  await page.goto('/');
  const result = page.locator('#packages [role=status]');
  await expect(result).toContainText('Growth');
  await expect(async () => {
    await page.getByRole('button', { name: '6 to 10 pages' }).click();
    await expect(result).toContainText('Premium', { timeout: 1000 });
  }).toPass();
});

test('contact form sends what the visitor typed', async ({ page }) => {
  // Answer the request here so the test never sends a real email.
  let sent: unknown;
  await page.route('**/api/consultation', async (route) => {
    sent = route.request().postDataJSON();
    await route.fulfill({ json: { ok: true } });
  });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.getByLabel('Your Name *').fill('Test Person');
  await page.getByLabel('Email Address *').fill('test@example.com');
  await page
    .getByRole('button', { name: /Request My Free Consultation/ })
    .click();
  await expect(page.getByText('Request Received!')).toBeVisible();
  expect(sent).toMatchObject({
    name: 'Test Person',
    email: 'test@example.com',
  });
});
