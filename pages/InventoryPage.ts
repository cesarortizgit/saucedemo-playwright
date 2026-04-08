import { expect, type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async assertLoaded() {
    await expect(this.title).toHaveText('Products');
    await expect(this.page).toHaveURL(/inventory/);
  }

  async addBackpackToCart() {
    await this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}