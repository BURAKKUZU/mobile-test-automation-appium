import { join } from 'node:path';
import { sharedConfig } from './wdio.shared.conf.ts';

export const config: WebdriverIO.Config = {
  ...sharedConfig,
  capabilities: [
    {
      platformName: 'iOS',
      'appium:automationName': 'XCUITest',
      'appium:deviceName': process.env.IOS_DEVICE ?? 'iPhone 16 Pro',
      'appium:platformVersion': process.env.IOS_VERSION ?? '18.6',
      'appium:app': join(process.cwd(), 'apps', 'wdiodemoapp.app'),
      'appium:newCommandTimeout': 240,
      'appium:wdaLaunchTimeout': 240000,
    },
  ],
} as WebdriverIO.Config;
