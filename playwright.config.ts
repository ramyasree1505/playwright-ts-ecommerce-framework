import { defineConfig, devices } from '@playwright/test';
import { env } from './src/config/env';

export default defineConfig({
  testDir: './tests',
  // fullyParallel: true,
  timeout: env.timeout,

  expect: {
    timeout: 5000
  },
  // globalTimeout: 60 * 60 * 1000,
  retries: env.retries,
  workers: env.parallelThread,
  reporter: [
    ['html'],
    ['list'],
    ['allure-playwright']
  ],

  use: {
    baseURL: env.baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    //actionTimeout: 10000,
    //navigationTimeout: 30000,
    // Grant permissions for geolocation.
    permissions: ['geolocation'],
    ignoreHTTPSErrors: true

  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }  ],
});
