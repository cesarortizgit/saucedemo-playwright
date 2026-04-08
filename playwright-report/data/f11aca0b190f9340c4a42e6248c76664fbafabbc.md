# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth-fixtures.spec.ts >> 3. Login con campos vacíos usando fixtures
- Location: tests\auth-fixtures.spec.ts:30:5

# Error details

```
ReferenceError: page is not defined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - generic [ref=e5]:
    - generic [ref=e9]:
      - generic [ref=e10]:
        - textbox "Username" [ref=e11]
        - img [ref=e12]
      - generic [ref=e14]:
        - textbox "Password" [ref=e15]
        - img [ref=e16]
      - 'heading "Epic sadface: Username is required" [level=3] [ref=e19]':
        - button [ref=e20] [cursor=pointer]:
          - img [ref=e21]
        - text: "Epic sadface: Username is required"
      - button "Login" [active] [ref=e23] [cursor=pointer]
    - generic [ref=e25]:
      - generic [ref=e26]:
        - heading "Accepted usernames are:" [level=4] [ref=e27]
        - text: standard_user
        - text: locked_out_user
        - text: problem_user
        - text: performance_glitch_user
        - text: error_user
        - text: visual_user
      - generic [ref=e28]:
        - heading "Password for all users:" [level=4] [ref=e29]
        - text: secret_sauce
```

# Test source

```ts
  1  | import { expect } from '@playwright/test';
  2  | import { test } from './fixtures';
  3  | 
  4  | test('1. Login exitoso usando fixtures', async ({ page, loginPage, inventoryPage }) => {
  5  |   await loginPage.goTo();
  6  |   await loginPage.loginAsStandardUser();
  7  |   await inventoryPage.assertLoaded();
  8  | 
  9  |   await page.screenshot({
  10 |     path: 'screenshots/fixtures-login-exitoso.png',
  11 |     fullPage: true
  12 |   });
  13 | 
  14 |   await page.waitForTimeout(3000);
  15 | });
  16 | 
  17 | test('2. Login fallido con contraseña incorrecta usando fixtures', async ({ page, loginPage }) => {
  18 |   await loginPage.goTo();
  19 |   await loginPage.login('standard_user', 'wrong_password');
  20 |   await loginPage.assertErrorContains('Username and password do not match');
  21 | 
  22 |   await page.screenshot({
  23 |   path: 'screenshots/fixtures-login-fallido.png',
  24 |   fullPage: true
  25 | });
  26 | 
  27 |   await page.waitForTimeout(3000);
  28 | });
  29 | 
  30 | test('3. Login con campos vacíos usando fixtures', async ({loginPage }) => {
  31 |   await loginPage.goTo();
  32 |   await loginPage.clickLoginOnly();
  33 |   await loginPage.assertErrorContains('Username is required');
  34 | 
> 35 |   await page.waitForTimeout(3000);
     |   ^ ReferenceError: page is not defined
  36 | });
```