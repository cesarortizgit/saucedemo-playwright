# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: day4-codegen clean.spec.ts >> muestra error al ingresar un usuario inválido
- Location: tests\day4-codegen clean.spec.ts:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByTestId('username')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - generic [ref=e5]:
    - generic [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_user
        - text: locked_out_user
        - text: problem_user
        - text: performance_glitch_user
        - text: error_user
        - text: visual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('muestra error al ingresar un usuario inválido', async ({ page }) => {
  4  |   // Abrir la página de login
  5  |   await page.goto('https://www.saucedemo.com/');
  6  | 
  7  |   // Ingresar credenciales con usuario incorrecto (typo intencional)
> 8  |   await page.getByTestId('username').fill('standar_user');
     |                                      ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  9  |   await page.getByTestId('password').fill('secret_sauce');
  10 |   await page.getByTestId('login-button').click();
  11 | 
  12 |   // Verificar que se muestra el mensaje de error
  13 |   await expect(page.getByTestId('error')).toBeVisible();
  14 |   await expect(page.getByTestId('error')).toContainText('Username and password do not match');
  15 | 
  16 |   // Cerrar el mensaje de error con el botón X
  17 |   await page.getByTestId('error').locator('button').click();
  18 |   await expect(page.getByTestId('error')).not.toBeVisible();
  19 | });
```