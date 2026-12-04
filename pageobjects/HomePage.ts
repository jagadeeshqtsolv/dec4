import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/');
  }

  async clickRegister() {
    await this.page.click('text=Register');
  }

  async clickLogin() {
    await this.page.click('text=Login');
  }
}
