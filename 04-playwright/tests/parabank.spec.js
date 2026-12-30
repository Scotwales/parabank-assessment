const { test, expect } = require('./fixtures');

test.afterEach(async ({ page }) => {
  await page.waitForTimeout(5000);
});

test('register a new user', async ({ page, registerPage, user }) => {
  await registerPage.register(user);
  await expect(registerPage.successMessage).toBeVisible();
  await expect(page.getByRole('heading', { name: `Welcome ${user.username}` })).toBeVisible();
  
});

test('login with a wrong password shows an error', async ({ page, registerPage, loginPage, user }) => {
  // Use a real user, so the password is the only thing that is wrong
  await registerPage.register(user);
  await expect(registerPage.successMessage).toBeVisible();
  await page.getByRole('link', { name: 'Log Out' }).click();

  await loginPage.login(user.username, 'WrongPassword1');
  await expect(loginPage.errorMessage).toBeVisible();
  await expect(page.getByRole('link', { name: 'Log Out' })).toBeHidden();
});

test('open a new savings account', async ({ accountsPage }) => {
  const { newId } = await accountsPage.openAccount('SAVINGS');
  await accountsPage.gotoOverview();
  await expect(accountsPage.accountLink(newId)).toBeVisible();
});

test('transfer funds between two accounts', async ({ page, accountsPage }) => {
  const amount = 100;
  const { existingId, newId } = await accountsPage.openAccount('SAVINGS');

  await accountsPage.gotoOverview();
  const fromBefore = await accountsPage.getBalance(existingId);
  const toBefore = await accountsPage.getBalance(newId);

  await accountsPage.transfer(amount, existingId, newId);
  await expect(accountsPage.transferCompleteHeading).toBeVisible();
  await expect(page.getByText(`$100.00 has been transferred from account #${existingId} to account #${newId}`)).toBeVisible();

  await accountsPage.gotoOverview();
  await expect.poll(() => accountsPage.getBalance(existingId)).toBeCloseTo(fromBefore - amount, 2);
  await expect.poll(() => accountsPage.getBalance(newId)).toBeCloseTo(toBefore + amount, 2);
});
