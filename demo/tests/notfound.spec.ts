import { test, expect } from '@playwright/test';

test.describe('404 Not Found page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/this-does-not-exist');
  });

  test('has correct document title', async ({ page }) => {
    await expect(page).toHaveTitle('404 — Not Found');
  });

  test('shows the 404 code', async ({ page }) => {
    // <p class="code">404</p> — exact: true ensures only elements whose full text is "404"
    await expect(page.getByText('404', { exact: true })).toBeVisible();
  });

  test('shows the "Page Not Found" heading', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Page Not Found', level: 1 })).toBeVisible();
  });

  test('displays the unmatched path in the content', async ({ page }) => {
    await expect(page.getByText('/this-does-not-exist')).toBeVisible();
  });

  test('the go-home link navigates back to /', async ({ page }) => {
    await page.getByRole('link', { name: '← Go Home' }).click();
    await expect(page).toHaveURL('/');
    await expect(page).toHaveTitle('Embla Demo');
  });

  test('any unmatched path triggers the 404 route', async ({ page }) => {
    await page.goto('/deeply/nested/unknown/path');
    await expect(page.getByRole('heading', { name: 'Page Not Found', level: 1 })).toBeVisible();
  });
});
