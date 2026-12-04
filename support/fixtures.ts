import { test as base, expect } from "@playwright/test";
import { AccountPage } from "../pageobjects/AccountPage";
import { CommonPage } from "../pageobjects/CommonPage";
import { HomePage } from "../pageobjects/HomePage";
import { InventoryPage } from "../pageobjects/InventoryPage";
import { LoginPage } from "../pageobjects/LoginPage";
import { LogoutPage } from "../pageobjects/LogoutPage";
import { RegisterPage } from "../pageobjects/RegisterPage";
import { SuccessPage } from "../pageobjects/SuccessPage";
import { SwagLabsPage } from "../pageobjects/SwagLabsPage";

type AppFixtures = {
  accountPage: AccountPage;
  commonPage: CommonPage;
  homePage: HomePage;
  inventoryPage: InventoryPage;
  loginPage: LoginPage;
  logoutPage: LogoutPage;
  registerPage: RegisterPage;
  successPage: SuccessPage;
  swagLabsPage: SwagLabsPage;
};

export const test = base.extend<AppFixtures>({
  accountPage: async ({ page }, use) => {
    await use(new AccountPage(page));
  },
  commonPage: async ({ page }, use) => {
    await use(new CommonPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  logoutPage: async ({ page }, use) => {
    await use(new LogoutPage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  successPage: async ({ page }, use) => {
    await use(new SuccessPage(page));
  },
  swagLabsPage: async ({ page }, use) => {
    await use(new SwagLabsPage(page));
  },
});

export { expect };
