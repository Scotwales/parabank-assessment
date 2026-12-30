const { expect } = require('@playwright/test');

// Accounts Overview, Open New Account and Transfer Funds
class AccountsPage {
  constructor(page) {
    this.page = page;
    this.accountOpenedHeading = page.getByRole('heading', { name: 'Account Opened!' });
    this.transferCompleteHeading = page.getByRole('heading', { name: 'Transfer Complete!' });
  }

  async gotoOverview() {
    await this.page.getByRole('link', { name: 'Accounts Overview' }).click();
  }

  accountLink(accountId) {
    return this.page.getByRole('link', { name: accountId, exact: true });
  }

  // The second column of the overview table is the balance
  balanceCell(accountId) {
    return this.page.getByRole('row', { name: accountId }).getByRole('cell').nth(1);
  }

  async getBalance(accountId) {
    const text = await this.balanceCell(accountId).innerText();
    return Number(text.replace(/[$,]/g, ''));
  }

  // Opens an account and returns the existing and the new account numbers
  async openAccount(type) {
    await this.page.getByRole('link', { name: 'Open New Account' }).click();
    const typeSelect = this.page.getByRole('combobox').nth(0);
    const fromSelect = this.page.getByRole('combobox').nth(1);
    await expect(fromSelect).toHaveValue(/\d+/); // wait until the accounts have loaded
    const existingId = await fromSelect.inputValue();

    await typeSelect.selectOption({ label: type });
    await this.page.getByRole('button', { name: 'Open New Account' }).click();
    await expect(this.accountOpenedHeading).toBeVisible();

    const newLink = this.page.getByText('Your new account number:').locator('..').getByRole('link');
    await expect(newLink).toHaveText(/\d+/);
    const newId = await newLink.innerText();
    return { existingId, newId };
  }

  async transfer(amount, fromId, toId) {
    await this.page.getByRole('link', { name: 'Transfer Funds' }).click();
    // selectOption waits for the option to load
    await this.page.getByRole('combobox').nth(0).selectOption(fromId);
    await this.page.getByRole('combobox').nth(1).selectOption(toId);
    await this.page.getByRole('textbox').fill(String(amount));
    await this.page.getByRole('button', { name: 'Transfer' }).click();
  }
}

module.exports = { AccountsPage };
