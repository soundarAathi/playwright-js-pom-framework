const { BasePage } = require('./BasePage');

class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.pageTitle = page.getByTestId('title');
    this.inventoryItems = page.getByTestId('inventory-item');
    this.shoppingCartLink = page.getByTestId('shopping-cart-link');
  }
  async addProductToCart(productName) {
    const product = this.page.locator('.inventory_item').filter({ hasText: productName });
    await product.getByRole('button', { name: /add to cart/i }).click();
  }
  async openCart() { await this.shoppingCartLink.click(); }
}
module.exports = { InventoryPage };
