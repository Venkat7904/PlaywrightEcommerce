export class ProductPage {
  constructor(page) {
    this.page = page;
    this.productTitle = page.locator('.inventory_item_name');
    this.addToCartBtn = (productName) =>
      page.locator(`xpath=//div[text()="${productName}"]/ancestor::div[@class="inventory_item"]//button`);
    this.cartIcon = page.locator('.shopping_cart_link');
  }

  async verifyProductTitle(expectedTitle) {
    await this.page.waitForSelector('.inventory_item_name');
    const actualTitle = await this.productTitle.first().textContent();
    if (!actualTitle.includes(expectedTitle)) {
      throw new Error(`Expected product title to include "${expectedTitle}", but got "${actualTitle}"`);
    }
  }

  async addProductToCart(productName) {
    await this.addToCartBtn(productName).click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}