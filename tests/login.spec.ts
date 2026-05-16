import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Feature', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('login with valid credentials', async () => {
    await loginPage.login(
      process.env.SAUCE_USERNAME!,
      process.env.SAUCE_PASSWORD!
    );

    await loginPage.expectLoginSuccess();
  });

  test('show error with invalid password', async () => {
    await loginPage.login(
      process.env.SAUCE_USERNAME!,
      'wrong_password'
    );

    await loginPage.expectErrorMessage('Username and password do not match');
  });

  test('show error when username is empty', async () => {
    await loginPage.login(
      '',
      process.env.SAUCE_PASSWORD!
    );

    await loginPage.expectErrorMessage('Username is required');
  });
});