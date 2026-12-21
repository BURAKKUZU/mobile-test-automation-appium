import { join } from 'node:path';
import { sharedConfig } from './wdio.shared.conf.ts';

export const config: WebdriverIO.Config = {
  ...sharedConfig,
  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': process.env.ANDROID_DEVICE ?? 'Android Emulator',
      'appium:app': join(process.cwd(), 'apps', 'android.apk'),
      'appium:appWaitActivity': 'com.wdiodemoapp.MainActivity',
      'appium:newCommandTimeout': 240,
      'appium:uiautomator2ServerInstallTimeout': 120000,
      'appium:adbExecTimeout': 120000,
    },
  ],
} as WebdriverIO.Config;
