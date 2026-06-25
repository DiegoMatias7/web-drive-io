import { browser } from '@wdio/globals';

/**
 * Base Page Object that contains all common functionality
 * All other page objects should extend from this class
 */
export default class BasePage {
  /**
   * Open a given URL
   */
  async open(path) {
    await browser.url(path);
  }

  /**
   * Wait for element and return it
   */
  async getElement(selector) {
    const element = await $(selector);
    await element.waitForDisplayed({ timeout: 10000 });
    return element;
  }

  /**
   * Click on element
   */
  async clickElement(selector) {
    const element = await this.getElement(selector);
    await element.click();
  }

  /**
   * Set value to an input element
   */
  async setValue(selector, value) {
    const element = await this.getElement(selector);
    await element.setValue(value);
  }

  /**
   * Get text from element
   */
  async getText(selector) {
    const element = await this.getElement(selector);
    return await element.getText();
  }

  /**
   * Check if element is displayed
   */
  async isDisplayed(selector) {
    try {
      const element = await $(selector);
      return await element.isDisplayed();
    } catch (error) {
      return false;
    }
  }

  /**
   * Check if element exists
   */
  async isExisting(selector) {
    try {
      const element = await $(selector);
      return await element.isExisting();
    } catch (error) {
      return false;
    }
  }

  /**
   * Wait for element to be visible
   */
  async waitForElement(selector, timeout = 10000) {
    const element = await $(selector);
    await element.waitForDisplayed({ timeout });
    return element;
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(filename) {
    if (!browser.sessionId) {
      return;
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');

    try {
      await browser.saveScreenshot(`reports/screenshots/${filename}-${timestamp}.png`);
    } catch (error) {
      // Some flows can end the Appium session before screenshot is attempted.
      if (!String(error?.message || '').toLowerCase().includes('invalid session id')) {
        throw error;
      }
    }
  }

  /**
   * Wait for element and click
   */
  async waitAndClick(selector, timeout = 10000) {
    await this.waitForElement(selector, timeout);
    await this.clickElement(selector);
  }

  /**
   * Fill form field
   */
  async fillField(selector, value) {
    const element = await this.waitForElement(selector);
    await element.clearValue();
    await element.setValue(value);
  }

  /**
   * Get all elements matching selector
   */
  async getElements(selector) {
    return await $$(selector);
  }

  /**
   * Scroll to element
   */
  async scrollToElement(selector) {
    const element = await $(selector);
    await element.scrollIntoView();
  }

  /**
   * Wait for text in element
   */
  async waitForText(selector, text, timeout = 10000) {
    const element = await $(selector);
    await element.waitForDisplayed({ timeout });
    await browser.waitUntil(async () => {
      const elementText = await element.getText();
      return elementText.includes(text);
    }, { timeout });
  }

  /**
   * Tap on element (mobile)
   */
  async tap(selector) {
    const element = await this.getElement(selector);
    await element.click();
  }

  /**
   * Double tap on element (mobile)
   */
  async doubleTap(selector) {
    const element = await this.getElement(selector);
    await browser.action('pointer')
      .move({ x: 0, y: 0, origin: element })
      .down()
      .up()
      .down()
      .up()
      .perform();
  }

  /**
   * Long press on element (mobile)
   */
  async longPress(selector, duration = 1000) {
    const element = await this.getElement(selector);
    await browser.action('pointer')
      .move({ x: 0, y: 0, origin: element })
      .down({ button: 0 })
      .pause(duration)
      .up({ button: 0 })
      .perform();
  }

  /**
   * Swipe gesture
   */
  async swipe(startSelector, endSelector) {
    const startElement = await $(startSelector);
    const endElement = await $(endSelector);
    
    const startLocation = await startElement.getLocation();
    const endLocation = await endElement.getLocation();
    
    await browser.action('pointer')
      .move({ x: startLocation.x, y: startLocation.y })
      .down()
      .move({ x: endLocation.x, y: endLocation.y })
      .up()
      .perform();
  }

  /**
   * Pause execution
   */
  async pause(ms = 1000) {
    await browser.pause(ms);
  }

  /**
   * Get alert text
   */
  async getAlertText() {
    return await browser.getAlertText();
  }

  /**
   * Accept alert
   */
  async acceptAlert() {
    await browser.acceptAlert();
  }

  /**
   * Dismiss alert
   */
  async dismissAlert() {
    await browser.dismissAlert();
  }
}
