import { Page } from '@playwright/test';

export class RegisterPage {
  constructor(private page: Page) {}

  async register(email: string, password: string, confirmPassword: string) {
    await this.page.fill('input[name="email"]', email);
    await this.page.fill('input[name="password"]', password);
    await this.page.fill('input[name="confirmPassword"]', confirmPassword);
    await this.page.click('button[type="submit"]');
  }

  async getErrorMessage() {
    return this.page.textContent('.error-message');
  }
}
