const base = require('@playwright/test');
const { RegisterPage } = require('../pages/RegisterPage');
const { LoginPage } = require('../pages/LoginPage');
const { AccountsPage } = require('../pages/AccountsPage');

// Fake data with a unique username every time
function newUser() {
  const unique = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  return {
    firstName: 'Test', lastName: 'User', address: '1 Test Street', city: 'Lagos',
    state: 'Lagos', zipCode: '100001', phone: '08000000000', ssn: '000-00-0000',
    username: `qa_${unique}`, password: 'Test1234',
  };
}

const test = base.test.extend({
  user: async ({}, use) => use(newUser()),
  registerPage: async ({ page }, use) => use(new RegisterPage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),

  // Registers a new user first, so each test starts logged in with its own data
  accountsPage: async ({ page, registerPage, user }, use) => {
    await registerPage.register(user);
    await base.expect(registerPage.successMessage).toBeVisible();
    await use(new AccountsPage(page));
  },
});

module.exports = { test, expect: base.expect };
