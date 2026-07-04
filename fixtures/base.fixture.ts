import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import * as fs from 'fs';

// Ensure screenshots folder exists
if (!fs.existsSync('screenshots')) {
  fs.mkdirSync('screenshots', { recursive: true });
}

type PageFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
};

export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use, testInfo) => {
    await use(new HomePage(page, testInfo));
  },
  loginPage: async ({ page }, use, testInfo) => {
    await use(new LoginPage(page, testInfo));
  },
  productsPage: async ({ page }, use, testInfo) => {
    await use(new ProductsPage(page, testInfo));
  },
  cartPage: async ({ page }, use, testInfo) => {
    await use(new CartPage(page, testInfo));
  },
});

export { expect } from '@playwright/test';
