import BasePage from './BasePage.js';

/**
 * Form Page Object
 * Contains selectors and methods for form interactions
 */
class FormPage extends BasePage {
  // Selectors
  get formTitle() {
    return '~Forms-screen';
  }

  get nameField() {
    return '~text-input';
  }

  get emailField() {
    return '~text-input';
  }

  get phoneField() {
    return '[name="phone"]';
  }

  get addressField() {
    return '[name="address"]';
  }

  get cityField() {
    return '[name="city"]';
  }

  get countryField() {
    return '[name="country"]';
  }

  get submitButton() {
    return '~button-Active';
  }

  get clearButton() {
    return '~text-input';
  }

  get formSuccessMessage() {
    return '~input-text-result';
  }

  get requiredFieldError() {
    return '//android.widget.TextView[contains(@text, "required") or contains(@text, "Required")]';
  }

  get invalidEmailError() {
    return '//android.widget.TextView[contains(@text, "invalid") or contains(@text, "Invalid")]';
  }

  get termsCheckbox() {
    return '~switch';
  }

  get agreeTermsCheckbox() {
    return '~switch';
  }

  get switchText() {
    return '~switch-text';
  }

  get dropdown() {
    return '~Dropdown';
  }

  /**
   * Fill out the entire form
   */
  async fillForm(formData) {
    if (formData.name) {
      await this.fillField(this.nameField, formData.name);
    }
  }

  /**
   * Fill specific field
   */
  async fillFormField(fieldName, value) {
    await this.fillField(this.nameField, value);
  }

  /**
   * Submit form
   */
  async submitForm() {
    await this.clickElement(this.submitButton);
    await this.pause(1500);
  }

  /**
   * Clear form
   */
  async clearForm() {
    const field = await this.waitForElement(this.clearButton);
    await field.clearValue();
    await this.pause(500);
  }

  /**
   * Check if form is loaded
   */
  async isFormLoaded() {
    return await this.isDisplayed(this.formTitle);
  }

  /**
   * Check if success message is displayed
   */
  async isSuccessMessageDisplayed() {
    return await this.isDisplayed(this.formSuccessMessage);
  }

  /**
   * Get success message
   */
  async getSuccessMessage() {
    return await this.getText(this.formSuccessMessage);
  }

  /**
   * Check if required field error is displayed
   */
  async isRequiredFieldErrorDisplayed() {
    return await this.isDisplayed(this.requiredFieldError);
  }

  /**
   * Get required field error
   */
  async getRequiredFieldError() {
    return await this.getText(this.requiredFieldError);
  }

  /**
   * Check if invalid email error is displayed
   */
  async isInvalidEmailErrorDisplayed() {
    return await this.isDisplayed(this.invalidEmailError);
  }

  /**
   * Get invalid email error
   */
  async getInvalidEmailError() {
    return await this.getText(this.invalidEmailError);
  }

  /**
   * Accept terms
   */
  async acceptTerms() {
    await this.clickElement(this.agreeTermsCheckbox);
  }

  async getSwitchStatusText() {
    return await this.getText(this.switchText);
  }

  async openDropdown() {
    await this.clickElement(this.dropdown);
  }

  /**
   * Check if terms are accepted
   */
  async areTermsAccepted() {
    const checkbox = await $(this.agreeTermsCheckbox);
    return await checkbox.isSelected();
  }
}

export default new FormPage();
