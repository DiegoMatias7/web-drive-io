import { baseConfig } from './wdio.conf.base.js';

export const config = {
  ...baseConfig,

  specs: [
    './test/specs/**/*.e2e.js'
  ],

  exclude: [
    // './test/specs/skip/**'
  ],

  capabilities: [{
    platformName: 'iOS',
    'appium:automationName': 'XCUITest',
    'appium:deviceName': 'iPhone 15',
    'appium:platformVersion': '17.0',
    'appium:app': process.env.IOS_APP || './apps/ios/native-demo-app.ipa',
    'appium:autoGrantPermissions': true,
    'appium:noReset': false,
    'appium:fullReset': false,
    'appium:waitForAppScript': 'return true;',
  }],
};
