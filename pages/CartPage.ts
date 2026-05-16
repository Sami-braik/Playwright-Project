import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async expectItemInCart(itemName: string) {
    const item = this.page.locator('.cart_item', { hasText: itemName });
    await expect(item).toBeVisible();
  }

  async expectItemsCount(count: number) {
    await expect(this.page.locator('.cart_item')).toHaveCount(count);
  }

  async removeItem(itemName: string) {
    const item = this.page.locator('.cart_item', { hasText: itemName });
    await item.getByRole('button', { name: 'Remove' }).click();
  }

  async goToCheckout() {
    await this.page.locator('[data-test="checkout"]').click();
  }
}