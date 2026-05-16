import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

test.describe('Sort Feature', () => {
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    await page.goto('/inventory.html');
  });

  test('sort products from A to Z', async () => {
    await productsPage.sortBy('az');

    const actualNames = await productsPage.getProductNames();
    const expectedNames = [...actualNames].sort();

    expect(actualNames).toEqual(expectedNames);
  });

  test('sort products by price from high to low', async () => {
    await productsPage.sortBy('hilo');

    const actualPrices = await productsPage.getProductPrices();
    const expectedPrices = [...actualPrices].sort((a, b) => b - a);

    expect(actualPrices).toEqual(expectedPrices);
  });
});