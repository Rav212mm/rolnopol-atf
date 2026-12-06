import { defineConfig, devices } from '@playwright/test';

// Single source of truth: the same host/port is used by server.js and the tests.
const host = process.env.HOST ?? 'localhost';
const port = Number(process.env.PORT ?? 3000);
const baseURL = process.env.BASE_URL ?? `http://${host}:${port}`;

export default defineConfig({
  testDir: './tests',
  timeout: 10 * 1000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { open: 'never' }]],
  webServer: {
    command: 'node server.js',
    url: baseURL,
    env: { HOST: host, PORT: String(port) },
    reuseExistingServer: !process.env.CI,
    timeout: 10 * 1000,
  },
  use: {
    baseURL,
    trace: 'on',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
