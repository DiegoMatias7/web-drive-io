import BasePage from './BasePage.js';

/**
 * Login Page Object
 * Contains selectors and methods specific to the login page
 */
class LoginPage extends BasePage {
  // Selectors
  get usernameInput() {
    return '~input-email';
  }

  get passwordInput() {
    return '~input-password';
  }

  get loginButton() {
    return '~button-LOGIN';
  }

  get signupLink() {
    return '~button-sign-up-container';
  }

  get errorMessage() {
    return '//android.widget.TextView[contains(@text, "invalid") or contains(@text, "Invalid") or contains(@text, "email") or contains(@text, "password")]';
  }

  get logoImage() {
    return '~Login-screen';
  }

  get loginTab() {
    return '~button-login-container';
  }

  get confirmPasswordInput() {
    return '~input-repeat-password';
  }

  get signupSubmitButton() {
    return '~button-SIGN UP';
  }

  /**
   * Login with credentials
   */
  async login(username, password) {
    const email = username.includes('@') ? username : `${username}@example.com`;
    await this.fillField(this.usernameInput, email);
    await this.fillField(this.passwordInput, password);
    await this.clickElement(this.loginButton);
    await this.pause(1500);
  }

  /**
   * Navigate to signup
   */
  async navigateToSignup() {
    await this.clickElement(this.loginTab);
    await this.clickElement(this.signupLink);
    await this.pause(1000);
  }

  /**
   * Navigate to login tab
   */
  async navigateToLogin() {
    await this.clickElement(this.loginTab);
    await this.pause(500);
  }

  /**
   * Signup with email/password
   */
  async signup(email, password, confirmPassword) {
    await this.navigateToSignup();
    await this.fillField(this.usernameInput, email);
    await this.fillField(this.passwordInput, password);
    await this.fillField(this.confirmPasswordInput, confirmPassword);
    await this.clickElement(this.signupSubmitButton);
    await this.pause(1500);
  }

  /**
   * Get error message text
   */
  async getErrorMessage() {
    return await this.getText(this.errorMessage);
  }

  /**
   * Check if error message is displayed
   */
  async isErrorMessageDisplayed() {
    return await this.isDisplayed(this.errorMessage);
  }

  /**
   * Check if login page is loaded
   */
  async isLoginPageLoaded() {
    return await this.isDisplayed(this.logoImage) && await this.isDisplayed(this.loginButton);
  }

  /**
   * Clear all fields
   */
  async clearFields() {
    await $(this.usernameInput).clearValue();
    await $(this.passwordInput).clearValue();
  }
}

export default new LoginPage();
