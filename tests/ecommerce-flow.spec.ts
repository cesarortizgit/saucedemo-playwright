import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.ts';
import { InventoryPage } from '../pages/InventoryPage.ts';
import { CartPage } from '../pages/CartPage.ts';

test('Flow complejo: login + agregar producto + validar carrito', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  // Paso 1: login
  await loginPage.goTo();
  await loginPage.loginAsStandardUser();

  // Paso 2: validar inventario
  await inventoryPage.assertLoaded();

  // Paso 3: agregar producto
  await inventoryPage.addBackpackToCart();

  // Paso 4: abrir carrito
  await inventoryPage.openCart();

  // Paso 5: validar carrito
  await cartPage.assertLoaded();
  await cartPage.assertProductInCart('Sauce Labs Backpack');

  await page.screenshot({
    path: 'screenshots/flow-login-cart.png',
    fullPage: true
  });

  await page.waitForTimeout(4000);
});