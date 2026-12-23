import { Page, expect } from '@playwright/test';

export class LoginPage {

  constructor(private page: Page) {}

  private usernameTextbox = '#username';
  private passwordTextbox = '#password';
  private loginButton = '#submit';

  async navigateToLoginPage() {

    // baseURL is set in playwright.config.ts
    await this.page.goto('/practice-test-login/');
  }

  async enterUsername(username: string) {
    await this.page.fill(this.usernameTextbox, username);
  }

  async enterPassword(password: string) {
    await this.page.fill(this.passwordTextbox, password);
  }

  async clickLogin() {
    await this.page.click(this.loginButton);
  }

  async login(username: string, password: string) {

    await this.enterUsername(username);

    await this.enterPassword(password);

    await this.clickLogin();
  }

  async verifyLoginPageLoaded() {
    await expect(this.page).toHaveTitle(/Test Login/);
  }

  async verifyErrorMessage(message: string) {
    await expect(this.page.locator('#error')).toHaveText(message);
  }
}