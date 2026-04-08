import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  reporter: 'html',
  use: {
    headless: false,
    launchOptions: {
      slowMo: 1000
    },
    screenshot: 'on',
    video: 'on'
  }
});