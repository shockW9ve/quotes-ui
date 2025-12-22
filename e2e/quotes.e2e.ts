import { test, expect } from '@playwright/test';

test('home loads', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('app-root')).toBeVisible();
});

test('api returns quotes', async ({ request }) => {
  const res = await request.get('/api/quotes');
  expect(res.ok()).toBeTruthy();
  const json = await res.json();
  expect(Array.isArray(json)).toBe(true);
});
