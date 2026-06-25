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
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Android Emulator',
    'appium:platformVersion': '17.0',
    'appium:app': process.env.ANDROID_APP || './apps/android/native-demo-app.apk',
    'appium:autoGrantPermissions': true,
    'appium:autoWebview': false,
    'appium:noReset': false,
    'appium:fullReset': false,
  }],
};
