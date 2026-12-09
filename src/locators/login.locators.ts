import { type Locator, type Page } from '@playwright/test';

export class LoginPageLocators {
  readonly loginForm: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly emailErrorMessage: Locator;
  readonly passwordErrorMessage: Locator;
  readonly loginTitle: Locator;
  readonly EmailRequired: Locator;
  readonly PasswordRequired: Locator;

  constructor(page: Page) {
    this.loginForm = page.locator('form:has(#login)');
    this.emailInput = page.locator('input[type="email"]');
    this.passwordInput = page.locator('input[type="password"]');
    this.loginButton = page.locator('input[type="submit"]');
    this.errorMessage = page.getByRole('alert', { name: 'Incorrect email or password.' });
    this.EmailRequired = page.getByText('Email is required');
    this.PasswordRequired = page.getByText('Password is required');
    this.emailErrorMessage = page.locator('div[class*=\"form-group\"]:has(input[type=\"email\"]) ~ div[class*=\"error\"]');
    this.passwordErrorMessage = page.locator('div[class*=\"form-group\"]:has(input[type=\"password\"]) ~ div[class*=\"error\"]');
    this.loginTitle = page.getByText('Log in', { exact: true });
  }
}
