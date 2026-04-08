import { expect } from '@playwright/test';
import { test } from './fixtures';

test('1. Login exitoso usando fixtures', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.goTo();
  await loginPage.loginAsStandardUser();
  await inventoryPage.assertLoaded();

  await page.screenshot({
    path: 'screenshots/fixtures-login-exitoso.png',
    fullPage: true
  });

  await page.waitForTimeout(3000);
});

test('2. Login fallido con contraseña incorrecta usando fixtures', async ({ page, loginPage }) => {
  await loginPage.goTo();
  await loginPage.login('standard_user', 'wrong_password');
  await loginPage.assertErrorContains('Username and password do not match');

  await page.screenshot({
  path: 'screenshots/fixtures-login-fallido.png',
  fullPage: true
});

  await page.waitForTimeout(3000);
});

test('3. Login con campos vacíos usando fixtures', async ({loginPage }) => {
  await loginPage.goTo();
  await loginPage.clickLoginOnly();
  await loginPage.assertErrorContains('Username is required');

  await page.waitForTimeout(3000);
});