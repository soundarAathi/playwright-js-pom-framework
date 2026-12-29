const { test, expect } = require('../fixtures/test-fixtures');
const { credentials } = require('../utils/test-data');

test.describe('Shopping cart @regression', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(credentials.valid.username, credentials.valid.password);
  });
  test('should add a product to the cart', async ({ inventoryPage, cartPage }) => {
    await expect(inventoryPage.pageTitle).toHaveText('Products');
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(1);
  });
  test('should display six products', async ({ inventoryPage }) => {
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });
});
