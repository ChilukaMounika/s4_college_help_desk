import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByRole('link', { name: 'Home' }).click();
  await page.getByText('+').nth(3).click();
  await page.getByRole('heading', { name: 'Programs Offered' }).click();
});