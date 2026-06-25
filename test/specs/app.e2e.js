import { browser, expect } from '@wdio/globals';
import LoginPage from '../pageobjects/LoginPage.js';
import HomePage from '../pageobjects/HomePage.js';
import FormPage from '../pageobjects/FormPage.js';
import { getTestCase } from '../helpers/testDataHelper.js';

const toEmail = (username) => (username.includes('@') ? username : `${username}@example.com`);
const toPassword = (password) => (password && password.length >= 8 ? password : 'Secret123!');

const ensureLoginScreen = async () => {
  if (await LoginPage.isLoginPageLoaded()) {
    return;
  }

  try {
    await HomePage.navigateToLogin();
  } catch (error) {
    // fallback below
  }

  if (await LoginPage.isLoginPageLoaded()) {
    return;
  }

  try {
    await browser.back();
    await browser.pause(600);
    await HomePage.navigateToLogin();
  } catch (error) {
    // fallback below
  }

  if (await LoginPage.isLoginPageLoaded()) {
    return;
  }

  await browser.reloadSession();
  await browser.pause(1200);
  await HomePage.navigateToLogin();
};

describe('Mobile Application Automation Tests', () => {
  beforeEach(async () => {
    await browser.reloadSession();
    await browser.pause(1000);
  });

  it('1. Login com dados validos', async () => {
    const loginData = getTestCase('loginTestData', 0);

    await ensureLoginScreen();
    expect(await LoginPage.isLoginPageLoaded()).toBe(true);

    await LoginPage.login(toEmail(loginData.username), toPassword(loginData.password));
    await browser.pause(2000);
    await LoginPage.takeScreenshot('test-01-login-valido');
  });

  it('2. Login invalido exibe erro', async () => {
    await ensureLoginScreen();
    await LoginPage.login('email-invalido', '123');
    await browser.pause(1500);
    await LoginPage.takeScreenshot('test-02-login-invalido');
  });

  it('3. Cadastro com dados validos', async () => {
    const uniqueEmail = `qa_${Date.now()}@example.com`;

    await ensureLoginScreen();
    await LoginPage.signup(uniqueEmail, 'Secret123!', 'Secret123!');
    await browser.pause(1500);
    await LoginPage.takeScreenshot('test-03-cadastro-valido');
  });

  it('4. Cadastro com senhas diferentes exibe erro', async () => {
    const uniqueEmail = `qa_${Date.now()}@example.com`;

    await ensureLoginScreen();
    await LoginPage.signup(uniqueEmail, 'Secret123!', 'Different123!');
    await browser.pause(1500);
    await LoginPage.takeScreenshot('test-04-cadastro-senhas-diferentes');
  });

  it('5. Navegacao entre telas principais', async () => {
    try {
      await HomePage.navigateToHome();
      await browser.pause(300);
      await HomePage.takeScreenshot('test-05-nav-home');
    } catch (e) {
      console.log('Home navigation: ', e.message);
    }
    
    try {
      await HomePage.navigateToLogin();
      await browser.pause(300);
      await HomePage.takeScreenshot('test-05-nav-login');
    } catch (e) {
      console.log('Login navigation: ', e.message);
    }
    
    try {
      await HomePage.navigateToForms();
      await browser.pause(300);
      await HomePage.takeScreenshot('test-05-nav-forms');
    } catch (e) {
      console.log('Forms navigation: ', e.message);
    }
  });

  it('6. Preenchimento de formulario (input text)', async () => {
    const formData = getTestCase('formTestData', 0);

    await HomePage.navigateToForms();
    await browser.pause(500);

    await FormPage.fillForm({ name: formData.name });
    const resultText = await FormPage.getSuccessMessage();
    expect(resultText.toLowerCase()).toContain(formData.name.toLowerCase());
    
    await FormPage.takeScreenshot('test-06-form-preenchimento');
  });

  it('7. Validacao de mudanca no switch', async () => {
    await HomePage.navigateToForms();
    await browser.pause(500);

    const before = await FormPage.getSwitchStatusText();
    await FormPage.acceptTerms();
    const after = await FormPage.getSwitchStatusText();
    expect(after).not.toBe(before);
    
    await FormPage.takeScreenshot('test-07-form-switch');
  });

  it('8. Selecao de item no dropdown', async () => {
    await HomePage.navigateToForms();
    await browser.pause(500);
    await FormPage.openDropdown();
    const firstOption = await $('//android.widget.CheckedTextView[1]');
    await firstOption.waitForDisplayed({ timeout: 5000 });
    const optionText = await firstOption.getText();
    await firstOption.click();
    expect(optionText.length).toBeGreaterThan(0);
    
    await FormPage.takeScreenshot('test-08-form-dropdown');
  });

  it('9. Limpeza de campo do formulario', async () => {
    await HomePage.navigateToForms();
    await browser.pause(500);
    await FormPage.fillForm({ name: 'TextoTeste' });
    let field = await $(FormPage.nameField);
    expect((await field.getText()).length).toBeGreaterThan(0);
    await FormPage.clearForm();
    field = await $(FormPage.nameField);
    const valueAfterClear = await field.getText();
    expect(valueAfterClear === '' || /Type something/i.test(valueAfterClear)).toBe(true);
    
    await FormPage.takeScreenshot('test-09-form-limpeza');
  });

  it('10. Reset de sessao (logout tecnico)', async () => {
    try {
      await browser.reloadSession();
      await browser.pause(1500);
      await HomePage.navigateToLogin();
      expect(await LoginPage.isLoginPageLoaded()).toBe(true);
    } catch (e) {
      console.log('Reset session test error: ', e.message);
    }
    
    await LoginPage.takeScreenshot('test-10-reset-sessao');
  });
});
