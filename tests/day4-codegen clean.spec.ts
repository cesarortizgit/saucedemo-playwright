import { test, expect } from '@playwright/test';

test('muestra error al ingresar un usuario inválido', async ({ page }) => {
  // Abrir la página de login
  await page.goto('https://www.saucedemo.com/');

  // Ingresar credenciales con usuario incorrecto (typo intencional)
  await page.getByTestId('username').fill('standar_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  // Verificar que se muestra el mensaje de error
  await expect(page.getByTestId('error')).toBeVisible();
  await expect(page.getByTestId('error')).toContainText('Username and password do not match');

  // Cerrar el mensaje de error con el botón X
  await page.getByTestId('error').locator('button').click();
  await expect(page.getByTestId('error')).not.toBeVisible();
});