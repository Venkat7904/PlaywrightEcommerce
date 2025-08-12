import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pageRepo/LoginPage.js';
import { ProductPage } from '../../pageRepo/ProductPage.js';
import { CartPage } from '../../pageRepo/CartPage.js';
import { HeaderPage } from '../../pageRepo/HeaderPage.js';
import { credentials, productNames } from '../../utils/testData.js';
import { verifyTextContains } from '../../utils/customAssertions.js';

test.describe('SauceDemo E2E Flow @E2E', () => {
  test('Login, add product, verify cart, and logout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const headerPage = new HeaderPage(page);

    await loginPage.navigate();
    await loginPage.login(credentials.valid.username, credentials.valid.password);

    await productPage.verifyProductTitle(productNames.backpack);
    await productPage.addProductToCart(productNames.backpack);
    await productPage.goToCart();

    await expect(page).toHaveURL(/.*cart\.html/);
    await verifyTextContains(await cartPage.getCartItemName(), productNames.backpack);

    await headerPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});