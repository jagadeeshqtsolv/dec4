import { test as base, expect } from "@playwright/test";
import { InventoryPage } from "../pageobjects/InventoryPage";
import { SwagLabsPage } from "../pageobjects/SwagLabsPage";

type AppFixtures = {
  inventoryPage: InventoryPage;
  swagLabsPage: SwagLabsPage;
};

export const test = base.extend<AppFixtures>({
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  swagLabsPage: async ({ page }, use) => {
    await use(new SwagLabsPage(page));
  },
});

export { expect };
