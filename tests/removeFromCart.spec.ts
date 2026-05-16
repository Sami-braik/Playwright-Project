import { test } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test.describe('Remove from Cart Feature', () => {
  let productsPage: ProductsPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);

    await page.goto('/inventory.html');
  });

  test('remove one item from cart', async () => {
    await productsPage.addItemToCart('Sauce Labs Backpack');
    await productsPage.openCart();

    await cartPage.expectItemsCount(1);

    await cartPage.removeItem('Sauce Labs Backpack');

    await cartPage.expectItemsCount(0);
  });

  test('remove multiple items one by one', async () => {
    await productsPage.addItemToCart('Sauce Labs Backpack');
    await productsPage.addItemToCart('Sauce Labs Bike Light');

    await productsPage.openCart();

    await cartPage.expectItemsCount(2);

    await cartPage.removeItem('Sauce Labs Backpack');
    await cartPage.expectItemsCount(1);
    await cartPage.expectItemInCart('Sauce Labs Bike Light');

    await cartPage.removeItem('Sauce Labs Bike Light');
    await cartPage.expectItemsCount(0);
  });
});