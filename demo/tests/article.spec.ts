import { test, expect } from '@playwright/test';

test.describe('Article page — dynamic route params', () => {
  test('direct navigation to /article/shadow-dom renders the correct heading', async ({ page }) => {
    await page.goto('/article/shadow-dom');
    await expect(page).toHaveTitle('Embla Demo — Article');
    await expect(page.getByRole('heading', { name: 'Article: shadow-dom', level: 1 })).toBeVisible();
  });

  test('direct navigation to /article/jsx-factory renders the correct heading', async ({ page }) => {
    await page.goto('/article/jsx-factory');
    await expect(page.getByRole('heading', { name: 'Article: jsx-factory', level: 1 })).toBeVisible();
  });

  test('the :id param value is shown in the body text', async ({ page }) => {
    await page.goto('/article/router');
    // The component renders "Current value: <strong>{id}</strong>" inside a <p>
    await expect(page.getByText('Current value: router')).toBeVisible();
  });

  test('clicking an in-article nav link re-renders via attributeChangedCallback', async ({ page }) => {
    await page.goto('/article/shadow-dom');

    // The article-level nav links use plain-text IDs as their label
    await page.getByRole('link', { name: 'getting-started' }).click();

    await expect(page).toHaveURL('/article/getting-started');
    // demo-article should re-render immediately via attributeChangedCallback
    await expect(page.getByRole('heading', { name: 'Article: getting-started', level: 1 })).toBeVisible();
  });

  test('back link navigates to /articles', async ({ page }) => {
    await page.goto('/article/getting-started');
    await page.getByRole('link', { name: '← Articles' }).click();
    await expect(page).toHaveURL('/articles');
  });
});
