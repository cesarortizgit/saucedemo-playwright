import { test, expect } from '@playwright/test';

test('Login exitoso en Sauce Demo', async ({ page }) => {
  // Ir al sitio
  await page.goto('https://www.saucedemo.com/');
  await page.waitForTimeout(1500);

  // Completar usuario
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.waitForTimeout(1000);

  // Completar contraseña
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.waitForTimeout(1000);

  // Hacer login
  await page.locator('[data-test="login-button"]').click();
  await page.waitForTimeout(2000);

  //toHaveText
  await expect(page.locator('[data-test="error"]')).toHaveText('Products');

  //textContent
   const errorText = await page.locator('[data-test="error"]').textContent();

   //toContainText
    await expect(page.locator('[data-test="error"]')).toContainText('Product');

  // Validar acceso correcto
  await expect(page.locator('.title')).toHaveText('Products');
  await expect(page).toHaveURL(/inventory/);

  

  // Dejar el navegador abierto unos segundos para la demo
  await page.waitForTimeout(10000);
});