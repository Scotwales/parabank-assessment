class RegisterPage {
  constructor(page) {
    this.page = page;
    this.successMessage = page.getByText('Your account was created successfully. You are now logged in.');
  }

  // The site's labels are not linked to the inputs, so getByLabel does not work.
  // Instead, find the table row by its text, then the input inside that row.
  async fill(label, value) {
    await this.page.getByRole('row', { name: label }).locator('input').fill(value);
  }

  async register(user) {
    await this.page.goto('register.htm');
    await this.fill('First Name:', user.firstName);
    await this.fill('Last Name:', user.lastName);
    await this.fill('Address:', user.address);
    await this.fill('City:', user.city);
    await this.fill('State:', user.state);
    await this.fill('Zip Code:', user.zipCode);
    await this.fill('Phone #:', user.phone);
    await this.fill('SSN:', user.ssn);
    await this.fill('Username:', user.username);
    await this.fill('Password:', user.password);
    await this.fill('Confirm:', user.password);
    await this.page.getByRole('button', { name: 'Register' }).click();
  }
}

module.exports = { RegisterPage };
