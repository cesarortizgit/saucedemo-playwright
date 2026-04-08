import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test('1. Login exitoso usando POM', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goTo();
  //await loginPage.login('standard_user', 'secret_sauce');
  await loginPage.loginAsStandardUser();
  await inventoryPage.assertLoaded();

  await inventoryPage.assertLoaded();

await page.screenshot({
  path: 'screenshots/pom-login-exitoso.png',
  fullPage: true
});

await page.waitForTimeout(3000);

});

test('2. Login fallido con contraseña incorrecta usando POM', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goTo();
  await loginPage.login('standard_user', 'wrong_password');
  await loginPage.assertErrorContains('Username and password do not match');

  await page.waitForTimeout(3000);
});

test('3. Login con campos vacíos usando POM', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goTo();
  await loginPage.clickLoginOnly();
  await loginPage.assertErrorContains('Username is required');

  await page.waitForTimeout(3000);
});