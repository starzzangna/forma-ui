import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests',
  workers: 2,
  fullyParallel: true,
  timeout: 60000,
  expect: { timeout: 5000 },
  use: {
    baseURL: 'http://127.0.0.1:4291/forma-ui/',
    channel: process.env.BROWSER_CHANNEL || 'chrome',
    viewport: { width: 1440, height: 940 },
    locale: 'ko-KR',
    trace: 'retain-on-failure',
  },
  globalSetup: './tests/server.ts',
})
