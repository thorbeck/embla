import { test, expect } from '@playwright/test';

// getByRole / getByText automatically pierce all open shadow roots,
// which is how we reach elements inside embla-router → demo-home → demo-basic etc.

test.describe('Home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('has correct document title', async ({ page }) => {
    await expect(page).toHaveTitle('Embla Demo');
  });

  test('renders the main heading via JSX factory + shadow DOM', async ({ page }) => {
    await expect(page.getByRole('heading', { name: '@thorbeck/embla Demo', level: 1 })).toBeVisible();
  });

  test('demo-basic card h3 reflects the title attribute', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Hello from @thorbeck/embla', level: 3 })).toBeVisible();
  });

  test('demo-basic card renders slotted light-DOM content', async ({ page }) => {
    // The <p class="slotted-text"> is in demo-basic's light DOM (inside demo-home's shadow root);
    // getByText pierces all shadow roots to reach it.
    await expect(page.getByText('Slotted light-DOM content works')).toBeVisible();
  });

  test('navigation links are present', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'View article list →' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Open article: getting-started/ })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Trigger 404 →' })).toBeVisible();
  });
});
