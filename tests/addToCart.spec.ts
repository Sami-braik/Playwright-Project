import { test } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test.describe('Add to Cart Feature', () => {
  let productsPage: ProductsPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);

    await page.goto('/inventory.html');
  });

  test('add one item to cart', async () => {
    await productsPage.addItemToCart('Sauce Labs Backpack');
    await productsPage.expectCartBadge(1);

    await productsPage.openCart();

    await cartPage.expectItemInCart('Sauce Labs Backpack');
    await cartPage.expectItemsCount(1);
  });

  test('add multiple items to cart', async () => {
    await productsPage.addItemToCart('Sauce Labs Backpack');
    await productsPage.addItemToCart('Sauce Labs Bike Light');
    await productsPage.expectCartBadge(2);

    await productsPage.openCart();

    await cartPage.expectItemInCart('Sauce Labs Backpack');
    await cartPage.expectItemInCart('Sauce Labs Bike Light');
    await cartPage.expectItemsCount(2);
  });
});