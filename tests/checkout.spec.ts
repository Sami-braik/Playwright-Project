import { test } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Feature', () => {
  let productsPage: ProductsPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await page.goto('/inventory.html');
  });

  test('checkout with one item', async () => {
    await productsPage.addItemToCart('Sauce Labs Backpack');

    await productsPage.openCart();
    await cartPage.goToCheckout();

    await checkoutPage.fillInformation(
      process.env.FIRST_NAME!,
      process.env.LAST_NAME!,
      process.env.POSTAL_CODE!
    );

    await checkoutPage.finishOrder();
    await checkoutPage.expectSuccessMessage();
  });

  test('checkout with multiple items', async () => {
    await productsPage.addItemToCart('Sauce Labs Backpack');
    await productsPage.addItemToCart('Sauce Labs Bike Light');

    await productsPage.openCart();
    await cartPage.goToCheckout();

    await checkoutPage.fillInformation(
      process.env.FIRST_NAME!,
      process.env.LAST_NAME!,
      process.env.POSTAL_CODE!
    );

    await checkoutPage.finishOrder();
    await checkoutPage.expectSuccessMessage();
  });
});