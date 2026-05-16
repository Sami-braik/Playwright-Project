import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('login and save browser state', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.login(
    process.env.SAUCE_USERNAME!,
    process.env.SAUCE_PASSWORD!
  );

  await expect(page).toHaveURL(/inventory/);

  await page.context().storageState({ path: 'auth/storageState.json' });
});