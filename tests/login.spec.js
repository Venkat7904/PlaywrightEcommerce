// tests/login.spec.ts
import { test, expect } from '@playwright/test';

test('Login with valid credentials', async ({ page }) => {
  await page.goto('https://your-app-url.com/login');
  await page.fill('#username', 'testuser');
  await page.fill('#password', 'securepassword');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('https://your-app-url.com/dashboard');
});