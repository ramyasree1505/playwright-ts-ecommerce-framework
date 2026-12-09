import { test, expect } from '../../../fixtures/basefixture';
import { LoginPage } from '../../../src/pages/loginpage';
import { env } from '../../../src/config/env';
import { loginTestData } from '../../../src/testData/login.testdata';
import LoginUsers from '../../../src/testData/loginUsers.json'

test.describe('Login Functionality', () => {
  let loginPage: LoginPage;
  
  test.beforeEach(async ({page}) => {
    await page.goto('/client/#/auth/login');
    loginPage = new LoginPage(page);
  });

  test('Verify user should login successfully with valid credentials', async ({ page }) => {
    await loginPage.login(
      env.username,
      env.password
    );

    await page.waitForURL('**/dashboard/**');
    await expect(page).toHaveURL(/\/dashboard\/dash$/);
  });

  // Data-driven test for invalid login credentials
  for (const login of LoginUsers) {
    test(`Verify user should see error for invalid email address or password -> ${login.name}`, async ({ page }) => {
      await loginPage.login(login.username, login.password);
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(page).toHaveURL(/auth\/login/);
    });
  }

  test('Verify user should see error for empty credentials', async ({ page }) => {
    await loginPage.login(
      loginTestData.emptyData,
      loginTestData.emptyData
    );

    await expect(loginPage.emailRequired).toHaveText('*Email is required');
    await expect(loginPage.passwordRequired).toHaveText('*Password is required');
    await expect(page).toHaveURL(/auth\/login/);
  });
});
