import { test, expect } from '@playwright/test';

test('Mock de API: mostrar mensaje cuando el servidor falla', async ({ page }) => {
  // Interceptar la request y simular error 500
  await page.route('**/api/fruits', async route => {
    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({
        message: 'Internal Server Error'
      })
    });
  });

  // Página simple que consume la API y maneja error
  await page.setContent(`
    <html>
      <body>
        <h1>Lista de frutas</h1>
        <p id="error" style="display:none; color:red;"></p>
        <ul id="fruits"></ul>

        <script>
          async function loadFruits() {
            try {
              const response = await fetch('http://localhost:3000/api/fruits');

              if (!response.ok) {
                throw new Error('No se pudieron cargar las frutas');
              }

              const fruits = await response.json();
              const list = document.getElementById('fruits');

              fruits.forEach(fruit => {
                const li = document.createElement('li');
                li.textContent = fruit.name;
                list.appendChild(li);
              });
            } catch (error) {
              const errorBox = document.getElementById('error');
              errorBox.textContent = error.message;
              errorBox.style.display = 'block';
            }
          }

          loadFruits();
        </script>
      </body>
    </html>
  `);

  // Validar mensaje de error en la UI
  const errorMessage = page.locator('#error');

  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText('No se pudieron cargar las frutas');
  await expect(page.locator('#fruits li')).toHaveCount(0);

  await page.screenshot({
    path: 'screenshots/mock-fruits-error-500.png',
    fullPage: true
  });

  await page.waitForTimeout(3000);
});