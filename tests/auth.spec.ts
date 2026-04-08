import { test, expect } from '@playwright/test';

test('1. Login exitoso', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('.title')).toHaveText('Products');
  await expect(page).toHaveURL(/inventory/);

  // Pausa breve solo para demo
  await page.waitForTimeout(3000);
});

test('2. Login fallido con contraseña incorrecta', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('wrong_password');
  await page.locator('[data-test="login-button"]').click();

  const errorMessage = page.locator('[data-test="error"]');

  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toContainText('Username and password do not match');

  // Pausa breve solo para demo
  await page.waitForTimeout(3000);
});

test('3. Login con campos vacíos', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="login-button"]').click();

  const errorMessage = page.locator('[data-test="error"]');

  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toContainText('Username is required');

  // Pausa breve solo para demo
  await page.waitForTimeout(3000);
});