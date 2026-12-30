const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 15_000 }, // the public demo site can be slow
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    // The trailing slash matters: pages are opened as 'register.htm', not '/register.htm'
    baseURL: 'https://parabank.parasoft.com/parabank/',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [{
    name: 'chromium',
    use: {
      ...devices['Desktop Chrome'],
      launchOptions: { slowMo: 500 },
    },
  }],
});
