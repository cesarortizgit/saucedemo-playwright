import { test, expect } from '@playwright/test';

test('Login fallido en Sauce Demo', async ({ page }) => {
  // Ir al sitio
  await page.goto('https://www.saucedemo.com/');
  await page.waitForTimeout(1000);

  // Completar credenciales incorrectas
  await page.locator('[data-test="username"]').fill('locked_out_user');
  await page.waitForTimeout(1000);
  await page.locator('[data-test="password"]').fill('wrong_password');
  await page.waitForTimeout(1000);

  // Hacer login
  await page.locator('[data-test="login-button"]').click();
  await page.waitForTimeout(1000);

  // Validar mensaje de error
  await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
  await page.waitForTimeout(5000);
});