import fs from 'node:fs';

// Base configuration shared between all environments
export const baseConfig = {
  runner: 'local',
  port: 4723,
  maxInstances: 1,

  logLevel: 'info',
  bail: 0,
  baseUrl: 'http://localhost:4723',
  waitforTimeout: 15000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  framework: 'mocha',

  reporters: [
    'spec',
    ['allure', {
      outputDir: 'reports/allure-results',
      disableWebdriverStepsReporting: false,
      disableWebdriverScreenshotsReporting: false,
    }]
  ],

  mochaOpts: {
    ui: 'bdd',
    timeout: 60000,
  },

  onPrepare: function () {
    console.log('Preparing test session...');
    fs.mkdirSync('reports', { recursive: true });
    fs.mkdirSync('reports/screenshots', { recursive: true });
    fs.mkdirSync('reports/allure-results', { recursive: true });
  },

  before: async function (capabilities) {
    const platform = capabilities?.platformName || capabilities?.['appium:platformName'] || 'Browser';
    console.log(`Starting tests on ${platform}`);
  },

  afterTest: async function (test, context, { error, passed }) {
    if (error || !passed) {
      await browser.saveScreenshot(`reports/screenshots/${test.title}-${Date.now()}.png`);
    }
  },

  after: function () {
    console.log('Test session completed');
  },
};
