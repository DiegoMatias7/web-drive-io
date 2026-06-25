import { baseConfig } from './wdio.conf.base.js';

export const config = {
  ...baseConfig,

  user: process.env.BROWSERSTACK_USERNAME,
  key: process.env.BROWSERSTACK_ACCESS_KEY,

  services: [
    ['browserstack', {
      browserstackLocal: true,
    }]
  ],

  specs: [
    './test/specs/**/*.e2e.js'
  ],

  exclude: [
    // './test/specs/skip/**'
  ],

  capabilities: [
    {
      platformName: 'Android',
      'bstack:options': {
        userName: process.env.BROWSERSTACK_USERNAME,
        accessKey: process.env.BROWSERSTACK_ACCESS_KEY,
        deviceName: 'Google Pixel 6',
        osVersion: '12.0',
        appPackage: 'com.native.demo.app',
        appActivity: '.MainActivity',
      },
    },
    {
      platformName: 'iOS',
      'bstack:options': {
        userName: process.env.BROWSERSTACK_USERNAME,
        accessKey: process.env.BROWSERSTACK_ACCESS_KEY,
        deviceName: 'iPhone 14',
        osVersion: '16.0',
      },
    }
  ],
};
