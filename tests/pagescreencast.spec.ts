import { test } from '@playwright/test';

test('demo Playwright 1.59 screencast', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  // Completar usuario
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.waitForTimeout(1000);

  // Completar contraseña
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.waitForTimeout(500);

  // Hacer login
  await page.locator('[data-test="login-button"]').click();
  await page.waitForTimeout(2000);

  await page.screencast.start({ path: 'playwright-159-demo.webm' });
  await page.screencast.showActions({ position: 'top-right' });

  await page.screencast.showChapter('Playwright 1.59', {
    description: 'Nuevo screencast con acciones visuales',
    duration: 500,
  });

  await page.getByText('More information').click();

  await page.screencast.stop();
});