import { Page, expect } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  async addItemToCart(itemName: string) {
    const item = this.page.locator('.inventory_item', { hasText: itemName });
    await item.getByRole('button', { name: 'Add to cart' }).click();
  }

  async openCart() {
    await this.page.locator('.shopping_cart_link').click();
  }

  async expectCartBadge(count: number) {
    await expect(this.page.locator('.shopping_cart_badge')).toHaveText(count.toString());
  }

  async sortBy(option: string) {
    await this.page.locator('.product_sort_container').selectOption(option);
  }

  async getProductNames() {
    return this.page.locator('.inventory_item_name').allTextContents();
  }

  async getProductPrices() {
    const prices = await this.page.locator('.inventory_item_price').allTextContents();

    return prices.map((price) => {
      return Number(price.replace('$', ''));
    });
  }
}