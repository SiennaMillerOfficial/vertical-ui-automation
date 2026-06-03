import { Page, expect } from '@playwright/test';

export class DashboardPage {

  constructor(private page: Page) {}

  async verifySuccessfulLogin() {

    await expect(
      this.page.locator('.post-title')
    ).toContainText('Logged In Successfully');
  }

  async verifyCurrentUrl() {

    await expect(this.page).toHaveURL(
      /logged-in-successfully/
    );
  }
}