import { test as base, expect } from "@playwright/test";
import { HomePage } from "../pageobjects/HomePage";
import { InventoryPage } from "../pageobjects/InventoryPage";
import { LoginPage } from "../pageobjects/LoginPage";
import { RegisterPage } from "../pageobjects/RegisterPage";
import { SwagLabsPage } from "../pageobjects/SwagLabsPage";

type AppFixtures = {
  homePage: HomePage;
  inventoryPage: InventoryPage;
  loginPage: LoginPage;
  registerPage: RegisterPage;
  swagLabsPage: SwagLabsPage;
};

export const test = base.extend<AppFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  swagLabsPage: async ({ page }, use) => {
    await use(new SwagLabsPage(page));
  },
});

export { expect };
