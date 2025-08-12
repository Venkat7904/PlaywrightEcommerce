export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItemName = page.locator('.inventory_item_name');
  }

  async getCartItemName() {
    await this.page.waitForSelector('.inventory_item_name');
    return await this.cartItemName.first().textContent();
  }

  async verifyCartHasItem(expectedName) {
    const actualName = await this.getCartItemName();
    if (!actualName.includes(expectedName)) {
      throw new Error(`Expected cart item to include "${expectedName}", but got "${actualName}"`);
    }
  }
}