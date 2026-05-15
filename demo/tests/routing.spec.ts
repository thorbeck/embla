import { test, expect } from '@playwright/test';

test.describe('SPA routing', () => {
  test('navigating to /articles updates the URL and renders the article list', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'View article list →' }).click();
    await expect(page).toHaveURL('/articles');
    await expect(page).toHaveTitle('Embla Demo — Articles');
    await expect(page.getByRole('heading', { name: 'Articles', level: 1 })).toBeVisible();
  });

  test('navigating back home with the back link updates the URL', async ({ page }) => {
    await page.goto('/articles');
    await page.getByRole('link', { name: '← Home' }).click();
    await expect(page).toHaveURL('/');
    await expect(page).toHaveTitle('Embla Demo');
  });

  test('browser back button returns to the previous route', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'View article list →' }).click();
    await expect(page).toHaveURL('/articles');

    await page.goBack();

    await expect(page).toHaveURL('/');
    await expect(page.getByRole('heading', { name: '@thorbeck/embla Demo', level: 1 })).toBeVisible();
  });

  test('clicking an article from the list navigates to the article page', async ({ page }) => {
    await page.goto('/articles');
    await page.getByRole('link', { name: 'Getting Started with Embla →' }).click();
    await expect(page).toHaveURL('/article/getting-started');
  });

  test('embla-link click does not cause a full page reload', async ({ page }) => {
    await page.goto('/');

    // Plant a sentinel on the window; a full page reload would wipe it
    await page.evaluate(() => { (window as any).__noReload = true; });

    await page.getByRole('link', { name: 'View article list →' }).click();
    await expect(page).toHaveURL('/articles');

    const flag = await page.evaluate(() => (window as any).__noReload);
    expect(flag).toBe(true);
  });

  test('triggering an unmatched link shows the not-found page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Trigger 404 →' }).click();
    await expect(page).toHaveURL('/this-does-not-exist');
    await expect(page.getByRole('heading', { name: 'Page Not Found', level: 1 })).toBeVisible();
  });
});
