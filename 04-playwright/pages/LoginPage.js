class LoginPage {
  constructor(page) {
    this.page = page;
    // These inputs have no label or accessible name, so the name attribute is the best option.
    this.username = page.locator('input[name="username"]');
    this.password = page.locator('input[name="password"]');
    this.loginButton = page.getByRole('button', { name: 'Log In' });
    this.errorMessage = page.getByText('The username and password could not be verified.');
  }

  async login(username, password) {
    await this.page.goto('index.htm');
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
