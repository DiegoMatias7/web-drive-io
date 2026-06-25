import BasePage from './BasePage.js';

/**
 * Home Page Object for native-demo-app tab navigation
 */
class HomePage extends BasePage {
  get homeTab() {
    return '~Home';
  }

  get webviewTab() {
    return '~Webview';
  }

  get loginTab() {
    return '~Login';
  }

  get formsTab() {
    return '~Forms';
  }

  get swipeTab() {
    return '~Swipe';
  }

  get dragTab() {
    return '~Drag';
  }

  get menuTab() {
    return '~Menu';
  }

  get homeScreen() {
    return '~Home-screen';
  }

  get loginScreen() {
    return '~Login-screen';
  }

  get formsScreen() {
    return '~Forms-screen';
  }

  get swipeScreen() {
    return '~Swipe-screen';
  }

  get dragScreen() {
    return '~Drag-screen';
  }

  async clickTabWithFallback(accessibilityId, description) {
    try {
      await this.clickElement(accessibilityId);
    } catch (error) {
      const fallbackSelector = `android=new UiSelector().description("${description}")`;
      await this.clickElement(fallbackSelector);
    }
  }

  async navigateToHome() {
    await this.clickTabWithFallback(this.homeTab, 'Home');
    await this.pause(400);
  }

  async navigateToLogin() {
    await this.clickTabWithFallback(this.loginTab, 'Login');
    await this.pause(400);
  }

  async navigateToForms() {
    await this.clickTabWithFallback(this.formsTab, 'Forms');
    await this.pause(400);
  }

  async navigateToSwipe() {
    await this.clickTabWithFallback(this.swipeTab, 'Swipe');
    await this.pause(400);
  }

  async navigateToDrag() {
    await this.clickTabWithFallback(this.dragTab, 'Drag');
    await this.pause(400);
  }

  async isHomePageLoaded() {
    return await this.isDisplayed(this.homeScreen);
  }

  async isLoginPageLoaded() {
    return await this.isDisplayed(this.loginScreen);
  }

  async isFormsPageLoaded() {
    return await this.isDisplayed(this.formsScreen);
  }

  async isSwipePageLoaded() {
    return await this.isDisplayed(this.swipeScreen);
  }

  async isDragPageLoaded() {
    return await this.isDisplayed(this.dragScreen);
  }
}

export default new HomePage();
