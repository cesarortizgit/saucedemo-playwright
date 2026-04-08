import { expect, type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItem: Locator;
  readonly checkoutButton: Locator;
  readonly title: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItem = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.title = page.locator('.title');
  }

  async assertLoaded() {
    await expect(this.title).toHaveText('Your Cart');
    await expect(this.page).toHaveURL(/cart/);
  }

  async assertProductInCart(productName: string) {
    await expect(this.page.locator('.inventory_item_name')).toContainText(productName);
  }
}