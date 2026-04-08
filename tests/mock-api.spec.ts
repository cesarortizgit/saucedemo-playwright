import { test, expect } from '@playwright/test';

test('Mock de API: mostrar frutas simuladas', async ({ page }) => {
  await page.route('**/api/fruits', async route => {
      console.log('Intercepté la request de frutas');

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        { name: 'Apple' },
        { name: 'Banana' },
        { name: 'Mango' }
      ])
    });
  });

  await page.goto('data:text/html,\
    <html>\
      <body>\
        <h1>Lista de frutas</h1>\
        <ul id="fruits"></ul>\
        <script>\
          async function loadFruits() {\
            const response = await fetch("https://mockdemo.local/api/fruits");\
            const fruits = await response.json();\
            const list = document.getElementById("fruits");\
            fruits.forEach(fruit => {\
              const li = document.createElement("li");\
              li.textContent = fruit.name;\
              list.appendChild(li);\
            });\
          }\
          loadFruits();\
        </script>\
      </body>\
    </html>\
  ');
  await expect(page.locator('#fruits li').first()).toBeVisible();
  await expect(page.locator('#fruits li')).toHaveCount(3);
  await expect(page.locator('#fruits')).toContainText('Apple');
  await expect(page.locator('#fruits')).toContainText('Banana');
  await expect(page.locator('#fruits')).toContainText('Mango');

  await page.screenshot({
    path: 'screenshots/mock-fruits.png',
    fullPage: true
  });

  await page.waitForTimeout(1000);
});