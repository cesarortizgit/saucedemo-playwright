import { test, expect } from '@playwright/test';

test('Playwright 1.59 visual demo', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // 1) Arranca la grabación del screencast
  await page.screencast.start({
    path: 'playwright-159-visual-demo.webm',
    size: { width: 1280, height: 720 },
  });

  // 2) Muestra anotaciones automáticas por cada acción
  const stopActions = await page.screencast.showActions({
    position: 'top-right',
    duration: 1500,
    fontSize: 22,
  });

  // 3) Primer capítulo visual
  await page.screencast.showChapter('Playwright 1.59', {
    description: 'Nuevo screencast con acciones visuales, capítulos y overlays',
    duration: 2200,
  });

  // 4) Overlay HTML visible
  const removeOverlay = await page.screencast.showOverlay(`
    <div style="
      position: fixed;
      top: 20px;
      left: 20px;
      z-index: 999999;
      background: rgba(0,0,0,0.78);
      color: #00ff88;
      padding: 12px 18px;
      border-radius: 12px;
      font-size: 24px;
      font-family: Arial, sans-serif;
      font-weight: bold;
      box-shadow: 0 8px 24px rgba(0,0,0,.35);
    ">
      🎥 Demo real de Playwright 1.59
    </div>
  `);

  // 5) Acciones que se van a ver resaltadas en video
  await page.getByRole('link', { name: 'Docs' }).click();

  await page.screencast.showChapter('Acciones anotadas', {
    description: 'Cada clic queda marcado visualmente en el video',
    duration: 1800,
  });

  await page.getByRole('link', { name: 'API' }).click();

  await page.screencast.showChapter('Navegación guiada', {
    description: 'Ideal para demos, debugging y evidencia QA',
    duration: 1800,
  });

  await page.goBack();

  await page.getByRole('link', { name: 'Community' }).click();

  // 6) Assertion simple para que también parezca test real
  await expect(page).toHaveURL(/community/);

  // 7) Cambia el overlay para el cierre
  await removeOverlay.dispose();

  await page.screencast.showOverlay(`
    <div style="
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 999999;
      background: rgba(20,20,20,0.85);
      color: #ffffff;
      padding: 12px 18px;
      border-radius: 12px;
      font-size: 22px;
      font-family: Arial, sans-serif;
      border: 2px solid #3b82f6;
    ">
      ✅ Video receipt listo
    </div>
  `);

  await page.screencast.showChapter('Fin de la demo', {
    description: 'Así se ve la novedad más visual de la 1.59',
    duration: 1800,
  });

  // 8) Limpieza
  await stopActions.dispose();
  await page.screencast.stop();
});